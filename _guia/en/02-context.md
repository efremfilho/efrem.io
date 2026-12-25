---
title: "Why did each agent understand something different?"
subtitle: "Context and shared instructions."
description: "What came from training meets what you put in the window. Managing that context is central to asking well — and understanding what comes back."
lang: en
ref: context
order: 2
part: 1
permalink: /ai/context/
interactive: "build a context window + three prompts"
piece: "the project's instructions file"
last_modified: 2026-12-25
---

<div class="g-lia" markdown="1">
**Lia's journey** · scene 2

On Wednesday, three people ask three agents for the same thing: prepare the nine o'clock visit. Bia types "help me reduce school dropout" and gets ten correct, useless bullet points, the same ones as in any pamphlet. Lia attaches the network's three-hundred-page manual, three sets of minutes, and the whole spreadsheet; back comes, with full confidence, a procedure the network abandoned years ago. Caio's agent returns the best of the three: a one-page script, with simple questions, in the right order. He prints it and hands it to the pair.

At eleven, the phone rings. The pair had read the title aloud, at the family's door: "Script for at-risk student."

"But we took that word out on Monday," says Bia. Out of the spreadsheet. "My agent said it was clearer that way," Caio argues. "Your agent wasn't in the room."

Lia takes a sheet of paper and writes at the top: "what everyone here knows and no agent knows." The first line comes easily: nobody is "at risk." It becomes rule #1. On the third line she stops. What else was obvious to the team and written down nowhere?
</div>

If I had to pick a single idea for someone to take from this guide, it would be this: **don't count on the model guessing your project's decisions. Give it the context it needs, now.**

It brings patterns and knowledge from training, a box that chapters [4](/ai/how-machines-learn/) and [5](/ai/inside-a-language-model/) open. Knowing what the team decided yesterday is another matter. Product memory, files, and searches can bring that into the conversation. Using this information doesn't require changing the model's weights. When I say it 'only knows what's in the window,' I mean this specific context — not erasing what came from training.

## What does the model see when you ask?

The best image I know for this comes from Andrej Karpathy, who describes language models as a new kind of computer: **the model plays the role of the CPU, and the context window is the memory** — the RAM. ([The whole talk is worth watching](https://www.youtube.com/watch?v=LCEmiRjPEtQ).)

Think of the window as the task's workspace: instructions, documents, history, available tools, and what they returned. The RAM analogy helps us remember that material must be accessible. It has a limit: the model also brings what it learned during training. Context guides how that capability will be used here.

**Context engineering** is the name that stuck for the work of deciding what goes into that RAM. It's the natural evolution of prompt engineering: we used to polish a single instruction; now we manage everything the model sees over the course of a long task. When the term showed up, I [wasn't sure we needed yet another concept](/blog/en/context-engineering-do-we-need-another-concept/), but I've always argued for the idea behind it: the most important human skill right now is knowing how to communicate and hand over the right information and the right tools.

<figure class="g-board">
	<div class="g-board-title">Concept board · The window as RAM <span>What goes on the workbench and why chats get heavy</span></div>
	<div class="g-board-cols">
		<div class="g-board-box accent">
			<span class="g-board-kicker">1. The language computer (CPU × RAM)</span>
			<code class="g-board-math">CPU = Model (training weights, fixed during chat)
RAM = Context window (working desk)</code>
			<ul class="g-board-list">
				<li><strong>Instructions:</strong> goal, rules, and expected format.</li>
				<li><strong>Documents:</strong> current excerpts brought in for the task.</li>
				<li><strong>Tools:</strong> each connector's schema + what it returned.</li>
				<li><strong>History:</strong> everything said so far in that session.</li>
			</ul>
		</div>
		<div class="g-board-box warn">
			<span class="g-board-kicker">2. The turn snowball (full resend every time)</span>
			<code class="g-board-math">Turn 1: [Instruction + Msg 1] ──► Reply 1
Turn 2: [Instruction + Msg 1 + Reply 1 + Msg 2] ──► Reply 2
Turn N: [Everything since line 1 + old errors + Msg N]</code>
			<p>The model doesn't "remember" an open chat: on every send, the entire stack travels again. When you switch topics, old drafts and mistakes keep competing for attention and raising the cost of every reply.</p>
		</div>
	</div>
	<figcaption><strong>Board sources:</strong> LLM-as-OS (CPU vs. RAM) analogy by Andrej Karpathy (<em>Software Is Changing (Again)</em>, 2025), attention budget and instruction altitude by Anthropic (<em>Effective Context Engineering for AI Agents</em>, 2025), and long-window degradation measurements by Chroma (<em>Context Rot</em>, 2025).</figcaption>
</figure>

## Is more context better context?

Intuition says: "when in doubt, throw everything in." It's the most common mistake I see.

A dossier can contain the right contract and three old versions. Fitting everything on the desk doesn't settle which one applies. In models, **fitting in the window doesn't guarantee good use of every piece of information either**. An 'attention budget' is a [useful image for this concern](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents), not a tank that loses a fixed amount per word.

Performance drops with larger contexts have been [measured on specific tasks and models](https://research.trychroma.com/context-rot), with variation between them. Both sources come from companies in this market, interested parties. That doesn't become a law that every large request performs worse. The job is organizing information: what applies, what is outdated, what is an instruction, and what is merely a document.

I've done the opposite: [I brought a long design document and got better results after organizing the request as a list of actions](/blog/en/chapter-8-building-with-an-ai-team/). Connect, retrieve information, use that variable, deliver the output. The problem wasn't the page count by itself. The list made it clearer what needed to happen and how one part depended on another.

That's what I mean when I [argue for knowing how to write](/blog/en/knowing-how-to-write-is-an-underrated-skill/): expressing the request and organizing ideas. It isn't about elegant prose. A request can be large; it needs an organization that helps the work.

An example from home. The assistant's memory was left on in an account that more people in my family use. It started thinking I was studying a field that isn't mine, stored planning that wasn't mine — and began answering me worse, because of context I never asked for. Agents are learning to cope with excess. Even so, too much material costs more than it needs to and can still get in the way.

So I separate two things. **I tell the whole situation**, every time: I'd rather do that than let the model try to guess. **I choose the document:** what applies today and serves this task goes in; the three old versions of the contract stay out.

<div class="g-lia g-lia-missao" markdown="1">
**Provocation:** build a context window for Lia's question. What would you take out first — and how do you know it won't be missed?
</div>

<div data-widget="contexto"></div>

## What is the right altitude for an instruction?

A [piece on context engineering for agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) has an idea that changed the way I write instructions: there is a **right altitude**, a "Goldilocks" zone between two mistakes.

<div data-widget="tabs" data-title="Three ways to ask for the same thing" data-sub="The task: an assistant that answers employees' questions about expense reimbursement." markdown="1">

#### Too rigid

```
IF the question contains "taxi" AND amount < 80 THEN answer "Approved".
IF the question contains "taxi" AND amount >= 80 THEN answer "Needs approval".
IF the question contains "car service" THEN treat it as "taxi".
IF the question contains "lunch" AND it is a business day THEN ...
(36 more rules)
```

It looks safe and it's fragile. All it takes is someone writing "rideshare" or "I paid for a ride" and no rule fires. You're trying to program in plain English — real code exists for that.

#### Too vague

```
You are a helpful assistant. Help employees with reimbursements.
Be polite and accurate.
```

It assumes a ton of context the model doesn't have: what is the policy? What are the limits? What should it do when in doubt? It will fill the gaps with whatever is *plausible*. In other words, it will make things up.

#### Just right

```
<context>
You help company employees with questions about expense reimbursement.
The current policy is in <policy>. The people asking are usually in a
hurry and want to know: can I or can't I, and what is the next step.
</context>

<instructions>
1. Answer based only on the policy. Cite the item you used.
2. If the policy doesn't cover the case, say so clearly and point to
   who approves exceptions. Do not estimate amounts or deadlines.
3. Start with the answer; explain afterward, in up to three sentences.
</instructions>

<policy>
(only the relevant excerpts from the policy)
</policy>
```

It explains the situation and the goal, gives criteria instead of cases, says what to do when it doesn't know, and separates the parts with clear markers. Short — and every line does work.

</div>

## Is asking engineering or art?

They call it prompt engineering, context engineering. I have a bone to pick with the name. **To me, asking is closer to art:** choosing how to explain, experimenting, reading what came back, and changing the request. I don't have a formula that replaces that judgment.

(A warning: art and design are not my field, and I can't define either one very well. I'm only talking about the way I build. Not everything I make needs to have a function. It needs to exist in the world.)

That doesn't make engineering any less creative. Nor does it put art on the side of beauty and engineering on the side of usefulness. When you build, these things mix: imagining a solution, organizing how it works, and discovering what needs to change take creativity and judgment.

And when I talk about innovation here, I include bringing something to market, getting it to the people who will use it. Inventing is part of the conversation; making something exist in someone's life is too. A request has form and intent. That's why the way you explain matters so much — and why I insist on reading what came back.

If I had to rank what goes into a request:

1. **What I want.** The goal, spelled out. It's what weighs the most, by far, and it's already part of the context: it's where I come in, and the rest flows down from it.
2. **Context.** The story behind it, the documents, what a person on the other side would already know.
3. **Examples.** A few good ones, of the kind of answer I expect.
4. **How to think about the problem.** The steps, when the order matters.
5. **Output format.** When what comes back goes to another program, and not to my eyes.

That order changes as the models change. Giving the model a role ("you are an expert in...") used to weigh a lot and today weighs little. And instructions written for an older model, full of caution and step-by-step, now get in the way: it's tying a better model to what the previous one needed. I've been using fewer and fewer ready-made instructions. The same goes for the instruction packages you install in an agent: I don't install what someone else decided is good for me. When a new model arrives, a package written for the previous one can make it dumber than it is; some people turn them all off, some ask the new model to rewrite them. I'd rather ask the agent to build the tool I need. It isn't right or wrong; it's a way of working. Some people build a personal assistant with hundreds of them.

A case of missing context. One semester I told the class that the assignments would be graded with AI. The class quickly figured out you could hand in the previous week's assignment and get full marks: the AI only checked whether it was correct. Nobody had told it what week we were in.

And asking is half of it. The other half is reading what came back to decide the next request. Teachers slip up there too. In a training session for colleagues, I set an exercise. The group pasted the instruction the tool generated, without reading it, and was surprised by the format of the answer. Someone summed it up better than I could: we did exactly what we criticize students for.

## What if the request were a function?

In a spreadsheet, `=SUM(2,3)` has a name and, inside the parentheses, whatever it needs to do its work. You can read a request to a model the same way: `prepare_visit(situation, rules, example)`. The name is what I want. The context is what goes inside the parentheses.

Go back to the scene. Three people asked for the same thing. Bia left the parentheses nearly empty. Lia put three hundred pages, three sets of minutes, and the whole spreadsheet in there. Caio got almost everything right and left out one line, the one the team had agreed on that Monday and nobody had written down. The difference between the three results was in what each person passed to the agent.

Putting rule #1 on a page, and having all three requests point to it, has a name too: it's a **variable**. You keep a value in one place, give it a name, and everyone uses the name. Did the rule change? You change the page, not three conversations.

The comparison has a limit, and it matters. Forget a required value, and the spreadsheet returns an error. The model rarely complains: it fills in what was missing with whatever seems likely ([chapter 5](/ai/inside-a-language-model/)).

## Do I bring the solution or the situation?

Sherif Mansour, who leads AI and the product area at a company that sells tools for teams to organize their work (an interested party, then), says the most important part of a product manager's job is [filling context](https://www.youtube.com/watch?v=hRtmV1mCBSE). It isn't making all the decisions; it's building a "shared brain" with the team, across three kinds of context: customer, product and market, and the business. A product manager is always closing context gaps, with the team and also with the people who lead the company. He talks mostly about people; agents come up in passing. I kept thinking about how I actually do this, and I see it happening much more with AI.

I pass along much more context than solution. I come in saying what I want, and all the context needed flows down from there: the whole situation, the problem as a whole. I hand over the tools too, but what weighs most is the context.

Then we talk about what the problem is and what the possible solutions are. The assistants help me think about whether that's really the question I want to ask, because sometimes what I want isn't what I manage to write. AI, especially coding agents, helps me a lot to define the problem and think through the solution. It's the dashboard story from [chapter 12](/ai/from-request-to-app/) turned on me: what I ask for is a solution; what I have is a problem.

Mansour himself offers a counterpoint: sometimes starting with the solution is the best path. I agree, and that's why I call all of this context. Often what I have in my head is a solution, not a problem separate from it. That's where the assistants help: thinking through problem and solution together. So I call this context a **problematic situation**: problem and solution, all mixed together.

The term comes from Peter Checkland, whom I studied in my doctorate. The methodology he created doesn't start from a given problem waiting for a solution; it starts from a [problematic situation](https://www.theorsociety.com/ORS/ORS/Publications/Magazines/IOR/July-2025/SSM_Checkland.aspx), and the aim is to improve it and learn from it, not to "solve" it. Once you act, the situation is already different, and the learning cycle starts again. This is how I sum up what I learned from him: human problems don't end, they evolve. People from the startup world will recognize the idea in what Eric Ries, building on Steve Blank's work, calls [validated learning](https://www.startuplessonslearned.com/2009/04/validated-learning-about-customers.html) about customers: that's how a startup measures its own progress. In both cases, problem and solution don't arrive separately; they get worked out together as we learn.

I do this all the time. [I record the meeting, take the transcript](/blog/en/recording-calls-to-think-with-claude/) and bring it into the conversation, to discuss what I need to do. This guide is another example: I use the agent almost like a biographer. I keep talking, and it helps me write, define what needs to be written, and think through solutions for what isn't settled yet.

The care to take is not to turn the conversation into a search for confirmation. Rephrasing the question until I hear what I wanted is not finding the right question ([chapter 17](/ai/responsible-generalist/)).

## Can you rehearse a conversation with someone who isn't in the room?

Listening to the people who use what you build is the most important part of building anything, and the hardest to get: people have no room in their schedule and, when they do, they often answer what they think you want to hear. A designer I worked with had the idea before I did: she took the transcripts of real interviews and asked an assistant to continue the conversation in the role of that person. Today I use the same technique to rehearse before a difficult conversation.

It works better than I expected. Sometimes it yields more than the interview, because the persona isn't embarrassed to answer. But it has limits I don't forget: it is far nicer than any client; it's a plausible continuation, not a person ([chapter 5](/ai/inside-a-language-model/)); and it doesn't replace talking to real people — it complements it. A question I ask myself more and more: does the person who gave the interview know that what they said is still being used?

User-experience researchers reran real studies with synthetic participants and found the answers shallow and overly favorable ([Rosala & Moran, 2024](https://www.nngroup.com/articles/synthetic-users/)): good for raising hypotheses, not for deciding. Meanwhile, the co-founder of a company that sells exactly this kind of research — an interested party, of course — replies that research exists to reduce risk and decide better, not to follow a method, and that many people criticize it without having tried it. Even he doesn't recommend betting the company on a synthetic answer: he talks about finding the point where it speeds things up, and what should stay with people only ([Alves, 2026](https://www.youtube.com/watch?v=W87q8M9Gl-0)). Both land close to what I lived: it complements, it doesn't replace.

## What about day to day?

- **I explain the why, not just the what.** "Keep it short because the person is reading on their phone between two meetings" works better than "keep it short."
- **I separate the parts.** Markdown headings or tags like `<context>` help the model not mix up instructions and documents.
- **From a document, I bring only the excerpt.** Instead of the 300-page manual, the three pages that matter. If I don't know which ones those are, that's my first request: "find the passages about X."
- **I start a new conversation when the subject changes.** The model doesn't hold an open conversation in its head: every time you send a new message, the entire history of that session is resent from the very first line. By the 99th message, the conversation has become expensive, slow, and stuck on its own earlier mistakes. If I need to carry something forward, I ask for a summary and paste it at the start of a clean conversation.
- **I turn on few tools.** Every connector takes up space in the window just by existing. And I keep an eye on the meter the tool shows: when a session goes past two-thirds of the window, I'm already thinking about closing it and starting another.
- **I keep the context outside the conversation.** Everything I don't want to explain again becomes a file in the project's repository, which is the subject of [chapter 9](/ai/repository-as-memory/).

<figure class="g-peca">
<div class="g-peca-title">Drawing of the round <span>The page that goes at the top of every request</span></div>
<div class="gp-sheet">
<p class="gp-sheet-t">What everyone here knows and no agent knows</p>
<ol><li><strong>Rule #1:</strong> nobody is "at risk." Describe the situation, never the person.</li><li><strong>What this is for:</strong> the pair needs to know who to look for tomorrow and what to ask.</li><li><strong>What we have:</strong> twelve schools, two pairs, twenty-four visits a week.</li><li><strong>Who decides:</strong> reaching out to a family is always decided by someone on the team.</li><li><strong>If information is missing:</strong> ask. Do not fill in the gap.</li><li class="cut"><s>Where each rule came from</s></li><li class="cut"><s>Which protocol applies in each case</s></li></ol>
<p class="gp-hand">I cut the last two to fit it on one sheet — Lia</p>
</div>
<figcaption>One page, the same for all three agents. Remember the two lines that were cut: they will be missed.</figcaption>
</figure>

<div class="g-lia g-lia-diario" markdown="1">
**Lia's logbook**

- **Where we were:** the team came out of the first week with a "next contact" spreadsheet and twelve weeks to show a version of its own. Iara kept the vendor's offer on the table, and each person worked with their own agent and their own files.
- **In dispute:** what has to be written down for three agents to work from the same agreement? Do long instructions protect or get in the way?
- **Paths on the table:**
  - *Caio:* the bare minimum, with the goal and the limits. It gives the agent room to solve things, but leaves more for it to assume.
  - *Bia:* the rules with an example and the origin of each one. It protects the exceptions, but someone has to keep it all current.
  - *Lia:* one page, with what a new person would need to know to start work tomorrow. Everyone reads it, but whoever summarizes decides alone what disappears.
- **What the team did, for now:** Lia's page. Caio repeated the request with it at the top, and the script came back without the word. To fit it on one sheet, Lia cut two lines: where each rule came from and which protocol applies in each case. Bia asked for them back; the short version went into use before anyone answered.
- **Balance of the round:** the instruction page is ready, the same one for three agents. It cost 2 visits: the one that ended at the door and the one the pair had to repeat to apologize.
</div>

<div class="g-box g-key g-concepts" markdown="1">

## What is worth keeping from this round?

- **Context:** the material available for that response; it differs from what the model learned during training.
- **Project memory:** stored decisions only help if they are found and brought into the current work.
- **Instruction:** goals, examples, and limits guide the task. Fitting in the window does not guarantee everything will be used well.
- **Goal:** it's context too. The conversation can help you see whether the question you wrote is the one you want to ask.
- **Problematic situation:** the context in which problem and solution arrive mixed together; acting changes the situation, and learning starts again.

How can two agents using the same model produce different responses for the same project?

</div>

<div class="g-project" markdown="1">

## What about your project?

**This week's twist:** another person is going to work on your problem tomorrow, with their own agent, and you won't be around.

Write one page with what you know and the agent doesn't: who feels the problem, who disagrees, what has already been decided and why, what can't happen. Hand the page to that person and ask for their agent to do the next part, without talking to you.

Compare it with what you would have done. Where did it come out different because information was missing? And where did it come out different because you want different things? The page only fixes the first case.

</div>

<details class="g-aula" markdown="1">
<summary>Take it to class</summary>

#### With AI (35 min): which line makes a difference?

Write the project page. Ask for the same task three times: with the request only, with the page, and with all the material you have. Then remove one line of the page at a time, repeat, and note what changed in the result. In the end you have a table: each line and what it holds up.

#### Stop (10 min): what would you have sworn was essential?

Which line made no difference at all? Which one did, and nobody would have guessed? Could any change have been just the draw, since the same request doesn't always come back the same?

#### Defend (25 min): half the page

The page has to be cut in half. Every line that goes has one person accusing it and another defending it, table in hand. **The twist:** another group gets the short version and says, without asking anything, what it would do first. Was that it?

To close, write a guess in the project: which line you cut will be missed a month from now? The class opens it in chapter 11.

#### Discussion questions

- In the experiment, why does the whole manual make the answer worse, if the right information is in there?
- What's the difference between giving a rule and giving a criterion?
- In a recent request, was what you wrote the question you wanted to ask? How did you find out?
- If two people on the team disagree about the goal, what should the page say?

</details>

<div class="g-fontes" markdown="1">

#### Notes

The CPU-and-memory line paraphrases the passage where Karpathy compares LLMs to an operating system. Anthropic (2025) is the source for "attention budget", the "right altitude", and the principle of the smallest set of high-signal tokens. The context rot measurement is from Chroma (2025). The distinction between contextualized representations and patterns learned in parameters also draws on Sanderson (2024), in the MLP lesson. The "attention budget" is treated here as practical guidance; the Chroma study does not establish a fixed loss per token for every model or task.

The persona rehearsal case is the author’s account; the original idea came from a designer he worked with. Rosala and Moran (2024) discuss limits of synthetic research. In the interview, Alves (2026) discusses risk reduction (minute 4), limits for critical decisions (17), and complementing real people (52). He co-founded a company selling this research.

Mansour is Head of AI and Product Craft at Atlassian, which sells tools such as Jira, Confluence, and Rovo; he is an interested party, and the episode has sponsors. In the interview: filling context as the most important part of the job, the shared brain, and the three kinds of context (minutes 2 to 4); filling context with humans "and I guess these days with agents too" (2:29); product managers don't own decision-making, they own decision-making velocity (29:29); using AI to help the team close a context gap (29:44 to 30:45); closing the context gap with company leaders (1:05:47 to 1:06:11); open-by-default context, for people and for AI (1:18:06 to 1:18:32). He also argues that in some cases starting with the solution is the best path (46:05 to 51:58). Mansour talks mostly about the team; the move to AI is the author's.

"Problematic situation" is the term of Peter Checkland, creator of Soft Systems Methodology, whom the author studied in his doctorate. The description of the method as a never-ending learning cycle that seeks to improve the situation rather than "solve" it is in Paucar-Caceres (2025); Checkland's own works were not consulted for this passage. "Human problems don't end, they evolve" is the author's summary, not a literal quote. Ries (2009) calls validated learning about customers the measure of a startup's progress and notes that Steve Blank calls this customer validation.

#### References

- Alves, H. (2026, February 21). *Let's get real about synthetic users* [Video]. Interview by J. Knight. One Knight in Product. <https://www.youtube.com/watch?v=W87q8M9Gl-0>
- Anthropic. (2025, September 29). *Effective context engineering for AI agents*. <https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents>
- Chroma. (2025, July 14). *Context rot: How increasing input tokens impacts LLM performance* [Technical report]. <https://research.trychroma.com/context-rot>
- Karpathy, A. (2025, June 18). *Software is changing (again)* [Video]. Y Combinator. <https://www.youtube.com/watch?v=LCEmiRjPEtQ>
- Mansour, S. (2026, November 22). *First principles: What it takes to be a great product manager in the AI era* [Video]. Interview by L. Rachitsky. Lenny's Podcast. <https://www.youtube.com/watch?v=hRtmV1mCBSE>
- Maranhão Filho, É. (2025, July 3). *Context engineering: do we need another concept?*. efrem.io. <https://efrem.io/blog/en/context-engineering-do-we-need-another-concept/>
- Maranhão Filho, É. (2025, May 5). *Chapter 8: building with my AI team*. efrem.io. <https://efrem.io/blog/en/chapter-8-building-with-an-ai-team/>
- Maranhão Filho, É. (2026, August 18). *Recording calls to think things through with Claude*. efrem.io. <https://efrem.io/blog/en/recording-calls-to-think-with-claude/>
- Maranhão Filho, É. (2026, February 12). *Knowing how to write is an underrated skill*. efrem.io. <https://efrem.io/blog/en/knowing-how-to-write-is-an-underrated-skill/>
- Paucar-Caceres, A. (2025, July). Half century of Peter Checkland's soft systems methodology. *Inside OR*. The OR Society. <https://www.theorsociety.com/ORS/ORS/Publications/Magazines/IOR/July-2025/SSM_Checkland.aspx>
- Ries, E. (2009, April 14). *Validated learning about customers*. Startup Lessons Learned. <https://www.startuplessonslearned.com/2009/04/validated-learning-about-customers.html>
- Rosala, M., & Moran, K. (2024, June 21). *Synthetic users: If, when, and how to use AI-generated "research"*. Nielsen Norman Group. <https://www.nngroup.com/articles/synthetic-users/>
- Sanderson, G. (2024, August 31). *How might LLMs store facts* [Illustrated lesson; text adaptation by Justin Sun]. 3Blue1Brown. <https://www.3blue1brown.com/lessons/mlp/>

</div>
