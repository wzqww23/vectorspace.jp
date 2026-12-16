# Bureaucracy is the first job AI takes over, and it is never finished

*To sell to a government a company first needs permission to bid, so paperwork was the first work our AI agents did. Each new model took over more of it and left a harder part behind, somewhere only the company could fix.*

In February, before my company had bid for a single public contract, I started teaching an AI to fill in Japanese government forms. The company sells to governments in Japan and is run largely by AI agents, and the forms came first because a government buys only from companies on its register. In Japan every prefecture, city and town keeps its own register, each with its own paper.

The models of that winter, GPT-5.2 and the coding model GPT-5.3, could read a form and work out what belonged in each box. They could not reliably say where the box was. So I spent weeks drawing the boxes for them, with code that found the lines on a page, measured the little squares for each character and nudged the text until it fitted.

Then OpenAI released GPT-5.4 in March, and it could see where the boxes were. I read OpenAI's guidance on its vision, rebuilt the agent around what the model could now see and in April folded it into the system that files our registrations. When GPT-5.5 arrived at the end of April it could rebuild a paper form as a fresh page, and most of the box-drawing machinery was retired. The part that decides what to write still runs.

![Left: a paper form wrapped in measuring scaffolding, with rulers along its edges, crosshairs on its character boxes and small arrows nudging the writing into place. Right: the same form stands alone, the scaffolding dismantled in a heap beside it, and only the rust writing in the boxes remains.](01-the-scaffolding.svg)

The last post argued that governments are where AI-run companies will find their first customers, and between June and November our agents won more than thirty public contracts. This post is about the step before any of those sales, getting on the registers. Over the following months the agents applied to about fifty of them.

Bureaucracy is the first job AI takes over because the thinking in it was always easy. Working out what belongs in a box is what a language model does best, and it could do that from the first day. What stayed hard was everything around the thinking. Each new model moved that hard part somewhere else, from the boxes on the form to the browser, then to the government's old computers, the right to sign in the company's name and finally the calendar every registration runs on. The gains came from what we built each time it moved, and what carried across every model was ours, the record of what we had filed and the authority to sign.

![Concentric half rings spread out from a filled-in page at the centre, the thinking. A rust spiral, the hard part, winds outward through five stations: the box on a form, the browser, an old computer, a company seal and a calendar. The two inner rings are shaded: a new model fixed them. The three outer rings are bracketed in rust: only the company could fix them.](02-the-hard-part-moves-out.svg)

## Paperwork was built for interchangeable clerks

The reason bureaucracy falls to AI first is that it was designed to be done by anyone who knows the rules. Max Weber argued a century ago that a fully developed bureaucracy beats other ways of organising for the same reason a machine beats hand production. A modern office works from written files, follows calculable rules and handles each case "without regard for persons". A trained clerk can pick up a file where another left off. The rules and forms are published, and officials judge the paper in front of them. That describes the work a language model does well.

![A row of four identical desks, each with the same file and the same rule book. Identical clerks sit at the first three, one handing a file to the next; at the last desk a rust screen writes on a rust page.](03-interchangeable-clerks.svg)

What made the work expensive was repetition. A Japanese company that wants to sell to the public sector applies separately to each body it wants as a customer. Each has its own forms, its own list of certificates and its own renewal cycle. No single application is hard. There are simply hundreds of them, and they never stop coming round again.

Japan has a profession for this. About 56,000 licensed administrative scriveners, *gyōseishoshi*, prepare documents that people and companies submit to government offices. Today a scrivener typically charges about $200 to file one company's registration with one public body. The law reserves the work to scriveners when it is done for someone else for a fee, and a company that files its own applications needs no licence.

A scrivener can look after a company's filings with a handful of bodies. Covering every body a company might one day sell to, hundreds of them, would take an office of scriveners working full time. Our agents filed in the company's own name, so each extra filing cost us almost nothing, and we could afford to apply wherever we might one day bid. What held us back was how many forms the agents could get through.

![A field of small public buildings recedes into the distance. On the left a scrivener at a desk lamp lights a handful of them, a coin by each; on the right a hopper full of forms reaches every building, and its narrow neck, drawn in rust, sets how many forms get through.](04-the-limit-moves.svg)

## From the box to the browser

In early April our agents applied by post. The agent I had built could fill in paper forms, so my instructions favoured registrations that could be done by mail. The agent filled in the forms, gathered certificates from a shared folder of scans, wrote the cover letter and printed the envelope.

Five weeks later I rewrote the instructions to say the opposite: prefer the web, then email, then fax, and post last. By then a newer model ran the agents, and they could work a browser well enough to log in, upload files and submit. In about three weeks the number of registrations we were pursuing went from eight to sixty.

People had plenty to do in those weeks. They answered the agents' questions, which were mostly about judgement: whether to ask a city for an exception to its rules, which categories of work to register for, what to put in a box asking for a financial figure the company had never calculated. They bought stamps, enclosed return envelopes with the right postage and carried packets to the post office. The agents wrote, and people handled the paper.

In December 2019 three Japanese companies showed a robot in Tokyo that picked up a company seal, inked it and pressed it into the right box on a form, one sheet every two minutes. It automated the clerk's hand and left the work around it as it was. Our form filler had been the same kind of machine, a careful imitation of a person's hand. Building it was right, because it got our first filings out, but it could only ever be as fast as the clerk it copied. The large gain came when a new model let us change the work itself. A clerk applies to one body at a time, one envelope after another, and agents in a browser could apply to dozens at once.

![Above, a robot arm presses a company seal on sheets that pass in single file along a belt, and one envelope goes to one of a dozen public buildings. Below, one agent's browser window with a dozen tabs sends a fan of rust lines to all twelve buildings at once.](05-the-hand-and-the-work.svg)

## Old systems are part of the business

Once the agents could use a browser, the next obstacle was whose computer the browser ran on. Everything impressive about AI agents assumes a modern machine, with a current browser, a command line and files they can read. A few of the portals we needed assume something much older. They work only on Windows, with the software the company needs to sign electronically. Our agents ran on a Mac. OpenAI's Codex, the agent tool we used, reached Windows only in March, and the ability to operate other programs that it gained in April worked only on the Mac. Nobody sold a bridge between the two machines, so we built one.

The obvious fix was to have a person sit at a Windows machine and do those steps by hand. It would have worked, and it would have put a person back in the middle of the work we were handing over, for every filing and every bid that went through those portals.

So we built the agents a way in. We set up a Windows desktop in the office that holds the company's electronic signature. When an agent on the Mac decides to submit, the desktop opens the portal in a real browser, signs, sends and passes the receipt back. For months the agents only sent it instructions, and by December they could work on it directly.

![On the left bank, our agents on a modern laptop. On the right, the office's old desktop with a card reader holding the company's signature, showing a government portal. A rust bridge spans the gap between them: a submission crosses it and a receipt comes back. Down in the gap, faded, a person sits at a keyboard: the fix we did not take.](06-the-bridge.svg)

Japanese companies have lived with old government software for years. Three months before Microsoft retired Internet Explorer in June 2022, about half of the Japanese companies in one survey still used it for work, some because a client's ordering system required it. Government systems are bought once and kept for many years, and every company that deals with them inherits the choice.

Customers keep their old computers and old procedures for their own reasons, and they will not change them so that a supplier's AI can work more easily. Working with them is part of running the business. An AI-run company inherits its customers' machines along with their rules, and much of its engineering goes into getting its agents onto those machines. Every step it leaves to a person at a keyboard is a step it has not yet handed to AI.

## Trust comes down to who may sign

In December 1688, as he fled London, James II is said to have thrown the Great Seal into the Thames, because royal business could not formally proceed without it. Authority has always lived in the act of signing. Most of what a company commits to ends in a signature, and a registration, a bid, a price quote and the confidentiality pledge a government asks for before it releases a tender's drawings all count only once the company has signed them. So for us, trusting the agents came down to a practical question. May an agent sign for the company?

The mainstream AI products are built to stop short of that. OpenAI's agents ask before any action that would create a legal or financial commitment, and Anthropic's are barred from purchases and from typing passwords. Those rules are written for one person using a chatbot, and they leave the permissions a company needs to whoever deploys the agent. We sign something most days, much of it as low-risk as those confidentiality pledges, so we built that layer ourselves.

The first time one of our agents reached a signing step, in June, it simply stopped, because nobody had decided whether it could sign. We decided the way you would for a new employee, starting where a mistake is cheap. Registrations and confidentiality pledges came first, since a wrong answer there costs a correction letter. Bids were different. A price typed with one zero missing is a promise to do the work for a tenth of what it costs, and the portal accepts it without complaint. So when the agents began bidding in August, every bid ran as a rehearsal. The agent prepared the bid, checked it and stopped at the final button, and a person pressed it. We watched those rehearsals for about six weeks, and in October, having seen enough of them, I let the agents submit national bids themselves, price included. Renewals followed, and they now go through whenever an agent gets to them; one was filed at 2:34 in the morning. What moved the line each time was what we had seen the agents do.

![A staircase of documents rising by what a mistake costs: confidentiality pledges and registrations, bids rehearsed with a person pressing the final button, national bids with a price, and at the top a contract held by a person. A rust line marks what the agents may sign; it stood after the first step in June and after the third in October.](07-the-signing-line.svg)

Some things they still cannot sign. A real contract, the kind that commits the company to months of work, waits for a person, and the reason has less to do with errors than with judgement. Signing a contract is a business decision, and a client wanting it signed is no reason to sign it. A confidentiality pledge looks much the same on paper and commits the company to far less. Telling the two apart is itself a business judgement, so we draw that line ourselves, one kind of document at a time.

Automatic elevators existed by about 1900, and for half a century many people stepped in, saw no operator and stepped back out. After a strike by elevator operators stopped New York's office buildings in 1945, the industry built trust on purpose, with a calm recorded voice, a large emergency button and a telephone in the car. Capability can arrive overnight with a new model. Trust is granted by people, one kind of act at a time, and it takes months. An AI-run company has to plan for that lag, and build its own emergency button, a way for a person to hold back the acts that matter most while the agents earn the rest.

![Left, an automatic elevator car with its doors open and no operator: an empty stool, a telephone and a large rust emergency button. Right, a sketch chart where capability jumps up overnight while trust climbs slowly in steps for months, and the same rust button sits in the shaded gap between them.](08-the-emergency-button.svg)

## Every registration runs on a clock

Once the agents could sign, they no longer needed a person to start them. Until then each batch of filings had begun with someone giving the agents the job and watching it through to the end. Now the models were strong enough and the agents had the permissions, so the question became whether they could do the whole job on their own, every day. In Japan the whole job is large. At the last count 1,647 local governments ran registrations of their own, on top of the national ones, and most renew every two or three years. A company registered with all of them would have two or three filings due on an average working day, for as long as it exists. Work spread over that many bodies and that many months has a new bottleneck, which is time.

We had already seen what it looks like. In October we went through every application our records said was still waiting for an answer, and checked each one against the official rosters, notices and emails. At least six had been approved four or five months earlier. One prefecture's shared system had approved us for about sixty of its towns and cities, one email at a time, and for months we had been allowed to bid for their work without knowing it. In a single day the registrations we held went from fourteen to twenty-eight, and none of them was new.

Nothing had broken. The approvals had simply arrived while nobody was watching for them. From outside, a registration looks like a form you fill in once, and living with one is closer to keeping a calendar. Each body opens its window on its own dates, usually for a few weeks every two or three years. The certificates you send must be only a few months old, and some come only on paper by post. Decisions arrive when the body is ready, corrections are due by its date, and a registration that is not renewed in time lapses. Some bodies will not take a company until it is two years old, which kept us out of five.

![Left, a single registration form, as it looks from outside. Right, the same registration over the years: short filing windows every two or three years, certificates fetched and going stale, decision letters arriving at odd times and a correction due date, until a rust cross marks a missed date and the line stops.](09-a-calendar-not-a-form.svg)

Every missed date costs money. A large city asked us in June to correct a few things on our application. The corrections never went out, the city turned us down in July, and in October we learned that the application could not be revived. Where a body opens its window only every few years, starting again means waiting that long. Even a single day can be enough. In December 2023 an American firm bidding for a Navy cleaning contract filed its federal registration renewal on a Friday, and the old registration expired on the Monday, before the new one had been processed. When the firm won, a losing bidder protested, and the Government Accountability Office recommended that the Navy cancel the award.

Mainstream AI products such as ChatGPT and Claude start work when a person gives them a task. They can be told to run a task later, but none of them keeps a calendar of obligations, each with its own window, its own certificates going stale and its own answer to wait for. So we built one for the registrations we hold. Each carries its expiry date and the date to start renewing it, months earlier. A deadline in a body's letter becomes a dated task, and renewals open as cases the agents may file on their own.

What we have not built yet is the calendar of the whole country. The agents can already fill in any form a public body sends them. Our plan is for them to keep every body's calendar as well: read the announcements, know each window before it opens, have fresh certificates ready on the day, file, and follow every application until its result is in our records. By the OECD's measure, Japan's governments spend about 18 per cent of the country's output, roughly $600 billion a year, on goods, services and works bought from outside. Each of those 1,647 local governments and every national body is a door into part of that money.

![A field of 1,647 tiny clock faces, one for each local government in Japan, every hand at a different angle. Three of them are larger and rust: the two or three filings due today.](10-the-country-calendar.svg)

## The company grows with its models

In ten months I retired most of the form filler, the agent that preferred the post, one way of driving a browser and a monthly job that fetched fresh certificates. Retiring them was the easy part. Each was replaced by something that did more. People working by hand had won us a handful of registrations, the paper agent took the list we were pursuing to eight by the end of April, and the browser agents took it to sixty within three weeks.

Better models will keep arriving, and no company gets to choose otherwise. What it does choose is whether it changes with them, its people as much as its agents. A self-driving company, a company whose work AI agents drive, tests each new model as it lands, retires what the last one needed and then asks what the new one makes possible that was out of reach before.

Our next step is a single agent that applies to every public body we might sell to and follows every tender they publish. Done by hand, that would take an office of scriveners and clerks. Ten months in, our bureaucracy is still unfinished, and the job has grown to the size of the country. The models under that agent will change again before it is built. The company's record of what it has filed and its authority to act in its own name will carry across every one of them, and everything built on top is expected to be rebuilt.

![A long rust foundation of filing drawers and a company seal runs the full width: the record and the authority to sign. On it stand, left to right, the box-drawing scaffolding around a form and the agent that preferred the post, both taken down to heaps, then the browser agent still standing and a dashed outline for the next one, each labelled with what it did.](11-what-carries-across.svg)

We will report how that goes, including the parts that stall.
