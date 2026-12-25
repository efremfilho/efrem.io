---
title: "Who is this screen working for?"
subtitle: "Product, interface, and operations."
description: "A description becomes working software in minutes. If building is no longer the hard part, how do I know I'm building the right thing?"
lang: en
ref: app-builders
order: 12
part: 2
permalink: /ai/from-request-to-app/
interactive: "what happens when you don't say it?"
piece: "daily list and aggregate dashboard, reviewed by the people using them"
last_modified: 2026-12-25
---

<div class="g-lia" markdown="1">
**Lia's journey** · scene 12

Friday, nine in the morning, demonstration day. In the room are Iara, Aída, Maia, and Otávia, the vendor's representative, who asked to watch. The day before, Bia had asked a generator for an app with the day's list. Caio puts it on the projector. The screen is beautiful, the button is big, and next to each full name there's a red badge: "HIGH RISK."

Bia, of all people, who deleted that word in August. Rule #1 was in the repository; the generator hadn't read it, and nobody opened the screen before the meeting.

Otávia could have taken advantage. She showed hers, run on a dataset with no names. Bia asked about a student with Ian's pattern: position 212. At twenty-four visits a week, his turn would come in nine weeks. "Friday isn't a column," said Caio, who had made the same mistake. Otávia took a note. Then she asked who picked up when he went on vacation. That was a good question too.

Lia put the week's sheet on the table, with what happened at each door. Iara had to take something to the secretary: the screen, the number, or the sheet?
</div>

There's a family of tools that takes a description in natural language and hands back a working app: screen, rules, database, and an address to open on your phone. I call them app builders; the commercial names change every semester and don't matter here.

I held a grudge against them. Years ago I used a generation of tools that promised to write the code for me and handed back a tangled mess nobody could reuse. When the new ones showed up, I looked down on the people who used them. I ate my words.

## What if I can build it, but steamroll someone?

I've been the bulldozer. At a previous job, my product team started doing with AI what another area was slow to deliver: we agreed on a deadline and, once it passed, we generated the material and put it live. The intention was to show, in practice, that specializing had become easier — and it had been agreed with leadership. It got things started. It wasn't the best way. I lacked the empathy a leader should have with other areas, and I damaged the relationship for a good while. In the end, we handed the finished processes over for that area to use and edit, and it turned out great. The road there was turbulent.

Being able to deliver didn't fix the relationship. The app can work while the way you bring it into the world still causes trouble. Keep that in mind while we talk about generating screens: the work doesn't end when they appear.

## What does an app builder do for me?

It makes, in my place, hundreds of engineering decisions: which language to use, how to organize the files, where to store the data, how to publish. And it makes them better than I would. I can say what I need to solve; I don't want to choose frameworks, infrastructure, or security settings without understanding the consequences. So I let it decide. When it proposes reorganizing the code it has just written, I let it do that too. The proposal alone doesn't prove quality: what improved, and what still worked after the change? I've [fixed one thing and broken another](/blog/en/chapter-2-the-frustration-phase/). It's the cheap expertise that [chapter 17](/ai/responsible-generalist/) talks about, with work on my side to check what came back.

That let me do development without being the person writing the code. I spent months [taking my lumps and learning](/blog/en/chapter-5-a-product-person-can-build-with-lovable/) with one of these tools, and the conclusion was a different one: **I became a product person who knows how to ask an engineering team really well. The team, in this case, is an agent.**

Can anyone do it? Building got more democratic. It didn't get simple. [The limitation of these tools is an advantage](/blog/en/non-technical-people-are-better-off-in-lovable/) for anyone who isn't in tech: I don't want to decide architecture, I want that to be decided, and decided well. But someone who understands the bare minimum of chapters [7](/ai/computational-thinking/) and [10](/ai/who-looks-after-the-long-term/) — what a function is, where the data lives, what one layer asks of another — asks better and notices sooner when something has come out crooked.

And notice the verb: it *decides*. What happens to the decisions that aren't engineering decisions?

## What happens when I don't say it?

<div class="g-lia g-lia-missao" markdown="1">
**Provocation:** in the experiment, uncheck "Rules" and "What it does NOT do." Who put that badge and that button in the app — the app builder, or the person who didn't say?
</div>

<div data-widget="pedido"></div>

The app builder never leaves a blank space. Whatever I don't specify, it fills in with what's most common in similar apps. Sometimes the most common thing works. Sometimes the most common thing is a "high risk" badge next to a teenage girl's name.

Hence the question worth asking before every request: *what here do I find so obvious that I didn't even write it down?*

## How do I ask?

The way I'd ask an engineering team. "Change the button" is one request. "Change the button, because people who use a screen reader can't find it" is another: with the why, the team also gets right what I didn't think to ask for. (Sometimes I just send "change the color." That's fine.)

What I learned the hard way:

- **The first request is the one that weighs the most.** I don't start in the app builder. I start by debating it with an assistant: the problem, who uses it, what goes in, what comes out. I walk away with a document a few pages long, revise it, and only then hand it over. It has even come out right on the first try.
- **A big request is no longer a problem.** Models can handle multi-page documents. What's still my job is organizing the solution and **slicing the project** using the cuts from [chapter 10](/ai/who-looks-after-the-long-term/):
  1. *Slice by domain:* instead of asking for ten half-built screens, I ask for one complete domain at a time — first just the morning visit list; then the visit follow-up log; finally the aggregate dashboard.
  2. *Slice by layer (data → rules → front):* I start by making sure where the data is stored and that the counting rule adds up; only then do I polish the screen.
  3. *Separate code, external services, and AI:* repeated math becomes a deterministic function, outside lookups go through an API, and AI enters only where there is open-ended text or ambiguity.
- **After that, short requests with an address.** "It looks ugly," "it's counting wrong," and "what I entered disappeared" go to different layers.
- **Show.** A drawing of the screen, even done by hand, is worth more than three paragraphs.
- **Read what it says it did.** When something breaks, the explanation is usually there.
- **Not there after a few rounds? Is it worth starting over?** Use what you learned to compare the options: fix the current version, return to one that worked, or make a new request. What do you lose with each?

Which slice comes first? The thinnest one that cuts through the whole system and is already useful to someone. For Lia's team: one school, one rule, one pair, from the file that arrives to the visit that gets logged. It's ugly, and it's whole. Ten finished screens with nothing behind them look good and help nobody early tomorrow.

It also helps to look at the screen the way you look at a spreadsheet. The list is a loop with a conditional: for each person, if any rule applied, show them. The button is a function, `log_visit(code, what happened, next step)`. If nobody can say what goes inside the parentheses, the button isn't ready to be requested yet.

This takes practice; there's no other way. If the system at your job can't fail, practice on a side project: an internal tool, something that's only yours.

A fellow teacher was tracking almost eighty students, one spreadsheet per student. I showed him one way, and he built his own system, on his own. He spent about five times more credits than I had — and that is the price of learning, not a flaw. The credit is all his. What made the difference there wasn't the perfect request: it was persisting until it worked. The will to build weighs more than getting it right the first time.

I've [nearly given up after fixing one thing and breaking another](/blog/en/chapter-2-the-frustration-phase/). One way out was asking for more detailed records of what happened: *logs*. In [another difficult round](/blog/en/chapter-4-getting-beaten-up-by-lovable-and-edge-functions/), neither a long document nor a flow diagram got things unstuck. I took the code and errors to another model. I made progress. It wasn't all finished: at least the errors were new.

That's a step missing from simply saying "keep building." When you get stuck, one possible request is: "I did this, expected that, and got this message. Find the stage where it happened; explain before changing anything. Then check this case and one that already worked." The agent's explanation must also match what you observe. Giving the problem another description isn't the same as solving it.

## What changed, in the end: speed?

What changed most for me was being able to build without getting stuck. A quick first version can help uncover the problem; it can also be work to maintain. That's why I still stand by what I wrote back when I was still taking my lumps: [speed isn't the differentiator, autonomy is](/blog/en/chapter-3-autonomy-not-speed/).

## If building got easy, what got hard?

In a product I work on, the tracking board took up a little more than half the screen; the rest was menu and frame. To open a detail, the person switched screens and lost the thread. I described what bothered me to the agent and asked for alternatives. I tried out three ideas, actually working, in the development environment: drag and drop between columns, a side drawer with the item's summary, and a breadcrumb trail at the top for going back without getting lost. I sent the link to the team to try.

The hard part there wasn't building. It was realizing that each column of that board is used by a different team, so what shows up when you hover the mouse has to change from column to column. That's product knowledge, and no model guesses it. One of the three experiments I didn't like — and I rolled it back with one command, because everything was layered and versioned ([chapter 9](/ai/repository-as-memory/)).

Code got cheap. Knowing what to build didn't. I wrote more about this in [Product and UX have never mattered more](/blog/en/product-and-ux-have-never-mattered-more/).

## Am I building the right thing?

Almost everyone who asks for a system asks for a dashboard. At a company where I worked, people asked so often that I dug in my heels: I wasn't going to build it, because nobody was going to use it. What people wanted, looked at up close, was to know right away when a sale came in — the dashboard was for refreshing the page over and over and watching the number change. I set up a bot that sent a message for every sale. It took less than half an hour, with an off-the-shelf tool, and ran for about two and a half years without anyone touching it.

They insisted so much that I ended up building the dashboard. Almost nobody opened it. Those who did were after a button we had put in there: the one for withdrawing the money.

I keep two things from that story. The first: **what a person asks for is a solution; what they have is a problem** — and the two rarely match. The second: I only found out because the thing was in use.

That's why the order I follow is **first the right thing, then the right way**. The first version can be ugly, have steps done by hand, cost more than it should. People who know how to code look at it and say it's junk. Sometimes it is — and it was enough to find out what I needed to find out. Once the thing proves itself, that junk becomes debt, and debt is a great reason to redo it properly.

The right way doesn't only come later; it just isn't the focus. When the debt shows up, we fix it. [Chapter 10](/ai/who-looks-after-the-long-term/) shows people who do it differently and improve the house a little every day, so the agent doesn't work in a place on fire. It's defensible. I still prefer my order.

**If I haven't operated it, I haven't done anything.** And operating isn't publishing: it's putting it in someone's hands and watching. In an old product of mine, the screen for redeeming a prize had a single colored button. To us it was obvious. People got there and didn't know what to do; some said it was a scam. What's in our heads and a product that works are very different things.

What I want to be able to answer about any first version: are people using it? Are they satisfied? Would they come back — or pay — for it? If I can't answer, I haven't learned anything.

## Do I test with made-up data or with real people?

It depends, and the answer starts with the context. I like testing in production: I put it live, see what happens and, if it breaks, roll it back. But I've almost always worked with systems used by companies, with few people at a time, where breaking and undoing was cheap. Rarely with millions of people on the other side.

So, instead of a rule, questions. If it goes wrong, who feels it? Can it be undone? Whose data is it? How many people depend on this today?

For Lia's team, the answers change the plan. The data belongs to teenagers, and an address that has leaked doesn't come back: the team learned that in August. A new screen can go into the hands of the people who do the visits that same week — that's how you learn — with fictional examples, while the real list stays where it's protected. Removing names from real records does not by itself make them anonymous. It doesn't have to be a textbook process. It has to fit the context.

## How confident am I that this works?

When part of the product is AI, that's the question I care about. It isn't how many tests I ran.

Not long ago I had to evaluate audio quality in an AI feature. I tested with synthetic audio and by recording it myself. I was much more confident with what I recorded. A [study on Turkish speech recognition](https://arxiv.org/abs/2611.30694) offers a clue as to why: for estimating the system's errors, an off-the-shelf set of synthetic voices is worth only a few dozen real recordings.

Evaluating this in bulk has a name, *evals*: many cases, sometimes invented by one model and graded by another. I've been uncomfortable with that. It burns a lot of tokens and, most of the time, tells me nothing relevant. And whoever does the grading has habits too: [models used as judges](https://arxiv.org/abs/2306.05685) tend to prefer the longer answer, or the one that comes first, although the best ones agree with people in more than 80% of cases.

So I separate them. What has a rule goes into a test that is as deterministic as possible, like the one in [chapter 8](/ai/ask-for-the-script/): one column with what should come out, another with what came out, and an `IF` comparing the two. What is AI I test with real cases, sometimes by hand.

Matt Pocock says his evals [are the people who use it](https://www.youtube.com/watch?v=mU8WKII1gpk&t=4979s). But he has a lot of people using it, and says he would build batteries of tests if he worked at a model lab. In a [study with nineteen practitioners](https://doi.org/10.1145/3772318.3791069), twelve started by eyeballing it. The researchers defend that look and recommend the next step: turning what you noticed into written criteria.

What evidence would make you confident enough to put this in someone else's hands?

## If code isn't the hard part, what is?

Everything that comes after "it worked on my screen." Where is the data stored? Who can get to it? What happens when the service goes down? Who notices if the count starts going wrong? As I once wrote, [code is not the hard part](/blog/en/code-is-not-the-hard-part/): the hard part is keeping the software standing and secure.

A lot of what I build is just for me. I like building the way people make art: it doesn't need to have a function, it needs to exist in the world. For that, we're in a phase much like that of the first homemade websites — [and that's a good thing](/blog/en/the-webmaster-era-of-vibe-coding/).

The limit shows up when the second person comes in. Then software's usual problems come back all at once, and they're the subject of [chapter 9](/ai/repository-as-memory/).

## When do I call someone?

Less and less do I approve, step by step, what the agent does. More and more I plan and correct course. One thing hasn't changed: I may no longer be the one who writes, but I'm still the one who reviews — and if something bad comes out, the responsibility is mine. Not the agent's, not the app builder's.

That's why I call people in. The questions that make me call:

1. Does it have other people's personal data?
2. Is anyone else going to depend on it to do their work?
3. If it goes down for a day, is someone harmed?
4. Does it deal with money, or decide something about someone's life?

And I call early. At a company where I worked, it took us years to see a pattern: when the client organization's technology team took part in the choice, the product lasted. When it was left out, it treated the thing as a rogue system — and its first move was to take it down. Hiding what you built from the technology team is the shortest path to losing what you built.

## Where would I start?

1. Debate the problem with an assistant until a document a few pages long comes out of it. The seven lines of the mini-PRD ([chapter 7](/ai/computational-thinking/)) are the skeleton.
2. Generate, look, and ask the app builder what it assumed.
3. Put it in someone's hands and watch, without explaining. Decide, from the context, with what data.
4. Answer: do people use it? Are they satisfied? Do they come back?
5. Keep the project in a repository ([chapter 9](/ai/repository-as-memory/)).
6. It worked and it's ugly? Now redo it properly — and call in someone who knows what they're doing.

<figure class="g-peca">
<div class="g-peca-title">Drawing of the round <span>The same list, two requests</span></div>
<div class="gp-cols">
<div class="gp-box bad"><span class="gp-k">What the generator delivered</span><div class="gp-phone"><div class="gp-card"><strong>First and last name</strong><span>Street, number, neighborhood</span><b class="gp-badge bad">HIGH RISK</b><u>Send message</u></div><div class="gp-card"><strong>First and last name</strong><span>Street, number, neighborhood</span><b class="gp-badge bad">HIGH RISK</b><u>Send message</u></div></div></div>
<div class="gp-box ok"><span class="gp-k">With the rules inside the request</span><div class="gp-phone"><div class="gp-card"><strong>E-061 · evening</strong><span>missed the last 4 Fridays</span><b class="gp-badge">next contact: Tuesday, 6:30 p.m.</b><u>Record what happened</u></div><div class="gp-card"><strong>E-014 · day</strong><span>6 absences in a row</span><b class="gp-badge">next contact: Tuesday, 9 a.m.</b><u>Record what happened</u></div></div></div>
</div>
<figcaption>Between one screen and the other, what changed was the request. The second says why the person is there and what to do now, without saying who they are.</figcaption>
</figure>

<div class="g-lia g-lia-diario" markdown="1">
**Lia's logbook**

- **Where we were:** two pairs visited Ian's grandmother in the same week, each with its own protocol. The team put together a search that shows document, version, and page, goes quiet when there's a conflict, and says to ask Iara.
- **In dispute:** a screen can serve a legitimate decision and not serve the people out on the street. Who uses it, who feeds it, and who picks up when it fails?
- **Paths on the table:**
  - *Iara:* a dashboard with the totals, to defend the partnership inside the department. It sustains the work, but doesn't change the day of whoever makes the visits.
  - *Bia:* the morning list and one button to record what happened. It helps out on the street, but reporting stays manual.
  - *Caio:* both outputs from the same base. Nobody types things twice, but the team has one more thing to check and maintain.
- **What the team did, for now:** it redid the request with the rules inside and, that same afternoon, the screen came back with code, day of absence, and next contact. Caio's proposal won: a daily list and a minimal dashboard. Iara extended the trial until December, asked Otávia for a support-only proposal and, to defend the idea, promised the same list to two neighboring regional offices. Nobody asked whether their rules were the same. Working without a phone signal, the pairs' biggest complaint, was left out.
- **Balance of the round:** the app with the day's list is ready. It cost 5 visits.
</div>

<div class="g-box g-key g-concepts" markdown="1">

## What is worth keeping from this round?

- **Request:** the problem, context, and limits guide decisions the builder would otherwise fill in on its own.
- **Building and use:** a working screen lets you test a hypothesis; observing its use can change the hypothesis itself.
- **Operation:** maintaining data, access, availability, and support is part of the delivery. Delegating implementation does not finish that work.

How would you distinguish an implementation problem from an app that correctly does the wrong thing?

</div>

<div class="g-project" markdown="1">

## What about your project?

**This week's twist:** the person you built it for uses your delivery in a way you didn't foresee. Or doesn't use it.

Put a version in the hands of someone who would do that task: a screen, a file, or a service with a manual part, under the testing conditions the context allows. Stay silent and note where the person stopped, improvised, or walked straight past what you thought was essential.

Then ask an agent to explain why they did that and compare it with what they say themselves. Which of the two explanations became the next request?

</div>

<details class="g-aula" markdown="1">
<summary>Take it to class</summary>

#### With AI (45 min): someone else's request

Each group writes the request for a solution to the project's problem. Swap only the texts: each group generates the other's app, without talking to whoever wrote it, and asks the generator for a list of everything it assumed. Put side by side the app that came out, what the writers imagined, and the list. What was missing from all three?

#### Stop (10 min): why did it look ready?

What did the generator guess right, and why do you think it did? What did you let through because the screen was pretty?

#### Defend (30 min): the demonstration

First, someone from another group gets the app and a task ("log a visit"). The people who built it only watch: no explaining, no pointing, no correcting. Then, four chairs: whoever uses it in the street, whoever reports to the funders, whoever sells a competing product, and whoever looks after the data. **The twist:** with the screen projected, someone finds something the project's own rule forbids. Does the demonstration go on?

#### Discussion questions

- Was what was written in the request a problem, or was it already a solution?
- Where did the person testing it get stuck? Would you have predicted that?
- Could the app be used tomorrow by a real organization? With what data? What would change your answer?
- Where does "I can do it" end and "I need someone" begin?

</details>

<div class="g-fontes" markdown="1">

#### Notes

The cases are the author's accounts; names of people, clients, and companies were omitted. The building-series posts document learning phases, dated in the references. The diagnostic request suggested in the chapter is a teaching example, not a literal transcript of those episodes.

On evaluation: Tuncer et al. (2026) work at a technology company and studied Turkish speech recognition, not the quality of generated voices. In their words: "an off-the-shelf synthetic test set is worth only a few dozen real recordings". Zheng et al. (2023) describe how models used as judges favor longer answers and the position in which an answer appears, and above 80% agreement with people for the best ones. Van der Maden et al. (2026) interviewed 19 practitioners; twelve began with what they call "vibe checks". All three were read in the arXiv version. Matt Pocock sells AI programming courses and tools; the passage is between 1:22:59 and 1:23:46 of the interview.

#### References

- Maranhão Filho, É. (2025, April 1). *Chapter 3: autonomy is the differentiator, not speed*. efrem.io. <https://efrem.io/blog/en/chapter-3-autonomy-not-speed/>
- Maranhão Filho, É. (2025, April 14). *Chapter 4: getting beaten up by Lovable and Edge Functions*. efrem.io. <https://efrem.io/blog/en/chapter-4-getting-beaten-up-by-lovable-and-edge-functions/>
- Maranhão Filho, É. (2025, April 22). *Chapter 5: a product person can build with Lovable*. efrem.io. <https://efrem.io/blog/en/chapter-5-a-product-person-can-build-with-lovable/>
- Maranhão Filho, É. (2025, April 25). *Non-technical people are better off in Lovable than in dev tools*. efrem.io. <https://efrem.io/blog/en/non-technical-people-are-better-off-in-lovable/>
- Maranhão Filho, É. (2025, March 26). *Chapter 2: the frustration phase*. efrem.io. <https://efrem.io/blog/en/chapter-2-the-frustration-phase/>
- Maranhão Filho, É. (2025, November 27). *The webmaster era of vibe coding*. efrem.io. <https://efrem.io/blog/en/the-webmaster-era-of-vibe-coding/>
- Maranhão Filho, É. (2026, March 26). *Code is not the hard part*. efrem.io. <https://efrem.io/blog/en/code-is-not-the-hard-part/>
- Maranhão Filho, É. (2026, October 27). *Product and UX have never mattered more*. efrem.io. <https://efrem.io/blog/en/product-and-ux-have-never-mattered-more/>
- Pocock, M. (2026, November 20). *How to actually code with AI* [Video interview]. NetworkChuck. <https://www.youtube.com/watch?v=mU8WKII1gpk>
- Tuncer, N. Y., Türkel, M. S., Korkmaz, F. N., & Bayrak, A. T. (2026). *Synthetic twins: Closing the gap between TTS test sets and real recordings in Turkish ASR evaluation*. arXiv. <https://arxiv.org/abs/2611.30694>
- van der Maden, W., Sadek, M., Xiao, Z., Mottelson, A., Liao, Q. V., & Zhu, J. (2026). Results-actionability gap: Understanding how practitioners evaluate LLM products in the wild. In *Proceedings of the 2026 CHI Conference on Human Factors in Computing Systems*. ACM. <https://doi.org/10.1145/3772318.3791069>
- Zheng, L., Chiang, W.-L., Sheng, Y., Zhuang, S., et al. (2023). *Judging LLM-as-a-judge with MT-Bench and Chatbot Arena*. arXiv. <https://arxiv.org/abs/2306.05685>

</div>
