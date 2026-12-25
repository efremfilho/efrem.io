---
title: "Are we building the same thing?"
subtitle: "Computational thinking, workflows, and the first mini-PRD."
description: "You don't need to write code. You need to break a problem down, draw the flow, and recognize the pieces all software is made of. That's what gives autonomy to anyone who wants to build."
lang: en
ref: computational-thinking
order: 7
part: 2
permalink: /ai/computational-thinking/
interactive: "assemble the algorithm + loop"
piece: "the outreach flow and a mini-PRD"
last_modified: 2026-12-25
---

<div class="g-lia" markdown="1">
**Lia's journey** · scene 7

The list has thirty-seven names and one that exists only in Bia's head. Lia proposes drawing the whole path on the board. Each person had already asked their own agent for that drawing: in Bia's, everything began when the school called; in Caio's, when the spreadsheet arrived; in Lia's, when someone noticed. Those were three ways of getting into the queue.

"Then change the rule," says Iara. Caio brings in [another network's](https://www.joinville.sc.gov.br/wp-content/uploads/2024/11/Protocolo-de-Busca-Pro-ativa-da-Educacao-Basica-de-Joinville.pdf): seven non-consecutive absences in thirty days. He asks the agent to run it on this week's data. The list goes from thirty-seven to fifty-two names, and Ian is still out: thirty days hold four Fridays, sometimes five. Bia proposes hers: the same day of the week, four weeks running. Sixty-one, and Ian is in. The visits are still twenty-four.

That's when Maia walks in, from the organization that pays for the two pairs. Funding renewal gets decided in December, and she needs a "more strategic" flow, showing reach across the whole network. Bia asks what that would change at the nine o'clock door. Maia says she'll send an example and leaves for another meeting.

Each new rule finds more people and leaves more people waiting. In the drawing, the "review" box has no duration. In life, does it?
</div>

<figure class="g-peca">
<div class="g-peca-title">Drawing of the round <span>The list's flow and the price of each rule</span></div>
<div class="gp-flow"><div><strong>Trigger</strong> the school sends the week's attendance</div><div><strong>Count</strong> the script applies the three rules</div><div class="hot"><strong>Review</strong> someone on the team reads the list <em>(how long?)</em></div><div><strong>Visit</strong> twenty-four a week</div><div><strong>Record</strong> what happened and the next step</div></div>
<div class="gp-scroll"><table class="gp-t"><thead><tr><th>Rule</th><th>On the list</th><th>Visited</th><th>Waiting</th><th>Is Ian in?</th></tr></thead><tbody>
<tr><td>5 absences in a row</td><td>37</td><td>24</td><td>13</td><td class="x">no</td></tr>
<tr><td>+ 7 non-consecutive in 30 days</td><td>52</td><td>24</td><td>28</td><td class="x">no</td></tr>
<tr><td>+ same day of the week, 4 weeks running</td><td>61</td><td>24</td><td>37</td><td class="g">yes</td></tr>
</tbody></table></div>
<figcaption>The column that grows along with the list is "waiting." The number of visits depends on people, not on rules.</figcaption>
</figure>

I've always been a builder. Even with a degree in Computer Science, I spent a good part of my career building with low-code and no-code tools and writing, at most, a little bit of script. The old repositories on my GitHub say so in their descriptions, in all honesty: "my lazy scripts." The reason is simple: I hated programming. Not the logic: the precision. I'd forget one parenthesis and that one damn parenthesis would wreck my day.

I don't program today — and I do development all day. The difference is subtle and it changes everything: I don't write line by line. I say what I want to solve, I point to the problem I'm seeing, and the team does it. The team, in this case, is agents that code. It looks a lot more like my product work than like the work of someone who programs. The boring part went to someone who doesn't mind being precise. The part that always interested me stayed with me, and that's what this chapter is about.

You can see that shift in my own writing. For years, my biggest decision when choosing a low-code tool was [what I would give up to get something ready-made](/blog/en/what-i-give-up-with-low-code/). With agents that code, that math changed, and those tools lost a good part of their value for me: today I see them making sense where the organization restricts what can be installed and who can program. I started to [work on code without opening the code](/blog/en/the-problem-is-being-a-mere-proxy-for-ai/): I question, I document the decisions, and I ask for explanations. What lost no value at all is what those drag-and-drop boxes taught me: how to draw the flow.

## What changed, and what didn't?

**What changed** is who has to be precise. The computer is dumb: it does literally what it was told. Write "Ola", without the accent, where the program expected "Olá", and it returns "unexpected value." A language model forgives the accent, the swapped letter, the half-finished sentence — and translates what I meant into the precision the machine demands. Being precise was the boring part. It was what kept almost everyone on the outside.

**What didn't change** is that someone has to turn a messy problem into something a machine can execute. That has a name: **computational thinking**. Jeannette Wing, who popularized the term, was already arguing that it's a skill for everyone, not just for people in computing.

In Brazil, the idea made it all the way into the guidelines of a program that has nothing to do with computing. The National Curriculum Guidelines for undergraduate Business Administration programs ask that graduates know how to:

> formulate problems and their solutions in such a way that the solutions can be effectively carried out by an information-processing agent, involving the stages of problem decomposition, pattern identification, abstraction, and the design of a sequence of steps for the resolution. (my translation)

"An information-processing agent." When it was written, that was an abstract expression. Today it's literal: it's the AI agent open on your screen, waiting for you to formulate the problem.

That's the focus of the course I teach at FGV EPPG, a school of public policy in Brasília: understanding that you can automate with code, deterministically, and that AI has to be used in a way that [builds our critical thinking](/blog/en/how-to-teach-critical-use-of-ai/) instead of replacing it.

## Where does AI enter this workflow?

Lia's list has two overlapping diagrams, and mixing the two ties beginners in knots:

| Workflow | What happens in it | Where AI enters |
|---|---|---|
| **1. Building and improving the service** | The team debates the problem, asks for code, compares outputs, tests, and reviews | AI works as a building partner (writes the script, suggests the screen, explains an error) |
| **2. The service helping someone** | Receives absences, applies the counting rule, prepares contact, and records the response | May have no AI running at all (if it is just the counting script) or use AI in one specific step (such as summarizing a visit note) |

If a model summarizes each new visit note, it participates in operations. If it wrote the code that filters the list once, it helped build a routine that can run without it. In both cases, someone needs to understand what enters, what changes, and what the next person receives. Draw both paths: which one contains the difficulty you want to address now?

## How do you think through a problem for a machine?

Take Lia's problem as the example: teenagers who stop going to school, and a small team to go after them.

1. **Decompose.** "Reduce school dropout" isn't a problem you can solve; it's an umbrella. Broken into parts: know who is missing school; decide who to reach out to first; make the contact; record what happened; learn from the record. Each part has a different owner, different data, and a different deadline.
2. **Recognize patterns.** Absences on Fridays in night classes. Absences that start after the July school break. Siblings who disappear together. A pattern is what lets you move past case by case.
3. **Abstract.** Decide what matters and what gets left out. For the first screening, what matters is the run of absences; the name, the address, and the math grade don't. Abstracting well also protects data, as a bonus ([chapter 3](/ai/data-and-privacy/)).
4. **Write the step-by-step.** The algorithm: an unambiguous sequence that two different people — or a person and a machine — would carry out the same way.

## Can you draw your process?

One way to test whether you understand a process is to try to draw it as a flow: what **goes in**, what **repeats**, where something gets **decided**, what **comes out**. If you can't, the problem isn't ready to be automated yet, by AI or by anything else.

<div class="g-lia g-lia-missao" markdown="1">
**Provocation:** put the six steps in order. Then look at the number five, in the fourth step: who should decide that number, and based on what? And what does it do with someone who only misses Fridays?
</div>

<div data-widget="fluxo"></div>

Two things in this exercise are worth their weight in gold. The first: the number five. It isn't technical, it's a **decision** that someone has to make and justify: why five absences in a row, and not three? And it has an effect nobody wrote down: someone who only misses Fridays never gets to five in a row. The second: the step that belongs to a person. It's in the flow by choice, not because the technology can't do it.

Drawing a flow doesn't depend on a drag-and-drop tool. It's thinking algorithmically, and it's still what I hand to the agents to implement. Two rules of thumb I carry from those days: every flow starts with a **trigger** (someone clicked, a file arrived, the clock struck seven in the morning), and **a flow has to fit on one page**. Didn't fit? That's two flows. When one piece keeps breaking, I swap out just that piece.

## Which sentence fits in the diamond?

The diamond in the flow accepts only one kind of sentence: one that is true or false. "Ian misses a lot of classes" doesn't fit, because nobody knows how many is a lot. "Ian missed the last four Fridays" fits. That's the first job of **logic**, and it belongs to people: turning an impression into a sentence you can check.

Then come three words you already use all day long:

- **AND** is only true if both parts are true. It narrows the list.
- **OR** is true if at least one of them is. It widens the list.
- **NOT** turns the sentence inside out.

The team's three rules are an OR:

<figure class="g-sheet">
<div class="g-sheet-bar"><span>E2</span><code>=OR(B2&gt;=5,C2&gt;=7,D2&gt;=4)</code></div>
<div class="g-sheet-scroll"><table><thead><tr><th></th><th>A</th><th>B</th><th>C</th><th>D</th><th class="out">E</th><th class="out"></th></tr></thead><tbody>
<tr class="h"><th>1</th><td>Code</td><td>Absences in a row</td><td>Absences in 30 days</td><td>Weeks in a row, same day</td><td class="out">with OR</td><td class="out">what if it were AND?</td></tr>
<tr><th>2</th><td>E-014</td><td>6</td><td>6</td><td>2</td><td class="out">TRUE</td><td class="out">FALSE</td></tr>
<tr><th>3</th><td>E-037</td><td>2</td><td>8</td><td>2</td><td class="out">TRUE</td><td class="out">FALSE</td></tr>
<tr class="hit"><th>4</th><td>E-061 (Ian)</td><td>1</td><td>4</td><td>4</td><td class="out">TRUE</td><td class="out">FALSE</td></tr>
<tr class="no"><th>5</th><td>E-083</td><td>1</td><td>1</td><td>1</td><td class="out">FALSE</td><td class="out">FALSE</td></tr>
<tr><th>6</th><td>E-102</td><td>5</td><td>9</td><td>4</td><td class="out">TRUE</td><td class="out">TRUE</td></tr>
</tbody></table></div>
<figcaption>One word changes the whole list. With OR, four people get in. With AND, one is left, and Ian disappears again.</figcaption>
</figure>

In a spreadsheet and in code, this is everything that fits inside an `IF`. The hard part is that everyday language doesn't warn you when it changes its mind:

- **"Or" has two meanings.** In "coffee or tea?", you're expected to pick one. For the computer, OR accepts both at once.
- **"And" is sometimes OR.** "Bring me the day students and the evening students" means both groups. Written as `shift is day AND shift is evening`, it brings nobody: no one studies in both.
- **The IF doesn't run in reverse.** "If they missed five in a row, they go on the list" doesn't say that everyone on the list missed five in a row. It doesn't say that whoever didn't miss five is fine, either. Ian is in both exceptions.
- **The opposite of "all" isn't "none."** "Not all the schools sent their attendance" means that at least one didn't. It could be one, it could be eleven.

<div data-widget="logica"></div>

If you tripped on any of them, you're in good company. [A group interviewed seven students](https://doi.org/10.1145/1404520.1404527) of computing and engineering who had already passed a course on digital circuits. It asked them to translate English sentences into logic. On "if… then…", nobody got it right. They are seven people, not a measurement of the world, but they were people who had passed.

AI slips too, and in a similar place. [Researchers at Google DeepMind](https://doi.org/10.1093/pnasnexus/pgae233), an interested party, gave the same logic problems to people and to language models. Both did better when the conclusion matched what is already believed about the world, and worse when it didn't. So, before accepting a condition written by an agent, ask for cases, not for an explanation:

```
Write the rule in one line, using only AND, OR, and NOT.
Show me one case that gets in by each part and one that gets in by none.
Show me the strangest case, where the rule gives a result I wouldn't expect.
And when information is missing, what happens?
```

And the loop? It lives on that same sentence. One condition says who gets in on each pass; another says when to stop. "Repeat until the table ends" ends. "Repeat until nobody misses class anymore" may never end. In [chapter 16](/ai/real-cases/), the team finds out it wrote the first and forgot the second.

## If you map processes, are you already doing software engineering?

For the most part, yes. Anyone who has covered a wall in colored paper to understand how a request moves through an organization has made the same decisions a software team makes. They just gave them other names:

| On the process map | In software engineering | In Lia's list |
|---|---|---|
| A box with a verb | **Function**: does one thing and has a name | count the absences |
| The arrow between two boxes | **Data** passed from one to the other, in an agreed format | code, shift, and the rule that put the person on the list |
| The diamond | **Conditional**, with AND, OR, and NOT | five in a row OR seven in thirty days OR same weekday? |
| The arrow that goes back | **Loop** | every week, with the new attendance records |
| Each area's swimlane | **Module**: who looks after what | the school, the team, the pairs |
| The handoff from one lane to another | **Interface**; if it's another computer, an API | the file the school sends |
| "It didn't fit on one page" | **Slicing** | the count on one side, the visit log on the other |
| "Who checks before it goes out?" | **Test and review** | ten cases counted by hand; one person reviews another |

The most useful rule is in the first row: **one box, one verb**. "Count and notify" is two boxes. They change for different reasons and go wrong in different ways: the count gets the math wrong; the notice gets the tone or the timing wrong. Kept apart, you can request, test, and replace one without touching the other. And you can say so to the agent in plain words:

```
Separate counting from notifying.
Counting receives the week's attendance and returns codes, each with its rule.
Notifying receives a code and prepares the text. It doesn't send.
```

Lia's team has been doing this since the first week, without calling it by name. It separated the rule from the data when it wrote the formula. It took the agreement out of three conversations and put it on a page. It left the names with the school and worked with codes. Each time, someone asked who needs to know what, and the cut went there.

One catch: the map usually gives you good functions, and doesn't always give you good modules. [Chapter 10](/ai/who-looks-after-the-long-term/) shows why.

## So I don't need to learn to code?

It's the question that always comes up. Writing code, probably not. Reading it, yes — but reading, to me, means knowing how to read, not necessarily reading every line. I often ask AI to explain in natural language what a passage does. And reading code, today, is in large part reading English with patience. The process I ask of any class is this: **ask in natural language, let the agent generate, and then understand what the code is doing.** Didn't understand a passage? There are plenty I don't understand either. I copy it, paste it into an assistant, and ask.

I [wrote that I was learning code as a side effect](/blog/en/chapter-7-learning-code-as-a-side-effect/). My goal was still to get better at product and be able to ask for implementation. But reading the answer made me want to understand what was happening. I didn't have to decide "I'm becoming a technical person" before I started learning.

Matt Pocock, who has been programming for years and sells courses on programming with AI (an interested party, then), [answers in a similar way](https://www.youtube.com/watch?v=mU8WKII1gpk). Asked whether anyone still needs to learn a specific programming language, he said no: that's the tactical part. What matters is reading enough to understand where the boundaries between parts are, and learning the words. "All of those are just words," he says: you learn them, you prompt the agent, and the agent can care about it. He has a drama degree, by the way, and taught himself to code.

Karim Lakhani, a Harvard Business School professor who studies work with AI and takes part in the courses the school sells on the subject, tells [a story he heard from Stephen Wolfram](https://www.youtube.com/watch?v=vFOnDsy58NU&t=1031s), who spent decades building languages for computers to do math, integrals included. Do the first integrals by hand, to understand how it works. The next hundred, let the machine do: watching a thousand integrals solved teaches more than doing the next forty by hand. I agree, in the sense of learning: the first times need to be manual, or done the classic way. But you won't get to do much by hand. Outside the classroom, nobody will ask you to compute an integral without a calculator or software.

Five ideas help you start reading. All of them have already appeared in this guide, almost always in a spreadsheet; here they get names. On the classroom board I draw the five along the bottom, returning to that same equation `f(x, y) = 3x + 2y` from [chapter 4](/ai/how-machines-learn/):

1. **Function**: a name, parentheses and, inside them, whatever it needs to do its work. In math it's `f(x, y) = 3x + 2y`. In a spreadsheet, `=SUM(2,3)` is a ready-made function someone wrote; you can also create your own (`=MADE_BY_ME(2,3)`) or use a function that queries an external service right from the cell — like `=GOOGLEFINANCE("CURRENCY:USDBRL")` to fetch an exchange rate from the internet.
2. **Variable**: a name for a value that can change. In the function `f(x, y) = 3x + 2y`, an arrow on my board points to `x` and `y`. In a spreadsheet, it's every cell: `A1` is still `A1` when the number inside it changes. In a contract, it's "the seller": defined once at the top, it holds for the rest of the text — and, if the person changes, the whole contract still stands. In code, a simple visual clue: it's almost always the name that comes before the `=` sign (`num_1 = 2`).
3. **Conditional**: the `IF (comparison) DO`. If you know how to use `=IF(A1>=5,"contact","ok")` in a spreadsheet, you already know what an `if` is in code.
4. **Loop**: repeating an action across a sequence. On the board I write three examples in steps: *do from 1 to 10*; *do for all students*; *do for all Business Administration students* — and I draw an arrow from **conditional** into that last one. That's how almost every filter works: a loop with a conditional inside it. Six rows or six million, the code is the same.
5. **API**: a function that lives on another computer. Think of a restaurant: the dining room doesn't walk into the kitchen. It places the order with whoever is serving, who takes it in, waits, and brings it back — and there's a protocol for that, down to the right door to go through without bumping into someone coming out. When the spreadsheet fetched the exchange rate outside, or when the agent "checks the map" and "creates a card on the board," it went through an API.

<figure class="g-board">
	<div class="g-board-title">Classroom board · Computational thinking summary <span>From school equations to reading scripts</span></div>
	<div class="g-board-cols-4">
		<div class="g-board-box accent">
			<span class="g-board-kicker">1. Functions</span>
			<code class="g-board-math">f(x, y) = 3x + 2y</code>
			<ul class="g-board-list">
				<li><strong>Built-in:</strong> <code>=SUM(2,3)</code></li>
				<li><strong>Custom:</strong> <code>=MADE_BY_ME(2,3)</code></li>
				<li><strong>External:</strong> <code>=GOOGLEFINANCE(...)</code></li>
			</ul>
		</div>
		<div class="g-board-box">
			<span class="g-board-kicker">2. Variables (← x, y)</span>
			<code class="g-board-math">num_1 = 2
num_2 = 3</code>
			<ul class="g-board-list">
				<li><strong>In math:</strong> the <code>x</code> and <code>y</code>.</li>
				<li><strong>In sheets:</strong> every cell (<code>A1</code>, <code>B2</code>).</li>
				<li><strong>In code:</strong> the name before <code>=</code>.</li>
			</ul>
		</div>
		<div class="g-board-box teal">
			<span class="g-board-kicker">3. Conditionals</span>
			<code class="g-board-math">IF (comparison)
  DO</code>
			<ul class="g-board-list">
				<li><strong>Sheet:</strong> <code>=IF(A1>=5,"contact","ok")</code></li>
				<li><strong>Code:</strong> <code>if absences_in_a_row >= 5:</code></li>
			</ul>
		</div>
		<div class="g-board-box ok">
			<span class="g-board-kicker">4. Loop (repeat)</span>
			<code class="g-board-math">FOR EACH item:
  ↳ IF (condition)</code>
			<ul class="g-board-list">
				<li>Do from <code>1 to 10</code>.</li>
				<li>Do for <em>all students</em>.</li>
				<li><strong>← Conditional:</strong> for <em>Business Admin. students</em>.</li>
			</ul>
		</div>
	</div>
	<div class="g-board-note">
		<strong>5. API + Modularization:</strong> when a function lives in another system (like an order going from the dining room to the restaurant kitchen) or when we split a big action (<code>Register</code> → <code>1. Check if exists</code> + <code>2. Create</code>), we use the same logic of independent boxes talking through inputs and outputs.
	</div>
	<figcaption><strong>Board sources:</strong> adapted from the author's FGV EPPG classroom whiteboard (Maranhão Filho, 2026), combined with Jeannette Wing's framing of computational thinking (2006) and Brennan &amp; Resnick's computational concepts (MIT Media Lab, 2012).</figcaption>
</figure>

<div data-widget="loop"></div>

With these five, most of the scripts an agent writes stop looking like hieroglyphics. Two small things help with the reading: a line that starts with `#` is a **comment**, a note for people that the computer ignores; and a **library** is a package of functions other people have already written. The tutorials I use in class are open on [my GitHub](https://github.com/efremfilho/python_scripts/tree/master/tutorials), and a good exercise is to open any of them in an assistant and ask: "explain what's happening here, line by line."

## What does VLOOKUP do when nobody is watching?

If a single formula can show what a loop is, it's `VLOOKUP`. You hand over a code and a table, and it returns what sits next to it. It looks like one step. Inside, it behaves like someone running a finger down the column:

<figure class="g-sheet">
<div class="g-sheet-bar"><span>E2</span><code>=VLOOKUP("E-061",A2:C6,3,FALSE)</code></div>
<div class="g-sheet-scroll"><table><thead><tr><th></th><th>A</th><th>B</th><th>C</th><th class="out"></th></tr></thead><tbody>
<tr class="h"><th>1</th><td>Code</td><td>School</td><td>Shift</td><td class="out">is this it?</td></tr>
<tr class="no"><th>2</th><td>E-007</td><td>school 3</td><td>day</td><td class="out">no; next</td></tr>
<tr class="no"><th>3</th><td>E-014</td><td>school 1</td><td>day</td><td class="out">no; next</td></tr>
<tr class="hit"><th>4</th><td>E-061</td><td>school 8</td><td>evening</td><td class="out">yes; returns "evening" and stops</td></tr>
<tr class="skip"><th>5</th><td>E-083</td><td>school 5</td><td>day</td><td class="out">never looked</td></tr>
<tr class="skip"><th>6</th><td>E-102</td><td>school 3</td><td>evening</td><td class="out">never looked</td></tr>
</tbody></table></div>
<figcaption>Five rows or five million, the recipe is the same. The program may take shortcuts to go faster; the result has to be the one you would get by looking at them one by one.</figcaption>
</figure>

```
FOR EACH row in the table, from top to bottom:
    IF the row's code equals the one I'm looking for:
        return the requested column and stop
IF the table ended: return "not found"   ← that's the #N/A
```

All five ideas are in there. The function is `VLOOKUP`. The variables are the values inside the parentheses. The loop goes down the rows, the conditional asks "is this it?" and, if the table lives in another system, the lookup becomes an API. Now drag the formula down tomorrow's visit list, and you have two loops, one inside the other: for each visit, go down the table.

Two of `VLOOKUP`'s quirks apply to any code an agent writes. If two records share the same code, it [keeps the first one](https://support.google.com/docs/answer/3093318?hl=en) and doesn't mention there was another. And if you forget the `FALSE` at the end, it accepts an approximate value and can bring back the wrong row looking perfectly right. In both cases, the spreadsheet shows no error at all. That's why it's worth asking every script that looks something up: what do you do when you find two? And when you find none?

## How do you ask?

In the product world, the document that describes what's going to be built is called a PRD (*product requirements document*). You don't need forty pages. Seven lines give you the skeleton, and in practice they are the context from [chapter 2](/ai/context/):

```
Problem:             teenagers stop attending and the team only finds out weeks later.
Who uses it:         2 pairs in the field and 1 coordinator. Almost always on a phone.
What goes in:        the weekly attendance list from the 12 schools (codes, not names).
What comes out:      who to reach this week, with the rule that put each person there.
Rules:               5 absences in a row, 7 scattered ones in 30 days,
                     or 4 weeks missing the same weekday puts someone on the list.
                     Nobody is labeled "at risk"; the list shows the situation, not the person.
                     The decision to reach out to the family always belongs to someone on the team.
What it does NOT do: doesn't send messages on its own; doesn't store addresses; doesn't cross-check social benefits.
It worked if:        the list matches 10 cases the team counted by hand.
```

The three rules are the ones the team put together in the scene, one of them borrowed from [another school system's protocol](https://www.joinville.sc.gov.br/wp-content/uploads/2024/11/Protocolo-de-Busca-Pro-ativa-da-Educacao-Basica-de-Joinville.pdf). The most important lines, though, are the last two. Saying what the system does **not** do is where ethics and safety live. And saying how you're going to **check** is what separates building from hoping.

Today's models can take requests much bigger than seven lines, and in [chapter 12](/ai/from-request-to-app/) I tell how I turn this skeleton into a document of a few pages. But if the seven aren't clear, the extra pages only spread the confusion. When the idea is still raw, I add two questions: how is this solved today? And why now?

## What do the people who research this say?

I went and checked my list against the list of the people who study the subject. Three findings.

**The list matches on the concepts and comes up short on the practices.** One of the most widely used frameworks for teaching computational thinking ([Brennan & Resnick, 2012](http://scratched.gse.harvard.edu/ct/files/AERA2012.pdf)) separates concepts — sequences, loops, conditionals, data — from practices: being incremental and iterative, **testing and debugging**, reusing and remixing, and **abstracting and modularizing**. Conditionals, loops, and modularizing are on my board. Testing and debugging I hadn't written down, and it's the clearest gap. So here's the addition: knowing how to ask for a test and knowing how to read an error message.

**Reading isn't enough if nobody checks.** The people who research how programming is taught after generative AI land close to my bet: writing weighs less, and reading, testing, and verifying weigh more. The warning comes attached. Without those skills, users risk becoming "mere consumers of the generated content," taking it on faith ([Denny et al., 2023](https://doi.org/10.48550/arXiv.2306.02608)). And there's a result that stings: watching novice students who were programming with AI, one group found that those who struggled the most thought they had done better than they did, and "finished with an illusion of competence" ([Prather et al., 2024](https://doi.org/10.48550/arXiv.2405.17739)). Understanding what came back gives a feeling of mastery that isn't always mastery.

**People from outside the field need exactly this.** A study on what it's like to program with AI notes that people who program without coming from computing often lack the habit of decomposing a problem into subproblems — and that using a code-generating model well requires exactly that ([Sarkar et al., 2022](https://doi.org/10.48550/arXiv.2208.06213)).

What the research doesn't say yet: the studies I found were done with computing students or with professionals, on short tasks. About people who build with agents without ever having programmed — you, maybe — there's almost no measurement. And APIs and layers (which I open up in [chapter 10](/ai/who-looks-after-the-long-term/)), essential as they are to me, barely show up in the classic frameworks I consulted. It may be that I'm seeing something the schools haven't seen yet. It may just be the occupational bias of someone who works in product.

## What does this have to do with autonomy?

I started writing about building without depending on a development team long before generative AI. Years ago I published a [guide to building MVPs without developers](https://github.com/efremfilho/mvp.without.dev). What low-code tools promised, generative AI delivered on another scale: today a person who understands a problem can get to a working product.

I think that's really cool. As I wrote back when I was still wrestling with the first tools: [speed is not the differentiator, autonomy is](/blog/en/chapter-3-autonomy-not-speed/). More people can build, [because building now happens in natural language](/blog/en/my-bb-digital-week-talk-on-experimentation-with-genai/).

And there's a condition. The tools democratized the *doing*; the *thinking* still belongs to each person. Someone who can't decompose a problem asks for "a school dropout app" and gets a generic, pretty app. Someone who can asks for what they need — and gets it.

Anyone who wants to change something by building with technology needs two legs: generative AI literacy and computational thinking. One without the other limps.


<div class="g-lia g-lia-diario" markdown="1">
**Lia's logbook**

- **Where we were:** six of the twenty-four visits moved to after six in the evening, because the queue always left the evening students at the bottom. Ian's grandmother said he closes up the neighborhood market on Fridays. The school had already notified the Child Protection Council.
- **In dispute:** find more people, or take better care of those already found? What decision is the drawing hiding when it just says "review"?
- **Paths on the table:**
  - *Caio:* use all three rules and show which one brought each person in. Nobody disappears, but thirty-seven names wait.
  - *Bia:* five in a row and "same day of the week," without the other network's rule. The queue is shorter, but the choice rests on the cases she knows.
  - *Lia:* settle the scope with the three rules and decide the exceptions herself. It fits the deadline, but creates a queue that goes through a single person.
- **What the team did, for now:** it recorded the flow and the mini-PRD with Caio's three rules and with exceptions going through Lia. "And when you're in a meeting?" asked Bia. Nobody answered. Caio implements the count with his agent; Bia, the phone version; Lia, the rules. Each person reviews what another one did.
- **Balance of the round:** a one-page flow and a mini-PRD are ready. They cost 4 visits.
</div>

<div class="g-box g-key g-concepts" markdown="1">

## What is worth keeping from this round?

- **Decompose and abstract:** separate the problem into parts and choose what matters for the task.
- **Variable and function:** name a value and a piece of work that can be called again.
- **Conditional and loop:** decide according to a rule and repeat an action. The flow helps reveal both, and so does `VLOOKUP`.
- **Logic:** a rule is a sentence that is true or false. AND narrows, OR widens, NOT turns it inside out, and the IF doesn't run in reverse.
- **One box, one verb:** separate functions so you can request, test, and replace them one at a time. A good process map already does this.
- **API:** a function that lives on another computer; you ask through an agreed entry point.
- **Limits and checking:** saying what the system does not do, and how someone will check it, is also design.

If the screen shows a wrong total, how do these distinctions help formulate a better request than "fix everything"?

</div>

<div class="g-project" markdown="1">

## What about your project?

**This week's twist:** two people in the project use the same word for different things. "Urgent," "served," "up to date": almost every project has one.

Ask each of them to write the rule as a condition, with AND, OR, and NOT, without talking to the other. Give both to the agent and ask for ten cases: who gets in by both, who gets in by only one, who gets in by neither. The ones who get in by only one are the conversation that was missing.

After that conversation, draw the whole path, from entry to delivery, on one page, and put the agreed rule in the diamond. Which question did the drawing bring up that the conversation hadn't?

</div>

<details class="g-aula" markdown="1">
<summary>Take it to class</summary>

#### Warm-up (10 min): coffee as an algorithm

Each pair writes the step-by-step for a pour-over coffee, for someone who has never seen a kitchen. Another pair carries it out *literally*, in mime. Where it gets stuck, a step, a decision, or a definition is missing.

#### With AI (45 min): services are missing where?

You're advising a city government that wants to know where public services are missing, or a pharmacy chain that wants to know where to open a store. With an open dataset or a maps service, put together the spreadsheet of establishments in a region. On paper, before the code: the flow on one page and the seven-line mini-PRD. Write "services are missing here" as a condition, with AND, OR, and NOT, and run it. Then swap one OR for an AND. Which neighborhoods come onto the map, and which leave it?

#### Stop (10 min): predict before you run

One group projects a piece of the script the agent wrote. Before running it, each person writes down what they think will come out. Run it, change a value, rename a variable in just one place. What broke, and what does the error message say?

#### Defend (25 min): the same word, three rules

Put the maps side by side. The data is the same; the rules aren't. In which neighborhood do the groups disagree, and who gains from each rule? **The twist:** there's only money for one neighborhood. Someone changes one word in the condition, and that person's neighborhood moves to the top. Would you notice?

#### Discussion questions

- In Lia's flow, who should decide the number of absences that triggers the contact? Based on what?
- Say a sentence from your day in which "or" means "one of the two," and another in which it means "at least one." Which one would the computer understand?
- "Not all the schools replied." What can you conclude? And what can't you?
- What's hardest to write in the mini-PRD for your own work: what goes in, the rules, or what the system does **not** do? Why?

</details>

<div class="g-fontes" markdown="1">

#### Notes

The passages used in the research section. Brennan and Resnick (2012): concepts "sequences, loops, parallelism, events, conditionals, operators, and data"; practices "being incremental and iterative, testing and debugging, reusing and remixing, and abstracting and modularizing". Denny et al. (2023, section 4; final version published in *Communications of the ACM*, 2024): "Without the skills to read, test and verify that code does what is intended, users risk becoming mere consumers of the generated content". Prather et al. (2024, abstract): a study with 21 students; those who struggled "thought they performed better than they did, and finished with an illusion of competence". Sarkar et al. (2022): "End-user programmers often lack computational thinking skills [...], such as the ability to decompose problems into subproblems [...]. However, effective use of LLMs such as Codex requires such skills."

The rule of seven alternating absences in thirty days comes from the Joinville protocol (2024), which opens a case after five consecutive absences or seven alternating ones within that interval. The rule of four weeks on the same weekday is invented for the story.

Matt Pocock sells AI programming courses and tools and promotes a course in the interview itself (Pocock, 2026, 1:43–1:44); he is an interested party. Passages used in this chapter: the programming language as the tactical part and reading to see boundaries (1:36); "all of those are just words" (1:39); his drama degree (1:39–1:40). The integrals story is in Lakhani's interview (2026, minutes 17:11 to 18:24); he is also an interested party, as chair of the school's AI institute who promotes its courses. The story is Stephen Wolfram's; Wolfram's original conversation was not consulted.

The behavior of `VLOOKUP` was checked in Google's help pages (Google, n.d.): without the last argument, it uses an approximate match, which assumes a sorted column; with `FALSE`, an exact match; with more than one identical record, it returns the first. The table linking process maps and software engineering is a teaching construction of this guide.

On logic: Herman et al. (2008) interviewed seven undergraduates who had completed a digital logic course the previous year. On the conditional, in their words: "no subject was able to correctly translate or interpret the statement"; all but one recognized the form "if A then B". The same paper notes that, in everyday English, "or" often excludes having both. For Lampinen et al. (2024), the abstract and results were read, in the open-access version. The table with five cases is made up; the three rules are the story's.

#### References

- Brazil, Ministry of Education, National Council of Education. (2021). *Resolução CNE/CES nº 5, de 14 de outubro de 2021* [National Curriculum Guidelines for undergraduate programs in Administration]. <https://portal.ufrrj.br/wp-content/uploads/2016/10/rces005_21.pdf>
- Brennan, K., & Resnick, M. (2012). *New frameworks for studying and assessing the development of computational thinking* [Paper presentation]. Annual Meeting of the American Educational Research Association, Vancouver, Canada. <http://scratched.gse.harvard.edu/ct/files/AERA2012.pdf>
- Denny, P., Prather, J., Becker, B. A., et al. (2023). *Computing education in the era of generative AI*. arXiv. <https://doi.org/10.48550/arXiv.2306.02608>
- Google. (n.d.). *VLOOKUP*. Google Docs Editors Help. Retrieved December 25, 2026, from <https://support.google.com/docs/answer/3093318?hl=en>
- Herman, G. L., Kaczmarczyk, L., Loui, M. C., & Zilles, C. (2008). Proof by incomplete enumeration and other logical misconceptions. In *Proceedings of the Fourth International Workshop on Computing Education Research* (pp. 59–70). ACM. <https://doi.org/10.1145/1404520.1404527>
- Joinville, Secretaria de Educação. (2024). *Protocolo de busca pró-ativa da educação básica de Joinville* [Proactive school outreach protocol]. <https://www.joinville.sc.gov.br/wp-content/uploads/2024/11/Protocolo-de-Busca-Pro-ativa-da-Educacao-Basica-de-Joinville.pdf>
- Lakhani, K. R. (2026, October 30). *Harvard AI professor: The people most at risk from AI aren't who you think* [Video interview]. Silicon Valley Girl. <https://www.youtube.com/watch?v=vFOnDsy58NU>
- Lampinen, A. K., Dasgupta, I., Chan, S. C. Y., Sheahan, H. R., Creswell, A., Kumaran, D., McClelland, J. L., & Hill, F. (2024). Language models, like humans, show content effects on reasoning tasks. *PNAS Nexus*, *3*(7), Article pgae233. <https://doi.org/10.1093/pnasnexus/pgae233>
- Maranhão Filho, É. (2020). *mvp.without.dev: How-to for MVPs without a need of developers* [GitHub repository]. <https://github.com/efremfilho/mvp.without.dev>
- Maranhão Filho, É. (2025, April 1). *Chapter 3: autonomy is the differentiator, not speed*. efrem.io. <https://efrem.io/blog/en/chapter-3-autonomy-not-speed/>
- Maranhão Filho, É. (2025, May 2). *Chapter 7: learning code as a side effect*. efrem.io. <https://efrem.io/blog/en/chapter-7-learning-code-as-a-side-effect/>
- Maranhão Filho, É. (2026, July 13). *How do you teach people to use AI critically? A call for help*. efrem.io. <https://efrem.io/blog/en/how-to-teach-critical-use-of-ai/>
- Maranhão Filho, É. (2026, July 15). *The problem is being a mere proxy for AI*. efrem.io. <https://efrem.io/blog/en/the-problem-is-being-a-mere-proxy-for-ai/>
- Maranhão Filho, É. (2026, May 13). *What I give up with low-code, and why that's changing*. efrem.io. <https://efrem.io/blog/en/what-i-give-up-with-low-code/>
- Maranhão Filho, É. (2026, October 28). *My BB Digital Week talk on experimentation with GenAI*. efrem.io. <https://efrem.io/blog/en/my-bb-digital-week-talk-on-experimentation-with-genai/>
- Pocock, M. (2026, November 20). *How to actually code with AI* [Video interview]. NetworkChuck. <https://www.youtube.com/watch?v=mU8WKII1gpk>
- Prather, J., Reeves, B., Leinonen, J., MacNeil, S., et al. (2024). *The widening gap: The benefits and harms of generative AI for novice programmers*. arXiv. <https://doi.org/10.48550/arXiv.2405.17739>
- Sarkar, A., Gordon, A. D., Negreanu, C., Poelitz, C., et al. (2022). *What is it like to program with artificial intelligence?* arXiv. <https://doi.org/10.48550/arXiv.2208.06213>
- Wing, J. M. (2006). Computational thinking. *Communications of the ACM, 49*(3), 33–35. <https://doi.org/10.1145/1118178.1118215>

</div>
