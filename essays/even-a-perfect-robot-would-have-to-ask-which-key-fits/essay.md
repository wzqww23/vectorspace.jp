# Even a perfect robot would have to ask which key fits

*Even a perfect model of the physical world, in a body that never slips, could not do an inspection on its first day at an industrial site. What it would lack are the site's own facts and the owner's trust, and better models supply neither. That tells you which robots this kind of work will take first.*

One afternoon in December, one of our technicians stood in snow up to their thighs at a remote weather station in the far north of Japan, holding a ring of keys. They had driven about 140 kilometres that morning, collected the keys at midday from the owner's office, and driven another 30 to the station. None of the keys fitted the box they had come to open.

![A technician stands thigh-deep in snow at a small weather station, holding up a ring of keys to a steel box whose keyhole none of them fits. Far back along a long winding snowy road, in the owner's office, a small figure searches a board of key hooks for the right key.](01-none-of-the-keys.svg)

The technician photographed the lock and emailed the owner, a public agency. An official searched for almost an hour before finding the right key. The technician had to fetch it from the owner's office the next morning, another 60 kilometres there and back in the snow.

My company is run largely by AI agents and sells to governments in Japan, and this year it took on a new kind of work, inspecting the instruments on public dams, rivers and roads. Our technicians come from software and electronics rather than the trades. I had assumed the hard part would be learning so many kinds of equipment, and they picked that up quickly. Skill turned out to be the easy part. What stopped the work that afternoon was one fact about one site, which key fits one box, and not even the owner had it to hand.

I keep thinking about what a robot would have done at that box. The usual story about robots in industry is a story about capability. When the models get good enough and the hands get cheap enough, the robots arrive. I think the story is missing a piece, and the locked box shows what it is. A humanoid robot with perfect hands, sent to that station, would have stood at the same box in the same snow and sent the same email. And an owner that hands a person its keys might not hand them to a machine at all. This essay is about both halves of that, the missing fact and the owner's trust, and about what they mean for the robots and drones that will actually come to this kind of work first.

## Grant the robot everything

Robot models are improving fast. Physical Intelligence, an American start-up, has shown a model called π0.5 tidying kitchens and bedrooms, imperfectly, in homes it had never seen. Others are teaching humanoids to fold laundry and load dishwashers, and the pace has surprised some experienced roboticists. Their makers expect such models to keep improving, and so do I.

So grant the strongest case. Imagine a model that understands physics perfectly, what roboticists call a world model, attached to hands that never slip. It can open any panel and climb any ladder, and it never tires. Its knowledge of the world is as complete as any amount of training could make it. Call it the perfect robot, and send it to the station. Perfect here means the best possible predictor given what it can see, hear and touch. It cannot perceive a fact that isn't there to be perceived.

Every step of an inspection is a skill with blanks that the site fills in. Open this box with this key. Shake this sensor the way its installers did. A programmer would recognise the shape. The skill is a function, and the site supplies its arguments. The perfect robot has every function there is. What it lacks are the arguments.

![A smooth humanoid robot stands before a pegboard wall hung with every tool, holding up a card that reads open( box = ___ , key = ___ ). The word open is checked; the two blanks, which only the site can fill in, are empty rust slots.](02-the-site-fills-the-blanks.svg)

Put a little more formally, a step goes right only when two things go right together. The skill has to be carried out well, and it has to be given the right facts. A perfect model drives the first kind of error to zero. All the error that remains is in the facts, so the question about the perfect robot is no longer how good it is. The question is where it gets the facts, and there are four ways it might.

![Four crates of facts, marked look, try, be told and written nowhere. A big arrow labelled better models presses the first two heaps down well below their old size, drawn dashed; the last two, in rust, stay full under a bracket marked unchanged.](03-four-kinds-of-fact.svg)

## Four kinds of fact

Some facts it can find by looking. The way into a building, a sensor pole on a hillside or the label on a cable is there to be found, and a better model finds it faster.

Some it can find by trying, when trying does no harm. If the right key is on the ring, a robot can try them all. If a door is stiff, it can push harder. Better models make these trials quicker and better chosen.

Some it has to be told, because trying is forbidden or costly. A password is designed so that nothing about the machine reveals it, and guessing locks the account. Which key fits a box can be the same kind of fact. When the right key isn't on the ring, no amount of trying finds it. That afternoon the owner had it, after an hour's search.

The last kind is written nowhere. It lives in someone's memory, or nowhere at all until someone works it out. At one dam, the installers' test plan for new earthquake sensors said only that the sensors inside the dam and those on top were to be shaken by hand at the same time. When we asked how, the owner wrote back that there were no procedures and no photos, and then described what the installers had done, with one person inside and one on top, shaking together.

The physics of that test is trivial, so skill was never the problem. No search would have found the method, because it was written nowhere. Trial was ruled out, because a sensor shaken the wrong way records a false earthquake, and the false reading stays in the official record. The perfect robot, standing at that dam, has every ability the job needs and no way to know what the job is.

![A concrete dam in cross-section with a person in the inspection gallery and another on the crest, each shaking a small sensor box at the same time. Beside it a test plan on a clipboard has an empty how box, and a seismograph strip shows a flat trace with one false spike in rust.](04-shaken-together.svg)

Better models shrink the first two kinds of fact and leave the last two exactly as they were, however good the models become.

## The perfect robot would ask

A perfect robot would understand all this better than anyone. Because it predicts as well as anything can, it would know exactly which facts it lacked, and on its first day it would do what our technician did. It would stop at the box and ask.

**A perfect world model knows how to open every panel and still doesn't know which key opens this one.**

A robotics engineer would answer that asking is the solution. Give the robot an email account, let it ask once and remember the answer, and knowing a site becomes a one-time cost. But that assumes the answers exist, that asking is cheap, and that the robot comes back often enough to repay the effort. At most of the sites we work at, none of the three holds. Some answers don't exist until someone works them out, and most boxes are opened a few times a year.

Asking also has a price. Someone usually answers, but each question costs a wait, and an owner asked too often starts to doubt that whoever was sent knows the job. A technician gets to ask only the questions that truly need asking, and a robot, which the owner trusts less, will get fewer.

And even a robot that knows most of a site still has to ask often, because small gaps add up. A robot that knows ninety-five in a hundred of a site's facts sounds well prepared. But a visit has perhaps thirty steps, each depending on one of those facts, and the chance of getting through all thirty with nothing missing is about one in five. On four visits in five, even that robot has to stop and ask.

![Five rows of thirty small key tags, one row per visit, each running to a small steel box. In four rows one tag is missing, marked in rust with a question mark, and the rest of the row is faint; only one row reaches its box, with a check.](05-four-visits-in-five.svg)

A better model can raise that ninety-five, but only for the facts it can find by looking or trying. For the facts it has to be told, such as which key fits this box, the number stays where it is however good the model gets. A better robot still stops at the box. Only an answer that arrives before the robot does stops the questions.

## Why the home robots don't carry over

Anyone who has watched the recent home-robot videos will object here. Those robots walk into homes they have never seen and get to work, and nobody hands them a written account of the kitchen. If a model can tidy a stranger's kitchen, why can't it open a stranger's box? The answer matters, because those videos are what most people use to judge how close robots are to industrial work. Homes are forgiving in ways that industrial sites are not.

In a home, the facts can be guessed. Plates go near the sink in nearly every kitchen, so a hundred homes teach a model a great deal about the next one. A wrong guess means refolding a towel, and the owner is in the next room to correct it. At an industrial site, the same makers' equipment turns up everywhere, but each installation's keys, accounts and rules are its own. A wrong guess can lock an account or damage an instrument, and whoever knows the answer is a drive away, if anyone knows at all.

![On the left, four alike kitchen counters each have plates in a rack beside the sink; the fourth is drawn dashed and gets its plates in the same place by guessing, with a tick. On the right, four identical steel roadside boxes each have a differently shaped keyhole, the last one in rust with a question mark, and a long road leads from it to a small office far off.](06-guessable-and-not.svg)

The robots already working at industrial sites show what it takes instead. On offshore oil platforms, inspection robots built by ExRobotics ran mostly without remote help only after people had spent months fitting them to each platform, from docking stations and ramps to the inspection points the operators chose. Rounds twice a day repay that effort. A roadside box sees a handful of visits a year, and no robot company can afford to learn sites like that one by one.

So the home videos are real progress, but they measure the wrong thing for this work. They show that a robot can do a job in a place whose facts it can guess. At an industrial site, the facts have to come from someone who has been told, and no laboratory can supply them. For anyone investing in robots, that moves the scarce input away from the robot itself, to whoever already knows each site and has the owner's permission to be there.

## Trust comes before the machine

Suppose every fact about a site were written down. The robot would still need the owner to hand it the keys, and owners hand keys to people they can hold to account.

We have seen this even with people. The law asks for a second person only for named dangers, such as confined spaces short of oxygen or work on live electrical lines. Yet owners have asked us to send two people where the law asks for one, and some let in only named technicians carrying identity cards they issue themselves. The owner is buying accountability, a named person who answers for what happens on its site, and a second person to watch.

A machine can't answer for itself. Someone has to answer for it, and until an owner has seen that arrangement work on its own site, it will want a person there watching. So a machine will earn trust the way a new technician does, paired and checked, one site at a time. That takes visits. An oil platform gets more of them in a week than most of our sites get in a year.

**An owner that won't let one trusted person work alone will not let a machine work alone.**

![At the open gate of a fenced site, the owner hands a ring of keys to a technician who wears the owner's identity card on a lanyard, drawn in rust, while a second technician stands beside and watches. Further off outside the fence, a smooth humanoid robot holds out an open, empty hand and waits.](07-keys-to-a-named-person.svg)

Permission is also local, and mostly unwritten. National rules in Japan have let drones help inspect bridges and tunnels since 2019, yet each owner decides for its own site, and we have seen an approval for drones withdrawn at the last minute. Decisions like that appear in no public document. Anyone forecasting when robots will arrive from regulations and demonstrations is reading the wrong signal. The real one is site by site, in whether owners let the machine through.

![A drone flies out through a broad open gateway marked 2019 and down to a row of five small site gates, some open and some shut. At one, the gate swings shut just in front of the drone, and a crossed-out approval slip lies on the ground.](08-site-by-site.svg)

## Where the first machines belong

If knowledge and trust decide who does the work, the first machines worth building are the ones that need the least of either, doing the work people least need to do. In inspection that work is driving and climbing. Driving takes most of the hours. On one of our rounds, about two of every three planned hours went on the road. Climbing carries most of the danger, since many instruments sit on poles, walls and roofs, and keeping them working means a ladder or a boom lift to wipe a lens or tighten a fitting. Falls are the commonest cause of death at work in Japan, and road accidents come second. Both happen in the parts of the job that need no expertise.

![A long road winds from the left across two-thirds of the picture, with a small van on it, to a tall pole where a worker is halfway up a ladder. The road and the ladder are marked; the expert check at the instrument on top is small.](09-hours-and-danger.svg)

These jobs also need few of the facts that stop a perfect robot. The way up a pole can be seen, and the road between two stations is on a map. Wiping a lens or driving a route waits on almost nothing the owner has to say. They also need the least trust. The owner can check a clean lens from the ground, and a mistake costs a smudge rather than a lost record, so this is where an owner can afford to start trusting a machine. Even here it moves slowly. The drone approval we lost was for exactly this kind of work.

## A lift with nobody in the bucket

The argument so far says that, for a long time yet, the facts of a site and the owner's trust will stay with people. The first robot worth building is the one designed around that, and climbing is where we have started. Today, when a camera on a pole needs cleaning, a worker rides up in the bucket of a boom lift, a cherry picker in British English. On one of our contracts, seven sites need lifting equipment just to reach the cameras. We have designed a robot that takes the person out of the bucket. A wheeled boom lift raises a platform with two arms to the equipment, and an operator on the ground works the arms through cameras. So far it exists only in simulation, modelled against the tasks on our own poles, and a prototype is next.

The tasks at the top are small ones. Clean a lens or a dome with a blower, a brush and a cloth. Unlock a control box with a key. Re-seat a network cable and check the power running through it, re-plug a power lead, and open the cover of a rain gauge without catching the cables around it. Each is simple by hand. The design work is doing them through cameras, with the view partly blocked, and that is what the simulation tests.

![A wheeled boom lift in the snow raises a platform with two robot arms and a camera to the top of a pole. One arm brushes a camera dome, the other turns a key in a control box, and the bucket where a worker once stood is drawn as an empty outline. On the ground an operator works the arms from a console with two screens, holding the ring of keys.](10-nobody-in-the-bucket.svg)

None of it needs the intelligence this essay has spent so long granting. The arms are remote-controlled, so the skill is the operator's, and so are the site's facts. One of the jobs is unlocking a box with a key, and the person at the controls knows which key, or asks, as our technician did. A remote arm doesn't solve the knowledge problem. It leaves the knowing with a person, which is where the argument says it will stay for now, and moves only their hands to the top of the pole.

It also asks for a smaller step of trust than a robot that works alone. The owner still admits a named crew and a lift, and a person still answers for every movement of the arms. What changes is that a machine does what the person in the bucket used to do, under that person's control. That is still the owner's decision, and we have seen owners refuse drones. But a lift that stays on the ground can't lose its link and drift over a road, and owners can allow it one site at a time.

Railways are already there on their own lines. Since July 2024, JR West, one of Japan's largest railways, has used a two-armed robot on the boom of a road-rail vehicle to paint the supports of overhead power lines and cut back trees, worked from an operator's cabin on the vehicle. This autumn it added a single arm on the platform of an aerial work vehicle. A railway can justify machines like these for one large network of its own. Water-facility equipment is small and spread over many sites, which suits a contractor that already visits them. That is why we designed one.

## What a remote arm opens up

Picture the same kind of pole in a winter like this one. The lift stands in the snow at its foot, and the arms rise to the camera at the top. The person who once rode up in the bucket, with the wind on them and the drop below, is on the ground now, watching the lens through the arm's own cameras as it is wiped clean. Nobody on the ground can fall from that pole. Where the link is good and the owner allows it, the person at the controls need not even be the one who drove there, and the few people who really know the work can spend their days on poles rather than on roads.

Every one of those sessions leaves something behind. The machine has watched a person do the work, motion by motion, and some motions, like the wipe across a lens, come round on every visit. In time the machine can make them itself while someone watches, the way a new technician is watched. The owner, meanwhile, has seen the arm at its own pole, visit after visit. Knowledge of the site and trust in the machine grow together, a little with each visit, in the hands of whoever keeps coming back.

That is how I expect robots to reach sites like ours, slowly and from the ground up. A humanoid doing the expert check comes much later. Before it come years of arms on poles and drones overhead, and then the structures themselves, the bridges and dam walls, which we plan to start maintaining within three to five years.

Go back to the station in the snow, and to the box that wouldn't open. A perfect robot would have stood there too, with the same ring of wrong keys, and sent the same email into the same hour of waiting. The first machine to open a box like that will be an arm with a person behind it, someone who knows which key because, one afternoon, somebody went and found it. The robot that opens it alone will come later, and its hands will be the easy part. Even then it will have to ask which key fits, and the owner will have to trust it with the ring.

![The same snowy weather station and steel box as in the first figure, its door now open, with a robot arm reaching in from a boom lift to turn the right key in the lock. On the ground an operator at a small console holds the ring with that key tagged, and far off along the road a dashed humanoid robot walks toward the station.](11-a-person-behind-the-arm.svg)
