---
title: "Por que a mesma lista deu dois números?"
subtitle: "Determinismo, scripts e replicabilidade."
description: "Quando o resultado precisa seguir uma regra, vale pedir código que execute essa regra. Repetir a conta ajuda; conferir o que ela conta continua sendo seu trabalho."
lang: pt-BR
ref: deterministic
order: 8
part: 2
permalink: /ia/pedir-o-script/
interactive: "mesma pergunta, dez vezes"
piece: "o script de contagem, com dez casos de teste"
last_modified: 2026-12-25
---

<div class="g-lia" markdown="1">
**A jornada da Lia** · cena 8

Segunda de manhã, Lia pergunta ao assistente quantos nomes há na lista. Sessenta e um. Manda para Iara, que leva ao secretário às onze.

À tarde, Caio faz a mesma pergunta, com o mesmo arquivo: sessenta e seis. Pergunta de novo: sessenta e um. Maia, que tinha pedido "o número mais atual", já mandou sessenta e seis no relatório da organização dela, com cópia para o gabinete.

Caio para de pedir o número e pede o código da contagem. Bia lê a explicação que volta em português e para numa linha: "isso aqui conta matrícula ou conta gente?" Cinco estudantes tinham mudado de escola e apareciam nas duas. O assistente resolvia isso de um jeito ou de outro a cada pedido, sem avisar.

Iara liga do corredor. O secretário quer saber qual dos dois vale, e a reunião recomeça em dez minutos. Qual dos dois números estava errado, se ninguém tinha dito o que era para contar?
</div>

Numa formação, ao vivo, eu reclamei do trabalho que o agente tinha feito. Pedi uma análise de dados com a instrução de rodar código, copiei o código gerado para outro ambiente e ele refez a análise inteira, igual. Aí perguntei como os valores fora da curva tinham sido encontrados. A resposta estava no código: ele só tinha pegado os cinco maiores. Aquilo não justificava chamar os valores de fora da curva. Eu já estava achando o agente preguiçoso igual a gente. Reclamei em voz alta — e alguém da sala lembrou que o meu pedido dizia exatamente "liste os cinco maiores". Estava tudo lá, para quem quisesse ler: o critério ruim, e de quem ele era.

O código deixou o erro à vista. Só não era o erro que eu esperava encontrar. É por isso que pedir o script ajuda: posso conferir o procedimento, inclusive quando ele executa direitinho uma ideia ruim minha.

Pergunte duas vezes a mesma coisa para um assistente de IA e você pode receber duas respostas diferentes. Às vezes só muda a redação. Às vezes muda o número. Isso não é defeito: é o funcionamento normal de um sistema que, como vimos no [capítulo 5](/ia/por-dentro-do-modelo/), sorteia entre as continuações plausíveis.

Para escrever um e-mail, ótimo — variedade é bem-vinda. Para somar a planilha de reembolsos do mês, é um problema.

## Todo trabalho é do mesmo tipo?

**Probabilístico**: cada execução pode sair diferente. É o modo natural da IA generativa. Brilha onde não existe uma única resposta certa: redigir, resumir, interpretar um pedido confuso, propor alternativas, ler um documento bagunçado.

**Determinístico**: mantendo entrada, regra e condições de execução, o resultado se repete. É o que buscamos num script para somar, filtrar ou aplicar uma regra definida. Nem todo programa é assim: ele pode consultar informação que mudou ou incluir sorteio. E a própria IA é software. A distinção útil é entre gerar uma resposta e executar um procedimento que podemos inspecionar.

Eu [tentei reorganizar uma planilha de exportação em várias abas de um modelo pronto](/blog/pt/a-bazooka-to-kill-a-fly/). Dei instruções detalhadas ao agente. Às vezes a análise vinha, mas a planilha não; às vezes ele entregava só dados de exemplo. "Melhorar" o pedido chegou a piorar o resultado. Quando pedi o código para fazer a transformação, consegui a saída e fiquei com uma rotina que podia executar de novo. Ainda ficou mais técnico do que eu queria. Mas deixou de depender de uma nova tentativa de interpretar o mesmo trabalho toda vez.

É isso que procuro quando peço o script: **transformar uma regra definida num procedimento que eu consiga inspecionar, executar e reproduzir**. Uma rotina determinística, com as mesmas entradas e condições, repete o resultado. Quando a planilha do mês seguinte chegar, quero aplicar a mesma regra à entrada nova, não pedir ao agente que invente de novo como reorganizá-la. Gravei também um [vídeo sobre processos determinísticos e probabilísticos](/blog/pt/deterministic-vs-probabilistic-agentic-processes/).

Tem uma conta que ajuda a lembrar o problema. Num exemplo simplificado, se três etapas independentes precisam acertar e acertam 70%, 90% e 98% das vezes, o conjunto acerta [perto de 62%](/blog/pt/multi-agent-systems-and-compounding-errors/). Processos reais podem ter erros relacionados, então não basta multiplicar taxas soltas. Trocar uma etapa por código verificável ajuda a controlar uma fonte de variação; não transforma automaticamente aquela etapa em 100% de acerto.

## E se a IA escrevesse o código em vez da resposta?

A grande virada de usar IA "como código" em vez de "como chat" é esta. Em vez de pedir:

> Some a coluna de valores dessa planilha.

eu peço:

> Escreva um script que some a coluna de valores dessa planilha, rode e me mostre o resultado.

No primeiro caso, se o assistente apenas gerar o número como texto, não tenho uma conta para inspecionar. Ele também pode decidir usar uma ferramenta por conta própria; preciso olhar o que fez. No segundo pedido, deixo explícito o procedimento que quero conferir e reutilizar. O código pode somar perfeitamente a coluna errada. A vantagem é ter a regra à vista para localizar o erro, corrigi-lo e rodar de novo. **Replicabilidade me dá uma forma de conferir; a conferência é que permite confiar naquele uso.**

Para reproduzir uma execução, é preciso guardar também o que entrou e a versão do procedimento. Se ele consulta uma base que muda, usa sorteio ou pede nova interpretação ao modelo, não basta conservar o arquivo de código para esperar o mesmo resultado. A pergunta é: que parte foi tornada determinística e de que condições ela depende?

<div class="g-lia g-lia-missao" markdown="1">
**Provocação:** rode o experimento dez vezes. Qual parte do trabalho do time pode variar de um dia para o outro sem problema — e qual nunca pode?
</div>

<div data-widget="dado"></div>

A diferença na prática:

| | Gerar o resultado como texto | Executar um script definido |
|---|---|---|
| **Resultado** | Pode variar a cada vez | Repetível nas mesmas condições |
| **Conferência** | Conferir a afirmação e sua base | Testar a regra; revalidar quando dados ou condições mudarem |
| **Repetições** | Nova geração a cada vez | Reutilização do procedimento |
| **Auditoria** | A resposta não mostra, sozinha, como chegou ali | O código permite inspecionar o procedimento |
| **Custo e energia** | Inclui o uso do modelo | Continua havendo execução, mas pode dispensar novas chamadas ao modelo |

## Como se confere uma função?

Com uma pergunta de resposta conhecida. Na planilha são três colunas: o caso, o que deveria sair e o que saiu. Uma quarta compara: `=SE(B2=C2;"ok";"olhar")`. Isso é um **teste**. Os do time da Lia estão no desenho do fim do capítulo.

A parte menos óbvia é conseguir saber *onde* olhar. Se o script for um bloco só, o "olhar" diz que alguma coisa está errada, e mais nada. Se houver uma função que junta as matrículas da mesma pessoa, outra que conta as faltas e outra que aplica as regras, cada uma ganha a sua tabelinha, e o erro aponta para uma porta. **Uma função, um trabalho** é o "uma caixa, um verbo" do [capítulo 7](/ia/pensamento-computacional/), agora do lado de quem confere.

Uma regra com OU pede um cuidado a mais. Se a pessoa entra por uma de três regras, são pelo menos quatro casos: um que entra só pela primeira, um só pela segunda, um só pela terceira e um que não entra por nenhuma. Se todo caso de teste entra por dois motivos ao mesmo tempo, uma das regras pode estar quebrada, e ninguém nota.

## E o que funcionava ontem, continua funcionando?

A tabela de casos fica guardada com o script. Imagine que a secretaria peça para não contar falta com atestado. O agente muda a conta, confere o caso novo e avisa que terminou. Aí alguém roda a tabela inteira:

<figure class="g-sheet is-text">
<div class="g-sheet-bar"><span>E5</span><code>=SE(B5=D5;"ok";"olhar")</code></div>
<div class="g-sheet-scroll"><table><thead><tr><th></th><th>A</th><th>B</th><th>C</th><th>D</th><th>E</th></tr></thead><tbody>
<tr class="h"><th>1</th><td>Caso</td><td>Tem de sair</td><td>Ontem</td><td>Hoje</td><td>Confere</td></tr>
<tr class=""><th>2</th><td>4 seguidas</td><td>não</td><td>não</td><td>não</td><td>ok</td></tr>
<tr class=""><th>3</th><td>5 seguidas</td><td>entra</td><td>entra</td><td>entra</td><td>ok</td></tr>
<tr class=""><th>4</th><td>mudou de escola</td><td>1 vez</td><td>1 vez</td><td>1 vez</td><td>ok</td></tr>
<tr class="miss"><th>5</th><td>4 sextas (Ian)</td><td>entra</td><td>entra</td><td>não</td><td>olhar</td></tr>
<tr class="hit"><th>6</th><td>5, uma com atestado</td><td>não</td><td>entra</td><td>não</td><td>ok</td></tr>
</tbody></table></div>
<figcaption>O caso novo, na última linha, passou. O do Ian, que passava ontem, parou. Quem só confere o pedido de hoje comemora.</figcaption>
</figure>

Rodar tudo de novo depois de cada mudança, e não só o que foi pedido, tem nome: **teste de regressão**. Com agentes pesa mais, porque eles mudam muito, depressa, e cada mudança parte da anterior. [Um estudo](https://arxiv.org/abs/2610.14768) pôs agentes para fazer três mudanças seguidas no mesmo código. Quando o ponto de partida já falhava em algum teste anterior, só 1,9% das tarefas terminava com tudo passando: quem vinha depois quase nunca consertava o que tinha herdado. Quando o ponto de partida passava em todos, não se mediu desvantagem em relação a partir de código escrito por gente.

E nem toda falha herdada é coisa que quebrou. Muitas vezes é uma tarefa anterior que nunca ficou certa, e ninguém percebeu. Por isso o pedido tem um antes e um depois:

```
Antes de mudar: rode todos os casos e me mostre. Se algum já falha, pare e me avise.
Faça a mudança.
Depois: rode todos de novo, mais o caso novo.
Se algum que passava parou de passar, conserte antes de seguir.
Não mude um caso antigo para ele passar. Se achar que o caso está errado, me pergunte.
```

Erro novo vira linha nova na tabela. É assim que cresce o script de auditoria do [capítulo 9](/ia/repositorio-e-memoria/). E a tabela só enxerga o que alguém escreveu nela: no [capítulo 10](/ia/quem-cuida-do-longo-prazo/), os dez casos passam, e a mudança ficou pela metade.

## O gráfico é a entrega ou a primeira pergunta?

Em [outro exercício que propus](https://efrem.io/panorama/), a turma recebe uma planilha de contratos, pede código para uma análise e usa a base para construir um painel. Um gráfico da situação dos contratos já oferece uma primeira coisa para olhar. O roteiro do exercício chega até a tela; o uso abre outras perguntas.

Que decisão esse gráfico ajuda a tomar? Se chegar outra planilha, você consegue refazer a análise com o mesmo critério? Onde ficou o código que produziu os números? Guardar a rotina permite voltar ao procedimento quando a nova entrada trouxer uma surpresa. E talvez a decisão peça um aviso ou uma lista de tarefas, em vez do painel que parecia tão interessante no começo.

## Onde eu uso isso?

- **Remover o fundo de uma imagem.** Eu poderia pedir para um modelo de imagem "redesenhar sem o fundo" e torcer para ele não mexer no resto. Prefiro pedir um script que recorta o fundo: o que não é fundo fica intocado, pixel por pixel.
- **Análise de dados.** Quando peço mediana de tempo parado por etapa de um processo, não quero que o modelo "ache" a mediana. Quero o código em Python que calcula, os gráficos que esse código gera e o arquivo salvo no projeto para rodar de novo mês que vem.
- **Rotinas.** Tarefas que se repetem viram scripts guardados em uma pasta de *runbooks* no repositório. Na próxima vez, o agente não reinventa: ele roda o que já existe.

Isso é o oposto de precisar saber programar. Eu não escrevo esses scripts — eu descrevo o que preciso, leio o que foi feito e confiro o resultado. O que mudou é que a expertise agora chega em um formato que eu consigo ler: o agente explica, em português, o que o script faz e por quê. Saber que essa opção existe muda o que você pede. Falei sobre perder o medo disso em [Pessoas de produto, não tenham medo de um script](/blog/pt/product-people-dont-be-afraid-of-a-script/).

Além daquela análise em aula, houve um projeto em que pedir o código mudou o que eu conseguia mostrar.

Num projeto para uma área de conformidade, o modelo lia a norma inteira. Na hora de aplicar, eu não aceitava o raciocínio dele: mandava gerar a regra em código — se sai de tal estado para tal estado, o tributo é este — e executar. A resposta em texto podia ser maravilhosa. Eu precisava mostrar como se chegou a ela.

## Que perguntas eu deixava de fazer porque dava trabalho?

Havia uma pergunta de negócio simples de fazer e trabalhosa de responder: *em que etapa do processo as propostas ficam mais tempo paradas?* Fiz a pergunta em português e pedi que o agente escrevesse e rodasse o código. Recebi a média e a mediana por etapa nos últimos três meses, os problemas encontrados nos dados, mapas de calor mostrando em que dias da semana faltava e sobrava gente para atender, a taxa de faltas — e o script em Python que gerou tudo, salvo no projeto.

Eu não escrevi uma linha daquele código, e esse era o tipo de análise que antes ficava para "quando sobrar tempo". Custou uma conversa. O efeito mais forte não é a economia: é que **eu parei de adiar perguntas**. Quando perguntar custa pouco, a gente pergunta mais — e ganha mais oportunidades de conferir as próprias interpretações.

## Como decidir?

Três perguntas ajudam a separar os trabalhos:

1. **Tenho uma regra definida para calcular, transformar ou conferir?** Vale pedir um script que a execute e permita conferir como executou.
2. **Vou aplicar a mesma regra a outras entradas?** Guarde a rotina, um exemplo de entrada e o resultado esperado. É o que permite repetir sem redescobrir o processo.
3. **O que falta é uma informação ou uma decisão?** Um prazo pode estar num contrato; escolher que problema atacar pode pedir conversa. Ter uma resposta correta para descobrir não transforma toda pergunta em tarefa de programação.

Muitas tarefas misturam as duas coisas: o modelo interpreta o pedido ou um documento; o código executa as regras definidas. Quando o resultado divergir, essa separação ajuda a investigar: mudou a entrada, mudou a regra, mudou o ambiente ou entrou uma nova interpretação?

## E num produto de verdade, quanto é IA?

Menos do que parece. Num produto de seguros que ajudei a construir, a análise de crédito era um planilhão que passava de mão em mão por e-mail. Hoje a pessoa manda os documentos, o processo busca o que falta, faz as contas e devolve a planilha preenchida. Quem analisava do zero agora revisa.

Ali só tem uma pecinha que é IA: ler o balanço e o demonstrativo de resultados, dizendo que conta é ativo e que conta é passivo — trabalho de formiga, que chega cada vez num formato. O resto é código, código, código. É exatidão; eu não quero ninguém sendo criativo ali.

A maioria tenta o contrário: criar um robô que conversa e resolve tudo. É encantador. No volume, é muito ruim. Eu prefiro pôr a IA dentro do processo, só no ponto em que ela é boa.

Nos projetos que construo, esse desenho costuma seguir quatro etapas:

1. **Buscar e preparar os dados em código:** consultar as fontes, juntar as tabelas e limpar o que chegou, de forma determinística.
2. **Passar a régua determinística antes:** tudo o que já tem regra exata (datas, limites, campos obrigatórios) é filtrado por script, sem gastar token.
3. **Chamar a IA só onde há ambiguidade:** ler um documento que chega cada vez num formato, classificar um texto aberto ou desambiguar dois registros parecidos.
4. **Conferir o resultado com código e entregar para decisão humana:** o sistema valida se a saída da IA respeita o formato e os limites do negócio antes de mostrar na tela para quem aprova.

<figure class="g-board">
	<div class="g-board-title">Quadro de arquitetura · O sanduíche híbrido <span>Código cercando a IA onde a conta não pode variar</span></div>
	<div class="g-board-flow">
		<div class="g-board-step"><strong>1. [Código] Coleta</strong>Busca nas APIs, junta tabelas e limpa formatos</div>
		<div class="g-board-step"><strong>2. [Código] Régua fixa</strong>Filtra e soma o que tem critério exato (zero token)</div>
		<div class="g-board-step"><strong>3. [IA] Ambiguidade</strong>Lê texto aberto, balanço fora de padrão ou caso cinzento</div>
		<div class="g-board-step"><strong>4. [Código + Gente] Trava</strong>Script audita o retorno da IA e entrega para revisão humana</div>
	</div>
	<div class="g-board-note">
		<strong>Por que funciona no volume:</strong> se 80% dos casos forem resolvidos na etapa 2 por regra determinística, você só paga token, latência e revisão de ambiguidade nos 20% que realmente precisam de interpretação.
	</div>
	<figcaption><strong>Fonte do quadro:</strong> arquitetura de processos híbridos em produção do autor (Maranhão Filho, <em>Pessoas de produto, não tenham medo de um script</em>, 2025).</figcaption>
</figure>

<figure class="g-peca">
<div class="g-peca-title">Desenho da volta <span>De onde saíram o 61 e o 66</span></div>
<div class="gp-scroll"><table class="gp-t"><thead><tr><th>Quem está no arquivo</th><th>Contando matrículas</th><th>Contando pessoas</th></tr></thead><tbody>
<tr><td>5 estudantes que mudaram de escola, nas duas</td><td>10</td><td>5</td></tr>
<tr><td>56 estudantes que não mudaram</td><td>56</td><td>56</td></tr>
<tr class="new"><td><strong>Total</strong></td><td class="x"><strong>66</strong></td><td class="g"><strong>61</strong></td></tr>
</tbody></table></div>
<div class="gp-scroll"><table class="gp-t"><thead><tr><th>Caso de teste</th><th>O script tem de responder</th></tr></thead><tbody>
<tr><td>4 faltas seguidas</td><td>não entra</td></tr>
<tr><td>5 faltas seguidas</td><td>entra</td></tr>
<tr><td>mudou de escola e aparece em duas</td><td>entra uma vez, na escola atual</td></tr>
<tr><td>faltou nas 4 últimas sextas (o Ian)</td><td>entra, pela regra do mesmo dia</td></tr>
<tr><td>… e mais seis</td><td>contados à mão pela Bia</td></tr>
</tbody></table></div>
<figcaption>As duas contas estão certas para perguntas diferentes. Os dez casos existem para que a pergunta não mude sem alguém perceber.</figcaption>
</figure>

<div class="g-lia g-lia-diario" markdown="1">
**Diário de bordo da Lia**

- **Onde estávamos:** o time desenhou o fluxo e escreveu o mini-PRD. A lista passou a usar três regras e foi de trinta e sete para sessenta e um nomes, agora com Ian; as visitas continuam vinte e quatro por semana. As exceções passam pela Lia.
- **Em disputa:** o que significa contar uma pessoa nessa lista? Quem decide isso antes de discutir qual conta está certa?
- **Caminhos na mesa:**
  - *Caio:* pedir o script e testar com casos conhecidos. Dá uma conta que se repete, mas ela sai errada do mesmo jeito toda vez se a regra estiver errada.
  - *Bia:* contar à mão agora e responder ao secretário ainda hoje. Atende à urgência, mas toma a tarde e não resolve a próxima segunda.
  - *Lia:* tirar o número do relatório até fechar a definição. Evita sustentar uma certeza falsa, mas deixa Iara de mãos vazias no corredor.
- **O que o time fez, por enquanto:** avisou que o número estava em revisão e ficou com o script. Bia montou dez casos para testar, com uma transferência e com o Ian. Lia registrou a definição: conta pessoa, na escola atual. Dá sessenta e um. A correção chegou depois da reunião, e o relatório da Maia já tinha saído com sessenta e seis.
- **Saldo da volta:** ficou pronto um script com dez casos de teste. Custou 3 visitas.
</div>

<div class="g-box g-key g-concepts" markdown="1">

## O que vale guardar desta volta?

- **Geração e procedimento:** pedir uma resposta e pedir uma rotina executável dão formas diferentes de conferir o trabalho.
- **Determinismo:** a mesma entrada, regra e condições produzem o mesmo resultado numa rotina determinística.
- **Replicabilidade e correção:** guardar entrada e versão permite reproduzir e investigar. Repetir uma conta não prova que o critério escolhido era adequado.
- **Regressão:** depois de cada mudança, rodar todos os casos, inclusive os antigos, mostra se o conserto de hoje quebrou o de ontem.

Se o script repete perfeitamente a soma da coluna errada, o que você ganhou — e o que ainda falta fazer?

</div>

<div class="g-project" markdown="1">

## E no seu projeto?

**A virada desta semana:** duas pessoas pedem o mesmo número, em horas diferentes, e recebem dois valores. As duas já passaram adiante.

Escolha o número mais importante do projeto e escreva a definição em uma linha: o que conta, o que não conta, de quando é. Peça o script e monte dez casos à mão, começando pelos estranhos: o repetido, o vazio, o que mudou no meio do caminho.

Rode hoje e amanhã. Depois conte a alguém que o número anterior estava errado. O que essa pessoa já tinha feito com ele?

</div>

<details class="g-aula" markdown="1">
<summary>Para levar para a aula</summary>

#### Com IA (40 min): quebrem o script do outro grupo

Primeiro, a turma inteira cola a mesma tabela em um assistente e pede a média de uma coluna, sem falar em código. Anotem no quadro o que voltou. Depois, cada grupo faz um script para um número do projeto, com a definição em uma linha e dez casos de teste. Troquem. Peçam ao agente trinta casos difíceis para quebrar o script que receberam e escolham os três em que ele faz exatamente o que está escrito e, mesmo assim, o número está errado.

#### Parar (10 min): quantos dos trinta prestavam?

Como vocês souberam quais casos eram bons, se não leram o código? O agente que escreveu o script também escreveu os testes dele? Isso muda alguma coisa?

#### Defender (20 min): dez minutos no corredor

O secretário está no corredor, a reunião recomeça em dez minutos, e há dois números circulando. Cada grupo diz *uma* frase, e a turma pergunta. **A virada:** o número errado já saiu no jornal, e é melhor para vocês do que o certo.

#### Perguntas de discussão

- Liste cinco tarefas do seu trabalho. Quais têm uma única resposta certa?
- Um parecer jurídico é determinístico ou probabilístico? E o cálculo do prazo dentro dele?
- Se você não sabe ler o script, como confere que ele está certo?
- O agente mudou o caso de teste para ele passar. Isso é erro, trapaça ou obediência?

</details>

<div class="g-fontes" markdown="1">

#### Notas

O exercício da planilha de contratos está na página 21 de *Panorama da IA*. A apresentação propõe gerar código para analisar um arquivo e construir um painel a partir da base. As perguntas sobre repetição, critério e uso são o desdobramento didático neste guia, não um relato de resultados obtidos pela turma.

Pan *et al.* (2026), lido inteiro na versão do arXiv, usa 100 sequências de três mudanças em 50 repositórios de Python, com cinco sistemas de agentes e dois modelos. Das 1.996 tarefas seguintes, 1.349 partiam de código que já falhava em algum teste anterior; só 1,9% delas terminou com todos os testes passando, contra 23,7% quando as mesmas tarefas partiam do código escrito por gente. Nas que partiam de código sem falhas, a diferença foi de +2,7 pontos a favor do código do agente, com intervalo de −0,5 a +6,1. Os testes ficavam escondidos dos agentes. Dizer que muitas das falhas herdadas vêm de tarefas que nunca ficaram certas é leitura minha dos números: em 28% delas, o agente nem tinha produzido uma mudança válida. O caso do atestado é inventado.

#### Referências

- MARANHÃO FILHO, Éfrem. **Multiagentes e a conta dos erros que se acumulam**. [*S. l.*]: efrem.io, 2 jan. 2025. Publicado originalmente no LinkedIn. Disponível em: <https://efrem.io/blog/pt/multi-agent-systems-and-compounding-errors/>. Acesso em: 17 nov. 2026.
- MARANHÃO FILHO, Éfrem. **Panorama da IA**. [*S. l.*], [s. d.]. Apresentação de slides. Disponível em: <https://efrem.io/panorama/>. Acesso em: 15 nov. 2026.
- MARANHÃO FILHO, Éfrem. **Pessoas de produto: não tenham medo de um script**. [*S. l.*]: efrem.io, 15 jan. 2025. Publicado originalmente no LinkedIn. Disponível em: <https://efrem.io/blog/pt/product-people-dont-be-afraid-of-a-script/>. Acesso em: 17 nov. 2026.
- MARANHÃO FILHO, Éfrem. **Quando usei uma bazuca para matar uma mosca**. [*S. l.*]: efrem.io, 4 dez. 2025. Publicado originalmente no LinkedIn. Disponível em: <https://efrem.io/blog/pt/a-bazooka-to-kill-a-fly/>. Acesso em: 17 nov. 2026.
- MARANHÃO FILHO, Éfrem. **Testando um formato novo: processos agênticos determinísticos e probabilísticos**. [*S. l.*]: efrem.io, 28 out. 2025. Publicado originalmente no LinkedIn. Disponível em: <https://efrem.io/blog/pt/deterministic-vs-probabilistic-agentic-processes/>. Acesso em: 17 nov. 2026.
- PAN, Ruwei *et al.* **Do modifications made by coding agents make subsequent software maintenance harder?** [*S. l.*]: arXiv, 2026. Disponível em: <https://arxiv.org/abs/2610.14768>. Acesso em: 25 dez. 2026.

</div>
