# WikiBox Studio

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md) · [Français](README.fr.md) · [Русский](README.ru.md) · [العربية](README.ar.md)

Editor todo en uno de fichas al estilo de Wikipedia (wikiboxes) — 14 tipos de ficha, simulador completo de página MediaWiki, ~1100 banderas, creador de logotipos y generador de artículos. Funciona sin conexión, en línea y como aplicación de Windows, en 6 idiomas.

## 🌐 Úsalo en línea

Sin instalar nada — ábrelo en el navegador:

| Idioma | Enlace |
|---|---|
| Inglés | [https://regulusanon.github.io/WikiboxStudio/github-pages/en/](https://regulusanon.github.io/WikiboxStudio/github-pages/en/) |
| Portugués (Brasil) | [https://regulusanon.github.io/WikiboxStudio/github-pages/pt-BR/](https://regulusanon.github.io/WikiboxStudio/github-pages/pt-BR/) |
| Español | [https://regulusanon.github.io/WikiboxStudio/github-pages/es/](https://regulusanon.github.io/WikiboxStudio/github-pages/es/) |
| Francés | [https://regulusanon.github.io/WikiboxStudio/github-pages/fr/](https://regulusanon.github.io/WikiboxStudio/github-pages/fr/) |
| Ruso | [https://regulusanon.github.io/WikiboxStudio/github-pages/ru/](https://regulusanon.github.io/WikiboxStudio/github-pages/ru/) |
| Árabe (RTL) | [https://regulusanon.github.io/WikiboxStudio/github-pages/ar/](https://regulusanon.github.io/WikiboxStudio/github-pages/ar/) |
| Selector de idioma | [https://regulusanon.github.io/WikiboxStudio/github-pages/](https://regulusanon.github.io/WikiboxStudio/github-pages/) |

## ⬇️ Descargas

- **Windows 1.4.0 (instalador):** [WikiBox-Studio_1.4.0_x64-setup.exe](https://github.com/RegulusAnon/WikiboxStudio/raw/main/desktop/windows/WikiBox-Studio_1.4.0_x64-setup.exe)
- **Windows 1.4.0 (portátil, sin instalar):** [desktop/windows/portable](https://github.com/RegulusAnon/WikiboxStudio/tree/main/desktop/windows/portable) — mantén juntos `WikiBox-Studio.exe` y `WebView2Loader.dll`
- **Versión sin conexión (cualquier sistema):** [descarga el repositorio en ZIP](https://github.com/RegulusAnon/WikiboxStudio/archive/refs/heads/main.zip), abre `offline/` y haz doble clic en `index.html` (o `offline/<idioma>/index.html`)

## 🧩 Tipos de ficha

**[v1.4.0](RELEASE-1.4.0.md)** · **[v1.3.1](RELEASE-1.3.1.md)** · **[v1.3.0](RELEASE-1.3.0.md)** · Parlamento · Eventos (históricos, en curso y futuros) · Idiomas · Teorías científicas · Equipos

- 👤 **Persona** — biografía, cargo público, realeza, con módulos (militar, ciencia, música, literatura, religión, deporte, crimen)
- 🎩 **Político y liderazgo** — 272 cargos, estado y duración del mandato, sucesión, historial electoral; importa proyectos del Wikibox Political & Leadership Emulator
- 🏛️ **Nación** — países y Estados desaparecidos, predecesores/sucesores con banderas
- 🗳️ **Elección** — candidatos, cuadrícula parlamentaria y referendos
- 🎗️ **Partido**
- 🤝 **Alianza** — mapa mundial automático de miembros
- 🌐 **Organización** — organizaciones supranacionales y geopolíticas
- 🏢 **Empresa** — Infobox company, creador de logotipos, finanzas con tendencias
- 🎖️ **Militar** — fuerzas armadas, unidades, milicias, grupos armados
- ⚔️ **Conflicto** — hasta 4 bandos, una pestaña por bando, una bandera en cada elemento

## ✨ Lo más destacado

- **Simulador de página wiki:** Vector 2022, Vector (2010), MonoBook y Minerva (móvil), claro/oscuro, índice, notas y referencias numeradas con enlaces de retorno ^ a b, navboxes, categorías
- **~1100 banderas** en un solo selector: actuales, Angloesfera (266), históricas, Segunda Guerra, organizaciones internacionales, no reconocidas/sin Estado, Strangereal, TNO, simplificadas — o sube las tuyas
- **Editor de elementos** (como en wikiboxmileditor) en Conflicto, Alianza y Militar: bandera, estilo, subelementos, separadores, estado del líder
- **Creador de logotipos** (SVG original) y **generador de artículos** a partir de los datos de la ficha
- **Exportación:** HTML, página wiki completa (HTML), Markdown, wikitexto (`{{Infobox …}}`, `{{Infobox}}` universal o el artículo entero), PNG y JSON
- Vista previa en vivo, guardado automático en el navegador, deshacer/rehacer, importación/copia en JSON y enlaces para compartir

## 📖 Documentación completa

La guía completa (uso, exportación, estructura de carpetas, requisitos) está dentro de la carpeta de cada idioma:

[English](offline/en/README.md) · [Português](offline/pt-BR/README.md) · [Español](offline/es/README.md) · [Français](offline/fr/README.md) · [Русский](offline/ru/README.md) · [العربية](offline/ar/README.md)

## 📁 Estructura del repositorio

```
offline/        la misma app, se abre con doble clic (file://), una carpeta por idioma
github-pages/   la misma app con rutas relativas — la versión enlazada arriba
desktop/        proyecto Tauri 2 + windows/ (instalador y .exe portátil)
```

**Requisitos:** cualquier navegador moderno (Chrome, Edge, Firefox, Safari). La app de Windows necesita Windows 10/11 con WebView2 (ya incluido en Windows 11).

## ⚖️ Créditos y licencias

Banderas: flag-icons (MIT), Wikimedia Commons (cada archivo tiene su propia licencia), los paquetes de wikiboxmileditor y el paquete “Anglosphere Flags” (recreaciones esquemáticas). Las banderas ficticias (Strangereal, TNO) pertenecen a sus creadores. Detalles en `LICENSES.md` dentro de la carpeta de cada idioma.
