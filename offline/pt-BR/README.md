# WikiBox Studio — Português (Brasil)

O **WikiBox Studio** é um editor visual de *wikiboxes* (caixas de informação no estilo das enciclopédias MediaWiki). Ele reúne num único programa nove tipos de caixa que antes ficavam em emuladores separados:

| Tipo | Para que serve |
|---|---|
| 👤 **Pessoa** | Biografias, figuras públicas e ocupantes de cargos (idade automática, cônjuges, cargos, prêmios, assinatura) |
| 🎩 **Político & Liderança** | Chefes de Estado, monarcas, ministros, parlamentares, líderes partidários, judiciais e religiosos: 272 cargos prontos em 12 categorias, situação de cada mandato (no cargo, interino, morreu no cargo, no exílio…), duração automática, antecessor/sucessor, seções livres, tabela de histórico eleitoral e 20 exemplos. **Importar** também abre projetos `.json` e backups do Wikibox Political & Leadership Emulator |
| 🏛️ **Nação** | Países, Estados, territórios e protoestados (área, população com densidade automática, PIB, IDH, Gini, demografia com gráficos) |
| 🗳️ **Eleição** | Eleições com candidatos (1 ou 2 turnos), eleições parlamentares (tabela de partidos e hemiciclo) e referendos |
| 🎗️ **Partido** | Partidos políticos (cor do partido, ideologia, espectro, compasso político, cadeiras, resultados eleitorais) |
| 🤝 **Aliança** | Alianças e blocos, com **mapa-múndi automático** que pinta os países membros |
| 🌐 **Organização** | Organizações supranacionais, com membros agrupados por status (pleno, associado, observador…) |
| 🏢 **Empresa** | Empresas e corporações: logotipo, tipo, cotação em bolsa, fundação com idade automática, pessoas-chave, produtos, finanças com setas de tendência, controle acionário e subsidiárias — inclui **criador de logotipos** e **gerador de artigo** |
| 🎖️ **Militar** | Forças armadas nacionais, unidades, milícias, grupos paramilitares e insurgentes |
| ⚔️ **Conflito** | Guerras e batalhas com até 4 lados (beligerantes, comandantes, forças, baixas) |

Tudo roda no navegador, sem servidor, sem instalação e sem internet.

---

## Como usar

1. **Abra o programa:** dê dois cliques em `index.html` desta pasta.
2. **Escolha o tipo** de wikibox na barra lateral esquerda (Pessoa, Nação, Eleição…). Na primeira vez, cada tipo abre com um exemplo preenchido.
3. **Edite os campos** no painel central. As seções podem ser abertas e fechadas; use **Filtrar campos…** para achar um campo pelo nome.
4. **Veja a prévia** à direita, atualizada a cada tecla. Alterne entre **Só a caixa**, **Artigo** (a caixa dentro de uma página de artigo) e **Celular**. Use **−/+** ou `Ctrl + roda do mouse` para o zoom.
5. **Clique numa linha da prévia** para ir direto ao campo correspondente.
6. **Listas** (cargos, candidatos, membros, partidos…): botão **＋ Adicionar**, setas ▲▼ ou arrastar para reordenar, ⧉ para duplicar e ✕ para remover. Algumas listas aceitam **Adicionar em massa** (um item por linha, campos separados por `|`).
7. **Imagens:** em qualquer campo de imagem, **Escolher imagem…** abre o seletor com cinco abas:
   - **Link (URL)** — endereço da imagem ou `File:Nome.svg` do Wikimedia Commons;
   - **Enviar arquivo** — imagem do computador (fica salva no navegador e no JSON);
   - **Bandeiras** — 271 bandeiras de países e organizações, embutidas;
   - **Criador de bandeiras** — faixas, cruzes, cantão, triângulo, estrelas, crescente, texto/emoji;
   - **Símbolo militar** — símbolos no padrão OTAN APP-6 (afiliação, função, escalão, QG).
8. **Seções comuns a todos os tipos:**
   - **Linhas personalizadas** — linhas, cabeçalhos, subitens, texto largo ou imagens extras, no topo ou no fim da caixa;
   - **Notas de rodapé** — notas numeradas; chame-as nos campos com `{{ref|1}}` ou `[^1]`;
   - **Artigo (prévia)** — título, nota de topo, introdução, seções e categorias para o modo Artigo;
   - **Aparência da caixa** — largura, fonte, tema claro/escuro da caixa, cores do título, dos cabeçalhos, do fundo, da borda e dos links, cantos e sombra.
9. **Novo** cria uma caixa em branco; **Exemplos** carrega modelos prontos; **Meus wikiboxes** lista tudo o que foi salvo (abrir, renomear, duplicar, baixar ou excluir).
10. **Desfazer/Refazer** com os botões ↶ ↷ ou `Ctrl+Z` / `Ctrl+Y`.
11. O botão **🌓** alterna o tema da interface (automático, claro, escuro) e o seletor de idioma abre a mesma ferramenta em outro idioma, mantendo seus wikiboxes.

### Marcação aceita nos campos

| Você digita | Resultado |
|---|---|
| `[[Página]]`, `[[Página\|texto]]` | link |
| `'''negrito'''`, `''itálico''` | formatação |
| `[https://exemplo.org texto]` | link externo |
| `{{flag\|br}}`, `{{flagicon\|fr}}` | bandeira com nome / só a bandeira |
| `{{color box\|#cc0000}}` | quadrado de cor |
| `{{small\|…}}`, `{{nowrap\|…}}`, `{{ubl\|a\|b}}`, `{{hlist\|a\|b}}` | texto pequeno, sem quebra e listas |
| `{{increase}}`, `{{decrease}}`, `{{steady}}`, `{{tick}}`, `{{cross}}` | ▲ ▼ ▬ ✔ ✘ |
| `{{convert\|100\|km2}}`, `{{start date\|1990\|5\|1}}` | conversão de unidades e data formatada |
| `* item` / `# item` | listas com marcadores / numeradas |
| Enter ou `<br>` | quebra de linha |

### Recursos automáticos

- **Idade** calculada a partir das datas de nascimento e falecimento (aceita datas parciais).
- **Densidade populacional**, conversão km² → milhas quadradas e categorias de **IDH** e **Gini**.
- **Percentuais, comparecimento, maioria e variação de cadeiras** nas eleições (podem ser substituídos manualmente).
- **Diagrama de hemiciclo** do parlamento e **mapa-múndi** dos membros de alianças.
- **Salvamento automático** no navegador a cada alteração.

### Templates completos e simulador de página wiki

Cada tipo segue os parâmetros das infoboxes reais do MediaWiki:

| Tipo | Predefinição equivalente | Destaques |
|---|---|---|
| Pessoa | `Infobox person` / `officeholder` / `royalty` | cargos com ordem, status (atual, interino, eleito…), circunscrição, maioria, nomeado/indicado por e cargos associados; reinados com coroação, regente e herdeiro; desaparecimento, batismo, monumentos, residência, peso, conselhos, outras filiações |
| Pessoa — módulos | `Infobox military person`, `scientist`, `musical artist`, `writer`, `Christian leader`, `sportsperson` | ative em **Módulos**: serviço militar, carreira científica, musical, literária, eclesiástica, esportiva e informações criminais |
| Nação | `Infobox country` (inclusive Estados extintos) | precedido/sucedido por (com bandeiras), anos, eventos de fundação e extinção, “hoje parte de”, império, era, tipo de símbolo, tradução do lema, hino real, mapa de localização, línguas regionais, tendência e posição de Gini/IDH, rede elétrica, padroeiro |
| Eleição | `Infobox election` / `legislative election` / `referendum` | grade parlamentar com líderes (líder desde, cadeira do líder, última eleição, cadeiras antes/necessárias/obtidas, swing), cadeiras em disputa, pesquisas, rótulo “eleito”, tabela de resultados completa no artigo |
| Partido | `Infobox political party` | fundadores, líder parlamentar, porta-voz, legalização, incorporação, facções, número eleitoral, registro, barras de composição por câmara |
| Aliança / Organização | `Infobox organization` / `geopolitical organization` | antigo nome, propósito, região, línguas de trabalho, órgão principal, organização-mãe, dados combinados; rótulos personalizáveis, câmaras, posições, Gini, tendência do IDH |
| Empresa | `Infobox company` | nomes antigos, comercial, nativo e romanizado; tipo (aberta, fechada, holding, estatal…), cotação, ISIN, antecessora/sucessora, fundação com “há N anos”, extinção e destino, unidades, área atendida, pessoas-chave com cargos, produtos, marcas, produção, serviços, receita/resultado operacional/EBITDA/lucro líquido/valor de mercado/patrimônio/AUM/ativos/patrimônio líquido com ano e ▲▼▬, proprietários, membros, funcionários, empresa-mãe, divisões, subsidiárias; seis exemplos prontos (Pantheon Industries Corp e outros) com artigos já escritos |
| Militar | `Infobox military unit` / `national military` / `war faction` | rótulos personalizáveis, patrono, horas de voo, **aeronaves por função**, contingente (disponível, apto, atingindo a idade), importações/exportações; para milícias e insurgentes: ideologia, aliados, oponentes, área de operações, receita, designação terrorista |
| Conflito | `Infobox military conflict` | de 2 a 4 lados; cada seção (beligerantes, comandantes, unidades, forças, baixas) tem **uma aba por lado** e um **editor de itens**: cada item tem a **sua própria bandeira** (cerca de 1100: atuais, históricas, Segunda Guerra, organizações internacionais, não reconhecidas/sem Estado, Strangereal, TNO, simplificadas ou enviadas por você), estilo normal/negrito/itálico, níveis de subitem (•) e auxiliar (◦), divisórias, situação do líder (†, ‡‡, executado, prisioneiro, desaparecido, rendeu-se) e linha de largura total; mapa, caixa de campanha e 7 exemplos prontos (Okinawa, Somme, Poltava, Lützen, Constantinopla…) |

O modo **Artigo** simula uma página wiki completa, escolhida em **Artigo (prévia) → Skin da página**: **Vector 2022** (sumário lateral, abas, botão de idiomas), **Vector clássico** e **MonoBook** (barra lateral com navegação e ferramentas), além do tema **claro/escuro**. Há nome e lema da wiki, descrição curta, notas de topo, coordenadas no título, parágrafos, seções com [editar], **Ver também**, **Referências** (geradas das notas de rodapé), **Ligações externas**, **caixas de navegação**, categorias e rodapé de última edição. O modo **Celular** reproduz o visual Minerva, com a caixa depois do primeiro parágrafo.

### Ferramentas de empresa, gerador de artigo e referências (v1.2)

- **Criador de logotipo** — no seletor de imagens, a aba **Criador de logotipo** desenha um logotipo vetorial original (disposição, fonte, 26 símbolos ou monograma, 9 contêineres, cores, subtítulo). **Surpreenda-me** 🎲 cria variações aleatórias; **SVG** e **PNG** baixam o logotipo. As configurações ficam salvas na imagem, então o logotipo continua editável.
- **Gerar artigo a partir dos dados** — a seção **Gerador de artigo** escreve a introdução, as seções, uma tabela financeira, uma navbox e as categorias a partir dos dados da caixa (texto detalhado para empresas; uma seção por cabeçalho da caixa nos outros tipos). `Ctrl+Z` desfaz.
- **Página: caixas extras** — avisos (*ambox*, 6 estilos), caixas de citação, imagens em miniatura, infoboxes secundárias e tabelas, posicionadas no topo, após a introdução, dentro de uma seção ou no fim.
- **Notas e referências** — as citações são numeradas na ordem em que aparecem (primeiro a caixa, depois o texto): `<ref>…</ref>`, `<ref name="x"/>`, `{{efn|…}}`, `{{ref|chave}}` ou `[^chave]` apontando para um item de **Notas de rodapé** (tipo *Referência* [1] ou *Nota explicativa* [a]). A página mostra as seções **Notas** e **Referências** separadas, com links de retorno ^ a b; os títulos, o número de colunas e a opção de listar notas não citadas ficam em **Artigo (prévia)**.
- **Rótulos e visibilidade** — renomeie ou oculte qualquer linha da caixa sem alterar os dados.
- **Bandeiras de todos os bancos, em todas as abas** — o seletor com ~1100 bandeiras (atuais, **Angloesfera**, históricas, Segunda Guerra, organizações, sem Estado, Strangereal, TNO, simplificadas e as enviadas por você) funciona em todo lugar: o quadrado de bandeira nos membros da Organização e nos antecessores/sucessores da Nação, **Adicionar bandeira…** nas listas de membros da Aliança, o botão 🏳 que aparece em qualquer campo de texto (insere `{{flag|…}}`) e **Todos os bancos de bandeiras…** no seletor de imagens. As bandeiras enviadas ficam guardadas no próprio wikibox (chaves `up:`), então acompanham o JSON e o link compartilhável. Os membros da **Aliança** e o país, a lealdade, os aliados e os oponentes do **Militar** são listas de itens no estilo do editor de conflitos (bandeira por item, estilo, subitens, divisórias).

---

## Como exportar

Clique em **Exportar** (ou `Ctrl+E`) e escolha o formato:

| Formato | O que gera | Como usar |
|---|---|---|
| **HTML** | A caixa com o CSS embutido | **Copiar** e colar em qualquer página, ou **Baixar**. **Página HTML completa** gera um arquivo `.html` independente. |
| **Página wiki (HTML)** | A página inteira na skin escolhida (ou a versão celular) | Abre em qualquer navegador como uma página wiki independente. Em **Imagem PNG**, a opção **Conteúdo** gera o PNG só da caixa, da página inteira ou da página no celular. |
| **Markdown** | Tabela Markdown com título, imagens e linhas | Para GitHub, fóruns, Obsidian, Notion etc. Gráficos e mapas não têm equivalente em Markdown. |
| **Imagem PNG** | Só a caixa, em alta resolução | Escolha a resolução (1×–4×), o fundo (branco, transparente ou escuro) e a margem. **Baixar PNG** ou **Copiar imagem**. O botão **PNG** da barra da prévia abre direto esta aba. |
| **JSON** | O wikibox completo (inclusive imagens enviadas) | **Este wikibox** salva o documento atual; **Backup de todos** salva todos os documentos. Para reabrir, use **Importar** (`Ctrl+O`) ou arraste o arquivo `.json` para a janela. |
| **Wikitexto (predefinição)** | Código da predefinição correspondente (`{{Infobox person}}`, `{{Infobox country}}`, `{{Infobox election}}`…) | Para colar numa wiki MediaWiki. Preencha **Arquivo na wiki** em cada imagem. |
| **Wikitexto ({{Infobox}})** | `{{Infobox}}` genérica | Funciona em qualquer wiki e preserva rótulos, cabeçalhos e cores. |
| **Artigo (wikitexto)** | O artigo inteiro em wikitexto | Descrição curta, avisos, infobox, seções, `<ref>`/`{{efn}}` com `{{Reflist}}`/`{{Notelist}}`, navboxes e categorias — pronto para colar numa wiki MediaWiki. |

Outros atalhos: `Ctrl+S` baixa o JSON do wikibox atual e o botão 🔗 copia um **link compartilhável** que contém o wikibox inteiro, compactado no próprio endereço.

> **Dica sobre PNG:** imagens externas (por URL) só aparecem no PNG se o site de origem permitir CORS. Para garantir, use **Enviar arquivo**, **Bandeiras**, **Criador de bandeiras** ou **Símbolo militar**.

---

## Estrutura das pastas

```
pt-BR/
├── index.html            ← abra este arquivo
├── README.md             ← este guia
├── css/
│   └── app.css           ← visual da interface (temas claro/escuro, layout responsivo)
├── img/
│   └── icon.svg          ← ícone do programa
├── js/
│   ├── i18n.js           ← todos os textos da interface neste idioma
│   ├── core.js           ← utilidades, números, datas e marcação wiki
│   ├── render.js         ← CSS e HTML da caixa, Markdown, wikitexto, gráficos, mapa e artigo
│   ├── page.js           ← simulador de página wiki (Vector 2022, Vector clássico, MonoBook, Minerva)
│   ├── schema.js         ← definição dos campos e seções comuns
│   ├── ui.js             ← janelas, menus, avisos e arquivos
│   ├── picker.js         ← seletor de imagens, criador de bandeiras e símbolos militares
│   ├── logo.js           ← criador de logotipos (SVG original)
│   ├── flagpick.js       ← seletor de bandeiras por item (conflitos)
│   ├── store.js          ← salvamento local, desfazer/refazer, JSON e links
│   ├── editor.js         ← painel de edição gerado automaticamente
│   ├── export.js         ← exportação HTML, Markdown, wikitexto, PNG e JSON
│   ├── app.js            ← aplicação, barra de ferramentas e atalhos
│   └── types/            ← um arquivo por tipo de wikibox
│       ├── person.js  nation.js  election.js  party.js
│       ├── alliance.js  organization.js  military.js
│       ├── company.js  company-ex.js (empresa + exemplos)
│       ├── conflict.js  conflict-ex.js
└── vendor/
    ├── flags.js          ← bandeiras (flag-icons, MIT)
    ├── flagpacks/        ← pacotes de bandeiras por item, carregados sob demanda (Wikimedia Commons e outros; veja cada pacote)
    ├── world.js          ← mapa-múndi (@svg-maps/world, CC BY 4.0)
    ├── html2canvas.min.js← geração de PNG (MIT)
    └── LICENSES.md       ← licenças de terceiros
```

---

## Requisitos

- Um navegador moderno: Chrome, Edge, Firefox, Opera ou Safari (versões dos últimos 2–3 anos).
- Nenhuma instalação, servidor ou conexão com a internet. A internet só é usada para imagens que você indicar por URL ou pelo Wikimedia Commons.
- Os wikiboxes ficam no armazenamento local do navegador (cerca de 5 MB). Se usar muitas fotos grandes, faça backups em JSON de vez em quando.
- Limpar os dados do navegador apaga os wikiboxes salvos — guarde um **Backup de todos** antes.

---

Projeto independente que emula o visual das caixas de informação MediaWiki; não tem vínculo com a Wikipédia nem com a Wikimedia Foundation. Os exemplos são fictícios.

**Powered by Pantheon Team**
