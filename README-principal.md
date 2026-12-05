# WikiBox Studio

**WikiBox Studio** é o projeto *all-in-one* que unifica, num único aplicativo e numa única interface, todos os emuladores de wikibox da Pantheon:

| Antes (projetos separados) | Agora no WikiBox Studio |
|---|---|
| WikiPerson_emulator | 👤 **Pessoa** |
| Wikibox_nation_emulator | 🏛️ **Nação** |
| WikiboxelectionsEmulator | 🗳️ **Eleição** (candidatos, parlamentar e referendo) |
| PartyMaker | 🎗️ **Partido** |
| wikibox-alliance-emulator | 🤝 **Aliança** (com mapa-múndi automático) |
| OrganizationWikiBoxEmulator | 🌐 **Organização** |
| Wikibox-Corporate-Emulator | 🏢 **Empresa** (com criador de logotipos e gerador de artigo) |
| MiliboxEditor | 🎖️ **Militar** (forças armadas, unidades, milícias, insurgentes) |
| wikiboxmileditor | ⚔️ **Conflito** (até 4 beligerantes, editor por item com bandeira própria em cada linha) |

Um menu lateral troca entre os tipos; editor, prévia, salvamento, importação e exportação são os mesmos para todos.

---

## Principais recursos

- **Templates completos**, com os parâmetros das infoboxes reais do MediaWiki: `Infobox person`/`officeholder`/`royalty` com módulos embutidos (serviço militar, carreira científica, musical, literária, eclesiástica, esportiva, informações criminais), `Infobox country` com Estados extintos (predecessores/sucessores com bandeiras, “hoje parte de”), `Infobox election` com grade parlamentar (líder desde, cadeira do líder, swing…), `Infobox political party`, `Infobox organization`/`geopolitical organization`, `Infobox military unit`/`national military`/`war faction` (aeronaves por função, contingente, facções armadas) `Infobox military conflict` (apoios e caixa de campanha) e `Infobox company` (tipos de empresa, cotação, fundação com idade, pessoas-chave, finanças com ano e tendência ▲▼▬, controle e subsidiárias).
- **Simulador de página wiki**: skins **Vector 2022**, **Vector clássico (2010)**, **MonoBook** e **Minerva** (celular), tema claro/escuro, cabeçalho com busca, abas, sumário, seções com [editar], Ver também, **Referências** geradas das notas, Ligações externas, **caixas de navegação**, categorias e rodapé de última edição.
- **Integração do Wikibox Corporate Emulator**: tipo **Empresa** com seis exemplos prontos (Pantheon Industries Corp, Aurora Holdings, Nimbus Labs e três modelos *fan-made*), **criador de logotipos** em SVG (26 símbolos, monograma, 9 contêineres, “Surpreenda-me” 🎲, download SVG/PNG, continua editável), **gerador de artigo a partir dos dados** (disponível para todos os tipos), **caixas extras** na página (ambox, citação, miniatura, infobox secundária, tabela), **notas e referências numeradas** com `<ref>`, `{{efn}}`, `{{ref|chave}}` e retornos ^ a b, e **rótulos e visibilidade** por linha.
- **Editor de conflitos como o do wikiboxmileditor**: uma aba por lado em cada seção e, em cada item, **bandeira própria** escolhida num seletor com cerca de 1100 bandeiras (atuais, **Angloesfera** com 266 bandeiras, históricas, Segunda Guerra, organizações, nações sem Estado, Strangereal, TNO, simplificadas ou enviadas pelo usuário), estilo, subitem/auxiliar, divisórias e situação do líder; documentos antigos são convertidos automaticamente. O mesmo seletor de bandeiras vale para **todas as abas**: membros da Organização, listas da Aliança, antecessores/sucessores da Nação, o botão 🏳 em qualquer campo de texto e o seletor de imagens; bandeiras enviadas ficam guardadas no próprio wikibox. Membros da Aliança e país/lealdade/aliados/oponentes do Militar viraram listas de itens no estilo do wikiboxmileditor.
- **Prévia ao vivo** em três modos: só a caixa, página wiki completa e página no celular.
- **Editor gerado por esquema**: seções recolhíveis, filtro de campos, listas com adicionar / reordenar (setas ou arrastar) / duplicar / remover e adição em massa.
- **Clique numa linha da prévia** para ir direto ao campo.
- **Marcação wiki** nos campos (`[[links]]`, `'''negrito'''`, `{{flag|br}}`, `{{color box}}`, `{{ubl}}`, `{{convert}}`, listas, notas…).
- **Seletor de imagens** com URL/Wikimedia Commons, envio de arquivo, **271 bandeiras embutidas**, **criador de bandeiras** e **símbolos militares OTAN APP-6**.
- **Cálculos automáticos**: idade, densidade populacional, conversão de áreas, categorias de IDH/Gini, percentuais e comparecimento de eleições, maioria, variação de cadeiras.
- **Gráficos**: pizza e barras (demografia), hemiciclo parlamentar, espectro e compasso político, barras de cadeiras, barra de referendo e mapa-múndi de membros.
- **Seções comuns a todos os tipos**: linhas personalizadas, notas de rodapé, artigo emulado e aparência completa da caixa (largura, fonte, tema claro/escuro, cores, cantos, sombra).
- **Salvamento automático** (localStorage), biblioteca “Meus wikiboxes”, **desfazer/refazer**, importação/exportação **JSON** (documento ou backup completo) e **link compartilhável** compactado na URL.
- **Exportação** em **HTML** (caixa com CSS embutido, página da caixa ou **página wiki completa** na skin escolhida), **Markdown**, **PNG** (só a caixa, página inteira ou página no celular; 1×–4×, fundo branco/transparente/escuro), **JSON** e **wikitexto** (predefinição específica de cada tipo, `{{Infobox}}` universal ou o **artigo completo** com referências, navboxes e categorias).
- **Interface moderna e responsiva**, tema **claro/escuro/automático**, atalhos de teclado.
- **6 idiomas** completos — português (Brasil), inglês, espanhol, francês, russo e **árabe com RTL** —, inclusive rótulos da caixa, formatos de data/número e exemplos.
- **Sem dependências externas**: nenhuma CDN; tudo funciona sem internet.

---

## As três versões

O código da aplicação é o mesmo nas três; a interface e as funcionalidades são idênticas.

### 1. `offline/` — versão offline

Abra `offline/index.html` com dois cliques: ele leva ao idioma do sistema (ou abra direto `offline/pt-BR/index.html`, `offline/en/index.html` …). Não precisa de servidor, instalação nem internet.

### 2. `github-pages/` — versão online

Mesmo conteúdo da versão offline, com todos os caminhos relativos, pronta para qualquer hospedagem de site estático. A raiz (`index.html`) redireciona para o idioma do navegador; cada idioma tem o seu endereço (`/pt-BR/`, `/en/`, `/es/`, `/fr/`, `/ru/`, `/ar/`). Inclui `.nojekyll`.

### 3. `desktop/` — versão executável (Tauri 2)

Projeto **Tauri 2** (executável pequeno que usa o WebView2 do próprio Windows). A pasta `desktop/app/` contém a mesma aplicação web nos 6 idiomas. Na versão desktop, as exportações abrem a janela nativa **Salvar como…**.

**Executável pronto** — a pasta `desktop/windows/` já traz o programa compilado:

- `WikiBox-Studio_1.2.3_x64-setup.exe` — instalador (instala para o usuário atual, cria atalho e desinstalador; se o WebView2 faltar, ele é baixado automaticamente);
- `portable/WikiBox-Studio.exe` + `portable/WebView2Loader.dll` — versão portátil, sem instalação (mantenha os dois arquivos juntos; requer o WebView2, já presente no Windows 11 e na maioria dos Windows 10).

Os executáveis não têm assinatura digital, então o Windows SmartScreen pode mostrar um aviso na primeira execução (“Mais informações” → “Executar assim mesmo”). As somas SHA-256 estão em `desktop/windows/SHA256SUMS.txt`.

Para gerar o `.exe` novamente a partir do código:

1. Instale o **Node.js LTS** (https://nodejs.org) e o **Rust** (https://rustup.rs). O instalador do Rust oferece as *Build Tools* do Visual Studio — aceite.
2. Dê dois cliques em `desktop/build-windows.bat` (ou rode `npm install` e depois `npm run build` dentro de `desktop/`).
3. Resultado:
   - executável portátil: `desktop/src-tauri/target/release/wikibox-studio.exe`
   - instaladores: `desktop/src-tauri/target/release/bundle/nsis/` (`…-setup.exe`) e `…/bundle/msi/`

No Linux e no macOS use `desktop/build.sh` (gera `.deb`/`.AppImage` ou `.app`/`.dmg`). Para testar sem empacotar: `npm run dev`.

---

## Estrutura

```
WikiBox-Studio/
├── offline/                ← versão offline
│   ├── index.html          ← escolhe o idioma automaticamente
│   ├── pt-BR/  en/  es/  fr/  ru/  ar/
│   │   ├── index.html      ← aplicação completa neste idioma
│   │   ├── README.md       ← manual de uso no idioma
│   │   ├── css/  img/  js/  js/types/  vendor/
├── github-pages/           ← mesma estrutura da offline + .nojekyll
├── desktop/                ← projeto Tauri 2
│   ├── app/                ← aplicação web (6 idiomas) usada pela janela desktop
│   ├── src-tauri/          ← Cargo.toml, tauri.conf.json, src/main.rs, capabilities/, icons/
│   ├── package.json        ← scripts: dev, build, build:exe, icons
│   ├── windows/            ← instalador .exe e versão portátil já compilados
│   ├── build-windows.bat   ← gera o .exe e os instaladores no Windows
│   └── build.sh            ← gera o app no Linux / macOS
└── README-principal.md     ← este arquivo
```

Dentro de cada pasta de idioma:

| Arquivo | Função |
|---|---|
| `js/i18n.js` | textos do idioma |
| `js/core.js` | utilidades, números, datas, marcação wiki → HTML/Markdown |
| `js/render.js` | CSS da caixa, HTML, Markdown, wikitexto universal, gráficos, mapa |
| `js/page.js` | simulador de página wiki (Vector 2022, Vector clássico, MonoBook, Minerva), referências, caixas extras, gerador e artigo em wikitexto |
| `js/schema.js` | fábrica de campos e seções comuns |
| `js/types/*.js` | um esquema por tipo (campos, montagem da caixa, wikitexto, exemplos; `company-ex.js` traz os exemplos de empresa) |
| `js/editor.js` | painel de edição gerado a partir do esquema |
| `js/picker.js` | seletor de imagens, criador de bandeiras, símbolos APP-6 |
| `js/flagpick.js` | seletor de bandeiras por item e pacotes `vendor/flagpacks/` |
| `js/logo.js` | criador de logotipos (SVG original) |
| `js/store.js` | localStorage, histórico, JSON, link compartilhável |
| `js/export.js` | exportações (HTML, Markdown, wikitexto, PNG, JSON) |
| `js/ui.js`, `js/app.js` | interface, janelas, barra de ferramentas e atalhos |
| `vendor/` | bandeiras (flag-icons, MIT), mapa-múndi (@svg-maps/world, CC BY 4.0), html2canvas (MIT) |

Para criar um novo tipo de wikibox basta adicionar um arquivo em `js/types/` com `sections` (campos), `build` (montagem da caixa) e, opcionalmente, `wiki` e `examples`; o editor, a prévia e todas as exportações passam a funcionar automaticamente.

---

## Compatibilidade

- JSON: um arquivo exportado num idioma ou numa versão (offline, online, desktop) abre em qualquer outra.
- Navegadores: Chrome, Edge, Firefox, Opera e Safari recentes. Desktop: Windows 10/11 (WebView2), macOS 10.15+, Linux com WebKitGTK 4.1.

---

Projeto independente que emula o visual das caixas de informação MediaWiki; sem vínculo com a Wikipédia ou a Wikimedia Foundation.

**Powered by Pantheon Team**
