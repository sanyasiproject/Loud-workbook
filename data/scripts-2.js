/* Read-aloud scripts, part 2 of 2. */

const SCRIPTS_2 = [

{ title:"Sprint planning", setting:"Estimating in front of the team. Say the uncomfortable thing.",
  turns:[
    ["Lead","That's everything on the board. Are we happy to commit?"],
    ["YOU","Can I raise something? We're committing to more than we finished last sprint."],
    ["Lead","We did lose two days to the incident."],
    ["YOU","True. But we've said that for three sprints now, and the incidents keep coming."],
    ["Lead","What would you take out?"],
    ["YOU","The analytics ticket. It's the least urgent and the estimate is the shakiest."],
    ["Priya","I'd agree with that."],
    ["YOU","And on the migration — that estimate assumes the API is stable. It hasn't been this month."],
    ["Lead","Fair. Let's drop analytics and flag the migration as at-risk."],
    ["YOU","That feels realistic. I'm happy to commit to that."]
  ]},

{ title:"Giving difficult feedback", setting:"A colleague keeps missing handovers. Behaviour, then effect, then a request.",
  turns:[
    ["YOU","Do you have ten minutes? I'd like to raise something."],
    ["Colleague","Sure, what's up?"],
    ["YOU","This is a bit awkward, so I'll just say it. The last two handovers came through with no notes."],
    ["Colleague","Ah. Things were pretty rushed."],
    ["YOU","I understand. The effect on my side was that I spent about half a day reading code to work out where you'd got to."],
    ["Colleague","I hadn't realised it cost you that much."],
    ["YOU","That's why I wanted to say it rather than let it build up."],
    ["Colleague","Fair enough. What would help?"],
    ["YOU","Honestly, three bullet points would do it. Done, in progress, not started."],
    ["Colleague","I can do that. Sorry."],
    ["YOU","No need to apologise — thanks for taking it well."]
  ]},

{ title:"Receiving criticism", setting:"Your manager says something that stings. Do not defend. Ask for specifics.",
  turns:[
    ["Manager","I've had some feedback that you can be hard to reach during incidents."],
    ["YOU","Thanks for telling me. Can you give me a specific example?"],
    ["Manager","Last Tuesday. Two people messaged you and got nothing for an hour."],
    ["YOU","I remember. I was heads-down in the logs and I'd muted everything."],
    ["Manager","That's the pattern people are describing."],
    ["YOU","That's fair. I hadn't seen it from their side — I thought I was being useful by focusing."],
    ["Manager","Both can be true."],
    ["YOU","What would good have looked like there?"],
    ["Manager","A one-line update every fifteen minutes, even if it says nothing has changed."],
    ["YOU","That's actionable, thank you. Can we check in on it in a month?"]
  ]},

{ title:"Explaining to a non-technical person", setting:"Your relative asks what you do. No jargon at all.",
  turns:[
    ["Aunt","So what is it you actually do?"],
    ["YOU","I write the software that runs electric car chargers."],
    ["Aunt","The physical machines?"],
    ["YOU","Not the machines themselves — the part that decides who's allowed to charge and how much they pay."],
    ["Aunt","How does it know?"],
    ["YOU","Think of it like a card machine in a shop. When you plug in, the charger asks our system a question, and we answer yes or no."],
    ["Aunt","And if the internet is down?"],
    ["YOU","Good question. Then the charger has to decide on its own, which is one of the hard parts of my job."],
    ["Aunt","That sounds complicated."],
    ["YOU","It is, honestly. But it's mostly the same problem over and over — making sure the answer is right even when something breaks."]
  ]},

{ title:"The salary conversation", setting:"You want more money. Evidence, then the ask, then silence.",
  turns:[
    ["YOU","I'd like to talk about my compensation."],
    ["Manager","Go on."],
    ["YOU","Over the last year I've taken ownership of the payments service, cut the error rate from eight percent to under one, and onboarded two engineers."],
    ["Manager","All true."],
    ["YOU","I'm also now the person people come to for anything payments-related, which wasn't the case a year ago."],
    ["Manager","So what are you asking for?"],
    ["YOU","I'd like my salary reviewed to reflect that. Based on what I've seen for similar roles, I think there's a meaningful gap."],
    ["Manager","I can't promise anything today."],
    ["YOU","I understand. What I'd like is a clear answer by the end of the month, either way."],
    ["Manager","That's reasonable. Let me take it to HR."],
    ["YOU","Thank you. I'll send you the summary in writing so you have it."]
  ]},

{ title:"Handing over before leave", setting:"You're off for two weeks. Three buckets, one risk, one contact.",
  turns:[
    ["Colleague","So what do I need to know?"],
    ["YOU","Three buckets. Done, in progress, not started. I'll go through each."],
    ["YOU","Done: the retry logic is merged and live. Nothing to do there."],
    ["YOU","In progress: the webhook validation is about half finished, on a branch. Don't merge it — it isn't tested."],
    ["Colleague","And not started?"],
    ["YOU","The CSV export. It's fully specced in the ticket. Only pick it up if you run out of work."],
    ["Colleague","What's most likely to break?"],
    ["YOU","The nightly reconciliation job. If it alerts, the fix is to restart the worker and it'll catch up on its own."],
    ["Colleague","And if that doesn't work?"],
    ["YOU","Then call Ravi — he wrote the original. I'll be reachable for genuine emergencies only."],
    ["Colleague","Understood. Have a good break."]
  ]},

{ title:"Disagreeing with someone senior", setting:"The director is wrong. Say so carefully — and keep your job.",
  turns:[
    ["Director","We should move everything to the new platform this quarter."],
    ["YOU","Can I ask what's driving the timeline?"],
    ["Director","Cost, mainly. The old contract renews in April."],
    ["YOU","That makes sense. I'd like to flag a risk, if that's alright."],
    ["Director","Go ahead."],
    ["YOU","We've migrated two services so far and both took roughly double the estimate. There are nine left."],
    ["Director","So you're saying it can't be done."],
    ["YOU","I'm saying it can't be done safely at that pace. What I think we could do is migrate the four highest-cost services and get most of the saving."],
    ["Director","How much of the saving?"],
    ["YOU","Roughly seventy percent, at maybe a third of the risk. I can put numbers behind that by Thursday."],
    ["Director","Do that. I'd rather see the numbers than argue about it."],
    ["YOU","Thank you — that's exactly how I'd like to settle it."]
  ]},

{ title:"The technical phone screen", setting:"A recruiter's engineer asks you to describe your stack. Structure and pace.",
  turns:[
    ["Interviewer","Tell me about your current architecture."],
    ["YOU","Sure. At a high level there are four services, and I'll focus on the one I own."],
    ["Interviewer","Please."],
    ["YOU","Payments. It's a Go service behind an API gateway, with Postgres for state and a queue for anything asynchronous."],
    ["Interviewer","Why a queue?"],
    ["YOU","Because payment providers time out unpredictably. If we did it synchronously, the user would sit there waiting."],
    ["Interviewer","How do you handle duplicate messages?"],
    ["YOU","Idempotency keys. Every request carries one, and we store the result against it, so a retry returns the original answer instead of charging twice."],
    ["Interviewer","What would you change about it?"],
    ["YOU","The queue consumer is a single service doing four unrelated jobs. I'd split it. It's on my list rather than a regret."],
    ["Interviewer","That's a good answer."],
    ["YOU","Thank you. Happy to go deeper on any part of it."]
  ]},

{ title:"Chasing someone politely", setting:"Third time asking. Stay warm, get firmer, give a deadline.",
  turns:[
    ["YOU","Hi Meera — following up on the schema review. Any update?"],
    ["Meera","Sorry, it's been a week. It's still on my list."],
    ["YOU","No problem. Is there anything I can do to make it quicker?"],
    ["Meera","Not really, I just need to find two hours."],
    ["YOU","Understood. The thing is, it's blocking the migration, and that has a date on it."],
    ["Meera","When do you actually need it?"],
    ["YOU","Thursday, realistically. After that I'd have to start without the review, which I'd rather not do."],
    ["Meera","Let me do it Wednesday morning."],
    ["YOU","That works perfectly. I'll send you the two files that matter so you don't have to read all of it."],
    ["Meera","That would help a lot, thanks."]
  ]},

{ title:"Admitting you broke it", setting:"It was your change. Own it fast and completely.",
  turns:[
    ["Lead","Do we know what caused the outage?"],
    ["YOU","Yes. It was my change — I deployed a config update at two o'clock without the feature flag."],
    ["Lead","Okay."],
    ["YOU","No excuses. I skipped the flag because it was a small change, and it wasn't."],
    ["Lead","What's the impact?"],
    ["YOU","Around ten percent of sessions for forty minutes. It's fully recovered now."],
    ["Lead","And going forward?"],
    ["YOU","Two things. I've added the flag retroactively, and I'd like to make flags mandatory in the deploy checklist rather than optional."],
    ["Lead","Write that up for the postmortem."],
    ["YOU","Will do. I'll have it to you tomorrow morning."]
  ]},

{ title:"Interviewing someone else", setting:"You're on the other side now. Warm, structured, and listening.",
  turns:[
    ["YOU","Thanks for coming in. I'll take about forty minutes and leave time for your questions."],
    ["Candidate","Sounds good."],
    ["YOU","Let's start broad. Walk me through a project you're proud of."],
    ["Candidate","I rebuilt our notification system last year."],
    ["YOU","What made it worth rebuilding?"],
    ["Candidate","It was sending duplicates, sometimes five or six times."],
    ["YOU","How did you approach it?"],
    ["Candidate","I added deduplication at the queue level."],
    ["YOU","What was the hardest part of that?","Follow the interesting thread rather than moving to your next scripted question."],
    ["Candidate","Making it work across two data centres."],
    ["YOU","Tell me more about that. What did you try first?"]
  ]},

{ title:"Explaining a trade-off", setting:"Two options, no perfect answer. Lay them out and recommend one.",
  turns:[
    ["Manager","Which approach are we going with?"],
    ["YOU","There are two, and they trade off against each other. Let me lay them both out."],
    ["YOU","Option one is caching. Two days of work, cuts latency by about eighty percent, but data can be up to a minute stale."],
    ["YOU","Option two is optimising the query. About a week, no staleness, but only gets us maybe half the improvement."],
    ["Manager","Which do you prefer?"],
    ["YOU","Option one, for now. A minute of staleness doesn't matter for this screen, and it buys us time."],
    ["Manager","What's the risk?"],
    ["YOU","That we forget it's a workaround. So I'd add a ticket for the query work in the same sprint we ship the cache."],
    ["Manager","Good. Let's do that."],
    ["YOU","I'll write both options in the doc so the reasoning is on record."]
  ]},

{ title:"When you don't know the answer", setting:"Live, in front of people. Handle it without bluffing.",
  turns:[
    ["Director","What's our current cost per charging session?"],
    ["YOU","Honestly, I don't have that number in front of me."],
    ["Director","Roughly?"],
    ["YOU","I'd rather not guess on a cost figure — if I'm out by a factor of two it changes the decision."],
    ["Director","Fair."],
    ["YOU","What I can tell you is that infrastructure is a small fraction of it. Most of the cost is the payment provider fee."],
    ["Director","That's useful in itself."],
    ["YOU","I'll get you the exact number by end of day and send it round."],
    ["Director","Thanks."],
    ["YOU","And if it's useful, I can break it down per provider — that's where the variation is."]
  ]},

{ title:"The customer demo", setting:"Showing unfinished work to someone paying for it. Set expectations first.",
  turns:[
    ["YOU","Thanks for making the time. Before I share my screen — just to set expectations, this is a first look."],
    ["Customer","Understood."],
    ["YOU","Some of it is real and some is placeholder. I'll tell you which as we go."],
    ["Customer","That's helpful, thank you."],
    ["YOU","So this is the booking flow, and this part is fully working — you can do this today."],
    ["Customer","What about the pricing panel?"],
    ["YOU","That's placeholder. The numbers are made up. The layout is real."],
    ["Customer","Can we change the layout?"],
    ["YOU","Absolutely — that's exactly what I was hoping you'd say. What would you change?"],
    ["Customer","I'd want the total much bigger."],
    ["YOU","Noted, that's an easy one. Anything else while we're here?"]
  ]},

{ title:"Resigning", setting:"Twenty minutes. Short, warm, and final.",
  turns:[
    ["YOU","Thanks for making time. I wanted to tell you in person — I've decided to move on."],
    ["Manager","Oh. That's a surprise."],
    ["YOU","My last day would be the thirtieth, which is a month from Friday."],
    ["Manager","Can I ask why?"],
    ["YOU","It's not any one thing. I've been here two years, I've learned a lot, and it feels like the right time."],
    ["Manager","Is it money? We could look at that."],
    ["YOU","I appreciate that, genuinely. But my decision is made."],
    ["Manager","Okay. I'm sorry to hear it."],
    ["YOU","I want to make the handover as clean as possible. Who would you like me to hand payments to?"],
    ["Manager","Let me think about that."],
    ["YOU","Of course. And thank you — I've really enjoyed working with you."]
  ]}

];

/* Everything the app reads. */
const SCRIPTS = SCRIPTS_1.concat(SCRIPTS_2);
