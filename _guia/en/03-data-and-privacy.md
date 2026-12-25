---
title: "Were we allowed to send that data?"
subtitle: "Privacy, purpose, and access."
description: "The difference between public data, personal data, and sensitive data, and the habit of cropping, blurring, and minimizing before you hit send."
lang: en
ref: data-privacy
order: 3
part: 1
permalink: /ai/data-and-privacy/
interactive: "what to blur in the photo + checklist"
piece: "working spreadsheet with codes, and a fictional copy for testing"
last_modified: 2026-12-25
---

<div class="g-lia" markdown="1">
**Lia's journey** · scene 3

Thursday, eleven at night. Caio writes in the group chat: "I dropped the spreadsheet into a free assistant and it cleaned everything up in two minutes." Lia opens the file. Thirty-seven rows: name, date of birth, address, the mother's phone number, whether the family receives benefits, reason for the absence. On row 12 someone had noted "pregnancy." She reads it three times. That data wasn't Caio's, and it wasn't hers. It belonged to teenagers, and to families who never knew they were in a spreadsheet.

Lia calls Iara at eleven thirty. Iara doesn't scold her; she gives her a phone number. The person who answers, at seven in the morning, is Aída, from the department's technology team. Aída has two questions: who authorized it, and at what time did you find out.

"Why the time?"

"Because that's when the clock starts." It's [three business days](https://www.normasbrasil.com.br/norma/resolucao-15-2024_458235.html). Thursday night, Friday, Monday: it runs out on Tuesday.

Caio suggests deleting the account and telling the families only if some problem comes up. Bia thinks about the doors she'll be knocking on come Monday. What do you say to a mother who opened her door in good faith?
</div>

If the answer depends on what I bring to the window, the next question is obvious and almost never asked: **whose data?** This chapter is about the line worth drawing before uploading anything to any tool.

I'm not a lawyer. Here I want to help identify the questions a project needs to take to the people responsible, without turning a rule of thumb into legal advice.

## Does all data deserve the same care?

**Public information** is whatever is openly available: census statistics, open-access scientific papers, software documentation. Watch out for the trap: *being accessible doesn't make it fair game*. Public data is still subject to copyright, terms of use, and ethical limits on collection.

**Personal data** is any information that identifies or can identify a person: name, CPF (the Brazilian taxpayer ID), phone number, email, address, license plate, location.

**Sensitive personal data** is the category that Brazil's data protection law ([LGPD](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm)) protects most strongly, because a leak can lead to discrimination: racial or ethnic origin, religious belief, political opinion, union membership, health data, sex life, genetic data, and **biometric** data.

| Type of data | Examples | What can happen if it's used without permission |
|---|---|---|
| Face and biometrics | Photos, fingerprint, iris, voice | Surveillance, tracking, misidentification, deepfakes |
| Health | Diagnoses, test results, prescriptions | Discrimination in employment and insurance, exposure |
| Address and location | Street and house number, GPS history | Physical risk, stalking, harassment |
| License plate | Traffic camera image | Mapping of routines and movements |
| Financial | Card, bank statement, credit score, income tax return | Fraud, scams, predatory lending |
| Name, signature, documents | ID card, CPF, signature | Forgery, accounts opened in your name, identity theft |
| Contact details | Phone, email, IP address | Spam, targeted *phishing*, harassment |

Collecting and using personal data requires an applicable legal basis. **Consent is one possibility, without automatic priority over the others**, as [ANPD explains](https://www.gov.br/anpd/pt-br/canais_atendimento/cidadao-titular-de-dados/denuncia-peticao-de-titular-referente-lgpd). Other grounds include legal obligations, contract performance, and public policies, with their own requirements; sensitive data has specific rules. The [official list](https://www.gov.br/anpd/pt-br/acesso-a-informacao/perguntas-frequentes) helps start that conversation. "The person allowed it" doesn't end the need to consider purpose, necessity, and protection.

<div class="g-lia g-lia-missao" markdown="1">
**Provocation:** in the scene below, find everything that would identify someone. Then go back to Caio's spreadsheet: what in it is needed to schedule a visit, and what is only there because it always has been?
</div>

<div data-widget="privacidade"></div>

## What happens to a model trained on badly collected data?

A photo album app used its own users' images to train facial recognition without making that clear. The country's consumer protection authority [reached a settlement](https://www.ftc.gov/news-events/news/press-releases/2021/01/california-company-settles-ftc-allegations-it-deceived-consumers-about-use-facial-recognition-photo) that forced the company to delete not only the improperly collected photos but also **the models and algorithms trained on them**.

That second part is the one that matters. Badly collected data contaminates everything built on top of it. There's no such thing as "I already trained it, too late now."

## What should you do before you hit send?

Three actions reduce everyday exposure:

- **Crop**: frame only what matters. The background of a photo usually holds more personal data than the main subject.
- **Blur**: faces, license plates, house numbers, documents. Irreversibly — a semi-transparent bar doesn't count.
- **Minimize**: if the task doesn't need the field, the field doesn't go. To ask for help with a customer spreadsheet, replace names with "Customer 1, Customer 2" and send five rows, not five thousand.

Replacing a name with a code doesn't necessarily erase identity: the school, shift, and account may reveal who the person is. And data being "mine" doesn't authorize every use if it also concerns other people.

Builders can add **filters** before the model, for example to block patterns resembling identity numbers or access keys. A rule in code lets you test and repeat that check. It may still miss a format nobody anticipated; it doesn't replace deciding which data should enter.

<div data-widget="checklist" data-key="privacidade" data-title="Privacy checklist" markdown="1">

#### When I build (collect data, train, set up an agent)

- [ ] The purpose and applicable legal basis were defined with whoever is responsible for the processing
- [ ] I cropped the images to remove what doesn't matter from the background
- [ ] I irreversibly blurred faces, license plates, addresses, and documents
- [ ] I dropped every personal field that isn't essential to the goal
- [ ] I know where this data is stored and who has access

#### When I use (any AI tool)

- [ ] I read what the privacy policy says about how my conversations are used
- [ ] I turned off the use of my data for training, when the tool allows it
- [ ] I removed names, CPF numbers, addresses, and health data before pasting the text
- [ ] I checked whether this tool and this use are permitted for the data
- [ ] When in doubt, I used a made-up example in place of the real data

</div>

<div class="g-box g-mine" markdown="1">
**How I do it:** the memory of the assistant I use stays off. One day I ran the test of asking "what do you know about me?" It's a little scary. I turned it off. And to test an idea, fictional data in the same format as the real thing works almost every time: it takes thirty seconds to ask the AI to generate it.
</div>

## Is the math done here or somewhere else?

The spreadsheet hides an important difference. `=SUM(C2:C38)` does the math right there. A formula that translates a text, fetches an exchange rate, or calls a model sends the contents of the cell to another computer, waits, and brings back the answer. That request from one system to another goes through an **API**. On the screen, the two look the same.

So the useful question, before using AI in a spreadsheet, is *which columns are leaving here?* Four were enough to schedule a visit. Nine went out. The fix is to split the table in two:

<figure class="g-sheet">
<div class="g-sheet-pair">
<div><p class="g-sheet-t">Stays with the team</p><div class="g-sheet-scroll"><table><thead><tr><th></th><th>A</th><th>B</th><th>C</th><th>D</th></tr></thead><tbody>
<tr class="h"><th>1</th><td>Code</td><td>Shift</td><td>Absences in a row</td><td>Next contact</td></tr>
<tr class="hit"><th>2</th><td>E-014</td><td>day</td><td>6</td><td>visit, Tuesday</td></tr>
<tr><th>3</th><td>E-027</td><td>evening</td><td>8</td><td>call, Tuesday</td></tr>
</tbody></table></div></div>
<div><p class="g-sheet-t">Stays with the school</p><div class="g-sheet-scroll"><table><thead><tr><th></th><th>A</th><th>B</th><th>C</th></tr></thead><tbody>
<tr class="h"><th>1</th><td>Code</td><td>Name</td><td>Address</td></tr>
<tr class="hit"><th>2</th><td>E-014</td><td>▒▒▒▒▒▒</td><td>▒▒▒▒▒▒▒▒</td></tr>
<tr><th>3</th><td>E-027</td><td>▒▒▒▒▒▒</td><td>▒▒▒▒▒▒▒▒</td></tr>
</tbody></table></div></div>
</div>
<figcaption>The code is the only thing the two have in common. Someone who has only the first table knows when to go, and doesn't know who it is.</figcaption>
</figure>

When it's time to go out, the school looks up the code in its own table and gives the address. In a spreadsheet, that's what `VLOOKUP` does: it looks for a value in a table and brings back what sits next to it. It returns in [chapter 7](/ai/computational-thinking/).

In software engineering, this is called **information hiding**: each part knows only what it needs to do its own work and asks for the rest through an agreed entry point. The caution from earlier still holds. As long as someone can undo the swap, the code still points to a person, and the [LGPD](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm), Brazil's data protection law, even has a name for it: pseudonymization.

## What if the data is already out?

The three moves are for before. Lia found out afterward, at eleven at night, and one of Aída's two questions was what time. In Brazil, the ANPD, the authority that oversees the LGPD, the national data protection law, gives an organization [three business days](https://www.normasbrasil.com.br/norma/resolucao-15-2024_458235.html) to report the incident, both to the authority and to the people affected, when it may bring relevant risk or harm. The count starts when the organization learns that the case involved personal data.

(The warning at the beginning counts double here. The story is a teaching example and this isn't my field: whoever handles data protection and the legal department in your organization are the ones to say whether a case qualifies, and what to report.)

The product question comes before the incident: if it happens tonight, does the team know who to call?

<figure class="g-peca">
<div class="g-peca-title">Drawing of the round <span>One night, one deadline, and five fewer columns</span></div>
<ol class="gp-line">
<li class="hot"><strong>Thursday, 11 p.m.</strong> Caio posts in the group. The team finds out, and the clock starts.</li>
<li><strong>Thursday, 11:30 p.m.</strong> Lia calls Iara.</li>
<li><strong>Friday, 7 a.m.</strong> Aída asks who authorized it and at what time they found out.</li>
<li class="hot"><strong>Tuesday</strong> The three-business-day deadline to notify runs out.</li>
</ol>
<div class="gp-cols">
<div class="gp-box bad"><span class="gp-k">Before: 9 columns</span><p class="gp-chips"><span class="bad">name</span> <span class="bad">date of birth</span> <span class="bad">address</span> <span class="bad">mother's phone</span> <span class="bad">benefits</span> <span class="bad">reason for absence</span> <span class="">shift</span> <span class="">absences in a row</span> <span class="">next contact</span></p></div>
<div class="gp-box ok"><span class="gp-k">After: 4 columns</span><p class="gp-chips"><span class="ok">code</span> <span class="">shift</span> <span class="">absences in a row</span> <span class="">next contact</span></p></div>
</div>
<figcaption>In red, what nobody needed in order to schedule a visit. The address stays with the school; the pair asks for it before heading out.</figcaption>
</figure>

<div class="g-lia g-lia-diario" markdown="1">
**Lia's logbook**

- **Where we were:** the three agents began receiving the same instruction page, with rule #1: nobody is "at risk." The short version went into use without the origin of the rules, which Bia wanted to keep.
- **In dispute:** who authorized each column of that spreadsheet? If a mother asked to see what's held about her child, could anyone show it and explain it? Is there any taking back what has already gone out?
- **Paths on the table:**
  - *Aída:* notify the authority and the families, and stop everything until the inquiry closes. It protects those who were exposed, but the week stops, and some doors may never open again.
  - *Caio:* delete whatever can be deleted and carry on with fictional data only. Building can continue, but the families are left in the dark.
  - *Lia:* tell the families and carry on with a smaller spreadsheet, with codes in place of names. The visits go on, but none of it undoes Thursday's upload.
- **What the team did, for now:** it told the thirty-seven families, one by one, and Aída handled the notice to the authority. The free assistant was dropped. The spreadsheet went from nine columns to four; the old sheet, with names, went into the shredder. Caio made a copy with fictional data to build with, and from then on was the one who most often asked "are we allowed to do this?"
- **Balance of the round:** a four-column spreadsheet is ready, with nobody's name in it. It cost 6 visits, swapped for phone calls to explain what had happened.
</div>

<div class="g-box g-key g-concepts" markdown="1">

## What is worth keeping from this round?

- **Purpose and legal basis:** being able to access data does not justify every use. Consent is one possible legal basis.
- **Identification:** removing a name can leave other clues pointing to the person.
- **Minimization and access:** asking what data is necessary and who needs to see it changes the solution's design.

If you replace names with codes, what still needs investigating before treating that material as anonymous?

</div>

<div class="g-project" markdown="1">

## What about your project?

**This week's twist:** someone who appears in your data asks to see everything you keep about them. And wants to know why.

Follow one piece of data through the project: where it comes from, where it passes, who can see it, where it is stored. Then write the answer, in half a page, without a single technical term. At which column did the explanation get difficult?

Redo the same task without that column, or with a made-up example. What really stopped working, and what did you only think you needed?

</div>

<details class="g-aula" markdown="1">
<summary>Take it to class</summary>

#### With AI (35 min): with no name, can you still tell who it is?

Ask the agent for a *made-up* dataset with three hundred people and no names: school, shift, neighborhood, date of birth, absences. Give another group three facts about one of them, the kind a neighbor would know. How many rows are left? Then find out which combination of columns leaves the most people alone in the spreadsheet, and change the dataset until nobody is alone. Does the original task still work?

#### Stop (10 min): useful to whom?

Which column did you keep because the agent said it was useful? Did anyone ask useful for what? And, along the way, did anyone think of pasting real data?

#### Defend (25 min): the phone call

Four chairs: whoever pasted the spreadsheet into the assistant, the mother who gets the call, the technology department, and whoever coordinates the partnership. The call happens out loud, and the rest of the class only listens. **The twist:** in the middle of the conversation, the mother asks "and who else saw it?", and nobody knows. Do it again with the case of one group's project. What was said in the second call that was missing in the first?

#### Discussion questions

- A social network profile photo is public. Does that authorize using it to train facial recognition?
- Why did the authority order the models deleted, and not just the photos?
- Choose a photo you took in the street. How much data about *other people* is in it?
- Lia's team stopped storing names. Who does that protect, and who now has more work?

</details>

<div class="g-fontes" markdown="1">

#### Notes

The app mentioned is Ever; the authority is the U.S. Federal Trade Commission. ANPD clarifies that consent has no priority over other legal grounds. The applicable basis depends on the purpose and conditions of processing; sensitive data has specific grounds.

The three-business-day deadline is in articles 6 (notifying ANPD) and 9 (notifying the people affected) of Resolution CD/ANPD No. 15 (2024), counted from the moment the controller learns that the incident affected personal data. Notification is mandatory when the incident may cause relevant risk or harm. The text was read in the copy on the Normas Brasil website. Lia's scene is invented and does not replace legal advice: law is not the author's field.

Pseudonymization is defined in article 13, paragraph 4, of the LGPD, for public health studies: the data can no longer be associated with a person, except by using additional information kept separately, in a controlled and secure environment. Under article 12, only anonymized data falls outside the law, and only if the process cannot be reversed with reasonable efforts.

#### References

- Agência Nacional de Proteção de Dados. (2026). *Perguntas frequentes* [Frequently asked questions], sections 2.5–2.6. <https://www.gov.br/anpd/pt-br/acesso-a-informacao/perguntas-frequentes>
- Agência Nacional de Proteção de Dados. (n.d.). *Denúncia / Petição de Titular referente à LGPD* [Complaints and data subject petitions under the LGPD]. <https://www.gov.br/anpd/pt-br/canais_atendimento/cidadao-titular-de-dados/denuncia-peticao-de-titular-referente-lgpd>
- Autoridade Nacional de Proteção de Dados. (2024). *Resolução CD/ANPD nº 15, de 24 de abril de 2024* [Security incident communication regulation]. <https://www.normasbrasil.com.br/norma/resolucao-15-2024_458235.html>
- Brazil. (2018). *Lei nº 13.709, de 14 de agosto de 2018: Lei Geral de Proteção de Dados Pessoais (LGPD)* [General Data Protection Law]. <https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm>
- Federal Trade Commission. (2021a, January). *California company settles FTC allegations it deceived consumers about use of facial recognition in photo storage app*. <https://www.ftc.gov/news-events/news/press-releases/2021/01/california-company-settles-ftc-allegations-it-deceived-consumers-about-use-facial-recognition-photo>
- Federal Trade Commission. (2021b, May). *FTC finalizes settlement with photo app developer related to misuse of facial recognition technology*. <https://www.ftc.gov/news-events/news/press-releases/2021/05/ftc-finalizes-settlement-photo-app-developer-related-misuse-facial-recognition-technology>

</div>
