---
title: "What are we calling AI?"
subtitle: "Rules, learning, and human choices."
description: "Written rules, learned behavior, and human choices. How can you investigate what a system does before accepting the AI label?"
lang: en
ref: what-is-ai
order: 1
part: 1
permalink: /ai/what-is-ai/
interactive: "quiz: written or learned rule?"
piece: "the team's tool list: follows a rule or learns?"
last_modified: 2026-12-25
---

<div class="g-lia" markdown="1">
**Lia's journey** · scene 1

Monday, seven in the morning, second week of August. Lia has thirty-seven names on her screen and enough people for twenty-four visits this week. That's twelve schools and two pairs in the field: Bia plus three others. Thirteen families will wait; the spreadsheet doesn't say which ones.

At ten, at the education department, a vendor demonstrates "AI that predicts who will drop out." Iara wants to sign by the end of October: that gives them twelve weeks, and the offer includes training and support. "You already have the national platform, and it's free," Bia reminds her. "It looks after a case once somebody raises the alert," Iara answers. "I need to know who to raise it about." Caio says the team can build it. Bia asks who makes the visits in the meantime.

On the way out, she shows Lia a name on her phone. Ian, sixteen, evening classes. He has missed every Friday since May: twelve absences, never two in a row. "He's not on your list," she says. "And he never will be." The rule only looks for five absences in a row.

That afternoon, Caio asks his agent: "make a tracking spreadsheet with fictional data." It comes back with a column nobody asked for, "risk level." Bia deletes it and types over it: "next contact." Then she moves the thirty-seven names in and, at the bottom of the printed sheet, adds in pen one the rule didn't bring. Early tomorrow that sheet goes out into the street. What would the vendor's AI see that the rule doesn't? And who in that room had already seen it?
</div>

<figure class="g-peca">
<div class="g-peca-title">Drawing of the round <span>What the rule sees and what Bia already knew</span></div>
<div class="gp-box"><span class="gp-k">Ian's attendance over the last twelve weeks of classes</span><div class="gp-scroll"><table class="gp-t gp-freq"><thead><tr><th>week</th><th>1</th><th>2</th><th>3</th><th>4</th><th>5</th><th>6</th><th>7</th><th>8</th><th>9</th><th>10</th><th>11</th><th>12</th></tr></thead><tbody>
<tr><td class="gp-th">Mon</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td></tr>
<tr><td class="gp-th">Tue</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td></tr>
<tr><td class="gp-th">Wed</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td></tr>
<tr><td class="gp-th">Thu</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td><td class="o">·</td></tr>
<tr><td class="gp-th">Fri</td><td class="x">A</td><td class="x">A</td><td class="x">A</td><td class="x">A</td><td class="x">A</td><td class="x">A</td><td class="x">A</td><td class="x">A</td><td class="x">A</td><td class="x">A</td><td class="x">A</td><td class="x">A</td></tr>
</tbody></table></div><p>Twelve absences. The longest run is 1; the rule asks for 5 in a row.</p></div>
<div class="gp-box"><span class="gp-k">The first spreadsheet, Monday afternoon</span><div class="gp-scroll"><table class="gp-t"><thead><tr><th>Student</th><th>Shift</th><th>Absences in a row</th><th><s>Risk level</s> Next contact</th><th>Who goes</th></tr></thead><tbody>
<tr><td>row 1</td><td>evening</td><td>9</td><td>visit, Tuesday, 9 a.m.</td><td>pair 1</td></tr>
<tr><td>row 2</td><td>day</td><td>7</td><td>phone call, Tuesday</td><td>Lia</td></tr>
<tr><td>…</td><td></td><td></td><td></td><td></td></tr>
<tr><td>row 37</td><td>day</td><td>5</td><td class="w">no date</td><td class="w">—</td></tr>
<tr class="pen"><td>Ian, in pen</td><td>evening</td><td>1</td><td>?</td><td>Bia</td></tr>
</tbody></table></div></div>
<figcaption>"A" is an absence. The crossed-out column is the one the agent added without being asked. The spreadsheet is still just a spreadsheet, and it is already useful early tomorrow.</figcaption>
</figure>

One convention before we start: in this guide, when I write "AI" with no adjective, I mean generative AI — the models that produce text, images, code. When it's something else, like the machine learning in [chapter 4](/ai/how-machines-learn/), I'll say so.

And a warning about the word. I've seen, from inside a company, the automation team, which had been around for ages, become the "agents team" overnight. Extra value delivered: zero. Effect on the market: huge. Today people are putting AI into everything, more because of market pressure than because the product needs it. It has reached the point where software has become a synonym for AI. So, before we talk about tools, it pays to distrust the label — and sentences like "the AI decided," "the AI wanted," "the AI understood." Anyone who thinks the machine *wanted* something stops looking for the person who made the choice. The opposite mistake bothers me too: nobody leaves a class of mine saying AI is dumb. It's a tool, and we have to know how to use it.

## Can you define AI in two words?

The open course [Elements of AI](https://course.elementsofai.com/1/1) suggests looking at **autonomy**, acting without someone guiding each step, and **adaptivity**, adjusting behavior with experience. Those are two useful questions to ask about a system. They aren't a universal "has both, therefore it's AI" test.

The [OECD definition](https://doi.org/10.1787/623da898-en) allows different degrees of autonomy and adaptation after deployment. Some AI uses knowledge and rules; some trained models remain fixed while answering. Learning during training isn't the same as learning from every conversation.

And none of those capabilities proves consciousness, intention, or will. For someone building, the question remains: where does the behavior I'm seeing come from, and what have I authorized the system to do?

## Is a calculator intelligent?

A pocket calculator executes defined operations. A spreadsheet can apply formulas to thousands of rows without someone pressing a key for each calculation. Automating many steps is therefore not enough to distinguish AI.

I used spreadsheets a lot to explain this. With the attendance records of the twelve schools open, Lia's rule fits on one line:

<figure class="g-sheet">
<div class="g-sheet-bar"><span>D2</span><code>=IF(C2&gt;=5,"look for","no")</code></div>
<div class="g-sheet-scroll"><table><thead><tr><th></th><th>A</th><th>B</th><th>C</th><th>D</th></tr></thead><tbody>
<tr class="h"><th>1</th><td>Student</td><td>Shift</td><td>Absences in a row</td><td>Look for?</td></tr>
<tr><th>2</th><td>student 1</td><td>evening</td><td>9</td><td>look for</td></tr>
<tr><th>3</th><td>student 2</td><td>day</td><td>2</td><td>no</td></tr>
<tr><th>4</th><td>student 3</td><td>day</td><td>5</td><td>look for</td></tr>
<tr class="hit"><th>5</th><td>Ian</td><td>evening</td><td>1</td><td>no</td></tr>
</tbody></table></div>
<figcaption>One formula, repeated row by row. Made-up data, like everything in the story.</figcaption>
</figure>

Caio drags the formula down to the end, and the same question is repeated for every student in the twelve schools. Thirty-seven "look for" come out. On Ian's row, it says "no." The calculation didn't get it wrong: it did what was written. The `IF` says who to look for; it doesn't say the rest are fine. There is already a condition in there (is it five or more?) and a repetition (again, for the next person), two of the ideas all software is made of. They come back in every chapter, and [chapter 7](/ai/computational-thinking/) gives all of them names.

AI can enter that spreadsheet in two ways. It writes the formula, and the spreadsheet works on its own. Or the request goes inside the cell, `=AI("summarize the visit note",E2)`, and a model answers on every row. You check the first by reading the rule; the second, by reading each answer. Which of the two would you let decide who gets a visit?

To begin investigating, compare three ways of building a solution:

| | Rules created by people | Behavior learned from examples | Generative AI, with open requests |
|---|---|---|---|
| **Example** | Alert when someone reaches five absences in a row | Estimate dropout from historical records | Ask: "thinking about good practices in student outreach, what would you look at in this list before each visit?" |
| **Where the behavior comes from** | Someone who knows the subject chose the threshold and wrote the condition | Training adjusted relationships in data according to an objective | Also from training, on a huge mass of data with a general objective; in use, from the context in the request |
| **What it takes beforehand** | Someone who already knows the subject and turns what they know into a rule | Examples with known outcomes and a well-defined task | Knowing how to ask, give context, and check; the task doesn't have to be written down beforehand |
| **What to ask** | Why this threshold? Does the calculation implement the agreement? | Which examples were used? Where does the estimate fail? | Does this match the sources and the case? Did the request carry the context it needed? |
| **In use** | Can run without intervention at each step | Can use a fixed model, without new learning at that moment | Handles requests nobody anticipated; the same request can come back different |

The first is the most common. Whoever creates the rule is usually a subject-matter expert: someone who has seen so many cases that they have developed a gut feeling. Even when the rule isn't so straightforward, that person says: "I know the rule, it's this one, put it in." Saying five absences in a row is enough is knowledge built up on the job. In a way, they also learned from examples; the difference is that the conclusion lives in their head, and the machine only runs the rule they wrote.

The second is machine learning: instead of someone writing the threshold, training adjusts the model from examples, for a well-defined task.

The third also comes from learning, but at a scale that changes how it's used. Trained on a huge mass of data, the model becomes a general machine, and you can ask for open-ended things: "think about the best practices," "tell me what you make of this." Instead of having to learn everything beforehand, I can ask smarter questions and make smarter requests, ones it can handle. What stays with me is reading what came back and checking it.

All three ways can appear in the same product. This table compares ways of building; it doesn't divide the whole history of computing into "with AI" and "without AI."

<figure class="g-board">
	<div class="g-board-title">Concept board · Where each piece lives <span>From the AI umbrella to the engineering choice</span></div>
	<div class="g-board-cols">
		<div class="g-board-box">
			<span class="g-board-kicker">1. The nested rings of the field</span>
			<div class="g-board-ring">
				<strong>Artificial Intelligence (AI)</strong> — systems with degrees of autonomy or adaptivity (includes written rules and search)
				<div class="g-board-ring r2">
					<strong>Machine Learning (ML)</strong> — systems that tune parameters from examples
					<div class="g-board-ring r3">
						<strong>Deep Learning</strong> — multi-layer neural networks
						<div class="g-board-ring r4">
							<strong>Generative AI</strong> — models (such as Transformer-based ones) that generate text, code, audio, or images
						</div>
					</div>
				</div>
			</div>
		</div>
		<div class="g-board-box accent">
			<span class="g-board-kicker">2. What goes in and what comes out on the workbench</span>
			<code class="g-board-math">Written rule:
Data + Explicit rule     ──►  Output</code>
			<p>Someone chose the criterion (e.g., <code>absences_in_a_row >= 5</code>). When it fails, inspect the written rule.</p>
			<code class="g-board-math">Learning (training):
Data + Expected output   ──►  Weights (model)
In use (inference):
New data + Weights       ──►  Estimate</code>
			<p>When it fails, investigate the training examples and what was left out of the columns.</p>
			<code class="g-board-math">Generative AI (open request):
Request + Context + General model  ──►  Text, analysis, code</code>
			<p>Nobody wrote the rule for that task: the request says what to do. When it fails, check against the sources and see what context the request was missing.</p>
		</div>
	</div>
	<figcaption><strong>Board sources:</strong> adapted from the author's <em>Intro IA</em> lecture board (Maranhão Filho, 2025), the autonomy/adaptivity distinction in <em>Elements of AI</em> (University of Helsinki; MinnaLearn, 2018), and the OECD AI system framework (OECD, 2024).</figcaption>
</figure>

<div class="g-lia g-lia-missao" markdown="1">
**Provocation:** in the quiz, ask of each item the question that fits both the vendor and the spreadsheet: does this follow a rule someone wrote, or did it learn from data? How would you find out if nobody told you? And, in either case, who would see Ian?
</div>

<div data-widget="quiz-ia"></div>

## Why does this distinction matter?

Because it changes the question you ask when something goes wrong.

With a formula, I can inspect the written rule. With a learned model, I also need to investigate the examples and training: the behavior I want to change may not correspond to one local instruction. With a generalist model, training matters too, but there is one more lever: the request and the context that went with it. Changing the request changes the answer, without touching the model. All three can also fail because of incorrect input or an integration problem. That leads to [how learning works](/ai/how-machines-learn/), [where bias comes from](/ai/bias/), and [who answers for the result](/ai/responsible-generalist/).

It also changes expectations: getting familiar examples right does not prove the solution will work in the next situation. What seems like a small difference to you may greatly change the machine's input. That is worth experimenting with in [chapter 4](/ai/how-machines-learn/).


## What about conversation assistants?

They are the third column of the table. Their behavior comes from learning from data, but not from learning again with every message: much of the adaptation happened **during training**. In conversation, the model uses what it learned together with the available context; responding differently doesn't mean its weights changed at that moment. The product storing information and bringing it back later is something else: that's the product's memory, not the model learning. Separating these things matters enough to have its own chapter: [Context is everything](/ai/context/).

## Was AI born in a chat box?

In my [introductions to AI](https://efrem.io/intro-ia/), I go through its evolution before opening the tool. Let's do the same here. The video that prompted this return to the story is [*The ENTIRE history of AI*](https://www.youtube.com/watch?v=YovHdlRN7VM), from the Built From Nothing channel, which tells it through eight researchers who built modern AI, with people, bets, and disappointments. It's a useful narrative thread; the milestones below follow the order in which they happened and were also checked against the original work and other sources. You don't need to memorize the cast or the years. You need to notice that an impressive demo, a discovery, and a product are different things.

In 1950, Alan Turing began with an uncomfortable question: [can a machine think?](https://www2.cs.sfu.ca/~vaughan/teaching/415/papers/turing1950.html) Instead of waiting for agreement on what "thinking" meant, he proposed an imitation game involving written questions and answers. The shift was smart: move away from the word and look at behavior — even if holding a convincing conversation is still far from proving consciousness.

Six years later, in 1956, John McCarthy organized [a research meeting at Dartmouth](https://home.dartmouth.edu/about/artificial-intelligence-ai-coined-dartmouth), which the university itself presents as the birth of the field. The proposal treated intelligence as something a machine could simulate, and the ambition was huge. In the following decades came unfulfilled promises and periods of retrenchment, the *AI winters* revisited in the video: research kept moving, but expectations had run far ahead of delivery.

One approach was to write knowledge as rules: if this happens, do that. Expert systems belong to that history; they are the first column of the table above. Another was to have machines learn from examples, using artificial neural networks. In practice, a solution today combines rules, learning, and search — and you'll make choices like that in this guide.

[Geoffrey Hinton](https://en.wikipedia.org/wiki/Geoffrey_Hinton) belongs to the neural network bet. In 1986, with David Rumelhart and Ronald Williams, he co-authored the paper that popularized [backpropagation](/ai/how-machines-learn/), the way of training multi-layer networks that chapter 4 explains. During the AI winter, the research group he was part of championed neural networks. For his work on deep learning, Hinton shared the 2018 Turing Award with Yoshua Bengio and Yann LeCun; in 2024, he shared the [Nobel Prize in Physics](https://www.nobelprize.org/prizes/physics/2024/summary/) with John Hopfield, for foundational discoveries and inventions that enable machine learning with artificial neural networks. He is called the godfather of AI.

## What changed between winning a game and learning from examples?

In 1997, IBM's Deep Blue [beat Garry Kasparov in a chess match](https://www.ibm.com/history/deep-blue) by combining a search through moves, position evaluation, and plenty of computing power. A milestone. It wasn't an assistant you could take to any problem. The source here is the company that built the machine, describing its achievement.

In 2012, Alex Krizhevsky, Ilya Sutskever, and Geoffrey Hinton, at the University of Toronto, demonstrated [a deep neural network classifying images](https://papers.nips.cc/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html) with a significant improvement in performance. The network became known as AlexNet. Data, networks, and chips capable of many parallel calculations came together. Instead of someone writing every rule for recognizing an image, training adjusted the model. The following year, Google bought the small company the three had started, and [Sutskever went to work there](https://en.wikipedia.org/wiki/Ilya_Sutskever). [Chapter 4](/ai/how-machines-learn/) opens up that idea.

In 2016, AlphaGo, from DeepMind, Google's research lab, [beat Lee Sedol at Go](https://deepmind.google/research/alphago/) 4 to 1, combining neural networks, search, and learning through games. Some moves surprised people who knew the game. The account comes from the lab responsible, also an interested party. The point to take away: a machine can find a solution nobody wrote as a rule, within a well-defined task. From there to "solves anything" is a leap that headlines tend to skip.

## How did this become something I can use?

The step that matters to us now is the [Transformer](https://arxiv.org/abs/1706.03762), introduced in 2017 in the paper *Attention Is All You Need*: an architecture that changed how relationships between parts of a text are calculated and made parallel training easier. It's the machinery in [chapter 5](/ai/inside-a-language-model/). The paper was written by eight people from Google's research teams, not by AlphaGo's DeepMind, and other teams could build on it. Later, all eight left Google; chapter 5 tells where they went.

And here's where we need care with the story that Google invented it and dropped it because it was too expensive. The paper highlighted **lower training costs** compared with the best models used as benchmarks. The company kept researching and, in 2019, [brought this family of techniques to search](https://blog.google/products-and-platforms/products/search/search-language-understanding-bert/). Creating the technology, paying to run it at scale, and deciding to open a chatbot to the public are different decisions.

Explaining the delay in launching a broad chatbot, [Jeff Dean points to false answers, offensive content, and usefulness beyond search that the company underestimated](https://www.dwarkesh.com/p/jeff-dean-and-noam-shazeer). It's the account of someone involved who remains tied to the company, not a disinterested explanation. Reducing it all to "too expensive, gave up" erases precisely the product decision worth discussing.

One of the organizations that built on the Transformer was OpenAI. It had been founded at the end of 2015 as a nonprofit by a group that included [Sam Altman and Ilya Sutskever](https://en.wikipedia.org/wiki/OpenAI), the same Sutskever from AlexNet, who left Google to become chief scientist. In 2018, OpenAI presented a model that combined [two existing ideas](https://openai.com/index/language-unsupervised/): the Transformer and pre-training on large amounts of text. At the end of 2022, it [launched ChatGPT as a research preview available to the public](https://openai.com/index/chatgpt/). The format was conversation: ask, read, ask again. The launch didn't create AI. It made a capability accumulated through research accessible through an interface many people could use. For builders, that transition matters as much as the paper: **how do you get a technical capability to someone with a problem?**

I'll stop the timeline there. The rest is the present — and this guide's job is to help you take part in it.

<div class="g-lia g-lia-diario" markdown="1">
**Lia's logbook**

- **In dispute:** Buy or build? Who makes the visits while the team learns? And what exactly was called AI in that meeting?
- **Paths on the table:**
  - *Iara:* sign with the vendor before classes resume. It comes with training and with someone to answer the phone, but also with rules nobody there has examined.
  - *Caio:* build with agents, starting from today's spreadsheet. The team changes the rule whenever it wants, but takes on maintenance and pulls hours off the street.
  - *Bia:* stick with the spreadsheet and ask the vendor for a demonstration with a known case, Ian's. That protects tomorrow's visits, but postpones a possible improvement.
- **What the team did, for now:** it kept the spreadsheet and got twelve weeks to show a version of its own. Lia took on the demonstration; Iara kept the vendor's offer on the table. Caio wanted to open a repository before the first request; Bia thought it was one more tool to learn while the visits waited, and each person carried on with their own files.
- **Balance of the round:** the "next contact" spreadsheet is ready, and a pair uses it early tomorrow. It cost 1 visit, the one from the afternoon Bia spent at the computer.
</div>

<div class="g-box g-key g-concepts" markdown="1">

## What is worth keeping from this round?

- **Written rules:** someone who knows the subject writes the rule, literally, and the machine runs it the same way every time.
- **Models that learn from examples:** training adjusts the weights from examples, for a well-defined task.
- **Generalist models:** they have already learned from a huge mass of examples; in use, they apply those weights without changing them, and the request and context say what to do.
- **Autonomy and adaptivity:** acting without someone guiding each step doesn't mean always learning. Adaptivity is improving with experience, and a system can arrive prepared: in generative AI, that experience came in training, and in conversation the answer adjusts to each request's context without changing the weights.

How can a tool act on its own while still following the same rule?

</div>

<div class="g-project" markdown="1">

## What about your project?

Choose a problem that can last seventeen chapters. Three tests help: somebody feels this problem today; two people want different things about it; and there is something to count, week after week. A queue, a stock, a vacancy, a deadline, an absence: almost every organization has one.

Ask for a first version today, even a small one. What came ready? What depended on a decision of yours? Mark where there is a written rule, where there is a generated answer, and where you still can't tell them apart.

**This week's twist:** somebody shows you a ready-made product that promises to solve the same problem. What would you ask in the demonstration, before asking the price?

From here on, each chapter brings a twist for this same problem. If you're working in a group, answer as a group: the discussion gets better.

</div>

<div class="g-box" markdown="1">

## What if that first version is going to continue?

If the idea is to keep going with the project, before the next request I set up its home. That's what I did in the first conversation with a friend who is reading this guide with me:

1. **A private repository**, with a short name, lowercase, no accents. It's the project folder, with the history of every change; [chapter 9](/ai/repository-as-memory/) explains it at leisure.
2. **An agent working from that repository**, with the most capable model I have. It knows the project, and only the project; that's different from a personal assistant connected to everything.
3. **Talk before writing.** Microphone on, tell the situation however it comes out. In that conversation, my friend told his agent about the project and I kept adding to it in the same agent. It worked very well.
4. **Read the first document that comes back.** Did the agent understand? If not, you can delete it and start over.
5. **Stop and ask for criticism:** "now stop, critique this, and tell me what could go wrong". Some people hit the create button and never stop. That one question alone changes the game.
6. **Ask the agent to record decisions in a documents folder** (`docs/`): what we decided, what was left open, the path we already tried. Every so often, I call another agent into the same repository to critique what was done.

Which of these steps would you skip in your project, and what would you lose?

</div>

<details class="g-aula" markdown="1">
<summary>Take it to class</summary>

Classes in this guide have three beats. **With AI**, at the computer: the problem is hard on purpose, because the agent does the heavy lifting. **Stop**, screens closed: how you used it, what you accepted, what you refused. **Defend**, no screen: whoever presents answers for what they presented.

#### With AI (35 min): three ways to solve the same thing

Choose a problem that can last the semester. Ask the agent for two hundred made-up cases and three solutions for them: a written rule, a model trained on that data, and an open request to an assistant, case by case. Run all three on the same two hundred. In how many cases do they disagree?

#### Stop (10 min): who decided that?

Before speaking, each person writes: which decision did the agent make without saying so? Where did the number in the rule come from? Who chose the examples?

#### Defend (25 min): who should decide?

Pick five cases where the three disagree. For each one, the group defends which of the three should prevail. **The twist:** a person drawn at random walks in selling a fourth, ready-made solution. The class asks until it finds out what in it is a rule, what was learned, and what is a promise.

For those taking calculus: what, in this problem, changes over time? In what unit?

#### Discussion questions

- Choose a technology you used today before lunch. What in it is a written rule, and what was learned? How would you find out?
- If a system is autonomous but not adaptive, who answers for its mistakes? What if it's adaptive?
- Why do we say "the AI decided" and never "the spreadsheet decided"? What does that choice of words hide?
- Buy or build? What would need to be true for you to switch sides?

</details>

<div class="g-fontes" markdown="1">

#### Notes

The course's original definitions: autonomy is "the ability to perform tasks in complex environments without constant guidance by a user"; adaptivity is "the ability to improve performance by learning from experience."

The timeline revisits the author's *Intro IA* slides and uses the Built From Nothing video (2026) as a narrative thread, checked against historical sources: Turing (1950); the Dartmouth meeting (1956); Rumelhart, Hinton, and Williams's backpropagation paper (1986); Deep Blue against Kasparov (1997); AlexNet (2012); Google's purchase of Krizhevsky, Sutskever, and Hinton's company (2013); OpenAI's founding (December 2015); AlphaGo against Lee Sedol (March 2016); *Attention is all you need* (2017); OpenAI's first Transformer model (June 2018); ChatGPT, launched on November 30, 2022. In this section the years stay in the text, because the order of events matters. The account stops at that launch, before the later leadership conflicts. BERT entered Google Search in 2019 (Nayak, 2019). In the Dean and Shazeer interview (2025), the discussion of the delay in launching a chatbot is at 2:06–2:09; it is a participant account, not proof of a single cause. The consulted sources do not support the claim that Google abandoned investment in AI because it considered it too expensive. Autonomy and adaptivity are treated as dimensions, not as two simultaneously mandatory conditions. OECD (2024) distinguishes adaptation during development and after deployment. The quiz compares written rules and learned behavior in simplified examples.

The citation for the 2024 Nobel Prize in Physics, shared with John Hopfield, is on the prize's official page (Nobel Prize Outreach, 2024). The ACM page about the Turing Award could not be opened; the other facts about Hinton come from the English Wikipedia entry (Geoffrey Hinton, n.d.). The entry says the 1986 paper popularized backpropagation but was not the first to propose the technique, and quotes Hinton attributing the basic idea to Rumelhart. Google's purchase of DNNresearch (2013) and Sutskever's move to OpenAI at the end of 2015 come from his entry (Ilya Sutskever, n.d.); who founded OpenAI, from the organization's entry (OpenAI, n.d.), which also lists Elon Musk among the founders. AlphaGo came from DeepMind; the Transformer paper came from other Google research teams. Introducing its first model, OpenAI (2018) describes the approach as a combination of transformers and unsupervised pre-training.

The spreadsheet function `=AI(...)` is used here as a generic name. Online spreadsheets already include a function that calls a model from inside the cell; in Google's, it is written `=AI()` or `=Gemini()`, depends on the plan, doesn't refresh on its own when the data changes, and doesn't work inside another formula, such as an `IF` (Google, n.d.).

#### References

- Built From Nothing. (2026, November 9). *The ENTIRE history of AI: the 8 researchers who built modern AI (and why they left)* [Video]. YouTube. <https://www.youtube.com/watch?v=YovHdlRN7VM>
- Dartmouth. (n.d.). *Artificial intelligence (AI) coined at Dartmouth*. <https://home.dartmouth.edu/about/artificial-intelligence-ai-coined-dartmouth>
- Dean, J., & Shazeer, N.. (2025, February 12). *Jeff Dean & Noam Shazeer — 25 years at Google: from PageRank to AGI* [Interview transcript, interview by D. Patel]. Dwarkesh Podcast. <https://www.dwarkesh.com/p/jeff-dean-and-noam-shazeer>
- Geoffrey Hinton. (n.d.). In *Wikipedia*. Retrieved December 15, 2026, from <https://en.wikipedia.org/wiki/Geoffrey_Hinton>
- Google DeepMind. (n.d.). *AlphaGo*. <https://deepmind.google/research/alphago/>
- Google. (n.d.). *Use the AI function in Google Sheets*. Google Docs Editors Help. Retrieved December 25, 2026, from <https://support.google.com/docs/answer/15877199?hl=en>
- IBM. (n.d.). *Deep Blue*. <https://www.ibm.com/history/deep-blue>
- Ilya Sutskever. (n.d.). In *Wikipedia*. Retrieved December 15, 2026, from <https://en.wikipedia.org/wiki/Ilya_Sutskever>
- Krizhevsky, A., Sutskever, I., & Hinton, G. E. (2012). ImageNet classification with deep convolutional neural networks. *Advances in Neural Information Processing Systems, 25*. <https://papers.nips.cc/paper/2012/hash/c399862d3b9d6b76c8436e924a68c45b-Abstract.html>
- Maranhão Filho, É.. (n.d.). *Intro IA* [Slides, in Portuguese]. <https://efrem.io/intro-ia/>
- Nayak, P.. (2019, October 25). *Understanding searches better than ever before*. Google. <https://blog.google/products-and-platforms/products/search/search-language-understanding-bert/>
- Nobel Prize Outreach. (2024). *The Nobel Prize in Physics 2024*. <https://www.nobelprize.org/prizes/physics/2024/summary/>
- OECD. (2024). *Explanatory memorandum on the updated OECD definition of an AI system* (OECD Artificial Intelligence Papers No. 8). OECD Publishing. <https://doi.org/10.1787/623da898-en>
- OpenAI. (2018, June 11). *Improving language understanding with unsupervised learning*. <https://openai.com/index/language-unsupervised/>
- OpenAI. (2022, November 30). *Introducing ChatGPT*. <https://openai.com/index/chatgpt/>
- OpenAI. (n.d.). In *Wikipedia*. Retrieved December 15, 2026, from <https://en.wikipedia.org/wiki/OpenAI>
- Turing, A. M. (1950). Computing machinery and intelligence. *Mind, 59*(236), 433–460. <https://www2.cs.sfu.ca/~vaughan/teaching/415/papers/turing1950.html>
- University of Helsinki & MinnaLearn. (n.d.). *How should we define AI?* Elements of AI. <https://course.elementsofai.com/1/1>
- Vaswani, A., Shazeer, N., Parmar, N., Uszkoreit, J., Jones, L., Gomez, A. N., Kaiser, L., & Polosukhin, I. (2017). *Attention is all you need*. arXiv. <https://doi.org/10.48550/arXiv.1706.03762>

</div>
