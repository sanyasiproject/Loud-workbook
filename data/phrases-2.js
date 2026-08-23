/* Phrasebook, part 2 of 2. */

const PHRASES_2 = [

{ cat:"Giving feedback to someone", when:"Criticism that lands without damaging the relationship.",
  lines:[
    ["Can I give you some feedback on the demo?","Ask permission first. It changes how it's received entirely."],
    ["The structure was good. The one thing I'd change is the pace.","One thing. Not five."],
    ["I noticed you took all the questions yourself — was that deliberate?","Observation plus question, not accusation."],
    ["This is a small thing, but it comes up often.",""],
    ["What would help me is if you flagged blockers earlier.","Frame it as what you need, not what they did wrong."],
    ["You handled that difficult call really well. Specifically, the part where you paused.","Specific praise is worth ten general compliments."],
    ["How do you think it went?","Ask first. They usually name the problem themselves."],
    ["I'd rather tell you directly than let it build up.",""],
    ["That's just my read — does it match yours?",""],
    ["Nothing to worry about, just something to be aware of.",""],
    ["Would it be useful if I showed you how I'd approach it?",""],
    ["Thanks for taking that well. It's not an easy conversation.",""]
  ]},

{ cat:"Receiving feedback", when:"How you respond determines whether you get feedback again.",
  lines:[
    ["Thanks — that's useful. Can you give me an example?","Never defend first. Ask for specifics."],
    ["That's fair. I hadn't seen it that way.",""],
    ["I'd like to understand this better. What did it look like from your side?",""],
    ["Let me sit with that and come back to you.","Perfectly acceptable, and better than reacting."],
    ["I disagree, but I want to hear more before I say why.",""],
    ["What would 'good' have looked like there?","Turns vague criticism into something you can act on."],
    ["I know. I've been aware of it and here's what I'm doing.",""],
    ["That's hard to hear, but I'm glad you said it.",""],
    ["Can we check in on this again in a month?",""],
    ["Is this a pattern, or a one-off?","Important question. The answers are very different."],
    ["Thanks for being direct with me.",""],
    ["I'll take that on board.",""]
  ]},

{ cat:"Negotiating scope", when:"The conversation that saves you from working weekends.",
  lines:[
    ["I can do all of it by the fifteenth, or two-thirds of it by the eighth.","Two concrete options beats one refusal."],
    ["What's the minimum version that's still useful to you?","The single most valuable scope question."],
    ["Which of these three is genuinely a must-have?",""],
    ["If we drop the reporting screen, Friday is realistic.",""],
    ["That's a new requirement, so it changes the estimate.","Say this calmly, every time. It is not confrontational."],
    ["I'm happy to do that — can we agree what comes out in exchange?",""],
    ["Let's ship the core, see how it's used, then decide.",""],
    ["That's a nice-to-have. Can it go in phase two?",""],
    ["Before we add more, are we agreed the first part is done?",""],
    ["I'd rather deliver something small that works.",""],
    ["Who's the decision-maker on this?",""],
    ["Can we write down what's in and what's out?",""]
  ]},

{ cat:"Talking about your own work", when:"Most engineers describe their work in a way that makes it sound smaller than it was.",
  lines:[
    ["I designed and built the retry system that handles all failed payments.","Own the verb. 'I designed', not 'I was involved in'."],
    ["It processes about forty thousand transactions a day.","Attach a number. Always."],
    ["Before, we lost about eight percent. Now it's under one.",""],
    ["The hard part was making it idempotent under concurrent retries.","Naming the hard part is how you show depth."],
    ["I worked with the payments team, but the design was mine.",""],
    ["It's been in production for six months with no incidents.",""],
    ["I'd describe it as the piece of work I'm most proud of.",""],
    ["Happy to walk you through the architecture if that's useful.",""],
    ["I inherited it in bad shape and it's stable now.",""],
    ["It saved roughly two engineer-days a week of manual work.",""],
    ["I made a mistake in the first version and had to redo it.","Including a failure makes the whole account credible."],
    ["That one was a team effort — Priya did the harder half.","Give credit precisely. It costs you nothing and reads as senior."]
  ]},

{ cat:"Networking and introductions", when:"Conferences, new teams, the first two minutes with a stranger.",
  lines:[
    ["Hi, I'm Sanyasi. I work on payments at Bolt.","Name, then one clause. Don't over-explain."],
    ["Nice to meet you. What brings you here?",""],
    ["What do you work on?",""],
    ["Oh interesting — how does that work?","The four words that keep any conversation alive."],
    ["We do EV charging infrastructure. I'm on the backend side.",""],
    ["How long have you been doing that?",""],
    ["That sounds like a hard problem.",""],
    ["I've not come across that before. Tell me more.",""],
    ["Do you know many people here?","Kind question. Usually the other person is also alone."],
    ["It was good talking to you — I'll find you on LinkedIn.",""],
    ["Sorry, I've forgotten your name.","Everyone does it. Ask early rather than avoiding them all evening."],
    ["I should let you go, but let's talk again.","How to end a conversation politely."]
  ]},

{ cat:"Apologising properly", when:"Over-apologising weakens you. One clean apology is stronger than five.",
  lines:[
    ["Apologies for the delay — here's where things stand.","Apologise once, then move to information."],
    ["That was my mistake. I've fixed it and added a test.","Own it, then state the remedy. Two sentences."],
    ["Sorry, that was unclear of me. Let me try again.",""],
    ["I should have flagged this earlier.",""],
    ["You're right to be frustrated.","Validating the feeling ends most escalations."],
    ["That shouldn't have happened, and here's what changes.",""],
    ["I dropped the ball on this one.",""],
    ["No excuses — I underestimated it.",""],
    ["Thanks for your patience with this.","Better than a fourth apology."],
    ["I'm sorry you had to chase me for it.",""],
    ["Let me make it right. What would help most?",""],
    ["It won't happen again, and here's the specific reason why.","Vague promises are worthless. Name the mechanism."]
  ]},

{ cat:"Asking questions in meetings", when:"The fear of asking a stupid question costs people years of progress.",
  lines:[
    ["Can I ask a basic question?","This framing makes it completely safe. Senior people use it constantly."],
    ["Sorry, what does that acronym stand for?",""],
    ["Who's affected by this?",""],
    ["What problem are we actually solving here?","Often the most valuable question in the room."],
    ["Has anyone tried the simple version first?",""],
    ["What happens if we do nothing?",""],
    ["How will we know if it worked?",""],
    ["Is that a decision or a suggestion?","Removes an enormous amount of ambiguity."],
    ["What's the deadline, and who set it?",""],
    ["I'm probably not the only one who's lost here.","Says it for the whole room. People are grateful."],
    ["Can we come back to that? I want to understand the first part.",""],
    ["What would change your mind?",""]
  ]},

{ cat:"On the phone", when:"Harder than video — no faces, no lips, worse audio.",
  lines:[
    ["Hi, it's Sanyasi from Bolt. Is now a good time?",""],
    ["Sorry, the line's not great. Can you hear me?",""],
    ["Let me repeat that back to make sure I've got it.","Essential on a bad line."],
    ["Could you spell that for me?",""],
    ["That's S for Sierra, R for Romeo.","Spelling with words is standard and expected."],
    ["Can I put you on hold for one minute?",""],
    ["Thanks for waiting.",""],
    ["I'll send that to you in writing so there's no confusion.",""],
    ["Sorry, we're talking over each other — you go.",""],
    ["Just to confirm the number: zero, nine, eight, double four.","'Double four' for repeated digits."],
    ["I'll let you go. Thanks for your time.",""],
    ["Can I call you back in ten minutes?",""]
  ]},

{ cat:"Handing over work", when:"Going on leave, changing teams, or passing something on.",
  lines:[
    ["Here's what's done, what's in progress, and what hasn't started.","Three buckets. Always the same three."],
    ["The one thing that might break is the nightly job.",""],
    ["If that alert fires, the fix is to restart the worker.",""],
    ["Everything is documented here — it's rough but it's accurate.",""],
    ["Ravi has context on the payments side if you get stuck.",""],
    ["I'm off from Friday. Anything you need from me before then?",""],
    ["I'll be reachable for genuine emergencies only.","Setting the boundary in advance is much easier than later."],
    ["Let's do a proper handover call rather than a document.",""],
    ["I've left a few TODO comments where I ran out of time.",""],
    ["The thing I'd prioritise first is the migration.",""],
    ["Ask me anything now — I'd rather answer it today.",""],
    ["Thanks for picking this up.",""]
  ]},

{ cat:"Talking about money and cost", when:"Budgets, pricing, and infrastructure spend.",
  lines:[
    ["That would cost roughly two thousand a month at current volume.",""],
    ["The bigger cost is engineering time, not infrastructure.","Usually true, and usually forgotten."],
    ["It pays for itself in about four months.",""],
    ["Is there budget for this, or do I need to make a case?",""],
    ["We could halve that by moving to reserved instances.",""],
    ["I'd rather spend the money than the two weeks.",""],
    ["What's the ballpark you had in mind?","How to find out their budget without naming yours first."],
    ["That's outside what we can justify right now.",""],
    ["The cost scales with users, not with requests.",""],
    ["I'll put together a proper breakdown.",""],
    ["Cheaper isn't the same as better here.",""],
    ["What's the cost of not doing it?","Reframes the whole conversation."]
  ]},

{ cat:"Remote and async work", when:"Written-first work, across time zones.",
  lines:[
    ["I'm online from nine to six India time.",""],
    ["That's my evening, but I can make it work.",""],
    ["Let's do this async — I'll write it up and you comment.",""],
    ["No need to reply tonight. Tomorrow is fine.","Protects them and models the behaviour you want."],
    ["I'll record a short video instead of scheduling a call.",""],
    ["Adding a summary at the top for anyone joining late.",""],
    ["I'm heads-down until two. I'll pick this up after.",""],
    ["Can we find a slot that isn't 6am for one of us?",""],
    ["I've written it up so we don't need the meeting.",""],
    ["I'll be offline for two hours — school run.","Normal, and worth saying plainly."],
    ["Tagging you so it's not lost in the thread.",""],
    ["Let's decide in the doc rather than the call.",""]
  ]},

{ cat:"Job hunting", when:"Recruiters, applications, and offers.",
  lines:[
    ["Thanks for reaching out. Could you tell me more about the role?",""],
    ["What's the salary range for this position?","Ask early. It saves everybody's time."],
    ["I'm not looking right now, but I'd be happy to stay in touch.",""],
    ["What's the team size and who would I report to?",""],
    ["Is the role remote, hybrid, or in office?",""],
    ["I have another process at final stage, so I have a timeline.","True or not yet true, this is standard and it works."],
    ["Could I have a few days to consider the offer?",""],
    ["I'm very interested. The number is a little below what I'd need.","How to negotiate without rejecting."],
    ["What would make someone successful in this role?",""],
    ["Why is the position open?","Tells you a great deal."],
    ["I'd like to accept. Could you send the details in writing?",""],
    ["I've decided to go in a different direction, but thank you.",""]
  ]},

{ cat:"Resigning and leaving", when:"Short, warm, and final. Never burn a bridge.",
  lines:[
    ["Do you have twenty minutes today? I'd like to talk about something.",""],
    ["I've decided to move on. My last day would be the thirtieth.","Decided, not considering. State it as settled."],
    ["It's been a good two years, and I've learned a lot here.",""],
    ["It's not about any one thing. It's the right time for me.","You don't owe anyone a full explanation."],
    ["I want to make the handover as clean as possible.",""],
    ["I'd rather not go into the details of the other role yet.",""],
    ["I appreciate the offer, but my decision is made.","How to decline a counter-offer without arguing."],
    ["Who would you like me to hand the billing service to?",""],
    ["I'll document everything before I go.",""],
    ["I've genuinely enjoyed working with you.",""],
    ["Let's stay in touch.",""],
    ["Thanks for everything — I mean that.",""]
  ]},

{ cat:"Difficult conversations", when:"When something needs saying and nobody has said it.",
  lines:[
    ["Can we talk about something that's been on my mind?",""],
    ["I want to raise something, and I want to do it well.",""],
    ["This is awkward, so I'll just say it.","Naming the awkwardness removes most of it."],
    ["When the deadline moved without telling me, it made my week very hard.","Behaviour, then effect. Not character."],
    ["I might be reading this wrong. Can you help me understand?",""],
    ["I don't want this to become a bigger thing, so I'm raising it now.",""],
    ["What's your view of what happened?",""],
    ["I'm not asking you to agree. I just want you to know how it landed.",""],
    ["Can we agree on how we handle it next time?","Move to the future. That's where the fix lives."],
    ["Thank you for hearing me out.",""],
    ["I feel better having said it.",""],
    ["Are we okay?",""]
  ]},

{ cat:"Mentoring a junior", when:"Explaining without taking over.",
  lines:[
    ["What have you tried so far?","Always the first question. Never give the answer first."],
    ["What do you think is happening?",""],
    ["You're closer than you think. Read that error message again.",""],
    ["I'd approach it differently, but your way would work too.","Distinguish preference from correctness. Most people don't."],
    ["Let's do the first one together and you do the second.",""],
    ["That's exactly the right question to be asking.",""],
    ["Don't worry about that yet. Get it working first.",""],
    ["I got that wrong for about two years.","Normalising struggle is most of mentoring."],
    ["What would you do if I weren't here?",""],
    ["Take thirty minutes on it, then come back either way.",""],
    ["That's a really clean solution.",""],
    ["You don't need my approval for changes this size.","Growing someone means removing yourself."]
  ]},

{ cat:"Numbers out loud", when:"Reading figures aloud is where fluent speakers still stumble.",
  lines:[
    ["Two point five million requests a day.",""],
    ["Around ninety-nine point nine percent uptime.","'Point' for decimals, digit by digit after it."],
    ["The twenty-third of March, twenty twenty-six.",""],
    ["Half past two, or fourteen thirty if you prefer.",""],
    ["That's a three-fold increase.",""],
    ["Roughly one in five users.",""],
    ["It went from four hundred milliseconds to eighty.",""],
    ["A hundred and twenty thousand, give or take.","'A hundred', not 'one hundred', in speech."],
    ["Version two point one point four.",""],
    ["Nine to five, Monday to Friday.",""],
    ["Q3, so July through September.",""],
    ["Zero point zero two percent — two in ten thousand.","Offering the second form makes small numbers land."]
  ]}

];

/* Everything the app reads. */
const PHRASES = PHRASES_1.concat(PHRASES_2);
