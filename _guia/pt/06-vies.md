---
title: "Quem fica esperando na nossa fila?"
subtitle: "Viés, critérios e consequências."
description: "O modelo não é preconceituoso nem neutro. Ele repete, com muita eficiência, o recorte de mundo que alguém entregou para ele."
lang: pt-BR
ref: bias
order: 6
part: 1
permalink: /ia/vies/
interactive: "monte o treino e veja o viés aparecer"
piece: "regra nº 1: nenhum rótulo de \"risco\" em estudante"
last_modified: 2026-12-25
---

<div class="g-lia" markdown="1">
**A jornada da Lia** · cena 6

Meio de setembro. Trinta e sete nomes, vinte e quatro visitas. Caio tira o modelo da gaveta só para comparar. Ordenada pela pontuação, a fila põe o noturno inteiro no alto, em vermelho, inclusive quem não tinha faltado naquele mês. "Isso pode mostrar onde falta apoio", diz ele. "Ou repetir quem a rede já espera que fracasse", responde Bia. A pontuação sai.

Fica a ordem das faltas seguidas, que ninguém acha injusta. Bia confere quem sobrou no fim das últimas três semanas: quase sempre as mesmas treze famílias, onze delas do noturno. As duplas trabalham até as seis. Às seis, quem estuda à noite está saindo do trabalho. A dupla bate, ninguém atende, e a família volta para o fim. Nenhuma linha da planilha mandava fazer isso.

Na quarta, Naiara, diretora da escola do Ian, liga para Bia. Ele tinha passado das quinze faltas, e a escola avisou o Conselho Tutelar, [como a lei manda](https://www.planalto.gov.br/ccivil_03/leis/l9394.htm). "Achei que vocês já tinham ido lá." O nome dele estava no pé de uma folha que foi para o triturador.

A pontuação enxergava o noturno demais; a fila nunca chegava nele. Quem percebe um erro que aparece como porta em que ninguém bateu?
</div>

Todo mundo enxerga a realidade por uma fresta: a cultura em que cresceu, onde mora, o que viveu. Isso não é defeito de caráter, é condição humana — e tem nome: **viés humano**. O problema começa quando essa fresta vira dado de treino.

## Como um classificador aprende a errar?

O exemplo que eu mais uso em aula é bobo de propósito. Imagine que eu queira um classificador que diferencie ursos de cachorros. Monto meu conjunto de fotos com o que tenho à mão: ursos-negros e samoiedas (aqueles cachorros brancos e peludos).

O loop de treino do [capítulo 4](/ia/como-a-maquina-aprende/) faz o trabalho dele direitinho: procura a correlação mais fácil que separa os dois grupos. E a mais fácil é a cor. O modelo aprende, na prática, que **escuro = urso** e **claro = cachorro**.

Aí chega um labrador preto. O modelo responde, com toda a confiança: urso.

Ninguém programou esse erro. Ele saiu de uma sequência de escolhas inocentes:

1. **Viés humano** — eu não pensei em variação de cor.
2. **Curadoria dos dados** — o conjunto ficou só com ursos escuros e cachorros claros.
3. **Viés algorítmico** — o modelo associou cor à categoria e erra sistematicamente com quem ficou de fora.

<div class="g-lia g-lia-missao" markdown="1">
**Provocação:** monte o treino no experimento até acertar os quatro. Depois responda: na fila do time, o que faz o papel da "cor do pelo" — a característica fácil, que parece explicar tudo e não explica?
</div>

<div data-widget="vies"></div>

Vale brincar com o experimento até perceber três coisas: dado enviesado gera modelo enviesado; característica boa **não** conserta dado ruim; e dado diverso, sozinho, também não resolve se a característica escolhida não faz sentido.

## Precisa de modelo para isso acontecer?

Não. O samoieda aparece em qualquer coleta. Um grupo de estudantes de uma turma minha queria validar um aplicativo de nutrição. Gente disciplinada, de academia. Mandaram o formulário para as amizades — do mesmo perfil — e para a família. Umas cem pessoas disseram que tinham interesse. Usaram três ou quatro, e só quando alguém lembrava.

A fila da Lia é outro caso sem modelo nenhum. A planilha não dizia "noturno por último". Quem dizia era o horário das duplas.

E o time tinha uma frase que soava bem: "toda semana, vinte e quatro famílias recebem visita". Verdade. Só que ela não diz que *toda família* recebe visita em *alguma semana*. As palavras são quase as mesmas, em outra ordem, e a diferença são treze famílias. Nenhuma planilha acusa isso.

Tem problema fazer pesquisa enviesada? Não, desde que você saiba que está enviesada. O problema é esquecer disso na hora de concluir — ou de treinar alguma coisa em cima.

## E quando o cachorro é uma pessoa?

Trocar urso e cachorro por gente é o que transforma um exemplo engraçado em problema sério.

**Saúde.** Sistemas que analisam imagens médicas erram mais em grupos que aparecem pouco nos dados de treino. Quando modelos de dermatologia foram testados em imagens com tons de pele diversos, o desempenho caiu de forma acentuada em relação aos testes originais, e todos foram piores em pele escura ([Daneshjou *et al.*, 2022](https://doi.org/10.1126/sciadv.abq6147)). Quando a equipe de saúde confia sem conferir, quem já era menos atendido recebe diagnóstico atrasado ou errado.

**Segurança pública.** Sistemas de análise facial erram de forma desigual. Em um estudo com produtos comerciais que classificam gênero pelo rosto, o erro para mulheres de pele escura foi dezenas de vezes maior que para homens de pele clara ([Buolamwini; Gebru, 2018](http://gendershades.org/overview.html)). Uma avaliação oficial de algoritmos de reconhecimento encontrou muito mais falsos positivos para rostos asiáticos e negros do que para rostos brancos ([NIST, 2019](https://www.nist.gov/news-events/news/2019/12/nist-study-evaluates-effects-race-age-sex-face-recognition-software)). O erro tem consequência: um homem foi [preso na frente da família](https://www.aclu.org/cases/williams-v-city-of-detroit-face-recognition-false-arrest) por um furto que não cometeu, depois que um sistema apontou o rosto dele a partir de uma imagem borrada de câmera de segurança. O sistema errou; a polícia acreditou.

**Educação.** Sistemas de "alerta precoce" tentam prever quem vai abandonar a escola. Em um deles, que classificava estudantes pelo risco de não se formar no prazo usando notas, registros disciplinares, renda e raça, uma análise do próprio governo mostrou que o alarme falso era muito mais frequente para estudantes negras e negros do que para brancas e brancos — e as escolas que usavam o sistema [não tinham sido avisadas](https://themarkup.org/machine-learning/2023/04/27/false-alarm-how-wisconsin-uses-race-and-income-to-label-students-high-risk).

**Linguagem.** Modelos treinados principalmente na variedade "padrão" de um idioma tropeçam em dialetos, gírias e regionalismos. Um operário publicou uma foto ao lado de um trator com a legenda "bom dia" em árabe; a tradução automática de uma rede social devolveu "ataquem-nos". Ele foi preso e [interrogado por horas](https://www.theguardian.com/technology/2017/oct/24/facebook-palestine-israel-translates-good-morning-attack-them-arrest) antes de alguém perceber o erro — ninguém que falasse a língua tinha lido o texto original.

Nos quatro casos o padrão é o mesmo: um erro estatístico, previsível, encontrou uma pessoa que tratou a saída da máquina como verdade.

## Quem escolhe o que vai para a primeira página?

Na [conversa que inspirou esta discussão](https://www.youtube.com/watch?v=kziBrxxE0U0&t=1920s), Harari compara a recomendação de uma rede social à escolha da primeira página de um jornal. A pessoa que edita pode não ter escrito a história, mas escolheu dar destaque a ela. Um algoritmo que recomenda também interfere no que chega a quem lê. Aqui estamos falando de **sistemas de recomendação**, que não precisam ser IA generativa.

Essa analogia me interessa mais do que tratar Harari como autoridade em tudo o que diz sobre IA. Ela ajuda a enxergar uma escolha que desaparece atrás da palavra "algoritmo". Não precisa inventar uma mentira para ampliar seu alcance; selecionar, ordenar e repetir também têm consequência.

(Um alerta: direito e jornalismo não são a minha área. Uso a comparação para discutir responsabilidade ética e desenho de produto. Ela não prova que as regras jurídicas de uma plataforma e de um jornal sejam iguais.)

Volte à fila do time. Mesmo sem escrever "alto risco", uma lista ordenada já põe alguém na primeira página, e a ordem que ninguém achava injusta deixava quase sempre as mesmas treze famílias na última. Se o objetivo for fazer mais visitas com menos deslocamento, quem mora longe pode ficar sempre para depois. Se for atender primeiro a situação mais grave, talvez o número de visitas caia. Qual objetivo o time escolheu? Quem ficou sem aparecer? E quem pode contestar a ordem?

Escrita como receita, a fila daquelas semanas ficaria assim:

```
ordenar as famílias por faltas seguidas
PARA CADA família, de cima para baixo:
    SE já são seis da tarde: parar por hoje
    visitar
    SE ninguém atendeu: mandar para o fim da fila
```

Nenhuma linha diz "noturno". Duas delas, juntas, dizem: a que para às seis e a que manda para o fim. Lendo regra por regra, não aparece nada de errado. Aparece quando alguém escolhe uma família do noturno e segue a receita com o dedo, linha por linha, por três semanas. Quem programa chama isso de **teste de mesa**: executar na mão, com um caso só, antes de confiar no conjunto. Dá para pedir o mesmo a um agente: "siga esta regra com esta pessoa e me diga em que dia ela é visitada".

## O que dá para fazer?

Eliminar viés não existe — todo conjunto de dados é um recorte. O que existe é reduzir, medir e avisar.

- **Se você cria** (treina modelo, monta base, configura um agente): procure quem está faltando nos dados; chame pessoas com vivências diferentes da sua para tentar quebrar o sistema; documente onde ele falha.
- **Se você usa**: em decisão que afeta a vida de alguém — saúde, justiça, crédito, emprego — a saída da IA é um palpite para ser conferido, não um veredito. E quando encontrar erro, reporte.

<figure class="g-peca">
<div class="g-peca-title">Desenho da volta <span>Quem sempre sobra no fim</span></div>
<div class="gp-box"><span class="gp-k">Até a semana 5: 24 visitas, todas antes das 18h</span><div class="gp-queue" role="img" aria-label="Fila de 37 famílias: 24 com visita, 13 esperando, 11 delas do noturno"><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="w n"></i><i class="w n"></i><i class="w n"></i><i class="w n"></i><i class="w n"></i><i class="w n"></i><i class="w n"></i><i class="w n"></i><i class="w n"></i><i class="w n"></i><i class="w n"></i><i class="w"></i><i class="w"></i></div></div>
<div class="gp-box ok"><span class="gp-k">Semana 6: 18 visitas de dia e 6 depois das 18h</span><div class="gp-queue" role="img" aria-label="Fila depois da mudança: 18 visitas de dia e 6 à noite, 13 esperando"><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v n"></i><i class="v n"></i><i class="v n"></i><i class="v n"></i><i class="v n"></i><i class="v n"></i><i class="w n"></i><i class="w n"></i><i class="w n"></i><i class="w n"></i><i class="w n"></i><i class="w"></i><i class="w"></i><i class="w"></i><i class="w"></i><i class="w"></i><i class="w"></i><i class="w"></i><i class="w"></i></div></div>
<p class="gp-legend"><span><i class="v"></i> visita na semana</span> <span><i class="w"></i> esperando</span> <span><i class="v n"></i> com listras: noturno</span></p>
<p class="gp-out">Fora do desenho: Ian, 17 faltas, todas na sexta.</p>
<figcaption>As visitas continuam vinte e quatro, e treze famílias continuam esperando. Mudou quem espera.</figcaption>
</figure>

<div class="g-lia g-lia-diario" markdown="1">
**Diário de bordo da Lia**

- **Onde estávamos:** um relatório quase saiu dizendo que Ian faltava por "desinteresse", sem que ninguém tivesse falado com ele. O time criou a regra "frase sem origem vira pergunta" e guardou uma folha de perguntas para as visitas.
- **Em disputa:** a pontuação repete uma desigualdade; a fila por faltas seguidas também deixa gente de fora, sem precisar de IA nenhuma. Quem vai para o fim, e por quê?
- **Caminhos na mesa:**
  - *Caio:* usar a pontuação só para o time, sem mostrar na tela. Pode antecipar apoio, mas repete os registros antigos longe da vista de todo mundo.
  - *Bia:* separar seis das vinte e quatro visitas para depois das seis da tarde. Chega ao noturno, mas seis famílias do diurno esperam mais uma semana.
  - *Lia:* manter a ordem e registrar cada porta que não abriu. É simples de explicar, mas só mostra o problema depois que ele aconteceu.
- **O que o time fez, por enquanto:** a proposta da Bia. A pontuação ficou fora de vez, e a regra nº 1 passou a valer também para a ordem da fila. Na primeira noite, a dupla foi à casa do Ian. A avó atendeu: às sextas ele fecha o mercado do bairro. Ela perguntou se era verdade que o Conselho ia tirá-lo de casa. A dupla não soube responder na hora; no dia seguinte, Naiara explicou que não.
- **Saldo da volta:** ficou pronta uma fila com horário noturno. Custou 2 visitas.
</div>

<div class="g-box g-key g-concepts" markdown="1">

## O que vale guardar desta volta?

- **Recorte:** os dados representam algumas situações e deixam outras de fora.
- **Objetivo:** aquilo que o sistema foi ajustado para acertar influencia o que ele privilegia e o que ignora.
- **Decisão:** uma regra escrita também distribui espera e oportunidade. Tirar o modelo não elimina a escolha.

O que você precisaria saber para distinguir uma diferença relevante de um tratamento injusto?

</div>

<div class="g-project" markdown="1">

## E no seu projeto?

**A virada desta semana:** a última pessoa da fila do seu projeto escreve para você. Ela espera há mais tempo do que todo mundo e quer saber qual é a regra.

Primeiro, descubra quem é. Toda lista tem uma ordem, mesmo quando ninguém escolheu. Peça ao agente três ordens diferentes para o mesmo trabalho e, em cada uma, quem fica entre os últimos. São as mesmas pessoas?

Escolha uma ordem e responda a quem escreveu. Que parte da resposta você preferia não ter de escrever?

</div>

<details class="g-aula" markdown="1">
<summary>Para levar para a aula</summary>

#### Com IA (35 min): oito semanas de fila

Peçam ao agente uma simulação: sessenta pessoas na lista, vinte e quatro vagas por semana, gente nova chegando, oito semanas. Cada pessoa tem um turno, e a regra da fila *não olha* o turno. Comparem três ordens diferentes: quem mais espera em cada uma, e de que turno é? Depois procurem uma ordem que corte pela metade a maior espera e digam quem paga por isso.

#### Parar (10 min): justa por qual medida?

O agente chamou alguma ordem de "justa", "ótima" ou "equilibrada"? Por qual conta? Quem escolheu essa conta, vocês ou ele?

#### Defender (30 min): a fila em julgamento

Cada grupo defende a sua ordem em dois minutos. Outro grupo fala por quem ficou por último nela, com turno, trabalho e motivo inventados. **A virada:** as vagas caem pela metade. A ordem continua justa? A turma vota. Quem perdeu a votação escreve a frase do mural que explica a regra a quem espera.

Para quem está em cálculo: se entra mais gente por semana do que sai, que forma tem a fila? O que precisa mudar para a curva virar?

#### Perguntas de discussão

- Um sistema com 99% de acerto é bom? Depende de quem está no 1%?
- No caso da prisão por reconhecimento facial, onde estava o erro: no algoritmo, nos dados ou na decisão de prender? Dá para separar?
- Pense num sistema que afeta a turma: currículo, crédito, moderação, catraca. Existe alguém que possa reverter uma decisão? Como se chega a essa pessoa?
- Você já foi o "labrador preto" de algum sistema?

</details>

<div class="g-fontes" markdown="1">

#### Notas

Os detalhes que o texto deixa de fora estão nas fontes. Dermatologia: queda de 27% a 36% no desempenho (Daneshjou *et al.*, 2022). Classificação de gênero: até 34,7% de erro para mulheres de pele escura e no máximo 0,8% para homens de pele clara, calculados a partir das acurácias publicadas (Buolamwini; Gebru, 2018). Reconhecimento facial: falsos positivos de 10 a 100 vezes maiores (NIST, 2019). A prisão é a de Robert Williams, em Detroit (ACLU, 2024). O sistema de alerta precoce é o do estado de Wisconsin, com 42 pontos percentuais de diferença no alarme falso (Feathers, 2023). O erro de tradução ocorreu no Facebook (Hern, 2017).

A analogia da primeira página aparece na conversa de Harari com Robert Guest (2026), aproximadamente nos minutos 32–33. O texto aproveita a comparação editorial para discutir responsabilidade ética. Não reproduz como conclusão jurídica a descrição que o entrevistado faz da legislação de plataformas.

O aviso ao Conselho Tutelar da cena segue o artigo 12, inciso VIII, da Lei nº 9.394 (Brasil, 1996), na redação de 2025: a escola notifica quando as faltas passam de 30% do percentual permitido em lei. Com 200 dias letivos e o limite de 25% de faltas, isso dá em torno de quinze dias; a conta é uma aproximação do autor, que não é da área do direito.

#### Referências

- AMERICAN CIVIL LIBERTIES UNION. **Williams v. City of Detroit**. [*S. l.*], atualizado em 28 jun. 2024. Disponível em: <https://www.aclu.org/cases/williams-v-city-of-detroit-face-recognition-false-arrest>. Acesso em: 13 nov. 2026.
- BRASIL. **Lei nº 9.394, de 20 de dezembro de 1996**. Estabelece as diretrizes e bases da educação nacional. Brasília, DF: Presidência da República, 1996. Disponível em: <https://www.planalto.gov.br/ccivil_03/leis/l9394.htm>. Acesso em: 24 dez. 2026.
- BUOLAMWINI, Joy; GEBRU, Timnit. Gender shades: intersectional accuracy disparities in commercial gender classification. **Proceedings of Machine Learning Research**, [*s. l.*], v. 81, p. 77-91, 2018. Disponível em: <https://proceedings.mlr.press/v81/buolamwini18a.html>. Acesso em: 13 nov. 2026.
- DANESHJOU, Roxana *et al.* Disparities in dermatology AI performance on a diverse, curated clinical image set. **Science Advances**, Washington, DC, v. 8, n. 32, eabq6147, 12 ago. 2022. DOI: <https://doi.org/10.1126/sciadv.abq6147>. Acesso em: 13 nov. 2026.
- FEATHERS, Todd. False alarm: how Wisconsin uses race and income to label students "high risk". **The Markup**, [*s. l.*], 27 abr. 2023. Disponível em: <https://themarkup.org/machine-learning/2023/04/27/false-alarm-how-wisconsin-uses-race-and-income-to-label-students-high-risk>. Acesso em: 13 nov. 2026.
- HARARI, Yuval Noah. **AI will create digital vassal states**. [*S. l.*]: YouTube, 8 nov. 2026. Conversa com Robert Guest no Forum 2000, em outubro de 2026. 1 vídeo (62 min). Disponível em: <https://www.youtube.com/watch?v=kziBrxxE0U0>. Acesso em: 15 nov. 2026.
- HERN, Alex. Facebook translates 'good morning' into 'attack them', leading to arrest. **The Guardian**, Londres, 24 out. 2017. Disponível em: <https://www.theguardian.com/technology/2017/oct/24/facebook-palestine-israel-translates-good-morning-attack-them-arrest>. Acesso em: 13 nov. 2026.
- NATIONAL INSTITUTE OF STANDARDS AND TECHNOLOGY. **NIST study evaluates effects of race, age, sex on face recognition software**. Gaithersburg, 19 dez. 2019. Disponível em: <https://www.nist.gov/news-events/news/2019/12/nist-study-evaluates-effects-race-age-sex-face-recognition-software>. Acesso em: 13 nov. 2026.

</div>
