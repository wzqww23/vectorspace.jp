# AI agents don't know how to wait

*Everyone who works in an office knows when to chase a reply and when to let it go. Today's AI agents don't, in research or in products. We found out what they are missing by writing down what a wait is.*

My company sells to governments in Japan and is run largely by AI agents. A handful of us decide what the agents can't, and the agents read and write most of the mail. In the same few weeks, two of our contracts were each waiting on a company that had gone quiet, and the two silences meant opposite things.

On the first, we could not deliver without the other company's answer, and there was no one else to ask. That silence was a risk to the contract, and the right thing was to keep chasing and tell the client.

On the second, we had asked several suppliers for quotes, and some never answered. That was fine. A supplier asked for a quote owes us nothing, another one quoted, and we ordered from it. That silence was a polite no, and the right thing was to let it go.

A person handles both without thinking. An AI agent today treats them the same way: after a few days without an answer, it drafts a polite reminder and leaves it for a person to send. When ours did that, the reviewers who approve every outgoing email deleted most of the drafts unsent, because they knew which silences mattered and the agent didn't. The agent could read a reply perfectly well. What it lacked was a sense of what each silence means, and that comes from knowing what a wait is, which nobody, including us, had written down.

![Two identical mailboxes stand empty, each with the same reminder note. Below ground, one post holds a contract hanging by a single thread over a hollow; the other spreads roots to several suppliers, one of which has sent a quote.](01-two-silences.svg)

## A machine nobody drew

Following up looked like the one job an AI couldn't get wrong. You send an email, and if nothing comes back in a few days, you send a polite reminder. Email software has done it for years; since 2018 Gmail has prompted its users with "Sent 5 days ago. Follow up?". Deciding whether a reply answers a question is reading, and reading is what language models do best. So I had a small feature built. When we asked someone for something by email, it remembered the ask, checked each morning whether the answer had come and, after three working days of silence, drafted a reminder for a person to approve.

Then it grew, the way useful software grows in a company where agents write most of the code. Each time a new kind of wait turned up, a coding agent extended the feature to cover it. Documents owed by clients came in, then expected phone calls, parcels in the post and certificates from government portals. Every step was small and sensible, so nobody designed the whole, and over a few weeks the company's many separate ways of waiting were gathered into one machine that nobody had drawn.

![A small kitchen timer with an envelope clipped to it sits at the centre of a contraption: a document tray, a telephone, a parcel chute and a browser window onto a government portal are bolted on around it with pipes and brackets. Beside it, the sheet on a drawing easel is blank.](02-the-machine-nobody-drew.svg)

And waits pile up. Each one was valid when it was opened, but answers take days or weeks and some never come, so they close far more slowly than they open. At any moment a busy contract had dozens open, and one had more than forty. A tool that waits by checking has to look at every open wait again and again, every morning and again whenever anything happens on the contract, because any new email or phone call might be the answer. On that contract, a single phone call sent every one of its open waits back to be checked. The work grows with the number of waits held open and with how long they stay open, not with the number of answers, and in a real company both are large. A single question waited on for a few minutes costs almost nothing to check. Hundreds of them held open for weeks, each checked against everything that happens, is a different thing.

![A tap pours a wide stream of sheets into a clawfoot bathtub already heaped with open waits, while its drain lets out only a single sheet. A telephone rings beside the tub, and a line runs from it through every sheet in the pile.](03-waits-pile-up.svg)

By late November the follow-up checks were the busiest work in the company, more than half of all the agent runs on our contracts, and when I looked at what they were doing, I couldn't find a business reason for most of it. The agents had not been careless. Every change they made was sound engineering.

The trouble was who was deciding. The rules of waiting had been written into code a piece at a time: how long to wait, when to remind, what counted as an answer and what a follow-up was allowed to change. Each rule made sense to the agent that wrote it, as a way to keep the software consistent and safe, but most had never been decided by anyone who ran the business. When the agent running a contract concluded that a reply called for updating a record, the follow-up's rules refused, because they had been written for a narrower job. The code was right by its own logic and wrong for the business. That evening I understood what had happened.

**Code logic had come to override business logic.**

I think this will be one of the common problems of companies where agents write the software. When people write code, engineering is slow and expensive, so it stays close to what the business asked for. When agents write it, engineering is cheap and tireless, and it keeps going. Every gap gets a rule and every failure gets a guard, and the software grows a logic of its own, coherent and well tested, that starts making decisions that belong to the business. A company like ours runs on two kinds of logic, the business's and the code's, and the first has to stay in charge of the second.

![A thick, neatly tabbed ring binder of code rules lies on top of a single rust-coloured page of business decisions, pinning it to a desk, while a small figure pulls at the corner that sticks out.](04-code-logic-over-business-logic.svg)

So I decided not to fix it. Any fix inside the machine would have added more of the code's logic, when the problem was that it had too much. We removed the whole mechanism that evening and kept the hundreds of real waits it had collected. Those records turned out to be worth more than the code. Each was a real ask from a real contract, with how it ended, whether answered, partly answered, refused, overtaken or never answered at all. Reading them, I could see that what the company waits for, what each silence means and where the answer will arrive are business decisions. They belong to the company, written where the business can read and change them, and software should carry them out. The machine had it the wrong way round, and the way to put it right was to say first what a wait is.

## What a wait is

I started from something simple. A wait is something the company is owed and does not control. Something we did opens it, usually a message asking for an answer, a document or a quote, and from then on someone outside our own work has to act. That sounds like an email thread waiting for a reply, which is how every follow-up tool treats it, but the real waits kept refusing to fit that shape.

They refused first on where the answer came from. About one in five of the questions we asked by email never got an answer by email. Before one bid we emailed a ward office a question about its tender. It never wrote back. The answer appeared on its public notice page instead, where anyone could read it and no tool watching our inbox would ever see it. On another bid we were waiting for a regional bureau to send us papers when it phoned to say we had won, and the wait ended without a word in the thread. A tool watching the thread was often watching the wrong place.

![A person bends over a row of envelopes with a magnifying glass, watching the email thread. Behind their back the answer arrives elsewhere: as a notice pinned on a public board, and as a ringing phone.](05-not-a-thread.svg)

They refused next on what counts as an answer. A client who sends three of the five documents we asked for has not answered. The wait narrows to the two still missing, and "we will look into it", one of the commonest replies in business, closes nothing at all. A wait is owed item by item, and only reading the reply against the ask tells you how much is left.

Time was less simple than it looked, too. The date the other side promised, the date we need the answer and our own deadline are three different dates, easily confused, and a reminder sent before the promised one only annoys people. Even arrival turned out to be two events. When we removed the feature, many open waits already had their answer sitting in the case, waiting for someone to look. An answer that has arrived is not yet an answer the company has noticed. And the obligation runs both ways, since other people's questions open waits on us, which our own replies should close.

All of this the machine could have been taught. What it could not have been taught from the thread, because it isn't in the thread, is what silence means. Our two silent companies needed opposite rules. Where nobody owed us anything and we had other options, silence was a polite no and the right move was to let go. Where the contract depended on the answer and there was no other route, the right move was to chase in writing, set a date and tell the client. Most waits sit somewhere between. For hiring we wrote our rule down, one follow-up after five working days of silence and then close the application, and an application under review at a public body needs no chasing at all, because it moves at its own pace.

The reviewers who deleted the reminders were applying rules like these in their heads. The feature gave every wait the same rule, three working days and a reminder, and so do today's AI tools. The right rule depends on who owes us, what depends on the answer and what else we could do. Those are facts about the business, known when the ask is made and not recoverable from the silence afterwards.

So this is what I now mean by a wait.

**A wait is an obligation the company holds open, and what its silence will mean has to be decided when the wait opens, not when the silence comes.**

![Four envelopes leave an out-tray along dotted paths, each with a luggage tag tied on that names its rule: let go, chase once, keep chasing and tell the client, wait without chasing. The paths thin out into an empty stretch that ends at a calendar page with its date crossed off.](06-decided-when-it-opens.svg)

## What today's AI is learning to wait for

Researchers know that waiting is a problem for agents. What they study is the engineering of it.

Microsoft Research's work shows this most clearly. In October 2025 its researchers described almost our example, an agent asked to watch a mailbox for a colleague's reply, which "fails because it doesn't know when to check." The question they asked was an engineering one, when to check, and their answer was to re-run the agent at intervals until the reply comes, roughly the design we had just taken out. Their follow-up benchmark, SentinelBench, published in June 2026, asked the next engineering question, how to check cheaply. It found that letting code watch for changes and asking the model to judge only what changed beat having the agent check again and again, and with the strongest model they tested it cost about a fifth as much. The authors put the trade-off in one line: "poll too frequently and costs soar; poll too slowly, and reaction time rises."

That is careful work, and it reached half of our lesson in a lab. But look at the wait it studies. Each task is a single wait lasting minutes on an imitation website, and it ends when something visible changes on the page. Nobody in it owes anybody anything, and silence means nothing more than "not yet". Those simplifications are what make it a clean experiment, and they remove exactly the part a business has to decide. A company holds hundreds of waits open for weeks, each owed by someone with their own reasons to answer or not, and what matters about each one is what to do when nothing comes, more than how often to look.

![On the left, one small web page sits under a glass bell jar on a lab bench beside a stopwatch. On the right, under a wall calendar, a wide wall of pigeonholes has a small person peeking from behind every slot.](07-a-wait-in-a-lab.svg)

The rest of the field comes closer to the business and stops at the same place. The simulated offices published this year put an agent among colleagues who answer in their own time. Scale AI's Cooperation Bench sums up the failures as agents that "do not ask, they do not wait, and they do not tell", and in ORGWorld, a simulated working day, about one failure in five is a chase sent at the wrong time. Yet in both, every colleague answers in the end, and what counts as too early or too late is set by the people who built the benchmark. Products are plainer still. They start the agent on a timer or when a new email arrives, and Anthropic's documentation for scheduled tasks says it in four words: "Each run starts fresh." Everything the agent should know about what it is owed is left to whoever writes its instructions.

I think the research stops there because it has no data to go further. Real waits last weeks, spread across inboxes, phone logs and people's memories, and a wait that ends in silence leaves no trace at all, so the benchmarks have to invent them. A company run on agents keeps that record as a by-product of its work: each ask, how it ended, and whether our reviewers sent, rewrote or deleted the reminder, which is a direct record of which silences mattered. A few hundred waits from one company is a start rather than a benchmark, but the structure of a wait is the same everywhere, and which rule fits which silence can be learned from records like these, the way our reviewers learned it from experience.

![Drafted reminders slide down a chute to a reviewer at a desk, who drops each into one of three trays marked sent, rewritten and deleted. All three trays feed one thick open ledger, which records which silences mattered.](08-which-silences-mattered.svg)

Code serves the business, and until now the business side of waiting has had nothing to learn from. That is starting to change.

## What companies already know

None of this is new to business. Two old answers show the two halves of our definition.

The first is the list. In the 1980s Fernando Flores and Terry Winograd saw a company as a network of requests and promises, and built an email system, The Coordinator, that made people label every message as a request, a promise or a report, give it a due date and see a list of what was still open. It had nearly the whole list. What it lacked was someone, or something, to do the reading. People had to label and read every message themselves, some found it rigid, and the authors admitted that the system "has no magic for coercing people to come through with their promises".

The second is the rule for silence, and the law got there first. Under Japan's Commercial Code, a merchant who gets an offer from a regular trading partner must answer without delay, and if it doesn't, it is treated as having accepted. Nobody judges that silence when it happens. The relationship decided what it would mean long before. Help desks do the same in a smaller way when they close a ticket after two weeks without a reply from the customer.

What business never had was a list of every open obligation, each with its rule for silence, and something cheap enough to read every incoming message against it. Models now supply that reading.

![On one long desk, an old computer terminal shows a short list of open requests with due dates, and a thick open law book lies at the other end. Between them a tall stack of unread letters waits in front of an empty chair.](09-the-list-and-the-rule.svg)

## The company decides, the model reads

What all this comes down to is a division of labour. The company keeps a written list of every open wait: what it is owed and by whom, what it owes in return, the dates that matter and what each silence will mean. Those are business decisions, made when the ask goes out. The model's job is reading. Each time a message arrives, it reads it against that list and says whether it answers one of the waits, answers part of one or only promises an answer.

**The company writes down what it is owed and what each silence means, and the model reads every message against that list.**

We rebuilt waiting on the first half of that. Instead of a machine checking again and again whether a reply had come, each incoming email was filed on its contract, and the agent that read it judged whether it answered anything we were waiting for, item by item. When we replied to someone, the reply closed what we owed, and nothing woke a model merely to ask whether anyone had written. The rules for silence are what we are building now. Each wait will open with its own rule, decided when the ask is made, whether that is to let go, chase once, keep chasing and escalate, or wait without chasing. When a date passes in silence, the silence itself will wake the agent with the action already decided, the merchant's rule written down for every wait. Today an answer that arrives has a place to land, but a silence still wakes nothing.

![A person writes a new card into a card file of open waits; each card lists what is owed, by whom and by when, with a tag saying what its silence will mean. An arriving email is read under a lens against a card and two of its three items are ticked, an outgoing reply closes a card, and a dashed path from a calendar to an agent shows the silence rule still being built.](10-the-company-decides-the-model-reads.svg)

The Coordinator had the list in 1988 and needed people to do the reading. Models can now do it in seconds and at almost no cost, and that changes how much a company can hold open. A person keeps open asks in their head and their inbox, and some of them slip. A company whose agents read every message against a list of every wait can hold many times as many, across every contract, and give each silence the treatment it deserves. Better models won't remember for us, but they will make the reading cheaper and more reliable, and we mean to spend that on two, then five, then many times as many open commitments, rather than on asking the same question more often.

Go back to the two silences at the start. To an agent they looked identical, and to a person they were opposites, and the difference was never in the inbox. It was in who owed us what, and what we could do without it. That knowledge has always lived in people's heads, which is why a company could only hold open as much as its people could remember. Written down, it can be read by a model the moment a message arrives and the moment a silence runs out. Today's AI agents don't know how to wait. The companies that teach them will be able to hold open more than any team of people ever could.

![The two mailboxes from the opening figure now carry different tags, one reading “keep chasing, tell the client” and the other “let go”. Behind them a long row of mailboxes, each with its own small tag, recedes to the horizon.](11-each-silence-its-rule.svg)
