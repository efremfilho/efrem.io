---
title: "What does making this work cost?"
subtitle: "Physical resources, bills, and work environment."
description: "The energy, water, and chips behind every answer; subscriptions, keys, folders, and environments on this side. Picking the right size is also an ethical decision."
lang: en
ref: footprint
order: 13
part: 3
permalink: /ai/physical-cost/
interactive: "energy calculator + anatomy of an environment"
piece: "folders, keys, and limits separated by team"
redirect_from:
  - /ai/how-i-organize/
last_modified: 2026-12-25
---

<div class="g-lia" markdown="1">
**Lia's journey** · scene 13

Week thirteen, early November. The demonstration went down so well that Iara promised the same list to two neighboring regional offices. Lia creates one folder for the three teams, "we'll sort it out later," and the access key to the service ends up in the group chat.

Elias looks after rural schools. When it rains, the bus doesn't run and the whole school is absent: his list has to be redone every morning. Laila has full-time schools, which record absences by class: seven rows per student, per day. Each regional office brought its own rule and its own agent.

On Tuesday, at six in the evening, the three agents start working in the same folder. Each one's instruction is sensible: *if something changes here, redo your list*. Elias's saves his. The folder changed. Laila's redoes hers. The folder changed. Caio's redoes the team's.

On Wednesday, at eight, the day's list doesn't come out. November's credits ran out on the 4th. The log shows eight hundred and forty lists in one night, all with the same key.

Laila offers to pay the whole bill, if her schools come first. Elias answers that the rain doesn't wait its turn. Bia is at the gate with a pair and last week's sheet: "and today's, who's making it?"

Each agent did exactly what it was asked. Who should have done the math for the three together?
</div>

"Cloud" is one of the best marketing moves in the history of technology. It sounds light, clean, and free of any address. In practice, it's a warehouse the size of several soccer fields, full of machines that run hot, plugged into the power grid and, often, into a river.

## Where does the math get done?

There are two places a model can run:

| | On your device (local) | In the data center |
|---|---|---|
| **Where** | Phone, laptop | Warehouses with thousands of servers |
| **Model size** | Small: millions to a few billion parameters | Huge: hundreds of billions of parameters |
| **Energy** | Your device's battery | The power grid, 24 hours a day |
| **Cooling** | The heat dissipates in the device itself | Dedicated systems, many of which consume water |
| **Your data** | Stays with you | Travels to the server |

Keyboard autocorrect, face unlock, and offline transcription run on the device. The big text, image, and video assistants run in data centers with tens of thousands of GPUs, chips specialized in doing, in parallel, the multiplications from the [training loop](/ai/how-machines-learn/).

## How much does one question use?

It's easy to fall for an exaggerated headline in either direction here, so it's worth sorting out what we know:

- **Per question, it's small.** The companies themselves publish estimates in the range of tenths of a watt-hour and fractions of a milliliter of water for a typical text question — [a few seconds of TV and a few drops](https://cloud.google.com/blog/products/infrastructure/measuring-the-environmental-impact-of-ai-inference); [another estimate](https://blog.samaltman.com/the-gentle-singularity) is in the same order of magnitude. These are numbers from whoever sells the service, measured the seller's way.
- **It depends a lot on the task.** Long answers, models that "reason" for longer, and image generation cost more. Video costs far more: in a [journalistic analysis](https://www.technologyreview.com/2025/05/20/1116327/ai-energy-usage-climate-footprint-big-tech/), a few seconds of generated video used hundreds of times the energy of one image.
- **In aggregate, it's a lot.** Data centers already account for somewhere between 1% and 2% of the world's electricity, and the International Energy Agency projects that this consumption will [more than double within a few years](https://www.iea.org/reports/energy-and-ai), with AI as the main driver.
- **The impact is local.** A data center doesn't weigh on "the planet" in the abstract: it weighs on the power grid and the water of one specific city. That's why where to build, with what energy and with what water, is always a local question.

<div class="g-lia g-lia-missao" markdown="1">
**Provocation:** Bia wants to replace the school's letter with a video for each of six hundred families: "they don't read what we send." Use the calculator to compare six hundred videos with six hundred text messages. Then answer: what does the family need to receive — and what is the smallest resource that delivers it?
</div>

<div data-widget="energia"></div>

## Do you need to retrain, or is guiding enough?

There's one technical decision that changes this math a lot, and it comes up early in any project: *how do I get the model to behave the way I need?*

**Fine-tuning** is retraining: running the training loop again to change the model's weights. It burns heavy computation, demands well-prepared data, and can make worse what was already working. Changing billions of weights to teach one new thing is a bit like renovating the whole house to move a picture to a different wall.

**Context engineering** is guiding: you don't touch the weights. You just organize what the model will read in the moment: instructions, examples, documents. It costs a fraction, it's reversible, and it can be redone in minutes.

I did this once, years ago, when models were much weaker. A team was hand-classifying tens of thousands of satisfaction-survey answers a month, into forty categories. I took the twenty thousand I had, retrained a model — and it came out worse than the original. I tested, tested, tested. Only then did I go ask the team: the classification had changed six months earlier, and I had dumped in more than two years of history. I took out the old data and accuracy went up to around 80%, 90%. Garbage in, garbage out.

Today I wouldn't even train. For the overwhelming majority of cases I see in companies and classrooms, well-built context does the job. I like the line I quoted in [Is fine-tuning still worth it?](/blog/en/is-fine-tuning-still-worth-it/): *fine-tuning isn't injecting knowledge, it's overwriting*. All of [chapter 2](/ai/context/) is about the alternative.

## Do I start with the smallest model or the biggest?

The rule you hear most is "use the smallest model that does the job." I go the other way — and, ecologically speaking, that wasn't easy for me to make peace with. I start with the most capable one. Between the smartest person I know and someone on the first day of an internship, I know who gets the work that matters. Once the task is proven, I test a cheaper model. Did it do the job? I switch.

Two reasons. Smaller doesn't mean cheaper: a small model that gets it wrong, redoes it, and needs more rounds can use more than a big one that gets it right the first time. That math has to be done case by case. And there is a dial that moves consumption a lot and that few people look at: how much I let the model reason. I've been turning that effort down, because models need to think less and less to get to the same place.

I've shown this in class, with the same question asked three times. The simplest way, a few hundred tokens. Letting it search the web, a few thousand. With reasoning and detail at the maximum, more than eighty thousand, and a nine-minute wait. I didn't change the question: I only turned dials. And the first answer was already good enough for me.

It's not the only defensible answer. Someone who runs the same task thousands of times a day does different math, and whoever pays for the data center's water, different math again.

## What do I ask myself before using it?

- **Is the task already proven?** Discovering calls for the most capable model. Repeating calls for the cheapest one that can handle it.
- **Do I know how to ask in one go?** Ten vague attempts cost more than one request with context.
- **Is this going to repeat?** If the same task is going to run a thousand times, it's worth asking for a script and running the script ([chapter 8](/ai/ask-for-the-script/)). The script uses almost nothing.
- **Does it need to be an image or a video?** That's where consumption per request is highest.

The third question hides a loop. `=AI("write this date as month/day/year",B2)` looks like any other formula. Drag it down to row six hundred, and that's six hundred calls to a model. `=TEXT(B2,"mm/dd/yyyy")` does the same thing without calling anyone. Caio spent three weeks changing dates the first way and only noticed when he opened that night's log. Each call is cheap; what weighs is the repetition.

Before putting a model inside a repetition, it's worth doing the math with three numbers: how many rows, how many times a month, how much one costs. Often the way out is to take the AI out of the loop. It writes the formula once, and the spreadsheet does the repeating.

## What about when one agent wakes another?

You can see the loop in the spreadsheet: it's the formula dragged down to row six hundred. That Tuesday's loop wasn't written anywhere. Each agent had a rule with a beginning and an end. Together, the three became a repetition with no way out, because redoing the list also changes the folder.

<figure class="g-sheet">
<div class="g-sheet-bar"><span>D2</span><code>=B2*C2/SUMPRODUCT(B$2:B$4,C$2:C$4)</code></div>
<div class="g-sheet-scroll"><table><thead><tr><th></th><th>A</th><th>B</th><th>C</th><th class="out">D</th></tr></thead><tbody>
<tr class="h"><th>1</th><td>Agent of</td><td>Lists in the night</td><td>Rows per list</td><td class="out">Share of the bill</td></tr>
<tr class=""><th>2</th><td>Caio</td><td>280</td><td>5,000</td><td class="out">11%</td></tr>
<tr class=""><th>3</th><td>Elias</td><td>280</td><td>5,000</td><td class="out">11%</td></tr>
<tr class="hit"><th>4</th><td>Laila</td><td>280</td><td>35,000</td><td class="out">78%</td></tr>
</tbody></table></div>
<figcaption>Tuesday night, worked out on Wednesday. The three agents ran the same number of times. One of them read seven times more rows.</figcaption>
</figure>

The total fits in a short formula: `=3*20*14`. Three agents, twenty lists an hour each, fourteen hours until eight in the morning. Eight hundred and forty. None of the three numbers is scary on its own.

And the bill doesn't grow in a straight line. With two agents, there are two ways for one to wake the other. With three, six. With one agent for each of the twelve schools, one hundred and thirty-two. Testing each agent separately, at that point, says little: all three would pass the test.

A limit of sixty lists per team would have stopped everything at nine at night. The limit doesn't fix the loop; it forces someone to look before breakfast. Fixing it means writing what was missing from the rule: redo it if the folder changed **AND** the change did **NOT** come from another agent. Or, simpler, *once a day*.

What's left is the part no formula solves. Split by three, the bill treats the same those who spent differently. Split by spending, it charges more to those who record absences more carefully. And if there isn't enough for all three, somebody goes without.

So far, the bill that doesn't reach me. From here on, the one that does.

This is the most personal part of the guide. It isn't a recipe: it's how I work. The tools will change, which is why I don't mention any of them by name; what I hope stays are the principles behind it.

A caveat about the kind of user I am: I use AI very little as a chat "assistant" and a lot as a **building tool** — to write code, design interfaces, analyze data, and produce documents. Today it would be impossible for me to work the way I do without it.

## What does it cost — and how do you pay?

There are two ways to pay for AI, and confusing them gets expensive:

| | Monthly subscription | API (pay per use) |
|---|---|---|
| **How it charges** | Fixed price, with a usage limit | Per token processed, no ceiling |
| **Who it's for** | People using the vendor's apps and tools | Your own systems and agents calling the model |
| **Predictability** | Total | None, if you don't set a limit |
| **Where to start** | The most basic plan from one vendor | Only when you have a system that needs it |

For heavy use, the subscription is much cheaper — everything suggests that monthly plans are subsidized by the companies, which are fighting over who gets to be the default tool for people who build software. One public sign of that: a vendor has already [introduced weekly limits](https://techcrunch.com/2025/07/28/anthropic-unveils-new-rate-limits-to-curb-claude-code-power-users/) to rein in subscribers who left the coding tool running nonstop, day and night. I once tried using one of these tools on pay-per-use, with no subscription: in two hours I'd spent what a month of subscription costs.

To give a sense of scale for someone who works with this all day: I keep three professional subscriptions. Each one costs between a third and two-thirds of a Brazilian monthly minimum wage; together, a little more than one minimum wage. It's not small — and it replaces an amount of tools and hours I can't even calculate anymore. For someone just starting out, the most basic plan from one vendor costs a small fraction of that and is enough to practice everything in this guide.

About API keys, which you'll run into when you build your own agent:

- **One key per project or per person.** Never a "general" key.
- **Set a spending limit.** Always. Before you use it.
- **Revoke it when you're done.** I create keys for students during a course and deactivate all of them at the end. A forgotten key is a bill left open.

## One tool, or several?

I pay for more than one, test several, and today keep three in my workflow — but my rule hasn't changed: I'd rather be very good at one than mediocre across all three. The worst scenario, for me, is spreading attention so thin that you never learn to use any of them properly. My main one remains the everyday tool, for its ecosystem as a whole; the other two step in for specific moments, leaning on each one's style: a faster and more proactive one for risky tasks, and another that turned out to be the most thorough in reviews — from a vendor I took a while to treat as serious, yet one that has the advantage of an already integrated work ecosystem.

What makes that work is the rule from [chapter 9](/ai/repository-as-memory/): the knowledge lives in the repository, in plain text. If I need to switch, I switch. It feels strange for a few hours and I move on.

For people who are starting out, the recommendation is the opposite of "pick the best one": test more than one with the same real task, stay with the one that best fits the way you work, and get good at it. The difference between top models, today, is more a matter of taste than of capability.

## Where does your work live?

Principle number one has nothing to do with technology: **each area of work is a folder, and each project inside it is a repository.**

```
~/work
├── research/       research projects
├── company/        the company's products
├── courses/        classes and student projects (one repository per product)
├── consulting/     clients
└── personal/       this site, studies, experiments
```

The practical effect is organizing what I ask the agent to consult. I can work on one project or request an overview of projects in an area. But opening a folder **does not by itself create an access boundary**: what the tool can read or change depends on permissions and the environment it runs in.

**The folder organizes the work; permissions delimit access.** And being accessible does not mean every file has already been read into the conversation. That connects context in [chapter 2](/ai/context/) with access in [chapter 15](/ai/agents-on-a-leash/).

It's also why I avoid the "do-it-all" agent that stores things its own way. They find their way around their own mess; later, a human trying to read it suffers.

## On my machine or in the cloud?

The agent can work in two places:

- **On my machine**: it opens the project folder and works there. Fast, and the files stay with me. It's my default.
- **In a cloud environment**: the AI vendor spins up a temporary machine, downloads the repository, does the work, and hands me back a pull request. I use it when I want to keep work moving from my phone, leave something running overnight, or keep a company project isolated from my machine.

That is also where tools differ far more today than in model quality: the mobile experience and how easy it is to set up that cloud environment vary widely. I still haven't migrated completely to a tool whose terminal I was enjoying precisely because its mobile web app was rough and it lacked a good cloud environment — while another one I used to hate turned out to be great at setting up that remote environment.

An environment like that is set up once and has four parts:

<div class="g-lia g-lia-missao" markdown="1">
**Provocation:** open the environment anatomy, just below. In the team's project, what would go into each of the four parts — and what shouldn't go into any of them?
</div>

<div data-widget="tabs" data-title="Anatomy of a cloud environment" data-sub="Illustrative example. The names change from product to product; the four parts exist in all of them." markdown="1">

#### Repository

Where the code and the context come from. The environment starts by downloading the project's repository — with the `AGENTS.md`, the `docs/` folder, and the whole history from [chapter 9](/ai/repository-as-memory/). That's why it "shows up already knowing."

#### Setup script

The list of steps the machine runs every time it starts up, before the agent begins: install dependencies, configure tools, prepare the test database.

```
# runs every time the environment is created
install the project's dependencies
install the cloud tools the project uses
create the test database with fake data
run the tests once to confirm everything is up
```

In one real project of mine, this script is dozens of lines long. Nobody types them again: it's deterministic, as in [chapter 8](/ai/ask-for-the-script/).

#### Secrets

The access keys the project needs, stored in the environment's vault — never in the code, never in the conversation.

```
TEST_DB_KEY=••••••••
TASK_BOARD_KEY=••••••••
```

The rule is to give it only that project's keys, with the lowest permission that works. Keys are part of the boundary; files, open sessions, and other available access also matter.

#### Network

Who this machine can talk to on the internet. The options are usually: nothing, a list of allowed sites, or everything.

```
allowed:
  - the code repository
  - the company's two cloud services
  - the task board API
  (and a few more: a little over a dozen in total)
blocked: everything else
```

For a harmless personal project I allow everything. For a company project, a closed list. That list reduces possible destinations; I still need to look at what the permitted services allow. Access to a service may include publishing, sharing, or deleting within it.

</div>

## Do you need a terminal?

I first tried the tools that look like a programming environment. On the first screen, one of them asked me to install a module. I closed it. Could I have stopped and learned? I could have. It was spite.

I went to the **terminal**: that black text screen that looks like DOS. AI coding tools have command-line (CLI) versions, and I stayed with those for three reasons:

1. **I get distracted very easily.** A screen with a single little box to type in, full screen, is the best environment I know for not getting lost.
2. **Everything already talks to the terminal.** Git, the cloud services, the databases — professional tools were born there. The agent uses the same ones an engineer would, with no special integration needed.
3. **I see what's happening.** Every command the agent runs shows up on screen. I like knowing how things work under the hood, and that makes me more comfortable delegating.

I'll admit the irony: a while back I [complained that we were going back to the terminal](/blog/en/are-we-going-back-to-the-terminal/) and throwing away decades of interface work. I still think that, for most people, a good interface wins. For me, today, the little box won.

You **don't need** the terminal to apply anything in this guide. The same products have an app and a web version, and the logic is the same. I've been migrating myself: I use the web version, my phone, and [my voice](/blog/en/coding-agents-are-becoming-a-commodity/) more, which is the subject of the [next chapter](/ai/beyond-text/).

<figure class="g-peca">
<div class="g-peca-title">Drawing of the round <span>The same night, split two ways, in visits</span></div>
<div class="gp-bars">
<div class="gp-bar"><span>by three · Caio's team</span><b><i class="ok" style="width:42.9%"></i></b><em>6</em></div>
<div class="gp-bar"><span>by three · Elias</span><b><i class="ok" style="width:42.9%"></i></b><em>6</em></div>
<div class="gp-bar"><span>by three · Laila</span><b><i class="ok" style="width:42.9%"></i></b><em>6</em></div>
<div class="gp-bar"><span>by spending · Caio's team</span><b><i class="warn" style="width:14.3%"></i></b><em>2</em></div>
<div class="gp-bar"><span>by spending · Elias</span><b><i class="warn" style="width:14.3%"></i></b><em>2</em></div>
<div class="gp-bar"><span>by spending · Laila</span><b><i class="warn" style="width:100.0%"></i></b><em>14</em></div>
</div>
<figcaption>Figures invented for the story. Either way, the night cost the price of eighteen visits. Who would you invite to the meeting that chooses between the two?</figcaption>
</figure>

<div class="g-lia g-lia-diario" markdown="1">
**Lia's logbook**

- **Where we were:** the demonstration began with a "HIGH RISK" badge on the screen and ended with the trial extended until December. The app shows the day's list to whoever makes the visits and a minimal dashboard to Iara, who asked the vendor for a support-only proposal. To defend the trial, she promised the same list to two regional offices.
- **In dispute:** there is credit for part of what the three teams want. Who decides who goes without: whoever pays more, whoever spends less, or whoever has to redo the list when it rains?
- **Paths on the table:**
  - *Laila:* she pays for everything, and her schools come first. It solves the money today, but whoever has the bigger budget starts running the queue.
  - *Caio:* take the agents out of the loop. One script, once a day, at six. It costs almost nothing, but rain at seven only gets into tomorrow's list.
  - *Lia:* one folder, one key, and one limit for each team. Each one answers for what it spends; with equal limits, Elias's, which redoes the list every morning, stops first.
- **What the team did, for now:** the group chat's key was revoked. Each team got its own folder, key, and limit. The lists come out at six, by script, and Elias's runs once more when the bus service sends word. Laila paid her share, with no priority, and asked in writing who decides the order. Iara hasn't answered yet. Of the videos Bia wanted, ten were made, along with an audio version, to compare.
- **Balance of the round:** the folders, keys, and limits are ready, one of each per team. It cost 2 visits, the ones from the morning the list didn't come out.
</div>

<div class="g-box g-key g-concepts" markdown="1">

## What is worth keeping from this round?

- **Training and execution:** preparing a model and using it have different costs; calls continue consuming resources.
- **Task cost:** the total includes attempts, review, infrastructure, and work shifted to other people.
- **Loops between agents:** rules that are sensible one by one can become, together, a repetition nobody wrote. Testing one part doesn't show it.
- **Model choice:** I start with enough capability to discover what works, and compare alternatives once the task is proven. Smaller alone does not mean cheaper.
- **Folder, key, limit, and permission:** the folder organizes the work, the key says who spent, the limit says when to stop, and the permission delimits access.
- **Portability:** knowledge kept in files helps with changing tools; the move may still require adaptation and support.

What needs to remain good for a cost reduction to be worthwhile?

</div>

<div class="g-project" markdown="1">

## What about your project?

**This week's twist:** another team wants to use what you built, with a rule different from yours. The budget is the same.

Ask an agent for the simulation: how much a month costs with one team, with two, with five. The input numbers are yours: how many rows, how many times a day, who wakes whom. Where does the bill grow in a straight line, and where does it curve? Which number did you put in there without being able to prove it?

Now the budget isn't enough for everyone. Choose what stops first. Then find someone who would go without, explain the choice out loud, and write down what they answered.

Did the choice survive the conversation, or only the spreadsheet?

</div>

<details class="g-aula" markdown="1">
<summary>Take it to class</summary>

#### With AI (40 min): redo Tuesday night

Ask the agent for a simulation with three teams sharing a folder: each one redoes its list whenever the folder changes. Draw the chart of lists per hour. Then change three numbers: how many teams, how many lists per hour, how many rows in each. Find the *smallest* change in the rule that makes the night end, and the smallest one that splits the bill in a way you would defend.

#### Stop (10 min): which number didn't you accept at first?

Each person tells of a number the agent gave that seemed odd. What did you do to check it? If none seemed odd, what were you looking at?

#### Defend (30 min): who goes without?

Five chairs: Lia's team, Elias, Laila, the education department, and a family in the queue. There is credit for two thirds of what was requested, and each chair defends a split, out loud, without reading. **The twist:** the budget dropped by another third, and it's going to rain all week in Elias's schools. What changes in the calculation? What changes in the argument? Then each group defends the position it attacked.

For those taking calculus: after how many teams does one more cost more than it helps? What curve did you have to invent to answer?

#### Discussion questions

- No agent made a mistake, and nobody ordered that spending. Whose bill is it?
- Can whoever pays more go first? And should whoever costs more go to the end?
- Is an equal limit for everyone fair when one of the teams has to redo everything because it rained?
- Who should decide whether a data center can be built in a region with little water? What does that question have in common with Lia's queue?
- If each answer gets more efficient but total use grows faster, does consumption go down or up? (Look up the "Jevons paradox.")
- The per-prompt numbers come from the companies themselves. What would you like to see audited by someone on the outside, and who would pay for that audit?

</details>

<div class="g-fontes" markdown="1">

#### Notes

The values behind the orders of magnitude in the text: 0.24 Wh and 0.26 ml per median text prompt (Vahdat & Dean, 2025); 0.34 Wh per average query (Altman, 2025); about 3.4 million joules for five seconds of video, more than 700 times one image (O'Donnell & Crownhart, 2025); 415 TWh consumed by data centers in 2024, close to 1.5% of the world's electricity, with a projection of about 945 TWh in 2030 (International Energy Agency, 2025).

The vendor that introduced weekly limits is Anthropic (Zeff, 2025). The usage numbers in this chapter come from my own routine: in November 2026, the three subscriptions added up to about R$ 2,000 a month, with Brazil's monthly minimum wage at R$ 1,621. The account of testing switches across agents and comparing cloud environments, mobile versions, execution styles, and ecosystems refers to the author's use of Claude Code, Codex, and Gemini (Antigravity CLI) and the discussion around the post cited in the references.

#### References

- Altman, S. (2025). *The gentle singularity*. <https://blog.samaltman.com/the-gentle-singularity>
- International Energy Agency. (2025). *Energy and AI*. <https://www.iea.org/reports/energy-and-ai>
- Maranhão Filho, É. (2025, August 21). *Is fine-tuning still worth it?*. efrem.io. <https://efrem.io/blog/en/is-fine-tuning-still-worth-it/>
- Maranhão Filho, É. (2025, July 17). *Are we going back to the terminal?*. efrem.io. <https://efrem.io/blog/en/are-we-going-back-to-the-terminal/>
- Maranhão Filho, É. (2026, November 17). *Coding agents are becoming a commodity*. efrem.io. <https://efrem.io/blog/en/coding-agents-are-becoming-a-commodity/>
- O'Donnell, J., & Crownhart, C. (2025, May 20). We did the math on AI's energy footprint. Here's the story you haven't heard. *MIT Technology Review*. <https://www.technologyreview.com/2025/05/20/1116327/ai-energy-usage-climate-footprint-big-tech/>
- Vahdat, A., & Dean, J. (2025, August 21). *Measuring the environmental impact of AI inference*. Google Cloud Blog. <https://cloud.google.com/blog/products/infrastructure/measuring-the-environmental-impact-of-ai-inference>
- Zeff, M. (2025, July 28). Anthropic unveils new rate limits to curb Claude Code power users. *TechCrunch*. <https://techcrunch.com/2025/07/28/anthropic-unveils-new-rate-limits-to-curb-claude-code-power-users/>

</div>
