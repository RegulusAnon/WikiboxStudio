# WikiBox Studio

[English](README.md) · [Português](README.pt-BR.md) · [Español](README.es.md) · [Français](README.fr.md) · [Русский](README.ru.md) · [العربية](README.ar.md)

Editor tudo-em-um de infoboxes no estilo da Wikipédia (wikiboxes) — 14 tipos de caixa, simulador completo de página MediaWiki, ~1100 bandeiras, criador de logotipos e gerador de artigo. Funciona offline, online e como aplicativo Windows, em 6 idiomas.

## 🌐 Use online

Sem instalar nada — abra no navegador:

| Idioma | Link |
|---|---|
| Inglês | [https://regulusanon.github.io/WikiboxStudio/github-pages/en/](https://regulusanon.github.io/WikiboxStudio/github-pages/en/) |
| Português (Brasil) | [https://regulusanon.github.io/WikiboxStudio/github-pages/pt-BR/](https://regulusanon.github.io/WikiboxStudio/github-pages/pt-BR/) |
| Espanhol | [https://regulusanon.github.io/WikiboxStudio/github-pages/es/](https://regulusanon.github.io/WikiboxStudio/github-pages/es/) |
| Francês | [https://regulusanon.github.io/WikiboxStudio/github-pages/fr/](https://regulusanon.github.io/WikiboxStudio/github-pages/fr/) |
| Russo | [https://regulusanon.github.io/WikiboxStudio/github-pages/ru/](https://regulusanon.github.io/WikiboxStudio/github-pages/ru/) |
| Árabe (RTL) | [https://regulusanon.github.io/WikiboxStudio/github-pages/ar/](https://regulusanon.github.io/WikiboxStudio/github-pages/ar/) |
| Escolha de idioma | [https://regulusanon.github.io/WikiboxStudio/github-pages/](https://regulusanon.github.io/WikiboxStudio/github-pages/) |

## ⬇️ Download

- **Windows 1.4.0 (instalador):** [WikiBox-Studio_1.4.0_x64-setup.exe](https://github.com/RegulusAnon/WikiboxStudio/raw/main/desktop/windows/WikiBox-Studio_1.4.0_x64-setup.exe)
- **Windows 1.4.0 (portátil, sem instalar):** [desktop/windows/portable](https://github.com/RegulusAnon/WikiboxStudio/tree/main/desktop/windows/portable) — mantenha `WikiBox-Studio.exe` e `WebView2Loader.dll` juntos
- **Versão offline (qualquer sistema):** [baixe o repositório em ZIP](https://github.com/RegulusAnon/WikiboxStudio/archive/refs/heads/main.zip), abra `offline/` e dê dois cliques em `index.html` (ou `offline/<idioma>/index.html`)

## 🧩 Tipos de caixa

**[v1.4.0](RELEASE-1.4.0.md)** · **[v1.3.1](RELEASE-1.3.1.md)** · **[v1.3.0](RELEASE-1.3.0.md)** · Parlamento · Eventos (históricos, em andamento e futuros) · Idiomas · Teorias científicas · Equipamentos

- 👤 **Pessoa** — biografia, ocupante de cargo, realeza, com módulos (militar, ciência, música, literatura, religião, esporte, crime)
- 🎩 **Político & Liderança** — 272 cargos, situação e duração do mandato, sucessão, histórico eleitoral; importa projetos do Wikibox Political & Leadership Emulator
- 🏛️ **Nação** — países e Estados extintos, antecessores/sucessores com bandeiras
- 🗳️ **Eleição** — candidatos, grade parlamentar e referendos
- 🎗️ **Partido**
- 🤝 **Aliança** — mapa-múndi automático dos membros
- 🌐 **Organização** — organizações supranacionais e geopolíticas
- 🏢 **Empresa** — Infobox company, criador de logotipos, finanças com tendência
- 🎖️ **Militar** — forças armadas, unidades, milícias, grupos armados
- ⚔️ **Conflito** — até 4 lados, uma aba por lado, bandeira em cada item

## ✨ Destaques

- **Simulador de página wiki:** Vector 2022, Vector (2010), MonoBook e Minerva (celular), claro/escuro, sumário, notas e referências numeradas com retornos ^ a b, navboxes, categorias
- **~1100 bandeiras** num só seletor: atuais, Angloesfera (266), históricas, Segunda Guerra, organizações internacionais, não reconhecidas/sem Estado, Strangereal, TNO, simplificadas — ou envie as suas
- **Editor de itens** (como no wikiboxmileditor) em Conflito, Aliança e Militar: bandeira, estilo, subitens, divisórias, situação do líder
- **Criador de logotipos** (SVG original) e **gerador de artigo** a partir dos dados da caixa
- **Exportação:** HTML, página wiki completa (HTML), Markdown, wikitexto (`{{Infobox …}}`, `{{Infobox}}` universal ou o artigo inteiro), PNG e JSON
- Prévia ao vivo, salvamento automático no navegador, desfazer/refazer, importação/backup em JSON e link compartilhável

## 📖 Documentação completa

O guia completo (como usar, exportação, estrutura de pastas, requisitos) está dentro da pasta de cada idioma:

[English](offline/en/README.md) · [Português](offline/pt-BR/README.md) · [Español](offline/es/README.md) · [Français](offline/fr/README.md) · [Русский](offline/ru/README.md) · [العربية](offline/ar/README.md)

## 📁 Estrutura do repositório

```
offline/        o mesmo app, abre com dois cliques (file://), uma pasta por idioma
github-pages/   o mesmo app com caminhos relativos — a versão dos links acima
desktop/        projeto Tauri 2 + windows/ (instalador e .exe portátil)
```

**Requisitos:** qualquer navegador moderno (Chrome, Edge, Firefox, Safari). O app Windows precisa do Windows 10/11 com WebView2 (já incluído no Windows 11).

## ⚖️ Créditos e licenças

Bandeiras: flag-icons (MIT), Wikimedia Commons (cada arquivo tem sua licença), os pacotes do wikiboxmileditor e o pacote “Anglosphere Flags” (recriações esquemáticas). Bandeiras fictícias (Strangereal, TNO) pertencem aos seus criadores. Detalhes em `LICENSES.md` dentro da pasta de cada idioma.
