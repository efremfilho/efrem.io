---
title: "The service worked — for whom?"
subtitle: "Outcomes, hypotheses, and service-as-software."
description: "The list works, but use changes the question. What work does the service deliver, who handles exceptions, and what is worth building or buying?"
lang: en
ref: cases
order: 16
part: 3
permalink: /ai/real-cases/
piece: "the service promise revised through use"
last_modified: 2026-12-25
---

<div class="g-lia" markdown="1">
**Lia's journey** · scene 16

Week sixteen. Ian is back: he has shown up five Fridays running. The one who solved it was Naiara, the principal. She called the owner of the market and got his Friday swapped for Saturday morning. The app had nothing to do with it.

In the app, in fact, he's still on the list. On Monday, the pair knocks again, and he's the one who answers. "If I'm already back and I'm still on the list, who do I talk to?"

Caio asks the agent to explain, in plain language, when someone leaves the list. The answer is short: there's no such rule. How to get in was written down. The Friday count looks at the whole year, and August still counts. Bia asks for the number: twenty-three people in the same situation, almost a week of visits.

On Tuesday, the team writes the way out: four weeks without missing that day. On Wednesday, the twenty-three disappear from the list. On Thursday, nine are back, Ian among them. They came in through Laila's rule: in her schools, missing the first class counts as an absence, and anyone who works until six arrives late. There's one dashboard and three rules, and each one is right in the school where it was born.

Iara wants a single rule, posted on the wall of every school by Friday. "Last time we published the rule," Bia reminds her, "the school learned to count to four."

Ian has a right to know why he's on a list. What happens to the list when everyone knows?
</div>

An issued list, a completed visit, and a student returning to school are different events. The system can record the first perfectly without producing the others. It can help with the second without resolving the reason for the absence. Ian's question reveals another limit: the team had written how someone gets on the list and never wrote how they get off it. And what brought him back was a phone call the system didn't even record.

I learned that difference the hard way, long before generative AI. More than ten years ago, I helped build a public-safety app with an emergency button for when someone was being mugged. In the presentation, it looked great. On the street, almost nobody used it — because nobody pulls a phone out of their pocket during a mugging, except to hand over the phone. To this day I still catch myself falling into the illusion that I know what someone will do in the real world just because the button works on my screen.

## What work did we promise to deliver?

For me, a product exists to solve a problem and let humans solve others. The list frees Bia from reconstructing contacts; that time can go towards talking with a family. But if Bia spends the afternoon correcting the list, the work has merely moved. What does she no longer need to do? What has appeared in its place?

That is the **service-as-software** mindset: thinking about the work delivered, who depends on it, and how to keep delivering. An interface can be part of that. It is not the whole promise. "Organizing next contacts and recording responses" is different from "predicting dropout." The former can fail too, but it gives the team something concrete to observe and discuss.

[An article from the consultancy Thoughtworks](https://www.thoughtworks.com/en-br/insights/blog/generative-ai/service-as-software-a-new-economic-model-for-age-of-ai-agents) presents *service-as-software* as a shift from selling tools to delivering outcomes. [An investment thesis from Sequoia](https://sequoiacap.com/article/services-the-new-software/) distinguishes selling the tool from selling the work. Both are interested parties in this market. These are proposals for thinking about businesses, not demonstrations that every activity should be automated or that one pricing model will replace all others.

Applying that lens to the case: Iara may want to buy support while keeping what the team built. Bia may want assistance preparing a conversation and autonomy to lead it. Caio may want to automate a list update without giving the model the decision about who deserves attention. These are choices about service, technology, and responsibility at once.

## Who does what when a new case arrives?

Imagine three offers for the same school:

| Offer | What does the school receive? | What work remains? |
|---|---|---|
| Assist the person handling cases | An analysis and a draft to inform their decision | Check the case, decide, and make contact |
| Automate a defined part | An updated list and notices under agreed conditions | Maintain data and rules; detect and handle exceptions |
| Take on a supported service | Organized contacts, recorded responses, and someone to turn to | Coordinate software, people, support, and corrections |

The third offer can use the other two. This is not a ladder where the last is always best. For one school, a list is enough; another lacks someone able to use it. For the team, taking on more work may be worthwhile — or exceed its capacity.

In the current workflow, counting is code; reading reports can use AI; talking with families stays with people. AI also helps the team investigate and improve these parts. **Computational thinking helps separate and connect; AI literacy helps choose what to delegate and read what comes back.** If the model changed, what would need to keep working?

## What does that number prove?

I dread numbers that climb on a dashboard while real life stays the same. At a company where I worked, our target was growing the number of registered accounts. We turned on an automation that invited the entire directory of every client company: ten thousand new people joined a month. We hit every target — and actual usage stayed exactly the same. It didn't help the company at all. Pure vanity metric.

In Lia's case, Caio can rebuild the list name by name. That answers how the calculation was performed. It does not answer why twenty-three people were still on it after coming back, or whether Fridays reflect work, transport, delayed records, or a combination. Bia knows about the bus line that was cut and the market that closes late; that's a lead, not a sample of the twelve schools. Hearing from all of them costs time for those waiting.

The team can compare expectations with what happened: who was contacted, who kept waiting, which records needed correcting. It can observe whether the route for challenging the list works. These signals help revise the delivery. On their own, they do not establish that the software caused a change in school retention.

A request to the agent might be: "propose alternative explanations for this pattern and say what we would observe under each." Another team member would review the suggestions and choose what to check with schools. The answer opens an investigation; a good-looking chart does not turn it into a diagnosis.

## Who wrote down how you leave the list?

Nobody, until week sixteen. The team had three rules for getting in and none for getting out. A case goes through **states**: it entered the list, had a visit, is being followed up, came back. Draw each state in a box and ask the same question of every one: what gets someone out of here? A box with no arrow out is a door that only opens inward.

Writing the way out looks easy: it's the way in turned inside out. And there's a catch in that. The opposite of "missed Monday **or** Friday" isn't "came on Monday or Friday." It's "came on Monday **and** Friday." When NOT goes inside the parentheses, OR becomes AND:

```
out IF NOT (rule 1 OR rule 2 OR rule 3)
```

is the same as

```
out IF NOT rule 1 AND NOT rule 2 AND NOT rule 3
```

In logic, this has a name: **De Morgan's law**. Out in the street, it's the difference between leaving when *one* of the reasons is gone and leaving when *none* is left. The team wrote the way out looking at a single rule, the Friday one. The others still applied, and Laila's brought nine people back the next day.

This holds for every service that accumulates people: waiting lists, registries, the access of someone who has already left the organization. On a computer, a loop with no stopping condition freezes the screen, and someone notices. In a service, it keeps running, and the one who notices is Ian, opening the door.

An agent finds this quickly, if someone asks: "list how you get into and out of each state, show where there's no way out, and whether anyone can leave by one rule and come back through another."

## Who warns you when nobody is looking?

Ian did. It shouldn't be his job. And the information was in the file: who is on the list and hasn't missed a day in the last four weeks. One cell would count it.

<figure class="g-sheet is-text">
<div class="g-sheet-bar"><span>B2</span><code>=COUNTIFS(List!D:D,"on the list",List!E:E,0)</code></div>
<div class="g-sheet-scroll"><table><thead><tr><th></th><th>A</th><th>B</th><th>C</th><th class="out"></th></tr></thead><tbody>
<tr class="h"><th>1</th><td>Signal</td><td>Today</td><td>Agreed</td><td class="out">who gets it</td></tr>
<tr class="miss"><th>2</th><td>came back, still listed</td><td>23</td><td>0</td><td class="out">the pair, before leaving</td></tr>
<tr class=""><th>3</th><td>time the list came out</td><td>6:10</td><td>by 7:00</td><td class="out">whoever runs the routine</td></tr>
<tr class=""><th>4</th><td>change since last week</td><td>4%</td><td>up to 30%</td><td class="out">whoever is on the rota</td></tr>
</tbody></table></div>
<figcaption>How it could have been, on the Monday before the visit to Ian. Three signals, each with an agreement and an owner.</figcaption>
</figure>

A system goes wrong in three ways. The first makes noise: an error shows up, and someone complains. The second is quiet: everything runs, and the number is wrong. The third is what doesn't happen: the list didn't come out on Monday, and no error message arrives, because whoever would send it stopped too. For that one, the warning comes from the absence. It's what [a monitoring manual](https://prometheus.io/docs/practices/alerting/) recommends for scheduled routines: call someone when it has gone too long without succeeding.

And few warnings. [People who keep services used all over the world running](https://sre.google/sre-book/monitoring-distributed-systems/) report that when the alarm goes off too often, people skim, ignore it, and miss the one that was real. Their suggestion is to warn about the symptom, what's felt on the other side, and look for the cause afterwards. "Someone who had come back got a visit" is a symptom. "The script took four seconds" is a curiosity.

One question helps, before you deliver: **if this has been wrong for a month, how do I find out?** If the answer is "someone will complain," your monitoring is Ian.

## Subscribe or build?

I said in a conversation that I no longer subscribed to software services. A friend [showed me that wasn't true](/blog/en/i-only-pay-for-saas-i-see-value-in/). I was still paying for several services. The statement that survived the conversation was less spectacular: I pay for what I value; what doesn't provide that value and I can replace, I build with agents.

Before that, I had already [been replacing the search for an app with a request to build one](/blog/en/instead-of-a-saas-i-open-chatgpt-gemini-or-colab/): a converter, a spreadsheet, a form. The autonomy remains. The correction is that enjoying building doesn't make building the best decision in every situation.

I also [wrote that code isn't the hard part](/blog/en/code-is-not-the-hard-part/). Making something for myself differs from maintaining something other people depend on. The comparison should include who handles failures, what the tool already provides, and the time I want to spend on it. The app working today doesn't by itself answer whether I want to maintain it tomorrow.

## What continues while we experiment?

Tomorrow's list needs to go out while the team investigates yesterday's. A school without connectivity may need a temporary procedure; that also needs appropriate access, updates, and someone responsible. Support is not a task that waits until the product is finished. It is part of the promise.

The next round may change the hypothesis, interface, division of work, or what is worth buying. It may preserve a routine that works. Learning by doing also means discovering which change can wait. What problem can people now tackle — and what work has our product just created?

<div class="g-lia g-lia-missao" markdown="1">
**Provocation:** one school asks for a list; another asks for someone to handle contacts. How do the work, cost, and responsibility change between those offers?
</div>

<figure class="g-peca">
<div class="g-peca-title">Drawing of the round <span>A list with a way in and no way out</span></div>
<div class="gp-flow n4"><div><strong>Gets in</strong> 4 in 5 days, 7 non-consecutive, or same day of the week</div><div><strong>Is on the list</strong> the pair visits</div><div><strong>Goes back to class</strong> five Fridays running</div><div class="bad"><strong>Gets out</strong> <em>nobody wrote down when</em></div></div>
<div class="gp-cols">
<div class="gp-box bad"><span class="gp-k">In that situation</span><p class="gp-big">23 people</p><p>almost a week of visits to people who were already back</p></div>
<div class="gp-box ok"><span class="gp-k">What the team wrote</span><p>four weeks without fitting <strong>any</strong> of their own school's rules: <strong>out</strong><br>the person asked for a review: <strong>the rota's phone rings</strong></p></div>
</div>
<div class="gp-scroll"><table class="gp-t"><thead><tr><th>Ian's Friday, counted by</th><th>What counts as an absence</th><th>Was he absent?</th></tr></thead><tbody>
<tr><td class="gp-th">Lia's team</td><td>didn't show up that day</td><td class="g">no</td></tr>
<tr><td class="gp-th">Elias</td><td>didn't show up, and the bus ran</td><td class="g">no</td></tr>
<tr><td class="gp-th">Laila</td><td>missed any class that day</td><td class="x">yes, the first one</td></tr>
</tbody></table></div>
<figcaption>The same Friday, three answers. The script did what was written. The way out was missing, and so was an agreement on what an absence is.</figcaption>
</figure>

<div class="g-lia g-lia-diario" markdown="1">
**Lia's logbook**

- **Where we were:** a message pressed the mother of a student in the hospital. The row was on hold in the list, and the agent that sends was working on a copy. Now it asks the list before each message, and with no answer nothing goes out.
- **In dispute:** who decides when someone stops being a case? And should a rule that can be gamed be public?
- **Paths on the table:**
  - *Iara:* one rule for the network, on the wall. Any family can check it, but it fits some school badly, and the whole network learns the number.
  - *Laila:* each person gets in and out by their own school's rule. It respects each place's reality, but two families in the same situation get different answers.
  - *Caio:* publish the reason, without the number: "you're on the list because of Fridays." It explains their own case to each person, but asks them to trust the calculation.
- **What the team did, for now:** Laila's proposal for the calculation and Caio's for the conversation. The way out became the way in turned inside out, within the same school. Anyone on the list can ask for the reason and request a review, and the request rings the rota's phone. Only the phone number went on the wall; the full rule stays at the department, for whoever asks. Iara didn't like it. Bia called Ian and told him he was off it, again. Otávia's support proposal arrived, and the choice among it, the free national platform, and what Caio built was left for December.
- **Balance of the round:** the exit rule is ready. It cost 3 visits.
</div>

<div class="g-box g-key g-concepts" markdown="1">

## What is worth keeping from this round?

- **Delivery and outcome:** issuing a list, making contact, and resolving a difficulty are different events; one does not prove the other.
- **Service-as-software:** thinking about work delivered requires combining software, people, and exception handling. Assistance and automation can coexist.
- **Way in and way out:** whoever writes how people get in needs to write how they get out. An OR turned inside out is an AND.
- **Warning:** a signal, an agreement, and an owner. Without that, the one who finds the error is the one who suffers from it.
- **Build or buy:** autonomy belongs in the calculation alongside maintenance, support, and the ability to check what you do not know.

If the count is correct and Ian is still on the list after coming back, which part of its promise has the service not fulfilled?

</div>

<div class="g-project" markdown="1">

## What about your project?

**This week's twist:** someone who has already solved the problem is still on your list, in your records, or in your queue, and asks how to get out.

Ask the agent: "list how you get into and out of each state, show where there's no way out, and whether anyone can leave by one rule and come back through another." Write the exit as the entry turned inside out and test it with ten cases. Does anyone leave by one rule and come back through another?

Now decide whether the full rule will be public. Write two versions: the one that explains everything and the one that explains only that person's case. Who gains from each? Which would you have the courage to put on the wall?

</div>

<details class="g-aula" markdown="1">
<summary>Take it to class</summary>

#### With AI (40 min): a thousand people, thirty weeks

Draw the project's states, with the ways in and out. Ask the agent to run a thousand made-up people through them for thirty weeks. Look for two groups: those who got in and never left, and those who left by one rule and came back through another. Fix the rule until both groups are gone. Did the fix create a third?

#### Stop (10 min): what convinced you?

The agent said it was fixed. What evidence made you believe it? What kind of person wasn't among the thousand?

#### Defend (30 min): the rule on the wall

Four chairs. Iara wants the whole rule on the wall. Laila wants one rule per regional office. Caio wants to tell each person only their own reason. Ian wants to know why he stayed on the list. Halfway through, swap. **The twist:** a local newspaper publishes the full rule. What does the team change on Monday: the rule, the conversation, or nothing?

#### Discussion questions

- What improvement would justify keeping the list, even without a new app?
- If the goal were the number of contacts, what might the team stop seeing?
- Compare a delivery that helps someone do the work with one that takes on part of it. What changes when it goes wrong?
- What change in your reality would make hiring more interesting than building? Or the opposite?

</details>

<div class="g-fontes" markdown="1">

#### Notes

Both references present commercial theses; their application to school outreach is a teaching scenario developed for this guide. Thoughtworks is a technology consultancy and Sequoia is an investor. The text does not adopt market forecasts, rigid divisions between intelligence and judgment, or the idea that every agent learns or is continuously trained in operation as facts. The accounts of the public-safety app, the bulk directory invite, and the build-or-buy decision are the author's.

On warnings: the recommendation for scheduled routines is in the *Batch jobs* section of the documentation of Prometheus, an open-source monitoring program. Rob Ewaschuk's chapter is from the book in which Google describes how it runs its own services; in the original: "When pages occur too frequently, employees second-guess, skim, or even ignore incoming alerts". The spreadsheet of signals and its limits are examples from this guide.

#### References

- Bek, J. (2026, March 5). *Services: The new software*. Sequoia Capital. <https://sequoiacap.com/article/services-the-new-software/>
- Ewaschuk, R. (2016). Monitoring distributed systems. In B. Beyer, C. Jones, J. Petoff, & N. R. Murphy (Eds.), *Site reliability engineering: How Google runs production systems*. O'Reilly. <https://sre.google/sre-book/monitoring-distributed-systems/>
- Kamelman, M. (2025, December 3). *Service-as-software: A new economic model for the age of AI agents*. Thoughtworks. <https://www.thoughtworks.com/en-br/insights/blog/generative-ai/service-as-software-a-new-economic-model-for-age-of-ai-agents>
- Maranhão Filho, É. (2025, July 21). *Instead of looking for a SaaS, I open ChatGPT, Gemini or Colab*. efrem.io. <https://efrem.io/blog/en/instead-of-a-saas-i-open-chatgpt-gemini-or-colab/>
- Maranhão Filho, É. (2026, March 26). *Code is not the hard part*. efrem.io. <https://efrem.io/blog/en/code-is-not-the-hard-part/>
- Maranhão Filho, É. (2026, November 11). *I only pay for the SaaS I see value in, the rest I build*. efrem.io. <https://efrem.io/blog/en/i-only-pay-for-saas-i-see-value-in/>
- Prometheus Authors. (n.d.). *Alerting*. Prometheus. <https://prometheus.io/docs/practices/alerting/>

</div>
