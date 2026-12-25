---
title: "Quanto custa fazer isso funcionar?"
subtitle: "Recursos físicos, contas e ambiente de trabalho."
description: "Energia, água e chips por trás de cada resposta; assinaturas, chaves, pastas e ambientes do lado de cá. Escolher o tamanho certo também é uma decisão ética."
lang: pt-BR
ref: footprint
order: 13
part: 3
permalink: /ia/custo-fisico/
interactive: "calculadora de energia + anatomia de um ambiente"
piece: "pastas, chaves e tetos separados por equipe"
redirect_from:
  - /ia/como-organizo/
last_modified: 2026-12-25
---

<div class="g-lia" markdown="1">
**A jornada da Lia** · cena 13

Semana treze, começo de novembro. A demonstração agradou tanto que Iara prometeu a mesma lista a duas regionais vizinhas. Lia cria uma pasta para as três equipes, "depois a gente separa", e a chave de acesso ao serviço vai parar no grupo.

Elias cuida de escolas rurais. Quando chove, o ônibus não passa e a escola inteira falta: a lista dele precisa ser refeita toda manhã. Laila tem escolas de tempo integral, que registram falta por aula: sete linhas por estudante, por dia. Cada regional trouxe a sua regra e o seu agente.

Na terça, às seis da tarde, os três agentes começam a trabalhar na mesma pasta. A instrução de cada um é sensata: *se algo mudar aqui, refaça a sua lista*. O de Elias grava a dele. A pasta mudou. O de Laila refaz a dela. A pasta mudou. O de Caio refaz a do time.

Na quarta, às oito, a lista do dia não sai. Os créditos de novembro acabaram no dia 4. O registro mostra oitocentas e quarenta listas numa noite, todas com a mesma chave.

Laila oferece pagar a conta inteira, se as escolas dela vierem primeiro. Elias responde que a chuva não espera a vez. Bia está no portão com uma dupla e a folha da semana passada: "e a de hoje, quem faz?"

Cada agente fez exatamente o que pediram. Quem deveria ter feito a conta dos três juntos?
</div>

"Nuvem" é uma das melhores jogadas de marketing da história da tecnologia. Parece leve, limpa e sem endereço. Na prática, é um galpão do tamanho de vários campos de futebol, cheio de máquinas que esquentam, ligado na rede elétrica e, muitas vezes, em um rio.

## Onde a conta é feita?

Existem dois lugares onde um modelo pode rodar:

| | No seu aparelho (local) | No data center |
|---|---|---|
| **Onde** | Celular, notebook | Galpões com milhares de servidores |
| **Tamanho do modelo** | Pequeno: milhões a poucos bilhões de parâmetros | Enorme: centenas de bilhões de parâmetros |
| **Energia** | A bateria do seu aparelho | Rede elétrica, 24 horas por dia |
| **Resfriamento** | O calor se dissipa no próprio aparelho | Sistemas dedicados, muitos com consumo de água |
| **Seus dados** | Ficam com você | Viajam até o servidor |

Corretor do teclado, desbloqueio por rosto e transcrição offline rodam no aparelho. Os grandes assistentes de texto, imagem e vídeo rodam em data centers com dezenas de milhares de GPUs — chips especializados em fazer, em paralelo, as multiplicações do [loop de treino](/ia/como-a-maquina-aprende/).

## Quanto gasta uma pergunta?

Aqui é fácil cair em manchete exagerada para qualquer um dos lados, então vale separar o que sabemos:

- **Por pergunta, é pouco.** As próprias empresas publicam estimativas na casa de décimos de watt-hora e de frações de mililitro de água para uma pergunta de texto típica — [alguns segundos de TV ligada e algumas gotas](https://cloud.google.com/blog/products/infrastructure/measuring-the-environmental-impact-of-ai-inference); [outra estimativa](https://blog.samaltman.com/the-gentle-singularity) fica na mesma ordem de grandeza. São números de quem vende o serviço, medidos do jeito de quem vende.
- **Depende muito da tarefa.** Resposta longa, modelos que "raciocinam" por mais tempo e geração de imagem custam mais. Vídeo custa muito mais: em um [levantamento jornalístico](https://www.technologyreview.com/2025/05/20/1116327/ai-energy-usage-climate-footprint-big-tech/), poucos segundos de vídeo gerado gastaram centenas de vezes a energia de uma imagem.
- **No agregado, é muito.** Data centers já respondem por algo entre 1% e 2% da eletricidade do mundo, e a Agência Internacional de Energia projeta que esse consumo [mais que dobre em poucos anos](https://www.iea.org/reports/energy-and-ai), com a IA como principal motor.
- **O impacto é local.** Um data center não pesa "no planeta" de forma abstrata: pesa na rede elétrica e na água de uma cidade específica. Por isso a pergunta sobre onde instalar, com que energia e com que água é sempre uma pergunta local.

<div class="g-lia g-lia-missao" markdown="1">
**Provocação:** Bia quer trocar a carta da escola por um vídeo para cada uma de seiscentas famílias: "elas não leem o que a gente manda". Use a calculadora para comparar seiscentos vídeos com seiscentas mensagens de texto. Depois responda: o que a família precisa receber — e qual é o menor recurso que entrega isso?
</div>

<div data-widget="energia"></div>

## Precisa treinar de novo, ou basta orientar?

Tem uma decisão técnica que muda muito essa conta, e ela aparece cedo em qualquer projeto: *como eu faço o modelo se comportar do jeito que eu preciso?*

**Fine-tuning** é retreinar: rodar de novo o loop de treino para mexer nos pesos do modelo. Gasta computação pesada, exige dados bem preparados e pode piorar o que já funcionava — mexer em bilhões de pesos para ensinar uma coisa nova é um pouco como reformar a casa inteira para trocar um quadro de lugar.

**Engenharia de contexto** é orientar: você não toca nos pesos. Só organiza o que o modelo vai ler na hora — instruções, exemplos, documentos. Custa uma fração, é reversível e pode ser refeito em minutos.

Eu já fiz isso, anos atrás, quando os modelos eram bem mais fracos. Um time classificava à mão dezenas de milhares de respostas de pesquisa de satisfação por mês, em quarenta categorias. Peguei as vinte mil que eu tinha, retreinei um modelo — e ele ficou pior do que o original. Testei, testei, testei. Só então fui perguntar ao time: a classificação tinha mudado seis meses antes, e eu tinha despejado lá mais de dois anos de histórico. Tirei o dado velho e o acerto foi para a casa dos 80%, 90%. Entrou lixo, sai lixo.

Hoje eu nem treinaria. Para a esmagadora maioria dos casos que vejo em empresa e em sala de aula, contexto bem feito resolve. Gosto da frase que citei em [Ainda vale fazer fine-tuning?](/blog/pt/is-fine-tuning-still-worth-it/): *fine-tuning não é injetar conhecimento, é sobrescrever*. O [capítulo 2](/ia/contexto/) inteiro é sobre a alternativa.

## Começo pelo menor modelo ou pelo maior?

A regra que mais se ouve é "use o menor modelo que resolve". Eu faço o caminho inverso — e não foi fácil para a minha cabeça, ecologicamente falando. Começo pelo mais capaz. Entre a pessoa mais inteligente que eu conheço e alguém no primeiro dia de estágio, eu sei para quem mando o trabalho que importa. Quando a tarefa está provada, testo um modelo mais barato. Resolveu? Troco.

Dois motivos. Menor não quer dizer mais barato: um modelo pequeno que erra, refaz e precisa de mais voltas pode gastar mais do que um grande que acerta de primeira. Essa conta tem que ser feita caso a caso. E há um botão que mexe muito no consumo e que pouca gente olha: quanto eu deixo o modelo raciocinar. Tenho baixado esse esforço, porque os modelos precisam pensar cada vez menos para chegar ao mesmo lugar.

Já mostrei isso em aula, com a mesma pergunta feita três vezes. Do jeito mais simples, algumas centenas de tokens. Deixando buscar na web, alguns milhares. Com o raciocínio e o detalhe no máximo, mais de oitenta mil, e nove minutos de espera. Não mudei a pergunta: só mexi em botão. E a primeira resposta já me servia.

Não é a única resposta defensável. Quem roda a mesma tarefa milhares de vezes por dia faz outra conta, e quem paga a água do data center, outra ainda.

## O que eu me pergunto antes de usar?

- **A tarefa já está provada?** Descobrir pede o modelo mais capaz. Repetir pede o mais barato que dá conta.
- **Eu sei pedir de uma vez?** Dez tentativas vagas gastam mais que um pedido com contexto.
- **Isso vai se repetir?** Se a mesma tarefa vai rodar mil vezes, vale pedir um script e rodar o script ([capítulo 8](/ia/pedir-o-script/)). O script consome quase nada.
- **Precisa ser imagem ou vídeo?** É onde o consumo por pedido é mais alto.

A terceira pergunta esconde um loop. `=IA("escreva esta data no formato dia/mês/ano";B2)` parece uma fórmula como as outras. Puxe até a linha seiscentos, e são seiscentas chamadas a um modelo. `=TEXTO(B2;"dd/mm/aaaa")` faz a mesma coisa sem chamar ninguém. Caio passou três semanas trocando datas do primeiro jeito e só percebeu quando abriu o registro daquela noite. Cada chamada é barata; o que pesa é a repetição.

Antes de pôr um modelo dentro de uma repetição, vale uma conta com três números: quantas linhas, quantas vezes por mês, quanto custa uma. Muitas vezes a saída é tirar a IA do loop. Ela escreve a fórmula uma vez, e quem repete é a planilha.

## E quando um agente acorda o outro?

O loop da planilha dá para ver: é a fórmula puxada até a linha seiscentos. O daquela terça não estava escrito em lugar nenhum. Cada agente tinha uma regra com começo e fim. Juntas, as três viraram uma repetição sem saída, porque refazer a lista também muda a pasta.

<figure class="g-sheet">
<div class="g-sheet-bar"><span>D2</span><code>=B2*C2/SOMARPRODUTO(B$2:B$4;C$2:C$4)</code></div>
<div class="g-sheet-scroll"><table><thead><tr><th></th><th>A</th><th>B</th><th>C</th><th class="out">D</th></tr></thead><tbody>
<tr class="h"><th>1</th><td>Agente de</td><td>Listas na noite</td><td>Linhas por lista</td><td class="out">Parte da conta</td></tr>
<tr class=""><th>2</th><td>Caio</td><td>280</td><td>5.000</td><td class="out">11%</td></tr>
<tr class=""><th>3</th><td>Elias</td><td>280</td><td>5.000</td><td class="out">11%</td></tr>
<tr class="hit"><th>4</th><td>Laila</td><td>280</td><td>35.000</td><td class="out">78%</td></tr>
</tbody></table></div>
<figcaption>A noite de terça, refeita na quarta. Os três agentes trabalharam o mesmo número de vezes. Um deles lia sete vezes mais linhas.</figcaption>
</figure>

O total cabe numa fórmula curta: `=3*20*14`. Três agentes, vinte listas por hora cada um, catorze horas até as oito da manhã. Oitocentas e quarenta. Nenhum dos três números assusta sozinho.

E a conta não cresce em linha reta. Com dois agentes, há dois jeitos de um acordar o outro. Com três, seis. Com um agente para cada uma das doze escolas, cento e trinta e dois. Testar cada agente separado, nessa hora, diz pouco: os três passariam no teste.

Um teto de sessenta listas por equipe teria parado tudo às nove da noite. O teto não conserta o loop; ele obriga alguém a olhar antes do café da manhã. Consertar é escrever o que faltava na regra: refaça se a pasta mudou **E** a mudança **NÃO** veio de outro agente. Ou, mais simples, *uma vez por dia*.

Sobra a parte que nenhuma fórmula resolve. Dividida por três, a conta trata igual quem gastou diferente. Dividida pelo gasto, cobra mais de quem marca falta com mais cuidado. E, se não der para as três, alguém fica sem.

Até aqui, a conta que não chega para mim. Daqui em diante, a que chega.

Esta é a parte mais pessoal do guia. Não é uma receita: é como eu trabalho. As ferramentas vão mudar, e por isso não cito nenhuma pelo nome; o que eu espero que fique são os princípios por trás.

Um aviso sobre o meu perfil: eu uso IA muito pouco como "assistente" de bate-papo e muito como **ferramenta de construção** — para escrever código, desenhar interfaces, analisar dados e produzir documentos. Hoje seria impossível eu trabalhar do jeito que trabalho sem isso.

## Quanto custa — e como se paga?

Existem duas formas de pagar por IA, e confundir as duas sai caro:

| | Assinatura mensal | API (por uso) |
|---|---|---|
| **Como cobra** | Valor fixo, com limite de uso | Por token processado, sem teto |
| **Para quem** | Pessoas usando os aplicativos e ferramentas do fornecedor | Sistemas e agentes próprios chamando o modelo |
| **Previsibilidade** | Total | Nenhuma, se você não colocar limite |
| **Onde começar** | O plano mais básico de um fornecedor | Só quando tiver um sistema que precise |

Para uso intenso, a assinatura sai muito mais barata — tudo indica que os planos mensais são subsidiados pelas empresas, que disputam quem vai ser a ferramenta padrão de quem constrói software. Um sinal público disso: já houve fornecedor [criando limites semanais](https://techcrunch.com/2025/07/28/anthropic-unveils-new-rate-limits-to-curb-claude-code-power-users/) para conter assinantes que deixavam a ferramenta de programação rodando sem parar, dia e noite. Uma vez eu tentei usar uma ferramenta dessas pagando por uso, sem assinatura: em duas horas gastei o valor de um mês.

Para dar uma ideia de escala de quem trabalha com isso o dia inteiro: eu mantenho três assinaturas profissionais. Cada uma custa entre um terço e dois terços de um salário mínimo por mês; somadas, pouco mais de um salário mínimo. Não é pouco — e substitui uma quantidade de ferramentas e de horas que eu nem consigo mais calcular. Para quem está começando, o plano mais básico de um fornecedor custa uma pequena fração disso e é suficiente para praticar tudo o que está neste guia.

Sobre chaves de API, que você vai encontrar quando montar um agente próprio:

- **Uma chave por projeto ou por pessoa.** Nunca uma chave "geral".
- **Coloque limite de gasto.** Sempre. Antes de usar.
- **Revogue quando terminar.** Eu crio chaves para estudantes durante um curso e desativo todas no fim. Chave esquecida é conta aberta.

## Uma ferramenta só, ou várias?

Eu pago mais de uma, testo várias e hoje mantenho três no fluxo — mas minha regra continua a mesma: prefiro ser muito bom em uma do que mediano nas três. O pior cenário, para mim, é espalhar tanto a atenção que não se sabe usar nenhuma direito. A minha principal segue sendo a do dia a dia, pelo ecossistema como um todo; as outras duas entram em momentos específicos, aproveitando o estilo de cada uma: uma mais rápida e proativa para tarefas arriscadas, e outra mais detalhista nas revisões — de um fornecedor que eu até demorei a encarar como sério, mas que tem a vantagem de um ecossistema de trabalho já integrado.

O que torna isso viável é a regra do [capítulo 9](/ia/repositorio-e-memoria/): o conhecimento mora no repositório, em texto simples. Se eu precisar mudar, mudo. Estranho por algumas horas e sigo.

Para quem está começando, a recomendação é o contrário de "escolha a melhor": teste mais de uma com a mesma tarefa real, fique com a que conversa melhor com o seu jeito, e fique boa nela. A diferença entre os modelos de ponta, hoje, é mais de gosto do que de capacidade.

## Onde mora o seu trabalho?

O princípio número um não tem nada de tecnológico: **cada frente de trabalho é uma pasta, e cada projeto dentro dela é um repositório.**

```
~/trabalho
├── pesquisa/       projetos de pesquisa
├── empresa/        produtos da empresa
├── disciplinas/    aulas e projetos de estudantes (um repositório por produto)
├── consultoria/    clientes
└── pessoal/        este site, estudos, experimentos
```

A consequência prática é organizar o que peço ao agente para consultar. Posso trabalhar num projeto ou pedir um panorama dos projetos de uma frente. Mas abrir uma pasta **não cria, por si só, uma barreira de acesso**: o que a ferramenta consegue ler ou alterar depende das permissões e do ambiente em que roda.

**A pasta organiza o trabalho; as permissões delimitam o acesso.** E estar acessível não quer dizer que todo arquivo já foi lido e colocado na conversa. É a ponte entre o contexto do [capítulo 2](/ia/contexto/) e os acessos do [capítulo 15](/ia/agentes-com-redea/).

Também é por isso que eu evito o agente "faz-tudo" que guarda as coisas do jeito dele. Eles se acham na própria bagunça; depois, uma pessoa tentando ler aquilo sofre.

## Na minha máquina ou na nuvem?

O agente pode trabalhar em dois lugares:

- **Na minha máquina**: abre a pasta do projeto e trabalha ali. Rápido, e os arquivos ficam comigo. É o meu padrão.
- **Em um ambiente na nuvem**: o fornecedor da IA liga uma máquina temporária, baixa o repositório, trabalha e me devolve um pull request. Uso quando quero tocar o trabalho pelo celular, deixar algo rodando durante a noite ou manter um projeto de empresa isolado da minha máquina.

É aí, inclusive, que a diferença entre ferramentas aparece mais hoje do que na qualidade do modelo: a experiência no celular e a facilidade de configurar esse ambiente na nuvem variam muito. Ainda não migrei de vez para uma ferramenta cujo terminal eu estava curtindo justamente porque a versão móvel era ruim e faltava um bom ambiente na nuvem — enquanto outra, que eu antes odiava, acabou se mostrando excelente na hora de configurar esse ambiente remoto.

Um ambiente desses é configurado uma vez e tem quatro partes:

<div class="g-lia g-lia-missao" markdown="1">
**Provocação:** abra a anatomia do ambiente, mais abaixo. No projeto do time, o que entraria em cada uma das quatro partes — e o que não deveria entrar em nenhuma?
</div>

<div data-widget="tabs" data-title="Anatomia de um ambiente na nuvem" data-sub="Exemplo ilustrativo. Os nomes mudam de produto para produto; as quatro partes existem em todos." markdown="1">

#### Repositório

De onde vem o código e o contexto. O ambiente começa baixando o repositório do projeto — com o `AGENTS.md`, a pasta `docs/` e todo o histórico do [capítulo 9](/ia/repositorio-e-memoria/). É por isso que ele já "chega sabendo".

#### Script de preparação

A lista de passos que a máquina executa toda vez que liga, antes de o agente começar: instalar dependências, configurar ferramentas, preparar o banco de testes.

```
# roda sempre que o ambiente é criado
instalar dependências do projeto
instalar as ferramentas de nuvem que o projeto usa
criar o banco de dados de teste com dados fictícios
rodar os testes uma vez para confirmar que está tudo de pé
```

Em um projeto real meu, esse script tem dezenas de linhas. Ninguém as digita de novo: é determinístico, como no [capítulo 8](/ia/pedir-o-script/).

#### Segredos

As chaves de acesso de que o projeto precisa, guardadas no cofre do ambiente — nunca no código, nunca na conversa.

```
CHAVE_BANCO_TESTE=••••••••
CHAVE_QUADRO_TAREFAS=••••••••
```

A regra é dar só as chaves daquele projeto, com a menor permissão que funciona. As chaves são parte do limite; contam também arquivos, sessões abertas e outros acessos disponíveis.

#### Rede

Com quem essa máquina pode falar na internet. As opções costumam ser: nada, uma lista de sites permitidos ou tudo.

```
permitido:
  - o repositório de código
  - os dois serviços de nuvem da empresa
  - a API do quadro de tarefas
  (e mais alguns: pouco mais de uma dúzia no total)
bloqueado: todo o resto
```

Para projeto pessoal e inofensivo eu libero tudo. Para projeto de empresa, lista fechada. Essa lista reduz os destinos possíveis; ainda preciso olhar o que os serviços permitidos deixam fazer. Ter acesso a um serviço pode incluir publicar, compartilhar ou apagar por dentro dele.

</div>

## Precisa de terminal?

Tentei primeiro as ferramentas com cara de ambiente de programação. Na primeira tela, uma delas pediu para instalar um módulo. Fechei. Podia ter parado e aprendido? Podia. Foi pirraça.

Fui para o **terminal**: aquela tela preta de texto que lembra o DOS. As ferramentas de IA para programação têm versões de linha de comando (CLI), e eu fiquei nelas por três motivos:

1. **Sou muito desatento.** Uma tela com uma única caixinha para digitar, em tela cheia, é o melhor ambiente que eu conheço para não me perder.
2. **Tudo já fala com o terminal.** Git, os serviços de nuvem, os bancos de dados — as ferramentas profissionais nasceram ali. O agente usa as mesmas que uma pessoa de engenharia usaria, sem precisar de integração especial.
3. **Eu vejo o que está acontecendo.** Cada comando que o agente roda aparece na tela. Eu gosto de saber como as coisas funcionam por baixo, e isso me deixa mais tranquilo para delegar.

Confesso a ironia: tempos atrás eu [reclamei que estávamos voltando para o terminal](/blog/pt/are-we-going-back-to-the-terminal/) e jogando fora décadas de trabalho em interface. Continuo achando que, para a maioria das pessoas, uma boa interface vence. Para mim, hoje, a caixinha venceu.

Você **não precisa** do terminal para aplicar nada deste guia. Os mesmos produtos têm aplicativo e versão web, e a lógica é igual. Eu mesmo tenho migrado: uso mais a versão web, o celular e [a voz](/blog/pt/coding-agents-are-becoming-a-commodity/), assunto do [próximo capítulo](/ia/alem-do-texto/).

<figure class="g-peca">
<div class="g-peca-title">Desenho da volta <span>A mesma noite, dividida de dois jeitos, em visitas</span></div>
<div class="gp-bars">
<div class="gp-bar"><span>por três · o time de Caio</span><b><i class="ok" style="width:42.9%"></i></b><em>6</em></div>
<div class="gp-bar"><span>por três · Elias</span><b><i class="ok" style="width:42.9%"></i></b><em>6</em></div>
<div class="gp-bar"><span>por três · Laila</span><b><i class="ok" style="width:42.9%"></i></b><em>6</em></div>
<div class="gp-bar"><span>pelo gasto · o time de Caio</span><b><i class="warn" style="width:14.3%"></i></b><em>2</em></div>
<div class="gp-bar"><span>pelo gasto · Elias</span><b><i class="warn" style="width:14.3%"></i></b><em>2</em></div>
<div class="gp-bar"><span>pelo gasto · Laila</span><b><i class="warn" style="width:100.0%"></i></b><em>14</em></div>
</div>
<figcaption>Valores inventados para a história. Nos dois casos, a noite custou o preço de dezoito visitas. Quem você convidaria para a reunião que escolhe entre as duas?</figcaption>
</figure>

<div class="g-lia g-lia-diario" markdown="1">
**Diário de bordo da Lia**

- **Onde estávamos:** a demonstração começou com um selo "RISCO ALTO" na tela e terminou com o teste estendido até dezembro. O aplicativo mostra a lista do dia para quem visita e um painel mínimo para Iara, que pediu à fornecedora uma proposta só de suporte. Para defender o teste, ela prometeu a mesma lista a duas regionais.
- **Em disputa:** há crédito para uma parte do que as três equipes querem. Quem decide quem fica sem: quem paga mais, quem gasta menos ou quem precisa refazer a lista quando chove?
- **Caminhos na mesa:**
  - *Laila:* ela paga tudo, e as escolas dela vêm primeiro. Resolve o dinheiro hoje, mas quem tem mais orçamento passa a mandar na fila.
  - *Caio:* tirar os agentes do loop. Um script, uma vez por dia, às seis. Custa quase nada, mas a chuva das sete só entra na lista de amanhã.
  - *Lia:* uma pasta, uma chave e um teto para cada equipe. Cada uma responde pelo que gasta; com tetos iguais, a de Elias, que refaz a lista toda manhã, para primeiro.
- **O que o time fez, por enquanto:** a chave do grupo foi cancelada. Cada equipe ganhou pasta, chave e teto. As listas saem às seis, por script, e a de Elias roda mais uma vez quando o transporte avisa. Laila pagou a parte dela, sem prioridade, e perguntou por escrito quem decide a ordem. Iara ainda não respondeu. Dos vídeos que Bia queria, saíram dez, com uma versão em áudio, para comparar.
- **Saldo da volta:** ficaram prontas as pastas, as chaves e os tetos, um de cada por equipe. Custou 2 visitas, as da manhã em que a lista não saiu.
</div>

<div class="g-box g-key g-concepts" markdown="1">

## O que vale guardar desta volta?

- **Treino e execução:** preparar um modelo e usá-lo têm custos diferentes; as chamadas continuam consumindo recursos.
- **Custo da tarefa:** a conta inclui tentativas, revisão, infraestrutura e trabalho transferido para outras pessoas.
- **Loop entre agentes:** regras sensatas, cada uma sozinha, podem virar juntas uma repetição que ninguém escreveu. O teste de uma parte não mostra isso.
- **Escolha de modelo:** eu começo com capacidade para descobrir e comparo alternativas quando a tarefa está provada. Menor, sozinho, não significa mais barato.
- **Pasta, chave, teto e permissão:** a pasta organiza o trabalho, a chave diz quem gastou, o teto diz quando parar e a permissão delimita o acesso.
- **Portabilidade:** o conhecimento guardado em arquivos ajuda a trocar de ferramenta; a troca ainda pode exigir adaptação e suporte.

O que precisa permanecer bom para uma redução de custo valer a pena?

</div>

<div class="g-project" markdown="1">

## E no seu projeto?

**A virada desta semana:** outra equipe quer usar o que você construiu, com uma regra diferente da sua. O orçamento é o mesmo.

Peça a um agente a simulação: quanto custa um mês com uma equipe, com duas, com cinco. Os números de entrada são seus: quantas linhas, quantas vezes por dia, quem acorda quem. Onde a conta cresce em linha reta, e onde ela faz curva? Que número você pôs ali sem ter como provar?

Agora o orçamento não dá para todo mundo. Escolha o que para primeiro. Depois procure alguém que ficaria sem, explique a escolha em voz alta e anote o que essa pessoa respondeu.

A escolha sobreviveu à conversa, ou só à planilha?

</div>

<details class="g-aula" markdown="1">
<summary>Para levar para a aula</summary>

#### Com IA (40 min): refaçam a noite de terça

Peçam ao agente uma simulação com três equipes que dividem uma pasta: cada uma refaz a sua lista sempre que a pasta muda. Desenhem o gráfico de listas por hora. Depois mudem três números: quantas equipes, quantas listas por hora, quantas linhas em cada uma. Achem a *menor* mudança na regra que faz a noite terminar, e a menor que divide a conta de um jeito que vocês defenderiam.

#### Parar (10 min): que número vocês não aceitaram de primeira?

Cada pessoa conta um número que o agente deu e que ela estranhou. O que fez para conferir? Quem não estranhou nenhum olhou para quê?

#### Defender (30 min): quem fica sem?

Cinco cadeiras: o time da Lia, Elias, Laila, a secretaria e uma família que está na fila. Há crédito para dois terços do que foi pedido, e cada cadeira defende uma divisão, em voz alta, sem ler. **A virada:** o orçamento caiu mais um terço, e vai chover a semana inteira nas escolas de Elias. O que muda na conta? O que muda no argumento? Depois, cada grupo defende a posição que atacou.

Para quem está em cálculo: a partir de quantas equipes mais uma custa mais do que ajuda? Que curva vocês precisaram inventar para responder?

#### Perguntas de discussão

- Nenhum agente errou, e ninguém mandou gastar aquilo. De quem é a conta?
- Quem paga mais pode vir primeiro? E quem custa mais deve ir para o fim?
- Um teto igual para todo mundo é justo quando uma das equipes precisa refazer tudo porque choveu?
- Quem deveria decidir se um data center pode se instalar em uma região com pouca água? O que essa pergunta tem em comum com a fila da Lia?
- Se cada resposta fica mais eficiente, mas o uso total cresce mais rápido, o consumo cai ou sobe? (Procure por "paradoxo de Jevons".)
- Os números por pergunta vêm das próprias empresas. O que você gostaria de ver auditado por alguém de fora, e quem pagaria essa auditoria?

</details>

<div class="g-fontes" markdown="1">

#### Notas

Os valores por trás das ordens de grandeza do texto: 0,24 Wh e 0,26 ml por prompt de texto mediano (Vahdat; Dean, 2025); 0,34 Wh por consulta média (Altman, 2025); cerca de 3,4 milhões de joules para cinco segundos de vídeo, mais de 700 vezes uma imagem (O'Donnell; Crownhart, 2025); 415 TWh consumidos por data centers em 2024, perto de 1,5% da eletricidade mundial, com projeção de cerca de 945 TWh em 2030 (International Energy Agency, 2025).

O fornecedor que criou limites semanais é a Anthropic (Zeff, 2025). Os números de uso deste capítulo são da minha própria rotina: em novembro de 2026, as três assinaturas somavam cerca de R$ 2.000 por mês, com o salário mínimo em R$ 1.621. O relato sobre testar a troca entre agentes e comparar ambiente na nuvem, versão móvel, estilo de execução e ecossistema refere-se ao uso pelo autor de Claude Code, Codex e Gemini (Antigravity CLI) e à discussão no post citado nas referências.

#### Referências

- ALTMAN, Sam. **The gentle singularity**. [*S. l.*], 2025. Disponível em: <https://blog.samaltman.com/the-gentle-singularity>. Acesso em: 13 nov. 2026.
- INTERNATIONAL ENERGY AGENCY. **Energy and AI**. Paris: IEA, 2025. Disponível em: <https://www.iea.org/reports/energy-and-ai>. Acesso em: 13 nov. 2026.
- MARANHÃO FILHO, Éfrem. **Agentes para codar estão virando commodity**. [*S. l.*]: efrem.io, 17 nov. 2026. Publicado originalmente no LinkedIn. Disponível em: <https://efrem.io/blog/pt/coding-agents-are-becoming-a-commodity/>. Acesso em: 17 nov. 2026.
- MARANHÃO FILHO, Éfrem. **Ainda vale fazer fine-tuning?**. [*S. l.*]: efrem.io, 21 ago. 2025. Publicado originalmente no LinkedIn. Disponível em: <https://efrem.io/blog/pt/is-fine-tuning-still-worth-it/>. Acesso em: 17 nov. 2026.
- MARANHÃO FILHO, Éfrem. **Estamos voltando para o terminal?**. [*S. l.*]: efrem.io, 17 jul. 2025. Publicado originalmente no LinkedIn. Disponível em: <https://efrem.io/blog/pt/are-we-going-back-to-the-terminal/>. Acesso em: 17 nov. 2026.
- O'DONNELL, James; CROWNHART, Casey. We did the math on AI's energy footprint. Here's the story you haven't heard. **MIT Technology Review**, Cambridge, MA, 20 maio 2025. Disponível em: <https://www.technologyreview.com/2025/05/20/1116327/ai-energy-usage-climate-footprint-big-tech/>. Acesso em: 13 nov. 2026.
- VAHDAT, Amin; DEAN, Jeff. Measuring the environmental impact of AI inference. **Google Cloud Blog**, [*s. l.*], 21 ago. 2025. Disponível em: <https://cloud.google.com/blog/products/infrastructure/measuring-the-environmental-impact-of-ai-inference>. Acesso em: 13 nov. 2026.
- ZEFF, Maxwell. Anthropic unveils new rate limits to curb Claude Code power users. **TechCrunch**, [*s. l.*], 28 jul. 2025. Disponível em: <https://techcrunch.com/2025/07/28/anthropic-unveils-new-rate-limits-to-curb-claude-code-power-users/>. Acesso em: 13 nov. 2026.

</div>
