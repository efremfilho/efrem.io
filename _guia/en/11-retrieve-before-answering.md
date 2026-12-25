---
title: "Which of these rules applies now?"
subtitle: "Source lookup, retrieval, and authority."
description: "The model hasn't read your organization's documents. How do you get it to look at the right page at the right time — and say so when it didn't find it?"
lang: en
ref: retrieval
order: 11
part: 2
permalink: /ai/retrieve-before-answering/
interactive: "which excerpts would you bring?"
piece: "the ten most repeated questions, with the page that answers each one"
last_modified: 2026-12-25
---

<div class="g-lia" markdown="1">
**Lia's journey** · scene 11

Week eleven, classes are back. On Tuesday, a pair goes to Ian's home to find out what happened with Fridays. On Thursday, the other pair knocks on the same door, with the same questions. His grandmother answers: "don't you people talk to each other?"

Both were following "the protocol." One had the field form, in which the same pair stays with a family to the end. The other had the newest version, in which whoever is closest goes. The instruction page didn't say which one applied: that was one of the lines Lia cut in August to fit it on one sheet.

Caio asks the agent: "compare the two sets of guidance and show where they diverge, with the page." Three differences come back. Bia checks and finds a fourth, in a paper annex that was never digitized.

In the middle of this, the new list comes out. The five-absence rule, which used to find thirty-seven names, finds thirty-one. Caio sends the number to the group with an exclamation mark. "It's working!" Bia asks by which of the two protocols.

The search showed the fight. It didn't say who could end it: that's up to the department, and the answer only comes next week. Tomorrow, at eight, a school is expecting guidance. What do they tell it?
</div>

Two earlier chapters left a problem set up. [Chapter 5](/ai/inside-a-language-model/) showed that the model fills in with what is plausible when it doesn't have the fact. [Chapter 2](/ai/context/) showed why organizing documents matters even when they all fit in the window. That leaves the question: how do you hand over only the right piece, at the moment it's needed?

## Where does the model get what it knows?

From two places, and it's worth never confusing one with the other.

| | What was left from training | What's in the context window right now |
|---|---|---|
| **What it is** | Patterns from billions of texts | What you wrote, what you attached, or what the system found in a search |
| **How current it is** | Stopped on some date | As current as what you provide |
| **Your organization** | May include outdated public information; that does not mean it knows the current project | Can receive records selected for this task |
| **Can you check the source?** | The answer alone does not show which training material it came from | You can open the document and check whether it supports the claim |

Which of the two columns would you want answering a question about your school system's protocol?

## What if it could look things up before answering?

That's the idea that became known by the acronym RAG (*retrieval-augmented generation*), a name that comes from an [academic paper](https://arxiv.org/abs/2005.11401). Setting the name aside, it's four steps:

1. **Cut** the documents into excerpts.
2. **Represent** each excerpt as a vector — the *embedding* from [chapter 5](/ai/inside-a-language-model/) — so that excerpts on similar subjects end up close together.
3. **Search**, for each question, for the excerpts closest to it.
4. **Answer** with those excerpts inside the context window, asking the model to say which one each claim came from.

The model is still the same. What changes is that, before it completes the text, someone went to the bookshelf.

<div class="g-lia g-lia-missao" markdown="1">
**Provocation:** pick the question about the stipend. The answer isn't in the base. What would you rather the system do: risk a well-written answer, or admit it didn't find one? And how would you force it to?
</div>

<div data-widget="busca"></div>

The experiment retrieves by counting shared words. Retrieval can use words, learned relationships, or combinations; the [reference paper also compares retrieval methods](https://arxiv.org/html/2005.11401v4). The exercise exposes a decision: if a retrieved passage concerns the same subject but doesn't answer the question, should it count as evidence?

## Isn't this VLOOKUP by another name?

Almost. `VLOOKUP` also goes to the bookshelf before answering. The difference is what each one accepts as "found it":

| | Exact search, like `VLOOKUP` with `FALSE` | Search by meaning |
|---|---|---|
| **What it looks for** | The same value | Passages close to the question |
| **Where it works** | Code, date, school name | A question written the way people talk |
| **When there is no answer** | Returns `#N/A` | Returns the closest passage it has |

The last row matters most. `#N/A` is ugly and honest. Without a limit, search by meaning always brings something back, because some passage is always the closest, and the model may treat it as the answer. Whoever builds it has to write the missing `IF`: if nothing came close enough, or if two passages contradict each other, don't answer.

The two complete each other. To open the protocol by its number, exact search; to find the passage about "who goes back to the family's home," search by meaning. An agent can use both in the same request, as long as someone says when.

## Where does this break?

Instead of a list of flaws, here are questions to ask any system of this kind — including the one you're going to build:

- **Did the cut land in the wrong place?** A rule and its exception, in different excerpts, become two "truths."
- **Is there a table in the middle?** Retrieval by excerpts was designed for running text. A table with two header rows and merged cells reaches the model as a soup of numbers.
- **Does the question use the document's words?** The person asking says "disappeared from school"; the protocol says "irregular attendance."
- **Which version is in the base?** A revoked document, if it's in there, will be cited with the same confidence.
- **And when there is no answer?** Does the system know how to say "I couldn't find it"?
- **Who can see what?** If the base has restricted documents, the search has to respect the permissions of the person asking.

These questions mix technology and organization. Well-implemented retrieval can return a revoked rule; an updated collection can be searched poorly. Whoever maintains the documents and whoever builds retrieval need to work together.

## And when the answer isn't in any document?

Sometimes what's missing isn't a text, it's a piece of data or an action: how many absences a student has today, what a school's address is, opening a ticket. That's what **tools** are for: the model writes the request ("look up the attendance for code E-027"), the system actually runs it and sends the result back to the context window.

The logic is the same as with search — bringing into the context what the model doesn't have — with one important difference: a tool can *do* things. The questions about that are left for [chapter 15](/ai/agents-on-a-leash/).

## Does it work with my own bookshelf?

My first attempt to create a tutor for studying AI [didn't go so well](/blog/en/my-public-commitment-to-study-ai/). After experimenting, I went looking for open courses and materials organized by topic. The episode leaves a question: which sources would support what the tutor taught? Does assigning that role also settle the choice of material?

When I prepared a course for product people, I gathered the links to all my presentations and to the lists I maintain — some two hundred sources — into a notebook configured to answer from them and identify the file and passage used. It works better than I expected.

And it breaks exactly where this chapter says it breaks. Some sources were empty, because the page had changed. And when someone in the class asked about a subject that wasn't in the base, it answered anyway, citing an excerpt that had nothing to do with it.

## Did questions about sources begin with AI?

Before these assistants, I already assigned [work that had to be done with plagiarism](https://docs.google.com/document/d/1MFKLA7-5aMS9MI32p3sNLCqLCmIFeQ_NFAfvylH2nzY/edit?usp=sharing), inspired by uncreative writing. Students assembled a text from different sources, identified by colors. Next to each reference, they had to explain why they used it and why it was reliable. The exercise did not authorize hiding authorship: it made origins visible.

The question returns with the model's answer: what came from a source you can check? What was inferred? What remains unsupported? An explanation that hides those differences can sound much better than the work supporting it.

## Do I really need this?

Maybe not, and that's an honest question to ask before building anything. If the document is short and fits comfortably in the context window, paste the document. If the question is always the same, write the answer once. I like to say that [the basics come before these techniques](/blog/en/before-rag-and-mcp-learn-the-basics/): choosing the model, asking well, giving context. A lot of people build the bookshelf before knowing what question they want to answer.

## What questions help you choose a path?

1. **What is the source of truth?** A document, a spreadsheet, a person?
2. **Who keeps it up to date** — and how does the base find out when it changes?
3. **How will I know where each answer came from?**
4. **What does the system do when it doesn't find anything?**
5. **Who can't see what?**

If you can answer all five, the technical part is the smallest part. If you can't, no technique will fix it.

<figure class="g-peca">
<div class="g-peca-title">Drawing of the round <span>Two protocols at the same door</span></div>
<div class="gp-scroll"><table class="gp-t"><thead><tr><th></th><th>Field form</th><th>Newest version</th></tr></thead><tbody>
<tr><td class="gp-th">who goes back to the family</td><td>the same pair, to the end</td><td>whoever is closest</td></tr>
<tr><td class="gp-th">when to go back</td><td>within 7 days</td><td>within 15 days</td></tr>
<tr><td class="gp-th">where to record it</td><td>on paper, then in the spreadsheet</td><td>in the spreadsheet only</td></tr>
<tr class="new"><td class="gp-th">paper annex</td><td>required</td><td>not mentioned <em>(found by Bia)</em></td></tr>
</tbody></table></div>
<div class="gp-cols">
<div class="gp-box"><span class="gp-k">Tuesday, Ian's home</span><p>pair 1, with the form</p></div>
<div class="gp-box bad"><span class="gp-k">Thursday, same home</span><p>pair 2, with the new version</p><p class="gp-hand">"don't you people talk to each other?"</p></div>
</div>
<figcaption>Neither pair got the protocol in its hands wrong. The line that said which one applied had been cut in August.</figcaption>
</figure>

<div class="g-lia g-lia-diario" markdown="1">
**Lia's logbook**

- **Where we were:** during the recess, the team put the absence limit in a single place, and the message to schools started explaining the rule. Any pair can decide three of the exceptions, and the rest went into a rota. The demonstration is a week away.
- **In dispute:** does finding the document settle the question, or only show that there are two versions? Who has the authority to say which one applies?
- **Paths on the table:**
  - *Caio:* put every version into the search, each one labeled. It shows the divergences, but an answer can still mix two rules.
  - *Bia:* the field form applies until the department decides. Nobody stops, but it may prolong outdated guidance.
  - *Lia:* where there's a conflict, the search doesn't answer and says to ask Iara. It doesn't fake authority, but it leaves schools waiting.
- **What the team did, for now:** a search that shows document, version, and page, with the stop Lia proposed. The deleted line went back onto the instruction page. The eight o'clock school waited two days. Someone from the pair called Ian's grandmother and apologized. The drop from thirty-seven to thirty-one went into the repository as good news, with no explanation.
- **Balance of the round:** the protocol search is ready, with page and version. It cost 3 visits: the repeated one and two that waited for an answer.
</div>

<div class="g-box g-key g-concepts" markdown="1">

## What is worth keeping from this round?

- **Retrieval:** finding relevant material before generating an answer; the model need not have learned that document during training.
- **Distinct stages:** the source can be wrong, retrieval can miss the passage, and generation can distort it.
- **Citation:** offers a route to checking. The conclusion still needs support from the passage.

If an answer cites a real document and is still wrong, where would you look for the problem?

</div>

<div class="g-project" markdown="1">

## What about your project?

**This week's twist:** two good sources say different things, and somebody expects your answer tomorrow at eight.

Choose a question that keeps coming back in the project. Gather the materials that should answer it and ask for the answer with the passages used. Open the passages. Do they support the conclusion?

If two sources disagree, find out who has the authority to break the tie. While that person doesn't reply, write what you say at eight: what can already be done, what can't, and when you'll come back with the answer.

</div>

<details class="g-aula" markdown="1">
<summary>Take it to class</summary>

#### Warm-up (15 min): the human library

A four- or five-page set of regulations, cut into paragraphs, one per person. One pair asks questions out loud. Anyone who thinks their paragraph answers raises a hand; the class picks two at most; a third person answers using only what was read.

#### With AI (40 min): ten questions, three with no answer

With the agent, build a search over two or three public documents about the project's problem that answers with the passage and the page. Write ten questions: four with an answer, three on which the documents disagree, and three that none of them answers. Run it and fill in the table: got it right, got it wrong, should have stayed quiet. Change one thing only and run it again.

#### Stop (10 min): was the wrong one better written?

On which of the ten did you almost accept the wrong answer? Who opened the page cited, and who only saw that a page was cited?

#### Defend (25 min): the eight o'clock desk

Someone arrives with a question that falls exactly where the documents disagree. Two minutes to answer, no screen, and "it depends" is not enough. **The twist:** whoever breaks the tie only replies next week, and the same person comes back to the desk. What changed in the answer?

To close, open the guess from chapter 2. Was the line you cut missed?

#### Discussion questions

- On which library question did too many people raise their hands? What does that say about how the text was cut?
- In your organization, which document does everyone cite while nobody knows which version is in force?
- Who should be able to ask, but shouldn't be able to read everything?
- After the recess, the rule that used to find thirty-seven names started finding thirty-one. Write four explanations. Which one did the team celebrate?

</details>

<div class="g-fontes" markdown="1">

#### Notes

The source-based writing exercise was assigned by the author in 2014, inspired by Goldsmith (2011). The original document describes color identification, multiple sources, and discussion of reliability.

#### References

- Goldsmith, K. (2011). *Uncreative writing: Managing language in the digital age*. Columbia University Press.
- Lewis, P., Perez, E., Piktus, A., Petroni, F., et al. (2020). *Retrieval-augmented generation for knowledge-intensive NLP tasks*. arXiv. <https://doi.org/10.48550/arXiv.2005.11401>
- Maranhão Filho, É. (2014). *Trabalhos com plágio* [Assignment instructions, in Portuguese]. <https://docs.google.com/document/d/1MFKLA7-5aMS9MI32p3sNLCqLCmIFeQ_NFAfvylH2nzY/edit?usp=sharing>
- Maranhão Filho, É. (2025, June 30). *Before RAG and MCP, learn the basics*. efrem.io. <https://efrem.io/blog/en/before-rag-and-mcp-learn-the-basics/>
- Maranhão Filho, É. (2025, September 24). *My public commitment to study AI by the end of the year*. efrem.io. <https://efrem.io/blog/en/my-public-commitment-to-study-ai/>

</div>
