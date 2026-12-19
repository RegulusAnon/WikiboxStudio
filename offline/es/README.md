# WikiBox Studio — Español

**WikiBox Studio** es un editor visual de *wikiboxes* (fichas de información al estilo de las enciclopedias MediaWiki). Reúne en un solo programa nueve tipos de ficha que antes estaban en emuladores separados:

| Tipo | Para qué sirve |
|---|---|
| 👤 **Persona** | Biografías, figuras públicas y cargos (edad automática, cónyuges, cargos, premios, firma) |
| 🎩 **Político y liderazgo** | Jefes de Estado, monarcas, ministros, legisladores, líderes de partido, judiciales y religiosos: 272 cargos listos en 12 categorías, estado de cada mandato (en el cargo, interino, murió en el cargo, en el exilio…), duración automática, predecesor/sucesor, secciones libres, tabla de historial electoral y 20 ejemplos. **Importar** también abre proyectos `.json` y copias de seguridad del Wikibox Political & Leadership Emulator |
| 🏛️ **Nación** | Países, Estados, territorios y protoestados (superficie, población con densidad automática, PIB, IDH, Gini, demografía con gráficos) |
| 🗳️ **Elección** | Elecciones con candidatos (una o dos vueltas), legislativas (tabla de partidos y hemiciclo) y referéndums |
| 🎗️ **Partido** | Partidos políticos (color del partido, ideología, espectro, brújula política, escaños, resultados electorales) |
| 🤝 **Alianza** | Alianzas y bloques, con **mapamundi automático** que colorea los países miembros |
| 🌐 **Organización** | Organizaciones supranacionales, con miembros agrupados por estatus (pleno, asociado, observador…) |
| 🏢 **Empresa** | Empresas y corporaciones: logotipo, tipo, cotización, fundación con antigüedad automática, personas clave, productos, finanzas con flechas de tendencia, propiedad y filiales — incluye **creador de logotipos** y **generador de artículos** |
| 🎖️ **Militar** | Fuerzas armadas nacionales, unidades, milicias, grupos paramilitares e insurgentes |
| ⚔️ **Conflicto** | Guerras y batallas con hasta 4 bandos (beligerantes, comandantes, fuerzas, bajas) |

Todo funciona en el navegador: sin servidor, sin instalación y sin internet.

---

## Cómo usar

1. **Abre el programa:** haz doble clic en `index.html` de esta carpeta.
2. **Elige el tipo** de wikibox en la barra lateral izquierda (Persona, Nación, Elección…). La primera vez, cada tipo se abre con un ejemplo completo.
3. **Edita los campos** en el panel central. Las secciones se pueden abrir y cerrar; usa **Filtrar campos…** para encontrar un campo por su nombre.
4. **Mira la vista previa** a la derecha, que se actualiza con cada tecla. Cambia entre **Solo la ficha**, **Artículo** (la ficha dentro de una página de artículo) y **Móvil**. Usa **−/+** o `Ctrl + rueda del ratón` para el zoom.
5. **Haz clic en una fila de la vista previa** para ir directamente a su campo.
6. **Listas** (cargos, candidatos, miembros, partidos…): botón **＋ Añadir**, flechas ▲▼ o arrastrar para reordenar, ⧉ para duplicar y ✕ para quitar. Algunas listas admiten **Añadir en bloque** (un elemento por línea, campos separados por `|`).
7. **Imágenes:** en cualquier campo de imagen, **Elegir imagen…** abre el selector con cinco pestañas:
   - **Enlace (URL)** — dirección de la imagen o `File:Nombre.svg` de Wikimedia Commons;
   - **Subir archivo** — imagen del ordenador (se guarda en el navegador y en el JSON);
   - **Banderas** — 271 banderas de países y organizaciones, incluidas;
   - **Creador de banderas** — franjas, cruces, cantón, triángulo, estrellas, media luna, texto/emoji;
   - **Símbolo militar** — símbolos al estilo OTAN APP-6 (afiliación, función, escalón, cuartel general).
8. **Secciones comunes a todos los tipos:**
   - **Filas personalizadas** — filas, encabezados, subelementos, texto ancho o imágenes extra, arriba o al final de la ficha;
   - **Notas al pie** — notas numeradas; llámalas en los campos con `{{ref|1}}` o `[^1]`;
   - **Artículo (vista previa)** — título, nota de cabecera, introducción, secciones y categorías para el modo Artículo;
   - **Aspecto de la ficha** — ancho, fuente, tema claro/oscuro de la ficha, colores del título, encabezados, fondo, borde y enlaces, esquinas y sombra.
9. **Nuevo** crea una ficha en blanco; **Ejemplos** carga modelos listos; **Mis wikiboxes** lista todo lo guardado (abrir, renombrar, duplicar, descargar o eliminar).
10. **Deshacer/Rehacer** con los botones ↶ ↷ o `Ctrl+Z` / `Ctrl+Y`.
11. El botón **🌓** cambia el tema de la interfaz (automático, claro, oscuro) y el selector de idioma abre la misma herramienta en otro idioma, conservando tus wikiboxes.

### Marcado admitido en los campos

| Escribes | Resultado |
|---|---|
| `[[Página]]`, `[[Página\|texto]]` | enlace |
| `'''negrita'''`, `''cursiva''` | formato |
| `[https://ejemplo.org texto]` | enlace externo |
| `{{flag\|es}}`, `{{flagicon\|fr}}` | bandera con nombre / solo la bandera |
| `{{color box\|#cc0000}}` | cuadro de color |
| `{{small\|…}}`, `{{nowrap\|…}}`, `{{ubl\|a\|b}}`, `{{hlist\|a\|b}}` | texto pequeño, sin salto y listas |
| `{{increase}}`, `{{decrease}}`, `{{steady}}`, `{{tick}}`, `{{cross}}` | ▲ ▼ ▬ ✔ ✘ |
| `{{convert\|100\|km2}}`, `{{start date\|1990\|5\|1}}` | conversión de unidades y fecha formateada |
| `* elemento` / `# elemento` | listas con viñetas / numeradas |
| Intro o `<br>` | salto de línea |

### Funciones automáticas

- **Edad** calculada a partir de las fechas de nacimiento y fallecimiento (admite fechas parciales).
- **Densidad de población**, conversión km² → millas cuadradas y categorías de **IDH** y **Gini**.
- **Porcentajes, participación, mayoría y variación de escaños** en las elecciones (se pueden sustituir manualmente).
- **Hemiciclo** del parlamento y **mapamundi** de los miembros de alianzas.
- **Guardado automático** en el navegador con cada cambio.

### Plantillas completas y simulador de página wiki

Cada tipo sigue los parámetros de las fichas reales de MediaWiki:

| Tipo | Plantilla equivalente | Destacados |
|---|---|---|
| Persona | `Infobox person` / `officeholder` / `royalty` | cargos con orden, estado (en el cargo, interino, electo…), circunscripción, mayoría, nombrado/propuesto por y cargos asociados; reinados con coronación, regente y heredero; desaparición, bautismo, monumentos, residencia, peso, consejos, otras afiliaciones |
| Persona — módulos | `Infobox military person`, `scientist`, `musical artist`, `writer`, `Christian leader`, `sportsperson` | actívalos en **Módulos**: servicio militar, carrera científica, musical, literaria, eclesiástica, deportiva e información criminal |
| Nación | `Infobox country` (también Estados desaparecidos) | precedido/sucedido por (con banderas), años, eventos de fundación y disolución, «actualmente parte de», imperio, época, tipo de símbolo, traducción del lema, himno real, mapa de ubicación, idiomas regionales, tendencia y puesto de Gini/IDH, red eléctrica, patrón |
| Elección | `Infobox election` / `legislative election` / `referendum` | cuadrícula parlamentaria con líderes (líder desde, escaño del líder, última elección, escaños antes/necesarios/obtenidos, variación), escaños en disputa, encuestas, etiqueta «electo», tabla de resultados completa en el artículo |
| Partido | `Infobox political party` | fundadores, líder parlamentario, portavoz, legalización, fusión, facciones, número en la papeleta, registro, barras de composición por cámara |
| Alianza / Organización | `Infobox organization` / `geopolitical organization` | antiguo nombre, propósito, región, idiomas de trabajo, órgano principal, organización matriz, datos combinados; etiquetas personalizables, cámaras, puestos, Gini, tendencia del IDH |
| Empresa | `Infobox company` | nombres anteriores, comercial, nativo y romanizado; tipo (cotizada, privada, holding, estatal…), cotización, ISIN, predecesora/sucesora, fundación con “hace N años”, disolución y destino, establecimientos, área servida, personas clave con cargos, productos, marcas, producción, servicios, ingresos/resultado operativo/EBITDA/beneficio neto/capitalización/patrimonio/AUM/activos/patrimonio neto con año y ▲▼▬, propietarios, miembros, empleados, matriz, divisiones, filiales; seis ejemplos listos (Pantheon Industries Corp y otros) con artículos ya redactados |
| Militar | `Infobox military unit` / `national military` / `war faction` | etiquetas personalizables, patrón, horas de vuelo, **aeronaves por función**, reserva humana, importaciones/exportaciones; para milicias e insurgentes: ideología, aliados, oponentes, área de operaciones, ingresos, designación terrorista |
| Conflicto | `Infobox military conflict` | de 2 a 4 bandos; cada sección (beligerantes, comandantes, unidades, fuerzas, bajas) tiene **una pestaña por bando** y un **editor de elementos**: cada elemento tiene **su propia bandera** (unas 1100: actuales, históricas, Segunda Guerra, organizaciones internacionales, no reconocidas/sin Estado, Strangereal, TNO, simplificadas o subidas por ti), estilo normal/negrita/cursiva, niveles de subelemento (•) y auxiliar (◦), separadores, estado del líder (†, ‡‡, ejecutado, prisionero, desaparecido, rendición) y línea de ancho completo; mapa, caja de campaña y 7 ejemplos listos (Okinawa, Somme, Poltava, Lützen, Constantinopla…) |

El modo **Artículo** simula una página wiki completa, elegida en **Artículo (vista previa) → Apariencia de la página**: **Vector 2022** (índice lateral, pestañas, botón de idiomas), **Vector clásico** y **MonoBook** (barra lateral con navegación y herramientas), además del tema **claro/oscuro**. Incluye nombre y lema de la wiki, descripción corta, notas de cabecera, coordenadas en el título, párrafos, secciones con [editar], **Véase también**, **Referencias** (a partir de las notas al pie), **Enlaces externos**, **plantillas de navegación**, categorías y pie de última edición. El modo **Móvil** reproduce el aspecto Minerva, con la ficha tras el primer párrafo.

### Herramientas de empresa, generador de artículos y referencias (v1.2)

- **Creador de logotipos** — en el selector de imágenes, la pestaña **Creador de logotipos** dibuja un logotipo vectorial original (disposición, fuente, 26 símbolos o monograma, 9 contenedores, colores, subtítulo). **Sorpréndeme** 🎲 crea variaciones aleatorias; **SVG** y **PNG** descargan el logotipo. La configuración se guarda con la imagen, así que el logotipo sigue siendo editable.
- **Generar artículo a partir de los datos** — la sección **Generador de artículo** redacta la introducción, las secciones, una tabla financiera, una navbox y las categorías a partir de los datos de la ficha (texto detallado para empresas; una sección por cabecera en los demás tipos). `Ctrl+Z` lo deshace.
- **Página: cajas adicionales** — avisos (*ambox*, 6 estilos), cajas de cita, imágenes en miniatura, fichas secundarias y tablas, situadas arriba, tras la introducción, dentro de una sección o al final.
- **Notas y referencias** — las citas se numeran en el orden en que aparecen (primero la ficha, luego el texto): `<ref>…</ref>`, `<ref name="x"/>`, `{{efn|…}}`, `{{ref|clave}}` o `[^clave]` apuntando a un elemento de **Notas al pie** (tipo *Referencia* [1] o *Nota aclaratoria* [a]). La página muestra las secciones **Notas** y **Referencias** por separado, con enlaces de retorno ^ a b; los títulos, el número de columnas y si se listan notas no citadas se ajustan en **Artículo (vista previa)**.
- **Etiquetas y visibilidad** — renombra u oculta cualquier fila de la ficha sin cambiar los datos.
- **Banderas de todos los bancos, en todas las pestañas** — el selector con ~1100 banderas (actuales, **Angloesfera**, históricas, Segunda Guerra, organizaciones, sin Estado, Strangereal, TNO, simplificadas y las que subas) funciona en todas partes: el cuadro de bandera en los miembros de Organización y en predecesores/sucesores de Nación, **Añadir bandera…** en las listas de miembros de Alianza, el botón 🏳 que aparece en cualquier campo de texto (inserta `{{flag|…}}`) y **Todos los bancos de banderas…** en el selector de imágenes. Las banderas subidas se guardan dentro de la propia ficha (claves `up:`), así que viajan con el JSON y el enlace compartido. Los miembros de **Alianza** y el país, la lealtad, los aliados y los oponentes de **Militar** son listas de elementos al estilo del editor de conflictos (bandera por elemento, estilo, subelementos, separadores).

---

## Cómo exportar

Haz clic en **Exportar** (o `Ctrl+E`) y elige el formato:

| Formato | Qué genera | Cómo usarlo |
|---|---|---|
| **HTML** | La ficha con el CSS incrustado | **Copiar** y pegar en cualquier página, o **Descargar**. **Página HTML completa** crea un archivo `.html` independiente. |
| **Página wiki (HTML)** | La página entera con la apariencia elegida (o la versión móvil) | Se abre en cualquier navegador como una página wiki independiente. En **Imagen PNG**, la opción **Contenido** genera solo la ficha, la página entera o la página en móvil. |
| **Markdown** | Tabla Markdown con título, imágenes y filas | Para GitHub, foros, Obsidian, Notion, etc. Los gráficos y mapas no tienen equivalente en Markdown. |
| **Imagen PNG** | Solo la ficha, en alta resolución | Elige la resolución (1×–4×), el fondo (blanco, transparente u oscuro) y el margen. **Descargar PNG** o **Copiar imagen**. El botón **PNG** de la barra de la vista previa abre directamente esta pestaña. |
| **JSON** | El wikibox completo (incluidas las imágenes subidas) | **Este wikibox** guarda el documento actual; **Copia de todos** guarda todos los documentos. Para volver a abrirlo, usa **Importar** (`Ctrl+O`) o arrastra el archivo `.json` a la ventana. |
| **Wikitexto (plantilla)** | Código de la plantilla equivalente (`{{Infobox person}}`, `{{Infobox country}}`, `{{Infobox election}}`…) | Para pegar en una wiki MediaWiki. Rellena **Archivo en la wiki** en cada imagen. |
| **Wikitexto ({{Infobox}})** | Una `{{Infobox}}` genérica | Funciona en cualquier wiki y conserva etiquetas, encabezados y colores. |
| **Artículo (wikitexto)** | El artículo completo en wikitexto | Descripción corta, avisos, ficha, secciones, `<ref>`/`{{efn}}` con `{{Reflist}}`/`{{Notelist}}`, navboxes y categorías — listo para pegar en una wiki MediaWiki. |

Otros atajos: `Ctrl+S` descarga el JSON del wikibox actual y el botón 🔗 copia un **enlace para compartir** que contiene el wikibox entero, comprimido en la propia dirección.

> **Consejo sobre el PNG:** las imágenes externas (por URL) solo aparecen en el PNG si el sitio de origen permite CORS. Para asegurarte, usa **Subir archivo**, **Banderas**, **Creador de banderas** o **Símbolo militar**.

---

## Estructura de carpetas

```
es/
├── index.html            ← abre este archivo
├── README.md             ← esta guía
├── css/
│   └── app.css           ← aspecto de la interfaz (temas claro/oscuro, diseño adaptable)
├── img/
│   └── icon.svg          ← icono del programa
├── js/
│   ├── i18n.js           ← todos los textos de la interfaz en este idioma
│   ├── core.js           ← utilidades, números, fechas y marcado wiki
│   ├── render.js         ← CSS y HTML de la ficha, Markdown, wikitexto, gráficos, mapa y artículo
│   ├── page.js           ← simulador de página wiki (Vector 2022, Vector clásico, MonoBook, Minerva)
│   ├── schema.js         ← definición de campos y secciones comunes
│   ├── ui.js             ← ventanas, menús, avisos y archivos
│   ├── picker.js         ← selector de imágenes, creador de banderas y símbolos militares
│   ├── logo.js           ← creador de logotipos (SVG original)
│   ├── flagpick.js       ← selector de banderas por elemento (conflictos)
│   ├── store.js          ← guardado local, deshacer/rehacer, JSON y enlaces
│   ├── editor.js         ← panel de edición generado automáticamente
│   ├── export.js         ← exportación HTML, Markdown, wikitexto, PNG y JSON
│   ├── app.js            ← aplicación, barra de herramientas y atajos
│   └── types/            ← un archivo por tipo de wikibox
│       ├── person.js  nation.js  election.js  party.js
│       ├── alliance.js  organization.js  military.js
│       ├── company.js  company-ex.js (empresa + ejemplos)
│       ├── conflict.js  conflict-ex.js
└── vendor/
    ├── flags.js          ← banderas (flag-icons, MIT)
    ├── flagpacks/        ← paquetes de banderas por elemento, cargados bajo demanda (Wikimedia Commons y otros; ver cada paquete)
    ├── world.js          ← mapamundi (@svg-maps/world, CC BY 4.0)
    ├── html2canvas.min.js← generación de PNG (MIT)
    └── LICENSES.md       ← licencias de terceros
```

---

## Requisitos

- Un navegador moderno: Chrome, Edge, Firefox, Opera o Safari (versiones de los últimos 2–3 años).
- Sin instalación, servidor ni conexión a internet. Internet solo se usa para las imágenes que indiques por URL o desde Wikimedia Commons.
- Los wikiboxes se guardan en el almacenamiento local del navegador (unos 5 MB). Si usas muchas fotos grandes, haz copias JSON de vez en cuando.
- Borrar los datos del navegador elimina los wikiboxes guardados: guarda antes una **Copia de todos**.

---

Proyecto independiente que emula el aspecto de las fichas de información MediaWiki; no tiene vínculo con Wikipedia ni con la Fundación Wikimedia. Los ejemplos son ficticios.

**Powered by Pantheon Team**
