# Instruções para agentes

Este arquivo orienta qualquer agente de IA que trabalhe neste repositório. Para a estrutura detalhada, leia o [README](README.md); para publicar posts do blog, o [COMO-PUBLICAR](COMO-PUBLICAR.md).

## O que é este repositório

O site pessoal de Éfrem Maranhão Filho, em [efrem.io](https://efrem.io): página principal, blog bilíngue (PT/EN), encurtador de links e o guia "IA sem mágica" (`/ia/` e `/ai/`). É Jekyll 3.10 publicado pelo GitHub Pages a partir da `main`. **O repositório é público.**

## Antes de começar

- Rode `git pull`: posts novos chegam pelo remoto.
- `temp/` é material de trabalho local e privado (transcrições de aula, rascunhos, PDFs). Pode ser lido para dar contexto, se existir. **Nunca vai para o repositório**: não use `git add -A` nem `git add .`, e nunca force a inclusão dessa pasta.
- Nada de segredo, chave de acesso ou dado pessoal em arquivo versionado.

## Onde fica cada coisa

| Caminho | O que é |
|---|---|
| `_guia/pt/NN-slug.md`, `_guia/en/NN-slug.md` | Capítulos do guia. O par PT/EN é ligado pelo campo `ref`. |
| `ia/index.md`, `ai/index.md` | Página de abertura do guia. |
| `ia/livro.md`, `ai/book.md` | Versão livro, montada sozinha a partir dos capítulos. |
| `assets/js/guia.js`, `assets/css/guia.css` | Experimentos interativos (textos em PT e EN lado a lado) e estilos. |
| `_tools/guia/` | Ferramentas: referências, conferência, build, testes e PDF. O Jekyll ignora esta pasta. |
| `_posts/pt/`, `_posts/en/` | Posts do blog, com o mesmo nome de arquivo nos dois idiomas. |
| `redirects/` | Um arquivo por atalho do encurtador. |

## Comandos

```bash
python3 _tools/guia/refs.py             # regenera as referências de todos os capítulos
python3 _tools/guia/refs.py --check     # só confere se estão em dia
_tools/guia/build.sh                    # gera o site com a imagem do GitHub Pages (precisa de Docker)
python3 _tools/guia/conferir.py <_site> # paridade PT/EN, formato do diário e links internos
node _tools/guia/testar-widgets.js <_site> ia ai   # exercita os experimentos (npm install em _tools/guia)
node _tools/guia/pdf.js <url> <saida.pdf>          # PDF da versão livro (precisa do navegador do Playwright)
node _tools/guia/capturar-experimentos.js <url> [nomes]  # imagem de cada experimento, para o PDF
```

`<_site>` é a pasta que o `build.sh` informa ao terminar.

## Como trabalhar

- **Português primeiro, inglês como espelho.** Toda mudança em `_guia/pt/` vai com a mudança equivalente em `_guia/en/` no mesmo PR.
- **Commit só quando pedirem.** Nunca direto na `main`: crie uma branch, abra um PR e faça merge com rebase.
- **Mensagens de commit** em português, no padrão Conventional Commits (`feat(guia): …`, `fix(home): …`, `chore: …`).
- **Não edite o bloco de referências à mão.** Ele é gerado: edite `_tools/guia/referencias.json` e rode `refs.py`.
- **Pronto é quando** `refs.py --check`, `conferir.py` e `testar-widgets.js` passam e o site foi gerado sem erro.

## Linha editorial do guia

**Para quem é.** Para quem quer mudar alguma coisa construindo com tecnologia: pessoas empreendedoras, de produto, builders. O fio é autonomia, por dois letramentos: IA generativa e pensamento computacional.

**Áudio.** Cada capítulo pode ter uma leitura em voz sintética, e a página avisa que é sintética. O tocador só aparece quando o capítulo está em `_data/guia_audio.yml`.

**Voz.** Primeira pessoa do autor: direta, meio irônica, às vezes irritada, sempre explicando. Casos dele no lugar de regra. Ele aceita aparecer errando.

**Só entra em primeira pessoa o que o autor disse ou escreveu.** Não invente rotina, hábito, número ou opinião em nome dele. Na dúvida, pergunte ou deixe de fora.

**Socrático e atemporal.** Títulos de seção em forma de pergunta; provocação no lugar de gabarito. No corpo do texto não entram nomes de produto, versões, preços nem datas: o nome e o número exatos ficam nas referências e nas notas. A exceção são os marcos históricos: numa passagem de história, o ano e o nome do marco ficam no texto, porque a ordem importa. O que é recente, perto do presente, continua nas referências e nas notas.

**Convenção.** "IA", sem adjetivo, é IA generativa. Quando for outra coisa, o texto avisa.

**Linguagem.** Sem masculino genérico: "estudante", "a pessoa", "o time", "quem usa". Nada de neolinguagem.

**Analogias.** Exemplos e analogias vêm de organizações públicas e privadas: lideranças de governo, de organizações sem fins lucrativos e de empresas.

**Pensamento computacional e engenharia de software atravessam o guia.** Não moram só no capítulo 7. Cada capítulo aplica um conceito à IA generativa e à história, em geral por uma fórmula de planilha ou por uma receita de poucas linhas, com uma passagem curta: 1, condição e repetição; 2, função e variável; 3, API e esconder informação; 4, parâmetro; 5, loop e validação; 6, teste de mesa; 7, dá nome a tudo, explica lógica, abre o `PROCV` como loop e liga mapa de processo a engenharia de software; 8, teste, uma função para um trabalho e regressão; 9, conflito e fatiar para trabalhar em paralelo; 10, módulos pelo que muda, e não pelo fluxograma, e o que os estudos mediram sobre código bagunçado; 11, busca exata e busca por sentido; 12, primeira fatia, botão como função e confiança; 13, repetição tem custo; 14, tipo de dado; 15, agente como loop e idempotência; 16, estado, condição de saída, lei de De Morgan e aviso; 17, recapitulação. Fórmula em português no `/ia/` (`=SE(A2>=5;"sim";"não")`) e em inglês no `/ai/` (`=IF(A2>=5,"yes","no")`).

**Lógica também atravessa.** O capítulo 7 explica a frase verdadeira ou falsa, E, OU e NÃO, e os tropeços do português. Os outros usam um pedaço cada: 1 e 5, o `SE` não anda de ré; 6, "toda semana" não é "toda família"; 8, um caso para cada parte do OU; 13, E NÃO na regra dos agentes; 14, "talvez" não é verdadeiro nem falso; 15, a condição de envio e o que fazer sem resposta; 16, o avesso de um OU é um E.

**Jornada da Lia.** Contada como um caso, com prazo, conflito e mais de um caminho defensável. Lia, Bia e Caio constroem: discutem a estratégia, dividem o trabalho, cada pessoa implementa com os seus agentes e uma revisa o que a outra fez. Iara coordena a parceria pela secretaria de educação; Aída é da área de tecnologia. As cenas mostram pedidos a agentes e a leitura do que voltou. Cada capítulo tem cena (termina em pergunta), um desenho da volta (`figure.g-peca`, com o que estava na mesa: planilha, mensagem, conta), provocação e diário de bordo: a partir do capítulo 2, onde o time estava (o que tinha decidido no capítulo anterior, para quem não lembra); o que ficou em disputa; os caminhos na mesa (dois ou três, cada um defendido por alguém, com o custo); o que o time fez, por enquanto; e o saldo da volta (o que ficou pronto e quanto custou, em visitas). As posições mudam de mão: ninguém defende sempre a mesma coisa. O time constrói desde o primeiro dia, nem que seja uma planilha. Personagem nova leva nome que brinque com "IA" ou "AI".

*Ficha do caso, tudo inventado.* Um semestre em dezessete semanas, uma por capítulo: a 1 é a segunda de agosto; a 9, a última antes do recesso; a 10, o recesso de outubro; a 11, a volta às aulas; a 12, a demonstração; a 13, o começo de novembro; a 17, a véspera do conselho, em dezembro. Doze escolas, vinte e quatro visitas por semana, duas duplas em campo (Bia e mais três pessoas). Ian, dezesseis anos, noturno, falta às sextas porque fecha o mercado do bairro; mora com a avó. Naiara dirige a escola dele. Maia cuida da comunicação de uma organização parceira. Otávia representa a fornecedora. A partir da semana 13, duas regionais vizinhas: Elias, das escolas rurais (quando chove, o ônibus não passa), e Laila, das de tempo integral (falta contada por aula). A lista: trinta e sete nomes com a primeira regra, cinquenta e dois com a segunda, sessenta e um com a terceira. O fio do segundo semestre da história: no recesso, uma mensagem ensina às escolas o limite de cinco faltas; a regra passa a achar trinta e um nomes (semana 11) e dezenove (semana 14), porque uma professora marca presença no quinto dia; o time passa a contar quatro faltas em cinco dias. Na semana 16, vinte e três pessoas sem saída da lista, e nove que voltam por outra regra. No fim: 214 famílias procuradas, 96 estudantes de volta, 71 ainda frequentando segundo o registro, 53 atendidas por telefone (49 sim, 4 não) e 18 sem resposta, ou "entre 49 e 67"; e 43 visitas gastas no projeto. Antes de mudar um número, procure onde mais ele aparece.

**Problemas grandes, de propósito.** Com agentes, o trabalho pesado ficou barato; o difícil é decidir. Por isso cada cena tem um problema em que cada parte acertou e o conjunto deu errado, ou em que pessoas razoáveis querem coisas diferentes.

**"E no seu projeto?"** Um problema só, do capítulo 1 ao 17, na segunda pessoa ("você"). Cada capítulo acrescenta **A virada desta semana**: alguém ou alguma coisa que muda o problema.

**"Para levar para a aula".** O autor dá aula em laboratório, com computador. Três tempos: **Com IA** (o problema é difícil porque o agente faz o trabalho pesado), **Parar** (telas fechadas: como usaram, o que aceitaram, o que recusaram) e **Defender** (sem tela: quem apresenta responde pelo que apresentou, com uma virada no meio). Quando couber, uma pergunta para quem está em cálculo. Depois, as perguntas de discussão.

**O alerta.** Quando o autor opina fora da área dele (arte, design, direito, estatística, educação), o texto diz isso com todas as letras, na voz dele, e o conceito é conferido em fonte antes de publicar. Tom humano, sim; erro de fato, dado ou conceito, não.

**Citações.** Todo número ou fato externo tem link no texto e entrada formal nas referências (ABNT em português, APA em inglês). Abra a fonte e releia o trecho antes de citar. Quem tem interesse no assunto é apresentado como parte interessada.

**Casos de outras pessoas.** O mérito fica com a pessoa; gastar mais ou errar é parte de aprender. Nomes de pessoas, clientes e empresas ficam de fora.

**Material antigo.** Aulas e workshops antigos servem de fonte para exemplos e para o tom. Onde contrariam as posições abaixo, valem as posições.

## Posições do autor que o texto deve refletir

- O diferencial é autonomia, não velocidade: fazer e não travar.
- Os modelos aguentam pedidos grandes. O trabalho é organizar a solução, e saber pedir e ler o que voltou.
- Dá à IA a situação inteira, mais do que a solução. O que ele quer já é contexto; a conversa ajuda a ver se a pergunta escrita é a que ele quer fazer.
- Chama esse contexto de situação problemática, como Peter Checkland (estudado no doutorado dele): problema e solução chegam misturados, e problemas humanos não acabam, evoluem.
- Vontade de fazer pesa mais do que acertar de primeira.
- Ele não programa, mas faz desenvolvimento: diz o que quer resolver, e agentes implementam.
- Teste conforme o contexto: às vezes com dado inventado, às vezes em uso real com volta atrás.
- Vale entender o essencial de tecnologia: função, variável, condicional, loop, API, modularização, camadas, fronteira e localidade.
- Saber ler código é saber como se lê, não necessariamente ler cada linha: dá para pedir à IA que explique em linguagem natural.
- Quebrar o código em pedaços pequenos é regra para gente; a IA lida bem com código longo. Para agentes, pesam a fronteira e a localidade.
- A IA cuida do tático; o estratégico (cuidar de como o sistema vai mudar) fica com quem constrói. Ir virando técnico com o tempo é o mesmo que querer cuidar do produto, e não é pré-requisito.
- Deixa com a IA as decisões técnicas em que não é especialista; só decide quando o projeto tem pré-requisito.
- Primeiro a coisa certa, depois a forma certa: a forma não é o foco, e o débito se corrige quando aparece. Melhorar um pouco todo dia é outra abordagem, defensável, mas não a dele.
- Testes o mais determinísticos possível.
- Começa pelo modelo mais capaz e desce quando a tarefa está provada. Menor não quer dizer mais barato.
- Prefere ser muito bom em uma ferramenta. O conhecimento mora no repositório, para poder trocar.
- Desenhar fluxo continua valendo, como jeito de pensar; ferramentas de pouco código perderam valor.
- Cada vez menos aprova passo a passo; continua respondendo pelo resultado.
- Personas sintéticas complementam a conversa com gente de verdade; não substituem.
- Não usa "vibe coding" como termo dele: prefere "construir lendo".
- Não propor método de avaliação para as disciplinas dele.
