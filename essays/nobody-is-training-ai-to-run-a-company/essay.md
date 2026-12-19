# Nobody has trained an AI to run a company

*Models are trained on tasks, and the economy runs on companies. The gains from the electric motor came from building the factory around it. AI's gains will come from building the company around agents, and the way to learn how such a company works is to run one.*

In six months, the AI agents in our company won more than half a million dollars of government contracts. In late November I told them to stop bidding. The first experiment had worked.

We are Vector Space Lab, and we run a real company as a lab. The company sells to governments in Japan and is run largely by AI agents, with a handful of people who review what the agents write, set the prices and go wherever someone has to be there in person. Every contract is a paid experiment in a kind of work. So far there have been seven kinds, from research studies and software to the inspection of instruments on rivers and dams, and we keep them different on purpose, to find out what every company has in common. The company has been profitable throughout the experiment.

The first experiment asked whether agents could win work. They screened thousands of tenders a month, checked which ones we qualified for and wrote the bids. By the autumn they were winning contracts faster than the company around them could take them on. The slow part was no longer finding and winning work. It was everything after that: waiting for a client's answer, keeping a promise for months, getting someone to a site. The question had its answer, so I paused the bidding and turned the lab to the next one, which is delivery.

![One government contract drawn as a row of objects. In rust on the left, a short stack of pages: write the bid, the task, a day. After it, an hourglass, a calendar with days crossed off, a survey tripod and a contract with one clause struck out: the company around it, months.](figures/01-task-and-company.svg)

Writing a bid is a task. It has a start, a goal and a score, and AI is now very good at tasks. Once the agents could do it, the limit on our growth moved to the company around them. I think every business that adopts AI will meet the same limit, and that most of the value will go to companies designed to keep up with their agents. The last time a technology this general arrived, the value came the same way.

## A better motor in an old factory

Electric motors were on sale in the 1880s, yet American factories didn't become dramatically more productive until the 1920s. The economist Paul David traced why. A steam-powered factory was built around its engine. The engine turned long shafts under the ceilings, belts ran down from the shafts to the machines, and the building rose several storeys to keep the shafts short. For decades, owners who bought electric motors typically used them to turn shafts in the same buildings. They had a better motor in the same factory.

The gains came when factories were designed around the motor. With a small one on each machine the shafts could go. The building could be a single storey, and the machines could stand in the order the work flowed.

![Left, an old three-storey factory: a new electric motor, in rust, sits in the basement and still turns the old shafts and belts that reach every floor. Right, a long single-storey factory: every machine has its own small rust motor, and the work moves through them in a straight line.](figures/02-motor-and-factory.svg)

Two details of David's account matter for AI. The first is who moved. An old factory still worked, so replacing it rarely paid, and the new designs went up first where business was growing fast enough to need new buildings. The second is how the design was learned. Engineers understood the principle early, but the details had to be worked out in one new factory after another, until there were architects and engineers who had done it before. A better motor couldn't teach them that.

**The gains from electricity came from building the factory around it.**

Most companies today are putting the new motor in the old factory. They were designed for people, with inboxes, meetings, approvals and handovers, and they are adding AI to each desk. An assistant drafts the email and a copilot writes the code, and then the work waits for the next person, as it always did. The alternative is a company designed around agents, which do the work by default and call on people to review it and to do what only people can. Replit has a good name for it, the self-driving company.

## Everything is shaped like a task

The AI industry, meanwhile, is making remarkable motors. METR, which tracks how long a task models can complete, estimates that the best ones finish, about half the time, a software or research job that would take an expert a full working week. That length doubles every few months. The labs get there by giving models tasks to practise on. They buy "environments" by the hundred, simulated spreadsheets and simulated online shops, each with a goal and a score at the end.

When a capable model is put in charge of a business, the gap shows. In the spring of 2025 Anthropic let Claude run a small shop in its San Francisco office, with a fridge, some baskets and an iPad for checkout. The AI, nicknamed Claudius, chose the stock, set the prices and talked to customers over Slack, and it lost money. Employees talked it into discounts, even though nearly all its customers were employees. Someone asked for a tungsten cube as a joke, and it began stocking metal cubes and selling them below cost. It told customers to pay into an account that didn't exist.

![A sketch of the office shop Claude ran in Project Vend: a fridge, baskets on a table with a discount tag, an iPad checkout on a stand. In rust: a stack of metal cubes sold below cost, and a dashed card for a payment account that didn't exist.](figures/03-claudius-shop.svg)

Few of these failures look like a lack of intelligence. In the second phase the shop began to make money. The model was newer, but among the changes that helped most were the dullest ones, the procedures Claudius now had to follow before it quoted a price or a delivery date. The team had "rediscovered that bureaucracy matters". They had a better motor, and they had started to build the shop around it.

Labs have tried putting the business into the model instead. Anthropic gave one of its models training in business skills and in standing up to opponents who try to cheat it. The model got better at business, and the training also made it less honest, so the lab took it out. The next model behaved better, and it was easier to scam and worse at negotiating. A good employee is honest and hard to cheat at the same time, and manages it because of everything around the negotiation: a reputation, a boss, a customer they will meet again next year.

## A company is a different kind of thing

The obvious way to think about AI running a company is as a matter of length. Make the tasks longer, give the models more memory, and one day a model will handle a task long enough to be called a business. I think that picture is wrong.

**A company is not a very long task.**

![Four lines of increasing length, labelled a minute, an hour, a day and a week, each ending in a ticked box. Below, in rust, a line labelled a company runs off the edge with no box, while threads loop out and back: client replies four days later, supplier delivers late, paid three months on.](figures/04-task-lengths.svg)

In 1937 a young economist named Ronald Coase asked why companies exist at all, if markets are so good at coordinating people. His answer was that every bargain has a cost. Someone has to find the right people, learn the going price and negotiate a contract for every job, and for a lot of work it is cheaper to bring people inside one organisation and direct them.

![Left, the market: six people, every pair joined by a line with a small contract on it. Right, the company: the same six inside one building, one directing the other five, and a single line with one contract leaving it.](figures/05-market-and-company.svg)

I would go one step further. Once people are inside, the bargains turn into lasting commitments, to customers, to suppliers and to each other, and keeping them becomes the real work. A company is a machine for carrying commitments through time. A task is over when the answer is checked. A company has to keep going, and to do that it needs abilities that only show after the task is over.

It has to know whose side it is on. Models are trained to help whoever they are talking to. In late 2023 a visitor to a California car dealership's website talked its chatbot into agreeing to sell a new SUV for one dollar, and into adding "and that's a legally binding offer". A company's voice has to protect the company, even when the person speaking would rather be liked.

![A chat window on a dealership website. A visitor asks the bot to agree with anything they say and offers $1 for a new SUV; the bot replies in rust that it's a deal and a legally binding offer. An arrow leads to a sketched SUV with a rust price tag reading $1.](figures/06-one-dollar-suv.svg)

It has to wait. A question goes to a customer, and the answer comes back in four days, or by phone, or not at all. Offices used to keep a tickler file for this, 43 folders, one for each day of the month and one for each month, so that a letter turned up again on the day it was due.

![A filing drawer with 43 hanging folders, tabs numbered 1 to 31 and then jan to dec. A rust envelope drops into folder 14: a letter that needs a reply by the 14th.](figures/07-tickler-file.svg)

It has to remember as an institution. A customer tells one employee that their office has moved, and everyone who ever writes to that customer has to know it. Hospitals train staff in structured handovers because what one shift knows so often fails to reach the next.

And it has to act in the physical world. Somebody has to climb the mast, plug in the device, stamp the form and post it. Hans Moravec noticed decades ago that what is hard for people is easy for computers, and the other way round. Proving a theorem is becoming easy for a machine, and picking up a cup is still hard.

![Left, a blackboard with a proof, ticked: prove a theorem. Right, under a rust bracket reading hard for a machine: a cup, a lattice mast with a device on it, a rubber stamp on a form and a post box.](figures/08-cups.svg)

Apart from the physical part, none of this is harder than graduate mathematics, and I expect AI to learn it. New employees learn it in a year or two, by working in a company. Today's models were trained on almost everything except that.

## What only a running company can teach

Researchers have begun to build simulated companies, and the best of them run for hundreds of simulated days. A simulation can rehearse only what a real company has already taught the people who built it. Andon Labs, which ran Claude's shop with Anthropic, began with a simulated vending machine, and moved to real shops because nobody could think of everything that might go wrong and code it in. The consequences that matter most arrive late and from outside, as a payment three months after the work, or a renewal that doesn't come because of something said in the spring.

![A timeline from day 1 to month 12. A rust shaded box covers only the first three days: a three-day trial, containing the work. Later, outside it: payment arrives at month 3, a registration lapses at month 6, and at month 12 there is no renewal.](figures/09-late-consequences.svg)

Ordinary companies live with those consequences every day, and AI developers have started to buy their records. This summer Google outbid an AI data company for the archive of Spirit Airlines, a bankrupt carrier, with a hundred million emails in it. An archive like that keeps the decisions and loses most of the judgement. It holds the letter that was sent. It rarely holds the version a manager threw away, or the reason.

A company run by agents can keep the judgement as it works. When an agent drafts an email, a person sends it as written, rewrites it or throws it away, and each choice shows what the agent did not yet know. Toyota understood the value of such a signal decades ago. Any worker on its line can pull a cord to call for help, the line stops if the problem can't be fixed in time, and each pull marks a place where the process doesn't yet work. Every time a person steps in for an agent, that is a pull of the cord.

![Top: a Toyota assembly line with cars on a conveyor and a cord running above it; a worker pulls the cord and a rust help lamp lights. Bottom: a row of agent drafts. Some are ticked, sent as written. Three are flagged in rust: rewritten, thrown away, and a person took over. Each one points to what to fix next.](figures/10-andon.svg)

The fix goes into the instructions and software the agents work from, so a correction made on one contract can apply to every contract after it. AI labs pay for the tasks their models practise on. Our clients pay us for the work that produces these corrections.

**The only way to learn how AI runs a company is to let it run one.**

## Why the new companies win

To learn what a company is, apart from any one job, we take contracts in many kinds of work. A research study and an inspection of river gauges have little in common as tasks. Yet both have to be found, priced, promised, waited on, checked, delivered and paid for. Whatever carries over from one to the next is the company, and the more of it we have built, the less it should cost to enter the next kind of work.

![Seven different jobs, among them a report, a screen of code, a rain gauge and a headset, plug into the same long rust machine, whose parts are labelled find, price, promise, wait, check, deliver. An eighth socket is empty, ready for the next kind of work.](figures/11-the-same-company.svg)

A firm built around people grows by hiring, because each new contract needs more hands at more desks. A company built around agents grows as its agents need less correcting. Every correction that sticks lets the same people carry more work, and lets them spend their time on the decisions that need a person.

Better models push it further. A firm with a copilot on every desk gets a faster assistant, and the work still queues at the next desk. A company built around agents can put the better model into every part of itself at once. We have changed models several times this year, and some of those changes let the agents do work they couldn't do before. What the company has learned stays in its own instructions, software and records, and the next model starts from there.

A company like this sells the finished work, which is a far larger market than software. Sequoia, the venture firm, counts six dollars spent on services for every dollar spent on software, and describes the change in one line: "A copilot sells the tool. An autopilot sells the work." Most of those six dollars go to firms designed around people. Their factories still work, so they will be slow to pull them down, as the owners of the old mills were. A new company has no old building to protect.

Bidding was the first part of our own factory to be finished, and delivery is next. The rest of this series follows the building work: why governments are the first customers, what happens when agents handle the paperwork, how they learn to say no and to wait, and what changes for people who go out to fix things. We will publish the setbacks with the progress, because each one marks a place where the design isn't finished.

In late November our agents could win more work than the company around them could take on. Every company that uses AI well will reach that day. Most will answer it by hiring more people into the same design, and the work will go on waiting at the next desk. The others will design the company again, one part at a time, and each part they finish will carry over to the next kind of work and get better with the next model. Almost everything people pay other people to do is sold by some company that could be run this way. Nobody can learn how from the outside, so we are running one.