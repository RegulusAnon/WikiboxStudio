# WikiBox Studio

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md) · [Français](README.fr.md) · [Русский](README.ru.md) · [العربية](README.ar.md)

All-in-one editor for Wikipedia-style infoboxes (wikiboxes) — 14 box types, a full MediaWiki page simulator, ~1100 flags, logo maker and article generator. Works offline, online and as a Windows app, in 6 languages.

## 🌐 Use it online

No installation — open it in your browser:

| Language | Link |
|---|---|
| English | [https://regulusanon.github.io/WikiboxStudio/github-pages/en/](https://regulusanon.github.io/WikiboxStudio/github-pages/en/) |
| Portuguese (Brazil) | [https://regulusanon.github.io/WikiboxStudio/github-pages/pt-BR/](https://regulusanon.github.io/WikiboxStudio/github-pages/pt-BR/) |
| Spanish | [https://regulusanon.github.io/WikiboxStudio/github-pages/es/](https://regulusanon.github.io/WikiboxStudio/github-pages/es/) |
| French | [https://regulusanon.github.io/WikiboxStudio/github-pages/fr/](https://regulusanon.github.io/WikiboxStudio/github-pages/fr/) |
| Russian | [https://regulusanon.github.io/WikiboxStudio/github-pages/ru/](https://regulusanon.github.io/WikiboxStudio/github-pages/ru/) |
| Arabic (RTL) | [https://regulusanon.github.io/WikiboxStudio/github-pages/ar/](https://regulusanon.github.io/WikiboxStudio/github-pages/ar/) |
| Language chooser | [https://regulusanon.github.io/WikiboxStudio/github-pages/](https://regulusanon.github.io/WikiboxStudio/github-pages/) |

## ⬇️ Download

- **Windows 1.4.0 (installer):** [WikiBox-Studio_1.4.0_x64-setup.exe](https://github.com/RegulusAnon/WikiboxStudio/raw/main/desktop/windows/WikiBox-Studio_1.4.0_x64-setup.exe)
- **Windows 1.4.0 (portable, no installation):** [desktop/windows/portable](https://github.com/RegulusAnon/WikiboxStudio/tree/main/desktop/windows/portable) — keep `WikiBox-Studio.exe` and `WebView2Loader.dll` together
- **Offline version (any system):** [download the repository as ZIP](https://github.com/RegulusAnon/WikiboxStudio/archive/refs/heads/main.zip), open `offline/` and double-click `index.html` (or `offline/<language>/index.html`)

## 🧩 Box types

**[v1.4.0](RELEASE-1.4.0.md)** · **[v1.3.1](RELEASE-1.3.1.md)** · **[v1.3.0](RELEASE-1.3.0.md)** · Parliament · Events (historical, ongoing, upcoming) · Languages · Scientific theories · Equipment

- 👤 **Person** — biography, officeholder, royalty, with modules (military, science, music, writing, religion, sport, crime)
- 🎩 **Political & Leadership** — 272 offices, term status and duration, succession, electoral history; imports projects from the Wikibox Political & Leadership Emulator
- 🏛️ **Nation** — countries and former states, predecessors/successors with flags
- 🗳️ **Election** — candidates, parliamentary grid and referendums
- 🎗️ **Party**
- 🤝 **Alliance** — automatic world map of members
- 🌐 **Organization** — supranational and geopolitical organizations
- 🏢 **Company** — Infobox company, logo maker, financials with trends
- 🎖️ **Military** — armed forces, units, militias, armed groups
- ⚔️ **Conflict** — up to 4 sides, one tab per side, a flag on every item

## ✨ Highlights

- **Wiki page simulator:** Vector 2022, Vector (2010), MonoBook and Minerva (mobile), light/dark, table of contents, notes and numbered references with ^ a b back-links, navboxes, categories
- **~1100 flags** in one picker: current, Anglosphere (266), historical, WWII, international organizations, unrecognized/stateless, Strangereal, TNO, simplified — or upload your own
- **Item editor** (as in wikiboxmileditor) in Conflict, Alliance and Military: flag, style, sub-items, dividers, leader status
- **Logo maker** (original SVG logos) and **article generator** from the box data
- **Exports:** HTML, full wiki page (HTML), Markdown, wikitext (`{{Infobox …}}`, universal `{{Infobox}}` or the whole article), PNG and JSON
- Live preview, autosave in the browser, undo/redo, JSON import/backup and share links

## 📖 Full documentation

The complete guide (how to use, exporting, folder structure, requirements) is inside each language folder:

[English](offline/en/README.md) · [Português](offline/pt-BR/README.md) · [Español](offline/es/README.md) · [Français](offline/fr/README.md) · [Русский](offline/ru/README.md) · [العربية](offline/ar/README.md)

## 📁 Repository structure

```
offline/        same app, opens with a double-click (file://), one folder per language
github-pages/   same app, relative paths — the version linked above
desktop/        Tauri 2 project + windows/ (installer, portable .exe)
```

**Requirements:** any modern browser (Chrome, Edge, Firefox, Safari). The Windows app needs Windows 10/11 with WebView2 (already included in Windows 11).

## ⚖️ Credits and licences

Flags: flag-icons (MIT), Wikimedia Commons (each file has its own licence), the wikiboxmileditor packs and the “Anglosphere Flags” pack (schematic re-creations). Fictional flags (Strangereal, TNO) belong to their creators. Details in `LICENSES.md` inside each language folder.
