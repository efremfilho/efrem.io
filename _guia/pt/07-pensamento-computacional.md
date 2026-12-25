---
title: "Estamos construindo a mesma coisa?"
subtitle: "Pensamento computacional, fluxos e o primeiro mini-PRD."
description: "Você não precisa escrever código. Precisa quebrar um problema, desenhar o fluxo e reconhecer as peças de que todo software é feito. É isso que dá autonomia a quem quer construir."
lang: pt-BR
ref: computational-thinking
order: 7
part: 2
permalink: /ia/pensamento-computacional/
interactive: "monte o algoritmo + loop"
piece: "o fluxo da busca ativa e um mini-PRD"
last_modified: 2026-12-25
---

<div class="g-lia" markdown="1">
**A jornada da Lia** · cena 7

A lista tem trinta e sete nomes e um que só está na cabeça da Bia. Lia propõe desenhar o caminho inteiro no quadro. Cada pessoa já tinha pedido esse desenho ao próprio agente: no da Bia, tudo começava quando a escola ligava; no do Caio, quando a planilha chegava; no da Lia, quando alguém percebia. Eram três jeitos de entrar na fila.

"Então muda a regra", diz Iara. Caio traz a de [outra rede](https://www.joinville.sc.gov.br/wp-content/uploads/2024/11/Protocolo-de-Busca-Pro-ativa-da-Educacao-Basica-de-Joinville.pdf): sete faltas alternadas em trinta dias. Pede ao agente que rode com os dados da semana. A lista vai de trinta e sete para cinquenta e dois nomes, e Ian continua de fora: em trinta dias cabem quatro sextas, às vezes cinco. Bia propõe a dela: o mesmo dia da semana, quatro semanas seguidas. Sessenta e um, e Ian entra. As visitas continuam vinte e quatro.

Nessa hora entra Maia, da organização que paga as duas duplas. A renovação da verba se decide em dezembro, e ela precisa de um fluxo "mais estratégico", com o alcance na rede inteira. Bia pergunta o que isso mudaria na porta das nove. Maia fica de mandar um exemplo e sai para outra reunião.

Cada regra nova acha mais gente e deixa mais gente esperando. No desenho, a caixa "revisar" não tem duração. Na vida, tem?
</div>

<figure class="g-peca">
<div class="g-peca-title">Desenho da volta <span>O fluxo da lista e o preço de cada regra</span></div>
<div class="gp-flow"><div><strong>Gatilho</strong> a escola manda a frequência da semana</div><div><strong>Contar</strong> o script aplica as três regras</div><div class="hot"><strong>Revisar</strong> alguém do time lê a lista <em>(quanto tempo?)</em></div><div><strong>Visitar</strong> vinte e quatro por semana</div><div><strong>Registrar</strong> o que aconteceu e o próximo passo</div></div>
<div class="gp-scroll"><table class="gp-t"><thead><tr><th>Regra</th><th>Na lista</th><th>Com visita</th><th>Esperando</th><th>Ian entra?</th></tr></thead><tbody>
<tr><td>5 faltas seguidas</td><td>37</td><td>24</td><td>13</td><td class="x">não</td></tr>
<tr><td>+ 7 alternadas em 30 dias</td><td>52</td><td>24</td><td>28</td><td class="x">não</td></tr>
<tr><td>+ mesmo dia da semana, 4 semanas seguidas</td><td>61</td><td>24</td><td>37</td><td class="g">sim</td></tr>
</tbody></table></div>
<figcaption>A coluna que cresce junto com a lista é "esperando". O número de visitas depende de gente, não de regra.</figcaption>
</figure>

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
3. **Abstrair.** Decidir o que importa e o que fica de fora. Para a primeira triagem, importa a sequência de faltas; não importa o nome, o endereço nem a nota de matemática. Abstrair bem é, de quebra, proteger dado ([capítulo 3](/ia/dados-e-privacidade/)).
4. **Escrever o passo a passo.** O algoritmo: uma sequência sem ambiguidade, que duas pessoas diferentes — ou uma pessoa e uma máquina — executariam do mesmo jeito.

## Você consegue desenhar o seu processo?

Um jeito de testar se você entende um processo é tentar desenhá-lo como fluxo: o que **entra**, o que se **repete**, onde se **decide**, o que **sai**. Se você não consegue, o problema ainda não está pronto para ser automatizado — por IA ou por qualquer outra coisa.

<div class="g-lia g-lia-missao" markdown="1">
**Provocação:** coloque os seis passos em ordem. Depois olhe para o número cinco, no quarto passo: quem deveria decidir esse número, e com base em quê? E o que ele faz com quem falta só às sextas?
</div>

<div data-widget="fluxo"></div>

Duas coisas valem ouro nesse exercício. A primeira: o número cinco. Ele não é técnico, é uma **decisão** que alguém precisa tomar e justificar: por que cinco faltas seguidas, e não três? E ele tem um efeito que ninguém escreveu: quem falta só às sextas nunca chega a cinco seguidas. A segunda: o passo que é de gente. Ele está no fluxo por escolha, não por limitação da tecnologia.

Desenhar fluxo não depende de ferramenta de arrastar caixinha. É pensar algoritmicamente, e continua sendo o que eu entrego aos agentes para implementarem. Duas regras de bolso que trago daquele tempo: todo fluxo começa com um **gatilho** (alguém clicou, chegou um arquivo, deram sete da manhã), e **um fluxo tem que caber numa página**. Não coube? São dois fluxos. Quando um pedaço vive quebrando, eu troco só aquele pedaço.

## Que frase cabe no losango?

O losango do fluxo só aceita um tipo de frase: a que é verdadeira ou falsa. "Ian falta muito" não cabe, porque ninguém sabe a partir de quanto. "Ian faltou nas quatro últimas sextas" cabe. O primeiro trabalho da **lógica** é esse, e é de gente: transformar uma impressão numa frase que dê para conferir.

Depois vêm três palavras que você já usa o dia inteiro:

- **E** só dá verdadeiro se as duas partes forem verdadeiras. Estreita a lista.
- **OU** dá verdadeiro se pelo menos uma for. Alarga a lista.
- **NÃO** vira a frase do avesso.

As três regras do time são um OU:

<figure class="g-sheet">
<div class="g-sheet-bar"><span>E2</span><code>=OU(B2&gt;=5;C2&gt;=7;D2&gt;=4)</code></div>
<div class="g-sheet-scroll"><table><thead><tr><th></th><th>A</th><th>B</th><th>C</th><th>D</th><th class="out">E</th><th class="out"></th></tr></thead><tbody>
<tr class="h"><th>1</th><td>Código</td><td>Faltas seguidas</td><td>Faltas em 30 dias</td><td>Semanas seguidas, mesmo dia</td><td class="out">com OU</td><td class="out">e se fosse E?</td></tr>
<tr><th>2</th><td>E-014</td><td>6</td><td>6</td><td>2</td><td class="out">VERDADEIRO</td><td class="out">FALSO</td></tr>
<tr><th>3</th><td>E-037</td><td>2</td><td>8</td><td>2</td><td class="out">VERDADEIRO</td><td class="out">FALSO</td></tr>
<tr class="hit"><th>4</th><td>E-061 (Ian)</td><td>1</td><td>4</td><td>4</td><td class="out">VERDADEIRO</td><td class="out">FALSO</td></tr>
<tr class="no"><th>5</th><td>E-083</td><td>1</td><td>1</td><td>1</td><td class="out">FALSO</td><td class="out">FALSO</td></tr>
<tr><th>6</th><td>E-102</td><td>5</td><td>9</td><td>4</td><td class="out">VERDADEIRO</td><td class="out">VERDADEIRO</td></tr>
</tbody></table></div>
<figcaption>Uma palavra muda a lista inteira. Com OU, entram quatro pessoas. Com E, sobra uma, e Ian volta a sumir.</figcaption>
</figure>

Em planilha e em código, isso é tudo o que cabe dentro de um `SE`. O difícil é que o português não avisa quando muda de ideia:

- **"Ou" tem dois sentidos.** Em "café ou chá?", espera-se um dos dois. Para o computador, OU aceita os dois juntos.
- **"E" às vezes é OU.** "Me traga quem é do diurno e do noturno" quer dizer os dois grupos. Escrito como `turno é diurno E turno é noturno`, não traz ninguém: nenhuma pessoa estuda nos dois.
- **O SE não anda de ré.** "Se faltou cinco seguidas, entra na lista" não diz que todo mundo da lista faltou cinco seguidas. Também não diz que quem não faltou cinco está bem. Ian está nas duas exceções.
- **O contrário de "todas" não é "nenhuma".** "Nem todas as escolas mandaram a frequência" quer dizer que pelo menos uma não mandou. Pode ser uma, podem ser onze.

<div data-widget="logica"></div>

Se você tropeçou em alguma, a companhia é boa. [Um grupo entrevistou sete estudantes](https://doi.org/10.1145/1404520.1404527) de computação e engenharia que tinham acabado de passar numa disciplina de circuitos digitais. Pediu que traduzissem frases do inglês para lógica. No "se… então…", ninguém acertou. São sete pessoas, não uma medida do mundo, mas eram pessoas aprovadas.

A IA também escorrega, e num lugar parecido. [Pesquisadores do Google DeepMind](https://doi.org/10.1093/pnasnexus/pgae233), parte interessada, deram os mesmos problemas de lógica a gente e a modelos de linguagem. Os dois acertaram mais quando a conclusão combinava com o que já se acredita sobre o mundo, e menos quando não combinava. Por isso, antes de aceitar uma condição escrita por um agente, vale pedir casos, e não explicação:

```
Escreva a regra em uma linha, só com E, OU e NÃO.
Mostre um caso que entra por cada parte e um que não entra por nenhuma.
Mostre o caso mais esquisito em que a regra dá um resultado que eu não esperaria.
E quando faltar informação, o que acontece?
```

E o loop? Ele vive dessa mesma frase. Uma condição diz quem entra a cada volta; outra diz quando parar. "Repita até a tabela acabar" termina. "Repita até ninguém mais faltar" pode não terminar nunca. No [capítulo 16](/ia/casos-reais/), o time descobre que escreveu a primeira e esqueceu a segunda.

## Quem mapeia processo já faz engenharia de software?

Em boa parte, sim. Quem já encheu uma parede de papel colorido para entender como um pedido anda dentro de uma organização tomou as mesmas decisões que um time de software toma. Só deu outros nomes a elas:

| No mapa do processo | Na engenharia de software | Na lista da Lia |
|---|---|---|
| Uma caixa com um verbo | **Função**: faz uma coisa e tem nome | contar as faltas |
| A seta entre duas caixas | **Dado** que passa de uma para a outra, num formato combinado | código, turno e a regra pela qual a pessoa entrou |
| O losango | **Condicional**, com E, OU e NÃO | cinco seguidas OU sete em trinta dias OU mesmo dia? |
| A seta que volta | **Loop** | toda semana, com a frequência nova |
| A raia de cada área | **Módulo**: quem cuida do quê | a escola, o time, as duplas |
| A passagem de uma raia para a outra | **Interface**; se for outro computador, API | o arquivo que a escola manda |
| "Não coube numa página" | **Fatiar** | a contagem de um lado, o registro da visita do outro |
| "Quem confere antes de sair?" | **Teste e revisão** | dez casos contados à mão; uma pessoa revisa a outra |

A regra mais útil está na primeira linha: **uma caixa, um verbo**. "Contar e avisar" são duas caixas. Mudam por motivos diferentes e dão errado de jeitos diferentes: a contagem erra a conta; o aviso erra o tom ou a hora. Separadas, dá para pedir, testar e trocar uma sem mexer na outra. E dá para dizer isso ao agente com todas as letras:

```
Separe contar de avisar.
Contar recebe a frequência da semana e devolve os códigos, cada um com a regra.
Avisar recebe um código e prepara o texto. Não envia.
```

O time da Lia vem fazendo isso desde a primeira semana, sem chamar pelo nome. Separou a regra dos dados quando escreveu a fórmula. Tirou o acordo de três conversas e pôs numa página. Deixou os nomes com a escola e trabalhou com códigos. Cada vez, alguém perguntou quem precisa saber o quê, e o corte passou ali.

Um porém: o mapa costuma dar boas funções, e nem sempre dá bons módulos. O [capítulo 10](/ia/quem-cuida-do-longo-prazo/) mostra por quê.

## Então eu não preciso aprender a programar?

É a pergunta que sempre aparece. Escrever código, provavelmente não. Ler, sim — mas ler, para mim, é saber como se lê, não necessariamente ler cada linha. Muitas vezes eu peço que a IA me explique em linguagem natural o que um trecho faz. E ler código, hoje, é em boa parte ler inglês com paciência. O processo que eu peço a qualquer turma é este: **peça em linguagem natural, deixe o agente gerar e depois entenda o que o código está fazendo.** Não entendeu um trecho? Eu também não entendo vários. Copio, colo num assistente e pergunto.

Eu [escrevi que estava aprendendo código como efeito colateral](/blog/pt/chapter-7-learning-code-as-a-side-effect/). Meu objetivo continuava sendo melhorar em produto e conseguir pedir a implementação. Mas ler a resposta me fazia querer entender o que estava acontecendo. Não precisei decidir "vou virar da área técnica" antes de começar a aprender.

Matt Pocock, que programa há anos e vende cursos de programação com IA (parte interessada, portanto), [responde parecido](https://www.youtube.com/watch?v=mU8WKII1gpk). Perguntado se alguém ainda precisa aprender uma linguagem de programação específica, disse que não: isso é a parte tática. O que vale é ler o suficiente para entender onde ficam as fronteiras entre as partes, e aprender as palavras. "São só palavras", diz ele: você aprende, pede ao agente, e o agente passa a cuidar daquilo. Ele, aliás, se formou em teatro e aprendeu a programar sozinho.

Karim Lakhani, professor da Harvard Business School que pesquisa o trabalho com IA e participa dos cursos que a escola vende sobre o assunto, conta [uma história que ouviu de Stephen Wolfram](https://www.youtube.com/watch?v=vFOnDsy58NU&t=1031s), que passou décadas criando linguagens para o computador fazer matemática, integrais inclusive. As primeiras integrais, faça à mão, para entender como a coisa funciona. As próximas cem, deixe a máquina fazer: observar mil integrais resolvidas ensina mais do que fazer à mão as próximas quarenta. Concordo, no sentido de aprender: as primeiras vezes precisam ser manuais, ou de um jeito mais clássico. Mas não vai dar para fazer muita coisa à mão. Fora da sala de aula, ninguém vai pedir que você calcule uma integral sem calculadora ou software.

Para começar a ler, cinco ideias ajudam. Todas já apareceram neste guia, quase sempre numa planilha; aqui ganham nome. No quadro da sala eu desenho as cinco na parte de baixo, voltando àquela mesma equação `f(x, y) = 3x + 2y` do [capítulo 4](/ia/como-a-maquina-aprende/):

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
				<li><strong>Código:</strong> <code>if faltas_seguidas >= 5:</code></li>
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

Com essas cinco, a maior parte dos scripts que um agente escreve deixa de ser hieróglifo. Duas miudezas ajudam na leitura: linha que começa com `#` é **comentário**, um recado para gente que o computador ignora; e **biblioteca** é um pacote de funções que outras pessoas já escreveram. Os tutoriais que eu uso em aula estão abertos no [meu GitHub](https://github.com/efremfilho/python_scripts/tree/master/tutorials) — e um bom exercício é abrir qualquer um deles em um assistente e pedir: "me explica o que está acontecendo aqui, linha por linha".

## O que o PROCV faz enquanto ninguém olha?

Se uma fórmula sozinha mostra o que é um loop, é o `PROCV`. Você entrega um código e uma tabela, e ele devolve o que está ao lado. Parece um passo só. Por dentro, ele se comporta como alguém descendo a coluna com o dedo:

<figure class="g-sheet">
<div class="g-sheet-bar"><span>E2</span><code>=PROCV("E-061";A2:C6;3;FALSO)</code></div>
<div class="g-sheet-scroll"><table><thead><tr><th></th><th>A</th><th>B</th><th>C</th><th class="out"></th></tr></thead><tbody>
<tr class="h"><th>1</th><td>Código</td><td>Escola</td><td>Turno</td><td class="out">é este?</td></tr>
<tr class="no"><th>2</th><td>E-007</td><td>escola 3</td><td>diurno</td><td class="out">não; desce</td></tr>
<tr class="no"><th>3</th><td>E-014</td><td>escola 1</td><td>diurno</td><td class="out">não; desce</td></tr>
<tr class="hit"><th>4</th><td>E-061</td><td>escola 8</td><td>noturno</td><td class="out">sim; devolve "noturno" e para</td></tr>
<tr class="skip"><th>5</th><td>E-083</td><td>escola 5</td><td>diurno</td><td class="out">nem olhou</td></tr>
<tr class="skip"><th>6</th><td>E-102</td><td>escola 3</td><td>noturno</td><td class="out">nem olhou</td></tr>
</tbody></table></div>
<figcaption>Cinco linhas ou cinco milhões, a receita é a mesma. O programa pode ter atalhos para ir mais rápido; o resultado tem de ser o de quem olhou uma por uma.</figcaption>
</figure>

```
PARA CADA linha da tabela, de cima para baixo:
    SE o código da linha é igual ao que procuro:
        devolver a coluna pedida e parar
SE a tabela acabou: devolver "não achei"   ← é o #N/D
```

As cinco ideias estão aí. A função é o `PROCV`. As variáveis são os valores entre parênteses. O loop desce as linhas, a condicional pergunta "é este?" e, se a tabela morar em outro sistema, a consulta vira uma API. Agora puxe a fórmula pela lista de visitas de amanhã, e são dois loops, um dentro do outro: para cada visita, descer a tabela.

Duas manhas do `PROCV` valem para qualquer código que um agente escreva. Se houver dois registros com o mesmo código, ele [fica com o primeiro](https://support.google.com/docs/answer/3093318?hl=pt-BR) e não conta que havia outro. E, se você esquecer o `FALSO` no fim, ele aceita um valor aproximado e pode trazer a linha errada com cara de certa. Nos dois casos, a planilha não acusa erro nenhum. Por isso vale perguntar a todo script que procura alguma coisa: o que você faz quando acha dois? E quando não acha?

## Como pedir?

No mundo de produto, o documento que descreve o que vai ser construído chama-se PRD (*product requirements document*). Você não precisa de quarenta páginas. Sete linhas dão o esqueleto — e elas são, na prática, o contexto do [capítulo 2](/ia/contexto/):

```
Problema:      adolescentes param de frequentar e a equipe só descobre semanas depois.
Quem usa:      2 duplas em campo e 1 coordenadora. Quase sempre no celular.
O que entra:   a lista semanal de frequência das 12 escolas (códigos, não nomes).
O que sai:     quem procurar nesta semana, com a regra pela qual cada pessoa entrou.
Regras:        entra quem tem 5 faltas seguidas, 7 alternadas em 30 dias
               ou 4 semanas faltando no mesmo dia.
               Ninguém é rotulado como "de risco"; a lista mostra a situação, não a pessoa.
               A decisão de procurar a família é sempre de alguém da equipe.
O que NÃO faz: não envia mensagem sozinho; não guarda endereço; não cruza com benefício social.
Deu certo se:  a lista bate com 10 casos que a equipe contou à mão.
```

As três regras são as que o time juntou na cena, uma delas trazida do [protocolo de outra rede](https://www.joinville.sc.gov.br/wp-content/uploads/2024/11/Protocolo-de-Busca-Pro-ativa-da-Educacao-Basica-de-Joinville.pdf). As linhas mais importantes, porém, são as duas últimas. Dizer o que o sistema **não** faz é onde moram a ética e a segurança. E dizer como você vai **conferir** é o que separa construir de torcer.

Os modelos de hoje aguentam pedidos bem maiores do que sete linhas, e no [capítulo 12](/ia/do-pedido-ao-aplicativo/) eu conto como transformo esse esqueleto num documento de algumas páginas. Mas, se as sete não estiverem claras, as páginas a mais só espalham a confusão. Quando a ideia ainda está verde, acrescento duas perguntas: como isso é resolvido hoje? E por que agora?

## O que diz quem pesquisa isso?

Fui conferir a minha lista com a de quem estuda o assunto. Três achados.

**A lista bate nos conceitos e fica devendo nas práticas.** Um dos referenciais mais usados para ensinar pensamento computacional ([Brennan; Resnick, 2012](http://scratched.gse.harvard.edu/ct/files/AERA2012.pdf)) separa conceitos — sequência, repetição, condicional, dados — de práticas: ir aos poucos, **testar e depurar**, reaproveitar, **abstrair e modularizar**. Condicional, loop e modularização estão no meu quadro. Testar e depurar eu não tinha escrito, e é a lacuna mais clara. Fica o acréscimo: saber pedir um teste e saber ler uma mensagem de erro.

**Ler não basta se ninguém conferir.** Quem pesquisa o ensino de programação depois da IA generativa chega perto da minha aposta: pesa menos escrever e mais ler, testar e verificar. O aviso vem junto. Sem isso, a pessoa vira "mera consumidora" do que foi gerado, na base da fé ([Denny *et al.*, 2023](https://doi.org/10.48550/arXiv.2306.02608)). E há um resultado que incomoda: observando estudantes iniciantes que programavam com IA, um grupo viu que quem teve mais dificuldade achou que tinha ido melhor do que foi, e saiu com uma ilusão de competência ([Prather *et al.*, 2024](https://doi.org/10.48550/arXiv.2405.17739)). Entender o que voltou dá uma sensação de domínio que nem sempre é domínio.

**Quem não é da área precisa justamente disto aqui.** Um estudo sobre como é programar com IA nota que quem programa sem ser da computação muitas vezes não tem o hábito de decompor um problema em subproblemas — e que usar bem um modelo que gera código exige exatamente isso ([Sarkar *et al.*, 2022](https://doi.org/10.48550/arXiv.2208.06213)).

O que a pesquisa ainda não diz: os estudos que encontrei foram feitos com estudantes de computação ou com profissionais, em tarefas curtas. Sobre quem constrói com agentes sem nunca ter programado — você, talvez — quase não há medida. E API e camadas (que abro no [capítulo 10](/ia/quem-cuida-do-longo-prazo/)), que para mim são essenciais, mal aparecem nos referenciais clássicos que consultei. Pode ser que eu esteja vendo uma coisa que a escola ainda não viu. Pode ser só deformação de quem trabalha com produto.

## O que isso tem a ver com autonomia?

Eu comecei a escrever sobre construir sem depender de time de desenvolvimento muito antes da IA generativa — anos atrás publiquei um [guia de como montar MVPs sem dev](https://github.com/efremfilho/mvp.without.dev). O que as ferramentas de pouco código prometiam, a IA generativa entregou em outra escala: hoje uma pessoa que entende de um problema consegue chegar a um produto funcionando.

Acho isso muito massa. Como escrevi quando ainda apanhava das primeiras ferramentas: [velocidade não é o diferencial, a autonomia é](/blog/pt/chapter-3-autonomy-not-speed/). Mais gente pode construir, [porque construir passou a ser em linguagem natural](/blog/pt/my-bb-digital-week-talk-on-experimentation-with-genai/).

E tem uma condição. As ferramentas democratizaram o *fazer*; o *pensar* continua sendo de cada pessoa. Quem não sabe decompor um problema pede "um app de evasão escolar" e recebe um app genérico e bonito. Quem sabe, pede o que precisa — e recebe.

Quem quer mudar alguma coisa construindo com tecnologia precisa de duas pernas: letramento em IA generativa e pensamento computacional. Uma sem a outra manca.


<div class="g-lia g-lia-diario" markdown="1">
**Diário de bordo da Lia**

- **Onde estávamos:** seis das vinte e quatro visitas passaram para depois das seis da tarde, porque a fila deixava o noturno sempre no fim. A avó do Ian contou que às sextas ele fecha o mercado do bairro. A escola já tinha avisado o Conselho Tutelar.
- **Em disputa:** achar mais gente ou atender melhor quem já foi achado? Que decisão o desenho esconde quando diz apenas "revisar"?
- **Caminhos na mesa:**
  - *Caio:* usar as três regras e mostrar por qual delas cada pessoa entrou. Ninguém some, mas trinta e sete nomes esperam.
  - *Bia:* cinco faltas seguidas e "mesmo dia da semana", sem a regra da outra rede. A fila fica menor, mas a escolha se apoia nos casos que ela conhece.
  - *Lia:* fechar o escopo com as três regras e decidir ela mesma as exceções. Cabe no prazo, mas cria uma fila que passa por uma pessoa só.
- **O que o time fez, por enquanto:** registrou o fluxo e o mini-PRD com as três regras do Caio e com as exceções passando pela Lia. "E quando você estiver em reunião?", perguntou Bia. Ficou sem resposta. Caio implementa a contagem com o agente dele; Bia, o uso no celular; Lia, as regras. Uma pessoa revisa o que a outra fez.
- **Saldo da volta:** ficaram prontos um fluxo de uma página e um mini-PRD. Custou 4 visitas.
</div>

<div class="g-box g-key g-concepts" markdown="1">

## O que vale guardar desta volta?

- **Decompor e abstrair:** separar o problema em partes e escolher o que importa para aquela tarefa.
- **Variável e função:** dar nome a um valor e a um trabalho que pode ser chamado de novo.
- **Condicional e loop:** decidir conforme uma regra e repetir uma ação. O fluxo ajuda a enxergar os dois, e o `PROCV` também.
- **Lógica:** uma regra é uma frase verdadeira ou falsa. E estreita, OU alarga, NÃO vira do avesso, e o SE não anda de ré.
- **Uma caixa, um verbo:** separar funções para pedir, testar e trocar uma de cada vez. Um bom mapa de processo já faz isso.
- **API:** uma função que mora em outro computador; pede-se por uma entrada combinada.
- **Limite e conferência:** dizer o que o sistema não faz, e como alguém vai conferir, também é desenhar.

Se a tela mostra um total errado, como essas distinções ajudam a formular um pedido melhor que "conserte tudo"?

</div>

<div class="g-project" markdown="1">

## E no seu projeto?

**A virada desta semana:** duas pessoas do projeto usam a mesma palavra para coisas diferentes. "Urgente", "atendido", "em dia": quase todo projeto tem uma.

Peça a cada uma que escreva a regra como uma condição, com E, OU e NÃO, sem falar com a outra. Dê as duas ao agente e peça dez casos: quem entra pelas duas, quem entra só por uma, quem não entra por nenhuma. Os que entram só por uma são a conversa que faltava.

Depois dela, desenhe o caminho inteiro, da entrada à entrega, em uma página, e ponha a regra combinada no losango. Que pergunta o desenho fez aparecer que a conversa não tinha feito?

</div>

<details class="g-aula" markdown="1">
<summary>Para levar para a aula</summary>

#### Para aquecer (10 min): o café em algoritmo

Cada dupla escreve o passo a passo de um café coado para quem nunca viu uma cozinha. Outra dupla executa *literalmente*, em mímica. Onde trava, falta um passo, uma decisão ou uma definição.

#### Com IA (45 min): falta serviço onde?

Vocês assessoram uma prefeitura que quer saber onde faltam serviços públicos, ou uma rede de farmácias que quer saber onde abrir uma loja. Com uma base aberta ou um serviço de mapas, montem a planilha dos estabelecimentos de uma região. No papel, antes do código: o fluxo em uma página e o mini-PRD de sete linhas. Escrevam "aqui falta serviço" como uma condição, com E, OU e NÃO, e rodem. Depois troquem um OU por um E. Que bairros entram e saem do mapa?

#### Parar (10 min): prever antes de rodar

Um grupo projeta um trecho do script que o agente fez. Antes de executar, cada pessoa escreve o que acha que vai sair. Rodem, mudem um valor, troquem o nome de uma variável em um lugar só. O que quebrou, e o que a mensagem de erro diz?

#### Defender (25 min): a mesma palavra, três regras

Ponham os mapas lado a lado. Os dados são os mesmos; as regras, não. Em que bairro os grupos discordam, e quem ganha com cada regra? **A virada:** só há dinheiro para um bairro. Alguém troca uma palavra da condição, e o bairro dessa pessoa passa a ser o primeiro. Vocês perceberiam?

#### Perguntas de discussão

- No fluxo da Lia, quem deveria decidir o número de faltas que dispara o contato? Com base em quê?
- Diga uma frase do seu dia em que "ou" significa "um dos dois" e outra em que significa "pelo menos um". O computador entenderia qual?
- "Nem todas as escolas responderam." O que dá para concluir? E o que não dá?
- O que é mais difícil de escrever no mini-PRD do seu trabalho: o que entra, as regras ou o que o sistema **não** faz? Por quê?

</details>

<div class="g-fontes" markdown="1">

#### Notas

Os trechos usados na seção de pesquisa, no original. Brennan e Resnick (2012): conceitos "sequences, loops, parallelism, events, conditionals, operators, and data"; práticas "being incremental and iterative, testing and debugging, reusing and remixing, and abstracting and modularizing". Denny *et al.* (2023, seção 4; versão final publicada em *Communications of the ACM*, 2024): "Without the skills to read, test and verify that code does what is intended, users risk becoming mere consumers of the generated content". Prather *et al.* (2024, resumo): estudo com 21 estudantes; quem teve dificuldade "thought they performed better than they did, and finished with an illusion of competence". Sarkar *et al.* (2022): "End-user programmers often lack computational thinking skills [...], such as the ability to decompose problems into subproblems [...]. However, effective use of LLMs such as Codex requires such skills."

A regra de sete faltas alternadas em trinta dias vem do protocolo de Joinville (2024), que abre o caso com cinco faltas consecutivas ou sete alternadas nesse intervalo. A de quatro semanas no mesmo dia é inventada para a história.

Matt Pocock vende cursos e ferramentas de programação com IA e divulga um curso na própria entrevista (Pocock, 2026, 1:43–1:44); é parte interessada. Trechos usados neste capítulo: a linguagem de programação como parte tática e a leitura para ver fronteiras (1:36); "são só palavras" (1:39); a formação em teatro (1:39–1:40). A história das integrais está na entrevista de Lakhani (2026, minutos 17:11 a 18:24), que também é parte interessada: preside o instituto de IA da escola e divulga os cursos dela. A história é de Stephen Wolfram; a conversa original de Wolfram não foi consultada. Traduções e paráfrases são minhas.

O comportamento do `PROCV` foi conferido na ajuda do Google (Google, [s. d.]): sem o último argumento, vale a correspondência aproximada, que pressupõe a coluna em ordem; com `FALSO`, a exata; com mais de um registro igual, volta o primeiro. O erro de "não achei" aparece como `#N/D` ou `#N/A`, conforme a planilha. A tabela que liga mapa de processo e engenharia de software é uma construção didática deste guia.

Sobre lógica: Herman *et al.* (2008) entrevistaram sete estudantes de graduação que tinham concluído, no ano anterior, uma disciplina de circuitos digitais. No resultado sobre a condicional, no original: "no subject was able to correctly translate or interpret the statement"; todos menos um reconheceram a forma "se A, então B". O mesmo artigo observa que, no inglês do dia a dia, "or" costuma excluir os dois juntos. De Lampinen *et al.* (2024) foram lidos o resumo e os resultados, na versão de acesso aberto. A tabela com os cinco casos é inventada; as três regras são as da história.

#### Referências

- BRASIL. Ministério da Educação. Conselho Nacional de Educação. Câmara de Educação Superior. **Resolução nº 5, de 14 de outubro de 2021**. Institui as Diretrizes Curriculares Nacionais do Curso de Graduação em Administração. Brasília, DF: MEC, 2021. Disponível em: <https://portal.ufrrj.br/wp-content/uploads/2016/10/rces005_21.pdf>. Acesso em: 13 nov. 2026.
- BRENNAN, Karen; RESNICK, Mitchel. **New frameworks for studying and assessing the development of computational thinking**. Trabalho apresentado na reunião anual da American Educational Research Association, Vancouver, 2012. Disponível em: <http://scratched.gse.harvard.edu/ct/files/AERA2012.pdf>. Acesso em: 24 dez. 2026.
- DENNY, Paul *et al.* **Computing education in the era of generative AI**. [*S. l.*]: arXiv, 2023. DOI: <https://doi.org/10.48550/arXiv.2306.02608>. Acesso em: 15 nov. 2026.
- GOOGLE. **PROCV**. Ajuda do Editores de Arquivos Google, [s. d.]. Disponível em: <https://support.google.com/docs/answer/3093318?hl=pt-BR>. Acesso em: 25 dez. 2026.
- HERMAN, Geoffrey L.; KACZMARCZYK, Lisa; LOUI, Michael C.; ZILLES, Craig. Proof by incomplete enumeration and other logical misconceptions. *In*: INTERNATIONAL COMPUTING EDUCATION RESEARCH WORKSHOP, 4., 2008, Sydney. **Proceedings** […]. New York: ACM, 2008. p. 59-70. DOI: <https://doi.org/10.1145/1404520.1404527>. Acesso em: 25 dez. 2026.
- JOINVILLE. Secretaria de Educação. **Protocolo de busca pró-ativa da educação básica de Joinville**. Joinville, 2024. Disponível em: <https://www.joinville.sc.gov.br/wp-content/uploads/2024/11/Protocolo-de-Busca-Pro-ativa-da-Educacao-Basica-de-Joinville.pdf>. Acesso em: 24 dez. 2026.
- LAKHANI, Karim R. **Harvard AI professor**: the people most at risk from AI aren't who you think. Entrevista ao canal Silicon Valley Girl. [*S. l.*], 30 out. 2026. 1 vídeo (52 min). Disponível em: <https://www.youtube.com/watch?v=vFOnDsy58NU>. Acesso em: 13 nov. 2026.
- LAMPINEN, Andrew K. *et al.* Language models, like humans, show content effects on reasoning tasks. **PNAS Nexus**, [*s. l.*], v. 3, n. 7, pgae233, 2024. DOI: <https://doi.org/10.1093/pnasnexus/pgae233>. Acesso em: 25 dez. 2026.
- MARANHÃO FILHO, Éfrem. **Capítulo 3: a autonomia é o diferencial, não a velocidade**. [*S. l.*]: efrem.io, 1 abr. 2025. Publicado originalmente no LinkedIn. Disponível em: <https://efrem.io/blog/pt/chapter-3-autonomy-not-speed/>. Acesso em: 17 nov. 2026.
- MARANHÃO FILHO, Éfrem. **Capítulo 7: aprendendo código como efeito secundário**. [*S. l.*]: efrem.io, 2 maio 2025. Publicado originalmente no LinkedIn. Disponível em: <https://efrem.io/blog/pt/chapter-7-learning-code-as-a-side-effect/>. Acesso em: 17 nov. 2026.
- MARANHÃO FILHO, Éfrem. **Como ensinar a usar IA criticamente? Um pedido de ajuda**. [*S. l.*]: efrem.io, 13 jul. 2026. Publicado originalmente no LinkedIn. Disponível em: <https://efrem.io/blog/pt/how-to-teach-critical-use-of-ai/>. Acesso em: 17 nov. 2026.
- MARANHÃO FILHO, Éfrem. **Do que eu abro mão no low-code, e por que isso está mudando**. [*S. l.*]: efrem.io, 13 maio 2026. Publicado originalmente no LinkedIn. Disponível em: <https://efrem.io/blog/pt/what-i-give-up-with-low-code/>. Acesso em: 17 nov. 2026.
- MARANHÃO FILHO, Éfrem. **Minha apresentação na BB Digital Week sobre experimentação com GenAI**. [*S. l.*]: efrem.io, 28 out. 2026. Publicado originalmente no LinkedIn. Disponível em: <https://efrem.io/blog/pt/my-bb-digital-week-talk-on-experimentation-with-genai/>. Acesso em: 17 nov. 2026.
- MARANHÃO FILHO, Éfrem. **mvp.without.dev**: how-to for MVPs without a need of developers. [*S. l.*], 2020. Repositório no GitHub. Disponível em: <https://github.com/efremfilho/mvp.without.dev>. Acesso em: 13 nov. 2026.
- MARANHÃO FILHO, Éfrem. **O problema é ser uma mera proxy para a IA**. [*S. l.*]: efrem.io, 15 jul. 2026. Publicado originalmente no LinkedIn. Disponível em: <https://efrem.io/blog/pt/the-problem-is-being-a-mere-proxy-for-ai/>. Acesso em: 17 nov. 2026.
- POCOCK, Matt. **How to actually code with AI**. Entrevista ao canal NetworkChuck. [*S. l.*], 20 nov. 2026. 1 vídeo (122 min). Disponível em: <https://www.youtube.com/watch?v=mU8WKII1gpk>. Acesso em: 9 dez. 2026.
- PRATHER, James *et al.* **The widening gap**: the benefits and harms of generative AI for novice programmers. [*S. l.*]: arXiv, 2024. DOI: <https://doi.org/10.48550/arXiv.2405.17739>. Acesso em: 15 nov. 2026.
- SARKAR, Advait *et al.* **What is it like to program with artificial intelligence?** [*S. l.*]: arXiv, 2022. DOI: <https://doi.org/10.48550/arXiv.2208.06213>. Acesso em: 15 nov. 2026.
- WING, Jeannette M. Computational thinking. **Communications of the ACM**, New York, v. 49, n. 3, p. 33-35, mar. 2006. DOI: <https://doi.org/10.1145/1118178.1118215>. Acesso em: 13 nov. 2026.

</div>
