# An AI that says no is telling you who to become

*Our agents read thousands of public tenders a month and turned down almost all of them. For most of a year we watched the few they accepted, while the ones they refused held what the company most needed to know.*

When I started building my company's bidding system, I thought the hard part would be writing the bids. AI agents had just become good at reading and writing Japanese. The Japanese public sector publishes thousands of tenders a month, and almost any of them is open to a registered company that can meet its terms. I pictured agents answering all of them.

My company is run largely by AI agents and sells to governments in Japan. The last post was about the step before any bid, getting onto the registers that let a company bid at all. This one is about what came next, deciding what to bid for.

Almost none of it was ours. Between June and November our agents read nearly three thousand notices a month, and roughly two in every hundred reached a bid. The rest were snow clearing, fuel oil, a new roof for a fire station, or work we could do on paper and not in practice. The machine I was building turned out to be mostly a machine for refusing work.

I treated the refusals as the dull part. Turning a notice down on its title cost about a cent of computing and took about ten seconds, and nobody asked about it. We watched the yeses, because a yes turns into a bid someone has to write and a price someone has to approve. It took us most of the year to see that we had it the wrong way round. The yeses were a small stream that people checked anyway, while the noes were thousands of silent decisions a month, and they held what the company most needed to know, which was what it was turning into and what it could become.

![A sieve sorts a flood of tender notices. A few fall onto a lit desk where a person reads them; the rest pile into a large unlit heap that nobody reads, and a few sheets in it are marked as what the company could become.](figures/01-the-wrong-way-round.svg)

## Refusing was the job

The first thing I built was a way to stop the agents refusing anything on their own. In March, before we had filed a single bid, the agents read each notice and wrote a report, and nothing moved forward until one of us opened the case and marked it yes. It felt like the responsible way to start.

Four weeks later we had marked a dozen yes. Everything else sat in a queue that grew faster than we could read it. The agents read a notice in seconds, and we read their reports in minutes, between everything else a small company has to do. The slowest part of the company was us, the people who were supposed to be keeping it safe.

![Notices fly in fast on the left and pile up against a closed toll gate into a heap taller than the booth, where one person holds a stamp. Past the gate sit only a dozen approved sheets.](figures/02-the-slowest-part.svg)

In April I deleted the gate. From then on the agents passed and dropped notices with nobody looking at each decision, and the question became how to make their decisions good without watching them.

Organisations that screen at scale have always had to settle how much a careful no should cost. A US patent examiner has about nineteen hours for an application, and the burden of proof runs one way. To reject, the examiner has to find the earlier invention and write up the reasons; to grant, it is enough to find nothing. Michael Frakes and Melissa Wasserman found that as examiners are given less time, they grant more patents, and the extra ones are weaker. When a careful no is expensive, busy people drift to yes. Our agents had the opposite economics. Their noes cost almost nothing, and that turned out to be a risk of its own.

## A wrong no makes no noise

Letting go meant telling the agents what we don't do. In May I gave them a list. A notice would be dropped only if its title was plainly about something on the list and the agent was confident of it, and anything ambiguous went on to a reading of the documents. The first version had eleven lines. It began with printing supplies, air conditioning, fuel and vehicles, and it included two kinds of work a software company had no business bidding for, event planning and staff training.

Staff training came off the list in July, because by then we were bidding for training work. It was the first sign of what was coming, though I didn't read it that way at the time.

The list felt like progress. Whenever a notice got through that plainly wasn't ours, someone noticed it, because it turned up as work, and a line was added. Security guards went in, then grass cutting, then furniture, and in the autumn snow clearing and grass cutting a second time. By November there were thirty-three lines, and each new one was a correction somebody had actually seen.

Nobody ever saw the other kind of mistake. When the agents wrongly turned a notice down, nobody complained, and the notice expired quietly a few weeks later. For the first few months most of those refusals didn't even record a reason. So every correction we made pushed the same way, towards refusing more, because the only mistakes we could see were the ones that had got through.

![A filter, with its list pinned to a notice board beside it. A wrong yes falls through onto a desk where a bell rings, and an arrow runs back to the list, which grows from 11 lines to 33. A wrong no slides off the far side and fades away past a calendar page, and nothing comes back.](figures/03-a-wrong-no-makes-no-noise.svg)

In January 2003 the House of Commons switched on a filter for inappropriate email. Within weeks it was blocking mail about the Sexual Offences Bill, then before Parliament. A filter meant to keep offensive material out was turning away Parliament's own business. Every blocked sender was told and could ask for the mail to be released, and when MPs complained, the Commons counted what it had stopped, found the wrongly blocked messages about the bill and adjusted the filter. Our list told nobody, so nobody could ask.

## The list was the company we used to be

Meanwhile the company was changing underneath the list. We had started as a software company. Over the summer we took on studies and training courses. By the autumn we were winning contracts for field sensors and cameras and designing hardware of our own.

When we first looked back at a month of what the agents had thrown away, more than fifty notices a day had been dropped on their titles alone, and no person had seen any of them. Most deserved it. Even among the notices dropped after a full reading, though, some looked like ours. A small program to process a laboratory's measurements had been turned down as "chemical analysis", because the data came from lab instruments.

The full picture came in December, when we scored the list against a set of labelled notices that included our own past awards. Among the notices it had confidently turned away were an earthquake recorder, river-monitoring cameras and a traffic counter, the very equipment we had decided to build. Part of the problem was that the list was out of date. The other part was that the agents had stretched it. One line about specialised laboratory and medical equipment had become, in their reading, any specialised equipment at all, and they applied it with near-total confidence.

The list described the company we used to be, and it was turning away the one we were becoming.

![Along the top, the company steps up from software to studies and training to sensors and cameras. Along the bottom, the same unchanged list sits under every step, and at the end notices for an earthquake recorder, river cameras and a traffic counter bounce off it.](figures/04-the-company-we-used-to-be.svg)

In 1985 David Blair and M. E. Maron studied a legal team searching the documents of a large lawsuit by keyword. The team believed its searches had found at least three-quarters of the relevant documents. They had found under a fifth, and nobody could see what the keywords had left out. Our list had the same blindness, and a young company adds a second problem on top of it, because a company that changes every few months leaves its own refusals behind every few months.

## Describe, then decide

In December we deleted the list and changed the question the agents answer. Now they say what the work is, and the company decides.

The company keeps a short table of the kinds of work it bids for and a few it watches for later. An agent names the kind of work each notice belongs to, or says the title doesn't make it clear, and plain code turns that answer into a decision with its reason kept. When the title is unclear, another agent reads the specifications to establish what the contractor must actually do.

When an agent describes the work instead of deciding, its mistakes are ones a person can see and argue with. The day after the change I asked whether the agents would find wildlife surveys done with camera traps, which belong with our camera work. They were filing them under "research", a line of work we no longer bid for. Seen in the agents' own words, the mistake was obvious, and I pointed out that a camera-trap survey is a data-collection job. The fix was one line in the table, and it was live within half an hour.

It also made the company's mind easier to change. The new table recorded a few changes of heart, among them that we now wanted ordinary computer hardware, which the old list had banned. We re-ran the previous week's notices through it. That cost a few dollars, and about a fifth of the outcomes changed, some in each direction, without anyone reopening a file. Because each no had kept its reason, the company could ask the question again.

![An agent tags a tender notice with what the work is, and another reads the specifications when the title is unclear. The company's short table of what it bids for decides, a person rewrites one of its rows, and each decision is filed in a drawer with its reason, where last week's notices can be asked again.](figures/05-describe-then-decide.svg)

## The examiner

One part of the bid system had been saying no well for months. It handles the hardest question we ask, whether we qualify. Japanese tenders state who may bid in short, exacting clauses, such as a record of similar work in the past few years, a licensed engineer of a particular kind, a certification or an office within a certain distance. Once the agents had read a tender's documents, this check was where the largest share of our refusals happened.

We built it like an exam. One agent reads the tender and writes down only the requirements that are mandatory, and for each one, whose requirement it is, the company's or a named person's. A second agent is given only that list and the company's own records, its past contracts and its people's histories, and is told to read nothing else. For every requirement it writes down the evidence or the gap. The agent that finds the requirements has no stake in our passing, and the agent that judges our records works from the requirements alone.

![A screen divides two desks. On the left an agent reads a thick tender and writes a short list of mandatory requirements, each marked as the company's or a person's; the list passes through a slot in the screen. On the right an agent with only the company's contracts and people's histories marks each line with a tick, or a cross where there is a gap.](figures/06-the-examiner.svg)

The examiner learned what fairness means by getting it wrong in both directions. Once it was too kind. A tender wanted proof that the company itself had done such work before, and the examiner, finding just the right project in a team member's own past, let it count, the way a hopeful applicant reads "we" into a clause about the firm. A later stage caught it before anything went out, but it showed us the one place an examiner must never bend. Another time it was too strict. It turned away inspections of harbour cameras, work squarely in our line, because nobody on the team had yet taken a one-day course in working at height, and it treated something we could fix by next week as gravely as a missing licence.

So the examiner now keeps two rules. It may be generous about how similar past work is, and never about who did it or when, and a short course is no reason to refuse while there is still time to take it. Between them they describe a good no, one that is exact about what is missing and honest about whether it could be had by next week.

![An examiner's tools on a table: a soft tape measure bends over a past project, a steel square is locked over a name and a date, and on a calendar a one-day course sits a few clear days before the tender deadline.](figures/07-a-good-no.svg)

## The refusals started to talk

Because every refusal from that check said exactly what was missing, the refusals could be added up. When we read back two months of them, about a thousand tenders turned down for want of a record or a licence, they no longer looked like a thousand small disappointments. Together they formed a list.

The qualification asked of our people most often was Japan's licensed professional engineer, the *gijutsushi*, in one field or another, named in about a hundred of those refusals, often as one of several accepted credentials. Information-security certification for the company came up more often still. For one group of security tenders we went a step further and worked out which gap, closed first, would open the most of them, and which should come next. For the first time the refusals read like a plan for hiring and certification.

I had built a machine for saying no, and it was telling us who to become.

![The heap of refused notices, now under a lamp and sorted into stacks by what each one lacked. The tallest stacks lead to a short pinned list of what to get first and next.](figures/08-who-to-become.svg)

Bessemer Venture Partners publishes what it calls its anti-portfolio, the companies it turned down, and why. A friend once offered one of its partners an introduction to two Stanford students working out of her garage, and the partner asked how to leave the house "without going anywhere near your garage". The students were building Google. The page exists because a firm whose business is saying no can learn from its noes only if it writes them down and goes back to them. Lenders know the same problem in a quieter form. A credit model learns only from the loans the bank made, because the applicants it turned away never produce an outcome, unless the bank keeps track of them.

## What the people do now

Once the refusals could speak, our job became listening to them. In March we approved cases one by one, and the company could move only as fast as we could read. Now we decide what the company is, which kinds of work it does and which it has stopped. When strategy changes, we change a line in the table and can have the agents re-read what they turned down. When anyone finds a wrong refusal, it joins the set of real notices we test every change to the rules against. When we want to know what the company is missing, we read its refusals.

Our judgement now goes into the question of what the company should become, and the agents do the reading.

## What a company learns from its noes

Every company that hands work to AI agents will watch what the agents produce, because that is where the visible mistakes are. The more useful thing to watch is what they decline. An agent's noes are where a company quietly decides what it will be, and, written down with their reasons, they show what it could become.

Our wrong refusals have turned into something else as well, a labelled record of where models misjudge company work, which is the kind of data a later post in this series is about. The table will be wrong again the next time the company changes faster than it does. When that happens we will publish the setback alongside the progress.
