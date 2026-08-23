/* Read-aloud scripts, part 1 of 2. Turns labelled YOU are highlighted. */

const SCRIPTS_1 = [

{ title:"The daily standup", setting:"Three people. Your turn is second. Read all three parts aloud, then cover your lines and improvise them.",
  turns:[
    ["Lead","Morning, everyone. Priya, do you want to start?"],
    ["Priya","Sure. Yesterday I closed the two UI bugs. Today I'm on the settings page. No blockers."],
    ["YOU","Thanks Priya. So yesterday I finished the retry logic for failed payments and got it merged. Today I'm picking up the webhook validation."],
    ["Lead","How's that looking, time-wise?"],
    ["YOU","I'd say two days, assuming the staging environment is stable. It wasn't yesterday."],
    ["Lead","Noted. Anything blocking you?"],
    ["YOU","One thing — I still don't have access to the staging logs. Could someone sort that out today?"],
    ["Lead","I'll do it after this. Thanks."],
    ["YOU","Great, that's everything from me."]
  ]},

{ title:"Pushing back on a decision", setting:"Your tech lead proposes something you think is a mistake. Disagree clearly without being blunt.",
  turns:[
    ["Lead","I think we should just query the database directly from the frontend. It's faster to build."],
    ["YOU","I see the appeal — it would definitely be quicker. My only concern is that we'd be exposing the schema."],
    ["Lead","It's an internal tool, so the risk is pretty low."],
    ["YOU","Fair enough. I'd still push back slightly, though — internal tools have a habit of becoming external ones."],
    ["Lead","That's true. What would you suggest instead?"],
    ["YOU","Could we put a thin API layer in front of it? Maybe half a day extra, and it saves us a rewrite later."],
    ["Lead","Half a day is acceptable. Let's do that."],
    ["YOU","Perfect. I'll get that started this afternoon."]
  ]},

{ title:"Explaining a delay", setting:"You're going to miss the deadline. Tell them early, in plain language, with a proposal.",
  turns:[
    ["Manager","How are we looking for Friday?"],
    ["YOU","I want to be upfront — I don't think we'll make Friday. I'm going to be about two days behind."],
    ["Manager","What happened?"],
    ["YOU","The data migration was more complicated than I estimated. There were around four thousand records in an old format that nobody had documented."],
    ["Manager","Okay. What do you need?"],
    ["YOU","Two options. Either we push to Tuesday, or I drop the reporting screen and we hit Friday with the core flow only."],
    ["Manager","Which would you recommend?"],
    ["YOU","I'd push to Tuesday. The reporting screen is the part users actually asked for."],
    ["Manager","Let's do that. Thanks for flagging it early."]
  ]},

{ title:"A customer call goes wrong", setting:"There was an outage. The customer is unhappy. Stay calm, be specific, close with actions.",
  turns:[
    ["Customer","We were down for three hours yesterday. That's not acceptable."],
    ["YOU","You're right, and I'm sorry. Let me walk you through exactly what happened."],
    ["Customer","Please do."],
    ["YOU","A configuration change went out at around two o'clock that caused charging sessions to time out. We caught it within forty minutes and rolled it back."],
    ["Customer","Why did it take three hours to come back, then?"],
    ["YOU","The rollback was quick, but the queue had built up behind it and took a while to clear. That's the part we hadn't planned for."],
    ["Customer","So what changes?"],
    ["YOU","Three things. We're adding an alert on queue depth, config changes now go out to ten percent first, and I'll send you a written summary by tomorrow morning."],
    ["Customer","Alright. I'll look out for that."],
    ["YOU","Thank you for being direct with me. It's genuinely useful."]
  ]},

{ title:"The interview answer", setting:"A hiring manager asks the question everybody fumbles. Structure: situation, action, result.",
  turns:[
    ["Interviewer","Tell me about a difficult technical problem you solved."],
    ["YOU","Sure. Let me give you the context first, then what I did."],
    ["YOU","We had payment failures spiking to about eight percent, and nobody could reproduce it locally."],
    ["Interviewer","How did you approach it?"],
    ["YOU","I started by adding structured logging around every step of the payment flow, because we were essentially guessing at that point."],
    ["YOU","Within two days the pattern was obvious — the failures all came from one provider, and only during their maintenance window."],
    ["Interviewer","And the fix?"],
    ["YOU","I built a retry queue with exponential backoff. Failures dropped from eight percent to under one."],
    ["Interviewer","What would you do differently?"],
    ["YOU","I'd have added the logging much earlier. We lost about a week debugging without data, and that's the lesson I took from it."]
  ]},

{ title:"Asking for help", setting:"You've been stuck for an hour. Ask well: say what you tried, and make it easy to help you.",
  turns:[
    ["YOU","Ravi, do you have a minute? I'm stuck on something."],
    ["Ravi","Sure, what's up?"],
    ["YOU","The deploy keeps failing at the migration step. I've tried rerunning it and clearing the cache — neither helped."],
    ["Ravi","Which environment?"],
    ["YOU","Staging. It works fine locally, which is the confusing part."],
    ["Ravi","Have you checked whether the migration lock is still held?"],
    ["YOU","I haven't — I didn't know that was a thing. How do I check?"],
    ["Ravi","There's a table called schema_lock. If a run crashed, the row stays."],
    ["YOU","That would explain it. Let me look. Thanks — that's saved me an afternoon."],
    ["Ravi","No problem. Shout if it's still stuck."]
  ]},

{ title:"The one-to-one", setting:"Your manager asks a broad question. Answer with specifics and a number.",
  turns:[
    ["Manager","How's the last month been?"],
    ["YOU","Good, mostly. The main thing I finished was the payments refactor — it cut our error rate roughly in half."],
    ["Manager","That's great. Anything not going well?"],
    ["YOU","Honestly, I'm stretched a bit thin. I'm on three things and doing none of them properly."],
    ["Manager","Which would you drop?"],
    ["YOU","I'd drop the dashboard work. It's the least urgent and someone else could pick it up."],
    ["Manager","Let's do that. Anything else?"],
    ["YOU","Yes — I'd like to take on more architecture work. What would you need to see from me to make that happen?"],
    ["Manager","Lead the design review for the next big feature and we'll go from there."],
    ["YOU","That works. I'll put my hand up for the billing one."]
  ]},

{ title:"Saying no to extra work", setting:"Someone asks for something you don't have capacity for. Don't just refuse — make them choose.",
  turns:[
    ["Colleague","Any chance you could take the analytics ticket this sprint?"],
    ["YOU","I'd like to, but I'm fully committed to the migration this sprint."],
    ["Colleague","It's only a couple of days of work."],
    ["YOU","It might be, but the migration will take everything I've got. If analytics goes in, something has to come out."],
    ["Colleague","What would you drop?"],
    ["YOU","That's not really my call — it's a prioritisation question. Could you raise it with Meera?"],
    ["Colleague","Fair. What about next sprint?"],
    ["YOU","Next sprint I could definitely take it. Shall I put my name on it now?"],
    ["Colleague","Yes, do that. Thanks."]
  ]},

{ title:"Presenting a demo", setting:"Ten minutes in front of people more senior than you. Announce your structure, then follow it.",
  turns:[
    ["YOU","Thanks everyone. I'll take about eight minutes and leave time for questions at the end."],
    ["YOU","Three things: what the problem was, what we built, and what the numbers look like."],
    ["YOU","The problem was that eight percent of payments were failing silently. Users saw a spinner and gave up."],
    ["YOU","Can everyone see my screen? Right — this is the old flow, and this is the new one."],
    ["Director","How long does the retry take?"],
    ["YOU","Good question. First retry is immediate, then it backs off — one second, four, sixteen."],
    ["Director","And if all of them fail?"],
    ["YOU","Then we email the user and flag it for support. That's the part I'd like feedback on, actually."],
    ["YOU","To summarise: failures are under one percent, and support tickets dropped by about a third."],
    ["YOU","That's everything. Happy to take questions in any order."]
  ]},

{ title:"During an incident", setting:"Production is down. Short factual sentences. Say when your next update will be.",
  turns:[
    ["Lead","What are we seeing?"],
    ["YOU","Payments are failing for about ten percent of users. It started at fourteen twenty."],
    ["Lead","Cause?"],
    ["YOU","Not confirmed yet. The timing lines up with the config deploy, but I haven't proved it."],
    ["Lead","What's your plan?"],
    ["YOU","I'm going to roll back the config. That should tell us within five minutes. Any objections?"],
    ["Lead","Go ahead."],
    ["YOU","Rolling back now. I'll update in ten minutes either way."],
    ["Lead","Do you need anyone else?"],
    ["YOU","Yes — could someone take customer comms? I want to stay on the debugging."]
  ]},

{ title:"Clarifying a vague request", setting:"You've been asked for something unclear. Do not start work — ask first.",
  turns:[
    ["Stakeholder","Can you build us a dashboard for the charging data?"],
    ["YOU","Happy to. Can I ask a few questions first so I build the right thing?"],
    ["Stakeholder","Of course."],
    ["YOU","Who's going to use it, and what decision are they making with it?"],
    ["Stakeholder","The ops team, mainly. They want to spot stations that are down."],
    ["YOU","That's useful. So it's really an alerting problem more than a dashboard problem?"],
    ["Stakeholder","I suppose it is, yes."],
    ["YOU","Then we might get you most of the value in two days instead of two weeks. Can I come back tomorrow with a proposal?"],
    ["Stakeholder","That would be great."],
    ["YOU","Perfect. Just to confirm: ops team, spotting outages, and speed matters more than looking pretty."]
  ]},

{ title:"Code review conversation", setting:"Your reviewer has left a comment you disagree with. Discuss it without defensiveness.",
  turns:[
    ["Reviewer","I've left a few comments. The main one is on the error handling."],
    ["YOU","I saw that. You'd rather I threw than returned null?"],
    ["Reviewer","Yes. Silent nulls are how we got the last outage."],
    ["YOU","That's a fair point. My worry is that it changes the contract for the three callers."],
    ["Reviewer","How much work is that?"],
    ["YOU","Maybe an hour. Not much, I just wanted to flag it rather than do it silently."],
    ["Reviewer","Let's do it properly then."],
    ["YOU","Agreed. I'll update all three and add a test for the throwing case."],
    ["Reviewer","Great. The rest looked good, by the way."],
    ["YOU","Thanks — and good catch on the null thing."]
  ]},

{ title:"Onboarding call", setting:"You're explaining your system to someone who joined yesterday.",
  turns:[
    ["New joiner","I've read the docs but I'm still lost."],
    ["YOU","That's completely normal — the docs are out of date in places. Let me give you the map instead."],
    ["YOU","There are four services. You'll only need two of them this month, so ignore the other two."],
    ["New joiner","Which two?"],
    ["YOU","Payments and the webhook handler. Everything else is somebody else's problem for now."],
    ["New joiner","What about the naming? Nothing matches."],
    ["YOU","Honestly, that's historical and it doesn't make sense. Don't try to work it out — just ask."],
    ["New joiner","Good to know."],
    ["YOU","Your first ticket is deliberately tiny. The point is getting a deploy through, not the code."],
    ["YOU","And the rule is: if you're stuck for thirty minutes, ask. Nobody minds."]
  ]},

{ title:"Negotiating a deadline", setting:"The date is unrealistic. Offer options rather than resistance.",
  turns:[
    ["Manager","Can we have this live by the fifteenth?"],
    ["YOU","Let me think about that properly rather than guess."],
    ["Manager","Sure."],
    ["YOU","All of it by the fifteenth, no. Two-thirds of it by the fifteenth, yes."],
    ["Manager","Which third would be missing?"],
    ["YOU","The reporting screen and the CSV export. The core booking flow would be live and working."],
    ["Manager","Would that be useful on its own?"],
    ["YOU","I think so. It's what users actually complained about. The reporting is more of an internal nice-to-have."],
    ["Manager","Then let's do that and follow up with reporting in the next sprint."],
    ["YOU","Good. I'll write down what's in and what's out so there's no confusion later."]
  ]},

{ title:"Small talk before a call", setting:"Ninety seconds of nothing. Practise until it's automatic.",
  turns:[
    ["Colleague","Hey — how's your week going?"],
    ["YOU","Busy, but the good kind of busy. We've got a release on Friday. How about you?"],
    ["Colleague","Same, honestly. I've barely left this chair."],
    ["YOU","I know that feeling. Did you get away at all over the holiday?"],
    ["Colleague","A few days with family. Not enough."],
    ["YOU","It never is. Where are you based, actually? I've never asked."],
    ["Colleague","Berlin. Though I'm in Munich this week."],
    ["YOU","Nice. I've never been — it's on the list."],
    ["Colleague","You should. Anyway, shall we get started?"],
    ["YOU","Yes, let's. I'll share my screen."]
  ]}

];
