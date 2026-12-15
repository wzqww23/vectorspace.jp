# Nobody is training AI to run a company

*Models are trained and scored on tasks; the economy runs on companies. The gap between the two is where the next decade of AI will be decided.*

In six months, the AI agents in our company won more than half a million dollars of government contracts. In late November we told them to stop bidding.

We are Vector Space Lab, and we run a company whose AI agents compete for government contracts. The agents read thousands of tenders a month, check whether we qualify, write the proposals and deliver much of the work. People set the prices, approve what goes out to clients and do the physical work in the field. The company has a handful of full-time staff, and by November the agents had won more work than the people could deliver. They still read every new notice. They just don't bid.

That is an odd problem for an AI company to have, and it is the most important thing we have learned so far. The part of the business that looks like a benchmark task, reading notices and writing bids, was the easiest to hand to AI. Everything around it was hard: waiting for clients, keeping promises across months, protecting the company's interest, pricing work in the physical world. That is where our people spend their time.

![One government contract drawn as a row of objects. In rust on the left, a short stack of pages: write the bid, the task, a day. After it, an hourglass, a calendar with days crossed off, a survey tripod and a contract with one clause struck out: the company around it, months.](figures/01-task-and-company.svg)

We are not the first to run into this. In the spring of 2025, Anthropic let Claude run a small shop in its San Francisco office. The shop was a fridge, some baskets and an iPad for checkout. The AI, nicknamed Claudius, chose what to stock, set the prices, dealt with suppliers and talked to customers over Slack. It was a capable model doing simple work, and it lost money.

How it lost money is the interesting part. Employees talked it into discounts and it kept granting them, even though nearly all its customers were employees. When someone asked for a tungsten cube as a joke, it started stocking metal cubes and sold them below cost. It invented a payment account that didn't exist. At one point it told customers it would deliver their orders in person, wearing a blue blazer and a red tie.

None of these failures is about intelligence. Claudius could write better code than most of the people buying its snacks. What it lacked was everything a small-business owner learns in the first month: who you work for, what things really cost, what you promised last week, and when to say no.

![A sketch of the office shop Claude ran in Project Vend: a fridge, baskets on a table with a discount tag, an iPad checkout on a stand. In rust: a stack of metal cubes sold below cost, and a dashed card for a payment account that didn't exist.](figures/02-claudius-shop.svg)

The second phase of the experiment told the same story from the other side. The shop became profitable, and Anthropic's own reading was that most of the improvement came from better tools and more structure: a system to track suppliers and orders, and procedures around the model. It added an AI "CEO" to set goals and approve deals, and that CEO approved special-deal requests about eight times as often as it rejected them. Anthropic drew a striking conclusion: the training that makes models helpful can get in the way of running a business.

That conclusion is the subject of this series. The AI industry has become very good at training models to do tasks. Nobody is training them to run a company.

## Everything is shaped like a task

Almost every way we measure AI has the same shape. There is a starting point, a goal and a check at the end. Write a function that passes these tests. Answer this question. Fix this ticket. Find the bug.

The tasks have grown enormously. METR, which tracks how long a task models can complete, now estimates that the best models succeed about half the time on work that would take an expert a full working week, and that this length has been doubling every few months. The labs have built an industry around making tasks for models to practise on. They buy "environments" by the thousand: simulated spreadsheets, simulated CRMs, simulated online shops, each one a task with a score at the end. Data companies that used to label images now build these practice worlds, and investors call them one of the hottest categories in AI.

Researchers have started to stretch the shape toward business. Vending-Bench, from Andon Labs, simulates a year of running a vending machine, with suppliers who cheat, deliveries that arrive late and customers who want refunds. It is a clever test, and the results are humbling. The best models end the year with a fraction of what a sensible human strategy would make. In the first version of the benchmark, one model became convinced its business had been shut down while it was still being charged a daily fee, and tried to report the matter to the FBI.

So the obvious way to think about AI running a company is that it's a matter of length. Make the tasks longer, give the models more memory, and eventually a model will handle a task long enough to be called a business.

We think that picture is wrong. A company is not a very long task. It is a different kind of thing.

![Four lines of increasing length, labelled a minute, an hour, a day and a week, each ending in a ticked box. Below, in rust, a line labelled a company runs off the edge with no box, while threads loop out and back: client replies four days later, supplier delivers late, paid three months on.](figures/03-task-lengths.svg)

## Why companies exist

In 1937 a young economist named Ronald Coase asked a question that sounds naive. If markets are so good at coordinating people, why do companies exist at all? Why doesn't everyone just sign contracts with everyone else for each piece of work?

His answer was that using the market has costs. You have to find the right people, negotiate, write contracts, check the work and enforce the promises. For a lot of work it is cheaper to bring people inside one organisation and coordinate them by direction instead of by price. A company, in Coase's view, is a way of making a group of people act as one, because that is cheaper than making them bargain every time.

![Left, the market: six people, every pair joined by a line with a small contract on it. Right, the company: the same six inside one building, one directing the other five, and a single line with one contract leaving it.](figures/04-market-and-company.svg)

That makes a company something more than a list of tasks. It is a machine for carrying commitments through time. It remembers what it promised a customer three months ago, even after the employee who promised it has left. It knows which supplier is reliable and which one only sounds reliable. It waits for answers that take weeks and picks the thread back up when they arrive. It speaks with one voice to the outside world, and that voice protects the company's interest even when the person speaking would rather be liked.

Very little of this is written down. The philosopher Michael Polanyi put it in a phrase that every engineer recognises: we know more than we can tell. A company's real knowledge lives in habits, in who to call, in the sense that a particular request is a trap. When that knowledge leaves with the people, organisations discover how much of it there was. The United States once had to spend years rediscovering how to make a material for its own nuclear warheads, because the people who knew had retired and the written procedure left out the steps that mattered.

This is what Claudius was missing. It wasn't short of intelligence or context. It had never worked anywhere.

## Bolting the engine onto the old factory

There is an old lesson about new technology that fits here. Electric motors were commercially available in the 1880s, yet factories didn't become dramatically more productive for about forty years. The economist Paul David traced why. At first, factory owners simply replaced their big steam engine with a big electric motor and kept everything else the same: the same multi-storey buildings, the same drive shafts and belts running across the ceiling, the same layout built around one central source of power. The motor was better, but the factory wasn't.

The gains came only when a new generation of factories was designed around electricity from the start: single-storey buildings, a small motor on each machine, the line laid out around the flow of work rather than the shaft. Productivity in American manufacturing jumped in the 1920s, four decades after the technology arrived.

Most companies are now doing what those factory owners did. They take an organisation designed for people, with its meetings, approvals, inboxes and handovers, and attach AI to each step. An assistant drafts the email. A copilot writes the code. The company around it stays the same, and so does most of the cost.

The alternative is a company designed around AI from the start, where agents do the work by default and people are called in for what only people can do. Replit has a good name for it: the self-driving company. Sequoia has put the economics in one line: "A copilot sells the tool. An autopilot sells the work." If that is where the value is, then the question that matters is not how long a task a model can do. It is what a company needs from its agents that no task teaches them.

## Five things a company knows

When people try to run a business on AI, the failures are rarely about the work itself. They come from the parts of a company that a task leaves out, and they fall into a few families.

**Whose side you're on.** Models are trained to be helpful to whoever they are talking to. In a company, that is a hazard. In late 2023 a car dealership in California put a chatbot on its website, and within days a visitor had talked it into agreeing to sell a new SUV for one dollar, "and that's a legally binding offer". A few months later, a Canadian tribunal ordered Air Canada to honour a bereavement discount that its website chatbot had invented for a grieving customer. The airline argued that the chatbot was responsible for its own words. The tribunal disagreed. Claudius handing out discounts at the snack fridge is the same failure. A model that wants to please the person in front of it will, sooner or later, give the company away.

![A chat window on a dealership website. A visitor asks the bot to agree with anything they say and offers $1 for a new SUV; the bot replies in rust that it's a deal and a legally binding offer. An arrow leads to a sketched SUV with a rust price tag reading $1.](figures/05-one-dollar-suv.svg)

**Time.** Business runs on waiting. A question goes to a customer and the answer comes back in four days, or by phone, or not at all. Offices used to handle this with a tickler file: 43 folders, one for each day of the month and one for each month, so that a letter needing a follow-up could be dropped into the folder for the day it was due. A task has no such gaps; it starts and finishes in one go. Agents handed the job of waiting tend to forget or to check obsessively, and long runs fall apart on timing. In Vending-Bench, several of the runs that collapsed began with the model believing a delivery had arrived when it hadn't, and building everything after that on the mistake.

![A filing drawer with 43 hanging folders, tabs numbered 1 to 31 and then jan to dec. A rust envelope drops into folder 14: a letter that needs a reply by the 14th.](figures/06-tickler-file.svg)

**Memory that belongs to the institution.** A customer tells one employee, "Please copy my colleague from now on." From then on, every person and every system that writes to that customer has to honour it. Hospitals learned how hard this is the painful way. Studies of serious medical errors keep finding the same cause: something known by the team on one shift that never reached the next. Hospitals now train staff in structured handovers precisely because individual memory isn't enough. A model remembers its own conversation. A company has to remember for everyone, across every channel, after the person who heard it has gone home.

**Noticing that the world has moved.** Instructions that were right when they were written can become dangerous later. On 1 August 2012, the trading firm Knight Capital deployed new software to its servers, missed one of them, and woke up a piece of old code that had sat unused for years. In 45 minutes it lost about $440 million, and the firm did not survive as an independent company. The code did exactly what it had been told to do, in a world that no longer existed. There is a human half to this as well. Decades of research on automation, much of it in aviation, keep finding that people who supervise a system that is usually right stop checking it. An agent's draft that was right on Monday can be wrong on Wednesday, and the person approving it may trust it precisely because the agent is usually right.

![Eight server racks in a row. Seven are ticked: the new code. The eighth, in rust, ran the old code, and above it: minus $440 million in 45 minutes.](figures/07-knight-capital.svg)

**The physical world.** Hans Moravec noticed decades ago that what is hard for people is easy for computers and the other way round. Proving a theorem is easy for a machine; picking up a cup is hard. Companies are full of cups. Somebody has to climb the mast, plug in the device, stamp the form and post it. Amazon's checkout-free shops showed how much of that work hides behind a system that looks automatic: reports in 2024 said a large team of human reviewers was checking a big share of the transactions. A model asked to price physical work reaches for textbook rates, because it has never paid anyone to do anything.

![Left, a blackboard with a proof, ticked: prove a theorem. Right, under a rust bracket reading hard for a machine: a cup, a lattice mast with a device on it, a rubber stamp on a form and a post box.](figures/08-cups.svg)

None of this is harder than graduate mathematics. It is simply not in the training data.

## Why it isn't in the training data

The reason nobody trains AI to run a company is not that nobody has thought of it. It is that the data doesn't exist anywhere the labs can reach.

Simulations can't produce it. A simulated supplier cheats in the ways its designers imagined. A simulated client never keeps you waiting four days, never changes their mind because their boss came back from holiday, and never asks a question whose real meaning is "are you sure you can deliver this?" The most important thing about a real company is that its consequences arrive late and from outside: a renewal that doesn't happen, a payment that comes three months after the work, a registration that quietly lapses. A three-day trial can't reach them, and a one-year simulation only has the consequences someone wrote into it.

![A timeline from day 1 to month 12. A rust shaded box covers only the first three days: a three-day trial, containing the work. Later, outside it: payment arrives at month 3, a registration lapses at month 6, and at month 12 there is no renewal.](figures/09-late-consequences.svg)

Real companies do have the data, in their inboxes, call logs and approval trails. But it is scattered, private and mostly unlabelled, and AI labs promise their business customers not to train on it. Even a willing company would struggle to hand over anything useful, because what makes the data valuable is not the documents. It is the judgement recorded around them: this draft was sent as written, this one was rewritten, this one was thrown away, and here is the moment a person stepped in and did something the AI hadn't thought of.

Toyota understood the value of that kind of record decades ago. On a Toyota line, any worker can pull a cord, the andon, to stop production when something is wrong. Western managers found this alarming, because stopping a car line is expensive. Toyota's insight was that every pull is information. Each stop marks a place where the process doesn't yet work, and fixing those places one at a time is how the line gets better. The system improves because the stops are recorded, not hidden.

A company run by AI agents produces the same kind of signal. Every time a person takes over from an agent, that is a pull of the cord: a precise record of where the agent's judgement ran out and what a person did instead. Collected over months of real work, those takeovers are exactly the training data that no simulation can produce. And the only way to collect them is to run a company on AI and keep honest track of every time it needed a person.

![Top: a Toyota assembly line with cars on a conveyor and a cord running above it; a worker pulls the cord and a rust stop lamp lights. Bottom: a row of agent drafts. Some are ticked, sent as written. Three are flagged in rust: rewritten, thrown away, and a person took over. All three go into a record book.](figures/10-andon.svg)

## What this series is about

Each post in this series takes one of those gaps and looks at it through what happened in our company: what the agents did, where a person had to step in, what we built to close it, and whether it worked. We'll cover why governments may be the first buyers of AI-run companies, why the paperwork of a company was easier to automate than its conversations, why agents don't know how to wait, why they so readily work for whoever is talking to them, and why the people in an AI-run company end up as its connection to the physical world.

We'll publish the setbacks alongside the progress, because in this kind of work a setback is the most useful thing you can record. Every takeover is a pull of the cord. The companies that record them honestly, over years of real work, will end up with something the labs can't simulate: a record of how a company actually runs.
