---
title: "O que estamos chamando de IA?"
subtitle: "Regras, aprendizado e escolhas humanas."
description: "Regras escritas, comportamentos aprendidos e escolhas humanas. Como investigar o que um sistema faz antes de aceitar o rótulo de IA?"
lang: pt-BR
ref: what-is-ai
order: 1
part: 1
permalink: /ia/o-que-e-ia/
interactive: "quiz: regra escrita ou aprendida?"
piece: "lista de ferramentas da equipe: regra ou aprende?"
last_modified: 2026-12-25
---

<div class="g-lia" markdown="1">
**A jornada da Lia** · cena 1

Segunda-feira, sete da manhã, segunda semana de agosto. Lia tem trinta e sete nomes na tela e gente para vinte e quatro visitas na semana. São doze escolas e duas duplas em campo: Bia e mais três pessoas. Treze famílias vão esperar; a planilha não diz quais.

Às dez, na secretaria, uma fornecedora mostra "uma IA que prevê quem vai evadir". Iara quer contratar até o fim de outubro: são doze semanas, e a proposta inclui treinamento e suporte. "Vocês já têm a plataforma nacional, que é gratuita", lembra Bia. "Ela cuida do caso depois que alguém avisa", responde Iara. "Eu preciso saber de quem avisar." Caio diz que o time consegue construir. Bia pergunta quem faz as visitas enquanto isso.

Na saída, ela mostra um nome no celular. Ian, dezesseis anos, noturno. Falta toda sexta desde maio: doze faltas, nunca duas seguidas. "Ele não está na sua lista", diz a Lia. "Nem vai estar." A regra só olha cinco faltas seguidas.

À tarde, Caio pede ao agente: "monte uma planilha de acompanhamento com dados inventados". Volta com uma coluna que ninguém pediu, "grau de risco". Bia apaga e escreve por cima: "próximo contato". Depois passa para lá os trinta e sete nomes e, no pé da folha impressa, anota à caneta um que a regra não trouxe. Amanhã cedo essa folha sai para a rua. O que a IA da fornecedora veria que a regra não vê? E quem ali já tinha visto?
</div>

<figure class="g-peca">
<div class="g-peca-title">Desenho da volta <span>O que a regra vê e o que a Bia já sabia</span></div>
<div class="gp-box"><span class="gp-k">A frequência do Ian nas últimas doze semanas de aula</span><div class="gp-scroll"><table class="gp-t gp-freq"><thead><tr><th>semana</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th><th>11</th><th>12</th></tr></thead><tbody>
<tr><td class="gp-th">seg</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td></tr>
<tr><td class="gp-th">ter</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td></tr>
<tr><td class="gp-th">qua</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td></tr>
<tr><td class="gp-th">qui</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td></tr>
<tr><td class="gp-th">sex</td><td class="x">F</td><td class="x">F</td><td class="x">F</td><td class="x">F</td><td class="x">F</td><td class="x">F</td><td class="x">F</td><td class="x">F</td><td class="x">F</td><td class="x">F</td><td class="x">F</td><td class="x">F</td></tr>
</tbody></table></div><p>Doze faltas. A maior sequência é 1; a regra pede 5 seguidas.</p></div>
<div class="gp-box"><span class="gp-k">A primeira planilha, na segunda à tarde</span><div class="gp-scroll"><table class="gp-t"><thead><tr><th>Estudante</th><th>Turno</th><th>Faltas seguidas</th><th><s>Grau de risco</s> Próximo contato</th><th>Quem vai</th></tr></thead><tbody>
<tr><td>linha 1</td><td>noturno</td><td>9</td><td>visita, terça, 9h</td><td>dupla 1</td></tr>
<tr><td>linha 2</td><td>diurno</td><td>7</td><td>telefonar, terça</td><td>Lia</td></tr>
<tr><td>…</td><td></td><td></td><td></td><td></td></tr>
<tr><td>linha 37</td><td>diurno</td><td>5</td><td class="w">sem data</td><td class="w">—</td></tr>
<tr class="pen"><td>Ian, à caneta</td><td>noturno</td><td>1</td><td>?</td><td>Bia</td></tr>
</tbody></table></div></div>
<figcaption>"F" é falta. A coluna cortada é a que o agente acrescentou sem ninguém pedir. A planilha ainda é só uma planilha, e já serve amanhã cedo.</figcaption>
</figure>

Uma convenção antes de começar: neste guia, quando eu escrevo "IA" sem adjetivo, estou falando de IA generativa — os modelos que produzem texto, imagem, código. Quando for outra coisa, como o aprendizado de máquina do [capítulo 4](/ia/como-a-maquina-aprende/), eu aviso.

E um aviso sobre a palavra. Eu já vi, por dentro de uma empresa, a área de automação, que existia havia tempos, virar "área de agentes" de um dia para o outro. Valor a mais entregue: zero. Efeito no mercado: enorme. Hoje estão pondo IA em tudo, mais por pressão de mercado do que porque o produto precisa. Chegou ao ponto de software virar sinônimo de IA. Então, antes de falar de ferramenta, vale desconfiar do rótulo — e de frases como "a IA decidiu", "a IA quis", "a IA entendeu". Quem acha que a máquina *quis* alguma coisa para de procurar a pessoa que escolheu. O erro contrário também me incomoda: ninguém sai de uma aula minha dizendo que a IA é burra. É uma ferramenta, e a gente tem que saber usar.

## Dá para definir IA em duas palavras?

O curso aberto [Elements of AI](https://course.elementsofai.com/1/1) propõe olhar para **autonomia**, agir sem alguém guiar cada passo, e **adaptatividade**, ajustar o comportamento com a experiência. São duas boas perguntas para fazer a um sistema. Não são um teste universal de "tem as duas, então é IA".

A [definição da OCDE](https://doi.org/10.1787/623da898-en) admite graus diferentes de autonomia e adaptação depois que o sistema entra em uso. Há IA baseada em conhecimento e regras; há modelos treinados que ficam fixos enquanto respondem. Aprender durante o treino não é o mesmo que aprender com cada conversa.

E nenhuma dessas capacidades prova consciência, intenção ou vontade. Para quem constrói, a pergunta continua: de onde vem o comportamento que estou vendo, e o que autorizei o sistema a fazer?

## Uma calculadora é inteligente?

Uma calculadora de bolso executa operações definidas. Uma planilha pode aplicar fórmulas a milhares de linhas sem que alguém aperte uma tecla para cada conta. Fazer muitos passos automaticamente, portanto, não basta para distinguir IA.

Eu usava muito planilha para explicar isso. Com a frequência das doze escolas aberta, a regra da Lia cabe numa linha:

<figure class="g-sheet">
<div class="g-sheet-bar"><span>D2</span><code>=SE(C2&gt;=5;"procurar";"não")</code></div>
<div class="g-sheet-scroll"><table><thead><tr><th></th><th>A</th><th>B</th><th>C</th><th>D</th></tr></thead><tbody>
<tr class="h"><th>1</th><td>Estudante</td><td>Turno</td><td>Faltas seguidas</td><td>Procurar?</td></tr>
<tr><th>2</th><td>estudante 1</td><td>noturno</td><td>9</td><td>procurar</td></tr>
<tr><th>3</th><td>estudante 2</td><td>diurno</td><td>2</td><td>não</td></tr>
<tr><th>4</th><td>estudante 3</td><td>diurno</td><td>5</td><td>procurar</td></tr>
<tr class="hit"><th>5</th><td>Ian</td><td>noturno</td><td>1</td><td>não</td></tr>
</tbody></table></div>
<figcaption>Uma fórmula, repetida linha por linha. Dados inventados, como tudo na história.</figcaption>
</figure>

Caio puxa a fórmula até o fim, e a mesma pergunta se repete para cada estudante das doze escolas. Saem trinta e sete "procurar". Na linha do Ian, sai "não". A conta não errou: fez o que estava escrito. O `SE` diz quem procurar; não diz que o resto está bem. Já há aí uma condição (é cinco ou mais?) e uma repetição (de novo, para a próxima pessoa), duas das ideias de que todo software é feito. Elas voltam em cada capítulo, e o [capítulo 7](/ia/pensamento-computacional/) dá nome a todas.

A IA pode entrar nessa planilha de dois jeitos. Ela escreve a fórmula, e a planilha trabalha sozinha. Ou o pedido vai dentro da célula, `=IA("resuma a anotação da visita";E2)`, e um modelo responde a cada linha. A primeira se confere lendo a regra; a segunda, lendo cada resposta. Qual das duas você deixaria decidir quem recebe a visita?

Para começar a investigar, compare três maneiras de construir uma solução:

| | Regras criadas por pessoas | Comportamento aprendido com exemplos | IA generativa, com pedidos abertos |
|---|---|---|---|
| **Exemplo** | Avisar quando alguém chega a cinco faltas seguidas | Estimar abandono a partir de registros históricos | Pedir: "pensando nas boas práticas de busca ativa, o que você olharia nesta lista antes de cada visita?" |
| **De onde vem o comportamento** | Alguém que entende do assunto escolheu o limite e escreveu a condição | O treino ajustou relações nos dados segundo um objetivo | Também do treino, com uma massa enorme de dados e um objetivo geral; no uso, do contexto que vai no pedido |
| **O que exige antes** | Alguém que já saiba o assunto e transforme o que sabe em regra | Exemplos com o resultado conhecido e uma tarefa bem delimitada | Saber pedir, dar contexto e conferir; a tarefa não precisa estar escrita antes |
| **O que perguntar** | Por que esse limite? A conta implementa o combinado? | Que exemplos entraram? Em que situações a estimativa falha? | Isso confere com as fontes e com o caso? O pedido tinha o contexto necessário? |
| **Em uso** | Pode executar sem intervenção a cada passo | Pode usar um modelo fixo, sem novo aprendizado naquele momento | Atende pedidos que ninguém previu; o mesmo pedido pode voltar diferente |

A primeira é a mais comum. Quem cria a regra costuma ser uma pessoa especialista no assunto: alguém que viu tantos casos que desenvolveu faro. Mesmo quando a regra não é tão direta, essa pessoa diz: "eu sei a regra, é esta, pode pôr". Dizer que cinco faltas seguidas bastam é conhecimento acumulado naquele trabalho. De certo modo, ela também aprendeu com exemplos; a diferença é que a conclusão fica na cabeça dela, e a máquina só executa a regra que ela escreveu.

A segunda é o aprendizado de máquina: em vez de alguém escrever o limite, o treino ajusta o modelo a partir de exemplos, para uma tarefa delimitada.

A terceira também nasce do aprendizado, mas numa escala que muda o uso. Treinado com uma massa enorme de dados, o modelo vira uma máquina geral, e dá para pedir coisas abertas: "pense nas melhores práticas", "traga o que você acha disso". Em vez de ter de aprender tudo antes, eu posso fazer perguntas e pedidos mais inteligentes, que ela dá conta de atender. O que continua comigo é ler o que voltou e conferir.

As três maneiras podem aparecer no mesmo produto. Este quadro compara maneiras de construir, não separa toda a história da computação em "com IA" e "sem IA".

<figure class="g-board">
	<div class="g-board-title">Quadro de conceito · Onde mora cada peça <span>Do guarda-chuva da IA à escolha de engenharia</span></div>
	<div class="g-board-cols">
		<div class="g-board-box">
			<span class="g-board-kicker">1. As bonecas russas da área</span>
			<div class="g-board-ring">
				<strong>Inteligência Artificial (IA)</strong> — sistemas com graus de autonomia ou adaptação (inclui regras escritas e busca)
				<div class="g-board-ring r2">
					<strong>Aprendizado de Máquina (ML)</strong> — sistemas que ajustam parâmetros a partir de exemplos
					<div class="g-board-ring r3">
						<strong>Aprendizado Profundo (Deep Learning)</strong> — redes neurais em várias camadas
						<div class="g-board-ring r4">
							<strong>IA Generativa</strong> — modelos (como os baseados em Transformer) que geram texto, código, áudio ou imagem
						</div>
					</div>
				</div>
			</div>
		</div>
		<div class="g-board-box accent">
			<span class="g-board-kicker">2. O que entra e o que sai na bancada</span>
			<code class="g-board-math">Regra escrita:
Dados + Regra explícita  ──►  Saída</code>
			<p>Alguém escolheu o critério (ex.: <code>faltas_seguidas >= 5</code>). Se errar, inspecione a regra escrita.</p>
			<code class="g-board-math">Aprendizado (treino):
Dados + Saída esperada   ──►  Pesos (modelo)
Uso (inferência):
Dados novos + Pesos      ──►  Estimativa</code>
			<p>Se errar, investigue os exemplos do treino e o que ficou de fora das colunas.</p>
			<code class="g-board-math">IA generativa (pedido aberto):
Pedido + Contexto + Modelo geral  ──►  Texto, análise, código</code>
			<p>Ninguém escreveu a regra daquela tarefa: o pedido diz o que fazer. Se errar, confira nas fontes e veja que contexto faltou no pedido.</p>
		</div>
	</div>
	<figcaption><strong>Fontes do quadro:</strong> adaptado do diagrama de camadas das aulas de <em>Intro IA</em> do autor (Maranhão Filho, 2025), da distinção entre autonomia e adaptatividade do curso <em>Elements of AI</em> (University of Helsinki; MinnaLearn, 2018) e do marco conceitual de sistemas de IA da OCDE (OECD, 2024).</figcaption>
</figure>

<div class="g-lia g-lia-missao" markdown="1">
**Provocação:** no quiz, faça a cada item a pergunta que serve para a fornecedora e para a planilha: isso segue uma regra que alguém escreveu, ou aprendeu com dados? Como você descobriria, se ninguém contasse? E, nos dois casos, quem enxergaria o Ian?
</div>

<div data-widget="quiz-ia"></div>

## Por que essa distinção importa?

Porque ela muda a pergunta que você faz quando algo dá errado.

Numa fórmula, posso inspecionar a regra escrita. Num modelo aprendido, preciso investigar também os exemplos e o treino: nem sempre o comportamento que quero mudar corresponde a uma instrução localizada. Num modelo generalista, o treino também pesa, mas há uma alavanca a mais: o pedido e o contexto que foram junto. Mudar o pedido muda a resposta, sem mexer no modelo. E os três podem falhar por entrada errada ou por um problema na integração. É a ponte para [como o aprendizado funciona](/ia/como-a-maquina-aprende/), [de onde vem o viés](/ia/vies/) e [quem responde pelo resultado](/ia/generalista-responsavel/).

Também muda a expectativa: acertar exemplos conhecidos não prova que a solução funcionará na próxima situação. O que seria uma diferença pequena para você pode mudar muito a entrada da máquina. É isso que vale experimentar no [capítulo 4](/ia/como-a-maquina-aprende/).


## E os assistentes de conversa?

São a terceira coluna da tabela. O comportamento deles vem de aprendizado com dados, mas não de aprender de novo a cada mensagem: boa parte da adaptação aconteceu **no treino**. Na conversa, o modelo usa o que aprendeu junto com o contexto disponível; responder de outro jeito não significa que seus pesos mudaram naquele instante. Outra coisa é o produto guardar informações e trazê-las de volta depois: é memória do produto, não aprendizado do modelo. Separar essas coisas importa tanto que ganhou um capítulo inteiro, o [próximo](/ia/contexto/).

## A IA nasceu numa caixinha de conversa?

Nas minhas [introduções de IA](https://efrem.io/intro-ia/), passo pela evolução antes de abrir a ferramenta. Vale fazer o mesmo aqui. O vídeo que motivou esta retomada é [*The ENTIRE history of AI*](https://www.youtube.com/watch?v=YovHdlRN7VM), do canal Built From Nothing, que conta a história a partir de oito pesquisadores que construíram a IA moderna, com gente, apostas e frustrações. É um bom fio narrativo; os marcos abaixo seguem a ordem em que aconteceram e foram conferidos também nos trabalhos originais e em outras fontes. Não precisa decorar o elenco nem os anos. Precisa perceber que uma demonstração impressionante, uma descoberta e um produto são coisas diferentes.

Em 1950, Alan Turing começou com uma pergunta incômoda: [uma máquina pode pensar?](https://www2.cs.sfu.ca/~vaughan/teaching/415/papers/turing1950.html) Em vez de esperar um acordo sobre o significado de "pensar", propôs um jogo de imitação envolvendo perguntas e respostas por escrito. O deslocamento foi ótimo: sair da palavra e olhar para o comportamento — mesmo que conversar bem continue longe de provar consciência.

Seis anos depois, em 1956, John McCarthy organizou [um encontro de pesquisa em Dartmouth](https://home.dartmouth.edu/about/artificial-intelligence-ai-coined-dartmouth), que a própria universidade apresenta como o nascimento da área. A proposta tratava a inteligência como algo que uma máquina poderia simular, e a ambição era enorme. Nas décadas seguintes vieram promessas que não se cumpriram e períodos de retração, os chamados *invernos da IA*, retomados no vídeo: a pesquisa continuou avançando, mas a expectativa tinha corrido muito na frente da entrega.

Uma das apostas era escrever o conhecimento como regras: se acontecer isto, faça aquilo. Os sistemas especialistas pertencem a essa história; é a primeira coluna da tabela lá de cima. Outra era fazer a máquina aprender com exemplos, usando redes neurais artificiais. Na prática, uma solução hoje combina regras, aprendizado e busca — e você vai fazer escolhas assim neste guia.

Na aposta das redes neurais está [Geoffrey Hinton](https://en.wikipedia.org/wiki/Geoffrey_Hinton). Em 1986, com David Rumelhart e Ronald Williams, ele assinou o artigo que popularizou a [retropropagação](/ia/como-a-maquina-aprende/), o jeito de treinar redes de várias camadas que o capítulo 4 explica. Durante o inverno da IA, o grupo de pesquisa em que ele estava defendia as redes neurais. Pelo trabalho com aprendizado profundo, Hinton dividiu com Yoshua Bengio e Yann LeCun o Prêmio Turing de 2018; em 2024, dividiu com John Hopfield o [Nobel de Física](https://www.nobelprize.org/prizes/physics/2024/summary/), por descobertas e invenções que tornam possível o aprendizado de máquina com redes neurais artificiais. É chamado de padrinho da IA.

## O que mudou entre ganhar um jogo e aprender com exemplos?

Em 1997, o Deep Blue, da IBM, [venceu Garry Kasparov num confronto de xadrez](https://www.ibm.com/history/deep-blue) combinando busca de jogadas, avaliação de posições e muita capacidade de cálculo. Foi um marco. Não era um assistente que você podia levar para qualquer problema. A fonte aqui é a própria empresa que construiu a máquina, contando sua realização.

Em 2012, Alex Krizhevsky, Ilya Sutskever e Geoffrey Hinton, na Universidade de Toronto, mostraram [uma rede neural profunda classificando imagens](https://papers.nips.cc/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html) com um avanço importante de desempenho. A rede ficou conhecida como AlexNet. Dados, redes e placas capazes de fazer muitos cálculos em paralelo se encontraram. Em vez de alguém escrever cada regra para reconhecer uma imagem, o treino ajustava o modelo. No ano seguinte, o Google comprou a pequena empresa que os três tinham criado, e [Sutskever foi trabalhar lá](https://en.wikipedia.org/wiki/Ilya_Sutskever). O [capítulo 4](/ia/como-a-maquina-aprende/) abre essa ideia por dentro.

Em 2016, o AlphaGo, do DeepMind, laboratório de pesquisa do Google, [venceu Lee Sedol no jogo de Go](https://deepmind.google/research/alphago/) por 4 a 1, combinando redes neurais, busca e aprendizado por partidas. Algumas jogadas surpreenderam quem conhecia o jogo. O relato é do laboratório responsável, também parte interessada. O ponto para levar daqui: uma máquina pode encontrar uma solução que ninguém escreveu como regra, dentro de uma tarefa bem delimitada. Daí até "resolve qualquer coisa" tem um salto que a manchete costuma pular.

## Como isso virou algo que eu posso usar?

O passo que nos interessa agora é o [Transformer](https://arxiv.org/abs/1706.03762), apresentado em 2017 no artigo *Attention Is All You Need*: uma arquitetura que mudou como se calculam relações entre partes de um texto e facilitou o treino em paralelo. É a engrenagem do [capítulo 5](/ia/por-dentro-do-modelo/). O artigo foi escrito por oito pessoas de equipes de pesquisa do Google, não pelo DeepMind do AlphaGo, e outras equipes puderam construir sobre ele. Depois, as oito saíram do Google; o capítulo 5 conta para onde foram.

E aqui vale cuidado com a história de que o Google inventou e largou porque era caro demais. O artigo destacava **menos custo de treino** em comparação com os melhores modelos usados como referência. A empresa continuou pesquisando e, em 2019, [levou essa família de técnicas à busca](https://blog.google/products-and-platforms/products/search/search-language-understanding-bert/). Criar a tecnologia, pagar para operá-la em escala e decidir abrir um chatbot ao público são decisões diferentes.

Ao explicar a demora para lançar um chatbot amplo, [Jeff Dean fala de respostas falsas, conteúdo ofensivo e uma utilidade fora da busca que a empresa subestimou](https://www.dwarkesh.com/p/jeff-dean-and-noam-shazeer). É a versão de quem participou e continua ligado à empresa, não uma explicação sem interesse. Reduzir tudo a "achou caro e desistiu" apaga justamente a decisão de produto que vale discutir.

Uma das organizações que construíram sobre o Transformer foi a OpenAI. Ela tinha sido fundada no fim de 2015, como organização sem fins lucrativos, por um grupo que incluía [Sam Altman e Ilya Sutskever](https://en.wikipedia.org/wiki/OpenAI), o mesmo da AlexNet, que saiu do Google para ser o cientista-chefe. Em 2018, a OpenAI apresentou um modelo que combinava [duas ideias que já existiam](https://openai.com/index/language-unsupervised/): o Transformer e o pré-treino com grandes volumes de texto. No fim de 2022, [lançou o ChatGPT como uma prévia de pesquisa aberta ao uso público](https://openai.com/index/chatgpt/). O formato era conversa: pedir, ler, perguntar de novo. O lançamento não criou a IA. Tornou uma capacidade acumulada em pesquisa acessível por uma interface que muita gente conseguia usar. Para quem quer construir, essa passagem importa tanto quanto o artigo: **como fazer uma capacidade técnica chegar a alguém que tem um problema?**

Paro a linha do tempo aí. O resto é o presente — e o trabalho deste guia é ajudar você a participar dele.

<div class="g-lia g-lia-diario" markdown="1">
**Diário de bordo da Lia**

- **Em disputa:** Comprar ou construir? Quem faz as visitas enquanto o time aprende? E o que exatamente foi chamado de IA naquela reunião?
- **Caminhos na mesa:**
  - *Iara:* contratar a fornecedora até o fim de outubro. Vem com treinamento e com alguém para atender o telefone, mas também com regras que ninguém ali examinou.
  - *Caio:* construir com agentes, a partir da planilha de hoje. O time muda a regra quando quiser, mas assume a manutenção e tira horas da rua.
  - *Bia:* ficar na planilha e pedir à fornecedora uma demonstração com um caso conhecido, o do Ian. Protege as visitas de amanhã, mas adia uma possível melhora.
- **O que o time fez, por enquanto:** ficou com a planilha e com doze semanas para mostrar uma versão própria. Lia assumiu a demonstração; Iara manteve a proposta da fornecedora na mesa. Caio quis abrir um repositório antes do primeiro pedido; Bia achou que era mais uma ferramenta para aprender enquanto as visitas esperavam, e cada pessoa seguiu com os próprios arquivos.
- **Saldo da volta:** ficou pronta a planilha "próximo contato", que uma dupla usa amanhã cedo. Custou 1 visita, a da tarde em que Bia ficou no computador.
</div>

<div class="g-box g-key g-concepts" markdown="1">

## O que vale guardar desta volta?

- **Regras escritas:** alguém que entende do assunto escreve a regra, literalmente, e a máquina executa sempre do mesmo jeito.
- **Modelos que aprendem com exemplos:** o treino ajusta os pesos a partir de exemplos, para uma tarefa delimitada.
- **Modelos generalistas:** já aprenderam com uma massa enorme de exemplos; no uso, aplicam esses pesos sem mudá-los, e o pedido e o contexto dizem o que fazer.
- **Autonomia e adaptatividade:** agir sem alguém guiar cada passo não quer dizer estar sempre aprendendo. Adaptatividade é melhorar com a experiência, e o sistema pode chegar preparado: na IA generativa, essa experiência veio no treino, e na conversa a resposta se ajusta ao contexto de cada pedido sem mudar os pesos.

Como uma ferramenta pode agir sozinha e continuar seguindo a mesma regra?

</div>

<div class="g-project" markdown="1">

## E no seu projeto?

Escolha um problema que aguente dezessete capítulos. Três testes ajudam: alguém sente esse problema hoje; duas pessoas querem coisas diferentes sobre ele; e existe alguma coisa para contar, semana a semana. Fila, estoque, vaga, prazo, falta: quase toda organização tem um.

Peça uma primeira versão ainda hoje, mesmo pequena. O que veio pronto? O que dependeu de uma decisão sua? Marque onde há uma regra escrita, onde há uma resposta gerada e onde você ainda não sabe distinguir.

**A virada desta semana:** alguém mostra um produto pronto que promete resolver o mesmo problema. O que você perguntaria na demonstração, antes de perguntar o preço?

Daqui em diante, cada capítulo traz uma virada para esse mesmo problema. Se você estiver em grupo, troque "você" por "vocês": a discussão fica melhor.

</div>

<div class="g-box" markdown="1">

## E se essa primeira versão vai continuar?

Se a ideia é seguir com o projeto, antes do próximo pedido eu monto a casa dele. Foi o que fiz na primeira conversa com um amigo que está lendo este guia comigo:

1. **Um repositório privado**, com nome curto, em minúsculas e sem acento. É a pasta do projeto, com o histórico de cada mudança; o [capítulo 9](/ia/repositorio-e-memoria/) explica com calma.
2. **Um agente trabalhando a partir desse repositório**, com o modelo mais capaz que eu tiver. Ele conhece o projeto, e só o projeto; é diferente de um assistente pessoal ligado a tudo.
3. **Falar antes de escrever.** Microfone ligado, contar a situação do jeito que vier. Nessa conversa, meu amigo contava o projeto ao agente dele e eu ia complementando no mesmo agente. Funcionou muito bem.
4. **Ler o primeiro documento que volta.** O agente entendeu? Se não entendeu, dá para apagar e começar de novo.
5. **Parar e pedir crítica:** "agora pare, critique e diga o que pode dar errado". Tem gente que aperta o botão de criar e não para mais. Só essa pergunta já muda o jogo.
6. **Pedir que o agente registre as decisões numa pasta de documentos** (`docs/`): o que decidimos, o que ficou em aberto, o caminho que já tentamos. De vez em quando, chamo outro agente no mesmo repositório para criticar o que foi feito.

Qual desses passos você pularia no seu projeto, e o que perderia com isso?

</div>

<details class="g-aula" markdown="1">
<summary>Para levar para a aula</summary>

As aulas deste guia têm três tempos. **Com IA**, no computador: o problema é difícil de propósito, porque o agente faz o trabalho pesado. **Parar**, de telas fechadas: como vocês usaram, o que aceitaram, o que recusaram. **Defender**, sem tela: quem apresenta responde pelo que apresentou.

#### Com IA (35 min): três jeitos de resolver a mesma coisa

Escolham um problema que aguente o semestre. Peçam ao agente duzentos casos inventados e três soluções para eles: uma regra escrita, um modelo treinado nesses dados e um pedido aberto a um assistente, caso a caso. Rodem as três nos mesmos duzentos. Em quantos casos elas discordam?

#### Parar (10 min): quem decidiu isso?

Antes de falar, cada pessoa escreve: que decisão o agente tomou sem avisar? De onde veio o número da regra? Quem escolheu os exemplos?

#### Defender (25 min): quem deveria decidir?

Separem cinco casos em que as três discordam. Para cada um, o grupo defende qual das três deveria valer. **A virada:** uma pessoa sorteada chega vendendo uma quarta solução, pronta. A turma pergunta até descobrir o que ali é regra, o que foi aprendido e o que é promessa.

Para quem está em cálculo: o que, nesse problema, muda com o tempo? Em que unidade?

#### Perguntas de discussão

- Escolha uma tecnologia que você usou hoje antes do almoço. O que nela é regra escrita, e o que foi aprendido? Como você descobriria?
- Se um sistema é autônomo mas não adaptativo, quem responde pelos erros dele? E se for adaptativo?
- Por que dizemos "a IA decidiu" e nunca "a planilha decidiu"? O que essa escolha de palavras esconde?
- Comprar pronto ou construir? O que precisaria ser verdade para você mudar de lado?

</details>

<div class="g-fontes" markdown="1">

#### Notas

As definições originais do curso: autonomia é "a capacidade de executar tarefas em ambientes complexos sem orientação constante de quem usa"; adaptatividade é "a capacidade de melhorar o desempenho aprendendo com a experiência" (tradução minha).

A linha do tempo retoma a apresentação *Intro IA* do autor e usa o vídeo de Built From Nothing (2026) como fio narrativo, conferido com as fontes históricas: Turing (1950); encontro de Dartmouth (1956); artigo de Rumelhart, Hinton e Williams sobre retropropagação (1986); Deep Blue contra Kasparov (1997); AlexNet (2012); compra da empresa de Krizhevsky, Sutskever e Hinton pelo Google (2013); fundação da OpenAI (dezembro de 2015); AlphaGo contra Lee Sedol (março de 2016); *Attention is all you need* (2017); primeiro modelo da OpenAI com Transformer (junho de 2018); ChatGPT, lançado em 30 de novembro de 2022. Nesta seção os anos ficam no texto, porque a ordem dos acontecimentos importa. O recorte termina nesse lançamento, antes dos conflitos de direção posteriores. BERT entrou na busca do Google em 2019 (Nayak, 2019). Na entrevista de Dean e Shazeer (2025), o trecho sobre a demora para lançar um chatbot está em 2h06min–2h09min; é um relato de participantes, não prova de uma causa única. As fontes consultadas não sustentam que o Google tenha abandonado o investimento em IA por considerá-lo caro demais. Autonomia e adaptatividade são tratadas como dimensões, não como condições obrigatórias simultâneas. A OCDE (2024) distingue adaptação durante o desenvolvimento e após a entrada em uso. O quiz compara regras escritas e comportamentos aprendidos em exemplos simplificados.

A motivação do Nobel de Física de 2024, dividido com John Hopfield, está na página oficial do prêmio, em tradução livre (Nobel Prize Outreach, 2024). A página da ACM sobre o prêmio Turing não pôde ser aberta; os demais dados sobre Hinton vêm do verbete da Wikipédia em inglês (Geoffrey Hinton, 2026). O verbete diz que o artigo de 1986 popularizou a retropropagação, mas não foi o primeiro a propor a técnica, e cita Hinton atribuindo a ideia básica a Rumelhart. A compra da DNNresearch pelo Google (2013) e a saída de Sutskever para a OpenAI, no fim de 2015, vêm do verbete sobre ele (Ilya Sutskever, 2026); quem fundou a OpenAI, do verbete sobre a organização (OpenAI, 2026), que também lista Elon Musk entre os fundadores. O AlphaGo é do DeepMind; o artigo do Transformer saiu de outras equipes de pesquisa do Google. Na apresentação do primeiro modelo, a OpenAI (2018) descreve a abordagem como a combinação de transformers com pré-treino não supervisionado.

A função `=IA(...)` da planilha é um nome genérico. Planilhas on-line já trazem uma função que chama um modelo de dentro da célula; na do Google, ela se escreve `=AI()` ou `=Gemini()`, depende do plano contratado, não se atualiza sozinha quando o dado muda e não funciona dentro de outra fórmula, como um `SE` (Google, [s. d.]).

#### Referências

- BUILT FROM NOTHING. **The ENTIRE history of AI: the 8 researchers who built modern AI (and why they left)**. [*S. l.*]: YouTube, 9 nov. 2026. 1 vídeo (16 min). Disponível em: <https://www.youtube.com/watch?v=YovHdlRN7VM>. Acesso em: 15 nov. 2026.
- DARTMOUTH. **Artificial intelligence (AI) coined at Dartmouth**. [*S. l.*], [s. d.]. Disponível em: <https://home.dartmouth.edu/about/artificial-intelligence-ai-coined-dartmouth>. Acesso em: 15 nov. 2026.
- DEAN, Jeff; SHAZEER, Noam. **Jeff Dean & Noam Shazeer — 25 years at Google: from PageRank to AGI**. [*S. l.*]: Dwarkesh Podcast, 12 fev. 2025. Entrevista a Dwarkesh Patel. Transcrição. Disponível em: <https://www.dwarkesh.com/p/jeff-dean-and-noam-shazeer>. Acesso em: 15 nov. 2026.
- GEOFFREY Hinton. In: WIKIPEDIA: the free encyclopedia. [San Francisco, CA: Wikimedia Foundation, 2026]. Disponível em: <https://en.wikipedia.org/wiki/Geoffrey_Hinton>. Acesso em: 15 dez. 2026.
- GOOGLE DEEPMIND. **AlphaGo**. [*S. l.*], [s. d.]. Disponível em: <https://deepmind.google/research/alphago/>. Acesso em: 15 nov. 2026.
- GOOGLE. **Usar a função de IA no Google Planilhas**. Ajuda do Editores de Arquivos Google, [s. d.]. Disponível em: <https://support.google.com/docs/answer/15877199?hl=pt-BR>. Acesso em: 25 dez. 2026.
- IBM. **Deep Blue**. [*S. l.*], [s. d.]. Disponível em: <https://www.ibm.com/history/deep-blue>. Acesso em: 15 nov. 2026.
- ILYA Sutskever. In: WIKIPEDIA: the free encyclopedia. [San Francisco, CA: Wikimedia Foundation, 2026]. Disponível em: <https://en.wikipedia.org/wiki/Ilya_Sutskever>. Acesso em: 15 dez. 2026.
- KRIZHEVSKY, Alex; SUTSKEVER, Ilya; HINTON, Geoffrey E. ImageNet classification with deep convolutional neural networks. **Advances in Neural Information Processing Systems**, [*s. l.*], v. 25, 2012. Disponível em: <https://papers.nips.cc/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html>. Acesso em: 15 nov. 2026.
- MARANHÃO FILHO, Éfrem. **Intro IA**. [*S. l.*], [s. d.]. Apresentação de slides. Disponível em: <https://efrem.io/intro-ia/>. Acesso em: 15 nov. 2026.
- NAYAK, Pandu. **Understanding searches better than ever before**. [*S. l.*]: Google, 25 out. 2019. Disponível em: <https://blog.google/products-and-platforms/products/search/search-language-understanding-bert/>. Acesso em: 15 nov. 2026.
- NOBEL PRIZE OUTREACH. **The Nobel Prize in Physics 2024**. Estocolmo, 2024. Disponível em: <https://www.nobelprize.org/prizes/physics/2024/summary/>. Acesso em: 24 dez. 2026.
- OECD. **Explanatory memorandum on the updated OECD definition of an AI system**. Paris: OECD Publishing, 2024. (OECD Artificial Intelligence Papers, n. 8). Disponível em: <https://doi.org/10.1787/623da898-en>. Acesso em: 24 dez. 2026.
- OPENAI. **Improving language understanding with unsupervised learning**. [*S. l.*], 11 jun. 2018. Disponível em: <https://openai.com/index/language-unsupervised/>. Acesso em: 15 dez. 2026.
- OPENAI. In: WIKIPEDIA: the free encyclopedia. [San Francisco, CA: Wikimedia Foundation, 2026]. Disponível em: <https://en.wikipedia.org/wiki/OpenAI>. Acesso em: 15 dez. 2026.
- OPENAI. **Introducing ChatGPT**. [*S. l.*], 30 nov. 2022. Disponível em: <https://openai.com/index/chatgpt/>. Acesso em: 15 nov. 2026.
- TURING, A. M. Computing machinery and intelligence. **Mind**, [*s. l.*], v. 59, n. 236, p. 433–460, 1950. Disponível em: <https://www2.cs.sfu.ca/~vaughan/teaching/415/papers/turing1950.html>. Acesso em: 15 nov. 2026.
- UNIVERSITY OF HELSINKI; MINNALEARN. **Elements of AI**: how should we define AI? [*S. l.*], [2018?]. Curso on-line. Disponível em: <https://course.elementsofai.com/1/1>. Acesso em: 13 nov. 2026.
- VASWANI, Ashish *et al.* **Attention is all you need**. [*S. l.*]: arXiv, 2017. DOI: <https://doi.org/10.48550/arXiv.1706.03762>. Acesso em: 13 nov. 2026.

</div>
