# WikiBox Studio

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md) · [Français](README.fr.md) · [Русский](README.ru.md) · [العربية](README.ar.md)

Éditeur tout-en-un d’infobox façon Wikipédia (wikiboxes) — 14 types de boîtes, simulateur complet de page MediaWiki, ~1100 drapeaux, créateur de logos et générateur d’article. Fonctionne hors ligne, en ligne et comme application Windows, en 6 langues.

## 🌐 L’utiliser en ligne

Rien à installer — ouvrez-le dans le navigateur :

| Langue | Lien |
|---|---|
| Anglais | [https://regulusanon.github.io/WikiboxStudio/github-pages/en/](https://regulusanon.github.io/WikiboxStudio/github-pages/en/) |
| Portugais (Brésil) | [https://regulusanon.github.io/WikiboxStudio/github-pages/pt-BR/](https://regulusanon.github.io/WikiboxStudio/github-pages/pt-BR/) |
| Espagnol | [https://regulusanon.github.io/WikiboxStudio/github-pages/es/](https://regulusanon.github.io/WikiboxStudio/github-pages/es/) |
| Français | [https://regulusanon.github.io/WikiboxStudio/github-pages/fr/](https://regulusanon.github.io/WikiboxStudio/github-pages/fr/) |
| Russe | [https://regulusanon.github.io/WikiboxStudio/github-pages/ru/](https://regulusanon.github.io/WikiboxStudio/github-pages/ru/) |
| Arabe (RTL) | [https://regulusanon.github.io/WikiboxStudio/github-pages/ar/](https://regulusanon.github.io/WikiboxStudio/github-pages/ar/) |
| Choix de la langue | [https://regulusanon.github.io/WikiboxStudio/github-pages/](https://regulusanon.github.io/WikiboxStudio/github-pages/) |

## ⬇️ Téléchargements

- **Windows 1.4.0 (installateur) :** [WikiBox-Studio_1.4.0_x64-setup.exe](https://github.com/RegulusAnon/WikiboxStudio/raw/main/desktop/windows/WikiBox-Studio_1.4.0_x64-setup.exe)
- **Windows 1.4.0 (portable, sans installation) :** [desktop/windows/portable](https://github.com/RegulusAnon/WikiboxStudio/tree/main/desktop/windows/portable) — gardez `WikiBox-Studio.exe` et `WebView2Loader.dll` ensemble
- **Version hors ligne (tout système) :** [téléchargez le dépôt en ZIP](https://github.com/RegulusAnon/WikiboxStudio/archive/refs/heads/main.zip), ouvrez `offline/` et double-cliquez sur `index.html` (ou `offline/<langue>/index.html`)

## 🧩 Types de boîtes

**[v1.4.0](RELEASE-1.4.0.md)** · **[v1.3.1](RELEASE-1.3.1.md)** · **[v1.3.0](RELEASE-1.3.0.md)** · Parlement · Événements (passés, en cours et à venir) · Langues · Théories scientifiques · Équipements

- 👤 **Personne** — biographie, titulaire de fonction, royauté, avec modules (militaire, science, musique, littérature, religion, sport, crime)
- 🎩 **Politique et dirigeants** — 272 fonctions, statut et durée du mandat, succession, historique électoral ; importe les projets du Wikibox Political & Leadership Emulator
- 🏛️ **Nation** — pays et États disparus, prédécesseurs/successeurs avec drapeaux
- 🗳️ **Élection** — candidats, grille parlementaire et référendums
- 🎗️ **Parti**
- 🤝 **Alliance** — carte du monde automatique des membres
- 🌐 **Organisation** — organisations supranationales et géopolitiques
- 🏢 **Entreprise** — Infobox company, créateur de logo, finances avec tendances
- 🎖️ **Militaire** — forces armées, unités, milices, groupes armés
- ⚔️ **Conflit** — jusqu’à 4 camps, un onglet par camp, un drapeau par élément

## ✨ Points forts

- **Simulateur de page wiki :** Vector 2022, Vector (2010), MonoBook et Minerva (mobile), clair/sombre, sommaire, notes et références numérotées avec retours ^ a b, navbox, catégories
- **~1100 drapeaux** dans un seul sélecteur : actuels, Anglosphère (266), historiques, Seconde Guerre mondiale, organisations internationales, non reconnus/sans État, Strangereal, TNO, simplifiés — ou envoyez les vôtres
- **Éditeur d’éléments** (comme dans wikiboxmileditor) dans Conflit, Alliance et Militaire : drapeau, style, sous-éléments, séparateurs, statut du chef
- **Créateur de logos** (SVG original) et **générateur d’article** à partir des données de la boîte
- **Exports :** HTML, page wiki complète (HTML), Markdown, wikicode (`{{Infobox …}}`, `{{Infobox}}` universelle ou l’article entier), PNG et JSON
- Aperçu en direct, sauvegarde automatique dans le navigateur, annuler/rétablir, import/sauvegarde JSON et liens de partage

## 📖 Documentation complète

Le guide complet (utilisation, export, arborescence, prérequis) se trouve dans le dossier de chaque langue :

[English](offline/en/README.md) · [Português](offline/pt-BR/README.md) · [Español](offline/es/README.md) · [Français](offline/fr/README.md) · [Русский](offline/ru/README.md) · [العربية](offline/ar/README.md)

## 📁 Structure du dépôt

```
offline/        la même application, s’ouvre d’un double-clic (file://), un dossier par langue
github-pages/   la même application en chemins relatifs — la version liée ci-dessus
desktop/        projet Tauri 2 + windows/ (installateur et .exe portable)
```

**Prérequis :** n’importe quel navigateur récent (Chrome, Edge, Firefox, Safari). L’application Windows nécessite Windows 10/11 avec WebView2 (déjà inclus dans Windows 11).

## ⚖️ Crédits et licences

Drapeaux : flag-icons (MIT), Wikimedia Commons (chaque fichier a sa propre licence), les packs de wikiboxmileditor et le pack « Anglosphere Flags » (recréations schématiques). Les drapeaux fictifs (Strangereal, TNO) appartiennent à leurs créateurs. Détails dans `LICENSES.md` dans le dossier de chaque langue.
