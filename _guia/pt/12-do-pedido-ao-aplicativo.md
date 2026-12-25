---
title: "Para quem essa tela está funcionando?"
subtitle: "Produto, interface e operação."
description: "Uma descrição vira software funcionando em minutos. Se construir deixou de ser a parte difícil, como eu sei que estou construindo a coisa certa?"
lang: pt-BR
ref: app-builders
order: 12
part: 2
permalink: /ia/do-pedido-ao-aplicativo/
interactive: "o que acontece quando você não diz?"
piece: "lista do dia e painel agregado, com revisão de quem usa"
last_modified: 2026-12-25
---

<div class="g-lia" markdown="1">
**A jornada da Lia** · cena 12

Sexta-feira, nove da manhã, dia da demonstração. Na sala estão Iara, Aída, Maia e Otávia, a representante da fornecedora, que pediu para assistir. Na véspera, Bia tinha pedido a um gerador um aplicativo com a lista do dia. Caio projeta. A tela é bonita, o botão é grande, e ao lado de cada nome completo há um selo vermelho: "RISCO ALTO".

Logo ela, que apagou aquela palavra em agosto. A regra nº 1 estava no repositório; o gerador não a tinha lido, e ninguém abriu a tela antes da reunião.

Otávia podia ter aproveitado. Mostrou a dela, rodada numa base sem nomes. Bia perguntou por um estudante com o padrão do Ian: posição 212. Com vinte e quatro visitas por semana, a vez dele chegaria em nove semanas. "Sexta-feira não é coluna", disse Caio, que tinha cometido o mesmo erro. Otávia anotou. Depois perguntou quem atendia quando ele tirasse férias. Também era uma boa pergunta.

Lia pôs na mesa a folha da semana, com o que aconteceu em cada porta. Iara precisava levar alguma coisa ao secretário: a tela, o número ou a folha?
</div>

Existe uma família de ferramentas que recebe uma descrição em linguagem natural e devolve um aplicativo funcionando: tela, regras, banco de dados e um endereço para abrir no celular. Eu chamo de geradores de aplicativos; os nomes comerciais mudam todo semestre e não importam aqui.

Eu tinha ranço delas. Anos atrás usei uma geração de ferramentas que prometia escrever o código por mim e devolvia uma maçaroca que ninguém conseguia reaproveitar. Quando as novas apareceram, fiz pouco de quem usava. Paguei a língua.

## E quando eu consigo construir, mas atropelo alguém?

Eu já fui o trator. Num emprego anterior, o meu time de produto passou a fazer com IA o que outra área demorava a entregar: a gente combinava um prazo e, vencido o prazo, gerava o material e punha no ar. A intenção era mostrar, na prática, que se especializar tinha ficado mais fácil — e estava combinado com a liderança. Serviu para dar a partida. Não foi a melhor maneira. Faltou a empatia que quem lidera deveria ter com as outras áreas, e eu prejudiquei o relacionamento por um bom tempo. No fim, entregamos os processos prontos para a própria área usar e editar, e ficou ótimo. O caminho até lá foi turbulento.

Conseguir entregar não resolveu a relação. O aplicativo pode funcionar e o jeito de colocá-lo no mundo continuar ruim. Guarde isso enquanto a gente fala de gerar telas: o trabalho não termina quando elas aparecem.

## O que um gerador de aplicativos faz por mim?

Ele toma, no meu lugar, centenas de decisões de engenharia: que linguagem usar, como organizar os arquivos, onde guardar os dados, como publicar. E toma melhor do que eu tomaria. Eu sei dizer o que preciso resolver; não quero escolher framework, infraestrutura ou configuração de segurança sem entender as consequências. Então deixo decidir. Quando ele propõe reorganizar o código que acabou de escrever, deixo também. A proposta, sozinha, não prova qualidade: o que melhorou, e o que continuou funcionando depois da mudança? Eu já [consertei uma coisa e quebrei outra](/blog/pt/chapter-2-the-frustration-phase/). É a expertise barata de que fala o [capítulo 17](/ia/generalista-responsavel/), com trabalho meu para conferir o que voltou.

Isso me permitiu fazer desenvolvimento sem ser quem escreve o código. Passei meses [apanhando e aprendendo](/blog/pt/chapter-5-a-product-person-can-build-with-lovable/) com uma dessas ferramentas e a conclusão foi outra: **eu virei uma pessoa de produto que sabe pedir muito bem para um time de engenharia. O time, no caso, é um agente.**

Dá para qualquer pessoa? Ficou mais democrático construir. Não ficou simples. [A limitação dessas ferramentas é uma vantagem](/blog/pt/non-technical-people-are-better-off-in-lovable/) para quem não é da área: eu não quero decidir arquitetura, quero que isso esteja decidido, e bem. Mas quem entende o mínimo dos capítulos [7](/ia/pensamento-computacional/) e [10](/ia/quem-cuida-do-longo-prazo/) — o que é uma função, onde mora o dado, o que uma camada pede à outra — pede melhor e percebe mais cedo quando algo saiu torto.

E repare no verbo: ele *decide*. O que acontece com as decisões que não são de engenharia?

## O que acontece quando eu não digo?

<div class="g-lia g-lia-missao" markdown="1">
**Provocação:** no experimento, desmarque "Regras" e "O que NÃO faz". Quem colocou aquele selo e aquele botão no aplicativo — o gerador, ou quem deixou de dizer?
</div>

<div data-widget="pedido"></div>

O gerador nunca deixa um espaço em branco. O que eu não especifico, ele preenche com o que é mais comum em aplicativos parecidos. Às vezes o mais comum serve. Às vezes o mais comum é um selo de "alto risco" ao lado do nome de uma adolescente.

Daí a pergunta que vale fazer antes de cada pedido: *o que aqui eu acho tão óbvio que nem escrevi?*

## Como eu peço?

Do jeito que eu pediria a um time de engenharia. "Muda o botão" é um pedido. "Muda o botão, porque quem usa leitor de tela não consegue encontrá-lo" é outro: com o porquê, o time acerta também o que eu não pensei em pedir. (Às vezes eu mando só um "muda a cor". Tudo bem.)

O que aprendi apanhando:

- **O primeiro pedido é o que mais pesa.** Eu não começo no gerador. Começo debatendo com um assistente: o problema, quem usa, o que entra, o que sai. Saio de lá com um documento de algumas páginas, reviso e só então entrego. Já aconteceu de acertar de primeira.
- **Pedido grande deixou de ser problema.** Os modelos aguentam documentos de várias páginas. O que continua sendo trabalho meu é organizar a solução e **fatiar o projeto** usando os cortes do [capítulo 10](/ia/quem-cuida-do-longo-prazo/):
  1. *Fatiar por domínio:* em vez de pedir dez telas pela metade, peço um domínio completo por vez — primeiro só a lista de visitas da manhã; depois o registro do retorno; por último o painel agregado.
  2. *Fatiar por camada (dados → regras → frente):* começo garantindo onde o dado fica guardado e a regra que faz a conta bater; só depois capricho na tela.
  3. *Separar o que é código, serviço externo e IA:* conta repetida vira função determinística, consulta de fora vai por API e a IA entra só onde há texto aberto ou ambiguidade.
- **Depois, pedidos curtos e com endereço.** "Ficou feio", "está contando errado" e "sumiu o que cadastrei" vão para camadas diferentes.
- **Mostre.** Um desenho da tela, mesmo feito à mão, vale mais que três parágrafos.
- **Leia o que ele diz que fez.** Quando algo quebra, a explicação costuma estar ali.
- **Não chegou depois de algumas voltas? Vale recomeçar?** Leve o que aprendeu para comparar os caminhos: corrigir a versão atual, voltar a uma que funcionava ou fazer um pedido novo. O que se perde em cada um?

Que fatia vem primeiro? A mais fina que atravessa o sistema inteiro e já serve a alguém. Para o time da Lia: uma escola, uma regra, uma dupla, do arquivo que chega até a visita registrada. Fica feia, e fica inteira. Dez telas prontas sem nada por trás ficam bonitas e não ajudam ninguém amanhã cedo.

Ajuda também olhar para a tela como quem olha para uma planilha. A lista é um loop com uma condicional: para cada pessoa, se alguma regra valeu, mostre. O botão é uma função, `registrar_visita(código; o que aconteceu; próximo passo)`. Se ninguém sabe dizer o que vai entre os parênteses, o botão ainda não está pronto para ser pedido.

Isso é treino, não tem outro jeito. Se o sistema do seu trabalho não pode falhar, treine em projeto paralelo: uma ferramenta interna, algo só seu.

Um colega professor acompanhava quase oitenta estudantes, uma planilha por estudante. Mostrei um caminho, e ele construiu o sistema dele, sozinho. Gastou umas cinco vezes mais crédito do que eu tinha gastado — e isso é o preço de aprender, não um defeito. O mérito é todo dele. O que fez diferença ali não foi o pedido perfeito: foi insistir até funcionar. Vontade de fazer pesa mais do que acertar de primeira.

Eu já [quase desisti depois de consertar uma coisa e quebrar outra](/blog/pt/chapter-2-the-frustration-phase/). Uma saída foi pedir registros mais detalhados do que acontecia, os *logs*. Em [outra rodada de dificuldade](/blog/pt/chapter-4-getting-beaten-up-by-lovable-and-edge-functions/), nem um documento longo nem o desenho do fluxo destravaram. Levei o código e os erros para outro modelo. Avancei. Não terminou tudo: pelo menos os erros eram novos.

Esse é um passo que falta quando a gente diz só "vá construindo". Quando emperrar, um pedido possível é: "Eu fiz isto, esperava aquilo e apareceu esta mensagem. Descubra em que etapa aconteceu; explique antes de alterar. Depois confira este caso e um que já funcionava." A explicação do agente também precisa bater com o que você observa. Dar outra descrição para o problema não é a mesma coisa que resolvê-lo.

## O que mudou, afinal: a velocidade?

O que mais mudou para mim foi poder fazer e não travar. Uma primeira versão rápida pode ajudar a descobrir o problema; também pode dar trabalho para manter. Por isso continuo assinando o que escrevi quando ainda apanhava: [o diferencial não é a velocidade, é a autonomia](/blog/pt/chapter-3-autonomy-not-speed/).

## Se construir ficou fácil, o que ficou difícil?

Em um produto em que trabalho, o quadro de acompanhamento ocupava pouco mais da metade da tela; o resto era menu e moldura. Para abrir um detalhe, a pessoa trocava de tela e perdia o fio. Descrevi o incômodo ao agente e pedi alternativas. Testei três ideias funcionando de verdade, no ambiente de desenvolvimento: arrastar e soltar entre colunas, uma gaveta lateral com o resumo do item e um caminho de navegação no topo para voltar sem se perder. Mandei o link para o time experimentar.

A parte difícil ali não foi construir. Foi perceber que cada coluna daquele quadro é usada por um time diferente, e que portanto o que aparece ao passar o mouse precisa mudar de coluna para coluna. Isso é conhecimento de produto, e nenhum modelo adivinha. Um dos três experimentos eu não gostei — e voltei atrás com um comando, porque estava tudo em camadas e versionado ([capítulo 9](/ia/repositorio-e-memoria/)).

Código ficou barato. Saber o que construir, não. Escrevi mais sobre isso em [Produto e UX nunca foram tão importantes](/blog/pt/product-and-ux-have-never-mattered-more/).

## Estou construindo a coisa certa?

Quase todo mundo que pede um sistema pede um painel. Numa empresa em que trabalhei, pediam tanto que eu bati o pé: não ia fazer, porque ninguém ia usar. O que as pessoas queriam, olhando de perto, era saber na hora quando entrava uma venda — o painel era para ficar atualizando a página e ver o número mudar. Montei um robô que mandava uma mensagem a cada venda. Levou menos de meia hora, com ferramenta pronta, e rodou uns dois anos e meio sem ninguém mexer.

De tanto insistirem, acabei fazendo o painel. Quase ninguém abria. Quem abria ia atrás de um botão que tínhamos colocado lá dentro: o de sacar o dinheiro.

Guardo duas coisas dessa história. A primeira: **o que a pessoa pede é uma solução; o que ela tem é um problema** — e os dois raramente coincidem. A segunda: eu só descobri porque a coisa estava em uso.

Por isso a ordem que eu sigo é **primeiro a coisa certa, depois da forma certa**. A primeira versão pode ser feia, ter passo feito à mão, custar mais do que deveria. Quem sabe programar olha e diz que ficou uma porcaria. Às vezes ficou — e serviu para descobrir o que eu precisava descobrir. Quando a coisa se prova, aquela porcaria vira dívida, e dívida é um ótimo motivo para refazer direito.

A forma não fica só para depois; ela só não é o foco. Quando o débito aparece, a gente corrige. O [capítulo 10](/ia/quem-cuida-do-longo-prazo/) mostra quem faça diferente e melhore a casa um pouco todo dia, para o agente não trabalhar num lugar pegando fogo. É defensável. Eu ainda prefiro a minha ordem.

**Se eu não operei, eu não fiz nada.** E operar não é publicar: é pôr na mão de alguém e olhar. Num produto antigo meu, a tela de resgatar um prêmio tinha um único botão colorido. Para nós era óbvio. As pessoas chegavam ali e não sabiam o que fazer; teve gente dizendo que era golpe. É muito diferente o que está na nossa cabeça e o produto que funciona.

O que eu quero conseguir responder sobre qualquer primeira versão: estão usando? Estão satisfeitas? Voltariam — ou pagariam — por isso? Se eu não consigo responder, não aprendi nada.

## Testo com dado inventado ou com gente de verdade?

Depende, e a resposta começa pelo contexto. Eu gosto de testar em produção: ponho no ar, vejo o que acontece e, se quebrar, volto atrás. Só que trabalhei quase sempre com sistemas usados por empresas, com pouca gente por vez, em que quebrar e desfazer era barato. Raras vezes com milhões de pessoas do outro lado.

Então, em vez de regra, perguntas. Se der errado, quem sente? Dá para desfazer? De quem são os dados? Quanta gente depende disso hoje?

Para o time da Lia, as respostas mudam o plano. Os dados são de adolescentes, e um endereço que vazou não volta: isso o time aprendeu em agosto. Dá para pôr uma tela nova na mão de quem visita na mesma semana — é assim que se aprende —, com exemplos fictícios, enquanto a lista de verdade continua onde está protegida. Tirar nomes de registros reais, sozinho, não os torna anônimos. Não precisa ser um processo de manual. Precisa caber no contexto.

## Quão confiante eu estou de que isso funciona?

Quando uma parte do produto é IA, essa é a pergunta que me interessa. Não é quantos testes rodei.

Há pouco tempo precisei avaliar a qualidade do áudio numa funcionalidade de IA. Testei com áudio sintético e gravando eu mesmo. Fiquei muito mais confiante com o que eu gravei. Um [estudo com reconhecimento de fala em turco](https://arxiv.org/abs/2611.30694) dá uma pista do porquê: para estimar os erros do sistema, um conjunto pronto de voz sintética vale só algumas dezenas de gravações reais.

Avaliar isso em bateria tem nome, *evals*: muitos casos, às vezes inventados por um modelo e corrigidos por outro. Ando desconfortável com isso. Gasta muito token e, na maioria das vezes, não me diz nada relevante. E quem corrige também tem manias: [modelos usados como juízes](https://arxiv.org/abs/2306.05685) tendem a preferir a resposta mais longa, ou a que aparece primeiro, embora os melhores concordem com gente em mais de 80% dos casos.

Então eu separo. O que tem regra vai para um teste o mais determinístico possível, como o do [capítulo 8](/ia/pedir-o-script/): uma coluna com o que deveria sair, outra com o que saiu e um `SE` comparando as duas. O que é IA eu testo com caso real, às vezes na mão.

Matt Pocock diz que as avaliações dele [são as pessoas que usam](https://www.youtube.com/watch?v=mU8WKII1gpk&t=4979s). Só que ele tem muita gente usando, e diz que montaria baterias se trabalhasse num laboratório de modelos. Numa [pesquisa com dezenove profissionais](https://doi.org/10.1145/3772318.3791069), doze começavam no olho. Quem pesquisou defende esse olhar e recomenda o passo seguinte: transformar o que você percebeu em critério escrito.

Que evidência deixaria você confiante o bastante para pôr isso na mão de outra pessoa?

## Se o código não é a parte difícil, qual é?

Tudo o que vem depois de "funcionou na minha tela". Onde os dados ficam guardados? Quem consegue acessá-los? O que acontece quando o serviço sai do ar? Quem percebe se a contagem começar a errar? Como escrevi uma vez, [o código não é a parte difícil](/blog/pt/code-is-not-the-hard-part/): difícil é manter o software de pé e seguro.

Muita coisa que eu construo é só para mim. Gosto de construir como quem faz arte: não precisa ter função, precisa existir no mundo. Para isso, estamos numa fase parecida com a dos primeiros sites feitos em casa — [e isso é bom](/blog/pt/the-webmaster-era-of-vibe-coding/).

O limite aparece quando entra a segunda pessoa. Aí voltam, de uma vez, os problemas de sempre do software, que são o assunto do [capítulo 9](/ia/repositorio-e-memoria/).

## Quando eu chamo alguém?

Cada vez menos eu aprovo, passo a passo, o que o agente faz. Cada vez mais eu planejo e corrijo a rota. Uma coisa não mudou: posso não ser mais quem escreve, mas continuo sendo quem revisa — e, se sair algo ruim, a responsabilidade é minha. Não é do agente nem do gerador.

É por isso que eu chamo gente. As perguntas que me fazem chamar:

1. Tem dado pessoal de outras pessoas?
2. Mais alguém vai depender disso para trabalhar?
3. Se sair do ar por um dia, alguém é prejudicado?
4. Mexe com dinheiro, ou decide algo sobre a vida de alguém?

E chamo cedo. Numa empresa em que trabalhei, levamos anos para enxergar um padrão: quando a área de tecnologia da organização cliente participava da escolha, o produto durava. Quando ficava de fora, tratava aquilo como sistema clandestino — e a primeira providência era tirar do ar. Esconder da área de tecnologia o que você construiu é o caminho mais curto para perder o que você construiu.

## Por onde eu começaria?

1. Debata o problema com um assistente até sair um documento de algumas páginas. As sete linhas do mini-PRD ([capítulo 7](/ia/pensamento-computacional/)) são o esqueleto.
2. Gere, olhe e pergunte ao gerador o que ele presumiu.
3. Ponha na mão de alguém e observe, sem explicar. Decida, pelo contexto, com que dados.
4. Responda: usam? Estão satisfeitas? Voltam?
5. Guarde o projeto em um repositório ([capítulo 9](/ia/repositorio-e-memoria/)).
6. Deu certo e ficou feio? Agora refaça direito — e chame quem entende.

<figure class="g-peca">
<div class="g-peca-title">Desenho da volta <span>A mesma lista, dois pedidos</span></div>
<div class="gp-cols">
<div class="gp-box bad"><span class="gp-k">O que o gerador entregou</span><div class="gp-phone"><div class="gp-card"><strong>Nome e sobrenome</strong><span>Rua, número, bairro</span><b class="gp-badge bad">RISCO ALTO</b><u>Enviar mensagem</u></div><div class="gp-card"><strong>Nome e sobrenome</strong><span>Rua, número, bairro</span><b class="gp-badge bad">RISCO ALTO</b><u>Enviar mensagem</u></div></div></div>
<div class="gp-box ok"><span class="gp-k">Com as regras dentro do pedido</span><div class="gp-phone"><div class="gp-card"><strong>E-061 · noturno</strong><span>faltou nas 4 últimas sextas</span><b class="gp-badge">próximo contato: terça, 18h30</b><u>Registrar o que aconteceu</u></div><div class="gp-card"><strong>E-014 · diurno</strong><span>6 faltas seguidas</span><b class="gp-badge">próximo contato: terça, 9h</b><u>Registrar o que aconteceu</u></div></div></div>
</div>
<figcaption>Entre uma tela e outra, mudou o pedido. A segunda diz por que a pessoa está ali e o que fazer agora, sem dizer quem ela é.</figcaption>
</figure>

<div class="g-lia g-lia-diario" markdown="1">
**Diário de bordo da Lia**

- **Onde estávamos:** duas duplas visitaram a avó do Ian na mesma semana, cada uma com um protocolo. O time montou uma consulta com documento, versão e página, que se cala quando há conflito e manda perguntar a Iara.
- **Em disputa:** uma tela pode servir a uma decisão legítima e não servir a quem está na rua. Quem usa, quem alimenta e quem atende quando ela falhar?
- **Caminhos na mesa:**
  - *Iara:* um painel com os totais, para defender a parceria na secretaria. Sustenta o trabalho, mas não muda o dia de quem visita.
  - *Bia:* a lista da manhã e um botão para registrar o que aconteceu. Ajuda na rua, mas a prestação de contas continua à mão.
  - *Caio:* as duas saídas a partir da mesma base. Ninguém digita duas vezes, mas o time tem mais uma coisa para conferir e manter.
- **O que o time fez, por enquanto:** refez o pedido com as regras dentro e, na mesma tarde, a tela voltou com código, dia da falta e próximo contato. Ficou a proposta do Caio: lista do dia e um painel mínimo. Iara estendeu o teste até dezembro, pediu à Otávia uma proposta só de suporte e, para defender a ideia, prometeu a mesma lista a duas regionais vizinhas. Ninguém perguntou se as regras delas eram as mesmas. Usar sem sinal de celular, a maior queixa das duplas, ficou de fora.
- **Saldo da volta:** ficou pronto o aplicativo com a lista do dia. Custou 5 visitas.
</div>

<div class="g-box g-key g-concepts" markdown="1">

## O que vale guardar desta volta?

- **Pedido:** o problema, o contexto e os limites orientam decisões que o gerador teria de preencher sozinho.
- **Construção e uso:** uma tela funcionando permite testar uma hipótese; observar o uso pode mudar a própria hipótese.
- **Operação:** manter dados, acesso, disponibilidade e atendimento faz parte da entrega. Delegar implementação não encerra esse trabalho.

Como você distinguiria um problema na implementação de um aplicativo que faz direitinho a coisa errada?

</div>

<div class="g-project" markdown="1">

## E no seu projeto?

**A virada desta semana:** a pessoa para quem você construiu usa a sua entrega de um jeito que você não previu. Ou não usa.

Ponha uma versão na mão de alguém que faria aquela tarefa: uma tela, um arquivo ou um serviço com parte manual, nas condições de teste que o contexto permite. Fique em silêncio e anote onde a pessoa parou, improvisou ou passou direto pelo que você achava essencial.

Depois peça a um agente que explique por que ela fez aquilo e compare com o que a própria pessoa diz. Qual das duas explicações virou o próximo pedido?

</div>

<details class="g-aula" markdown="1">
<summary>Para levar para a aula</summary>

#### Com IA (45 min): o pedido de outra pessoa

Cada grupo escreve o pedido de uma solução para o problema do projeto. Troquem só os textos: cada um gera o aplicativo do outro, sem conversar com quem escreveu, e pede ao gerador a lista de tudo o que ele presumiu. Ponham lado a lado o aplicativo que saiu, o que quem escreveu imaginava e a lista. O que faltou nos três?

#### Parar (10 min): por que parecia pronto?

O que o gerador adivinhou certo, e por que vocês acham que acertou? O que vocês deixaram passar porque a tela era bonita?

#### Defender (30 min): a demonstração

Primeiro, alguém de outro grupo recebe o aplicativo e uma tarefa ("cadastre uma visita"). Quem construiu só observa: não explica, não aponta, não corrige. Depois, quatro cadeiras: quem usa na rua, quem presta contas, quem vende um produto concorrente e quem cuida dos dados. **A virada:** com a tela projetada, alguém acha uma coisa que a regra do próprio projeto proíbe. A demonstração continua?

#### Perguntas de discussão

- O que estava escrito no pedido era um problema, ou já era uma solução?
- Onde a pessoa que testou travou? Você teria previsto?
- O aplicativo poderia ser usado amanhã por uma organização de verdade? Com que dados? O que mudaria a sua resposta?
- Onde termina "eu consigo fazer" e começa "eu preciso de alguém"?

</details>

<div class="g-fontes" markdown="1">

#### Notas

Os casos são relatos do autor; nomes de pessoas, clientes e empresas foram omitidos. Os posts da série de construção documentam fases de aprendizagem, identificadas pelas datas nas referências. O pedido de diagnóstico sugerido no capítulo é um exemplo didático, não uma transcrição literal daqueles episódios.

Sobre avaliação: Tuncer *et al.* (2026) trabalham numa empresa de tecnologia e estudaram reconhecimento de fala em turco, não qualidade de voz gerada. No original: "an off-the-shelf synthetic test set is worth only a few dozen real recordings". Zheng *et al.* (2023) descrevem a preferência de modelos usados como juízes por respostas mais longas e pela posição em que a resposta aparece, e concordância acima de 80% com pessoas nos melhores. Van der Maden *et al.* (2026) entrevistaram 19 profissionais; doze começavam pelo que chamam de "vibe checks". Os três foram lidos na versão do arXiv. Matt Pocock vende cursos e ferramentas de programação com IA; o trecho está entre 1:22:59 e 1:23:46 da entrevista. Traduções e paráfrases são minhas.

#### Referências

- MARANHÃO FILHO, Éfrem. **A era dos webmasters do vibe coding**. [*S. l.*]: efrem.io, 27 nov. 2025. Publicado originalmente no LinkedIn. Disponível em: <https://efrem.io/blog/pt/the-webmaster-era-of-vibe-coding/>. Acesso em: 17 nov. 2026.
- MARANHÃO FILHO, Éfrem. **Capítulo 2: a fase da frustração**. [*S. l.*]: efrem.io, 26 mar. 2025. Publicado originalmente no LinkedIn. Disponível em: <https://efrem.io/blog/pt/chapter-2-the-frustration-phase/>. Acesso em: 17 nov. 2026.
- MARANHÃO FILHO, Éfrem. **Capítulo 3: a autonomia é o diferencial, não a velocidade**. [*S. l.*]: efrem.io, 1 abr. 2025. Publicado originalmente no LinkedIn. Disponível em: <https://efrem.io/blog/pt/chapter-3-autonomy-not-speed/>. Acesso em: 17 nov. 2026.
- MARANHÃO FILHO, Éfrem. **Capítulo 4: tomando uma surra do Lovable com Edge Functions**. [*S. l.*]: efrem.io, 14 abr. 2025. Publicado originalmente no LinkedIn. Disponível em: <https://efrem.io/blog/pt/chapter-4-getting-beaten-up-by-lovable-and-edge-functions/>. Acesso em: 17 nov. 2026.
- MARANHÃO FILHO, Éfrem. **Capítulo 5: uma pessoa de produto consegue buildar com o Lovable**. [*S. l.*]: efrem.io, 22 abr. 2025. Publicado originalmente no LinkedIn. Disponível em: <https://efrem.io/blog/pt/chapter-5-a-product-person-can-build-with-lovable/>. Acesso em: 17 nov. 2026.
- MARANHÃO FILHO, Éfrem. **O código não é a parte difícil**. [*S. l.*]: efrem.io, 26 mar. 2026. Publicado originalmente no LinkedIn. Disponível em: <https://efrem.io/blog/pt/code-is-not-the-hard-part/>. Acesso em: 17 nov. 2026.
- MARANHÃO FILHO, Éfrem. **Pessoas não técnicas estão melhor no Lovable do que em ferramenta de dev**. [*S. l.*]: efrem.io, 25 abr. 2025. Publicado originalmente no LinkedIn. Disponível em: <https://efrem.io/blog/pt/non-technical-people-are-better-off-in-lovable/>. Acesso em: 17 nov. 2026.
- MARANHÃO FILHO, Éfrem. **Produto e UX nunca foram tão importantes**. [*S. l.*]: efrem.io, 27 out. 2026. Publicado originalmente no LinkedIn. Disponível em: <https://efrem.io/blog/pt/product-and-ux-have-never-mattered-more/>. Acesso em: 17 nov. 2026.
- POCOCK, Matt. **How to actually code with AI**. Entrevista ao canal NetworkChuck. [*S. l.*], 20 nov. 2026. 1 vídeo (122 min). Disponível em: <https://www.youtube.com/watch?v=mU8WKII1gpk>. Acesso em: 9 dez. 2026.
- TUNCER, Nur Yağmur *et al.* **Synthetic twins**: closing the gap between TTS test sets and real recordings in Turkish ASR evaluation. [*S. l.*]: arXiv, 2026. Disponível em: <https://arxiv.org/abs/2611.30694>. Acesso em: 24 dez. 2026.
- VAN DER MADEN, Willem *et al.* Results-actionability gap: understanding how practitioners evaluate LLM products in the wild. *In*: CHI CONFERENCE ON HUMAN FACTORS IN COMPUTING SYSTEMS, 2026. **Anais** [...]. New York: ACM, 2026. DOI: <https://doi.org/10.1145/3772318.3791069>. Acesso em: 24 dez. 2026.
- ZHENG, Lianmin *et al.* **Judging LLM-as-a-judge with MT-Bench and Chatbot Arena**. [*S. l.*]: arXiv, 2023. Disponível em: <https://arxiv.org/abs/2306.05685>. Acesso em: 24 dez. 2026.

</div>
