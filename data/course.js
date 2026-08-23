/* The twenty-four week course. Five sessions per week, 120 in total.
   The app tracks the session you are on by sessions completed, not by the
   calendar. After session 120 it switches to maintenance mode and mixes
   everything forever. */

const WEEKS = [
  { n:1, title:"Stop adding -ing", focus:"State verbs and the plain present tense",
    why:"The single most audible pattern. Fixing it changes how you sound in one week.",
    patterns:["stative"], phrase:"Standup", script:0, seconds:90,
    mission:"Use the three-part standup template — done, doing, blocked — every single day this week." },

  { n:2, title:"A, an, the", focus:"Articles, the small words that get dropped under pressure",
    why:"Missing articles do not stop people understanding you, but they mark every sentence as non-native.",
    patterns:["articles"], phrase:"When you didn't follow", script:1, seconds:90,
    mission:"Ask someone to repeat or clarify something at least twice this week. Practise not nodding through." },

  { n:3, title:"Since, for, and still true", focus:"Present perfect for anything that started in the past",
    why:"'I am working here since 2021' is the most common single sentence error among Indian engineers.",
    patterns:["since"], phrase:"Buying time", script:2, seconds:90,
    mission:"Say 'let me think for a second' out loud instead of filling silence with 'um'." },

  { n:4, title:"Prepositions that shouldn't be there", focus:"Discuss, cope, revert, reply, return, contact",
    why:"Extra prepositions are pure habit. Once you hear them, they disappear fast.",
    patterns:["prep"], phrase:"Estimates and delays", script:3, seconds:90,
    mission:"Give one estimate this week using the phrase 'assuming X' to attach your condition." },

  { n:5, title:"Who gets what", focus:"Explain to, share with, update on, inform someone",
    why:"These verbs each demand a specific shape. Learn the shape once and it is permanent.",
    patterns:["explain"], phrase:"Explaining something technical", script:4, seconds:120,
    mission:"Before your next explanation, say out loud: 'there are three parts to this'. Then find three." },

  { n:6, title:"Finished time, finished tense", focus:"Simple past versus present perfect",
    why:"Yesterday, last week, in 2023 — closed time takes the simple past. No exceptions.",
    patterns:["pasttime"], phrase:"Code review", script:11, seconds:120,
    mission:"Leave one code review comment starting with 'I might be missing something, but…'." },

  { n:7, title:"Things you cannot count", focus:"Information, feedback, software, advice",
    why:"An -s on an uncountable noun is instantly noticeable to a native ear.",
    patterns:["uncount"], phrase:"Small talk", script:14, seconds:120,
    mission:"Start one conversation this week with pure small talk before getting to business." },

  { n:8, title:"Questions inside sentences", focus:"Indirect question word order",
    why:"'Can you tell me what is the status' is grammatical instinct fighting you. It needs drilling.",
    patterns:["indirect"], phrase:"Asking questions in meetings", script:10, seconds:120,
    mission:"Ask one 'basic question' in a meeting this week. Notice that nothing bad happens." },

  { n:9, title:"If and when", focus:"Conditionals: no 'will' in the if-clause",
    why:"Half of everything you say about plans runs through this structure.",
    patterns:["conditional"], phrase:"Negotiating scope", script:13, seconds:150,
    mission:"Answer one request with 'I can do that, but something would have to give.'" },

  { n:10, title:"What they said", focus:"Reported speech and the tense step-back",
    why:"You relay other people's words constantly. This is the structure that carries it.",
    patterns:["reported"], phrase:"With your manager", script:6, seconds:150,
    mission:"In your next one-to-one, describe one achievement with a number attached to it." },

  { n:11, title:"Phrases that don't travel", focus:"Only, itself, do the needful, prepone",
    why:"All correct in Indian English, all confusing to colleagues abroad. Swap them consciously.",
    patterns:["only","office"], phrase:"Client and customer calls", script:3, seconds:150,
    mission:"End one meeting by summarising the actions out loud: 'so the three actions are…'." },

  { n:12, title:"Subject and verb", focus:"Agreement, tag questions, one of / each / everyone",
    why:"Agreement is the first thing to slip when you speak fast. Drilling it buys you speed.",
    patterns:["agreement"], phrase:"Sprint planning", script:15, seconds:150,
    mission:"Say the uncomfortable thing once in planning this week. Rehearse it first if you need to." },

  { n:13, title:"-ing or to", focus:"Which verbs take a gerund and which take an infinitive",
    why:"Suggest doing, decide to do. There is no logic — only exposure and repetition.",
    patterns:["gerund"], phrase:"Asking for help", script:5, seconds:150,
    mission:"Ask for help within thirty minutes of getting stuck, at least twice this week." },

  { n:14, title:"Could, should, would", focus:"Modals and the bare verb after them",
    why:"Modals are how English does politeness. Getting them right makes requests land softer.",
    patterns:["modal"], phrase:"Saying no", script:7, seconds:150,
    mission:"Say no to one thing this week, using two options rather than a flat refusal." },

  { n:15, title:"Who did it", focus:"Passive voice, and when to use the active instead",
    why:"'The same will be shared' hides the person. Saying who does what reads as accountable.",
    patterns:["passive"], phrase:"Written messages and email", script:9, seconds:150,
    mission:"Rewrite one email before sending it. Cut every passive you can and name the people." },

  { n:16, title:"Better, best, worse", focus:"Comparatives and superlatives",
    why:"'More better' and 'most simplest' are among the most noticeable errors in speech.",
    patterns:["compare"], phrase:"Talking about your own work", script:8, seconds:180,
    mission:"Describe your work once this week with a number attached. Practise it out loud first." },

  { n:17, title:"Words that get swapped", focus:"Say and tell, borrow and lend, do and make",
    why:"These pairs are high-frequency, so each error repeats many times a day.",
    patterns:["wordchoice"], phrase:"On the phone", script:19, seconds:180,
    mission:"Take one call with no video this week. Repeat back everything important." },

  { n:18, title:"Phrasal verbs", focus:"Look into, run into, get back to, figure out",
    why:"This is the register native speakers actually use. Formal synonyms mark you as an outsider.",
    patterns:["phrasal"], phrase:"Mentoring a junior", script:16, seconds:180,
    mission:"Answer one question with a question: 'what have you tried so far?'" },

  { n:19, title:"Asking properly", focus:"Question formation and tag questions",
    why:"A badly formed question is the most public error you can make, because it demands a reply.",
    patterns:["questions"], phrase:"Interviews", script:4, seconds:180,
    mission:"Ask one senior person a direct question you have been avoiding." },

  { n:20, title:"How much, how many", focus:"Quantifiers: much, many, few, little, some, any",
    why:"Small words, constant use. Getting them wrong makes numbers sound imprecise.",
    patterns:["quantifier"], phrase:"Numbers out loud", script:12, seconds:180,
    mission:"Read every number in your next meeting out loud beforehand. Practise the awkward ones." },

  { n:21, title:"Who, which, that", focus:"Relative clauses without the repeated object",
    why:"Relative clauses are how you build longer sentences without losing control of them.",
    patterns:["relative"], phrase:"Onboarding a new person", script:12, seconds:180,
    mission:"Explain one system to someone who doesn't know it. Notice where you lose them." },

  { n:22, title:"Will, going to, or -ing", focus:"Three futures and when each one is right",
    why:"Native speakers switch between these constantly and hear the difference immediately.",
    patterns:["futuretense"], phrase:"Remote and async work", script:17, seconds:180,
    mission:"State one commitment this week with a specific date and no hedging." },

  { n:23, title:"Under pressure", focus:"Everything mixed, at speed",
    why:"You know the rules now. This week is about retrieving them fast enough to speak normally.",
    patterns:["stative","since","articles","prep","agreement"], phrase:"During an incident", script:9, seconds:180,
    mission:"Record every speaking prompt this week on your phone. Listen back the next day." },

  { n:24, title:"Sounding senior", focus:"Structure, hedging, owning mistakes, closing cleanly",
    why:"The last gap is not grammar. It is delivery: slower, structured, comfortable being uncertain.",
    patterns:["register","indirect","explain","office"], phrase:"Difficult conversations", script:18, seconds:180,
    mission:"Speak twenty percent slower than feels natural in every meeting this week." }
];

/* What happens on each of the five sessions within a week. */
const WEEKDAYS = [
  { label:"Learn",  note:"Meet the pattern. Say every example out loud, including the wrong version, so your ear learns to catch it." },
  { label:"Drill",  note:"Pure repetition on the same pattern. Speed matters more than perfection today." },
  { label:"Apply",  note:"The pattern plus this week's phrasebook. Start using these sentences at work." },
  { label:"Shadow", note:"Read the script aloud, both parts. Then cover your lines and improvise them." },
  { label:"Review", note:"Mixed drills from this week and earlier weeks. Longer speaking turn. No notes." }
];
