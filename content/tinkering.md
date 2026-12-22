+++
title = "tink-tink-tink"
date = 2024-10-07
updated = 2026-05-12T11:08:04+03:00
template = "page.html"
+++

<div class="sidebyside">

```ascii
  ,           ,
 /             \
((__-^^-,-^^-__))
 `-_---' `---_-'
  `--|o` 'o|--'
     \  `  /
      ): :(
      :o_o:
       "-"
```

<nav class="tree" id="tools-that-i-use-and-have-used-for-some-time-now" aria-label="Current setup">

# TINKERING<mark>_</mark> {.left}

- <mark>System</mark> [Omarchy](#distributions) / [Hyprland](#desktop)
- <mark>Terminal</mark> [Ghostty](#terminal) / [Zsh](#shell) / [Yadm](#dotfiles)
- <mark>Apps</mark> [Helium](#browser) / [Obsidian](#notes) / [Helix](#editor)
- <mark>Passwords</mark> [KeePassXC + KeePassDX](#passwords)
- <mark>Sync & RSS</mark> [Syncthing](#sync) / [Miniflux](#rss)
- <mark>Home lab</mark> [OpenWrt + laptop](#selfhosting)

</nav>
</div>

<details>
<summary>Why I keep tinkering</summary>

I'm constantly trying to improve my environment.
Whatever I do, if I know I'm going to be doing it for a long time, I try to make the process more comfortable. Even before cooking, I need to clean the kitchen. Before exercising, I need comfortable clothes and drinking water nearby.

When it comes to working with computers, I know that I will be doing it for more than just the next day. I want to spend my whole life with computers.

So trying to find even a 5% improvement in workflow doesn't seem so useless to me.
And to be honest, I find it very interesting and fun!
I change [distributions](https://eylenburg.github.io/os_comparison.htm), terminals, environments, and on and on.

The tools I keep using usually have something in common: they give me control without making the whole system feel like homework. I like software that is understandable, local-first when possible, hackable when needed, and pleasant enough that I do not have to fight it every day.

</details>

<small id="current-tools-are-highlighted-in-red"><mark>+</mark> Currently in use</small>

## <mark>distributions</mark>

<mark>+ [Omarchy](https://github.com/basecamp/omarchy)</mark>
: Arch, but with dotfiles, defaults, and its own mirror. Not really a distro, but not just a config either, idk. A complete opinionated setup that still feels like Arch underneath.

[Fedora](https://fedoraproject.org/workstation/)
: Latest software without going fully rolling. Pretty stable. A good place to live before switching to Arch fully.

[Arch](https://archlinux.org/)
: Great in almost every aspect, but requires some love and patience. Stays close to the system and makes it clear what is actually installed.

## <mark>desktop</mark>

<mark>+ [Hyprland](https://hypr.land/)</mark>
: Takes more effort than Sway, but feels like a first-class Wayland citizen. Vaxry is not only building a tiling compositor, but also tools that make it feel less restrictive: the [Hypr ecosystem](https://wiki.hypr.land/Hypr-Ecosystem/) and [plugins](https://hypr.land/plugins/).

[Gnome](https://www.gnome.org/)
: It works. Complete, modern, and backed by the libadwaita look and a nice ecosystem of [apps](https://circle.gnome.org/).

[Sway](https://swaywm.org/)
: The simplest tiling WM I know. Most others took too much effort just to feel okay.

## <mark>terminal</mark>

<mark>+ [Ghostty](https://ghostty.org/)</mark>
: Great tabs and splits by default, so I do not need tmux for terminal layout. Live reload and dark/light theme switching are nice too.

[Foot](https://codeberg.org/dnkl/foot)
: Basic terminal. Does the job, but lacks tabs and splits.

[Alacritty](https://alacritty.org)
: Live config reload. Edit config, see result, move on. Lacks tabs and splits.

## <mark>shell</mark>

<mark>+ [Zsh](https://www.zsh.org/)</mark>
: A lot of power without a big framework. Add [P10k instant theme](https://github.com/romkatv/powerlevel10k/blob/master/README.md), [fzf-tab](https://github.com/Aloxaf/fzf-tab), [autosuggestions](https://github.com/zsh-users/zsh-autosuggestions), and [syntax highlighting](https://github.com/zsh-users/zsh-syntax-highlighting), and it starts to feel like a starship.

[Bash](https://www.gnu.org/software/bash/) + [ble.sh](https://github.com/akinomyoga/ble.sh/blob/master/README.md)
: Fuck yeah, syntax highlighting, powerful completion, and all that on the default Bash shell. So cool!

## <mark>dotfiles</mark>

<mark>+ [Yadm](https://yadm.io/)</mark>
: Simple and predictable because it is fully Git, but still handles harder use cases with simple templates.

[Chezmoi](https://www.chezmoi.io/)
: It's very flexible. A little too much for my taste.

[GNU Stow](https://www.gnu.org/software/stow/)
: Unable to preserve symlinks at all, adding a file means recreating it, and a lot of quirky behavior ruins the experience. But I was able to use it, and that's cool.

## <mark>browser</mark>

<mark>+ [Helium](https://helium.computer/)</mark>
: TODO. TL;DR: Mattermost kept leaking memory for me in Firefox.

[Zen](https://zen-browser.app/)
: From alpha to stable beta. Firefox-based, but with its own interface ideas, privacy focus, and weirdly powerful things like the mods store.

## <mark>notes</mark>

<mark>+ [Obsidian](https://obsidian.md/)</mark>
: Not open source, but has great community support. Stable, polished, and easy to extend.

[Logseq](https://logseq.com/)
: My note-taking developed from using it: bullets, journals, all notes linked, no folders. It lacks extensions on mobile and feels laggy, but it shaped how I think about notes. Used previously.

[Silverbullet](https://silverbullet.md/)
: Almost everything I need works out of the box. Hackable and scriptable, even with almost no plugins and limited graphical options. Still feels good, and it's OSS.

## <mark>editor</mark>

<mark>+ [Helix](https://helix-editor.com/)</mark>
: A simple and fast Neovim-like experience with batteries included. Selection first, then action. Multiple cursors without building a huge config.

[Neovim](https://neovim.io/)
: Powerful, but easy to turn into a second hobby. I respect it, and LazyVim from Omarchy is useful sometimes, but I do not want my editor to need that much attention.

## <mark>passwords</mark>

<mark>+ [KeePassXC](https://keepassxc.org/)</mark> + <mark>[KeePassDX](https://www.keepassdx.com/)</mark>
: Local, easy, and simple, with ssh-agent support, browser integration, and an Android app. Best of the best.

## <mark>sync</mark>

<mark>+ [Syncthing](https://syncthing.net/)</mark>
: Sync between devices without leaving the local network. I just disabled public discovery.

## <mark>rss</mark>

<mark>+ [Miniflux](https://miniflux.app/)</mark>
: Simplistic and fast RSS reader. The developer brings strong opinions brutally enough to keep it focused on reading feeds and avoid bloat. I also installed [RSS-Bridge](https://rss-bridge.org/) to expand its capabilities.

## <mark>network</mark>

VPN
: [Error code: 451](http://publication.pravo.gov.ru/document/0001202312010036)

## <mark>self-hosting</mark> {#selfhosting}

All my values naturally converge to self-hosting.

Freedom, privacy, open source, control, and hackability - all this multiplied by the nerd fun of being able to run SaaS-like applications entirely under my control. And I don't care if maintainers disappear or even if the internet [disappears](https://www.quora.com/Why-is-the-Russian-cheburnet-argued-to-isolate-Russians-from-the-internet?godsavesussiafromthisshit) completely, I'll still be comfortable and without data loss. So this freedom has become my little hobby.

Right now I'm using a simple system: a router with OpenWrt, and an always-on laptop right underneath it. For my modest tasks, it is completely enough, but I think this system will be expanded in the future.
