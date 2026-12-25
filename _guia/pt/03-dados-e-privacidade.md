---
title: "Podíamos ter enviado esses dados?"
subtitle: "Privacidade, finalidade e acesso."
description: "A diferença entre dado público, dado pessoal e dado sensível — e o hábito de recortar, borrar e minimizar antes de apertar enviar."
lang: pt-BR
ref: data-privacy
order: 3
part: 1
permalink: /ia/dados-e-privacidade/
interactive: "o que borrar na foto + checklist"
piece: "planilha de trabalho com códigos, e uma cópia fictícia para testar"
last_modified: 2026-12-25
---

<div class="g-lia" markdown="1">
**A jornada da Lia** · cena 3

Quinta-feira, onze da noite. Caio escreve no grupo: "joguei a planilha num assistente gratuito e ele limpou tudo em dois minutos". Lia abre o arquivo. Trinta e sete linhas: nome, data de nascimento, endereço, telefone da mãe, se a família recebe benefício, motivo da falta. Na linha 12 alguém tinha anotado "gravidez". Ela lê três vezes. Aqueles dados não eram do Caio, nem dela. Eram de adolescentes, e de famílias que nunca souberam que estavam numa planilha.

Lia liga para Iara às onze e meia. Iara não briga; passa um telefone. Quem atende, às sete da manhã, é Aída, da área de tecnologia da secretaria. Ela faz duas perguntas: quem autorizou e a que horas vocês souberam.

"Por que a hora?"

"Porque o prazo conta daí." São [três dias úteis](https://www.normasbrasil.com.br/norma/resolucao-15-2024_458235.html). Quinta à noite, sexta, segunda: vence na terça.

Caio sugere apagar a conta e avisar as famílias só se aparecer algum problema. Bia pensa nas portas em que vai bater na segunda. O que se diz a uma mãe que abriu a porta confiando?
</div>

Se a resposta depende do que eu levo para a janela, a pergunta seguinte é óbvia e quase nunca é feita: **dados de quem?** Este capítulo é sobre a fronteira que vale desenhar antes de subir qualquer coisa em qualquer ferramenta.

Não sou da área jurídica. Aqui eu quero ajudar a perceber as perguntas que um projeto precisa levar a quem cuida disso, sem transformar uma regra de bolso em parecer.

## Todo dado merece o mesmo cuidado?

**Informação pública** é o que está disponível abertamente: estatísticas do censo, artigos científicos abertos, documentação de software. Atenção para a armadilha: *estar acessível não significa estar liberado*. Dado público continua sujeito a direito autoral, termos de uso e limites éticos de coleta.

**Dado pessoal** é qualquer informação que identifica ou pode identificar uma pessoa: nome, CPF, telefone, e-mail, endereço, placa do carro, localização.

**Dado pessoal sensível** é a categoria que a [LGPD](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm) protege com mais força, porque o vazamento pode gerar discriminação: origem racial ou étnica, convicção religiosa, opinião política, filiação sindical, dados de saúde, vida sexual, dados genéticos e **biométricos**.

| Tipo de dado | Exemplos | O que pode acontecer se for usado sem permissão |
|---|---|---|
| Rosto e biometria | Fotos, digital, íris, voz | Vigilância, rastreamento, falsa identificação, deepfake |
| Saúde | Diagnósticos, exames, receitas | Discriminação em emprego e seguro, exposição |
| Endereço e localização | Rua e número, histórico de GPS | Risco físico, perseguição, assédio |
| Placa de veículo | Imagem de câmera de trânsito | Mapeamento de rotina e deslocamentos |
| Financeiro | Cartão, extrato, score, imposto de renda | Fraude, golpe, crédito predatório |
| Nome, assinatura, documentos | RG, CPF, assinatura | Falsificação, abertura de contas, roubo de identidade |
| Contatos | Telefone, e-mail, IP | Spam, *phishing* direcionado, assédio |

Coletar e usar dados pessoais exige uma base legal aplicável. **Consentimento é uma das possibilidades, sem prioridade automática sobre as outras**, como esclarece a [ANPD](https://www.gov.br/anpd/pt-br/canais_atendimento/cidadao-titular-de-dados/denuncia-peticao-de-titular-referente-lgpd). Há hipóteses como obrigação legal, execução de contrato e políticas públicas, com requisitos próprios; dados sensíveis têm regras específicas. A [lista oficial](https://www.gov.br/anpd/pt-br/acesso-a-informacao/perguntas-frequentes) ajuda a começar a conversa. "A pessoa deixou" não encerra o cuidado com finalidade, necessidade e proteção.

<div class="g-lia g-lia-missao" markdown="1">
**Provocação:** na cena abaixo, encontre tudo o que identificaria alguém. Depois volte à planilha do Caio: o que ali é necessário para marcar uma visita, e o que só está ali porque sempre esteve?
</div>

<div data-widget="privacidade"></div>

## O que acontece com um modelo treinado com dado mal coletado?

Um aplicativo de álbum de fotos usou as imagens de quem o utilizava para treinar reconhecimento facial, sem deixar isso claro. A autoridade de defesa do consumidor do país [fechou um acordo](https://www.ftc.gov/news-events/news/press-releases/2021/01/california-company-settles-ftc-allegations-it-deceived-consumers-about-use-facial-recognition-photo) que obrigou a empresa a apagar não só as fotos coletadas indevidamente, mas também **os modelos e algoritmos treinados com elas**.

Essa segunda parte é a que importa. Dado mal coletado contamina tudo o que foi construído em cima. Não existe "já treinei, agora é tarde".

## O que fazer antes de apertar enviar?

Três gestos reduzem a exposição no dia a dia:

- **Recortar**: enquadre só o que interessa. O fundo da foto costuma ter mais dado pessoal que o assunto principal.
- **Borrar**: rostos, placas, números de casa, documentos. De forma irreversível — tarja semitransparente não conta.
- **Minimizar**: se a tarefa não precisa do campo, o campo não vai. Para pedir ajuda com uma planilha de clientes, troque nomes por "Cliente 1, Cliente 2" e mande cinco linhas, não cinco mil.

Trocar o nome por um código não apaga necessariamente a identidade: a escola, o turno e o relato podem revelar quem é. E o fato de o dado ser "meu" não autoriza qualquer uso se ele também fala de outras pessoas.

Quem constrói pode acrescentar **filtros** antes do modelo, por exemplo para barrar padrões de documentos ou de chaves de acesso. Uma regra em código permite testar e repetir essa verificação. Ela ainda pode deixar passar um formato que ninguém previu; não substitui decidir quais dados deveriam entrar.

<div data-widget="checklist" data-key="privacidade" data-title="Checklist de privacidade" markdown="1">

#### Quando eu crio (coleto dados, treino, monto um agente)

- [ ] A finalidade e a base legal aplicável foram definidas com quem responde pelo tratamento
- [ ] Recortei as imagens para tirar o que não interessa do fundo
- [ ] Borrei de forma irreversível rostos, placas, endereços e documentos
- [ ] Descartei todo campo pessoal que não é essencial para o objetivo
- [ ] Sei onde esses dados ficam guardados e quem tem acesso

#### Quando eu uso (qualquer ferramenta de IA)

- [ ] Li o que a política de privacidade diz sobre uso das minhas conversas
- [ ] Desativei o uso dos meus dados para treino, quando a ferramenta permite
- [ ] Tirei nomes, CPFs, endereços e dados de saúde antes de colar o texto
- [ ] Conferi se esta ferramenta e este uso são permitidos para esses dados
- [ ] Na dúvida, usei um exemplo inventado no lugar do dado real

</div>

<div class="g-box g-mine" markdown="1">
**Como eu faço:** a memória do assistente que eu uso fica desligada. Um dia fiz o teste de perguntar "o que você sabe sobre mim?". É meio assustador. Desliguei. E, para testar uma ideia, dado fictício com o mesmo formato do real resolve quase sempre: custa trinta segundos pedir para a IA gerar.
</div>

## A conta é feita aqui ou em outro lugar?

A planilha esconde uma diferença importante. `=SOMA(C2:C38)` faz a conta ali mesmo. Uma fórmula que traduz um texto, busca uma cotação ou chama um modelo manda o conteúdo da célula para outro computador, espera e traz a resposta. Esse pedido de um sistema a outro passa por uma **API**. Na tela, as duas parecem iguais.

Por isso a pergunta útil, antes de usar IA numa planilha, é *que colunas saem daqui?* Para marcar uma visita bastavam quatro. Saíram nove. O conserto é dividir a tabela em duas:

<figure class="g-sheet">
<div class="g-sheet-pair">
<div><p class="g-sheet-t">Fica com o time</p><div class="g-sheet-scroll"><table><thead><tr><th></th><th>A</th><th>B</th><th>C</th><th>D</th></tr></thead><tbody>
<tr class="h"><th>1</th><td>Código</td><td>Turno</td><td>Faltas seguidas</td><td>Próximo contato</td></tr>
<tr class="hit"><th>2</th><td>E-014</td><td>diurno</td><td>6</td><td>visita, terça</td></tr>
<tr><th>3</th><td>E-027</td><td>noturno</td><td>8</td><td>ligação, terça</td></tr>
</tbody></table></div></div>
<div><p class="g-sheet-t">Fica com a escola</p><div class="g-sheet-scroll"><table><thead><tr><th></th><th>A</th><th>B</th><th>C</th></tr></thead><tbody>
<tr class="h"><th>1</th><td>Código</td><td>Nome</td><td>Endereço</td></tr>
<tr class="hit"><th>2</th><td>E-014</td><td>▒▒▒▒▒▒</td><td>▒▒▒▒▒▒▒▒</td></tr>
<tr><th>3</th><td>E-027</td><td>▒▒▒▒▒▒</td><td>▒▒▒▒▒▒▒▒</td></tr>
</tbody></table></div></div>
</div>
<figcaption>O código é a única coisa que as duas têm em comum. Quem só tem a primeira tabela sabe quando ir, e não sabe quem é.</figcaption>
</figure>

Na hora de sair para a rua, a escola procura o código na tabela dela e informa o endereço. Numa planilha, quem faz isso é o `PROCV`: procura um valor numa tabela e traz o que está ao lado. Ele volta no [capítulo 7](/ia/pensamento-computacional/).

Em engenharia de software, isso se chama **esconder informação**: cada parte sabe só o que precisa para fazer o trabalho dela e pede o resto por uma entrada combinada. O cuidado do começo continua valendo. Enquanto alguém puder desfazer a troca, o código ainda fala de uma pessoa, e a [LGPD](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm) tem até nome para isso: pseudonimização.

## E quando o dado já saiu?

Os três gestos servem para antes. Lia ficou sabendo depois, às onze da noite, e uma das duas perguntas da Aída foi a que horas. No Brasil, a ANPD, autoridade que cuida da LGPD, dá [três dias úteis](https://www.normasbrasil.com.br/norma/resolucao-15-2024_458235.html) para a organização comunicar o incidente, à autoridade e às pessoas atingidas, quando ele pode trazer risco ou dano relevante. A contagem parte do momento em que a organização soube que o caso atingiu dados pessoais.

(O alerta do começo vale em dobro aqui. A história é didática e eu não sou da área: quem diz se um caso se encaixa, e o que comunicar, é quem cuida de dados e a área jurídica da sua organização.)

A pergunta de produto vem antes do incidente: se acontecer hoje à noite, o time sabe para quem ligar?

<figure class="g-peca">
<div class="g-peca-title">Desenho da volta <span>Uma noite, um prazo e cinco colunas a menos</span></div>
<ol class="gp-line">
<li class="hot"><strong>quinta, 23h</strong> Caio avisa no grupo. O time fica sabendo, e o prazo começa.</li>
<li><strong>quinta, 23h30</strong> Lia liga para Iara.</li>
<li><strong>sexta, 7h</strong> Aída pergunta quem autorizou e a que horas souberam.</li>
<li class="hot"><strong>terça</strong> Vence o prazo de três dias úteis para comunicar.</li>
</ol>
<div class="gp-cols">
<div class="gp-box bad"><span class="gp-k">Antes: 9 colunas</span><p class="gp-chips"><span class="bad">nome</span> <span class="bad">nascimento</span> <span class="bad">endereço</span> <span class="bad">telefone da mãe</span> <span class="bad">benefício</span> <span class="bad">motivo da falta</span> <span class="">turno</span> <span class="">faltas seguidas</span> <span class="">próximo contato</span></p></div>
<div class="gp-box ok"><span class="gp-k">Depois: 4 colunas</span><p class="gp-chips"><span class="ok">código</span> <span class="">turno</span> <span class="">faltas seguidas</span> <span class="">próximo contato</span></p></div>
</div>
<figcaption>Em vermelho, o que ninguém precisava para marcar uma visita. O endereço continua com a escola; a dupla pede quando vai sair.</figcaption>
</figure>

<div class="g-lia g-lia-diario" markdown="1">
**Diário de bordo da Lia**

- **Onde estávamos:** os três agentes passaram a receber a mesma página de instruções, com a regra nº 1: ninguém é "de risco". A versão curta entrou em uso sem a origem das regras, que Bia queria manter.
- **Em disputa:** quem autorizou cada coluna daquela planilha? Se uma mãe pedisse para ver o que há sobre o filho, alguém conseguiria mostrar e explicar? O que já saiu tem volta?
- **Caminhos na mesa:**
  - *Aída:* comunicar à autoridade e às famílias e parar tudo até fechar a apuração. Protege quem foi exposto, mas a semana para, e algumas portas podem não abrir mais.
  - *Caio:* apagar o que der e seguir só com dado inventado. Permite continuar construindo, mas deixa as famílias sem saber.
  - *Lia:* avisar as famílias e continuar com uma planilha menor, com códigos no lugar dos nomes. As visitas seguem, mas nada disso desfaz o envio de quinta.
- **O que o time fez, por enquanto:** avisou as trinta e sete famílias, uma por uma, e Aída cuidou da comunicação à autoridade. O assistente gratuito saiu de uso. A planilha caiu de nove colunas para quatro; a folha antiga, com nomes, foi para o triturador. Caio fez uma cópia com dados inventados para construir, e daí em diante foi quem mais perguntou "isso pode?".
- **Saldo da volta:** ficou pronta uma planilha de quatro colunas, sem nome de ninguém. Custou 6 visitas, trocadas por telefonemas para contar o que tinha acontecido.
</div>

<div class="g-box g-key g-concepts" markdown="1">

## O que vale guardar desta volta?

- **Finalidade e base legal:** conseguir acessar um dado não basta para justificar qualquer uso. Consentimento é uma das bases possíveis.
- **Identificação:** retirar o nome pode deixar outras pistas que apontam para a pessoa.
- **Minimização e acesso:** perguntar que dado é necessário e quem precisa vê-lo muda o desenho da solução.

Se você troca nomes por códigos, o que ainda precisa investigar antes de considerar aquele material anônimo?

</div>

<div class="g-project" markdown="1">

## E no seu projeto?

**A virada desta semana:** alguém que aparece nos seus dados pede para ver tudo o que você guarda sobre a pessoa. E quer saber por quê.

Siga um dado pelo projeto: de onde vem, por onde passa, quem consegue ver, onde fica guardado. Depois escreva a resposta, em meia página, sem nenhum termo técnico. Em que coluna a explicação ficou difícil?

Refaça a mesma tarefa sem essa coluna, ou com um exemplo inventado. O que parou de funcionar de verdade, e o que você só achava que precisava?

</div>

<details class="g-aula" markdown="1">
<summary>Para levar para a aula</summary>

#### Com IA (35 min): sem nome, ainda dá para saber quem é?

Peçam ao agente uma base *inventada* com trezentas pessoas, sem nome: escola, turno, bairro, data de nascimento, faltas. Passem a outro grupo três informações sobre uma delas, do tipo que um vizinho saberia. Quantas linhas sobram? Depois descubram que combinação de colunas deixa mais gente sozinha na planilha e mudem a base até ninguém ficar sozinho. A tarefa original ainda funciona?

#### Parar (10 min): útil para quem?

Que coluna vocês mantiveram porque o agente disse que era útil? Alguém perguntou útil para quê? E, no caminho, alguém pensou em colar um dado de verdade?

#### Defender (25 min): a ligação

Quatro cadeiras: quem colou a planilha no assistente, a mãe que recebe a ligação, a área de tecnologia e quem coordena a parceria. A ligação acontece em voz alta, e o resto da turma só escuta. **A virada:** no meio da conversa, a mãe pergunta "e quem mais viu?", e ninguém sabe. Refaçam com o caso do projeto de um dos grupos. O que foi dito na segunda ligação que faltou na primeira?

#### Perguntas de discussão

- A foto de perfil de uma rede social é pública. Isso autoriza usar para treinar reconhecimento facial?
- Por que a autoridade mandou apagar os modelos, e não só as fotos?
- Escolha uma foto que você tirou na rua. Quantos dados de *outras pessoas* há nela?
- O time da Lia parou de guardar o nome. A quem isso protege, e quem passa a ter mais trabalho?

</details>

<div class="g-fontes" markdown="1">

#### Notas

O aplicativo citado é o Ever; a autoridade é a Federal Trade Commission, dos Estados Unidos. A ANPD esclarece que consentimento não tem prioridade sobre outras hipóteses legais. A base aplicável depende da finalidade e das condições do tratamento; dados sensíveis têm hipóteses específicas.

O prazo de três dias úteis está nos artigos 6º (comunicação à ANPD) e 9º (comunicação às pessoas afetadas) da Resolução CD/ANPD nº 15 (2024), e conta a partir do momento em que quem controla os dados fica sabendo que o incidente os afetou. A comunicação é obrigatória quando o incidente pode causar risco ou dano relevante. O texto foi lido na cópia do site Normas Brasil. A cena da Lia é inventada e não substitui orientação jurídica: direito não é a área do autor.

A pseudonimização está definida no art. 13, § 4º, da LGPD, para os estudos em saúde pública: o dado perde a possibilidade de associação a uma pessoa, a não ser com informação adicional mantida separadamente, em ambiente controlado e seguro. Pelo art. 12, só o dado anonimizado sai do alcance da lei, e desde que o processo não possa ser revertido com esforços razoáveis.

#### Referências

- AGÊNCIA NACIONAL DE PROTEÇÃO DE DADOS. **Denúncia / Petição de Titular referente à LGPD**. Brasília, DF: ANPD, [s. d.]. Disponível em: <https://www.gov.br/anpd/pt-br/canais_atendimento/cidadao-titular-de-dados/denuncia-peticao-de-titular-referente-lgpd>. Acesso em: 15 nov. 2026.
- AGÊNCIA NACIONAL DE PROTEÇÃO DE DADOS. **Perguntas frequentes**. Brasília, DF: ANPD, 2026. Seções 2.5 e 2.6. Disponível em: <https://www.gov.br/anpd/pt-br/acesso-a-informacao/perguntas-frequentes>. Acesso em: 15 nov. 2026.
- AUTORIDADE NACIONAL DE PROTEÇÃO DE DADOS. **Resolução CD/ANPD nº 15, de 24 de abril de 2024**. Aprova o Regulamento de Comunicação de Incidente de Segurança. Brasília, DF: ANPD, 2024. Disponível em: <https://www.normasbrasil.com.br/norma/resolucao-15-2024_458235.html>. Acesso em: 24 dez. 2026.
- BRASIL. **Lei nº 13.709, de 14 de agosto de 2018**. Lei Geral de Proteção de Dados Pessoais (LGPD). Brasília, DF: Presidência da República, 2018. Disponível em: <https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm>. Acesso em: 13 nov. 2026.
- FEDERAL TRADE COMMISSION. **California company settles FTC allegations it deceived consumers about use of facial recognition in photo storage app**. Washington, DC, jan. 2021. Disponível em: <https://www.ftc.gov/news-events/news/press-releases/2021/01/california-company-settles-ftc-allegations-it-deceived-consumers-about-use-facial-recognition-photo>. Acesso em: 13 nov. 2026.
- FEDERAL TRADE COMMISSION. **FTC finalizes settlement with photo app developer related to misuse of facial recognition technology**. Washington, DC, maio 2021. Disponível em: <https://www.ftc.gov/news-events/news/press-releases/2021/05/ftc-finalizes-settlement-photo-app-developer-related-misuse-facial-recognition-technology>. Acesso em: 13 nov. 2026.

</div>
