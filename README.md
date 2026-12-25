# efrem.io

Site pessoal, blog bilíngue (PT/EN) e encurtador de links, publicado com [Jekyll](https://jekyllrb.com/) no GitHub Pages.
Migrado do Carrd em junho/2026.

## Estrutura

- `index.html` — página principal (perfil, links, cartão do guia e posts recentes do blog).
- `blog/index.html` — central do blog (`/blog/`) com busca instantânea e filtros por idioma.
- `_guia/`, `ia/`, `ai/` — guia "IA sem mágica" (ver seção abaixo).
- `_posts/pt/` — posts em português (`/blog/pt/<slug>/`).
- `_posts/en/` — posts em inglês (`/blog/en/<slug>/`).
- `_layouts/` — layouts do site (`default.html` e `post.html` com alternador de idioma).
- `_includes/` — templates reutilizáveis (formatação de datas PT/EN).
- `assets/` — imagens e CSS (`assets/css/style.css`).
- `redirects/` — um arquivo por atalho, usando o plugin [`jekyll-redirect-from`](https://github.com/jekyll/jekyll-redirect-from) (suportado nativamente pelo GitHub Pages). Inclui `/posts` -> `/blog/`.
- `404.html` — página para atalhos inexistentes.
- `CNAME` — domínio customizado (`efrem.io`).
- `COMO-PUBLICAR.md` — guia passo a passo para criar e publicar novos posts com prompt pronto para o Claude.
- `AGENTS.md` — instruções para agentes de IA que trabalham no repositório: regras de trabalho, linha editorial do guia e comandos. O `CLAUDE.md` só aponta para ele.
- `_tools/guia/` — ferramentas do guia (ver "Ferramentas do guia", abaixo).

## Guia "IA sem mágica" (`/ia/` e `/ai/`)

Guia em capítulos, bilíngue e interativo, separado do blog. Cada capítulo é um arquivo Markdown — o que facilita revisar, ampliar e, no futuro, exportar como livro.

- `_guia/pt/NN-slug.md` e `_guia/en/NN-slug.md` — os capítulos. O par PT/EN é ligado pelo campo `ref` (igual nos dois arquivos); a ordem vem de `order` e o ato de `part` (1 = Será que isso ajuda?, 2 = Como construir junto sem perder o que aprendemos?, 3 = O que muda quando outras pessoas dependem disso?).
- `temp/` — material de trabalho local (transcrições de aula, rascunhos como a proposta de revisão da ementa). Está no `.gitignore`: não vai para o repositório nem para o site, e pode ser apagada quando não servir mais.
- `ia/index.md` e `ai/index.md` — texto de abertura do índice em cada idioma.
- `ia/livro.md` e `ai/book.md` — **versão livro** (`/ia/livro/` e `/ai/book/`): uma página só com capa, sumário e todos os capítulos, pronta para imprimir ou salvar em PDF. É montada automaticamente por `_layouts/guia-livro.html` a partir dos capítulos — capítulo novo entra sozinho. Fica fora do sitemap e com `noindex`, para não competir com os capítulos nos buscadores.
- `_layouts/guia.html` e `_layouts/guia-index.html` — layout de capítulo e de índice.
- `_data/guia.yml` — textos de interface, atos e progressão dos dois letramentos (PT e EN). `conversation_url` centraliza o link do convite ao autor; por enquanto, `/cv/`.
- `_includes/guia/credit.html` — crédito de autoria do rodapé (o mesmo texto vai para o JSON-LD em `_includes/seo.html`).
- `assets/js/guia.js` e `assets/css/guia.css` — widgets interativos e estilos. Sem dependências externas.

A abertura oferece uma primeira volta curta: vontade ou hipótese, pedido, uso e análise. Os atos são momentos da história, não etapas obrigatórias de um método. IA generativa e pensamento computacional atravessam os três, com profundidade crescente. Cada capítulo consolida os conceitos em **O que vale guardar desta volta?**, com síntese e uma pergunta para relacioná-los. Em seguida vem **E no seu projeto?**, com uma tentativa ou investigação ligada ao projeto de quem lê. As duas seções entram depois do diário da Lia e antes das atividades de aula, e fazem parte da versão livro.

`_includes/guia/abertura.html` monta a mesma abertura no índice e no livro, substituindo `<!-- guia-ciclo -->` pelo diagrama e o destino `/cv/` pelo convite configurado. `_includes/guia/ciclo.html` apresenta o ciclo de investigação; `_includes/guia/ato.html` mostra os dois letramentos e a pergunta de cada ato no índice e no livro; `_includes/guia/fechamento-ato.html` consolida o final de cada ato com resumo, recapitulação capítulo a capítulo (incluindo a peça do projeto) e checkpoint para o projeto de quem lê. Os textos vêm de `_data/guia.yml`.

### Como o guia conecta história e conceitos

A abertura traz um TL;DR dos dois letramentos e dos usos de IA como assistência e como parte da operação. Na versão livro, o quadro do TL;DR (até o marcador `<!-- guia-fim-tldr -->` em `ia/index.md` e `ai/index.md`) sai da Apresentação e vem antes dela, em seção própria. Os títulos dos capítulos são perguntas da jornada; o campo `subtitle` explicita os conceitos no índice, no capítulo e no sumário do livro. Os atos agrupam os capítulos 1–6, 7–12 e 13–17. O primeiro começa com uma planilha em uso no primeiro dia; o segundo acompanha a construção coletiva; o terceiro retoma o serviço em uso e a próxima decisão, sem encerrar o projeto da Lia.

Os casos pessoais aparecem junto dos conceitos que ajudam a discutir. O capítulo 16 trata da promessa do serviço, do uso observado e de serviço como software; suas referências de mercado são apresentadas como teses de partes interessadas. Assistência, automação e presença de IA durante a execução são escolhas relacionadas, mas diferentes.

### Front matter de um capítulo

```yaml
---
title: "Que pergunta move este capítulo?"
subtitle: "Conceitos que a pergunta ajuda a entender."
description: "Uma ou duas frases: apresentação, card do índice e meta description."
lang: pt-BR            # ou en
ref: meu-capitulo      # igual nas duas línguas
order: 13
part: 2
permalink: /ia/meu-capitulo/     # em inglês: /ai/my-chapter/
interactive: "rótulo curto do experimento"   # opcional, aparece no índice
piece: "peça que o time da Lia ganha neste capítulo" # opcional, aparece no índice
last_modified: 2026-11-13
# Mídia (tudo opcional — só aparece se preenchido):
video: "ID_DO_YOUTUBE"           # só o ID, não a URL
audio: "/assets/audio/cap-13.mp3" # ex.: resumo em áudio do NotebookLM
slides: "https://..."
---
```

### Blocos disponíveis no Markdown

| O que | Como escrever |
|---|---|
| Widget interativo | `<div data-widget="nome"></div>` — nomes: `quiz-ia`, `pixels`, `treino`, `tokens`, `proxima`, `vies`, `privacidade`, `energia`, `fluxo`, `camadas`, `loop`, `contexto`, `busca`, `dado`, `git`, `pedido`, `acesso` |
| Jornada da Lia | `<div class="g-lia" markdown="1">` (cena, no topo, termina em pergunta), `<div class="g-lia g-lia-missao" markdown="1">` (provocação, antes do experimento) e `<div class="g-lia g-lia-diario" markdown="1">` (diário de bordo: a partir do capítulo 2, abre com "Onde estávamos", o que o time tinha decidido no capítulo anterior; depois, o que ficou em disputa, os caminhos na mesa — dois ou três, cada um defendido por alguém, com o custo de cada —, o que o time fez, por enquanto, e o saldo da volta) |
| Desenho da volta | `<figure class="g-peca">`, um por capítulo, com `.g-peca-title`, caixas `.gp-box` e `figcaption`: mostra o que estava na mesa (a planilha, a mensagem, a conta). Texto em HTML, sem imagem, para valer na web, no celular e no papel |
| Planilha desenhada | `<figure class="g-sheet">`, com a fórmula em `.g-sheet-bar`, as células em `.g-sheet-scroll` e `figcaption`. `tr.h` é a linha de cabeçalho, `tr.hit` a linha em destaque, `tr.skip` a que ficou de fora e `td.out` uma anotação fora da planilha. `.g-sheet-pair` põe duas lado a lado |
| Abas a partir do texto | `<div data-widget="tabs" data-title="..." markdown="1">` com um `#### Título` por aba (`data-layout="tree"` para o formato de árvore de arquivos) |
| Checklist com memória | `<div data-widget="checklist" data-key="chave-unica" data-title="..." markdown="1">` com itens `- [ ] ...` |
| Caixa de destaque | `<div class="g-box g-key" markdown="1">` (`g-key` = para guardar, `g-warn` = atenção, `g-mine` = como eu faço) |
| Notas para aula | `<details class="g-aula" markdown="1"><summary>Para levar para a aula</summary> ... </details>` |
| Referências do capítulo | `<div class="g-fontes" markdown="1">` com `#### Referências` e uma lista em ABNT (em inglês, `#### References` em APA); fica no fim do arquivo |

**Impressão:** qualquer capítulo (e a versão livro) pode ser impresso direto do navegador. Os widgets feitos em JavaScript viram uma nota com um link clicável direto para o experimento e uma captura de tela dele (em `assets/img/guia/experimentos/`, geradas por `capturar-experimentos.js`); abas e checklists imprimem o conteúdo inteiro; as notas de aula abrem sozinhas. Quadros, tabelas, consolidações e atividades ficam inteiros na página; nas abas, cada painel imprime como um quadro separado.

**Citações:** todo número ou fato externo tem link no texto e entrada formal em "Referências" (ABNT em português, APA em inglês), incluindo os posts do próprio blog citados no capítulo. Antes de publicar um dado novo, abra a fonte e confira o valor.

**O alerta:** onde o autor opina fora da área dele (arte, design, direito, estatística, educação), o texto diz isso com todas as letras, na voz dele, e o conceito é conferido em fonte antes de publicar. Tom humano, sim; erro de fato, dado ou conceito, não.

**Tom:** socrático e atemporal. Títulos de seção em forma de pergunta, provocações no meio do texto e um caminho para responder no lugar de respostas prontas. No texto não entram nomes de produtos, datas nem números muito específicos: o corpo fala em ordens de grandeza e cita por autor e ano; o valor exato e o nome do caso ficam nas "Notas" do bloco de referências.

**Voz:** primeira pessoa do autor, direta, meio irônica, com casos próprios no lugar de regra. O público é quem quer mudar alguma coisa construindo com tecnologia.

**Jornada da Lia:** contada como um caso, no espírito de *The Phoenix Project* e dos antigos estudos de caso: prazo, conflito e mais de um caminho defensável, sem gabarito. Lia, Bia e Caio constroem (discutem a estratégia, dividem o trabalho, cada pessoa implementa com os seus agentes e uma revisa o que a outra fez); Iara coordena a parceria pela secretaria de educação e Aída é da área de tecnologia. As cenas mostram pedidos a agentes e a leitura do que voltou.

**Linguagem:** o texto evita o masculino genérico. Prefira "estudante", "a pessoa", "o time", "quem usa". As personagens são narradas em terceira pessoa.

Os textos dos widgets ficam em `assets/js/guia.js`, em PT e EN lado a lado; o idioma é escolhido pelo `lang` da página. Para criar um widget novo, adicione uma função em `W` nesse arquivo.

**Link direto para um experimento:** cada widget ganha a âncora `#experimento-<nome>` (em inglês, `#experiment-<nome>`), com `-2`, `-3`… quando o mesmo widget aparece mais de uma vez no capítulo. Exemplo: `/ia/como-a-maquina-aprende/#experimento-pixels`.

### Ferramentas do guia

Ficam em `_tools/guia/`. O Jekyll ignora pastas que começam com sublinhado, então nada disso vai para o site.

| Arquivo | Para quê | Como usar |
|---|---|---|
| `referencias.json` | Base de referências: cada fonte em ABNT e em APA, as fontes de cada capítulo e as notas | Edite à mão; a chave `_leia` explica o formato |
| `refs.py` | Escreve o bloco de referências no fim de cada capítulo, nos dois idiomas. Posts do blog citados no texto entram sozinhos | `python3 _tools/guia/refs.py` (ou `--check` para só conferir) |
| `build.sh` | Gera o site com a mesma imagem que o GitHub Pages usa. Precisa de Docker | `_tools/guia/build.sh` — ao terminar, informa a pasta do site |
| `conferir.py` | Paridade PT/EN, formato do diário de bordo, sobras e links internos | `python3 _tools/guia/conferir.py <pasta do site>` |
| `testar-widgets.js` | Abre cada página gerada e exercita os experimentos | `npm install` em `_tools/guia`, depois `node _tools/guia/testar-widgets.js <pasta do site> ia ai` |
| `capturar-experimentos.js` | Tira uma captura de cada experimento para a versão impressa e o PDF, e chama `otimizar-capturas.py` (reduz as imagens a 128 cores; precisa de Pillow). Rode de novo quando um experimento mudar de aparência | Sirva o site (`python3 -m http.server 4173 -d <pasta do site>`) e rode `node _tools/guia/capturar-experimentos.js http://localhost:4173` (com `CHROMIUM_PATH=<navegador>` se o Chromium instalado não for o da versão do Playwright) |
| `pdf.js` | Gera o PDF da versão livro pelo CSS de impressão | Sirva o site (`python3 -m http.server 4173 -d <pasta do site>`), rode `npx playwright install chromium` uma vez e depois `node _tools/guia/pdf.js http://localhost:4173/ia/livro/ ia-sem-magica.pdf` |

Roteiro antes de publicar uma mudança no guia: `refs.py`, `build.sh`, `conferir.py` e `testar-widgets.js`. Os quatro precisam passar.

## Como publicar novos posts no Blog

Consulte o documento completo: [**COMO-PUBLICAR.md**](file:///home/efremfilho/personal/efrem.io/COMO-PUBLICAR.md).

Em resumo:
1. Salve o post em `_posts/pt/YYYY-MM-DD-slug.md` e a versão traduzida em `_posts/en/YYYY-MM-DD-slug.md` com o **mesmo slug**.
2. Faça `git add _posts/ && git commit -m "..." && git push origin main`.
3. O GitHub Pages publica automaticamente.

## Como adicionar um redirect

Crie `redirects/<nome>.md` com:

```yaml
---
permalink: "/meu-atalho/"
redirect_to: "https://destino.com/"
---
```

Commit + push: o GitHub Pages publica `efrem.io/meu-atalho` redirecionando para o destino.

## Rodando localmente

```sh
bundle install
bundle exec jekyll serve
# http://localhost:4000
```
