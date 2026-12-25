---
title: "Who looks after the long term?"
subtitle: "Complexity, layers, and deep modules."
description: "The agent solves today's task. Looking after how the system will change stays with whoever builds, even without reading every line."
lang: en
ref: long-term
order: 10
part: 2
permalink: /ai/who-looks-after-the-long-term/
interactive: "layers: one tap from the screen to the data"
piece: "the rules in one place"
last_modified: 2026-12-25
---

<div class="g-lia" markdown="1">
**Lia's journey** · scene 10

October recess. One week with no attendance to count. Iara wants a screen for the demonstration, set for two weeks from now. Caio wants to tidy up the house. "What house?" asks Lia. "It's working."

Caio runs a test in front of everyone. He asks the agent: "suppose the department changes the evening limit from five to three; make the change." Within a minute, the agent says it's done, and the ten test cases pass. Bia goes looking for the number with her own eyes. It's still five in the pairs' spreadsheet, on the instruction page, and in the text of the message to schools. Four places, one changed.

And there was a fifth, which wasn't in any file. Eight exceptions had been waiting for Lia's decision since week seven. One of them lost its turn: the school closed for the recess before the answer came. "That's also a way for the system to be a mess," says Bia. "The system, in this case, is me," Lia answers. Tidy the house or dress the window?

By Wednesday, the limit already lives in a single file, and everything reads from it. Including the automatic message, which now explains the rule by itself: "after five absences in a row, a pair visits the family." Caio likes it: transparency, with nobody copying anything. That afternoon, it reaches the twelve schools. Bia reads it twice and finds no mistake.

What changes in a rule when everyone knows what it is?
</div>

The agent said "done," and it was true: the task was done. Nobody had asked for the next change to stay easy. That's the part this chapter is about. It doesn't show up on the screen, and it doesn't come on its own.

## If the agent solves today's task, who looks after the long run?

John Ousterhout is a computer science professor at Stanford, and he wrote a whole book about that question, *A Philosophy of Software Design*. He sells the book, so he's an interested party, but he leaves [one chapter](https://web.stanford.edu/~ouster/cgi-bin/aposd2ndEdExtract.pdf) and the notes of a course open to anyone. In one of the lectures, called ["Working isn't good enough"](https://web.stanford.edu/~ouster/cgi-bin/cs190-winter18/lecture.php?topic=working), he separates two ways of programming:

- **Tactical:** get the next feature or the next fix working. A shortcut here, a kludge there; if it comes out fast, fine.
- **Strategic:** ask whether this system will stay easy to change.

Anyone who leads a government department, a nonprofit, or a company knows both: handling the day's urgent matters and deciding how the organization will work next year.

He even has a nickname for people who only do the first, very fast: **tactical tornado**. In a [conversation about AI](https://newsletter.pragmaticengineer.com/p/the-philosophy-of-software-design), the interviewer's summary puts coding agents close to that category: they code fast, fix fast, and create new problems along the way. Ousterhout's conclusion is that designing software well becomes more important, because there will be more code than ever.

Matt Pocock, who teaches programming with AI and sells courses and tools about it, also an interested party, [explains why AI stays tactical](https://www.youtube.com/watch?v=mU8WKII1gpk). It isn't a character flaw: it's trained and graded task by task, and a strategic mistake only sends the bill months later. How would you grade that? There's one more detail that got me: **the code is the environment the agent works in**. If each request solves the problem of the day and messes up the rest a little, the environment gets worse, and the agent gets worse with it. He brings up the meme of the dog sitting in a room on fire: the agent keeps doing its task while the house burns. Someone has to keep the house in order. For now, he says, that someone is you.

When he says the strategic part was always what interested him most, I recognized myself. It's the part that stayed with me when agents took over the precision.

## What makes a system hard to change?

Ousterhout uses the word [**complexity**](https://web.stanford.edu/~ouster/cgi-bin/cs190-winter18/lecture.php?topic=complexity) for anything in a system's structure that makes it hard to work on. It isn't the same as size. And the judge is whoever reads it, not whoever wrote it. It shows up in three ways:

| Symptom | What it is | In Lia's scene | What happens to the agent |
|---|---|---|---|
| **The change spreads** | One simple decision forces changes in many places | The five lived in four places | It changes one of them and says it's done |
| **You have to know too much** | To change one thing, a person carries the whole system in their head | Only Caio knew why the dates broke | It needs more context on every request, and every request costs more |
| **You don't know what you don't know** | There's a piece of information you need, and nothing tells you it exists | Eight exceptions were waiting in Lia's head | It doesn't even ask, because it has no way to suspect |

The causes, for him, are two. **Dependency**: touch this, and you have to touch that. **Obscurity**: you can't see how the thing works, or why it ended up that way. And complexity grows little by little. No single kludge makes a system complicated; it's thousands of small ones, and afterward they're hard to remove.

Outside of code it's the same. The government department that renames a program and has to fix the website, the form, the letter template, and the poster is paying the same bill. And there's always one poster left.

## How much is it worth investing in this?

Here my order is a different one, and I'd rather show the disagreement than hide it.

Ousterhout recommends investing a little all the time. The lecture notes mention 10% to 20% of extra effort, which would pay for itself in six to twelve months. Both numbers come with a question mark: they're the hunch of someone very experienced, not a measurement. Pocock does something similar: every day, an automated routine looks for the most important improvement in the code and proposes the change.

It's a defensible approach. I follow another order: **first the right thing, then the right way**. Form isn't the focus, and I fix the debt when it shows up.

Both positions depend on the same thing: noticing. Those who tidy all the time need to know what to look for; those who tidy when it shows up need to recognize that it did. The table above is there for that. A request that touched six places, an explanation only one person can give, a surprise nobody could have seen coming: it showed up.

## What if the mess gets in the way less than it seems?

What Pocock describes makes sense: messy code, worse agent. Two studies set out to measure it, and the result is less tidy.

[One of them](https://arxiv.org/abs/2606.21804) gave agents the same task on top of two versions of the same part, one written by people and the other by an agent, both approved by the same tests. In most comparisons, they got fewer right when starting from the agent's code: up to thirteen percentage points fewer. But the classic measures of clean code, such as the size and complexity of what was inherited, didn't explain the difference. [The other](https://arxiv.org/abs/2610.14768), which appeared in [chapter 8](/ai/ask-for-the-script/), didn't find a measure of that kind that predicted the next stumble either. And there, with the earlier tests passing, the disadvantage went away.

What the first one found, with a weak signal, was something else: small changes in behavior. The part started refusing an input it used to accept, or swallowing an error it used to report. The tests didn't see it.

It would be comfortable to stop here, because this fits my order: first the right thing, then the form. But it doesn't settle the conversation. These are sequences of two or three changes, not years. The one making the next change was always an agent, never a person trying to understand. And look again at the third symptom in the table: an error swallowed in silence is a piece of information you need, with nothing to tell you it exists. The complexity Ousterhout talks about is closer to that than to counting lines.

Notice, too, that the two disagree. In the first, the disadvantage remains even with the tests passing; in the second, it goes away. I don't see a problem with that. I think there are two types of error: contextual and non-contextual. A sum that doesn't add up is wrong anywhere, and a test catches it. Refusing an empty row may be careful in one system and do damage in the one next door, which was counting on it. That second type only shows up to someone who knows the context.

It leaves a good request for after each change:

```
What does this part accept, refuse, and do when something goes wrong?
Show how it was before and how it is now.
```

## What if I can't evaluate the technical part?

Pocock is a good technologist: he picks the code standards, the rules the agent follows, the tools that check the work. I'm not. As Karim Lakhani puts it, the [cost of expertise is falling](/ai/responsible-generalist/), so I'd rather leave to AI the technical decisions I'm not an expert in; I only decide when the project has a prerequisite. If you're starting out, the same holds: there's no point trying to decide what you can't yet evaluate.

Lakhani himself issues a warning, and it's fair to bring it in. If I let AI choose the approach without paying attention, it [tends toward the average](https://www.youtube.com/watch?v=vFOnDsy58NU&t=709s): it's a statistical model, and the most likely answer may not fit my case. But the average doesn't bother me. Average, here, has another name: accumulated knowledge, the user experience people already know. I'm not reinventing the wheel where it doesn't need reinventing. When I need AI to leave the average, that comes from dialogue, from the back-and-forth work that [chapter 17](/ai/responsible-generalist/) calls cyborg. Lakhani gives design as an example of an average answer. Design isn't my field, and I say so plainly; what I see, as the one asking, is that reaching good design depends on knowing how to ask and on talking well with AI.

That doesn't excuse anyone from the strategic part. Pocock sums it up in one word: **caring**. A big part of strategic programming, he says, is caring a bit more than the person next to you about the quality of what you're putting out. To me, that's the same as gradually becoming technical: wanting to look after the product and do your best. That path is real and worth it. It just isn't a prerequisite to start.

## What becomes clearer after a first attempt?

In [the outline of one of my workshops](https://efrem.io/jazida/), I propose starting with a spreadsheet: ask for code to analyze the data, build a flow that goes through the records, and turn the result into a screen. Only then come modularization, comments, tests, and execution logs. In the final exercise, each person can choose a problem of their own or adapt the agent that was presented.

Notice what this sequence puts on the table. The chart, the rule that handles each record, and the screen are different parts. If the count is wrong, repainting the dashboard won't fix it. If the rule classifies something as risky, who defined the criterion? The first version gives those questions something to point to. The next round can change one part without asking the agent to invent everything again.

## What is a "little system" made of?

When someone says "I want a little system," they're asking for three things without knowing it:

| Layer | Technical name | What it is | In Lia's dashboard |
|---|---|---|---|
| **Front** | *frontend* | What the person sees and touches | The screen with the week's list and the "contact made" button |
| **Rules** | *backend* | What happens when someone touches it | "Five absences in a row become an alert"; "only the coordinator sees every school" |
| **Data** | database | What still exists tomorrow | The attendance table and the contact history |

Between the layers, and between your system and the rest of the world, sit the **APIs**. On the classroom board I draw the whole stack:

<figure class="g-stack">
<div class="g-stack-apps"><span>phone</span><span>browser</span><span>TV</span></div>
<div class="g-stack-group" data-label="your app">
<div class="g-stack-layer">Front <small>what you see and touch</small></div>
<div class="g-stack-api">API</div>
<div class="g-stack-layer">Rules <small>what happens</small></div>
<div class="g-stack-api">API</div>
<div class="g-stack-layer">Data <small>what gets stored</small></div>
</div>
<div class="g-stack-api">API</div>
<div class="g-stack-layer g-stack-low">Operating system</div>
<div class="g-stack-api">API</div>
<div class="g-stack-layer g-stack-low">Hardware</div>
<figcaption>The top three layers are your app, which can show up on different screens. The bottom two exist, but they will almost never be your concern: someone already takes care of them.</figcaption>
</figure>

<div class="g-lia g-lia-missao" markdown="1">
**Provocation:** in the experiment, follow a tap on the screen all the way to the data and back. Then pick a rule from your own project and count: if it changed tomorrow, in how many places would someone have to make a change? Who could say which ones?
</div>

<div data-widget="camadas"></div>

Knowing this changes the conversation with an agent or with a tool that generates apps. "It looks ugly" is a front request. "It's counting wrong" is a rules request. "What I entered yesterday disappeared" is a data problem. Whoever points to the right layer solves in one message what would have taken ten.

Pocock gives an example of the same kind. Someone who codes asks: "fix the layout shift on the homepage." Someone who doesn't has to explain that the page loads and then everything jumps around. That's why, he says, people who code still build better products with agents: they know the name of what they want. That doesn't stop anyone from building. It's vocabulary, and vocabulary is learned over time.

## Where do I cut?

The other idea I draw at the top of the board — twice, because it operates at two scales — is **modularizing**: making each piece take care of one thing only.

<div class="g-board-grid">
<div class="g-board-card">
<strong>1. Modularize by domain</strong>
<p>Break the product into major, independent business areas. In an academic system of mine, those are three boxes: <em>Discovery</em>, <em>Sync</em>, and <em>Invite</em>. For Lia: <em>Attendance</em>, <em>Visit queue</em>, and <em>Field log</em>.</p>
</div>
<div class="g-board-card">
<strong>2. Modularize inside the action</strong>
<p>When several screens call the <em>Register client</em> API, behind the scenes it isn't one giant block: it calls <code>1. Check if exists</code> and <code>2. Create record</code>. For Lia, <em>Record contact</em> checks the student code before saving the visit.</p>
</div>
<div class="g-board-card">
<strong>3. Slice by domain and layer</strong>
<p>To build with agents without one stepping on another, combine both cuts: pick a <em>domain</em> (e.g., visit queue) and know what will change in the <em>front</em>, <em>rules</em>, <em>data</em>, and <em>external APIs</em>.</p>
</div>
</div>

Here comes the catch left over from [chapter 7](/ai/computational-thinking/). The process map helps you find the functions, and the temptation is to turn each step into a module. In a [1972 paper](https://doi.org/10.1145/361598.361623), David Parnas divided the same program in two ways, one following the flowchart and the other not, and concluded that starting from the flowchart is almost always a mistake. His proposal: list the difficult decisions and the ones likely to change, and have each module hide one of them from the others. For a small program, he grants, the flowchart is good enough; the trouble shows up when the system grows.

What is likely to change in Lia's list? The format of the file the school sends, the rules for getting in, the order of the queue, the text that reaches the family. That's four decisions, each with its own module. The rules for getting in, for example, show up in several boxes of the flow: in the count, in the review, in the message. Cut by step, changing a rule touches all of them. Cut by what changes, it touches one place. The flow says in what order things happen; the module says who keeps each decision.

One rule of thumb I use with my team: if you had to draw a box or write a comment saying "this part does X," that part should be a separate function or module — otherwise the code turns into one long sausage that's impossible to maintain. But that rule is for people. AI today can handle a long sausage.

For agents, what matters is something else: where to cut. Every box on that board has a **boundary**: what goes in, what comes out, and what stays hidden inside. The restaurant's API is the boundary between two systems, but every function and every module has its own. The absence count receives the attendance list and returns who to reach out to; the screen doesn't need to know how the count is done, and the count doesn't need to know what color the button is.

Ousterhout uses the name [**deep module**](https://web.stanford.edu/~ouster/cgi-bin/cs190-winter18/lecture.php?topic=modularDesign) for a part that solves a lot behind a simple entry point. The opposite is the **shallow module**: learning to use it takes almost as much work as doing the thing by hand. He has a disease name for the excess, *classitis*: the habit of chopping everything into tiny pieces, each one adding almost nothing.

<figure class="g-board">
	<div class="g-board-title">Concept board · Shallow or deep? <span>The same list, two cuts</span></div>
	<div class="g-board-cols">
		<div class="g-board-box bad">
			<span class="g-board-kicker">Five shallow pieces</span>
			<code class="g-board-math">open_spreadsheet()
merge_transfers()
count_in_a_row()
count_same_day()
sort()</code>
			<ul class="g-board-list">
				<li>The screen calls all five, in the right order.</li>
				<li>If the order changes, whoever calls has to know.</li>
				<li>The report and the message repeat the recipe.</li>
			</ul>
		</div>
		<div class="g-board-box ok">
			<span class="g-board-kicker">One deep piece</span>
			<code class="g-board-math">who_to_reach(week)</code>
			<ul class="g-board-list">
				<li>The screen asks for one thing.</li>
				<li>Transfers, counting, and order stay inside.</li>
				<li>Screen, report, and message use the same entry point.</li>
			</ul>
		</div>
	</div>
	<div class="g-board-note"><strong>The question for every cut:</strong> who needs to know what, and when? What nobody outside needs to know stays on the inside.</div>
	<figcaption><strong>Source for the board:</strong> an example made for this guide, using the concepts of deep module, shallow module, and information hiding from Ousterhout's lecture notes (2018).</figcaption>
</figure>

This doesn't contradict the "one function, one job" of [chapter 8](/ai/ask-for-the-script/). The five are still there, each with its own test, only on the inside. What changes is who needs to know they exist.

What about size? It "doesn't really matter that much," say the notes: parts between two hundred and two thousand lines are fine. What matters is how much the entry point hides. Not everyone agrees. Robert C. Martin, author of another influential book, *Clean Code*, prefers much smaller functions, and the two of them [debated it in writing](https://github.com/johnousterhout/aposd-vs-clean-code). Both accept that you can chop too much; they disagree on where the excess begins. Ousterhout's warning is useful to anyone working with agents: when two small functions only make sense read together, the cut simplified nothing. It just spread things out.

In a deep module, the test checks through the entry point without looking at the insides, and you can change everything inside without rewriting the test. With a good test at the door, you can even turn off the light in that room: nobody needs to go in to know it works. Agents, says Pocock, have to be pushed toward that side all the time.

One question helps you tell whether the cut is good, and he calls it **locality**: when I change one thing, do the changes stay in the same place? If changing the five-absence threshold forces you to touch the screen, the report, and the message, the rule is scattered, and every request to the agent will cost more and break more. In a spreadsheet, it's the difference between typing the five into four formulas and pointing all four at the same cell.

## Who else reads what you tidied up?

There's a second reason to hide a decision. Whatever stays in sight, someone starts to use. An observation by a person who maintained enormous systems even got a name, [Hyrum's law](https://www.hyrumslaw.com/): with enough people using a system, it doesn't matter what you promised; everything it lets people see becomes the basis for somebody's work.

It's about programs that depend on programs. With people, it goes further. A script that reads the five does the math. A person who reads the five may change what they do so as to stay at four. The message in the scene is clear, honest, and comes from the right place. It's also the first time the twelve schools learn the number.

That's no argument for hiding the rule. It's one more question before publishing: who is going to read this, and what does that person gain if the number comes out one lower?

## Do I tailor it, or leave it a bit more general?

Asking for one function per situation has become too easy. One for Friday absences, another for after the holiday, another for whoever comes back from the recess. In the chapter he left open, Ousterhout says teaching the course changed his mind. He used to lean toward tailoring; today he thinks over-specialization may be the single greatest cause of complexity in software.

His example is a text editor. Several student teams created one command for the key that deletes backward, another for the one that deletes forward, and another for deleting the selected text. A single one covered all three: `delete(start, end)`. It's shorter, and the part that looks after the text doesn't need to know keys exist.

The recommendation is a middle ground: do only what you need today, with an entry point *somewhat* more general than today. He suggests three questions:

- What's the simplest entry point that covers everything I need now?
- In how many situations will this be used?
- Is it still easy to use for what I need now?

The third one is the brake. Without it, general turns into that form that works for any request and that nobody can fill in.

On Lia's list, the difference is concrete. If each rule is its own function, the Friday one is born with "Friday" written inside, and someone will ask for another one for Mondays. If the entry point receives the rule — *same day of the week, four weeks* — the next one is one more line in the rules file.

## How do I look after this without reading every line?

From what Ousterhout and Pocock show, five things fit any project, even for someone who doesn't write the code:

- **One language.** The same name for the same thing in conversation, on the screen, in the code, and in the database. Pocock calls it the first strategic thing to do: a glossary that grows from the parts you're working on. Does a marked row on the list mean "contact attempted" or "family reached"? The `docs/` folder from [chapter 9](/ai/repository-as-memory/) is already a place to keep the answer.
- **Recorded decisions.** Code only shows the present. Without a record of the why, the agent repeats the same mistakes, and obscurity grows.
- **Deterministic checks.** Tests and automated rules that tell the agent, quickly, that it got something wrong. I want tests as deterministic as possible: a check that runs the same way every time and gives the same answer for the same input. Pocock goes further: when he writes a comment in a review, he asks what to change so he never has to write it again and, where possible, turns it into an automated check. "If you have a choice between determinism and non-determinism, why would you ever pick non-determinism?"
- **Clear boundaries.** Parts with a simple entry point, tested from the outside.
- **Two designs before one.** Ousterhout recommends sketching two different solutions and comparing them before writing. With agents, the second design costs one request.

A request that puts all of this together, for the next change in your project:

```
I want to change this rule: [the rule]. Before changing it, answer:
1. In how many places does it appear today? List them all, including texts and instructions.
2. Which other parts need to know about this decision, and why?
3. Give me two different designs for the change and say what each one makes harder later.
After changing it, show how you checked that no place still has the old rule.
```

If the answer to the first question is a long list, you already know where the house starts to catch fire.

Modularizing, each step doing one thing only, keys that don't stay exposed, and versioning: those are the tech basics I see operations people [pick up quickly](/blog/en/product-led-ops-the-ops-crowd-flying-with-genai/).

<figure class="g-peca">
<div class="g-peca-title">Drawing of the round <span>Where does the five live?</span></div>
<div class="gp-cols">
<div class="gp-box bad"><span class="gp-k">Before: four places, one changed</span><ul class="gp-list"><li class="ok">counting script: <strong>3</strong></li><li class="bad">the pairs' spreadsheet: <strong>5</strong></li><li class="bad">instruction page: <strong>5</strong></li><li class="bad">message to schools: <strong>5</strong></li></ul></div>
<div class="gp-box ok"><span class="gp-k">After: one place, four readers</span><p class="gp-big">limit = 3</p><p>one rules file, read by:</p><ul class="gp-list"><li class="ok">counting script</li><li class="ok">the pairs' spreadsheet</li><li class="ok">instruction page</li><li class="ok">message to schools, read by <strong>twelve schools</strong></li></ul></div>
</div>
<div class="gp-cols">
<div class="gp-box bad"><span class="gp-k">Exceptions, before</span><p>8 cases waiting for Lia to get out of a meeting</p></div>
<div class="gp-box ok"><span class="gp-k">Exceptions, after</span><p>3 situations in writing that any pair can decide; the rest on a rota</p></div>
</div>
<figcaption>Caio's test: what if the evening limit became three? The agent changed one place, said it was done, and the ten test cases passed. Look at the last reader on the list: it isn't a file.</figcaption>
</figure>

<div class="g-lia g-lia-diario" markdown="1">
**Lia's logbook**

- **Where we were:** script, test cases, instructions, and decisions went into a repository, after a pair visited a student who had already transferred. About the five-absence limit, the record says: "we don't know; we inherited it."
- **In dispute:** with the demonstration on the calendar, is it worth spending time on what nobody will see? And who, besides the code, keeps the work waiting?
- **Paths on the table:**
  - *Caio:* use the recess and the following week to tidy the whole house. The next change comes cheap, but Iara gets to the demonstration with no screen.
  - *Lia:* build the screen now and fix the rest when it gets in the way. First the right thing, then the right form; but nobody has set a date for "then."
  - *Bia:* tidy only what's about to change, which is the limit and the exceptions. It costs less, but it's a guess about what will change.
- **What the team did, for now:** Bia's proposal, in three days. The limit now lives in a single file, and the spreadsheet, the instructions, and the message to schools read it from there. Lia wrote down three situations any pair can decide without her; the others went into a rota. That left two days of recess and the first week back for the screen.
- **Balance of the round:** one place for the rules is ready. It cost no visits, because there were no classes, and half the time set aside for the screen.
</div>

<div class="g-box g-key g-concepts" markdown="1">

## What is worth keeping from this round?

- **Tactical and strategic:** the agent solves the task of the day; looking after how the system will change still belongs to whoever builds.
- **Complexity:** it shows when a change spreads, when you have to know too much, or when you don't know what you don't know.
- **Layers and API:** screen (front), rules (back), and data are different parts that talk through agreed entry points.
- **Boundary and deep module:** each part has what goes in, what comes out, and what stays hidden; a simple entry point can solve a lot.
- **Who reads:** whatever stays in sight becomes the basis for somebody's work, and for somebody's choice.
- **Locality:** a good cut keeps each change in one place.
- **Behavior:** before counting lines, it's worth asking what the part accepts, refuses, and does when something goes wrong.

If the next change in your project touches six places, what do you ask the agent before asking for the change?

</div>

<div class="g-project" markdown="1">

## What about your project?

**This week's twist:** a rule in the project changes on Monday, and the people affected are going to know what it is.

Use the request in this chapter to find out in how many places it lives, and ask for two designs for the change. Which one did you choose, and what did it make worse? Make the change for real and check: is there any place left with the old rule?

Then write the list the agent doesn't write: who is going to *read* this rule? For each person, note what they might start doing differently once they know the number. Does any of those changes improve the indicator and worsen the problem?

</div>

<details class="g-aula" markdown="1">
<summary>Take it to class</summary>

#### With AI (40 min): two designs and a second change

Choose a change in the project, ask the agent for two designs, and implement *both*, each on a copy. Then a second change arrives, chosen by another group. Make it on both copies and count: how many places did each design force you to touch? Did the design that won the first time keep winning?

#### Stop (10 min): is its reason a reason for you?

The agent recommended one of the two. What reason did it give? Does that reason depend on something it didn't know about the project?

#### Defend (30 min): the rule went public

Each group writes the project's most important rule on a sheet of paper, with the number. Another group has five minutes to benefit from it without breaking anything. **The twist:** whoever wrote it may change the rule, hide the number, or accept what they saw, and defends the choice before those who will be affected.

For those taking calculus: a rule with a cutoff is a step. With four absences, nothing; with five, a visit. What curve would you put in place of the step? What does it fix, and what gets harder to explain?

#### Discussion questions

- Ousterhout invests a little all the time; this guide's author fixes things when they show up. In what kind of project does each position do worse?
- Give an example of "not knowing what you don't know" in your work. Who found out, and how much did it cost?
- Tell us about an error that is only an error in your organization. How would an agent find out?
- Pocock says people who code still make better products with agents because they know the name of what they want. In your field, which words play that role?

</details>

<div class="g-fontes" markdown="1">

#### Notes

From John Ousterhout, the sources read were the book excerpt he makes freely available (preface, table of contents, and the chapter on more general modules), three lecture notes from his CS 190 course, and the written debate with Robert C. Martin; the full book was not consulted. From the notes: the definition of complexity, the three symptoms, and the two causes (*Complexity*); tactical, strategic, the tactical tornado, and the 10% to 20% investment that would pay off in six to twelve months, figures that appear with question marks (*Working code isn't enough*); deep modules, shallow modules, *classitis*, the size of 200 to 2,000 lines, and the advice to design it twice (*Modular design*). From the book excerpt: over-specialization as possibly the single greatest cause of complexity (p. 39), the "somewhat general-purpose" interface (p. 40), the text editor example, and the three questions. From the conversation with Gergely Orosz (2025), the summary page was read, not the recording: the comparison between AI tools and the tactical tornado is there. Ousterhout sells the book; he is an interested party.

Matt Pocock's interview with the NetworkChuck channel (Pocock, 2026) is the other source. He sells AI programming courses and tools and promotes a course in the interview itself (1:43–1:44). Passages used: the distinction between tactical and strategic, which he credits to Ousterhout, and why AI stays tactical (minutes 5–6); code as the agent's environment and the house on fire (7–8); the strategic part as what interested him most (9) and as caring (10–11); shared language and the glossary (14–24; "the first strategic thing" at 23–24); recording decisions (20–21); the review comment that becomes an automated check (41–42 and 51); deep modules tested from the outside (55–57) and the constant push to bring code toward them (1:02); locality (1:10); people who code ask better, with the layout shift example (1:11–1:12); choosing determinism (1:25). Lakhani's interview (2026) is the source of the warning about the average approach and design (minutes 11:49 to 14:29).

The workshop example was checked against pages 27–31 and 38 of *Mão na massa com IA: criando apps e automações*. The text describes the proposed exercises without claiming participant outcomes. Tool names from the slides were omitted from the body: the example emphasizes analysis, flow, screen, and review of the parts. The scenes, the table applied to Lia, and the "Shallow or deep?" board are teaching constructions of this guide.

David Parnas's paper (1972) was read in full. The passage used: "it is almost always incorrect to begin the decomposition of a system into modules on the basis of a flowchart. We propose instead that one begins with a list of difficult design decisions or design decisions which are likely to change. Each module is then designed to hide such a decision from the others." (p. 1058). His example is a program that produces an index; the application to Lia's list is mine.

Both studies on agent code were read in full, in the arXiv version. Patel et al. (2026) compare four models on four sets of tasks. In 12 of the 16 comparisons, starting from the agent's code gave a worse result, with a maximum drop of 13.1 percentage points; in four, it was equal or better. Size and complexity measures of the inherited code didn't predict the difference. A change in input validation or error handling did (odds ratio of 1.83), but the model explains little, and only in 20.6% of the cases where the agent's version failed and the human one passed was the failure linked directly to that change, by a model used as a judge. A larger second change also weighed. Pan et al. (2026) found no property of the code that predicted the next stumble; less complex code was linked to more successes in an analysis they call exploratory. The two disagree on one point: in the first, the disadvantage remains even with the tests passing; in the second, it goes away. The link to Ousterhout's third symptom is mine.

Hyrum's law, as stated: "With a sufficient number of users of an API, it does not matter what you promise in the contract: all observable behaviors of your system will be depended on by somebody". It is about software; extending it to people who read a rule is my doing, and so is the split between contextual and non-contextual errors.

#### References

- Lakhani, K. R. (2026, October 30). *Harvard AI professor: The people most at risk from AI aren't who you think* [Video interview]. Silicon Valley Girl. <https://www.youtube.com/watch?v=vFOnDsy58NU>
- Maranhão Filho, É. (2026, March 13). *Product-Led Ops: the ops crowd that is flying with GenAI*. efrem.io. <https://efrem.io/blog/en/product-led-ops-the-ops-crowd-flying-with-genai/>
- Maranhão Filho, É. (n.d.). *Mão na massa com IA: Criando apps e automações* [Presentation slides]. <https://efrem.io/jazida/>
- Orosz, G. (2025, April 9). The philosophy of software design – with John Ousterhout [Interview summary]. *The Pragmatic Engineer*. <https://newsletter.pragmaticengineer.com/p/the-philosophy-of-software-design>
- Ousterhout, J. (2018). *CS 190: Software design studio* [Lecture notes: Complexity; Working code isn't enough; Modular design]. Stanford University. <https://web.stanford.edu/~ouster/cgi-bin/cs190-winter18/lecture.php?topic=complexity>
- Ousterhout, J. (2021). *A philosophy of software design* (2nd ed.) [Excerpt made available by the author]. Yaknyam Press. <https://web.stanford.edu/~ouster/cgi-bin/aposd2ndEdExtract.pdf>
- Ousterhout, J., & Martin, R. C. (2025). *A philosophy of software design vs clean code* [Written debate]. GitHub. <https://github.com/johnousterhout/aposd-vs-clean-code>
- Pan, R., Zhang, J., Wu, L., Zhang, Y., Zhang, H., & Zhang, L. (2026). *Do modifications made by coding agents make subsequent software maintenance harder?* arXiv. <https://arxiv.org/abs/2610.14768>
- Parnas, D. L. (1972). On the criteria to be used in decomposing systems into modules. *Communications of the ACM, 15*(12), 1053–1058. <https://doi.org/10.1145/361598.361623>
- Patel, S., Hou, B. L., Purohit, A., Xu, K., Pan, J., He, H., & Chen, V. (2026). *Is agent code less maintainable than human code?* arXiv. <https://arxiv.org/abs/2606.21804>
- Pocock, M. (2026, November 20). *How to actually code with AI* [Video interview]. NetworkChuck. <https://www.youtube.com/watch?v=mU8WKII1gpk>
- Wright, H. (n.d.). *Hyrum's law*. <https://www.hyrumslaw.com/>

</div>
