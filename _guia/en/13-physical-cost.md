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
piece: "folders, keys, and accounts separated by project"
redirect_from:
  - /ai/how-i-organize/
last_modified: 2026-12-25
---

<div class="g-lia" markdown="1">
**Lia's journey** · scene 13

August. With the app out in the field, the requests change size. Bia wants a video for each of the six hundred families that have ever received a letter from the school: "they don't read what we send." Caio asks the agent for an estimate. Made with the model the team uses for everything, the batch costs as much as forty visits. Bia crosses it out herself: "almost two weeks on the street."

Two neighboring regional offices ask for the same list. Lia puts everything in one folder, "we'll sort it out later," and the access key to the service ends up in the group chat, for everyone to use.

On the 19th, the month's credits run out. Caio asks who spent them. Nobody knows: there are three teams and one key. He opens the log and finds his own name in the middle. For three weeks, he had used the most capable model to change the format of dates.

The video that never got made, the big model on the small task, the key that belonged to everyone: which of those costs did the budget show?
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
**Provocation:** use the calculator to compare six hundred videos with six hundred text messages. Then answer: what does the family need to receive — and what is the smallest resource that delivers it?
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

The third question hides a loop. `=AI("write this date as month/day/year",B2)` looks like any other formula. Drag it down to row six hundred, and that's six hundred calls to a model. `=TEXT(B2,"mm/dd/yyyy")` does the same thing without calling anyone. It was a swap like this that had Caio spending credits for three weeks without noticing: each call is cheap, and what weighs is the repetition.

Before putting a model inside a repetition, it's worth doing the math with three numbers: how many rows, how many times a month, how much one costs. Often the way out is to take the AI out of the loop. It writes the formula once, and the spreadsheet does the repeating.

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
<div class="g-peca-title">Drawing of the round <span>August's bill, in visits</span></div>
<div class="gp-bars">
<div class="gp-bar"><span>video for 600 families (never made)</span><b><i class="bad" style="width:100.0%"></i></b><em>40</em></div>
<div class="gp-bar"><span>most capable model changing dates, 3 weeks</span><b><i class="warn" style="width:15.0%"></i></b><em>6</em></div>
<div class="gp-bar"><span>video and audio for 10 families</span><b><i class="ok" style="width:2.5%"></i></b><em>1</em></div>
<div class="gp-bar"><span>the same date change, with a script</span><b><i class="ok" style="width:0.0%"></i></b><em>0</em></div>
<div class="gp-bar"><span>who spent the rest? three teams, one key</span><b><i class="q"></i></b><em>?</em></div>
</div>
<figcaption>Figures invented for the story. The bar that worries the budget is the first; the one nobody can explain is the last.</figcaption>
</figure>

<div class="g-lia g-lia-diario" markdown="1">
**Lia's logbook**

- **Where we were:** the demonstration began with a "HIGH RISK" badge on the screen and ended with the trial extended until December. The app shows the day's list to whoever makes the visits and a minimal dashboard to Iara, who asked the vendor for a support-only proposal.
- **In dispute:** the cost shows up in the credits, in the work of checking, in time on the street, and in physical consumption. Who can see the whole bill?
- **Paths on the table:**
  - *Caio:* the capable model only for what's still uncertain; for what's proven, a script or a smaller model. It cuts spending, but someone has to test before switching.
  - *Bia:* video for ten families before giving up on the format. It may prove her right, but eats into what's left.
  - *Lia:* freeze the regional offices' request until folders, keys, and accounts are separated. It clears up the confusion, but keeps the people who asked for help waiting.
- **What the team did, for now:** a bit of each. The shared key was revoked, each project got its own folder and account, and the date change became a script. Ten families received video and audio, to compare. The regional offices got a demonstration, with no promised date.
- **Balance of the round:** folders and accounts separated by project are ready. It cost 2 visits.
</div>

<div class="g-box g-key g-concepts" markdown="1">

## What is worth keeping from this round?

- **Training and execution:** preparing a model and using it have different costs; calls continue consuming resources.
- **Task cost:** the total includes attempts, review, infrastructure, and work shifted to other people.
- **Model choice:** I start with enough capability to discover what works, and compare alternatives once the task is proven. Smaller alone does not mean cheaper.
- **Folder, key, and permission:** the folder organizes the work, the key says who spent, and the permission delimits access.
- **Portability:** knowledge kept in files helps with changing tools; the move may still require adaptation and support.

What needs to remain good for a cost reduction to be worthwhile?

</div>

<div class="g-project" markdown="1">

## What about your project?

Take a task that already worked and compare another way to do it: another model, an existing routine, or a manual step. Include attempts and review time. Does what looks cheap in one run remain so when you actually use it? What deserves another attempt, and what can remain stable for now?

Then imagine resuming the project in another tool, or with another person. What would need to come along: files, decisions, access, knowledge nobody wrote down?

</div>

<details class="g-aula" markdown="1">
<summary>Take it to class</summary>

#### Activity 1 (20 min) — the class's bill

Using the calculator in this chapter, each person estimates their own daily use. Add up the class, then multiply by the number of students at your institution. Then look up: where does your city's power come from? Is there a data center announced or under construction in your state? Who is going to supply the water?

#### Activity 2 (20 min) — the map of your life

On paper, each person draws their ideal folder tree: what are your areas of work? Which projects exist in each one? For each project: who else needs access? Is there sensitive data? Then compare it with how each person's files are actually organized.

#### Discussion questions

- The per-prompt numbers come from the companies themselves. What would you like to see audited by someone on the outside?
- If each answer gets more efficient but total use grows faster, does consumption go down or up? (Look up the "Jevons paradox.")
- Who should decide whether a data center can be built in a region with little water?
- If an agent opened your "Documents" folder today, what would it understand? What shouldn't it see?
- Does your organization pay for AI for its employees? If not, what are people using — and with what data?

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
