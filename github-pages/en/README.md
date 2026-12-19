# WikiBox Studio — English

**WikiBox Studio** is a visual editor for *wikiboxes* (MediaWiki-style information boxes). It brings together, in one program, nine box types that used to live in separate emulators:

| Type | What it is for |
|---|---|
| 👤 **Person** | Biographies, public figures and officeholders (automatic age, spouses, offices, awards, signature) |
| 🎩 **Political & Leadership** | Heads of state, monarchs, ministers, legislators, party, judicial and religious leaders: 272 ready-made offices in 12 categories, status of each term (in office, acting, died in office, in exile…), automatic duration, preceded/succeeded by, free sections, electoral history table and 20 demos. **Import** also opens `.json` projects and backups from the Wikibox Political & Leadership Emulator |
| 🏛️ **Nation** | Countries, states, territories and proto-states (area, population with automatic density, GDP, HDI, Gini, demographics with charts) |
| 🗳️ **Election** | Candidate elections (one or two rounds), legislative elections (party table and hemicycle) and referendums |
| 🎗️ **Party** | Political parties (party colour, ideology, spectrum, political compass, seats, election results) |
| 🤝 **Alliance** | Alliances and blocs, with an **automatic world map** that colours member countries |
| 🌐 **Organization** | Supranational organizations, with members grouped by status (full, associate, observer…) |
| 🏢 **Company** | Companies and corporations: logo, type, stock listing, founding with automatic age, key people, products, financials with trend arrows, ownership and subsidiaries — includes a **logo maker** and an **article generator** |
| 🎖️ **Military** | National armed forces, units, militias, paramilitary and insurgent groups |
| ⚔️ **Conflict** | Wars and battles with up to 4 sides (belligerents, commanders, strength, casualties) |

Everything runs in the browser — no server, no installation and no internet required.

---

## How to use

1. **Open the program:** double-click `index.html` in this folder.
2. **Pick a type** of wikibox in the left sidebar (Person, Nation, Election…). The first time, each type opens with a filled-in example.
3. **Edit the fields** in the central panel. Sections can be expanded and collapsed; use **Filter fields…** to find a field by name.
4. **Watch the preview** on the right, updated on every keystroke. Switch between **Box only**, **Article** (the box inside an article page) and **Mobile**. Use **−/+** or `Ctrl + mouse wheel` to zoom.
5. **Click a row in the preview** to jump straight to its field.
6. **Lists** (offices, candidates, members, parties…): **＋ Add** button, ▲▼ arrows or drag and drop to reorder, ⧉ to duplicate and ✕ to remove. Some lists support **Bulk add** (one item per line, fields separated by `|`).
7. **Images:** in any image field, **Choose image…** opens the picker with five tabs:
   - **Link (URL)** — an image address or a Wikimedia Commons `File:Name.svg`;
   - **Upload file** — an image from your computer (stored in the browser and in the JSON);
   - **Flags** — 271 built-in flags of countries and organizations;
   - **Flag maker** — stripes, crosses, canton, triangle, stars, crescent, text/emoji;
   - **Military symbol** — NATO APP-6 style symbols (affiliation, function, echelon, HQ).
8. **Sections shared by every type:**
   - **Custom rows** — extra rows, headers, sub-items, wide text or images, at the top or at the end of the box;
   - **Footnotes** — numbered notes; reference them in fields with `{{ref|1}}` or `[^1]`;
   - **Article (preview)** — title, hatnote, lead, sections and categories for Article mode;
   - **Box appearance** — width, font, light/dark box theme, colours of the title, headers, background, border and links, corners and shadow.
9. **New** creates a blank box; **Examples** loads ready-made templates; **My wikiboxes** lists everything you saved (open, rename, duplicate, download or delete).
10. **Undo/Redo** with the ↶ ↷ buttons or `Ctrl+Z` / `Ctrl+Y`.
11. The **🌓** button switches the interface theme (automatic, light, dark) and the language selector opens the same tool in another language, keeping your wikiboxes.

### Markup accepted in fields

| You type | Result |
|---|---|
| `[[Page]]`, `[[Page\|text]]` | link |
| `'''bold'''`, `''italic''` | formatting |
| `[https://example.org text]` | external link |
| `{{flag\|gb}}`, `{{flagicon\|fr}}` | flag with name / flag only |
| `{{color box\|#cc0000}}` | colour square |
| `{{small\|…}}`, `{{nowrap\|…}}`, `{{ubl\|a\|b}}`, `{{hlist\|a\|b}}` | small text, no wrapping and lists |
| `{{increase}}`, `{{decrease}}`, `{{steady}}`, `{{tick}}`, `{{cross}}` | ▲ ▼ ▬ ✔ ✘ |
| `{{convert\|100\|km2}}`, `{{start date\|1990\|5\|1}}` | unit conversion and formatted date |
| `* item` / `# item` | bulleted / numbered lists |
| Enter or `<br>` | line break |

### Automatic features

- **Age** calculated from birth and death dates (partial dates are accepted).
- **Population density**, km² → square miles conversion and **HDI** and **Gini** categories.
- **Percentages, turnout, majority and seat change** in elections (can be overridden manually).
- **Hemicycle** parliament diagram and **world map** of alliance members.
- **Automatic saving** in the browser on every change.

### Full templates and wiki page simulator

Each type follows the parameters of the real MediaWiki infoboxes:

| Type | Equivalent template | Highlights |
|---|---|---|
| Person | `Infobox person` / `officeholder` / `royalty` | offices with order, status (incumbent, acting, elect…), constituency, majority, appointed/nominated by and associated officeholders; reigns with coronation, regent and heir; disappearance, baptism, monuments, residence, weight, boards, other affiliations |
| Person — modules | `Infobox military person`, `scientist`, `musical artist`, `writer`, `Christian leader`, `sportsperson` | turn on in **Modules**: military service, scientific, musical, writing, ecclesiastical and sports careers, plus criminal details |
| Nation | `Infobox country` (including former states) | preceded/succeeded by (with flags), years, founding and dissolution events, “today part of”, empire, era, symbol type, motto translation, royal anthem, locator map, regional languages, Gini/HDI trend and rank, mains electricity, patron saint |
| Election | `Infobox election` / `legislative election` / `referendum` | parliamentary grid with leaders (leader since, leader’s seat, last election, seats before/needed/won, swing), seats up for election, opinion polls, “elected” label, full results table in the article |
| Party | `Infobox political party` | founders, parliamentary leader, spokesperson, legalised, merged into, factions, ballot number, registration, composition bars per chamber |
| Alliance / Organization | `Infobox organization` / `geopolitical organization` | former name, purpose, region served, working languages, main organ, parent organization, combined data; custom labels, chambers, ranks, Gini, HDI trend |
| Company | `Infobox company` | former, trade, native and romanized names; type (public, private, holding, state-owned…), traded as, ISIN, predecessor/successor, founded with “N years ago”, defunct and fate, locations, area served, key people with roles, products, brands, production, services, revenue/operating income/EBITDA/net income/market cap/net worth/AUM/assets/equity with year and ▲▼▬, owners, members, employees, parent, divisions, subsidiaries; six ready examples (Pantheon Industries Corp and others) with pre-written articles |
| Military | `Infobox military unit` / `national military` / `war faction` | custom labels, patron, flying hours, **aircraft by role**, manpower (available, fit, reaching age), imports/exports; for militias and insurgents: ideology, allies, opponents, area of operations, revenue, terrorist designation |
| Conflict | `Infobox military conflict` | 2 to 4 sides; each section (belligerents, commanders, units, strength, casualties) has **one tab per side** and an **item editor**: every item has its **own flag** (about 1100 flags: current, historical, WWII, international organizations, unrecognized/stateless, Strangereal, TNO, simplified, or your own uploads), plain/bold/italic style, sub-item (•) and auxiliary (◦) levels, dividers, leader status (†, ‡‡, executed, POW, MIA, surrendered) and a full-width line; map, campaign box and 7 ready examples (Okinawa, Somme, Poltava, Lützen, Constantinople…) |

**Article** mode simulates a complete wiki page, chosen in **Article (preview) → Page skin**: **Vector 2022** (sidebar table of contents, tabs, language button), **Vector legacy** and **MonoBook** (sidebar with navigation and tools), plus a **light/dark** theme. It includes wiki name and tagline, short description, hatnotes, title coordinates, paragraphs, sections with [edit], **See also**, **References** (built from the footnotes), **External links**, **navigation boxes**, categories and a last-edited footer. **Mobile** mode reproduces the Minerva look, with the box after the first paragraph.

### Company tools, article generator and references (v1.2)

- **Logo maker** — in the image picker, the **Logo maker** tab draws an original vector logo (layout, font, 26 symbols or a monogram, 9 containers, colours, tagline). **Surprise me** 🎲 creates random variations; **SVG** and **PNG** download the logo. The settings are saved with the image, so the logo stays editable.
- **Generate article from the data** — the **Article generator** section writes the introduction, sections, a financial table, a navbox and categories from the box data (a detailed text for companies, one section per box header for the other types). `Ctrl+Z` undoes it.
- **Page: extra boxes** — notices (*ambox*, 6 styles), quote boxes, thumbnail images, secondary infoboxes and tables, placed at the top, after the introduction, inside a given section or at the end.
- **Notes and references** — citations are numbered in the order they appear (box first, then text): `<ref>…</ref>`, `<ref name="x"/>`, `{{efn|…}}`, `{{ref|key}}` or `[^key]` pointing to an item of **Footnotes** (kind *Reference* [1] or *Explanatory note* [a]). The page shows separate **Notes** and **References** sections with ^ a b back-links; their titles, the number of columns and whether to list uncited notes are set in **Article (preview)**.
- **Labels & visibility** — rename or hide any row of the box without changing the data.
- **Flags from every database, in every tab** — the ~1100-flag picker (current, **Anglosphere**, historical, WWII, organizations, stateless, Strangereal, TNO, simplified and your own uploads) works everywhere: the flag square in Organization members and Nation predecessors/successors, **Add flag…** in Alliance member lists, the 🏳 button that appears on any text field (inserts `{{flag|…}}`), and **All flag databases…** in the image picker. Uploaded flags are stored inside the wikibox itself (`up:` keys), so they travel with JSON exports and shared links. **Alliance** members and **Military** country, allegiance, allies and opponents are item lists in the style of the conflict editor (flag per item, style, sub-items, dividers).

---

## How to export

Click **Export** (or `Ctrl+E`) and choose the format:

| Format | What it produces | How to use it |
|---|---|---|
| **HTML** | The box with embedded CSS | **Copy** and paste into any page, or **Download**. **Full HTML page** creates a standalone `.html` file. |
| **Wiki page (HTML)** | The whole page in the chosen skin (or the mobile version) | Opens in any browser as a standalone wiki page. In **PNG image**, the **Content** option renders the box only, the whole page or the mobile page. |
| **Markdown** | A Markdown table with title, images and rows | For GitHub, forums, Obsidian, Notion, etc. Charts and maps have no Markdown equivalent. |
| **PNG image** | Only the box, in high resolution | Choose the resolution (1×–4×), the background (white, transparent or dark) and the margin. **Download PNG** or **Copy image**. The **PNG** button in the preview bar opens this tab directly. |
| **JSON** | The complete wikibox (including uploaded images) | **This wikibox** saves the current document; **Backup of all** saves every document. To reopen, use **Import** (`Ctrl+O`) or drop the `.json` file onto the window. |
| **Wikitext (template)** | Code for the matching template (`{{Infobox person}}`, `{{Infobox country}}`, `{{Infobox election}}`…) | To paste into a MediaWiki wiki. Fill in **Wiki file name** for each image. |
| **Wikitext ({{Infobox}})** | A generic `{{Infobox}}` | Works on any wiki and keeps labels, headers and colours. |
| **Article (wikitext)** | The whole article in wikitext | Short description, notices, infobox, sections, `<ref>`/`{{efn}}` with `{{Reflist}}`/`{{Notelist}}`, navboxes and categories — ready to paste into a MediaWiki wiki. |

Other shortcuts: `Ctrl+S` downloads the current wikibox as JSON, and the 🔗 button copies a **shareable link** that contains the whole wikibox, compressed into the address itself.

> **PNG tip:** external images (by URL) only appear in the PNG if the source site allows CORS. To be safe, use **Upload file**, **Flags**, **Flag maker** or **Military symbol**.

---

## Folder structure

```
en/
├── index.html            ← open this file
├── README.md             ← this guide
├── css/
│   └── app.css           ← interface look (light/dark themes, responsive layout)
├── img/
│   └── icon.svg          ← program icon
├── js/
│   ├── i18n.js           ← every interface string in this language
│   ├── core.js           ← utilities, numbers, dates and wiki markup
│   ├── render.js         ← box CSS and HTML, Markdown, wikitext, charts, map and article
│   ├── page.js           ← wiki page simulator (Vector 2022, Vector legacy, MonoBook, Minerva)
│   ├── schema.js         ← field definitions and shared sections
│   ├── ui.js             ← dialogs, menus, notifications and files
│   ├── picker.js         ← image picker, flag maker and military symbols
│   ├── logo.js           ← logo maker (original SVG logos)
│   ├── flagpick.js       ← per-item flag picker (conflicts)
│   ├── store.js          ← local saving, undo/redo, JSON and links
│   ├── editor.js         ← automatically generated editing panel
│   ├── export.js         ← HTML, Markdown, wikitext, PNG and JSON export
│   ├── app.js            ← application, toolbar and shortcuts
│   └── types/            ← one file per wikibox type
│       ├── person.js  nation.js  election.js  party.js
│       ├── alliance.js  organization.js  military.js
│       ├── company.js  company-ex.js (company + examples)
│       ├── conflict.js  conflict-ex.js
└── vendor/
    ├── flags.js          ← flags (flag-icons, MIT)
    ├── flagpacks/        ← per-item flag packs, loaded on demand (Wikimedia Commons and others; see each pack)
    ├── world.js          ← world map (@svg-maps/world, CC BY 4.0)
    ├── html2canvas.min.js← PNG rendering (MIT)
    └── LICENSES.md       ← third-party licences
```

---

## Requirements

- A modern browser: Chrome, Edge, Firefox, Opera or Safari (versions from the last 2–3 years).
- No installation, server or internet connection. The internet is only used for images you point to by URL or on Wikimedia Commons.
- Wikiboxes are kept in the browser's local storage (about 5 MB). If you use many large photos, make JSON backups from time to time.
- Clearing the browser's data deletes saved wikiboxes — keep a **Backup of all** first.

---

Independent project that emulates the look of MediaWiki information boxes; it is not affiliated with Wikipedia or the Wikimedia Foundation. The examples are fictional.

**Powered by Pantheon Team**
