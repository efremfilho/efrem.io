---
title: "Who is left waiting in our queue?"
subtitle: "Bias, criteria, and consequences."
description: "The model is neither prejudiced nor neutral. It repeats, very efficiently, the slice of the world someone handed it."
lang: en
ref: bias
order: 6
part: 1
permalink: /ai/bias/
interactive: "build the training set and watch bias appear"
piece: "rule no. 1: no \"risk\" label on any student"
last_modified: 2026-12-25
---

<div class="g-lia" markdown="1">
**Lia's journey** · scene 6

Mid-September. Thirty-seven names, twenty-four visits. Caio takes the model out of the drawer just to compare. Sorted by score, the queue puts all the evening students at the top, in red, including those who hadn't missed a day that month. "That may show where support is missing," he says. "Or repeat who the system already expects to fail," Bia answers. The score goes.

What's left is the order by consecutive absences, which nobody finds unfair. Bia checks who was left at the bottom over the last three weeks: almost always the same thirteen families, eleven of them from evening classes. The pairs work until six. At six, anyone who studies in the evening is just leaving work. The pair knocks, nobody answers, and the family goes back to the bottom. No line in the spreadsheet said to do that.

On Wednesday, Naiara, the principal of Ian's school, calls Bia. He had gone past fifteen absences, and the school notified the Child Protection Council, [as the law requires](https://www.planalto.gov.br/ccivil_03/leis/l9394.htm). "I thought you had already been there." His name was at the bottom of a sheet that went into the shredder.

The score saw too much of the evening students; the queue never got to him. Who notices a mistake that looks like a door nobody knocked on?
</div>

Everyone sees reality through a keyhole: the culture they grew up in, where they live, what they've lived through. That isn't a character flaw, it's the human condition, and it has a name: **human bias**. The trouble starts when that keyhole view becomes training data.

## How does a classifier learn to get it wrong?

The example I use most in class is silly on purpose. Imagine I want a classifier that tells bears from dogs. I put together my photo set with what I have on hand: black bears and Samoyeds (those fluffy white dogs).

The training loop from [chapter 4](/ai/how-machines-learn/) does its job just right: it looks for the easiest correlation that separates the two groups. And the easiest one is color. In practice, the model learns that **dark = bear** and **light = dog**.

Then a black Labrador shows up. The model answers, with total confidence: bear.

Nobody programmed that mistake. It came out of a chain of innocent choices:

1. **Human bias** — I didn't think about variation in color.
2. **Data curation** — the set ended up with only dark bears and light dogs.
3. **Algorithmic bias** — the model tied color to category and is systematically wrong about whoever got left out.

<div class="g-lia g-lia-missao" markdown="1">
**Provocation:** build the training set in the experiment until it gets all four right. Then answer: in the team's queue, what plays the part of the "fur color" — the easy feature that seems to explain everything and doesn't?
</div>

<div data-widget="vies"></div>

It's worth playing with the experiment until you notice three things: biased data produces a biased model; a good feature does **not** fix bad data; and diverse data alone doesn't solve it either if the chosen feature makes no sense.

## Does it take a model for this to happen?

No. The Samoyed shows up in any data collection. A group of students in one of my classes wanted to validate a nutrition app. Disciplined people, gym people. They sent the survey to their friends — same profile — and to family. About a hundred people said they were interested. Three or four used it, and only when someone reminded them.

Lia's queue is another case with no model at all. The spreadsheet didn't say "evening students last." The pairs' working hours did.

And the team had a sentence that sounded good: "every week, twenty-four families get a visit." True. Except it doesn't say that *every family* gets a visit in *some week*. The words are almost the same, in another order, and the difference is thirteen families. No spreadsheet flags that.

Is there anything wrong with running a biased survey? No, as long as you know it's biased. The problem is forgetting that when it's time to draw conclusions — or to train something on top of it.

## And when the dog is a person?

Swapping bears and dogs for people is what turns a funny example into a serious problem.

**Health care.** Systems that analyze medical images make more mistakes with groups that barely show up in the training data. When dermatology models were tested on images with diverse skin tones, performance dropped sharply compared with the original tests, and all of them did worse on dark skin ([Daneshjou et al., 2022](https://doi.org/10.1126/sciadv.abq6147)). When the professional trusts without checking, the people who were already underserved get a late or wrong diagnosis.

**Public safety.** Face analysis systems fail unevenly. In a study of commercial products that classify gender from a face, the error rate for darker-skinned women was dozens of times higher than for lighter-skinned men ([Buolamwini & Gebru, 2018](http://gendershades.org/overview.html)). An official evaluation of recognition algorithms found far more false positives for Asian and Black faces than for white faces ([NIST, 2019](https://www.nist.gov/news-events/news/2019/12/nist-study-evaluates-effects-race-age-sex-face-recognition-software)). The error has consequences: a man was [arrested in front of his family](https://www.aclu.org/cases/williams-v-city-of-detroit-face-recognition-false-arrest) for a theft he didn't commit, after a system flagged his face from a blurry security-camera image. The system got it wrong; the officers believed it.

**Education.** "Early warning" systems try to predict who will drop out of school. In one of them, which classified students by their risk of not graduating on time using grades, disciplinary records, income, and race, an analysis by the government itself showed that false alarms were far more frequent for Black students than for white students — and the schools using the system [had not been told](https://themarkup.org/machine-learning/2023/04/27/false-alarm-how-wisconsin-uses-race-and-income-to-label-students-high-risk).

**Language.** Models trained mostly on the "standard" variety of a language stumble over dialects, slang, and regional expressions. A construction worker posted a photo of himself next to a bulldozer with the caption "good morning" in Arabic; a social network's automatic translation rendered it as "attack them." He was arrested and [questioned for hours](https://www.theguardian.com/technology/2017/oct/24/facebook-palestine-israel-translates-good-morning-attack-them-arrest) before anyone realized the mistake — nobody who spoke the language had read the original post.

The pattern is the same in all four cases: a predictable statistical error met a human who treated the machine's output as truth.

## Who decides what goes on the front page?

In the [conversation that inspired this discussion](https://www.youtube.com/watch?v=kziBrxxE0U0&t=1920s), Harari compares a social network's recommendations to choosing a newspaper's front page. The person editing it may not have written the story, but chose to give it prominence. A recommendation algorithm also shapes what reaches readers. Here we're talking about **recommender systems**, which don't have to be generative AI.

This analogy interests me more than treating Harari as an authority on everything he says about AI. It helps reveal a choice that disappears behind the word "algorithm." You don't have to invent a lie to amplify its reach; selecting, ordering, and repeating have consequences too.

(A warning: law and journalism are not my field. I'm using the comparison to discuss ethical responsibility and product design. It doesn't prove that the legal rules for a platform and a newspaper are the same.)

Go back to the team's queue. Even without writing "high risk," an ordered list already puts someone on the front page, and the order nobody found unfair almost always left the same thirteen families on the last one. If the goal is more visits with less travel, people who live far away could always end up waiting. If it's to address the most serious situation first, the number of visits might fall. Which goal did the team choose? Who stopped appearing? And who can challenge the order?

Written as a recipe, the queue in those weeks would look like this:

```
sort the families by absences in a row
FOR EACH family, from top to bottom:
    IF it's six in the evening: stop for today
    visit
    IF nobody answered: send to the end of the queue
```

No line says "evening students." Two of them, together, do: the one that stops at six and the one that sends people to the end. Reading rule by rule, nothing looks wrong. It shows up when someone picks one family from evening classes and follows the recipe with a finger, line by line, for three weeks. Programmers call this a **desk check**: running it by hand, with a single case, before trusting the whole. You can ask an agent for the same thing: "follow this rule with this person and tell me on which day they get a visit."

## What can you do?

There's no such thing as eliminating bias. Every dataset is a slice of the world. What you can do is reduce it, measure it, and warn people.

- **If you build** (train a model, assemble a dataset, configure an agent): look for who is missing from the data; bring in people whose life experience is different from yours to try to break the system; document where it fails.
- **If you use**: in a decision that affects someone's life (health, justice, credit, employment), the AI's output is a guess to be checked, not a verdict. And when you find an error, report it.

<figure class="g-peca">
<div class="g-peca-title">Drawing of the round <span>Who is always left at the end</span></div>
<div class="gp-box"><span class="gp-k">Through week 5: 24 visits, all before 6 p.m.</span><div class="gp-queue" role="img" aria-label="Queue of 37 families: 24 with a visit, 13 waiting, 11 of them from evening classes"><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="w n"></i><i class="w n"></i><i class="w n"></i><i class="w n"></i><i class="w n"></i><i class="w n"></i><i class="w n"></i><i class="w n"></i><i class="w n"></i><i class="w n"></i><i class="w n"></i><i class="w"></i><i class="w"></i></div></div>
<div class="gp-box ok"><span class="gp-k">Week 6: 18 daytime visits and 6 after 6 p.m.</span><div class="gp-queue" role="img" aria-label="Queue after the change: 18 daytime visits and 6 in the evening, 13 waiting"><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v"></i><i class="v n"></i><i class="v n"></i><i class="v n"></i><i class="v n"></i><i class="v n"></i><i class="v n"></i><i class="w n"></i><i class="w n"></i><i class="w n"></i><i class="w n"></i><i class="w n"></i><i class="w"></i><i class="w"></i><i class="w"></i><i class="w"></i><i class="w"></i><i class="w"></i><i class="w"></i><i class="w"></i></div></div>
<p class="gp-legend"><span><i class="v"></i> visited this week</span> <span><i class="w"></i> waiting</span> <span><i class="v n"></i> striped: evening classes</span></p>
<p class="gp-out">Not in the drawing: Ian, 17 absences, all on Fridays.</p>
<figcaption>There are still twenty-four visits, and thirteen families still wait. What changed is who waits.</figcaption>
</figure>

<div class="g-lia g-lia-diario" markdown="1">
**Lia's logbook**

- **Where we were:** a report almost went out saying Ian was absent because of "lack of interest," when nobody had spoken with him. The team created the rule "a sentence with no origin becomes a question" and kept a sheet of questions for the visits.
- **In dispute:** the score repeats an inequality; the queue by consecutive absences also leaves people out, with no AI needed. Who ends up at the bottom, and why?
- **Paths on the table:**
  - *Caio:* use the score only within the team, without showing it on screen. It may bring support forward, but it repeats the old records where nobody can see it.
  - *Bia:* set aside six of the twenty-four visits for after six in the evening. It reaches the evening students, but six daytime families wait another week.
  - *Lia:* keep the order and record every door that didn't open. It's easy to explain, but it only shows the problem after it has happened.
- **What the team did, for now:** Bia's proposal. The score was dropped for good, and rule #1 now covers the order of the queue too. On the first evening, the pair went to Ian's home. His grandmother answered: on Fridays he closes up the neighborhood market. She asked whether it was true that the Council was going to take him away from her. The pair didn't know what to say on the spot; the next day, Naiara explained that it wasn't.
- **Balance of the round:** a queue with evening hours is ready. It cost 2 visits.
</div>

<div class="g-box g-key g-concepts" markdown="1">

## What is worth keeping from this round?

- **Selection:** the data represents some situations and leaves others out.
- **Objective:** what the system was adjusted to get right influences what it prioritizes and ignores.
- **Decision:** a written rule also distributes waiting and opportunity. Removing the model does not remove the choice.

What would you need to know to distinguish a relevant difference from unfair treatment?

</div>

<div class="g-project" markdown="1">

## What about your project?

**This week's twist:** the last person in your project's queue writes to you. They've been waiting longer than everyone else and want to know what the rule is.

First, find out who it is. Every list has an order, even when nobody chose it. Ask the agent for three different orders for the same work and, in each one, who ends up among the last. Are they the same people?

Choose an order and answer whoever wrote. Which part of the answer would you rather not have to write?

</div>

<details class="g-aula" markdown="1">
<summary>Take it to class</summary>

#### With AI (35 min): eight weeks of queue

Ask the agent for a simulation: sixty people on the list, twenty-four slots a week, new people arriving, eight weeks. Each person has a shift, and the queue's rule *doesn't look* at the shift. Compare three different orders: who waits longest in each, and which shift are they from? Then look for an order that halves the longest wait, and say who pays for it.

#### Stop (10 min): fair by what measure?

Did the agent call any order "fair," "optimal," or "balanced"? By which calculation? Who chose that calculation, you or it?

#### Defend (30 min): the queue on trial

Each group defends its order in two minutes. Another group speaks for whoever came last in it, with a made-up shift, job, and reason. **The twist:** the slots are cut in half. Is the order still fair? The class votes. Whoever lost the vote writes the line for the wall that explains the rule to those who wait.

For those taking calculus: if more people come in per week than go out, what shape does the queue have? What has to change for the curve to turn?

#### Discussion questions

- Is a system with 99% accuracy good? Does it depend on who is in the 1%?
- In the facial recognition arrest, where was the error: in the algorithm, in the data, or in the decision to arrest? Can you separate them?
- Think of a system that affects the class: résumés, credit, moderation, turnstiles. Is there someone who can reverse a decision? How do you reach that person?
- Have you ever been the "black Labrador" of some system?

</details>

<div class="g-fontes" markdown="1">

#### Notes

The details the text leaves out are in the sources. Dermatology: a 27% to 36% drop in performance (Daneshjou et al., 2022). Gender classification: up to 34.7% error for darker-skinned women and at most 0.8% for lighter-skinned men, computed from the accuracies published (Buolamwini & Gebru, 2018). Face recognition: false positives 10 to 100 times higher (NIST, 2019). The arrest is that of Robert Williams, in Detroit (ACLU, 2024). The early-warning system is the state of Wisconsin's, with a 42-percentage-point gap in false alarms (Feathers, 2023). The translation error happened on Facebook (Hern, 2017).

The front-page analogy appears in Harari's conversation with Robert Guest (2026), at approximately minutes 32–33. The text uses the editorial comparison to discuss ethical responsibility. It does not adopt the interviewee's description of platform legislation as a legal conclusion.

The notice to the Child Protection Council in the scene follows article 12, item VIII, of Law No. 9,394 (Brazil, 1996), as amended in 2025: the school notifies when absences exceed 30% of the percentage allowed by law. With 200 school days and a 25% absence limit, that is around fifteen days; the calculation is the author's approximation, and law is not his field.

#### References

- American Civil Liberties Union. (2024, June 28). *Williams v. City of Detroit*. <https://www.aclu.org/cases/williams-v-city-of-detroit-face-recognition-false-arrest>
- Brazil. (1996). *Lei nº 9.394, de 20 de dezembro de 1996* [National education guidelines and framework law]. <https://www.planalto.gov.br/ccivil_03/leis/l9394.htm>
- Buolamwini, J., & Gebru, T. (2018). Gender shades: Intersectional accuracy disparities in commercial gender classification. *Proceedings of Machine Learning Research, 81*, 77–91. <https://proceedings.mlr.press/v81/buolamwini18a.html>
- Daneshjou, R., Vodrahalli, K., Novoa, R. A., Jenkins, M., et al. (2022). Disparities in dermatology AI performance on a diverse, curated clinical image set. *Science Advances, 8*(32), Article eabq6147. <https://doi.org/10.1126/sciadv.abq6147>
- Feathers, T. (2023, April 27). False alarm: How Wisconsin uses race and income to label students "high risk". *The Markup*. <https://themarkup.org/machine-learning/2023/04/27/false-alarm-how-wisconsin-uses-race-and-income-to-label-students-high-risk>
- Harari, Y. N.. (2026, November 8). *AI will create digital vassal states* [Video; conversation with R. Guest at Forum 2000, October 2026]. YouTube. <https://www.youtube.com/watch?v=kziBrxxE0U0>
- Hern, A. (2017, October 24). Facebook translates 'good morning' into 'attack them', leading to arrest. *The Guardian*. <https://www.theguardian.com/technology/2017/oct/24/facebook-palestine-israel-translates-good-morning-attack-them-arrest>
- National Institute of Standards and Technology. (2019, December 19). *NIST study evaluates effects of race, age, sex on face recognition software*. <https://www.nist.gov/news-events/news/2019/12/nist-study-evaluates-effects-race-age-sex-face-recognition-software>

</div>
