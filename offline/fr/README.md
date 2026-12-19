# WikiBox Studio — Français

**WikiBox Studio** est un éditeur visuel de *wikiboxes* (infobox dans le style des encyclopédies MediaWiki). Il réunit dans un seul programme neuf types de boîtes qui se trouvaient auparavant dans des émulateurs séparés :

| Type | Usage |
|---|---|
| 👤 **Personne** | Biographies, personnalités et titulaires de fonctions (âge automatique, conjoints, fonctions, distinctions, signature) |
| 🎩 **Politique et dirigeants** | Chefs d’État, monarques, ministres, parlementaires, dirigeants de parti, judiciaires et religieux : 272 fonctions prêtes en 12 catégories, statut de chaque mandat (en fonction, par intérim, mort en fonction, en exil…), durée automatique, prédécesseur/successeur, sections libres, tableau d’historique électoral et 20 exemples. **Importer** ouvre aussi les projets `.json` et sauvegardes du Wikibox Political & Leadership Emulator |
| 🏛️ **Nation** | Pays, États, territoires et proto-États (superficie, population avec densité automatique, PIB, IDH, Gini, démographie avec graphiques) |
| 🗳️ **Élection** | Élections à candidats (un ou deux tours), législatives (tableau des partis et hémicycle) et référendums |
| 🎗️ **Parti** | Partis politiques (couleur du parti, idéologie, échiquier, boussole politique, sièges, résultats électoraux) |
| 🤝 **Alliance** | Alliances et blocs, avec une **carte du monde automatique** qui colore les pays membres |
| 🌐 **Organisation** | Organisations supranationales, avec les membres groupés par statut (à part entière, associé, observateur…) |
| 🏢 **Entreprise** | Entreprises et sociétés : logo, forme juridique, cotation, création avec âge automatique, personnalités clés, produits, finances avec flèches de tendance, actionnariat et filiales — avec **créateur de logo** et **générateur d’article** |
| 🎖️ **Militaire** | Forces armées nationales, unités, milices, groupes paramilitaires et insurgés |
| ⚔️ **Conflit** | Guerres et batailles jusqu’à 4 camps (belligérants, commandants, forces, pertes) |

Tout fonctionne dans le navigateur : sans serveur, sans installation et sans Internet.

---

## Mode d’emploi

1. **Ouvrez le programme :** double-cliquez sur `index.html` dans ce dossier.
2. **Choisissez le type** de wikibox dans la barre latérale gauche (Personne, Nation, Élection…). La première fois, chaque type s’ouvre avec un exemple rempli.
3. **Modifiez les champs** dans le panneau central. Les sections se déplient et se replient ; utilisez **Filtrer les champs…** pour trouver un champ par son nom.
4. **Regardez l’aperçu** à droite, mis à jour à chaque frappe. Basculez entre **Boîte seule**, **Article** (la boîte dans une page d’article) et **Mobile**. Utilisez **−/+** ou `Ctrl + molette` pour zoomer.
5. **Cliquez sur une ligne de l’aperçu** pour aller directement à son champ.
6. **Listes** (fonctions, candidats, membres, partis…) : bouton **＋ Ajouter**, flèches ▲▼ ou glisser-déposer pour réordonner, ⧉ pour dupliquer et ✕ pour retirer. Certaines listes acceptent l’**Ajout en masse** (un élément par ligne, champs séparés par `|`).
7. **Images :** dans tout champ d’image, **Choisir une image…** ouvre le sélecteur à cinq onglets :
   - **Lien (URL)** — adresse d’une image ou `File:Nom.svg` de Wikimedia Commons ;
   - **Importer un fichier** — image de votre ordinateur (enregistrée dans le navigateur et dans le JSON) ;
   - **Drapeaux** — 271 drapeaux de pays et d’organisations, intégrés ;
   - **Créateur de drapeaux** — bandes, croix, canton, triangle, étoiles, croissant, texte/emoji ;
   - **Symbole militaire** — symboles de style OTAN APP-6 (affiliation, fonction, échelon, QG).
8. **Sections communes à tous les types :**
   - **Lignes personnalisées** — lignes, en-têtes, sous-éléments, texte large ou images supplémentaires, en haut ou à la fin de la boîte ;
   - **Notes de bas de page** — notes numérotées ; appelez-les dans les champs avec `{{ref|1}}` ou `[^1]` ;
   - **Article (aperçu)** — titre, bandeau, introduction, sections et catégories pour le mode Article ;
   - **Apparence de la boîte** — largeur, police, thème clair/sombre de la boîte, couleurs du titre, des en-têtes, du fond, de la bordure et des liens, coins et ombre.
9. **Nouveau** crée une boîte vierge ; **Exemples** charge des modèles prêts ; **Mes wikiboxes** liste tout ce qui est enregistré (ouvrir, renommer, dupliquer, télécharger ou supprimer).
10. **Annuler/Rétablir** avec les boutons ↶ ↷ ou `Ctrl+Z` / `Ctrl+Y`.
11. Le bouton **🌓** change le thème de l’interface (automatique, clair, sombre) et le sélecteur de langue ouvre le même outil dans une autre langue, en conservant vos wikiboxes.

### Syntaxe acceptée dans les champs

| Vous tapez | Résultat |
|---|---|
| `[[Page]]`, `[[Page\|texte]]` | lien |
| `'''gras'''`, `''italique''` | mise en forme |
| `[https://exemple.org texte]` | lien externe |
| `{{flag\|fr}}`, `{{flagicon\|be}}` | drapeau avec nom / drapeau seul |
| `{{color box\|#cc0000}}` | carré de couleur |
| `{{small\|…}}`, `{{nowrap\|…}}`, `{{ubl\|a\|b}}`, `{{hlist\|a\|b}}` | petit texte, insécable et listes |
| `{{increase}}`, `{{decrease}}`, `{{steady}}`, `{{tick}}`, `{{cross}}` | ▲ ▼ ▬ ✔ ✘ |
| `{{convert\|100\|km2}}`, `{{start date\|1990\|5\|1}}` | conversion d’unités et date formatée |
| `* élément` / `# élément` | listes à puces / numérotées |
| Entrée ou `<br>` | retour à la ligne |

### Fonctions automatiques

- **Âge** calculé à partir des dates de naissance et de décès (dates partielles acceptées).
- **Densité de population**, conversion km² → milles carrés et catégories d’**IDH** et de **Gini**.
- **Pourcentages, participation, majorité et évolution des sièges** dans les élections (modifiables manuellement).
- **Hémicycle** du parlement et **carte du monde** des membres d’alliances.
- **Enregistrement automatique** dans le navigateur à chaque modification.

### Modèles complets et simulateur de page wiki

Chaque type suit les paramètres des vraies infobox MediaWiki :

| Type | Modèle équivalent | Points forts |
|---|---|---|
| Personne | `Infobox person` / `officeholder` / `royalty` | fonctions avec rang, statut (en fonction, par intérim, élu…), circonscription, majorité, nommé/proposé par et titulaires associés ; règnes avec couronnement, régent et héritier ; disparition, baptême, monuments, résidence, poids, conseils, autres affiliations |
| Personne — modules | `Infobox military person`, `scientist`, `musical artist`, `writer`, `Christian leader`, `sportsperson` | à activer dans **Modules** : carrière militaire, scientifique, musicale, littéraire, ecclésiastique, sportive et informations judiciaires |
| Nation | `Infobox country` (y compris anciens États) | entités précédentes/suivantes (avec drapeaux), années, événements de fondation et de dissolution, « aujourd’hui partie de », empire, époque, type de symbole, traduction de la devise, hymne royal, carte de localisation, langues régionales, tendance et rang Gini/IDH, réseau électrique, saint patron |
| Élection | `Infobox election` / `legislative election` / `referendum` | grille parlementaire avec chefs (chef depuis, siège du chef, élection précédente, sièges avant/nécessaires/obtenus, évolution), sièges à pourvoir, sondages, libellé « élu », tableau complet des résultats dans l’article |
| Parti | `Infobox political party` | fondateurs, président de groupe, porte-parole, légalisation, fusion, courants, numéro sur le bulletin, enregistrement, barres de composition par chambre |
| Alliance / Organisation | `Infobox organization` / `geopolitical organization` | ancien nom, objectif, zone desservie, langues de travail, organe principal, organisation mère, données cumulées ; libellés personnalisables, chambres, rangs, Gini, tendance de l’IDH |
| Entreprise | `Infobox company` | anciens noms, nom commercial, nom natif et romanisé ; forme juridique (cotée, privée, holding, publique…), cotation, ISIN, prédécesseur/successeur, création avec « il y a N ans », disparition et devenir, implantations, zone desservie, personnalités clés avec fonctions, produits, marques, production, services, chiffre d’affaires/résultat opérationnel/EBITDA/résultat net/capitalisation/valeur nette/actifs gérés/actif/capitaux propres avec année et ▲▼▬, actionnaires, membres, effectif, société mère, divisions, filiales ; six exemples prêts (Pantheon Industries Corp et d’autres) avec articles déjà rédigés |
| Militaire | `Infobox military unit` / `national military` / `war faction` | libellés personnalisables, saint patron, heures de vol, **aéronefs par rôle**, réserve humaine, importations/exportations ; pour milices et insurgés : idéologie, alliés, adversaires, zone d’opérations, financement, désignation terroriste |
| Conflit | `Infobox military conflict` | de 2 à 4 camps ; chaque section (belligérants, commandants, unités, forces, pertes) a **un onglet par camp** et un **éditeur d’éléments** : chaque élément a **son propre drapeau** (environ 1100 : actuels, historiques, Seconde Guerre mondiale, organisations internationales, non reconnus/sans État, Strangereal, TNO, simplifiés ou envoyés par vous), style normal/gras/italique, niveaux sous-élément (•) et auxiliaire (◦), séparateurs, statut du chef (†, ‡‡, exécuté, prisonnier, disparu, reddition) et ligne pleine largeur ; carte, boîte de campagne et 7 exemples prêts (Okinawa, Somme, Poltava, Lützen, Constantinople…) |

Le mode **Article** simule une page wiki complète, choisie dans **Article (aperçu) → Habillage de la page** : **Vector 2022** (sommaire latéral, onglets, bouton des langues), **Vector classique** et **MonoBook** (barre latérale avec navigation et outils), avec thème **clair/sombre**. Il comprend nom et slogan du wiki, description courte, bandeaux, coordonnées du titre, paragraphes, sections avec [modifier], **Voir aussi**, **Références** (issues des notes), **Liens externes**, **palettes de navigation**, catégories et pied de page de dernière modification. Le mode **Mobile** reproduit l’apparence Minerva, avec la boîte après le premier paragraphe.

### Outils entreprise, générateur d’article et références (v1.2)

- **Créateur de logo** — dans le sélecteur d’images, l’onglet **Créateur de logo** dessine un logo vectoriel original (disposition, police, 26 symboles ou monogramme, 9 formes, couleurs, sous-titre). **Surprenez-moi** 🎲 crée des variantes aléatoires ; **SVG** et **PNG** téléchargent le logo. Les réglages sont enregistrés avec l’image : le logo reste modifiable.
- **Générer l’article à partir des données** — la section **Générateur d’article** rédige l’introduction, les sections, un tableau financier, une navbox et les catégories à partir des données de la boîte (texte détaillé pour les entreprises ; une section par en-tête pour les autres types). `Ctrl+Z` annule.
- **Page : boîtes supplémentaires** — bandeaux (*ambox*, 6 styles), boîtes de citation, vignettes, infobox secondaires et tableaux, placés en haut, après l’introduction, dans une section donnée ou à la fin.
- **Notes et références** — les appels sont numérotés dans l’ordre d’apparition (la boîte d’abord, puis le texte) : `<ref>…</ref>`, `<ref name="x"/>`, `{{efn|…}}`, `{{ref|clé}}` ou `[^clé]` renvoyant à un élément des **Notes de bas de page** (type *Référence* [1] ou *Note explicative* [a]). La page affiche des sections **Notes** et **Références** distinctes, avec liens de retour ^ a b ; titres, nombre de colonnes et affichage des notes non citées se règlent dans **Article (aperçu)**.
- **Libellés et visibilité** — renommez ou masquez n’importe quelle ligne de la boîte sans modifier les données.
- **Drapeaux de toutes les bases, dans tous les onglets** — le sélecteur d’environ 1100 drapeaux (actuels, **Anglosphère**, historiques, Seconde Guerre mondiale, organisations, sans État, Strangereal, TNO, simplifiés et vos envois) fonctionne partout : le carré de drapeau des membres d’Organisation et des prédécesseurs/successeurs de Nation, **Ajouter un drapeau…** dans les listes de membres d’Alliance, le bouton 🏳 qui apparaît sur tout champ texte (insère `{{flag|…}}`) et **Toutes les bases de drapeaux…** dans le sélecteur d’images. Les drapeaux envoyés sont stockés dans la wikibox elle-même (clés `up:`) et suivent donc le JSON et le lien partagé. Les membres d’**Alliance** et le pays, l’allégeance, les alliés et les adversaires de **Militaire** sont des listes d’éléments dans le style de l’éditeur de conflits (drapeau par élément, style, sous-éléments, séparateurs).

---

## Exporter

Cliquez sur **Exporter** (ou `Ctrl+E`) et choisissez le format :

| Format | Ce qui est produit | Utilisation |
|---|---|---|
| **HTML** | La boîte avec le CSS intégré | **Copier** et coller dans n’importe quelle page, ou **Télécharger**. **Page HTML complète** crée un fichier `.html` autonome. |
| **Page wiki (HTML)** | La page entière dans l’habillage choisi (ou la version mobile) | S’ouvre dans n’importe quel navigateur comme une page wiki autonome. Dans **Image PNG**, l’option **Contenu** produit la boîte seule, la page entière ou la page mobile. |
| **Markdown** | Un tableau Markdown avec titre, images et lignes | Pour GitHub, les forums, Obsidian, Notion, etc. Les graphiques et cartes n’ont pas d’équivalent en Markdown. |
| **Image PNG** | La boîte seule, en haute résolution | Choisissez la résolution (1×–4×), le fond (blanc, transparent ou sombre) et la marge. **Télécharger le PNG** ou **Copier l’image**. Le bouton **PNG** de la barre d’aperçu ouvre directement cet onglet. |
| **JSON** | La wikibox complète (y compris les images importées) | **Cette wikibox** enregistre le document actuel ; **Sauvegarde de tout** enregistre tous les documents. Pour rouvrir, utilisez **Importer** (`Ctrl+O`) ou déposez le fichier `.json` sur la fenêtre. |
| **Wikicode (modèle)** | Code du modèle correspondant (`{{Infobox person}}`, `{{Infobox country}}`, `{{Infobox election}}`…) | À coller sur un wiki MediaWiki. Renseignez **Fichier sur le wiki** pour chaque image. |
| **Wikicode ({{Infobox}})** | Une `{{Infobox}}` générique | Fonctionne sur tout wiki et conserve libellés, en-têtes et couleurs. |
| **Article (wikicode)** | L’article entier en wikicode | Description courte, bandeaux, infobox, sections, `<ref>`/`{{efn}}` avec `{{Reflist}}`/`{{Notelist}}`, navbox et catégories — prêt à coller dans un wiki MediaWiki. |

Autres raccourcis : `Ctrl+S` télécharge le JSON de la wikibox actuelle et le bouton 🔗 copie un **lien de partage** qui contient toute la wikibox, compressée dans l’adresse elle-même.

> **Astuce PNG :** les images externes (par URL) n’apparaissent dans le PNG que si le site d’origine autorise CORS. Pour plus de sûreté, utilisez **Importer un fichier**, **Drapeaux**, **Créateur de drapeaux** ou **Symbole militaire**.

---

## Structure des dossiers

```
fr/
├── index.html            ← ouvrez ce fichier
├── README.md             ← ce guide
├── css/
│   └── app.css           ← apparence de l’interface (thèmes clair/sombre, mise en page adaptative)
├── img/
│   └── icon.svg          ← icône du programme
├── js/
│   ├── i18n.js           ← tous les textes de l’interface dans cette langue
│   ├── core.js           ← utilitaires, nombres, dates et syntaxe wiki
│   ├── render.js         ← CSS et HTML de la boîte, Markdown, wikicode, graphiques, carte et article
│   ├── page.js           ← simulateur de page wiki (Vector 2022, Vector classique, MonoBook, Minerva)
│   ├── schema.js         ← définition des champs et sections communes
│   ├── ui.js             ← fenêtres, menus, notifications et fichiers
│   ├── picker.js         ← sélecteur d’images, créateur de drapeaux et symboles militaires
│   ├── logo.js           ← créateur de logos (SVG original)
│   ├── flagpick.js       ← sélecteur de drapeaux par élément (conflits)
│   ├── store.js          ← enregistrement local, annuler/rétablir, JSON et liens
│   ├── editor.js         ← panneau d’édition généré automatiquement
│   ├── export.js         ← export HTML, Markdown, wikicode, PNG et JSON
│   ├── app.js            ← application, barre d’outils et raccourcis
│   └── types/            ← un fichier par type de wikibox
│       ├── person.js  nation.js  election.js  party.js
│       ├── alliance.js  organization.js  military.js
│       ├── company.js  company-ex.js (entreprise + exemples)
│       ├── conflict.js  conflict-ex.js
└── vendor/
    ├── flags.js          ← drapeaux (flag-icons, MIT)
    ├── flagpacks/        ← packs de drapeaux par élément, chargés à la demande (Wikimedia Commons et autres ; voir chaque pack)
    ├── world.js          ← carte du monde (@svg-maps/world, CC BY 4.0)
    ├── html2canvas.min.js← génération du PNG (MIT)
    └── LICENSES.md       ← licences tierces
```

---

## Configuration requise

- Un navigateur récent : Chrome, Edge, Firefox, Opera ou Safari (versions des 2–3 dernières années).
- Aucune installation, aucun serveur ni connexion Internet. Internet ne sert qu’aux images indiquées par URL ou depuis Wikimedia Commons.
- Les wikiboxes sont conservées dans le stockage local du navigateur (environ 5 Mo). Si vous utilisez beaucoup de grandes photos, faites régulièrement des sauvegardes JSON.
- Effacer les données du navigateur supprime les wikiboxes enregistrées : gardez d’abord une **Sauvegarde de tout**.

---

Projet indépendant qui émule l’apparence des infobox MediaWiki ; il n’est pas affilié à Wikipédia ni à la Fondation Wikimedia. Les exemples sont fictifs.

**Powered by Pantheon Team**
