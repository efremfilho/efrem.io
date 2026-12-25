---
title: "Foi isso mesmo que a pessoa disse?"
subtitle: "Voz, imagem, vídeo e fidelidade ao registro."
description: "Áudio vira texto, foto vira tabela, texto vira imagem. O que se ganha, o que pode sair errado sem ninguém perceber — e de quem é a voz?"
lang: pt-BR
ref: multimodal
order: 14
part: 3
permalink: /ia/alem-do-texto/
interactive: "quatro conversões e o que perguntar a cada uma"
piece: "a regra do que pode ser gravado e por quanto tempo fica guardado"
last_modified: 2026-12-25
---

<div class="g-lia" markdown="1">
**A jornada da Lia** · cena 14

Semana catorze. Das dez famílias do teste, quatro viram o vídeo e oito ouviram o áudio. Bia gosta da ideia e aplica nela mesma: em vez de preencher formulário, grava as próprias notas no carro, entre uma porta e outra. Lia pede a um agente a transcrição e um resumo por família.

Na nota, Bia diz: "a mãe acha que talvez ela volte na segunda, se a creche abrir". O resumo diz: "retorno confirmado para segunda". No aplicativo, o caso aparece resolvido, e a família sai da fila. Na quinta seguinte, a escola liga: a estudante não apareceu, e ninguém tinha ido saber por quê.

Caio volta aos áudios atrás de outros "talvez" e para num que não é de família. É uma professora, no celular da Bia: "eu marco presença no quinto dia. Senão vira visita, vira Conselho, e essa mãe já tem problema demais". O resumo daquele áudio diz: "escola relata melhora na frequência".

Ele abre a contagem. A regra das cinco faltas, que achava trinta e sete nomes em setembro, acha dezenove. As outras duas regras pegam parte do resto, uma ou duas semanas mais tarde. O total de faltas da rede quase não mudou. O que mudou foi a mensagem do recesso, a que ensinou às doze escolas qual número evitar.

A professora falou em confiança. O que se faz com o que se ouviu: corrige a conta, muda a regra ou protege quem contou?
</div>

Por muito tempo eu só consegui usar IA generativa profissionalmente com texto — cheguei a [perguntar em público se estava perdendo alguma coisa](/blog/pt/am-i-missing-out-on-multimodal-ai/). Hoje [gravo conversas para pensar depois](/blog/pt/recording-calls-to-think-with-claude/). Falar com a máquina, para mim, depende do momento do trabalho. [Passei a falar bem mais com agentes](/blog/pt/coding-agents-are-becoming-a-commodity/) e fui encontrando meu processo multimodal: falo para fazer *brainstorm*, e paro para escrever quando preciso pensar antes de enviar — principalmente em revisões. A máquina passou a aceitar o mundo no formato em que ele acontece. O uso que mais me serve é dos mais simples: compartilho a tela com um assistente de voz e peço que me guie numa configuração que eu não domino. "Clique no menu da esquerda. Está vendo o botão à direita?" É um suporte técnico que enxerga o que eu estou enxergando.

Isso tem nome — modelos **multimodais** — e levanta uma pergunta antes de qualquer outra.

## O que muda quando a entrada não é texto?

Uma imagem pode ser representada como uma grade de números ([capítulo 4](/ia/como-a-maquina-aprende/)); um áudio, como medidas da onda sonora. Isso permite levar os materiais à computação. Não quer dizer que toda ferramenta use a mesma engrenagem para tudo.

Há sistemas de transcrição treinados para [prever texto a partir de áudio](https://arxiv.org/abs/2212.04356). Há geradores de imagem que [aprendem a remover ruído em etapas](https://arxiv.org/abs/2006.11239): pense numa imagem surgindo de um chuvisco, uma analogia para o processo, não uma fotografia escondida lá dentro. Não precisa dominar essas contas para usar; precisa perceber que pedir uma transcrição, ler uma imagem e gerar outra imagem são tarefas diferentes.

A pergunta prática continua: o que foi capturado do original e o que foi acrescentado ou interpretado? O [capítulo 5](/ia/por-dentro-do-modelo/) ajuda a desconfiar da fluência; ela também não prova fidelidade quando a entrada é voz ou imagem.

<div class="g-lia g-lia-missao" markdown="1">
**Provocação:** antes de abrir cada aba, responda: se a transcrição de uma visita trouxer uma frase que ninguém disse, quem vai perceber — e quando?
</div>

<div data-widget="tabs" data-title="Quatro conversões e o que perguntar a cada uma" data-sub="Clique em cada aba. Em todas, a última linha é uma pergunta, não uma resposta." markdown="1">

#### Voz → texto

**O que se ganha.** O relato de uma visita, a reunião, a aula: tudo vira texto pesquisável, que pode ser resumido e comparado.

**Onde costuma errar.** Nomes próprios, números, sotaques, falas sobrepostas. E um erro mais estranho: trechos de silêncio ou ruído podem virar frases inteiras que ninguém disse. [Um estudo](https://arxiv.org/abs/2402.08021) com um sistema de transcrição muito usado encontrou frases inventadas em cerca de 1% das gravações, mais vezes em falas com pausas longas. Eu mesmo já recebi uma transcrição que terminava com um [crédito de legendagem que eu nunca ditei](/blog/pt/a-speech-to-text-slip/). E, [numa tentativa de transcrever uma aula longa com um modelo aberto](/blog/pt/over-engineering-a-confession/), vi a transcrição empacar depois de umas duas horas e repetir a mesma frase sem parar. Perdi dois dias tentando consertar na unha. A saída levou um minuto: tirar o áudio do vídeo, baixar a qualidade e subir numa ferramenta pronta. Complicar demais também é um jeito de errar.

**A pergunta.** Quem ouve o áudio original antes de a transcrição virar registro oficial?

#### Imagem → dados

**O que se ganha.** A foto da lista de chamada em papel vira tabela. O documento escaneado vira campos preenchidos.

**Onde costuma errar.** Letra de mão, um 1 que vira 7, uma linha pulada, uma coluna deslocada. O resultado vem sempre limpo e alinhado — inclusive quando está errado.

**A pergunta.** Como conferir sem refazer tudo à mão? (Pista: totais que precisam bater e uma amostra sorteada.)

#### Texto → imagem

**O que se ganha.** Ilustração para um material, esboço de uma tela, variações de uma ideia em segundos.

**Onde costuma errar.** Repete os estereótipos do treino ([capítulo 6](/ia/vies/)): peça "uma pessoa cientista" algumas vezes e observe quem aparece. Pode produzir algo que parece fotografia de uma pessoa real.

**A pergunta.** Quem vê essa imagem vai saber que ela foi gerada? Deveria saber?

#### Texto → voz e vídeo

**O que se ganha.** Narração de um material, vídeo curto explicativo, acessibilidade para quem não lê.

**Onde costuma errar.** É o uso que mais consome energia ([capítulo 13](/ia/custo-fisico/)). E é o que mais se aproxima de colocar palavras na boca de alguém.

**A pergunta.** De quem é a voz e o rosto — e essa pessoa concordou?

</div>

## Letra de mão ainda é o ponto fraco?

Menos do que eu escrevi ali em cima. Um amigo professor, que trabalha com registros de cartório de mais de um século, me disse que estava tranquilo: os arquivos que ele lê, nenhuma IA leria. Apostamos. O veredito dele, olhando o resultado: está lendo melhor do que estudantes de doutorado.

O detalhe que me interessa é outro. Nas páginas queimadas ou rasgadas, a ferramenta *deduz* o que estaria escrito ali. Ela lê muito bem — e completa com o plausível, na mesma página. Como separar uma coisa da outra?

## E quando o resumo é a única coisa que alguém lê?

Num planejamento de que participei, a pesquisa de apoio tinha trinta páginas. Quem leu as trinta? Eu. A partir delas saíram uma página de resumo e um áudio de sete minutos — e foi interessante ver qual formato funcionou, e para quem: cada perfil de pessoa preferiu um.

A lição não é sobre a ferramenta. É a que toda pessoa de produto aprende apanhando: meu trabalho não é fazer uma coisa sofisticada e mandar. É ter empatia com o jeito como a mensagem chega do outro lado — e fazer o outro lado querer consumir.

Fica uma pergunta que eu não sei responder bem: quem conferiu os números da página que todo mundo leu?

## "Usar IA" é usar um modelo só?

Em um processo em que trabalhei que recebe fotos de documentos de identidade, ler o texto da imagem (o velho OCR) era a parte fácil. Para funcionar de verdade, o sistema hoje combina três coisas diferentes:

- **IA generativa** para ler e interpretar: o documento está inteiro no enquadramento? Tem reflexo cobrindo algum campo? Está legível?
- **Algoritmos clássicos de visão**, que não são generativos, para procurar adulteração: bordas estranhas, uma foto colada por cima, sinais de edição.
- **Consulta determinística** a um serviço de cadastro, para ver se o número do documento confere com o nome.

Nenhuma dessas etapas, sozinha, prova que um documento é autêntico. Ali ficou claro para mim que "usar IA" não significa usar *um* modelo: significa escolher a técnica certa para cada pedaço — e, onde existe uma fonte confiável, consultar a fonte em vez de pedir opinião ([capítulo 8](/ia/pedir-o-script/)). Como o fluxo envolve dados pessoais e pode envolver dados sensíveis, vale o cuidado discutido no [capítulo 3](/ia/dados-e-privacidade/): finalidade e base legal aplicável, acesso mínimo e testes com dados fictícios quando não há necessidade de usar os reais.

## Então o que é diferente do texto?

Três coisas, e as três pedem mais cuidado, não menos:

1. **Conferir dá mais trabalho.** Reler um parágrafo leva segundos; ouvir de novo dez minutos de áudio leva dez minutos. O que é trabalhoso de conferir tende a não ser conferido.
2. **O dado é mais sensível.** Voz e rosto identificam uma pessoa de um jeito que o nome não identifica ([capítulo 3](/ia/dados-e-privacidade/)). Um áudio de visita traz, de quebra, a casa, as crianças ao fundo, o que a família contou em confiança.
3. **Custa mais**, em dinheiro e em energia.

Uma pergunta que eu deixo sem resposta de propósito: transcrever tudo é registrar melhor o trabalho, ou é passar a guardar o que antes, por bons motivos, se perdia?

## Em que tipo de campo cabe um "talvez"?

Toda coluna de planilha tem um tipo, mesmo quando ninguém escolheu: data, número, texto, sim ou não. Quem cria a coluna decide o que vai poder ser dito nela. No aplicativo da Lia, o caso estava resolvido ou não estava. A fala da Bia tinha uma dúvida e uma condição. Uma das duas coisas teve de ceder, e foi a fala.

A lógica do [capítulo 7](/ia/pensamento-computacional/) só conhece verdadeiro e falso. "Talvez" não é nenhum dos dois: é *ainda não sei*. Se o formulário não tiver lugar para ele, alguém escolhe um dos outros dois sem avisar.

Transcrever, resumir e preencher o campo são três funções, uma depois da outra, e cada uma deixa alguma coisa para trás. Num pedido só, "ouça e atualize o caso", a perda acontece onde ninguém vê. Separadas, dá para conferir cada passagem e guardar de que trecho do áudio veio cada linha.

Vale escrever o formato da saída antes de pedir:

```
situação:        voltou | não voltou ainda
próximo passo:   texto curto
a confirmar:     o que ficou em dúvida (vazio, se nada ficou)
de onde veio:    minuto do áudio
```

O terceiro campo não é detalhe de tela. É o que permite ao modelo dizer que não sabe.

## O número melhorou ou aprenderam a melhorar o número?

A lista caiu de trinta e sete para dezenove, e as faltas não saíram do lugar. Ninguém invadiu sistema nenhum. A conta estava certa, os dez casos de teste passavam, e uma pessoa razoável, querendo proteger uma família, fez uma marca de presença.

Em 1976, o psicólogo Donald Campbell escreveu a frase que virou lei com o nome dele. Em tradução minha: [quanto mais um indicador é usado para tomar decisões](https://journals.sfu.ca/jmde/index.php/jmde_1/article/view/297), mais ele fica sujeito a pressões que o corrompem, e mais ele distorce aquilo que deveria acompanhar. Um dos exemplos que ele discute são as provas escolares.

Décadas depois, dois economistas foram procurar isso nos dados das escolas de Chicago, onde a nota dos testes tinha passado a valer muito. Estimaram que adultos mexiam nas respostas em [pelo menos quatro a cinco por cento das turmas](https://doi.org/10.1162/00335530360698441) por ano. E a frequência mudava com alterações pequenas no que estava em jogo.

Eu não sou da área de avaliação de políticas públicas, então leia isto como o que é, uma provocação de quem constrói sistemas: a regra que você automatiza também é lida por quem é medido por ela. A IA acelera a conta. Não muda isso.

O que ajuda é barato. Escolha um segundo número, que deveria andar junto com o primeiro, e olhe os dois. Se a lista cai e as faltas ficam, uma das duas coisas não é o que você pensa. O time tinha os dois números na mesma planilha desde setembro.

## O que decidir antes de gravar ou fotografar?

1. **De quem é** a voz, o rosto, a letra? Essa pessoa sabe?
2. **Onde o arquivo original fica**, e por quanto tempo?
3. **Quem confere a saída**, e como: tudo, uma amostra, os totais?
4. **O que acontece se estiver errado?** Um resumo de reunião com um erro é diferente de um registro de visita com um erro.
5. **Precisa mesmo?** Às vezes três linhas escritas por quem esteve lá valem mais que quarenta minutos transcritos.

<figure class="g-peca">
<div class="g-peca-title">Desenho da volta <span>Dois áudios, dois resumos seguros demais</span></div>
<div class="gp-flow n3"><div><strong>Bia grava</strong> "a mãe acha que <mark>talvez</mark> ela volte na segunda, <mark>se a creche abrir</mark>"</div><div><strong>O resumo diz</strong> "retorno confirmado para segunda"</div><div class="bad"><strong>O aplicativo faz</strong> caso resolvido; a família sai da fila</div></div>
<div class="gp-flow n3"><div><strong>A professora diz</strong> "eu marco presença <mark>no quinto dia</mark>, senão vira visita"</div><div><strong>O resumo diz</strong> "escola relata melhora na frequência"</div><div class="bad"><strong>O time entende</strong> está funcionando</div></div>
<div class="gp-scroll"><table class="gp-t"><thead><tr><th></th><th>Setembro</th><th>Semana 11</th><th>Semana 14</th></tr></thead><tbody>
<tr><td class="gp-th">nomes achados pela regra das cinco faltas</td><td>37</td><td>31</td><td class="x">19</td></tr>
<tr><td class="gp-th">faltas registradas na semana, nas doze escolas</td><td>1.240</td><td>1.231</td><td>1.226</td></tr>
</tbody></table></div>
<figcaption>Valores inventados para a história. A primeira linha caiu pela metade; a segunda mal se mexeu. O time só olhava a primeira.</figcaption>
</figure>

<div class="g-lia g-lia-diario" markdown="1">
**Diário de bordo da Lia**

- **Onde estávamos:** três agentes passaram uma noite acordando um ao outro, e de manhã não havia lista. Cada regional ganhou pasta, chave e teto, e a contagem passou a sair às seis, por script. O time mandou vídeo e áudio a dez famílias, para comparar.
- **Em disputa:** a lista melhorou, e as faltas não. O time só sabe disso porque uma professora confiou na Bia. Quanto dá para usar do que ela contou sem expor quem contou?
- **Caminhos na mesa:**
  - *Caio:* trocar a regra sem avisar: quatro faltas em cinco dias também entram. Volta a achar cedo quem sumiu da lista, mas as escolas vão descobrir, e da próxima vez ninguém conta nada.
  - *Bia:* conversar com as escolas sobre o medo do Conselho antes de mexer na conta. Cuida da causa, mas leva semanas, e até lá a lista segue errada.
  - *Lia:* contar tudo a Iara, com o áudio. Ninguém é pego de surpresa, mas quem tentou proteger uma família pode responder por isso.
- **O que o time fez, por enquanto:** a regra do Caio, do jeito da Bia. Naiara reuniu as doze diretorias, sem citar ninguém, explicou o que o Conselho faz e o que não faz e anunciou a mudança: quatro faltas em cinco dias. Iara soube que o registro parava no quatro, e não por quem. O áudio da professora foi apagado; ficou a frase, sem nome. Nos resumos, "talvez" ganhou um campo próprio, "a confirmar", e caso com esse campo aberto não sai da fila. Grava-se só a nota de quem visitou, nunca a família, e o áudio some em trinta dias.
- **Saldo da volta:** ficaram prontos o campo "a confirmar" e a regra nova. Custou 2 visitas.
</div>

<div class="g-box g-key g-concepts" markdown="1">

## O que vale guardar desta volta?

- **Representação e transformação:** áudio, imagem e texto podem passar por modelos e processos diferentes.
- **Fidelidade:** transcrever, resumir e gerar conteúdo são tarefas distintas. Uma saída bem apresentada pode omitir, acrescentar ou mudar informação.
- **Indicador:** um número que decide alguma coisa também muda o comportamento de quem é medido. Um segundo número, olhado junto, ajuda a perceber.
- **Conferência:** a escolha da mídia também depende de conseguir comparar com o original e de quem sofrerá com um erro.

O que muda entre conferir uma transcrição e conferir o resumo feito a partir dela?

</div>

<div class="g-project" markdown="1">

## E no seu projeto?

**A virada desta semana:** o seu indicador melhorou. Alguém conta, em confiança, o que fez para ele melhorar.

Pegue o número que você acompanha e procure um segundo, que deveria ter andado junto. Peça ao agente o gráfico dos dois. Andaram? Se só um andou, escreva três explicações, e que pelo menos uma não seja boa para você.

Depois grave uma conversa curta, com autorização, com alguém que vive o problema. Transcreva, resuma e compare com o áudio. O que era dúvida e virou certeza? O que a pessoa disse que você não pode usar com o nome dela?

</div>

<details class="g-aula" markdown="1">
<summary>Para levar para a aula</summary>

#### Com IA (40 min): em quais escolas o registro para no quatro?

Um grupo pede ao agente a frequência inventada de doze escolas por dezesseis semanas e escolhe, em segredo, em quais delas alguém passou a marcar presença no quinto dia a partir da semana dez. Outro grupo recebe só os dados e tem vinte e cinco minutos para descobrir quais são. Entreguem uma lista de escolas, com o grau de certeza de cada uma.

#### Parar (10 min): prova ou suspeita?

Comparem com a resposta. Que escola vocês acusaram e era inocente? O que os dados provavam, e o que só sugeriam? O agente fez essa diferença, ou foram vocês?

#### Defender (30 min): a professora contou

Cinco cadeiras: a professora, a mãe, Bia, Iara e alguém do Conselho Tutelar. O time sabe que a presença do quinto dia é inventada. Cada cadeira diz o que quer que aconteça, e com quem. **A virada:** pela regra do time, o áudio deve ser apagado hoje. Iara pede que ele seja entregue. Quem decide?

#### Para comparar depois (10 min)

Gravem dois minutos da defesa, com autorização de todo mundo. Peçam a transcrição e comparem com o que o grupo tinha pesquisado. O que foi dito em voz alta sem estar na pesquisa? O que estava na pesquisa e ninguém usou?

Para quem está em cálculo: desenhem os dois gráficos, o de nomes na lista e o de faltas na rede. Que forma tem cada um, e o que mede a distância entre eles?

#### Perguntas de discussão

- A professora escreveu uma coisa falsa para proteger uma família. O time ensinou a ela qual número evitar. Quem errou primeiro, e faz diferença?
- Em que situação do seu trabalho um áudio transcrito viraria documento oficial? Quem deveria assinar embaixo?
- Que conteúdo você decidiria nunca gravar, mesmo que a tecnologia permitisse?
- Você gostaria de receber um aviso quando a voz de um atendimento é sintética? Por quê?

</details>

<div class="g-fontes" markdown="1">

#### Notas

Radford et al. (2022) e Ho, Jain e Abbeel (2020) exemplificam mecanismos diferentes para transcrição e geração de imagens. O chuvisco é uma analogia didática para a remoção de ruído. O relato de excesso de complexidade está documentado no post do autor, citado nas referências.

A frase de Campbell, no original: "The more any quantitative social indicator is used for social decision-making, the more subject it will be to corruption pressures and the more apt it will be to distort and corrupt the social processes it is intended to monitor" (p. 34 da reedição de 2011; o texto é de 1976). De Jacob e Levitt (2003) foram lidos o resumo e a introdução; no original: "serious cases of teacher or administrator cheating on standardized tests occur in a minimum of 4–5 percent of elementary school classrooms annually". Os dados são de Chicago, e o estudo trata de provas, não de frequência. O caso da professora é inventado.

#### Referências

- CAMPBELL, Donald T. Assessing the impact of planned social change. **Journal of MultiDisciplinary Evaluation**, [*s. l.*], v. 7, n. 15, p. 3-43, fev. 2011. Publicado originalmente em 1976. Disponível em: <https://journals.sfu.ca/jmde/index.php/jmde_1/article/view/297>. Acesso em: 25 dez. 2026.
- HO, Jonathan; JAIN, Ajay; ABBEEL, Pieter. **Denoising diffusion probabilistic models**. arXiv, 2020. Disponível em: <https://arxiv.org/abs/2006.11239>. Acesso em: 15 nov. 2026.
- JACOB, Brian A.; LEVITT, Steven D. Rotten apples: an investigation of the prevalence and predictors of teacher cheating. **The Quarterly Journal of Economics**, [*s. l.*], v. 118, n. 3, p. 843-877, 2003. DOI: <https://doi.org/10.1162/00335530360698441>. Acesso em: 25 dez. 2026.
- KOENECKE, Allison *et al.* **Careless Whisper**: speech-to-text hallucination harms. [*S. l.*]: arXiv, 2024. DOI: <https://doi.org/10.48550/arXiv.2402.08021>. Acesso em: 13 nov. 2026.
- MARANHÃO FILHO, Éfrem. **Agentes para codar estão virando commodity**. [*S. l.*]: efrem.io, 17 nov. 2026. Publicado originalmente no LinkedIn. Disponível em: <https://efrem.io/blog/pt/coding-agents-are-becoming-a-commodity/>. Acesso em: 17 nov. 2026.
- MARANHÃO FILHO, Éfrem. **Estou perdendo algo com IA multimodal?**. [*S. l.*]: efrem.io, 27 jan. 2025. Publicado originalmente no LinkedIn. Disponível em: <https://efrem.io/blog/pt/am-i-missing-out-on-multimodal-ai/>. Acesso em: 17 nov. 2026.
- MARANHÃO FILHO, Éfrem. **Gravar a call para pensar junto com o Claude**. [*S. l.*]: efrem.io, 18 ago. 2026. Publicado originalmente no LinkedIn. Disponível em: <https://efrem.io/blog/pt/recording-calls-to-think-with-claude/>. Acesso em: 17 nov. 2026.
- MARANHÃO FILHO, Éfrem. **Over-engineering: uma confissão**. [*S. l.*]: efrem.io, 22 out. 2025. Publicado originalmente no LinkedIn. Disponível em: <https://efrem.io/blog/pt/over-engineering-a-confession/>. Acesso em: 17 nov. 2026.
- MARANHÃO FILHO, Éfrem. **Um vacilo do speech-to-text que mostra de onde veio o treinamento**. [*S. l.*]: efrem.io, 17 jan. 2025. Publicado originalmente no LinkedIn. Disponível em: <https://efrem.io/blog/pt/a-speech-to-text-slip/>. Acesso em: 17 nov. 2026.
- RADFORD, Alec et al. **Robust speech recognition via large-scale weak supervision**. arXiv, 2022. Disponível em: <https://arxiv.org/abs/2212.04356>. Acesso em: 15 nov. 2026.

</div>
