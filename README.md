# Muelsyse's Blog

This is [Muelsyse](https://github.com/Muelsyseqwq)'s personal blog for course labs, paper reading notes, and project work.

Website: [https://muelsyseqwq.github.io/](https://muelsyseqwq.github.io/)

## Content

- **MIT 6.S081:** operating system labs on RISC-V / xv6
- **CS144:** computer networking labs and TCP implementation notes
- **Missing Semester:** MIT's Missing Semester shell & developer tooling exercises
- **Paper Reading:** notes on multimodal learning, edge intelligence, feature compression, and quantization
- **Other Notes:** development tools, engineering problems, and lessons learned from projects

Posts use a co-located page-bundle layout under `src/content/posts/<series>/<post-slug>/index.md`, with cover and inline images placed right alongside `index.md` and referenced as `./image.png`:

```yaml
---
title: CS144-Lab2
author: Muelsyse
pubDatetime: 2026-08-27T20:00:00+08:00
featured: false
draft: true
tags:
  - CS144
series: CS144
ogImage: ./cover.png
description: Notes from CS144 Lab 2.
---
```

## Local Development

Node.js 22.22.3 or newer is required.

```powershell
npm ci
npm run dev
```

The local site is available at `http://localhost:4321/` by default.

Before publishing, run:

```powershell
npm run lint
npm run format:check
npm run build
```

## Publishing

Run the included publishing script from PowerShell:

```powershell
.\publish.ps1 -Message "Update posts"
```

The script fetches remote changes, installs dependencies, checks and builds the site, commits the changes, and pushes them to GitHub. GitHub Actions then deploys the `main` branch to GitHub Pages.

Before building, it automatically removes trailing spaces/tabs and extra blank lines at EOF from changed or new UTF-8 text files. Markdown two-space hard line breaks are preserved. Ignored files, binary files, `AGENTS.md`, and `CLAUDE.md` are excluded. This cleanup also runs with `-DryRun`, which updates local files but does not commit or push.

To validate the project without committing or pushing:

```powershell
.\publish.ps1 -DryRun
```

## Tech Stack

- [Astro](https://astro.build/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Pagefind](https://pagefind.app/)
- [KaTeX](https://katex.org/)
- GitHub Pages

## Credits and License

This blog was originally based on [AstroPaper](https://github.com/satnaing/astro-paper). The original project uses the MIT License; its license and copyright notice remain in [LICENSE](LICENSE).
