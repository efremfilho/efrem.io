---
title: "Por que cada agente entendeu uma coisa?"
subtitle: "Contexto e instruções compartilhadas."
description: "O que veio do treino encontra o que você põe na janela. Cuidar desse contexto é parte central de saber pedir — e de entender o que voltou."
lang: pt-BR
ref: context
order: 2
part: 1
permalink: /ia/contexto/
interactive: "monte uma janela de contexto + três prompts"
piece: "o arquivo de instruções do projeto"
last_modified: 2026-12-25
---

<div class="g-lia" markdown="1">
**A jornada da Lia** · cena 2

Na quarta, três pessoas pedem a três agentes a mesma coisa: preparar a visita das nove. Bia escreve "me ajude a reduzir a evasão escolar" e recebe dez tópicos corretos e inúteis, os mesmos de qualquer cartilha. Lia anexa o manual de trezentas páginas da rede, três atas e a planilha inteira; volta, com toda a segurança, um procedimento que a rede abandonou anos antes. O agente de Caio devolve o melhor dos três: um roteiro de uma página, com perguntas simples, na ordem certa. Ele imprime e entrega à dupla.

Às onze, o telefone toca. A dupla tinha lido o título em voz alta, na porta da família: "Roteiro para aluno de risco".

"Mas a gente tirou essa palavra na segunda", diz Bia. Tirou da planilha. "O meu agente disse que assim ficava mais claro", defende Caio. "O seu agente não estava na sala."

Lia pega uma folha e escreve no alto: "o que todo mundo aqui sabe e nenhum agente sabe". A primeira linha sai fácil: ninguém é "de risco". Vira a regra nº 1. Na terceira linha ela para. O que mais era óbvio para o time e não estava escrito em lugar nenhum?
</div>

Se eu tivesse que escolher uma única ideia para alguém levar deste guia, seria esta: **não conte com o modelo adivinhando as decisões do seu projeto. Dê a ele o contexto de que precisa, agora.**

Ele traz padrões e conhecimentos do treino, uma caixa que os capítulos [4](/ia/como-a-maquina-aprende/) e [5](/ia/por-dentro-do-modelo/) abrem. Outra coisa é saber o que o time decidiu ontem. A memória do produto, os arquivos e as buscas podem trazer isso para a conversa. Usar essa informação não exige mudar os pesos do modelo. Quando digo "ele só sabe o que está na janela", é desse contexto específico que estou falando — não de apagar o que veio do treino.

## O que o modelo enxerga quando você pergunta?

A melhor imagem que conheço para isso é do Andrej Karpathy, que descreve os modelos de linguagem como um novo tipo de computador: **o modelo faz o papel da CPU, e a janela de contexto é a memória** — a RAM. ([Vale ver a palestra inteira](https://www.youtube.com/watch?v=LCEmiRjPEtQ).)

Pense na janela como o espaço de trabalho da tarefa: instruções, documentos, histórico, ferramentas disponíveis e o que elas devolveram. A analogia da RAM ajuda a lembrar que o material precisa estar acessível. Tem um limite: o modelo também traz o que aprendeu no treino. O contexto orienta como essa capacidade será usada aqui.

**Engenharia de contexto** é o nome que pegou para o trabalho de decidir o que entra nessa RAM. É a evolução natural da engenharia de prompt: antes a gente caprichava em uma instrução; agora a gente administra tudo o que o modelo vê ao longo de uma tarefa longa. Quando o termo apareceu eu [fiquei em dúvida se precisávamos de mais um conceito](/blog/pt/context-engineering-do-we-need-another-concept/) — mas a ideia por trás eu defendo desde sempre: a habilidade humana mais importante agora é saber comunicar e entregar a informação e as ferramentas certas.

<figure class="g-board">
	<div class="g-board-title">Quadro de conceito · A janela como memória RAM <span>O que entra na bancada e por que a conversa pesa</span></div>
	<div class="g-board-cols">
		<div class="g-board-box accent">
			<span class="g-board-kicker">1. O computador de linguagem (CPU × RAM)</span>
			<code class="g-board-math">CPU = Modelo (pesos do treino, fixos na conversa)
RAM = Janela de contexto (mesa de trabalho)</code>
			<ul class="g-board-list">
				<li><strong>Instruções:</strong> objetivo, regras e formato esperado.</li>
				<li><strong>Documentos:</strong> trechos vigentes trazidos para a tarefa.</li>
				<li><strong>Ferramentas:</strong> descrição de cada conector + o que devolveu.</li>
				<li><strong>Histórico:</strong> tudo o que já foi dito naquela sessão.</li>
			</ul>
		</div>
		<div class="g-board-box warn">
			<span class="g-board-kicker">2. A bola de neve dos turnos (reenvio inteiro)</span>
			<code class="g-board-math">Turno 1: [Instrução + Msg 1] ──► Resp 1
Turno 2: [Instrução + Msg 1 + Resp 1 + Msg 2] ──► Resp 2
Turno N: [Tudo desde a linha 1 + erros + Msg N]</code>
			<p>O modelo não "lembra" da conversa aberta: a cada envio, a pilha inteira viaja de novo. Quando muda o assunto, os erros e rascunhos antigos continuam disputando atenção e encarecendo cada resposta.</p>
		</div>
	</div>
	<figcaption><strong>Fontes do quadro:</strong> analogia entre LLM, CPU e RAM de Andrej Karpathy (<em>Software Is Changing (Again)</em>, 2025), orçamento de atenção e altitude de instruções da Anthropic (<em>Effective Context Engineering for AI Agents</em>, 2025) e experimentos de degradação em janelas longas da Chroma (<em>Context Rot</em>, 2025).</figcaption>
</figure>

## Mais contexto é melhor contexto?

A intuição diz: "na dúvida, joga tudo lá dentro". É o erro mais comum que eu vejo.

Um dossiê pode conter o contrato certo e três versões antigas. Caber tudo na mesa não resolve qual vale. Nos modelos, **caber na janela também não garante usar bem cada informação**. "Orçamento de atenção" é uma [imagem útil para esse cuidado](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents), não um tanque que perde uma quantidade fixa por palavra.

A queda de desempenho com contextos maiores foi [medida em tarefas e modelos específicos](https://research.trychroma.com/context-rot), com variações entre eles. As duas fontes são de empresas que atuam nesse mercado, partes interessadas. Isso não vira uma lei de que todo pedido grande funciona pior. O trabalho é organizar a informação: o que vale, o que ficou velho, o que é instrução e o que é apenas documento.

Eu já fiz o contrário: [levei um documento longo de projeto e tive mais resultado quando organizei o pedido em uma lista de ações](/blog/pt/chapter-8-building-with-an-ai-team/). Conectar, buscar uma informação, usar aquela variável, entregar a saída. O problema não era o número de páginas por si só. A lista deixou mais claro o que precisava acontecer e como uma parte dependia da outra.

É o que eu quero dizer quando [defendo saber escrever](/blog/pt/knowing-how-to-write-is-an-underrated-skill/): conseguir expressar o pedido e organizar as ideias. Não é escrever bonito. Pode ser um pedido grande; precisa ter uma organização que ajude a trabalhar.

Um exemplo de casa. A memória do assistente ficou ligada numa conta que mais gente da família usa. Ele passou a achar que eu estudava uma área que não é a minha, guardou um planejamento que não era meu — e começou a me responder pior, por causa de um contexto que eu nunca pedi. Os agentes estão aprendendo a lidar com excesso. Mesmo assim, material demais custa mais do que precisa e ainda pode atrapalhar.

Por isso eu separo duas coisas. **A situação eu conto inteira**, toda vez: prefiro isso a deixar o modelo tentar adivinhar. **O documento eu escolho:** entra o que vale hoje e serve a esta tarefa; as três versões antigas do contrato ficam de fora.

<div class="g-lia g-lia-missao" markdown="1">
**Provocação:** monte uma janela de contexto para a pergunta da Lia. O que você tiraria primeiro — e como sabe que não vai fazer falta?
</div>

<div data-widget="contexto"></div>

## Qual é a altitude certa de uma instrução?

Um [texto sobre engenharia de contexto para agentes](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) tem uma ideia que mudou meu jeito de escrever instruções: existe uma **altitude certa**, uma zona "Cachinhos Dourados" entre dois erros.

<div data-widget="tabs" data-title="Três jeitos de pedir a mesma coisa" data-sub="A tarefa: um assistente que responde dúvidas da equipe sobre reembolso de despesas." markdown="1">

#### Rígido demais

```
SE a pergunta contiver "táxi" E valor < 80 ENTÃO responda "Aprovado".
SE a pergunta contiver "táxi" E valor >= 80 ENTÃO responda "Precisa de aprovação".
SE a pergunta contiver "carro com motorista" ENTÃO trate como "táxi".
SE a pergunta contiver "almoço" E for dia útil ENTÃO ...
(mais 36 regras)
```

Parece seguro e é frágil. Basta alguém escrever "corrida de aplicativo" ou "fui de carona paga" e nenhuma regra dispara. Você está tentando programar em português — para isso existe código de verdade.

#### Vago demais

```
Você é um assistente prestativo. Ajude as pessoas da equipe com reembolsos.
Seja educado e preciso.
```

Assume um monte de contexto que o modelo não tem: qual é a política? Quais são os limites? O que fazer na dúvida? Ele vai preencher os buracos com o que é *plausível* — ou seja, vai inventar.

#### Na medida

```
<contexto>
Você atende pessoas da empresa com dúvidas sobre reembolso de
despesas. A política vigente está em <politica>. Quem pergunta em geral
está com pressa e quer saber: posso ou não posso, e qual o próximo passo.
</contexto>

<instrucoes>
1. Responda com base apenas na política. Cite o item que usou.
2. Se a política não cobrir o caso, diga isso claramente e indique
   quem aprova exceções. Não estime valores nem prazos.
3. Comece pela resposta; explique depois, em até três frases.
</instrucoes>

<politica>
(somente os trechos relevantes da política)
</politica>
```

Explica o cenário e o objetivo, dá critérios em vez de casos, diz o que fazer quando não souber e separa as partes com marcações claras. Curto — e cada linha trabalha.

</div>

## Pedir é engenharia ou é arte?

Chamam de engenharia de prompt, engenharia de contexto. Eu implico com o nome. **Para mim, pedir está mais perto de arte:** escolher o jeito de explicar, experimentar, ler o que voltou e mudar o pedido. Não tenho uma fórmula que dispense esse julgamento.

(Um alerta: arte e design não são a minha área, e eu não sei definir bem nem uma coisa nem outra. Falo só do jeito como eu construo. Nem tudo o que eu faço precisa ter função. Precisa existir no mundo.)

Isso não torna engenharia menos criativa. Nem põe arte do lado do bonito e engenharia do lado do útil. Na construção, essas coisas se misturam: imaginar uma solução, organizar como ela funciona e descobrir o que precisa mudar pedem criação e critério.

E quando falo de inovação aqui, incluo levar ao mercado, fazer chegar a quem vai usar. Inventar é parte da conversa; fazer aquilo existir na vida de alguém também. O pedido tem forma e tem intenção. É por isso que o jeito de explicar importa tanto — e por que eu insisto em ler o que voltou.

Se eu tivesse de pôr em ordem o que entra num pedido:

1. **O que eu quero.** O objetivo, com todas as letras. É o que mais pesa, disparado, e já é parte do contexto: é por onde eu chego, e dali desce o resto.
2. **Contexto.** A história por trás, os documentos, o que a pessoa do outro lado já saberia.
3. **Exemplos.** Poucos e bons, do tipo de resposta que eu espero.
4. **Como pensar no problema.** Os passos, quando a ordem importa.
5. **Formato de saída.** Quando o que volta vai para outro programa, e não para os meus olhos.

Essa ordem muda conforme os modelos mudam. Dar um papel ao modelo ("você é especialista em...") já pesou muito e hoje pesa pouco. E instrução escrita para modelo antigo, cheia de cuidado e passo a passo, passou a atrapalhar: é amarrar um modelo melhor ao que o anterior precisava. Tenho usado cada vez menos instrução pronta. O mesmo vale para os pacotes de instruções que se instalam no agente: não instalo o que outra pessoa decidiu que é bom para mim. Quando chega um modelo novo, um pacote escrito para o anterior pode deixá-lo mais burro do que ele é; tem gente que desliga todos, tem gente que pede ao modelo novo para reescrevê-los. Eu prefiro pedir ao agente que construa a ferramenta de que preciso. Não é certo ou errado; é jeito. Há quem monte um assistente pessoal com centenas deles.

Um caso de contexto faltando. Num semestre avisei à turma que as atividades seriam corrigidas com IA. A turma descobriu rápido que dava para entregar a atividade da semana anterior e tirar dez: a IA só conferia se estava certa. Ninguém tinha contado a ela em que semana estávamos.

E pedir é metade. A outra metade é ler o que voltou para decidir o próximo pedido. Docente também escorrega aí. Numa formação para colegas, pedi um exercício. A turma colou a instrução que a ferramenta gerou, sem ler, e se espantou com o formato da resposta. Alguém resumiu melhor do que eu: fizemos exatamente o que criticamos em estudantes.

## E se o pedido fosse uma função?

Na planilha, `=SOMA(2;3)` tem um nome e, entre parênteses, aquilo de que precisa para trabalhar. Um pedido a um modelo dá para ler do mesmo jeito: `preparar_visita(situação; regras; exemplo)`. O nome é o que eu quero. O contexto é o que vai entre os parênteses.

Volte à cena. Três pessoas pediram a mesma coisa. Bia deixou os parênteses quase vazios. Lia pôs lá dentro trezentas páginas, três atas e a planilha inteira. Caio acertou quase tudo e deixou de fora uma linha, a que o time tinha combinado na segunda e ninguém tinha escrito. A diferença entre os três resultados estava no que cada pessoa passou para o agente.

Pôr a regra nº 1 numa página, e fazer os três pedidos apontarem para ela, também tem nome: é uma **variável**. Guarda-se um valor num lugar, dá-se um nome a ele, e todo mundo usa o nome. Mudou a regra? Muda-se a página, e não três conversas.

A comparação tem um limite, e ele importa. Esqueça um valor obrigatório, e a planilha devolve um erro. O modelo raramente reclama: preenche o que faltou com o que parece provável ([capítulo 5](/ia/por-dentro-do-modelo/)).

## Eu levo a solução ou a situação?

Sherif Mansour, que lidera IA e a área de produto numa empresa que vende ferramentas para times organizarem o trabalho (parte interessada, portanto), diz que a parte mais importante do trabalho de quem faz produto é [preencher contexto](https://www.youtube.com/watch?v=hRtmV1mCBSE). Não é tomar todas as decisões; é construir um "cérebro compartilhado" com o time, em três contextos: o dos clientes, o do produto e do mercado, e o do negócio. Quem faz produto vive fechando lacunas de contexto, com o time e também com quem lidera a empresa. Ele fala sobretudo de gente; os agentes aparecem de passagem. Fiquei pensando em como eu faço isso de verdade, e vejo acontecer muito mais com a IA.

Eu passo muito mais contexto do que solução. Chego dizendo o que eu quero, e dali desce todo o contexto necessário: a situação inteira, o problema como um todo. Dou as ferramentas também, mas o que mais pesa é o contexto.

Aí a gente conversa sobre qual é o problema e quais são as soluções possíveis. Os assistentes me ajudam a pensar se aquela é mesmo a pergunta que eu quero fazer, porque às vezes o que eu quero não é o que eu estou sabendo escrever. A IA, principalmente os agentes que programam, me ajuda bastante a definir o problema e a pensar a solução. É a história do painel do [capítulo 12](/ia/do-pedido-ao-aplicativo/) virada para mim: o que eu peço é uma solução; o que eu tenho é um problema.

O próprio Mansour faz um contraponto: às vezes, começar pela solução é o melhor caminho. Concordo, e é por isso que eu chamo tudo isso de contexto. Muitas vezes o que eu tenho na cabeça é uma solução, não um problema separado dela. É aí que os assistentes ajudam: a pensar problema e solução juntos. Por isso eu chamo esse contexto de **situação problemática**: problema e solução, tudo misturado.

O termo vem de Peter Checkland, que estudei no doutorado. A metodologia que ele criou não parte de um problema dado, à espera de solução; parte de uma [situação problemática](https://www.theorsociety.com/ORS/ORS/Publications/Magazines/IOR/July-2025/SSM_Checkland.aspx), e o objetivo é melhorá-la e aprender com ela, não "resolvê-la". Depois de agir, a situação já é outra, e o ciclo de aprendizagem recomeça. É assim que eu resumo o que aprendi com ele: problemas humanos não acabam, evoluem. Quem vem do mundo das startups vai reconhecer a ideia no que Eric Ries, partindo do trabalho de Steve Blank, chama de [aprendizado validado](https://www.startuplessonslearned.com/2009/04/validated-learning-about-customers.html) sobre clientes: é assim que uma startup mede o próprio progresso. Nos dois casos, problema e solução não chegam separados; vão se acertando enquanto a gente aprende.

Faço isso o tempo todo. [Gravo a reunião, pego a transcrição](/blog/pt/recording-calls-to-think-with-claude/) e levo para a conversa, para discutir o que preciso fazer. Este guia é outro exemplo: uso o agente quase como um biógrafo. Eu vou falando, e ele me ajuda a escrever, a definir o que precisa ser escrito e a pensar soluções para o que ainda não está resolvido.

O cuidado é não transformar a conversa em procura por confirmação. Reformular a pergunta até ouvir o que eu queria não é achar a pergunta certa ([capítulo 17](/ia/generalista-responsavel/)).

## Dá para ensaiar uma conversa com quem não está na sala?

Ouvir quem usa é a parte mais importante de construir qualquer coisa, e a mais difícil de conseguir: as pessoas não têm agenda e, quando têm, muitas vezes respondem o que acham que você quer ouvir. Uma designer com quem trabalhei teve a ideia antes de mim: pegou as transcrições de entrevistas de verdade e pediu a um assistente que continuasse a conversa no papel daquela pessoa. Hoje eu uso o mesmo recurso para ensaiar antes de uma conversa difícil.

Funciona melhor do que eu esperava. Às vezes rende mais do que a entrevista, porque a persona não tem vergonha de responder. Mas tem limites que eu não esqueço: ela é muito mais simpática do que qualquer cliente; é uma continuação plausível, não uma pessoa ([capítulo 5](/ia/por-dentro-do-modelo/)); e não substitui conversar com gente de verdade — complementa. Uma pergunta que eu me faço cada vez mais: quem deu a entrevista sabe que a fala dela continua sendo usada?

Quem pesquisa experiência de uso refez estudos reais com participantes sintéticos e achou as respostas rasas e favoráveis demais ([Rosala; Moran, 2024](https://www.nngroup.com/articles/synthetic-users/)): serve para levantar hipóteses, não para decidir. Já quem fundou uma empresa que vende justamente esse tipo de pesquisa — parte interessada, claro — responde que pesquisa existe para reduzir risco e decidir melhor, não para cumprir um método, e que muita gente critica sem ter testado. Mesmo ele não recomenda apostar a empresa numa resposta sintética: fala em achar o ponto em que isso acelera e o que continua sendo só de gente ([Alves, 2026](https://www.youtube.com/watch?v=W87q8M9Gl-0)). Os dois chegam perto do que eu vivi: complementa, não substitui.

## E no dia a dia?

- **Explico o porquê, não só o quê.** "Responda curto porque a pessoa lê no celular entre duas reuniões" funciona melhor que "responda curto".
- **Separo as partes.** Títulos em Markdown ou marcações como `<contexto>` ajudam o modelo a não misturar instrução com documento.
- **Do documento, trago só o trecho.** Em vez do manual de 300 páginas, as três páginas que importam. Se eu não sei quais são, esse é o primeiro pedido: "ache os trechos sobre X".
- **Começo conversa nova quando muda o assunto.** O modelo não guarda uma conversa aberta na cabeça: a cada nova mensagem que você envia, o histórico inteiro daquela sessão é reenviado desde a primeira linha. Na 99ª mensagem, a conversa ficou cara, lenta e viciada nos próprios erros anteriores. Se preciso levar algo adiante, peço um resumo e colo no começo de uma conversa limpa.
- **Ligo poucas ferramentas.** Cada conector ocupa espaço na janela só por existir. E eu fico de olho no medidor que a ferramenta mostra: quando uma sessão passa de dois terços da janela ocupada, já estou pensando em fechar e começar outra.
- **Guardo o contexto fora da conversa.** Tudo o que eu não quero explicar de novo vira arquivo no repositório do projeto — assunto do [capítulo 9](/ia/repositorio-e-memoria/).

<figure class="g-peca">
<div class="g-peca-title">Desenho da volta <span>A página que vai no início de todo pedido</span></div>
<div class="gp-sheet">
<p class="gp-sheet-t">O que todo mundo aqui sabe e nenhum agente sabe</p>
<ol><li><strong>Regra nº 1:</strong> ninguém é "de risco". Descreva a situação, nunca a pessoa.</li><li><strong>Para que serve:</strong> a dupla precisa saber quem procurar amanhã e o que perguntar.</li><li><strong>O que temos:</strong> doze escolas, duas duplas, vinte e quatro visitas por semana.</li><li><strong>Quem decide:</strong> procurar uma família é sempre decisão de alguém do time.</li><li><strong>Se faltar informação:</strong> pergunte. Não complete.</li><li class="cut"><s>De onde veio cada regra</s></li><li class="cut"><s>Qual protocolo vale em cada caso</s></li></ol>
<p class="gp-hand">cortei as duas últimas para caber numa folha — Lia</p>
</div>
<figcaption>Uma página, a mesma para os três agentes. Guarde as duas linhas cortadas: elas vão fazer falta.</figcaption>
</figure>

<div class="g-lia g-lia-diario" markdown="1">
**Diário de bordo da Lia**

- **Onde estávamos:** o time saiu da primeira semana com uma planilha de "próximo contato" e doze semanas para mostrar uma versão própria. Iara manteve a proposta da fornecedora na mesa, e cada pessoa trabalhava com o próprio agente e os próprios arquivos.
- **Em disputa:** o que precisa estar escrito para três agentes trabalharem com o mesmo acordo? Instrução longa protege ou atrapalha?
- **Caminhos na mesa:**
  - *Caio:* o mínimo, com objetivo e limites. Dá espaço para o agente resolver, mas deixa mais coisa para ele supor.
  - *Bia:* as regras com exemplo e com a origem de cada uma. Protege as exceções, mas alguém precisa manter tudo em dia.
  - *Lia:* uma página, com o que uma pessoa nova precisaria saber para trabalhar amanhã. Todo mundo lê, mas quem resume decide sozinho o que some.
- **O que o time fez, por enquanto:** a página da Lia. Caio refez o pedido com ela no início, e o roteiro voltou sem a palavra. Para caber numa folha, Lia cortou duas linhas: de onde veio cada regra e qual protocolo vale em cada caso. Bia pediu que voltassem; a versão curta entrou em uso antes de alguém responder.
- **Saldo da volta:** ficou pronta a página de instruções, a mesma para três agentes. Custou 2 visitas: a que terminou na porta e a que a dupla teve de refazer para pedir desculpas.
</div>

<div class="g-box g-key g-concepts" markdown="1">

## O que vale guardar desta volta?

- **Contexto:** o material disponível para aquela resposta; é diferente do que o modelo aprendeu no treino.
- **Memória do projeto:** decisões guardadas só ajudam se forem encontradas e trazidas para o trabalho atual.
- **Instrução:** objetivo, exemplos e limites orientam a tarefa. Caber na janela não garante que tudo será bem usado.
- **Objetivo:** também é contexto. A conversa pode ajudar a ver se a pergunta escrita é a que se quer fazer.
- **Situação problemática:** o contexto em que problema e solução chegam misturados; agir muda a situação, e o aprendizado recomeça.

Como dois agentes com o mesmo modelo podem produzir respostas diferentes para o mesmo projeto?

</div>

<div class="g-project" markdown="1">

## E no seu projeto?

**A virada desta semana:** outra pessoa vai trabalhar no seu problema amanhã, com o agente dela, e você não vai estar por perto.

Escreva uma página com o que você sabe e o agente não sabe: quem sente o problema, quem discorda, o que já foi decidido e por quê, o que não pode acontecer. Entregue a página a essa pessoa e peça que o agente dela faça a próxima parte, sem falar com você.

Compare com o que você teria feito. Onde saiu diferente porque faltou informação? E onde saiu diferente porque vocês querem coisas diferentes? A página só conserta o primeiro caso.

</div>

<details class="g-aula" markdown="1">
<summary>Para levar para a aula</summary>

#### Com IA (35 min): que linha faz diferença?

Escrevam a página do projeto. Peçam a mesma tarefa três vezes: só com o pedido, com a página e com todo o material que tiverem. Depois tirem uma linha da página de cada vez, repitam e anotem o que mudou no resultado. No fim, vocês têm uma tabela: cada linha e o que ela segura.

#### Parar (10 min): o que vocês jurariam que era essencial?

Que linha não fez diferença nenhuma? Qual fez, e ninguém teria adivinhado? Alguma mudança pode ter sido só sorteio, já que o mesmo pedido nem sempre volta igual?

#### Defender (25 min): metade da página

A página precisa cair pela metade. Cada linha que sai tem uma pessoa que acusa e outra que defende, com a tabela na mão. **A virada:** outro grupo recebe a versão curta e diz, sem perguntar nada, o que faria primeiro. Era isso?

Para fechar, anotem no projeto um palpite: que linha cortada vai fazer falta daqui a um mês? A turma abre no capítulo 11.

#### Perguntas de discussão

- No experimento, por que o manual inteiro piora a resposta, se a informação certa está lá dentro?
- Qual é a diferença entre dar uma regra e dar um critério?
- Num pedido recente, o que você escreveu era a pergunta que queria fazer? Como você descobriu?
- Se duas pessoas do time discordam sobre o objetivo, o que a página deveria dizer?

</details>

<div class="g-fontes" markdown="1">

#### Notas

A frase sobre CPU e memória é uma paráfrase do trecho em que Karpathy compara LLMs a um sistema operacional. De Anthropic (2025) vêm "orçamento de atenção", a "altitude certa" e o princípio do menor conjunto de tokens de alto sinal. A medição do *context rot* é de Chroma (2025). A distinção entre representações contextualizadas e padrões aprendidos nos parâmetros também se apoia em Sanderson (2024), na lição sobre MLPs. "Orçamento de atenção" é tratado aqui como orientação prática; o estudo de Chroma não estabelece uma perda fixa por token para qualquer modelo ou tarefa.

O caso de ensaio com personas é um relato do autor; a ideia inicial foi de uma designer com quem trabalhou. Rosala e Moran (2024) discutem limites da pesquisa sintética. Na entrevista, Alves (2026) discute redução de risco (minuto 4), limites para decisões críticas (17) e complementaridade com pessoas reais (52). Ele é cofundador de uma empresa que vende essa pesquisa.

Mansour é chefe de IA e da área de produto (*Product Craft*) na Atlassian, que vende ferramentas como Jira, Confluence e Rovo; é parte interessada, e o episódio tem patrocinadores. Na entrevista: preencher contexto como a parte mais importante do trabalho, o cérebro compartilhado e os três contextos (minutos 2 a 4); preencher contexto com pessoas "e, imagino, hoje em dia com agentes também" (2:29); quem faz produto não é dono das decisões, e sim da velocidade com que o time decide (29:29); usar IA para ajudar o time a fechar uma lacuna de contexto (29:44 a 30:45); fechar a lacuna de contexto com quem lidera a empresa (1:05:47 a 1:06:11); contexto aberto por padrão, para pessoas e para a IA (1:18:06 a 1:18:32). Ele também defende que, em alguns casos, começar pela solução é o melhor caminho (46:05 a 51:58). Traduções e paráfrases são minhas. Mansour fala sobretudo do time; a passagem para a IA é do autor.

"Situação problemática" é o termo de Peter Checkland, criador da Soft Systems Methodology, que o autor estudou no doutorado. A descrição do método como ciclo de aprendizagem sem fim, que busca melhorar a situação e não "resolvê-la", está em Paucar-Caceres (2025); as obras de Checkland não foram consultadas para esta passagem. "Problemas humanos não acabam, evoluem" é o resumo do autor, não uma citação literal. Ries (2009) chama de aprendizado validado sobre clientes a medida de progresso de uma startup e diz que Steve Blank chama isso de validação de clientes.

#### Referências

- ALVES, Hugo. **Let's get real about synthetic users**. Entrevista a Jason Knight. [*S. l.*]: One Knight in Product, 21 fev. 2026. 1 vídeo (64 min). Disponível em: <https://www.youtube.com/watch?v=W87q8M9Gl-0>. Acesso em: 15 nov. 2026.
- ANTHROPIC. **Effective context engineering for AI agents**. [*S. l.*], 29 set. 2025. Disponível em: <https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents>. Acesso em: 13 nov. 2026.
- CHROMA. **Context rot**: how increasing input tokens impacts LLM performance. [*S. l.*], 14 jul. 2025. Relatório técnico. Disponível em: <https://research.trychroma.com/context-rot>. Acesso em: 13 nov. 2026.
- KARPATHY, Andrej. **Software is changing (again)**. [*S. l.*]: Y Combinator, 18 jun. 2025. 1 vídeo. Disponível em: <https://www.youtube.com/watch?v=LCEmiRjPEtQ>. Acesso em: 13 nov. 2026.
- MANSOUR, Sherif. **First principles**: what it takes to be a great product manager in the AI era. Entrevista a Lenny Rachitsky. [*S. l.*]: Lenny's Podcast, 22 nov. 2026. 1 vídeo (82 min). Disponível em: <https://www.youtube.com/watch?v=hRtmV1mCBSE>. Acesso em: 11 dez. 2026.
- MARANHÃO FILHO, Éfrem. **Capítulo 8: construindo com meu time de IA**. [*S. l.*]: efrem.io, 5 maio 2025. Publicado originalmente no LinkedIn. Disponível em: <https://efrem.io/blog/pt/chapter-8-building-with-an-ai-team/>. Acesso em: 17 nov. 2026.
- MARANHÃO FILHO, Éfrem. **Engenharia de contexto: precisamos de mais um conceito?**. [*S. l.*]: efrem.io, 3 jul. 2025. Publicado originalmente no LinkedIn. Disponível em: <https://efrem.io/blog/pt/context-engineering-do-we-need-another-concept/>. Acesso em: 17 nov. 2026.
- MARANHÃO FILHO, Éfrem. **Gravar a call para pensar junto com o Claude**. [*S. l.*]: efrem.io, 18 ago. 2026. Publicado originalmente no LinkedIn. Disponível em: <https://efrem.io/blog/pt/recording-calls-to-think-with-claude/>. Acesso em: 17 nov. 2026.
- MARANHÃO FILHO, Éfrem. **Saber escrever é uma habilidade subestimada**. [*S. l.*]: efrem.io, 12 fev. 2026. Publicado originalmente no LinkedIn. Disponível em: <https://efrem.io/blog/pt/knowing-how-to-write-is-an-underrated-skill/>. Acesso em: 17 nov. 2026.
- PAUCAR-CACERES, Alberto. Half century of Peter Checkland's soft systems methodology. **Inside OR**, [*S. l.*]: The OR Society, jul. 2025. Disponível em: <https://www.theorsociety.com/ORS/ORS/Publications/Magazines/IOR/July-2025/SSM_Checkland.aspx>. Acesso em: 11 dez. 2026.
- RIES, Eric. **Validated learning about customers**. [*S. l.*]: Startup Lessons Learned, 14 abr. 2009. Disponível em: <https://www.startuplessonslearned.com/2009/04/validated-learning-about-customers.html>. Acesso em: 11 dez. 2026.
- ROSALA, Maria; MORAN, Kate. **Synthetic users**: if, when, and how to use AI-generated "research". [*S. l.*]: Nielsen Norman Group, 21 jun. 2024. Disponível em: <https://www.nngroup.com/articles/synthetic-users/>. Acesso em: 15 nov. 2026.
- SANDERSON, Grant. **How might LLMs store facts**. Adaptação textual de Justin Sun. [*S. l.*]: 3Blue1Brown, 31 ago. 2024. Lição ilustrada. Disponível em: <https://www.3blue1brown.com/lessons/mlp/>. Acesso em: 15 nov. 2026.

</div>
