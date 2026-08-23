/* Phrasebook, part 1 of 2. Each line: [sentence, note] — note may be "". */

const PHRASES_1 = [

{ cat:"Standup", when:"When it's your turn and you have twenty seconds.",
  lines:[
    ["Yesterday I finished the payment retry logic. Today I'm picking up the webhook validation. No blockers.","The three-part template: done / doing / blocked. Use it every day."],
    ["I'm still on the same task — it turned out bigger than I estimated.",""],
    ["I'm blocked on the staging credentials. Ravi, could we sort that out after this?","Name the person and propose the fix, don't just announce the blocker."],
    ["Nothing from me today, everything's on track.",""],
    ["I'd like to flag something after standup — it needs more than a minute.","Protects the meeting and sounds senior."],
    ["I'll be about a day behind on this. I'll keep you posted.",""],
    ["I'm carrying over yesterday's task. Should be done by lunch.",""],
    ["My PR is in review — Priya, any chance you could take a look today?",""],
    ["Quick one: is staging back up? I couldn't deploy last night.",""],
    ["I picked up the on-call ticket. Nothing serious, just noisy alerts.",""],
    ["I finished early, so I've got capacity if anyone needs a hand.","Offering capacity is noticed far more than you think."],
    ["Same as yesterday — still working through the migration.",""]
  ]},

{ cat:"When you didn't follow", when:"The most valuable set on this page. Never nod through something you missed.",
  lines:[
    ["Sorry, could you say that again?","Neutral and completely normal. Nobody thinks anything of it."],
    ["I didn't quite catch that last part.",""],
    ["Just so I'm clear — you want me to do X before Y, is that right?","Repeating it back is the strongest move: it proves you listened and catches errors."],
    ["Could you give me an example of that?","Buys you thirty seconds and usually clears it up completely."],
    ["What do you mean by 'flaky' here?",""],
    ["Let me make sure I've understood. You're saying the issue is on our side?",""],
    ["Could you drop that in the chat? I want to get the exact name.",""],
    ["Sorry, you cut out — from 'the migration' onwards.","Blame the connection. Always available, always accepted."],
    ["I'm not following. Could you take it from the top?",""],
    ["Can I just check I've got the right end of this?",""],
    ["Bear with me — I want to write that down.","Buys time and looks conscientious."],
    ["Slow me down a second. Which service are we talking about?",""]
  ]},

{ cat:"Buying time", when:"When you're asked something and your brain is still loading.",
  lines:[
    ["That's a good question — let me think for a second.","Completely acceptable. Silence with a reason is confident; silence without one is awkward."],
    ["Off the top of my head, I'd say around two days — but let me check and confirm.",""],
    ["I'm not sure, but I can find out and get back to you by this evening.","Never guess. This answer is always respected."],
    ["Can I come back to you on that after the call?",""],
    ["Let me pull it up so I don't give you the wrong number.",""],
    ["Give me a second to find the right words.","Honest and disarming. Native speakers say this too."],
    ["Let me think about how best to explain this.",""],
    ["I want to give you a proper answer rather than a quick one.",""],
    ["I'd need to look at the code before I commit to that.",""],
    ["Two things come to mind. Let me start with the first.","Committing to a number buys you the time to think of the second."],
    ["Hold that thought — I want to check something first.",""],
    ["Honestly, I don't know. Let me find out today.","Said plainly, this builds more trust than any guess."]
  ]},

{ cat:"Estimates and delays", when:"Where careful language protects you most.",
  lines:[
    ["Realistically, I'd say three days, assuming the API is ready.","'Assuming X' is the professional way to attach a condition to a promise."],
    ["That's a rough estimate — I'll firm it up once I've looked at the code.",""],
    ["I'm going to be a day late on this. I hit an issue with the migration.","Say it early, say it plainly, no long apology."],
    ["I've run into a blocker, so the timeline's slipped. Here's where I am and what I need.",""],
    ["I'd rather give you a proper number tomorrow than a wrong one now.",""],
    ["To hit Friday, I'd need to drop the reporting piece. Which would you prefer?","Turns a delay into a decision for them. Very strong move."],
    ["Barring surprises, Thursday.",""],
    ["I've padded that by a day, because the last migration took twice as long.","Showing your reasoning makes the estimate credible."],
    ["Two days for the happy path, four if we handle the edge cases properly.",""],
    ["I want to be upfront: I don't think this is a one-sprint job.",""],
    ["It's about eighty percent done, but the last twenty is the hard part.","Honest and universally understood."],
    ["Can I give you a firmer answer after I've spiked it for a day?",""]
  ]},

{ cat:"Disagreeing", when:"You need to push back without sounding rude — English does this with softeners.",
  lines:[
    ["I see what you mean, but I'd be a bit worried about the load on the database.","Acknowledge, then object. This structure is the standard."],
    ["That could work. My only concern is the timeline.",""],
    ["I'd push back on that slightly — we tried something similar last quarter and it got complicated.",""],
    ["Can I offer a different angle on this?",""],
    ["I'm not convinced that solves the root cause. Could we look at it from the API side?",""],
    ["Fair enough — I'll go with that, but let's keep an eye on the memory usage.","How to concede gracefully while noting the risk."],
    ["I take your point. The bit I'm stuck on is what happens under load.",""],
    ["Help me understand the reasoning — I might be missing something.","Disagreement disguised as curiosity. Extremely effective."],
    ["I'd rather we did it properly now than twice later.",""],
    ["Let me play devil's advocate for a second.",""],
    ["I see it differently, but it's your call and I'll support it.","How to lose an argument well. People remember this."],
    ["Can we park this and decide once we've seen the numbers?",""]
  ]},

{ cat:"Code review", when:"Comments that read as helpful rather than harsh.",
  lines:[
    ["Nice — this is much cleaner than the old version.","Lead with something real. It costs nothing."],
    ["Small thing: could we pull this out into a helper?",""],
    ["I might be missing something, but what happens if the list is empty here?","Softens a genuine bug report so nobody gets defensive."],
    ["Worth adding a test for the failure case?",""],
    ["Not blocking, just a thought — would a map be faster here?","'Not blocking' tells them they can merge. Very useful."],
    ["Could you walk me through this bit? I'm not following the logic.",""],
    ["Nit: extra blank line. Ignore if you disagree.",""],
    ["Good catch on the null check — I'd have missed that.",""],
    ["This duplicates the logic in the parser. Worth sharing it?",""],
    ["Could we add a comment explaining why, rather than what?",""],
    ["I'd be happier if this were behind a feature flag.",""],
    ["Approving with one small comment — up to you whether to act on it.","Unblocks the author while still saying your piece."]
  ]},

{ cat:"Explaining something technical", when:"When you know the answer but the sentence won't come out.",
  lines:[
    ["Let me start with the high level, then go into the detail.","Announcing your structure buys you time to build it."],
    ["There are basically three parts to this.","Commit to a number and your brain fills in the slots."],
    ["The short answer is yes. The longer answer is that it depends on the config.",""],
    ["Think of it like a queue — requests come in one end and get processed in order.","Analogies rescue you when the precise word is missing."],
    ["I'll skip the internals for now. Stop me if you want more detail.",""],
    ["Does that make sense so far?","Checkpoint. Also gives you a breath."],
    ["In a nutshell, the cache was serving stale data.",""],
    ["To put it another way — we're doing the same work twice.",""],
    ["The important bit is this next part.","Signposting keeps people with you."],
    ["Let me draw it, that'll be faster than explaining.",""],
    ["I'll oversimplify slightly, but the idea is this.",""],
    ["Where would you like me to go deeper?",""]
  ]},

{ cat:"With your manager", when:"One-to-ones, where most people under-sell themselves.",
  lines:[
    ["The main thing I got done this month was the payments refactor. It cut the error rate by about half.","Result, then number. Always attach the number."],
    ["I'd like to take on more of the architecture work. How do I get there?",""],
    ["I'm stretched a bit thin at the moment. Could we look at what to drop?","Better than silently missing deadlines."],
    ["Something I'd like your advice on —",""],
    ["Can I get some feedback on how the last release went from your side?",""],
    ["I want to be upfront: I struggled with that one, and here's what I'd do differently.","Owning a mistake in plain language reads as confidence, not weakness."],
    ["What would you need to see from me to make the case for a promotion?","The single most useful question to ask a manager."],
    ["I'd like more visibility with the wider team. Any suggestions?",""],
    ["That feedback isn't quite actionable for me. Could you give me an example?",""],
    ["Honestly, I've not enjoyed the last month. Can we talk about why?",""],
    ["I'd like to own the billing service end to end.",""],
    ["Where do you think I'm weakest right now?","Hard to ask, enormously valuable."]
  ]},

{ cat:"Client and customer calls", when:"Slower, warmer, and more explicit than internal talk.",
  lines:[
    ["Thanks for making the time today. Shall I run through the agenda?",""],
    ["Just to set expectations — this is a first look, so it's not final.",""],
    ["That's a fair point. Let me take that away and come back to you.","'Take that away' is the standard phrase for an unresolved item."],
    ["I want to make sure we're on the same page before we move on.",""],
    ["So the three actions from this call are — I'll do X, you'll send Y, and we'll meet again on Thursday.","Closing with actions makes you look organised, every single time."],
    ["Apologies for the delay on this. Here's what happened and what we've changed.",""],
    ["I hear you, and you're right to be frustrated.","Acknowledge the feeling before defending anything."],
    ["That shouldn't have happened. Let me explain what did.",""],
    ["I don't have that number in front of me — can I send it this afternoon?",""],
    ["Would it help if I put that in writing?",""],
    ["Before we finish, is there anything we haven't covered?",""],
    ["I'll send a summary within the hour so we've got it in writing.",""]
  ]},

{ cat:"Small talk", when:"The thirty seconds before and after every call. Practise these until they're automatic.",
  lines:[
    ["Hi — how's your week going?",""],
    ["Good, thanks. Busy, but the good kind of busy.","A safe, natural answer to almost any 'how are you'."],
    ["How's the weather over there?",""],
    ["Anyway, shall we get started?","The line that closes small talk and opens the meeting."],
    ["Right — I think that's everything. Thanks, everyone.",""],
    ["Have a good weekend. Catch you Monday.",""],
    ["Did you get a break over the holiday?",""],
    ["Can't complain. Big release on Friday, so a bit hectic.",""],
    ["How long have you been with the company?","Safe, genuinely interesting, opens a real conversation."],
    ["Sorry, I'm two minutes late — back-to-back calls.",""],
    ["Before I forget — could you approve my leave request?",""],
    ["Good to finally put a face to the name.",""]
  ]},

{ cat:"Asking for help", when:"Most people wait too long and then apologise too much.",
  lines:[
    ["Do you have a minute? I'm stuck on something.",""],
    ["When you get a chance, could you take a look at this? No rush.","'No rush' makes people far more willing to help."],
    ["I've been going round in circles on this for an hour. Fresh pair of eyes?","Naming the time you've spent shows you tried first."],
    ["Any chance you could look at this today? It's blocking the release.",""],
    ["I've tried restarting it and clearing the cache. Neither helped.","Always say what you've already tried."],
    ["This is probably obvious, but I can't see it.",""],
    ["Could I run something by you for two minutes?",""],
    ["You know this service better than I do — where would you start?",""],
    ["Sorry to bother you. Quick question about the deploy script.",""],
    ["Thanks, that's exactly what I needed. I owe you one.",""],
    ["I'll figure it out, but if you have a pointer it'd save me an hour.",""],
    ["Is there someone better placed to answer this?",""]
  ]},

{ cat:"Saying no", when:"Saying yes to everything is what gets you overloaded and then blamed.",
  lines:[
    ["I'd love to, but I'm fully booked this sprint.",""],
    ["I can do that, but something would have to give. What should I drop?","Never refuse outright — make them choose."],
    ["Not this sprint, but I could pick it up next.",""],
    ["That's outside my area — Ravi owns that service.",""],
    ["Let me check my capacity and confirm by this afternoon.","Buys you time to say no properly."],
    ["I'm afraid that won't be possible before Friday.",""],
    ["I don't have the context to answer that well. Can I loop in Meera?",""],
    ["Can we revisit this next week when the release is out?",""],
    ["I'd rather do one of these properly than both badly.","Extremely effective, and true."],
    ["Realistically, no. Here's what I could do instead.",""],
    ["That's a yes in principle, but not at this timeline.",""],
    ["I want to say yes, but I'd be setting us both up to fail.",""]
  ]},

{ cat:"During an incident", when:"Short, factual, calm. This is where clear English matters most.",
  lines:[
    ["I'm looking at it now. I'll update in ten minutes.","State the next update time. It stops everyone asking."],
    ["Confirming: payments are failing for about ten percent of users since 14:20.",""],
    ["We've mitigated it by disabling the retry. Root cause still unknown.","Separate mitigation from root cause. Always."],
    ["I'm going to roll back. Any objections in the next thirty seconds?",""],
    ["Can someone take comms while I keep debugging?","Splitting roles is what stops incidents becoming chaos."],
    ["No change from my side. Still investigating.",""],
    ["We're back to normal. I'll write the postmortem tomorrow.",""],
    ["I don't know the cause yet. What I do know is the blast radius.",""],
    ["Stopping deploys until this is resolved.",""],
    ["That's a good theory, but the timing doesn't fit.",""],
    ["Let's not guess — can someone pull the logs from 14:15?",""],
    ["I've been on this three hours. Can someone take over?","Knowing when to hand over is a senior skill."]
  ]},

{ cat:"Sprint planning", when:"Estimating and committing in front of the whole team.",
  lines:[
    ["I'd put that at three points, mainly because of the migration.",""],
    ["That feels bigger than it looks. Can we break it down?",""],
    ["I've not worked in that area — I'd want to pair on it.","Honest, and gets you the help before you need it."],
    ["We're committing to more than we finished last sprint.","Someone has to say it. Let it be you."],
    ["What's the definition of done here?",""],
    ["Is this blocked on anything outside the team?",""],
    ["Can we split this into a spike and then the implementation?",""],
    ["I'd rather commit to three things and finish them.",""],
    ["That estimate assumes the API is stable. It hasn't been.",""],
    ["Who's the second person on this, in case I'm off sick?",""],
    ["I'll take that one — it's close to what I did last month.",""],
    ["Realistically, that's next sprint's work.",""]
  ]},

{ cat:"Onboarding a new person", when:"Explaining your system to someone who knows nothing about it.",
  lines:[
    ["Let me give you the map first, then we'll go into one area.",""],
    ["There are four services. You'll only need two of them this month.","Reducing scope is the kindest thing you can do for a new joiner."],
    ["Stop me any time. There's no such thing as a stupid question here.",""],
    ["The naming is historical and doesn't make sense. Don't try to work it out.",""],
    ["Here's the one document that's actually up to date.",""],
    ["Your first task is deliberately small — just to get a deploy through.",""],
    ["If you're stuck for more than thirty minutes, ask. That's the rule.",""],
    ["I'll pair with you for the first one, then you're on your own.",""],
    ["This part is ugly. We know. It's on the list.",""],
    ["Who to ask: Priya for payments, Ravi for infrastructure, me for anything else.",""],
    ["Don't worry about understanding all of it. Nobody does.",""],
    ["How are you finding it so far? Honestly.",""]
  ]},

{ cat:"Presenting to a group", when:"Demos, brown-bags, showing work to people senior to you.",
  lines:[
    ["I'll take about ten minutes, then leave time for questions.","Setting the shape at the start relaxes everyone, including you."],
    ["Three things I want to cover today.",""],
    ["I'll come back to that at the end if we have time.","How to defer a question without losing your thread."],
    ["This is the before. And this is the after.",""],
    ["The number that matters is this one.",""],
    ["I'll be honest, this part didn't go well.","Admitting one failure makes the rest far more believable."],
    ["Can everyone see my screen?",""],
    ["Let me know if I'm going too fast.",""],
    ["That's a better question than I have an answer for.","Disarming and honest, and it always lands well."],
    ["To summarise: it's faster, it's cheaper, and it's live.",""],
    ["I'll share the slides afterwards so you don't need to take notes.",""],
    ["Any questions? I'll take them in any order.",""]
  ]},

{ cat:"Written messages and email", when:"Slack and email — where your written English is on permanent record.",
  lines:[
    ["Hi Meera — quick question about the billing migration.","Name plus topic in the first line. Skip 'Hope you are doing well'."],
    ["Three things, in order of urgency:",""],
    ["No action needed — just keeping you in the loop.","Tells the reader instantly how much attention to give it."],
    ["Could you confirm by Thursday? After that I'll assume it's approved.",""],
    ["Summary at the top, detail below.",""],
    ["Ignore my last message — I sent the wrong version. Correct one attached.",""],
    ["Following up on this. Any update?",""],
    ["Copying in Ravi, who owns the deploy pipeline.",""],
    ["Short answer: yes. Detail below if you want it.",""],
    ["This is easier on a call. Free at three?","Knowing when to stop typing is a skill."],
    ["Thanks — that's really helpful.",""],
    ["Understood, I'll proceed on that basis.",""]
  ]},

{ cat:"Interviews", when:"Where structure matters more than vocabulary.",
  lines:[
    ["Let me give you the context first, then what I did, then the result.","Say your structure out loud. It makes rambling almost impossible."],
    ["The situation was that payment failures had spiked to eight percent.",""],
    ["I took the lead on the investigation.","Be explicit about your own role. Interviewers can't guess it."],
    ["The impact was that failures dropped from eight percent to under one.",""],
    ["What I'd do differently is add the logging much earlier.",""],
    ["I'm looking for my next challenge, particularly at larger scale.","A neutral, non-negative reason for leaving."],
    ["An area I'm actively working on is delegating more.",""],
    ["I don't have direct experience with that, but here's the closest thing.","Never just say no. Bridge to what you do have."],
    ["Can I take a moment to think about that?",""],
    ["Just to check I've understood the question —",""],
    ["Do you have any questions for me?",""],
    ["What does success look like in this role after six months?","The single best question to ask at the end."]
  ]}

];
