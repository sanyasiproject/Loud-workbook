/* Collocation deck, part 3 of 3 — connectors and sentence starters.
   These are the joints of spoken English. Learning them is what lets you
   build a long sentence without losing control of it halfway through. */

const WORDS_3 = [

/* ---------- starting a sentence ---------- */
["the way I see it","introducing your view","<b>The way I see it</b>, we have two options."],
["from what I can tell","based on limited evidence","<b>From what I can tell</b>, it's a config issue."],
["as I understand it","stating your understanding cautiously","<b>As I understand it</b>, the deadline moved."],
["the reason I ask is","explaining why you're asking","<b>The reason I ask is</b> that it affects my estimate."],
["what I'd suggest is","proposing gently","<b>What I'd suggest is</b> we ship the simple version."],
["one thing to bear in mind","raising a caveat","<b>One thing to bear in mind</b> is the API limit."],
["it's worth saying that","adding an important point","<b>It's worth saying that</b> nobody has tested this."],
["just to be clear","preventing a misunderstanding","<b>Just to be clear</b>, this isn't live yet."],
["speaking of which","linking to a related topic","<b>Speaking of which</b>, did the migration finish?"],
["while I've got you","raising something opportunistically","<b>While I've got you</b> — could you approve my PR?"],
["on that note","transitioning naturally","<b>On that note</b>, shall we look at the numbers?"],
["coming back to","returning to an earlier point","<b>Coming back to</b> your first question —"],
["if I can jump in","interrupting politely","<b>If I can jump in</b> for a second —"],
["to build on that","adding to someone's point","<b>To build on that</b>, we could also cache it."],
["picking up on what you said","referencing someone","<b>Picking up on what you said</b> about latency —"],

/* ---------- connecting ideas ---------- */
["which is why","stating a consequence","It's cached, <b>which is why</b> you see old data."],
["the upshot is","stating the net result","<b>The upshot is</b> we need another week."],
["what that means in practice","translating to real terms","<b>What that means in practice</b> is two extra deploys."],
["put simply","offering a plain restatement","<b>Put simply</b>, we're doing the work twice."],
["more importantly","escalating to the key point","<b>More importantly</b>, users can't check out."],
["not only that","adding a second point","<b>Not only that</b>, it's slower too."],
["having said that","introducing a contrast","<b>Having said that</b>, it's not urgent."],
["then again","reconsidering","<b>Then again</b>, we could just delete it."],
["on the flip side","the opposite consideration","<b>On the flip side</b>, it's cheaper to run."],
["in other words","restating for clarity","<b>In other words</b>, we're guessing."],
["for that reason","because of that","<b>For that reason</b>, I'd hold off."],
["that's assuming","attaching a condition","Three days — <b>that's assuming</b> nothing breaks."],
["provided that","only if","We'll ship Friday, <b>provided that</b> CI is green."],
["as long as","conditional on","Fine <b>as long as</b> we monitor it."],
["whereas","contrasting two things","Staging is fine, <b>whereas</b> production isn't."],

/* ---------- reacting ---------- */
["that's a good point","acknowledging genuinely","<b>That's a good point</b> — I hadn't thought of it."],
["I hadn't considered that","admitting a gap openly","<b>I hadn't considered that</b>. Let me rethink."],
["exactly","strong agreement","<b>Exactly</b> — that's the problem."],
["that's the thing","agreeing with the difficulty","<b>That's the thing</b>, nobody owns it."],
["good question","buying a second while acknowledging","<b>Good question</b>. Let me think."],
["I was about to say the same","agreeing enthusiastically","<b>I was about to say the same</b>."],
["that's news to me","expressing surprise","<b>That's news to me</b> — when was it decided?"],
["I'm not surprised","expecting it","<b>I'm not surprised</b>, honestly."],
["that explains it","understanding suddenly","<b>That explains it</b> — I couldn't work out why."],
["hang on","pausing someone","<b>Hang on</b> — go back a step."],

/* ---------- closing ---------- */
["so where does that leave us","summarising a decision point","<b>So where does that leave us?</b>"],
["let's leave it there","ending cleanly","<b>Let's leave it there</b> for today."],
["to sum up","summarising","<b>To sum up</b> — three actions, all mine."],
["last thing","final point before ending","<b>Last thing</b> — I'm off on Friday."],
["I'll let you get on","polite goodbye","<b>I'll let you get on</b>. Thanks for your time."],
["leave it with me","taking ownership of a task","<b>Leave it with me</b>, I'll sort it."],
["I'll take it from here","assuming responsibility","Thanks — <b>I'll take it from here</b>."],
["that works for me","agreeing to a plan","<b>That works for me</b>."],
["sounds like a plan","informal agreement","<b>Sounds like a plan</b>."],
["let's call it there","ending a meeting","We're at time — <b>let's call it there</b>."]

];

/* Everything the app reads. */
const WORDS = WORDS_1.concat(WORDS_2, WORDS_3);
