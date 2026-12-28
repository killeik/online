CMS.registerPreviewStyle('/main.css');

const tag = /\{(?:%\s*<(\/?)(\w+)>\s*%\}|\{\s*<(\w+)((?:\s+\w+="(?:\\.|[^"\\])*")*)\s*\/>\s*\}\})/y;

CMS.registerEditorSyntax('zola', {
  label: 'Zola component',
  startCharacters: '{',
  allowSplitTags: true,
  readToken(text, index) {
    tag.lastIndex = index;
    const match = tag.exec(text);
    if (!match) return /^\{[%{]\s*</.test(text.slice(index)) ? undefined : null;
    const [, slash, block, single] = match;
    return {
      type: 'tag', start: index, end: tag.lastIndex, name: block || single,
      kind: single ? 'self-closing' : slash ? 'close' : 'open',
    };
  },
  formatTag: (name, kind) => `{% <${kind === 'close' ? '/' : ''}${name}> %}`,
  tags: {
    read(source) {
      tag.lastIndex = 0;
      const match = tag.exec(source);
      if (!match) return;
      const [open, slash, block, single, args] = match;
      if (single && open === source) {
        const attributes = {};
        for (const [, key, value] of args.matchAll(/(\w+)=("(?:\\.|[^"\\])*")/g)) {
          attributes[key] = JSON.parse(value);
        }
        return { name: single, kind: 'self-closing', attributes };
      }
      const close = `{% </${block}> %}`;
      if (block && !slash && source.endsWith(close)) {
        return { name: block, kind: 'open', attributes: {}, content: source.slice(open.length, -close.length) };
      }
    },
    write({ name, attributes, children }) {
      if (name === 'primarylink' || name === 'youtube') {
        const args = Object.entries(attributes).filter(([, v]) => v !== undefined)
          .map(([key, value]) => `${key}=${JSON.stringify(value)}`);
        return `{{ <${name} ${args.join(' ')} /> }}`;
      }
      return `{% <${name}> %}\n${children ?? ''}\n{% </${name}> %}`;
    },
  },
});

const body = [{ name: 'children', label: 'Markdown', widget: 'text' }];
for (const [name, label, fields] of [
  ['primarylink', 'Primary link', [{ name: 'href', label: 'URL' }, { name: 'text', label: 'Text' }]],
  ['youtube', 'YouTube', [{ name: 'id', label: 'Video ID' }]],
  ['sidebyside', 'Side by side', body],
  ['widthtocontent', 'Fit to content', body],
  ['linklist', 'Link list', body],
]) {
  CMS.registerEditorComponent({
    id: name, label, fields,
    tag: { syntax: 'zola', name, inline: name === 'primarylink' },
  });
}

CMS.registerEntrySummary({
  collection: 'marginalia',
  component: ({ data, summary }) => {
    const excerpt = (data.body ?? '')
      .replace(/!?\[([^\]]*)\]\([^)]+\)/g, '$1')
      .replace(/\{\{ <youtube id="[^"]+" \/> \}\}/g, '[YouTube]')
      .trim();
    return h('div', { className: 'note-summary' },
      h('time', null, data.title || summary),
      h('p', null, excerpt));
  },
});

// The default preview highlights ASCII as source code and turns soft breaks into <br>.
function previewBody({ data, renderField }) {
  const text = data.body ?? '';
  if (/\{[%{]\s*</.test(text)) return renderField('body');
  // Sveltia adds Shiki to the shared Marked renderer once a language loads.
  const html = DOMPurify.sanitize(marked(text, {
    breaks: false, async: false, renderer: new marked.Renderer(),
  }));
  return h('div', { dangerouslySetInnerHTML: { __html: html } });
}

CMS.registerPreviewTemplate('marginalia', ({ data, renderField }) =>
  h('article', { className: 'marginalia-post' },
    h('time', null, data.title || new Date().toLocaleDateString('en-US', {
      month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC',
    })),
    previewBody({ data, renderField })));

// Sveltia mounts the editable field after loading the repository.
const focusNote = new MutationObserver(() => {
  const field = document.querySelector('[role="textbox"][contenteditable="true"]:not([hidden])');
  if (!field || !field.getClientRects().length) return;
  focusNote.disconnect();
  field.focus();
});
function onRouteChange() {
  document.body.classList.toggle('editing-note', location.hash.startsWith('#/collections/marginalia/'));
  focusNote.disconnect();
  if (location.hash === newNote) {
    focusNote.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['contenteditable', 'hidden'] });
  }
}
window.addEventListener('hashchange', onRouteChange);
onRouteChange();
