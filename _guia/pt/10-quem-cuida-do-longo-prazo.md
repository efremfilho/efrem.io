---
title: "Quem cuida do longo prazo?"
subtitle: "Complexidade, camadas e módulos profundos."
description: "O agente resolve a tarefa de hoje. Cuidar de como o sistema vai mudar continua com quem constrói, mesmo sem ler cada linha."
lang: pt-BR
ref: long-term
order: 10
part: 2
permalink: /ia/quem-cuida-do-longo-prazo/
interactive: "camadas: um toque da tela aos dados"
piece: "as regras num lugar só"
last_modified: 2026-12-25
---

<div class="g-lia" markdown="1">
**A jornada da Lia** · cena 10

Recesso de outubro. Uma semana sem frequência para contar. Iara quer uma tela para a demonstração, marcada para daqui a duas semanas. Caio quer arrumar a casa. "Que casa?", pergunta Lia. "Está funcionando."

Caio faz um teste na frente de todo mundo. Pede ao agente: "suponha que a secretaria mude o limite do noturno de cinco para três; faça a mudança". Em um minuto, o agente avisa que terminou, e os dez casos de teste passam. Bia vai atrás do número com os olhos. Ainda está cinco na planilha das duplas, na página de instruções e no texto da mensagem para as escolas. Quatro lugares, um trocado.

E havia um quinto, que não estava em arquivo nenhum. Oito exceções esperavam a decisão da Lia desde a semana sete. Uma delas perdeu a vez: a escola fechou para o recesso antes da resposta. "Isso também é jeito de o sistema estar bagunçado", diz Bia. "O sistema, nesse caso, sou eu", responde Lia. Arrumar a casa ou montar a vitrine?

Na quarta, o limite já mora num arquivo só, e tudo lê de lá. Inclusive a mensagem automática, que agora explica a regra sozinha: "a partir de cinco faltas seguidas, uma dupla visita a família". Caio gosta: transparência, sem ninguém copiar nada. À tarde, ela chega às doze escolas. Bia lê duas vezes e não acha erro.

O que muda numa regra quando todo mundo passa a saber qual é?
</div>

O agente disse "pronto", e era verdade: a tarefa estava pronta. Ninguém tinha pedido que a próxima mudança continuasse fácil. É dessa parte que este capítulo trata. Ela não aparece na tela e não vem sozinha.

## Se o agente resolve a tarefa de hoje, quem cuida do longo prazo?

John Ousterhout é professor de computação em Stanford e escreveu um livro inteiro sobre a pergunta, *A Philosophy of Software Design*. Ele vende o livro, então é parte interessada, mas deixa abertos [um capítulo](https://web.stanford.edu/~ouster/cgi-bin/aposd2ndEdExtract.pdf) e as notas de uma disciplina. Numa das aulas, chamada ["Funcionar não basta"](https://web.stanford.edu/~ouster/cgi-bin/cs190-winter18/lecture.php?topic=working), ele separa dois jeitos de programar:

- **Tático:** fazer funcionar a próxima função ou o próximo conserto. Um atalho aqui, uma gambiarra ali; se sair rápido, tudo bem.
- **Estratégico:** perguntar se este sistema vai continuar fácil de mudar.

Quem lidera uma secretaria, uma organização sem fins lucrativos ou uma empresa conhece os dois: dar conta da urgência do dia e decidir como a organização vai funcionar no ano que vem.

Ele tem até um apelido para quem só faz o primeiro, muito depressa: **furacão tático**. Numa [conversa sobre IA](https://newsletter.pragmaticengineer.com/p/the-philosophy-of-software-design), o resumo de quem o entrevistou põe os agentes de programação perto dessa categoria: codificam rápido, consertam rápido e criam problema novo no caminho. A conclusão de Ousterhout é que desenhar bem o software fica mais importante, porque vai haver mais código do que nunca.

Matt Pocock, que ensina programação com IA e vende cursos e ferramentas sobre isso, também parte interessada, [explica por que a IA fica no tático](https://www.youtube.com/watch?v=mU8WKII1gpk). Não é defeito de caráter: ela é treinada e avaliada tarefa por tarefa, e um erro de estratégia só cobra a conta meses depois. Como dar nota para isso? Há ainda um detalhe que me pegou: **o código é o ambiente em que o agente trabalha**. Se cada pedido resolve o problema do dia e bagunça um pouco o resto, o ambiente piora, e o agente piora junto. Ele lembra o meme do cachorro sentado na sala em chamas: o agente segue fazendo a tarefa enquanto a casa queima. Alguém precisa manter a casa em ordem. Por enquanto, diz ele, esse alguém é você.

Quando ele conta que a parte estratégica sempre foi a que mais o interessou, eu me reconheci. É a parte que ficou comigo quando os agentes assumiram a precisão.

## O que deixa um sistema difícil de mudar?

Ousterhout chama de [**complexidade**](https://web.stanford.edu/~ouster/cgi-bin/cs190-winter18/lecture.php?topic=complexity) tudo o que, na estrutura de um sistema, torna difícil trabalhar nele. Não é o mesmo que tamanho. E quem julga é quem lê, não quem escreveu. Ela aparece de três jeitos:

| Sintoma | O que é | Na cena da Lia | O que acontece com o agente |
|---|---|---|---|
| **A mudança se espalha** | Uma decisão simples obriga a mexer em muitos lugares | O cinco morava em quatro lugares | Troca um deles e avisa que terminou |
| **É preciso saber demais** | Para mudar uma coisa, a pessoa carrega o sistema inteiro na cabeça | Só Caio sabia por que as datas quebravam | Precisa de mais contexto a cada pedido, e cada pedido custa mais |
| **Falta saber o que falta saber** | Existe uma informação necessária, e nada avisa que ela existe | Oito exceções esperavam na cabeça da Lia | Nem pergunta, porque não tem como desconfiar |

As causas, para ele, são duas. **Dependência**: mexeu aqui, tem de mexer ali. **Obscuridade**: não dá para ver como a coisa funciona, nem por que ficou assim. E a complexidade cresce aos poucos. Nenhuma gambiarra, sozinha, complica um sistema; são milhares de pequenas, e depois é difícil tirar.

Fora do código é igual. A secretaria que muda o nome de um programa e precisa corrigir o site, o formulário, o modelo de ofício e o cartaz está pagando a mesma conta. E sempre sobra um cartaz.

## Quanto vale investir nisso?

Aqui a minha ordem é outra, e prefiro mostrar a divergência a escondê-la.

Ousterhout recomenda investir um pouco o tempo todo. As notas de aula falam em 10% a 20% de esforço a mais, que se pagariam em seis a doze meses. Os dois números vêm com ponto de interrogação: são o palpite de alguém muito experiente, não uma medida. Pocock faz parecido: uma rotina automática procura, todo dia, a melhoria mais importante no código e propõe a mudança.

É uma abordagem defensável. Eu sigo outra ordem: **primeiro a coisa certa, depois da forma certa**. A forma não é o foco, e o débito eu corrijo quando ele aparece.

As duas posições dependem da mesma coisa: perceber. Quem arruma sempre precisa saber o que procurar; quem arruma quando aparece precisa reconhecer que apareceu. A tabela lá de cima serve para isso. Um pedido que tocou em seis lugares, uma explicação que só uma pessoa sabe dar, uma surpresa que ninguém tinha como prever: apareceu.

## E se a bagunça atrapalhar menos do que parece?

O que Pocock descreve faz sentido: código bagunçado, agente pior. Dois estudos foram medir, e o resultado é menos arrumado.

[Um deles](https://arxiv.org/abs/2606.21804) deu a agentes a mesma tarefa em cima de duas versões da mesma parte, uma escrita por gente e outra por agente, as duas aprovadas nos mesmos testes. Na maioria das comparações, eles acertaram menos partindo do código de agente: até treze pontos percentuais a menos. Só que as medidas clássicas de código limpo, como o tamanho e a complexidade do que foi herdado, não explicaram a diferença. [O outro](https://arxiv.org/abs/2610.14768), que apareceu no [capítulo 8](/ia/pedir-o-script/), também não achou medida desse tipo que previsse o tropeço seguinte. E ali, com os testes anteriores passando, a desvantagem sumia.

O que o primeiro encontrou, com um sinal fraco, foi outra coisa: pequenas mudanças de comportamento. A parte passou a recusar uma entrada que antes aceitava, ou a engolir um erro que antes avisava. Os testes não viram.

Seria cômodo parar aqui, porque isso combina com a minha ordem: primeiro a coisa certa, depois a forma. Mas não encerra a conversa. São sequências de duas ou três mudanças, não anos. Quem mexeu depois foi sempre um agente, nunca uma pessoa tentando entender. E olhe de novo o terceiro sintoma da tabela: um erro engolido em silêncio é uma informação necessária que nada avisa que existe. A complexidade de que Ousterhout fala está mais perto disso do que de contar linhas.

Repare também que os dois discordam. No primeiro, a desvantagem continua mesmo com os testes passando; no segundo, some. Eu não vejo problema nisso. Acho que são erros de dois tipos: os contextuais e os não contextuais. A conta que não fecha está errada em qualquer lugar, e um teste acusa. Recusar uma linha vazia pode ser um cuidado num sistema e um estrago no vizinho, que contava com ela. Esse segundo tipo só aparece para quem conhece o contexto.

Fica um pedido bom para depois de cada mudança:

```
O que esta parte aceita, recusa e faz quando dá errado?
Mostre como era antes e como ficou agora.
```

## E se eu não sei avaliar a parte técnica?

Pocock é um bom técnico: escolhe o padrão do código, as regras que o agente segue, as ferramentas que conferem o trabalho. Eu não sou. Como diz Karim Lakhani, o [custo da expertise está caindo](/ia/generalista-responsavel/), e por isso prefiro deixar com a IA as decisões técnicas em que não sou especialista; só decido quando o projeto tem um pré-requisito. Para quem está começando, vale o mesmo: não adianta tentar decidir o que você ainda não sabe avaliar.

O próprio Lakhani faz um alerta, e é justo trazê-lo. Se eu deixo a IA escolher a abordagem sem prestar atenção, ela [tende a ir para a média](https://www.youtube.com/watch?v=vFOnDsy58NU&t=709s): é um modelo estatístico, e a resposta mais provável pode não servir ao meu caso. Só que a média não me incomoda. Média, aqui, tem outro nome: conhecimento acumulado, a experiência de uso que as pessoas já conhecem. Não estou reinventando a roda onde ela não precisa ser reinventada. Quando preciso que a IA saia da média, isso vem do diálogo, do trabalho em vaivém que o [capítulo 17](/ia/generalista-responsavel/) chama de ciborgue. Lakhani dá o design como exemplo de resposta média. Design não é minha área, e digo isso com todas as letras; o que eu vejo, como quem pede, é que chegar a um design bom depende de saber pedir e de conversar bem com a IA.

Isso não dispensa ninguém da parte estratégica. Pocock resume numa palavra: **se importar**. Boa parte da programação estratégica, diz ele, é se importar um pouco mais do que a pessoa ao lado com a qualidade do que está saindo. Para mim, é o mesmo que ir virando técnico com o tempo: querer cuidar do produto e fazer o melhor. Esse caminho é real e vale a pena. Só não é pré-requisito para começar.

## O que fica mais claro depois de uma primeira tentativa?

No [roteiro de um dos meus workshops](https://efrem.io/jazida/), proponho começar por uma planilha: pedir código para analisar os dados, construir um fluxo que percorre os registros e transformar o resultado numa tela. Só depois entram modularização, comentários, testes e registros de execução. No exercício final, cada pessoa pode escolher um problema próprio ou adaptar o agente que foi apresentado.

Repare no que essa sequência põe na mesa. O gráfico, a regra que trata cada registro e a tela são partes diferentes. Se a contagem está errada, pintar o painel de outra cor não resolve. Se a regra classifica algo como arriscado, quem definiu o critério? A primeira versão dá onde apontar essas perguntas. A próxima volta pode mudar uma parte, sem pedir que o agente invente tudo de novo.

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

<div class="g-lia g-lia-missao" markdown="1">
**Provocação:** no experimento, siga um toque na tela até os dados e de volta. Depois escolha uma regra do seu projeto e conte: se ela mudasse amanhã, em quantos lugares alguém teria de mexer? Quem saberia dizer quais são?
</div>

<div data-widget="camadas"></div>

Saber disso muda a conversa com um agente ou com uma ferramenta que gera aplicativos. "Ficou feio" é pedido de frente. "Está contando errado" é pedido de regra. "Sumiu o que eu cadastrei ontem" é problema de dados. Quem aponta a camada certa resolve em uma mensagem o que levaria dez.

Pocock dá um exemplo do mesmo tipo. Quem programa pede: "corrija o deslocamento do layout na página inicial". Quem não programa precisa explicar que a página carrega e depois tudo pula de lugar. Por isso, diz ele, quem programa ainda faz produtos melhores com agentes: sabe o nome do que quer. Isso não impede ninguém de construir. É vocabulário, e vocabulário se aprende com o tempo.

## Onde eu corto?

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

Aqui entra o porém que ficou do [capítulo 7](/ia/pensamento-computacional/). O mapa do processo ajuda a achar as funções, e a tentação é fazer de cada etapa um módulo. Num [artigo de 1972](https://doi.org/10.1145/361598.361623), David Parnas dividiu o mesmo programa de dois jeitos, um seguindo o fluxograma e outro não, e concluiu que começar pelo fluxograma é quase sempre um erro. A proposta dele: liste as decisões difíceis e as que provavelmente vão mudar, e faça cada módulo esconder uma delas dos outros. Para programa pequeno, ele admite, o fluxograma serve; o problema aparece quando o sistema cresce.

O que provavelmente vai mudar na lista da Lia? O formato do arquivo que a escola manda, as regras de entrada, a ordem da fila, o texto que chega à família. São quatro decisões, cada uma com o seu módulo. As regras de entrada, por exemplo, aparecem em várias caixas do fluxo: na contagem, na revisão, na mensagem. Cortando por etapa, mudar uma regra mexe em todas. Cortando pelo que muda, mexe num lugar só. O fluxo diz em que ordem as coisas acontecem; o módulo diz quem guarda cada decisão.

Uma regra de bolso que uso com o meu time: se você precisou desenhar uma caixinha ou escrever um comentário dizendo "este pedaço faz tal coisa", aquilo deveria ser uma função ou módulo separado — senão o código vira uma tripona impossível de manter. Só que essa regra é para gente. A IA, hoje, consegue lidar com tripona.

Para os agentes, o que pesa é outra coisa: onde cortar. Toda caixa desse quadro tem uma **fronteira**: o que entra, o que sai e o que fica escondido lá dentro. A API do restaurante é a fronteira entre dois sistemas, mas toda função e todo módulo têm a sua. A contagem de faltas recebe a lista de frequência e devolve quem procurar; a tela não precisa saber como a conta é feita, e a contagem não precisa saber de que cor é o botão.

Ousterhout chama de [**módulo profundo**](https://web.stanford.edu/~ouster/cgi-bin/cs190-winter18/lecture.php?topic=modularDesign) a parte que resolve muita coisa por trás de uma entrada simples. O contrário é o **módulo raso**: aprender a usá-lo dá quase o mesmo trabalho que fazer à mão. Ele tem um nome de doença para o exagero, *classitis*: a mania de picar tudo em peças mínimas, cada uma acrescentando quase nada.

<figure class="g-board">
	<div class="g-board-title">Quadro de conceito · Raso ou profundo? <span>A mesma lista, dois cortes</span></div>
	<div class="g-board-cols">
		<div class="g-board-box bad">
			<span class="g-board-kicker">Cinco peças rasas</span>
			<code class="g-board-math">abrir_planilha()
juntar_transferencias()
contar_seguidas()
contar_mesmo_dia()
ordenar()</code>
			<ul class="g-board-list">
				<li>A tela chama as cinco, na ordem certa.</li>
				<li>Se a ordem mudar, quem chama precisa saber.</li>
				<li>O relatório e a mensagem repetem a receita.</li>
			</ul>
		</div>
		<div class="g-board-box ok">
			<span class="g-board-kicker">Uma peça profunda</span>
			<code class="g-board-math">quem_procurar(semana)</code>
			<ul class="g-board-list">
				<li>A tela pede uma coisa só.</li>
				<li>Transferência, contagem e ordem ficam lá dentro.</li>
				<li>Tela, relatório e mensagem usam a mesma entrada.</li>
			</ul>
		</div>
	</div>
	<div class="g-board-note"><strong>A pergunta para cada corte:</strong> quem precisa saber o quê, e quando? O que ninguém de fora precisa saber fica do lado de dentro.</div>
	<figcaption><strong>Fonte do quadro:</strong> exemplo deste guia, com os conceitos de módulo profundo, módulo raso e informação escondida das notas de aula de Ousterhout (2018).</figcaption>
</figure>

Isso não desmente o "uma função, um trabalho" do [capítulo 8](/ia/pedir-o-script/). As cinco continuam existindo, cada uma com o seu teste, só que do lado de dentro. O que muda é quem precisa saber que elas existem.

E o tamanho? "Não importa tanto assim", dizem as notas: partes de duzentas a duas mil linhas são aceitáveis. Importa quanto a entrada esconde. Nem todo mundo concorda. Robert C. Martin, autor de outro livro influente, *Clean Code*, prefere funções muito menores, e os dois [debateram isso por escrito](https://github.com/johnousterhout/aposd-vs-clean-code). Ambos aceitam que dá para picar demais; discordam de onde o exagero começa. O alerta de Ousterhout serve para quem trabalha com agentes: quando duas funções pequenas só fazem sentido lidas juntas, o corte não simplificou nada. Só espalhou.

Num módulo profundo, o teste confere pela entrada, sem olhar o miolo, e dá para mudar tudo lá dentro sem reescrever o teste. Com um bom teste na porta, dá até para apagar a luz do cômodo: ninguém precisa entrar lá para saber que funciona. Os agentes, diz Pocock, precisam ser empurrados o tempo todo para esse lado.

Uma pergunta ajuda a saber se o corte está bom, e ele usa para ela o nome **localidade**: quando eu mudo uma coisa, as mudanças ficam no mesmo lugar? Se trocar o limite de cinco faltas obriga a mexer na tela, no relatório e na mensagem, a regra está espalhada, e cada pedido ao agente vai custar mais e quebrar mais. Na planilha, é a diferença entre digitar o cinco em quatro fórmulas e apontar as quatro para a mesma célula.

## Quem mais lê o que você arrumou?

Esconder uma decisão tem um segundo motivo. O que fica à vista, alguém passa a usar. Uma observação de quem mantinha sistemas enormes ganhou até nome, [lei de Hyrum](https://www.hyrumslaw.com/): com gente suficiente usando um sistema, não importa o que você prometeu; tudo o que ele deixa ver vira base para o trabalho de alguém.

Ela fala de programas que dependem de programas. Com pessoas, vai mais longe. Um script que lê o cinco faz a conta. Uma pessoa que lê o cinco pode mudar o que faz para ficar no quatro. A mensagem da cena é clara, honesta e sai do lugar certo. Também é a primeira vez que as doze escolas ficam sabendo o número.

Não é argumento para esconder a regra. É uma pergunta a mais antes de publicar: quem vai ler isto, e o que essa pessoa ganha se o número ficar um a menos?

## Faço sob medida ou deixo um pouco mais geral?

Pedir uma função para cada situação ficou fácil demais. Uma para as faltas de sexta, outra para depois do feriado, outra para quem volta do recesso. No capítulo que deixou aberto, Ousterhout conta que mudou de opinião dando aula. Antes recomendava fazer sob medida; hoje acha que o excesso de especialização talvez seja a maior causa isolada de complexidade em software.

O exemplo dele é um editor de texto. Várias equipes de estudantes criaram um comando para a tecla que apaga para trás, outro para a que apaga para a frente e outro para apagar o trecho selecionado. Um só resolvia os três: `apagar(início, fim)`. Fica mais curto, e a parte que cuida do texto não precisa saber que existem teclas.

A recomendação é um meio-termo: faça só o que você precisa hoje, com uma entrada *um pouco* mais geral do que hoje. Ele sugere três perguntas:

- Qual é a entrada mais simples que cobre tudo o que preciso agora?
- Em quantas situações isto vai ser usado?
- Continua fácil de usar para o que preciso agora?

A terceira é o freio. Sem ela, o geral vira aquele formulário que serve para qualquer pedido e que ninguém consegue preencher.

Na lista da Lia, a diferença é concreta. Se cada regra for uma função própria, a de sexta-feira nasce com "sexta" escrito dentro, e alguém vai pedir outra para as segundas. Se a entrada receber a regra — *mesmo dia da semana, quatro semanas* —, a próxima é uma linha a mais no arquivo de regras.

## Como cuido disso sem ler cada linha?

Do que Ousterhout e Pocock mostram, cinco coisas cabem em qualquer projeto, mesmo para quem não escreve o código:

- **Uma língua só.** O mesmo nome para a mesma coisa na conversa, na tela, no código e no banco de dados. Pocock chama isso de a primeira coisa estratégica a fazer: um glossário que cresce a partir das partes em que você está mexendo. Uma linha marcada na lista é "contato tentado" ou "família atendida"? A pasta `docs/` do [capítulo 9](/ia/repositorio-e-memoria/) já é um lugar para guardar a resposta.
- **Decisões registradas.** O código mostra só o presente. Sem o registro do porquê, o agente repete os mesmos erros, e a obscuridade cresce.
- **Conferência determinística.** Testes e regras automáticas que avisam o agente, rápido, que ele errou. Eu quero os testes o mais determinísticos possível: uma conferência que roda do mesmo jeito toda vez e dá a mesma resposta para a mesma entrada. Pocock vai além: quando escreve um comentário numa revisão, pergunta o que mudar para nunca mais precisar escrevê-lo e, se der, transforma aquilo numa conferência automática. "Se você pode escolher entre determinismo e não determinismo, por que escolheria o segundo?"
- **Fronteiras claras.** Partes com uma entrada simples, testadas por fora.
- **Dois desenhos antes de um.** Ousterhout recomenda esboçar duas soluções diferentes e comparar antes de escrever. Com agentes, o segundo desenho custa um pedido.

Um pedido que junta tudo isso, para a próxima mudança do seu projeto:

```
Quero mudar esta regra: [a regra]. Antes de mudar, responda:
1. Em quantos lugares ela aparece hoje? Liste todos, inclusive textos e instruções.
2. Que outras partes precisam saber desta decisão, e por quê?
3. Dê dois desenhos diferentes para a mudança e diga o que cada um deixa mais difícil depois.
Depois de mudar, mostre como você conferiu que não sobrou lugar com a regra antiga.
```

Se a resposta à primeira pergunta for uma lista comprida, você já sabe por onde a casa começa a pegar fogo.

Modularizar, cada passo fazendo uma coisa só, chave que não fica exposta e versionamento: é o básico técnico que eu vejo gente de operações [pegar rápido](/blog/pt/product-led-ops-the-ops-crowd-flying-with-genai/).

<figure class="g-peca">
<div class="g-peca-title">Desenho da volta <span>Onde mora o cinco?</span></div>
<div class="gp-cols">
<div class="gp-box bad"><span class="gp-k">Antes: quatro lugares, um trocado</span><ul class="gp-list"><li class="ok">script da contagem: <strong>3</strong></li><li class="bad">planilha das duplas: <strong>5</strong></li><li class="bad">página de instruções: <strong>5</strong></li><li class="bad">mensagem para as escolas: <strong>5</strong></li></ul></div>
<div class="gp-box ok"><span class="gp-k">Depois: um lugar, quatro leitores</span><p class="gp-big">limite = 3</p><p>um arquivo de regras, lido por:</p><ul class="gp-list"><li class="ok">script da contagem</li><li class="ok">planilha das duplas</li><li class="ok">página de instruções</li><li class="ok">mensagem para as escolas, lida por <strong>doze escolas</strong></li></ul></div>
</div>
<div class="gp-cols">
<div class="gp-box bad"><span class="gp-k">Exceções, antes</span><p>8 casos esperando a Lia sair da reunião</p></div>
<div class="gp-box ok"><span class="gp-k">Exceções, depois</span><p>3 situações escritas, que qualquer dupla decide; o resto em rodízio</p></div>
</div>
<figcaption>O teste do Caio: e se o limite do noturno virasse três? O agente mudou um lugar, disse que terminou, e os dez casos de teste passaram. Repare no último leitor da lista: ele não é um arquivo.</figcaption>
</figure>

<div class="g-lia g-lia-diario" markdown="1">
**Diário de bordo da Lia**

- **Onde estávamos:** script, casos de teste, instruções e decisões foram para um repositório, depois que uma dupla visitou uma estudante já transferida. Sobre o limite de cinco faltas, ficou registrado: "não sabemos; herdamos".
- **Em disputa:** com a demonstração marcada, vale gastar tempo no que ninguém vai ver? E quem mais, além do código, faz o trabalho esperar?
- **Caminhos na mesa:**
  - *Caio:* usar o recesso e a semana seguinte para arrumar a casa inteira. A próxima mudança sai barata, mas Iara chega à demonstração sem tela.
  - *Lia:* fazer a tela agora e consertar o resto quando incomodar. Primeiro a coisa certa, depois a forma; mas ninguém marcou quando é "depois".
  - *Bia:* arrumar só o que vai mudar logo, que são o limite e as exceções. Custa menos, mas é um palpite sobre o que vai mudar.
- **O que o time fez, por enquanto:** a proposta da Bia, em três dias. O limite passou a morar num arquivo só, e a planilha, as instruções e a mensagem às escolas leem de lá. Lia escreveu três situações que qualquer dupla decide sem ela; as outras entraram num rodízio. Sobraram dois dias de recesso e a semana da volta para a tela.
- **Saldo da volta:** ficou pronto um lugar só para as regras. Custou nenhuma visita, porque não havia aula, e metade do tempo da tela.
</div>

<div class="g-box g-key g-concepts" markdown="1">

## O que vale guardar desta volta?

- **Tático e estratégico:** o agente resolve a tarefa do dia; cuidar de como o sistema vai mudar continua sendo de quem constrói.
- **Complexidade:** aparece quando a mudança se espalha, quando é preciso saber demais ou quando falta saber o que falta saber.
- **Camadas e API:** tela (frente), regras (back) e dados são partes diferentes, que conversam por entradas combinadas.
- **Fronteira e módulo profundo:** cada parte tem o que entra, o que sai e o que fica escondido; uma entrada simples pode resolver muita coisa.
- **Quem lê:** o que fica à vista vira base para o trabalho, e para a escolha, de alguém.
- **Localidade:** um bom corte faz cada mudança ficar num lugar só.
- **Comportamento:** antes de contar linhas, vale perguntar o que a parte aceita, recusa e faz quando dá errado.

Se a próxima mudança do seu projeto tocar em seis lugares, o que você pergunta ao agente antes de pedir a mudança?

</div>

<div class="g-project" markdown="1">

## E no seu projeto?

**A virada desta semana:** uma regra do projeto muda na segunda-feira, e as pessoas afetadas vão ficar sabendo qual é.

Use o pedido deste capítulo para descobrir em quantos lugares ela mora e peça dois desenhos para a mudança. Qual você escolheu, e o que ele deixou pior? Mude de verdade e confira: sobrou algum lugar com a regra antiga?

Depois faça a lista que o agente não faz: quem vai *ler* essa regra? Para cada pessoa, escreva o que ela pode passar a fazer de diferente quando souber o número. Alguma dessas mudanças melhora o indicador e piora o problema?

</div>

<details class="g-aula" markdown="1">
<summary>Para levar para a aula</summary>

#### Com IA (40 min): dois desenhos e uma segunda mudança

Escolham uma mudança no projeto, peçam ao agente dois desenhos e implementem *os dois*, cada um numa cópia. Aí chega uma segunda mudança, escolhida por outro grupo. Façam nas duas cópias e contem: quantos lugares cada desenho obrigou a tocar? O desenho que ganhou na primeira continuou ganhando?

#### Parar (10 min): o motivo dele serve para vocês?

O agente recomendou um dos dois. Que motivo deu? Esse motivo depende de alguma coisa que ele não sabia sobre o projeto?

#### Defender (30 min): a regra ficou pública

Cada grupo escreve numa folha a regra mais importante do projeto, com o número. Outro grupo tem cinco minutos para se beneficiar dela sem descumprir nada. **A virada:** quem escreveu pode mudar a regra, esconder o número ou aceitar o que viu, e defende a escolha diante de quem vai ser afetado.

Para quem está em cálculo: uma regra com corte é um degrau. Com quatro faltas, nada; com cinco, visita. Que curva vocês poriam no lugar do degrau? O que ela conserta, e o que fica mais difícil de explicar?

#### Perguntas de discussão

- Ousterhout investe um pouco o tempo todo; o autor deste guia corrige quando aparece. Em que tipo de projeto cada posição se sai pior?
- Dê um exemplo de "falta saber o que falta saber" no seu trabalho. Quem descobriu, e quanto custou?
- Conte um erro que só é erro na sua organização. Como um agente ficaria sabendo?
- Pocock diz que quem programa ainda faz produtos melhores com agentes porque sabe o nome do que quer. Na sua área, que palavras fazem esse papel?

</details>

<div class="g-fontes" markdown="1">

#### Notas

De John Ousterhout, foram lidos o trecho do livro que ele deixa aberto (prefácio, sumário e o capítulo sobre módulos mais gerais), três notas de aula da disciplina CS 190 e o debate por escrito com Robert C. Martin; o livro inteiro não foi consultado. Das notas: a definição de complexidade, os três sintomas e as duas causas (*Complexity*); tático, estratégico, o furacão tático e o investimento de 10% a 20%, que se pagaria em seis a doze meses, números que aparecem com ponto de interrogação (*Working code isn't enough*); módulo profundo, módulo raso, *classitis*, o tamanho de 200 a 2.000 linhas e a recomendação de desenhar duas vezes (*Modular design*). Do trecho do livro: o excesso de especialização como possível maior causa de complexidade (p. 39), a entrada "um pouco mais geral" (p. 40), o exemplo do editor de texto e as três perguntas. Da conversa com Gergely Orosz (2025), foi lida a página de resumo, não a gravação: a aproximação entre ferramentas de IA e o furacão tático está ali. Ousterhout vende o livro; é parte interessada.

A entrevista de Matt Pocock ao canal NetworkChuck (Pocock, 2026) é a outra fonte. Ele vende cursos e ferramentas de programação com IA e divulga um curso na própria entrevista (1:43–1:44). Trechos usados: a distinção entre tático e estratégico, que ele credita a Ousterhout, e por que a IA fica no tático (minutos 5–6); o código como ambiente do agente e a casa em chamas (7–8); a parte estratégica como a que mais o interessava (9) e como se importar (10–11); a língua comum e o glossário (14–24; "a primeira coisa estratégica" em 23–24); o registro de decisões (20–21); o comentário de revisão que vira conferência automática (41–42 e 51); módulos profundos testados por fora (55–57) e o esforço constante para levar o código até eles (1:02); localidade (1:10); quem programa pede melhor, com o exemplo do deslocamento de layout (1:11–1:12); a escolha pelo determinismo (1:25). Da entrevista de Lakhani (2026) vêm o alerta sobre a abordagem média e o design (minutos 11:49 a 14:29). Traduções e paráfrases são minhas.

O exemplo do workshop foi conferido nas páginas 27–31 e 38 de *Mão na massa com IA: criando apps e automações*. O texto descreve a proposta dos exercícios, sem afirmar resultados da turma. As ferramentas citadas nos slides foram omitidas do corpo: o exemplo enfatiza análise, fluxo, tela e revisão das partes. As cenas, a tabela aplicada à Lia e o quadro "Raso ou profundo?" são construções didáticas deste guia.

De David Parnas (1972), foi lido o artigo inteiro. O trecho usado, no original: "it is almost always incorrect to begin the decomposition of a system into modules on the basis of a flowchart. We propose instead that one begins with a list of difficult design decisions or design decisions which are likely to change. Each module is then designed to hide such a decision from the others." (p. 1058). O exemplo dele é um programa que monta um índice; a aplicação à lista da Lia é minha.

Os dois estudos sobre código de agentes foram lidos inteiros, na versão do arXiv. Patel *et al.* (2026) comparam quatro modelos em quatro conjuntos de tarefas. Em 12 das 16 comparações, partir do código de agente deu resultado pior, com queda máxima de 13,1 pontos percentuais; em quatro, deu igual ou melhor. As medidas de tamanho e complexidade do código herdado não previram a diferença. Mudança em validação de entrada ou tratamento de erro previu (razão de chances de 1,83), mas o modelo explica pouco, e só em 20,6% dos casos em que a versão do agente falhou e a de gente passou a falha foi ligada diretamente a essa mudança, por um modelo usado como juiz. Também pesou a segunda mudança ser maior. Pan *et al.* (2026) não encontraram propriedade do código que previsse o tropeço seguinte; código menos complexo apareceu ligado a mais acertos numa análise que eles chamam de exploratória. Os dois discordam num ponto: no primeiro, a desvantagem continua mesmo com os testes passando; no segundo, some. A ligação com o terceiro sintoma de Ousterhout é minha.

A lei de Hyrum, no original: "With a sufficient number of users of an API, it does not matter what you promise in the contract: all observable behaviors of your system will be depended on by somebody". Ela fala de software; a extensão para pessoas que leem uma regra é minha, assim como a separação entre erros contextuais e não contextuais.

#### Referências

- LAKHANI, Karim R. **Harvard AI professor**: the people most at risk from AI aren't who you think. Entrevista ao canal Silicon Valley Girl. [*S. l.*], 30 out. 2026. 1 vídeo (52 min). Disponível em: <https://www.youtube.com/watch?v=vFOnDsy58NU>. Acesso em: 13 nov. 2026.
- MARANHÃO FILHO, Éfrem. **Mão na massa com IA**: criando apps e automações. [*S. l.*], [s. d.]. Apresentação de slides. Disponível em: <https://efrem.io/jazida/>. Acesso em: 15 nov. 2026.
- MARANHÃO FILHO, Éfrem. **Product-Led Ops: a turma de ops que está voando com GenAI**. [*S. l.*]: efrem.io, 13 mar. 2026. Publicado originalmente no LinkedIn. Disponível em: <https://efrem.io/blog/pt/product-led-ops-the-ops-crowd-flying-with-genai/>. Acesso em: 17 nov. 2026.
- OROSZ, Gergely. The philosophy of software design: with John Ousterhout. **The Pragmatic Engineer**, [*s. l.*], 9 abr. 2025. Resumo de entrevista em áudio. Disponível em: <https://newsletter.pragmaticengineer.com/p/the-philosophy-of-software-design>. Acesso em: 24 dez. 2026.
- OUSTERHOUT, John. **A philosophy of software design**. 2. ed. Palo Alto: Yaknyam Press, 2021. ISBN 978-1-7321022-2-4. Trecho aberto pelo autor. Disponível em: <https://web.stanford.edu/~ouster/cgi-bin/aposd2ndEdExtract.pdf>. Acesso em: 24 dez. 2026.
- OUSTERHOUT, John. **CS 190**: software design studio. Notas de aula: complexity; working code isn't enough; modular design. Stanford: Stanford University, 2018. Disponível em: <https://web.stanford.edu/~ouster/cgi-bin/cs190-winter18/lecture.php?topic=complexity>. Acesso em: 24 dez. 2026.
- OUSTERHOUT, John; MARTIN, Robert C. **A philosophy of software design vs clean code**. [*S. l.*]: GitHub, 2025. Debate por escrito, set. 2024 a fev. 2025. Disponível em: <https://github.com/johnousterhout/aposd-vs-clean-code>. Acesso em: 24 dez. 2026.
- PAN, Ruwei *et al.* **Do modifications made by coding agents make subsequent software maintenance harder?** [*S. l.*]: arXiv, 2026. Disponível em: <https://arxiv.org/abs/2610.14768>. Acesso em: 25 dez. 2026.
- PARNAS, David L. On the criteria to be used in decomposing systems into modules. **Communications of the ACM**, New York, v. 15, n. 12, p. 1053-1058, dez. 1972. DOI: <https://doi.org/10.1145/361598.361623>. Acesso em: 25 dez. 2026.
- PATEL, Shaswat *et al.* **Is agent code less maintainable than human code?** [*S. l.*]: arXiv, 2026. Disponível em: <https://arxiv.org/abs/2606.21804>. Acesso em: 25 dez. 2026.
- POCOCK, Matt. **How to actually code with AI**. Entrevista ao canal NetworkChuck. [*S. l.*], 20 nov. 2026. 1 vídeo (122 min). Disponível em: <https://www.youtube.com/watch?v=mU8WKII1gpk>. Acesso em: 9 dez. 2026.
- WRIGHT, Hyrum. **Hyrum's law**. [*S. l.*], [s. d.]. Disponível em: <https://www.hyrumslaw.com/>. Acesso em: 25 dez. 2026.

</div>
