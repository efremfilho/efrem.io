---
title: "Estamos construindo a mesma coisa?"
subtitle: "Pensamento computacional, fluxos e camadas."
description: "Você não precisa escrever código. Precisa quebrar um problema, desenhar o fluxo e reconhecer as peças de que todo software é feito. É isso que dá autonomia a quem quer construir."
lang: pt-BR
ref: computational-thinking
order: 7
part: 2
permalink: /ia/pensamento-computacional/
interactive: "monte o algoritmo + camadas + loop"
piece: "o fluxo da busca ativa e um mini-PRD"
last_modified: 2026-12-17
---

<div class="g-lia" markdown="1">
**A jornada da Lia** · cena 7

A lista ajudava Bia a organizar contatos. Quando ela saiu para uma visita, porém, Caio não soube se uma linha marcada significava "contato tentado" ou "família atendida". Iara precisava de um retorno; o time teve de refazer parte da leitura. Fazer a lista depender menos de Bia parecia uma melhoria óbvia — até começarem a desenhar. Cada pessoa pediu ao seu agente o fluxo da busca ativa: no da Bia, tudo começava quando a escola ligava; no do Caio, quando a planilha chegava; no da Lia, quando alguém percebia. Não eram só desenhos diferentes: eram jeitos diferentes de entrar na fila.

Maia, coordenadora de comunicação da organização parceira, entrou na reunião preocupada com a renovação do financiamento do projeto no fim do mês. Pediu um fluxo "mais estratégico", que mostrasse o alcance na rede inteira para o conselho financiador. Quando Bia perguntou o que mudaria na rotina das escolas, Maia ficou de mandar um exemplo de relatório e precisou sair para outra agenda antes da divisão do trabalho.

Caio propôs simular quantas visitas caberiam na semana com três ou cinco faltas. Bia queria reservar espaço para os pedidos urgentes das escolas. Lia precisava fechar o escopo para cumprir o prazo prometido: "Fica cinco; as exceções passam por mim." Bia olhou para o quadro: "E quando você estiver em reunião?" No desenho, a caixa "revisar" não tinha duração. Na vida, tinha?
</div>

Eu sempre fui *builder*. Mesmo formado em Ciência da Computação, passei boa parte da carreira construindo com ferramentas de pouco ou nenhum código e escrevendo, no máximo, um bocadinho de script — os repositórios antigos do meu GitHub trazem na descrição, com toda a honestidade, "meus scripts preguiçosos". O motivo é simples: eu odiava programar. Não a lógica: a precisão. Eu esquecia um parêntese e me lascava por causa da porcaria de um parêntese.

Hoje eu não programo — e faço desenvolvimento o dia inteiro. A diferença é sutil e muda tudo: eu não escrevo linha a linha. Digo o que quero resolver, aponto o problema que estou vendo, e o time faz. O time, no caso, são agentes que programam. Parece muito mais com o meu trabalho de produto do que com o de quem programa. A parte chata passou para quem não se importa de ser preciso. A parte que sempre me interessou ficou comigo, e é dela que este capítulo trata.

Dá para ver essa virada nos meus próprios textos. Durante anos, minha maior decisão ao escolher uma ferramenta de pouco código foi [do que eu abriria mão para ganhar pronto](/blog/pt/what-i-give-up-with-low-code/). Com agentes que programam, essa conta mudou, e essas ferramentas perderam boa parte do valor para mim: hoje as vejo fazer sentido onde a organização restringe o que se pode instalar e quem pode programar. Eu passei a [mexer em código sem abrir o código](/blog/pt/the-problem-is-being-a-mere-proxy-for-ai/): questiono, documento as decisões e peço explicações. O que não perdeu valor nenhum foi o que as caixinhas me ensinaram, que é desenhar o fluxo.

## O que mudou, e o que não mudou?

**Mudou** quem precisa ser preciso. O computador é burro: faz literalmente o que foi mandado. Escreva "Ola", sem o acento, onde o programa esperava "Olá", e ele devolve "valor não esperado". Um modelo de linguagem perdoa o acento, a letra trocada, a frase pela metade — e traduz o que eu quis dizer para a precisão que a máquina exige. Ser preciso é que era chato. Era o que deixava quase todo mundo do lado de fora.

**Não mudou** que alguém precisa transformar um problema bagunçado em algo que uma máquina consiga executar. Isso tem nome: **pensamento computacional**. Jeannette Wing, que popularizou o termo, já defendia que é uma habilidade para todo mundo, não só para quem é da computação.

No Brasil, a ideia chegou até às diretrizes de um curso que não é de computação. As Diretrizes Curriculares Nacionais de Administração pedem que a pessoa formada saiba:

> formular problemas e suas soluções, de forma que as soluções possam ser efetivamente realizadas por um agente de processamento de informações, envolvendo as etapas de decomposição dos problemas, identificação de padrões, abstração e elaboração de sequência de passos para a resolução.

"Um agente de processamento de informações." Quando foi escrita, era uma expressão abstrata. Hoje é literal: é o agente de IA aberto na sua tela, esperando você formular o problema.

É o foco da disciplina que eu dou na FGV EPPG: entender que dá para automatizar com código, de forma determinística, e que a IA precisa ser usada de um jeito que [forme o nosso pensamento crítico](/blog/pt/how-to-teach-critical-use-of-ai/), não que o substitua.

## Se o agente resolve a tarefa de hoje, quem cuida do longo prazo?

Quem deu nome a essa divisão foi Matt Pocock, que ensina programação com IA e vende cursos e ferramentas sobre isso; é parte interessada. [Numa entrevista de duas horas](https://www.youtube.com/watch?v=mU8WKII1gpk), ele retoma uma distinção que credita a John Ousterhout, no livro *A Philosophy of Software Design*: programar de forma **tática** ou **estratégica**. A tática resolve o problema de hoje: fazer esta tela funcionar, corrigir este erro. A estratégica pergunta se esta mudança deixa o sistema mais fácil ou mais difícil de mudar da próxima vez. Quem lidera uma secretaria, uma organização sem fins lucrativos ou uma empresa conhece as duas: dar conta da urgência do dia e decidir como a organização vai funcionar no ano que vem.

Para ele, a IA é muito boa no tático e péssima no estratégico. Não é defeito de caráter: ela é treinada e avaliada tarefa por tarefa, e um erro de estratégia só cobra a conta meses depois. Como dar nota para isso? Há ainda um detalhe que me pegou: **o código é o ambiente em que o agente trabalha**. Se cada pedido resolve o problema do dia e bagunça um pouco o resto, o ambiente piora, e o agente piora junto. Pocock lembra o meme do cachorro sentado na sala em chamas: o agente segue fazendo a tarefa enquanto a casa queima. Alguém precisa manter a casa em ordem. Por enquanto, diz ele, esse alguém é você.

Quando ele conta que a parte estratégica sempre foi a que mais o interessou, eu me reconheci. É a parte que ficou comigo quando os agentes assumiram a precisão.

Até aqui, concordo. A diferença está no que cada um faz com isso. Pocock é um bom técnico: escolhe o padrão do código, as regras que o agente segue, as ferramentas que conferem o trabalho. Eu não sou. Como diz Karim Lakhani, o [custo da expertise está caindo](/ia/generalista-responsavel/), e por isso prefiro deixar com a IA as decisões técnicas em que não sou especialista; só decido quando o projeto tem um pré-requisito. Para quem está começando, vale o mesmo: não adianta tentar decidir o que você ainda não sabe avaliar.

O próprio Lakhani faz um alerta, e é justo trazê-lo. Se eu deixo a IA escolher a abordagem sem prestar atenção, ela [tende a ir para a média](https://www.youtube.com/watch?v=vFOnDsy58NU&t=709s): é um modelo estatístico, e a resposta mais provável pode não servir ao meu caso. Só que a média não me incomoda. Média, aqui, tem outro nome: conhecimento acumulado, a experiência de uso que as pessoas já conhecem. Não estou reinventando a roda onde ela não precisa ser reinventada. Quando preciso que a IA saia da média, isso vem do diálogo, do trabalho em vaivém que o [capítulo 17](/ia/generalista-responsavel/) chama de ciborgue e de centauro. Lakhani dá o design como exemplo de resposta média. Design não é minha área, e digo isso com todas as letras; o que eu vejo, como quem pede, é que chegar a um design bom depende de saber pedir e de conversar bem com a IA.

Isso não dispensa ninguém da parte estratégica. Pocock resume numa palavra: **se importar**. Boa parte da programação estratégica, diz ele, é se importar um pouco mais do que a pessoa ao lado com a qualidade do que está saindo. Para mim, é o mesmo que ir virando técnico com o tempo: querer cuidar do produto e fazer o melhor. Esse caminho é real e vale a pena. Só não é pré-requisito para começar.

Na prática, o que é cuidar do longo prazo para quem não escreve o código? Do que Pocock mostra, quatro coisas cabem em qualquer projeto:

- **Uma língua só.** O mesmo nome para a mesma coisa na conversa, na tela, no código e no banco de dados. Ele chama isso de a primeira coisa estratégica a fazer: um glossário que cresce a partir das partes em que você está mexendo. Na cena da Lia, uma linha marcada era "contato tentado" ou "família atendida"? Eu não mantenho glossário; o que tenho é a pasta `docs/` do [capítulo 11](/ia/repositorio-e-memoria/).
- **Decisões registradas.** O código mostra só o presente, lembra ele. Sem o registro do porquê, o agente repete os mesmos erros.
- **Conferência determinística.** Testes e regras automáticas que avisam o agente, rápido, que ele errou. Eu quero os testes o mais determinísticos possível: uma conferência que roda do mesmo jeito toda vez e dá a mesma resposta para a mesma entrada. Pocock vai além: quando escreve um comentário numa revisão, pergunta o que mudar para nunca mais precisar escrevê-lo e, se der, transforma aquilo numa conferência automática. "Se você pode escolher entre determinismo e não determinismo, por que escolheria o segundo?"
- **Fronteiras claras.** Partes com uma entrada estreita, testadas por fora. A ideia ganha nome mais abaixo, quando chegarmos à modularização.

## O que fica mais claro depois de uma primeira tentativa?

No [roteiro de um dos meus workshops](https://efrem.io/jazida/), proponho começar por uma planilha: pedir código para analisar os dados, construir um fluxo que percorre os registros e transformar o resultado numa tela. Só depois entram modularização, comentários, testes e registros de execução. No exercício final, cada pessoa pode escolher um problema próprio ou adaptar o agente que foi apresentado.

Repare no que essa sequência põe na mesa. O gráfico, a regra que trata cada registro e a tela são partes diferentes. Se a contagem está errada, pintar o painel de outra cor não resolve. Se a regra classifica algo como arriscado, quem definiu o critério? A primeira versão dá onde apontar essas perguntas. A próxima volta pode mudar uma parte, sem pedir que o agente invente tudo de novo.

## Onde a IA entra nesse fluxo?

Na lista da Lia, há dois desenhos sobrepostos, e misturar os dois dá nó na cabeça de quem começa:

| Fluxo | O que acontece nele | Onde a IA entra |
|---|---|---|
| **1. Construir e melhorar o serviço** | O time debate o problema, pede código, compara saídas, testa e revisa | A IA trabalha como parceira de construção (escreve o script, sugere a tela, explica um erro) |
| **2. O serviço atendendo alguém** | Recebe faltas, aplica a regra de contagem, prepara o contato e registra o retorno | Pode nem ter IA rodando (se for só o script de contagem) ou ter IA em um passo específico (como resumir uma nota de visita) |

Se um modelo resume a nota de visita toda vez que chega uma nova, ele participa da operação. Se escreveu uma vez o código que filtra a lista, ajudou a construir uma rotina que pode dispensá-lo ao executar. Nos dois casos, alguém precisa compreender o que entra, o que muda e o que a próxima pessoa recebe. Desenhe os dois caminhos: em qual deles está a dificuldade que você quer resolver agora?

## Como se pensa um problema para uma máquina?

Use o problema da Lia como exemplo — adolescentes que param de ir à escola e uma equipe pequena para ir atrás.

1. **Decompor.** "Reduzir a evasão" não é um problema que se resolva; é um guarda-chuva. Quebrado em partes: saber quem está faltando; decidir quem procurar primeiro; fazer o contato; registrar o que aconteceu; aprender com o registro. Cada parte tem dono, dado e prazo diferentes.
2. **Reconhecer padrões.** Faltas às sextas no turno da noite. Ausência que começa depois das férias de julho. Irmãos que somem juntos. Padrão é o que permite sair do caso a caso.
3. **Abstrair.** Decidir o que importa e o que fica de fora. Para a primeira triagem, importa a sequência de faltas; não importa o nome, o endereço nem a nota de matemática. Abstrair bem é, de quebra, proteger dado ([capítulo 5](/ia/dados-e-privacidade/)).
4. **Escrever o passo a passo.** O algoritmo: uma sequência sem ambiguidade, que duas pessoas diferentes — ou uma pessoa e uma máquina — executariam do mesmo jeito.

## Você consegue desenhar o seu processo?

Um jeito de testar se você entende um processo é tentar desenhá-lo como fluxo: o que **entra**, o que se **repete**, onde se **decide**, o que **sai**. Se você não consegue, o problema ainda não está pronto para ser automatizado — por IA ou por qualquer outra coisa.

<div class="g-lia g-lia-missao" markdown="1">
**Provocação:** coloque os seis passos em ordem. Depois olhe para o número cinco, no quarto passo: quem deveria decidir esse número, e com base em quê?
</div>

<div data-widget="fluxo"></div>

Duas coisas valem ouro nesse exercício. A primeira: o número cinco. Ele não é técnico, é uma **decisão** que alguém precisa tomar e justificar — por que cinco faltas e não três? A segunda: o passo que é de gente. Ele está no fluxo por escolha, não por limitação da tecnologia.

Desenhar fluxo não depende de ferramenta de arrastar caixinha. É pensar algoritmicamente, e continua sendo o que eu entrego aos agentes para implementarem. Duas regras de bolso que trago daquele tempo: todo fluxo começa com um **gatilho** (alguém clicou, chegou um arquivo, deram sete da manhã), e **um fluxo tem que caber numa página**. Não coube? São dois fluxos. Quando um pedaço vive quebrando, eu troco só aquele pedaço.

## Então eu não preciso aprender a programar?

É a pergunta que sempre aparece. Escrever código, provavelmente não. Ler, sim — mas ler, para mim, é saber como se lê, não necessariamente ler cada linha. Muitas vezes eu peço que a IA me explique em linguagem natural o que um trecho faz. E ler código, hoje, é em boa parte ler inglês com paciência. O processo que eu peço a qualquer turma é este: **peça em linguagem natural, deixe o agente gerar e depois entenda o que o código está fazendo.** Não entendeu um trecho? Eu também não entendo vários. Copio, colo num assistente e pergunto.

Eu [escrevi que estava aprendendo código como efeito colateral](/blog/pt/chapter-7-learning-code-as-a-side-effect/). Meu objetivo continuava sendo melhorar em produto e conseguir pedir a implementação. Mas ler a resposta me fazia querer entender o que estava acontecendo. Não precisei decidir "vou virar da área técnica" antes de começar a aprender.

Pocock, que programa há anos, responde parecido. Perguntado se alguém ainda precisa aprender uma linguagem de programação específica, disse que não: isso é a parte tática. O que vale é ler o suficiente para entender onde ficam as fronteiras entre as partes, e aprender as palavras. "São só palavras", diz ele: você aprende, pede ao agente, e o agente passa a cuidar daquilo. Ele, aliás, se formou em teatro e aprendeu a programar sozinho.

Lakhani conta [uma história que ouviu de Stephen Wolfram](https://www.youtube.com/watch?v=vFOnDsy58NU&t=1031s), que passou décadas criando linguagens para o computador fazer matemática, integrais inclusive. As primeiras integrais, faça à mão, para entender como a coisa funciona. As próximas cem, deixe a máquina fazer: observar mil integrais resolvidas ensina mais do que fazer à mão as próximas quarenta. Concordo, no sentido de aprender: as primeiras vezes precisam ser manuais, ou de um jeito mais clássico. Mas não vai dar para fazer muita coisa à mão. Fora da sala de aula, ninguém vai pedir que você calcule uma integral sem calculadora ou software.

Para começar a ler, cinco ideias ajudam. No quadro da sala eu desenho todas na parte de baixo, voltando àquela mesma equação `f(x, y) = 3x + 2y` do [capítulo 2](/ia/como-a-maquina-aprende/) — e quem usa planilha já esbarrou em várias delas:

1. **Função**: um nome, parênteses e, dentro deles, aquilo de que ela precisa para trabalhar. Na matemática é `f(x, y) = 3x + 2y`. Na planilha, `=SOMA(2;3)` é uma função pronta que alguém escreveu; você também pode criar a sua (`=CRIADA_POR_MIM(2;3)`) ou usar uma função que consulta um serviço externo direto da célula — como `=GOOGLEFINANCE("CURRENCY:USDBRL")` para buscar a cotação do dólar na internet.
2. **Variável**: um nome para um valor que pode mudar. Na função `f(x, y) = 3x + 2y`, uma seta no meu quadro aponta para o `x` e o `y`. Na planilha, são todas as células: `A1` continua sendo `A1` quando o número lá dentro muda. Num contrato, é "o vendedor": definido uma vez no alto, vale para o resto do texto — e, se a pessoa mudar, o contrato inteiro continua de pé. Em código, uma pista visual simples: quase sempre é o nome que vem antes do sinal de `=` (`num_1 = 2`).
3. **Condicional**: o `SE (comparação) FAÇA`. Se você sabe usar `=SE(A1>=5;"contatar";"ok")` na planilha, já sabe o que é um `if` em código.
4. **Loop**: repetir uma ação para uma sequência. No quadro eu escrevo três exemplos em escadinha: *faça de 1 até 10*; *faça para todas as pessoas estudantes*; *faça para todas as pessoas estudantes de Administração* — e puxo uma seta saindo de **condicional** para esse último. É assim que quase todo filtro funciona: um loop com uma condicional dentro. Seis linhas ou seis milhões, o código é o mesmo.
5. **API**: uma função que mora em outro computador. Pense num restaurante: o salão não entra na cozinha. Faz o pedido a quem serve, que leva, espera e traz de volta — e existe um protocolo para isso, até a porta certa para entrar sem trombar com quem sai. Quando a planilha buscou a cotação lá fora, ou quando o agente "consulta o mapa" e "cria um cartão no quadro", foi por uma API.

<figure class="g-board">
	<div class="g-board-title">Quadro de sala · Resumo de pensamento computacional <span>Da equação da escola à leitura de scripts</span></div>
	<div class="g-board-cols-4">
		<div class="g-board-box accent">
			<span class="g-board-kicker">1. Funções</span>
			<code class="g-board-math">f(x, y) = 3x + 2y</code>
			<ul class="g-board-list">
				<li><strong>Pronta:</strong> <code>=SOMA(2;3)</code></li>
				<li><strong>Própria:</strong> <code>=CRIADA_POR_MIM(2;3)</code></li>
				<li><strong>Externa:</strong> <code>=GOOGLEFINANCE(...)</code></li>
			</ul>
		</div>
		<div class="g-board-box">
			<span class="g-board-kicker">2. Variáveis (← x, y)</span>
			<code class="g-board-math">num_1 = 2
num_2 = 3</code>
			<ul class="g-board-list">
				<li><strong>Na função:</strong> o <code>x</code> e o <code>y</code>.</li>
				<li><strong>Na planilha:</strong> cada célula (<code>A1</code>, <code>B2</code>).</li>
				<li><strong>No código:</strong> o nome antes do <code>=</code>.</li>
			</ul>
		</div>
		<div class="g-board-box teal">
			<span class="g-board-kicker">3. Condicionais</span>
			<code class="g-board-math">SE (comparação)
  FAÇA</code>
			<ul class="g-board-list">
				<li><strong>Planilha:</strong> <code>=SE(A1>=5;"contatar";"ok")</code></li>
				<li><strong>Código:</strong> <code>if faltas >= 5:</code></li>
			</ul>
		</div>
		<div class="g-board-box ok">
			<span class="g-board-kicker">4. Loop (repetir)</span>
			<code class="g-board-math">PARA CADA item:
  ↳ SE (condição)</code>
			<ul class="g-board-list">
				<li>Faça de <code>1 até 10</code>.</li>
				<li>Faça p/ <em>todas as pessoas estudantes</em>.</li>
				<li><strong>← Condicional:</strong> p/ <em>estudantes de Adm.</em></li>
			</ul>
		</div>
	</div>
	<div class="g-board-note">
		<strong>5. API + Modularização:</strong> quando a função mora em outro sistema (como o pedido que vai do salão à cozinha do restaurante) ou quando quebramos uma ação grande (<code>Cadastrar</code> → <code>1. Consultar se existe</code> + <code>2. Criar</code>), usamos a mesma lógica de caixas independentes conversando por entradas e saídas.
	</div>
	<figcaption><strong>Fontes do quadro:</strong> reprodução da lousa da disciplina do autor na FGV EPPG (Maranhão Filho, 2026), articulada com a definição de pensamento computacional de Jeannette Wing (2006) e os conceitos computacionais de Brennan e Resnick (MIT Media Lab, 2012).</figcaption>
</figure>

<div data-widget="loop"></div>

Com essas cinco, a maior parte dos scripts que um agente escreve deixa de ser hieróglifo. Duas miudezas ajudam na leitura: linha que começa com `#` é **comentário**, um recado para gente que o computador ignora; e **biblioteca** é um pacote de funções que outras pessoas já escreveram. Os tutoriais que eu uso em aula estão abertos no [meu GitHub](https://github.com/efremfilho/python_scripts/tree/main/tutorials) — e um bom exercício é abrir qualquer um deles em um assistente e pedir: "me explica o que está acontecendo aqui, linha por linha".

## Do que é feito um "sisteminha"?

Quando alguém diz "quero um sisteminha", está pedindo três coisas sem saber:

| Camada | Nome técnico | O que é | No painel da Lia |
|---|---|---|---|
| **Frente** | *frontend* | O que a pessoa vê e toca | A tela com a lista da semana e o botão "contato feito" |
| **Regras** | *backend* | O que acontece quando alguém toca | "Cinco faltas seguidas viram alerta"; "só a coordenação vê todas as escolas" |
| **Dados** | banco de dados | O que continua existindo amanhã | A tabela de frequência e o histórico de contatos |

Entre as camadas, e entre o seu sistema e o resto do mundo, ficam as **APIs**. No quadro da sala eu desenho a pilha inteira:

<figure class="g-stack">
<div class="g-stack-apps"><span>celular</span><span>navegador</span><span>TV</span></div>
<div class="g-stack-group" data-label="o seu aplicativo">
<div class="g-stack-layer">Frente <small>o que se vê e toca</small></div>
<div class="g-stack-api">API</div>
<div class="g-stack-layer">Regras <small>o que acontece</small></div>
<div class="g-stack-api">API</div>
<div class="g-stack-layer">Dados <small>o que fica guardado</small></div>
</div>
<div class="g-stack-api">API</div>
<div class="g-stack-layer g-stack-low">Sistema operacional</div>
<div class="g-stack-api">API</div>
<div class="g-stack-layer g-stack-low">Hardware</div>
<figcaption>As três camadas de cima são o seu aplicativo, que pode aparecer em telas diferentes. As duas de baixo existem, mas quase nunca serão preocupação sua: alguém já cuida delas.</figcaption>
</figure>

<div data-widget="camadas"></div>

Saber disso muda a conversa com um agente ou com uma ferramenta que gera aplicativos. "Ficou feio" é pedido de frente. "Está contando errado" é pedido de regra. "Sumiu o que eu cadastrei ontem" é problema de dados. Quem aponta a camada certa resolve em uma mensagem o que levaria dez.

Pocock dá um exemplo do mesmo tipo. Quem programa pede: "corrija o deslocamento do layout na página inicial". Quem não programa precisa explicar que a página carrega e depois tudo pula de lugar. Por isso, diz ele, quem programa ainda faz produtos melhores com agentes: sabe o nome do que quer. Isso não impede ninguém de construir. É vocabulário, e vocabulário se aprende com o tempo.

A outra ideia que desenho no alto do quadro — duas vezes, porque ela funciona em duas escalas — é **modularizar**: fazer cada pedaço cuidar de uma coisa só.

<div class="g-board-grid">
<div class="g-board-card">
<strong>1. Modularizar por domínios</strong>
<p>Quebrar o produto em grandes áreas independentes do negócio. Em um sistema acadêmico meu, são três caixas: <em>Descoberta</em>, <em>Sincronização</em> e <em>Convidar</em>. Na Lia: <em>Frequência</em>, <em>Fila de visitas</em> e <em>Registro de campo</em>.</p>
</div>
<div class="g-board-card">
<strong>2. Modularizar por dentro da ação</strong>
<p>Quando várias telas chamam a API <em>Cadastrar cliente</em>, por trás ela não é um blocão único: chama <code>1. Consultar se existe</code> e <code>2. Criar cadastro</code>. Na Lia, <em>Registrar contato</em> confere o código antes de gravar a visita.</p>
</div>
<div class="g-board-card">
<strong>3. Fatiar por domínio e camada</strong>
<p>Para construir com agentes sem que um atropele o outro, você combina os cortes: escolhe um <em>domínio</em> (ex.: fila de visitas) e sabe o que vai mudar na <em>frente</em>, nas <em>regras</em>, nos <em>dados</em> e nas <em>APIs externas</em>.</p>
</div>
</div>

Uma regra de bolso que uso com o meu time: se você precisou desenhar uma caixinha ou escrever um comentário dizendo "este pedaço faz tal coisa", aquilo deveria ser uma função ou módulo separado — senão o código vira uma tripona impossível de manter. Só que essa regra é para gente. A IA, hoje, consegue lidar com tripona.

Para os agentes, o que pesa é outra coisa: onde cortar. Toda caixa desse quadro tem uma **fronteira**: o que entra, o que sai e o que fica escondido lá dentro. A API do restaurante é a fronteira entre dois sistemas, mas toda função e todo módulo têm a sua. A contagem de faltas recebe a lista de frequência e devolve quem procurar; a tela não precisa saber como a conta é feita, e a contagem não precisa saber de que cor é o botão.

Pocock, de novo apoiado em Ousterhout, chama de **módulo profundo** a parte que faz muita coisa por trás de uma entrada estreita, como o *Cadastrar cliente* do segundo cartão, que várias telas chamam do mesmo jeito. O contrário é o módulo raso: uma porção de peças finas, cada uma fazendo pouco. Os agentes, diz ele, precisam ser empurrados o tempo todo para o lado profundo. Pedaço pequeno não é a meta; fronteira clara é. Num módulo profundo, o teste confere pela entrada, sem olhar o miolo, e dá para mudar tudo lá dentro sem reescrever o teste. Com um bom teste na porta, dá até para apagar a luz do cômodo: ninguém precisa entrar lá para saber que funciona.

Uma pergunta ajuda a saber se o corte está bom, e Pocock usa para ela o nome **localidade**: quando eu mudo uma coisa, as mudanças ficam no mesmo lugar? Se trocar o limite de cinco faltas obriga a mexer na tela, no relatório e na mensagem, a regra está espalhada, e cada pedido ao agente vai custar mais e quebrar mais.

Modularizar, cada passo fazendo uma coisa só, chave que não fica exposta e versionamento: é o básico técnico que eu vejo gente de operações [pegar rápido](/blog/pt/product-led-ops-the-ops-crowd-flying-with-genai/).

## Como pedir?

No mundo de produto, o documento que descreve o que vai ser construído chama-se PRD (*product requirements document*). Você não precisa de quarenta páginas. Sete linhas dão o esqueleto — e elas são, na prática, o contexto do [próximo capítulo](/ia/contexto/):

```
Problema:      adolescentes param de frequentar e a equipe só descobre semanas depois.
Quem usa:      3 pessoas da equipe de campo e 1 coordenadora. Quase sempre no celular.
O que entra:   a lista semanal de frequência de cada escola (códigos, não nomes).
O que sai:     a lista de quem tem 5 ou mais faltas seguidas, da mais longa para a mais curta.
Regras:        ninguém é rotulado como "de risco"; a lista mostra a situação, não a pessoa.
               A decisão de procurar a família é sempre de alguém da equipe.
O que NÃO faz: não envia mensagem sozinho; não guarda endereço; não cruza com benefício social.
Deu certo se:  a lista bate com 10 casos que a equipe contou à mão.
```

As linhas mais importantes são as duas últimas. Dizer o que o sistema **não** faz é onde moram a ética e a segurança. E dizer como você vai **conferir** é o que separa construir de torcer.

Os modelos de hoje aguentam pedidos bem maiores do que sete linhas, e no [capítulo 13](/ia/do-pedido-ao-aplicativo/) eu conto como transformo esse esqueleto num documento de algumas páginas. Mas, se as sete não estiverem claras, as páginas a mais só espalham a confusão. Quando a ideia ainda está verde, acrescento duas perguntas: como isso é resolvido hoje? E por que agora?

## O que diz quem pesquisa isso?

Fui conferir a minha lista com a de quem estuda o assunto. Três achados.

**A lista bate nos conceitos e fica devendo nas práticas.** Um dos referenciais mais usados para ensinar pensamento computacional ([Brennan; Resnick, 2012](http://scratched.gse.harvard.edu/ct/files/AERA2012.pdf)) separa conceitos — sequência, repetição, condicional, dados — de práticas: ir aos poucos, **testar e depurar**, reaproveitar, **abstrair e modularizar**. Condicional, loop e modularização estão no meu quadro. Testar e depurar eu não tinha escrito, e é a lacuna mais clara. Fica o acréscimo: saber pedir um teste e saber ler uma mensagem de erro.

**Ler não basta se ninguém conferir.** Quem pesquisa o ensino de programação depois da IA generativa chega perto da minha aposta: pesa menos escrever e mais ler, testar e verificar. O aviso vem junto. Sem isso, a pessoa vira "mera consumidora" do que foi gerado, na base da fé ([Denny *et al.*, 2023](https://doi.org/10.48550/arXiv.2306.02608)). E há um resultado que incomoda: observando estudantes iniciantes que programavam com IA, um grupo viu que quem teve mais dificuldade achou que tinha ido melhor do que foi, e saiu com uma ilusão de competência ([Prather *et al.*, 2024](https://doi.org/10.48550/arXiv.2405.17739)). Entender o que voltou dá uma sensação de domínio que nem sempre é domínio.

**Quem não é da área precisa justamente disto aqui.** Um estudo sobre como é programar com IA nota que quem programa sem ser da computação muitas vezes não tem o hábito de decompor um problema em subproblemas — e que usar bem um modelo que gera código exige exatamente isso ([Sarkar *et al.*, 2022](https://doi.org/10.48550/arXiv.2208.06213)).

O que a pesquisa ainda não diz: os estudos que encontrei foram feitos com estudantes de computação ou com profissionais, em tarefas curtas. Sobre quem constrói com agentes sem nunca ter programado — você, talvez — quase não há medida. E API e camadas, que para mim são essenciais, mal aparecem nos referenciais clássicos que consultei. Pode ser que eu esteja vendo uma coisa que a escola ainda não viu. Pode ser só deformação de quem trabalha com produto.

## O que isso tem a ver com autonomia?

Eu comecei a escrever sobre construir sem depender de time de desenvolvimento muito antes da IA generativa — anos atrás publiquei um [guia de como montar MVPs sem dev](https://github.com/efremfilho/mvp.without.dev). O que as ferramentas de pouco código prometiam, a IA generativa entregou em outra escala: hoje uma pessoa que entende de um problema consegue chegar a um produto funcionando.

Acho isso muito massa. Como escrevi quando ainda apanhava das primeiras ferramentas: [velocidade não é o diferencial, a autonomia é](/blog/pt/chapter-3-autonomy-not-speed/). Mais gente pode construir, [porque construir passou a ser em linguagem natural](/blog/pt/my-bb-digital-week-talk-on-experimentation-with-genai/).

E tem uma condição. As ferramentas democratizaram o *fazer*; o *pensar* continua sendo de cada pessoa. Quem não sabe decompor um problema pede "um app de evasão escolar" e recebe um app genérico e bonito. Quem sabe, pede o que precisa — e recebe.

Quem quer mudar alguma coisa construindo com tecnologia precisa de duas pernas: letramento em IA generativa e pensamento computacional. Uma sem a outra manca.


<div class="g-lia g-lia-diario" markdown="1">
**Diário de bordo da Lia**

- **Onde estávamos:** saiu a primeira entrega útil: uma lista de próximos contatos, que Bia aplicava à rotina com atualização manual. Parte do orçamento foi para o teste dela, a geração em massa foi cortada, e Caio passou a medir o custo por tarefa concluída. Iara aceitou acompanhar o teste, sem tirar da mesa a proposta da fornecedora.
- **Em disputa:** O fluxo precisa caber no prazo e no dia de quem atende. Que decisão o desenho está escondendo quando diz apenas "revisar"?
- **Caminhos na mesa:**
  - *Caio:* simular filas com limites diferentes antes de escolher. Torna a carga visível, mas consome tempo e não mede a urgência de cada vida.
  - *Bia:* reservar parte da agenda para urgências trazidas pelas escolas. Abre uma entrada para exceções, mas reduz a previsibilidade e depende de quem consegue pedir.
  - *Lia:* manter cinco faltas e concentrar nela a decisão sobre exceções. Fecha um escopo implementável, mas cria uma fila esperando por uma pessoa.
- **O que o time fez, por enquanto:** registrou o fluxo e o mini-PRD com a proposta de Lia, ainda contestada por Bia. Caio implementa a contagem com seu agente; Bia, o uso no celular; Lia, as regras. Uma pessoa revisa a entrega da outra. As exceções operacionais, porém, ficaram com Lia — inclusive quando ela não estivesse disponível.
</div>

<div class="g-box g-key g-concepts" markdown="1">

## O que vale guardar desta volta?

- **Decompor e abstrair:** separar o problema em partes e escolher o que importa para aquela tarefa.
- **Variável e função:** dar nome a um valor e a um trabalho que pode ser chamado de novo.
- **Condicional e loop:** decidir conforme uma regra e repetir uma ação. O fluxo ajuda a enxergar os dois.
- **Camadas, API e modularização:** separar tela (frente), regras (back) e dados, definir como as partes conversam por APIs e fatiar o projeto por domínios.
- **Fronteira e localidade:** cada parte tem o que entra, o que sai e o que fica escondido; um bom corte faz cada mudança ficar num lugar só.
- **Tático e estratégico:** o agente resolve a tarefa do dia; cuidar de como o sistema vai mudar depois (uma língua só, decisões registradas, testes determinísticos) continua sendo de quem constrói.

Se a tela mostra um total errado, como essas distinções ajudam a formular um pedido melhor que "conserte tudo"?

</div>

<div class="g-project" markdown="1">

## E no seu projeto?

Desenhe o caminho de uma entrada até uma entrega do seu projeto. Onde existe uma condição, uma repetição ou uma troca com outro serviço? Peça ao agente que explique como isso aparece na versão que você já fez. Escolha uma parte para mudar e confira o efeito: o desenho ajudou a prever o que aconteceria? Quantos lugares a mudança tocou?

</div>

<details class="g-aula" markdown="1">
<summary>Para levar para a aula</summary>

#### Atividade 1 (20 min) — o café em algoritmo

Cada dupla escreve o passo a passo para preparar um café coado, para alguém que nunca viu uma cozinha. Troquem as folhas com outra dupla, que deve executar **literalmente** o que está escrito (em mímica). Onde a execução trava, falta um passo, uma decisão ou uma definição.

#### Atividade 2 (60 min, em laboratório) — do mapa à planilha

Cenário: vocês assessoram uma prefeitura que quer saber onde faltam serviços públicos (ou uma rede de farmácias que quer saber onde abrir uma loja). A missão é mapear os estabelecimentos de uma região a partir de uma base aberta ou de um serviço de mapas e devolver uma planilha. Antes de abrir qualquer ferramenta, entreguem no papel: (1) o problema decomposto; (2) o fluxo em até oito passos; (3) o mini-PRD de sete linhas. Só então peçam o código a um assistente, em um caderno de código on-line. Critério de avaliação: **cada pessoa do grupo consegue explicar o que cada bloco do script faz**.

#### Atividade 3 (15 min) — prever antes de rodar

Mostre um script curto, gerado por um assistente. Antes de executar, cada pessoa escreve o que acha que vai sair. Rodem. Depois mudem um valor, troquem o nome de uma variável em um lugar só e tirem um acento de um texto comparado em um `if`: o que quebrou, e o que a mensagem de erro diz?

#### Perguntas de discussão

- No fluxo da Lia, quem deveria decidir o número de faltas que dispara o contato? Com base em quê?
- Dê um exemplo de permissão que mora só na "frente" de um sistema que você usa. O que pode dar errado?
- O que é mais difícil de escrever no mini-PRD do seu trabalho: o que entra, as regras ou o que o sistema **não** faz? Por quê?
- Pocock diz que quem programa ainda faz produtos melhores com agentes porque sabe o nome do que quer. Na sua área, que palavras fazem esse papel? Como alguém de fora as aprenderia?

</details>

<div class="g-fontes" markdown="1">

#### Notas

Os trechos usados na seção de pesquisa, no original. Brennan e Resnick (2012): conceitos "sequences, loops, parallelism, events, conditionals, operators, and data"; práticas "being incremental and iterative, testing and debugging, reusing and remixing, and abstracting and modularizing". Denny *et al.* (2023, seção 4; versão final publicada em *Communications of the ACM*, 2024): "Without the skills to read, test and verify that code does what is intended, users risk becoming mere consumers of the generated content". Prather *et al.* (2024, resumo): estudo com 21 estudantes; quem teve dificuldade "thought they performed better than they did, and finished with an illusion of competence". Sarkar *et al.* (2022): "End-user programmers often lack computational thinking skills [...], such as the ability to decompose problems into subproblems [...]. However, effective use of LLMs such as Codex requires such skills."

O exemplo do workshop foi conferido nas páginas 27–31 e 38 de *Mão na massa com IA: criando apps e automações*. O texto descreve a proposta dos exercícios, sem afirmar resultados da turma. As ferramentas citadas nos slides foram omitidas do corpo: o exemplo enfatiza análise, fluxo, tela e revisão das partes.

A fonte sobre programação tática e estratégica é uma entrevista de Matt Pocock ao canal NetworkChuck (Pocock, 2026). Pocock vende cursos e ferramentas de programação com IA e divulga um curso na própria entrevista (minutos 1:43–1:44); é parte interessada. Trechos usados: a distinção entre tático e estratégico, que ele credita a John Ousterhout, e por que a IA fica no tático (minutos 5–6); o código como ambiente do agente e a casa em chamas (7–8); a parte estratégica como a que mais o interessava (9) e como se importar (10–11); a língua comum e o glossário (14–24; "a primeira coisa estratégica" em 23–24); o registro de decisões (20–21); o comentário de revisão que vira conferência automática (41–42 e 51); módulos profundos testados por fora (55–57) e o esforço constante para levar o código até eles (1:02); localidade (1:10); quem programa pede melhor, com o exemplo do deslocamento de layout (1:11–1:12); a escolha pelo determinismo (1:25); a linguagem de programação como parte tática e a leitura para ver fronteiras (1:36); "são só palavras" (1:39); a formação em teatro (1:39–1:40). Traduções e paráfrases são minhas. O livro de Ousterhout não foi consultado: a distinção e o conceito de módulo profundo aparecem aqui como Pocock os apresenta. A tese de Lakhani sobre o custo da expertise é discutida no capítulo 17, onde ele é apresentado como parte interessada. Da mesma entrevista vêm o alerta sobre a abordagem média e o design (minutos 11:49 a 14:29) e a história das integrais (17:11 a 18:24). A história é de Stephen Wolfram, contada por Lakhani; a conversa original de Wolfram não foi consultada.

#### Referências

- BRASIL. Ministério da Educação. Conselho Nacional de Educação. Câmara de Educação Superior. **Resolução nº 5, de 14 de outubro de 2021**. Institui as Diretrizes Curriculares Nacionais do Curso de Graduação em Administração. Brasília, DF: MEC, 2021. Disponível em: <https://portal.ufrrj.br/wp-content/uploads/2016/10/rces005_21.pdf>. Acesso em: 13 nov. 2026.
- BRENNAN, Karen; RESNICK, Mitchel. **New frameworks for studying and assessing the development of computational thinking**. Trabalho apresentado na reunião anual da American Educational Research Association, Vancouver, 2012. Disponível em: <http://scratched.gse.harvard.edu/ct/files/AERA2012.pdf>. Acesso em: 15 nov. 2026.
- DENNY, Paul *et al.* **Computing education in the era of generative AI**. [*S. l.*]: arXiv, 2023. DOI: <https://doi.org/10.48550/arXiv.2306.02608>. Acesso em: 15 nov. 2026.
- LAKHANI, Karim R. **Harvard AI professor**: the people most at risk from AI aren't who you think. Entrevista ao canal Silicon Valley Girl. [*S. l.*], 30 out. 2026. 1 vídeo (52 min). Disponível em: <https://www.youtube.com/watch?v=vFOnDsy58NU>. Acesso em: 13 nov. 2026.
- MARANHÃO FILHO, Éfrem. **Capítulo 3: a autonomia é o diferencial, não a velocidade**. [*S. l.*]: efrem.io, 1 abr. 2025. Publicado originalmente no LinkedIn. Disponível em: <https://efrem.io/blog/pt/chapter-3-autonomy-not-speed/>. Acesso em: 17 nov. 2026.
- MARANHÃO FILHO, Éfrem. **Capítulo 7: aprendendo código como efeito secundário**. [*S. l.*]: efrem.io, 2 maio 2025. Publicado originalmente no LinkedIn. Disponível em: <https://efrem.io/blog/pt/chapter-7-learning-code-as-a-side-effect/>. Acesso em: 17 nov. 2026.
- MARANHÃO FILHO, Éfrem. **Como ensinar a usar IA criticamente? Um pedido de ajuda**. [*S. l.*]: efrem.io, 13 jul. 2026. Publicado originalmente no LinkedIn. Disponível em: <https://efrem.io/blog/pt/how-to-teach-critical-use-of-ai/>. Acesso em: 17 nov. 2026.
- MARANHÃO FILHO, Éfrem. **Do que eu abro mão no low-code, e por que isso está mudando**. [*S. l.*]: efrem.io, 13 maio 2026. Publicado originalmente no LinkedIn. Disponível em: <https://efrem.io/blog/pt/what-i-give-up-with-low-code/>. Acesso em: 17 nov. 2026.
- MARANHÃO FILHO, Éfrem. **Mão na massa com IA**: criando apps e automações. [*S. l.*], [s. d.]. Apresentação de slides. Disponível em: <https://efrem.io/jazida/>. Acesso em: 15 nov. 2026.
- MARANHÃO FILHO, Éfrem. **Minha apresentação na BB Digital Week sobre experimentação com GenAI**. [*S. l.*]: efrem.io, 28 out. 2026. Publicado originalmente no LinkedIn. Disponível em: <https://efrem.io/blog/pt/my-bb-digital-week-talk-on-experimentation-with-genai/>. Acesso em: 17 nov. 2026.
- MARANHÃO FILHO, Éfrem. **mvp.without.dev**: how-to for MVPs without a need of developers. [*S. l.*], 2020. Repositório no GitHub. Disponível em: <https://github.com/efremfilho/mvp.without.dev>. Acesso em: 13 nov. 2026.
- MARANHÃO FILHO, Éfrem. **O problema é ser uma mera proxy para a IA**. [*S. l.*]: efrem.io, 15 jul. 2026. Publicado originalmente no LinkedIn. Disponível em: <https://efrem.io/blog/pt/the-problem-is-being-a-mere-proxy-for-ai/>. Acesso em: 17 nov. 2026.
- MARANHÃO FILHO, Éfrem. **Product-Led Ops: a turma de ops que está voando com GenAI**. [*S. l.*]: efrem.io, 13 mar. 2026. Publicado originalmente no LinkedIn. Disponível em: <https://efrem.io/blog/pt/product-led-ops-the-ops-crowd-flying-with-genai/>. Acesso em: 17 nov. 2026.
- POCOCK, Matt. **How to actually code with AI**. Entrevista ao canal NetworkChuck. [*S. l.*], 20 nov. 2026. 1 vídeo (122 min). Disponível em: <https://www.youtube.com/watch?v=mU8WKII1gpk>. Acesso em: 9 dez. 2026.
- PRATHER, James *et al.* **The widening gap**: the benefits and harms of generative AI for novice programmers. [*S. l.*]: arXiv, 2024. DOI: <https://doi.org/10.48550/arXiv.2405.17739>. Acesso em: 15 nov. 2026.
- SARKAR, Advait *et al.* **What is it like to program with artificial intelligence?** [*S. l.*]: arXiv, 2022. DOI: <https://doi.org/10.48550/arXiv.2208.06213>. Acesso em: 15 nov. 2026.
- WING, Jeannette M. Computational thinking. **Communications of the ACM**, New York, v. 49, n. 3, p. 33-35, mar. 2006. DOI: <https://doi.org/10.1145/1118178.1118215>. Acesso em: 13 nov. 2026.

</div>
