/* Twenty-four grammar patterns. Each is one week of the course.
   id must match the `t` tag on drills in drills.js. */

const PATTERNS = [
  { id:"stative", short:"Stative verbs", name:"Stative verbs never take -ing",
    rule:"Verbs of state — know, understand, have, want, need, believe, mean, agree, remember, belong — don't go in the continuous form, however polite it sounds.",
    ex:[["I am having a doubt in this code.","I have a question about this code."],
        ["I am not understanding the flow.","I don't understand the flow."],
        ["I am knowing that person.","I know that person."]] },

  { id:"articles", short:"Articles", name:"A, an and the are not optional",
    rule:"Every singular countable noun needs an article or a possessive. Use 'a/an' when it's new information, 'the' when both of you know which one.",
    ex:[["I will send update after standup.","I'll send an update after the standup."],
        ["Can you raise ticket?","Can you raise a ticket?"],
        ["I joined meeting late.","I joined the meeting late."]] },

  { id:"since", short:"Since / for", name:"Since and for need the perfect tense",
    rule:"Anything that started in the past and is still true takes have/has been. 'Since' marks a starting point, 'for' marks a length of time.",
    ex:[["I am working here since 2021.","I have been working here since 2021."],
        ["I am waiting for the review since morning.","I've been waiting for the review since this morning."],
        ["This bug is there from two days.","This bug has been there for two days."]] },

  { id:"prep", short:"Extra prepositions", name:"Prepositions that shouldn't be there",
    rule:"Some verbs are complete on their own: discuss, cope, reply, return, contact, repeat, request. Adding a preposition is the most recognisable error pattern.",
    ex:[["Let us discuss about the design.","Let's discuss the design."],
        ["We need to cope up with the load.","We need to cope with the load."],
        ["Please revert back to me.","Please get back to me."]] },

  { id:"explain", short:"Explain / share", name:"Explain, share and describe need a direction",
    rule:"You explain something TO someone. You share something WITH someone. But you tell, send, give and show someone something directly.",
    ex:[["Can you explain me this function?","Can you explain this function to me?"],
        ["Please share me the document.","Please share the document with me."],
        ["He suggested me a better approach.","He suggested a better approach to me."]] },

  { id:"pasttime", short:"Past tense", name:"Finished time takes the simple past",
    rule:"Yesterday, last week, in 2023, an hour ago — if the time is over, use the simple past. Save the present perfect for time that is still open.",
    ex:[["I have completed it yesterday.","I completed it yesterday."],
        ["He has joined last month.","He joined last month."],
        ["I have deployed it in the morning.","I deployed it this morning."]] },

  { id:"uncount", short:"Uncountable", name:"Some nouns have no plural",
    rule:"Information, feedback, software, hardware, equipment, work, advice, research, staff, luggage, progress, traffic — never add -s.",
    ex:[["I need some more informations.","I need some more information."],
        ["I got many feedbacks on the PR.","I got a lot of feedback on the PR."],
        ["We use different softwares.","We use different software."]] },

  { id:"indirect", short:"Indirect questions", name:"Questions inside sentences lose the question order",
    rule:"After 'can you tell me', 'do you know', 'I'm not sure', the sentence goes back to normal statement order — subject before verb, and no do/does/did.",
    ex:[["Can you tell me what is the status?","Can you tell me what the status is?"],
        ["Do you know when will he join?","Do you know when he'll join?"],
        ["I don't know where is the config file?","I don't know where the config file is."]] },

  { id:"conditional", short:"If-clauses", name:"No 'will' inside the if-clause",
    rule:"English puts the future in only one half of the sentence. The 'if', 'when', 'unless', 'as soon as' half stays in the present.",
    ex:[["If I will get time, I will do it.","If I get time, I'll do it."],
        ["If it will fail, we will roll back.","If it fails, we'll roll back."],
        ["When he will come, tell me.","When he comes, tell me."]] },

  { id:"reported", short:"Reported speech", name:"Reported speech steps back one tense",
    rule:"When you report what someone said in the past, 'will' becomes 'would', 'is' becomes 'was', 'has' becomes 'had'. And 'tell' needs a person after it; 'say' does not.",
    ex:[["He told me that he will come.","He told me he would come."],
        ["She said she is busy.","She said she was busy."],
        ["She told that she is leaving.","She said she was leaving."]] },

  { id:"only", short:"Only / itself", name:"'Only' and 'itself' in the wrong place",
    rule:"Placing 'only' after a time word, or adding 'itself' for emphasis, is Indian English that international colleagues read as an error. Use 'just', 'right' or 'exactly' instead.",
    ex:[["I finished it yesterday only.","I finished it just yesterday."],
        ["I'll do it today itself.","I'll do it today, without fail."],
        ["He is sitting there only.","He's sitting right there."]] },

  { id:"office", short:"Office phrases", name:"Office phrases that don't travel",
    rule:"Perfectly correct in Indian English, but odd or over-formal to colleagues abroad. Swap them for the neutral version.",
    ex:[["Kindly do the needful.","Could you take care of this?"],
        ["Please intimate me once done.","Please let me know once it's done."],
        ["We should prepone the call.","We should move the call earlier."]] },

  { id:"agreement", short:"Agreement", name:"Subject and verb have to match",
    rule:"Third person singular takes -s. 'One of' takes a plural noun and a singular verb. Under speed this is the first thing that slips.",
    ex:[["He don't know the process.","He doesn't know the process."],
        ["One of my colleague is on leave.","One of my colleagues is on leave."],
        ["The list of changes are long.","The list of changes is long."]] },

  { id:"gerund", short:"-ing or to", name:"Some verbs take -ing, others take 'to'",
    rule:"Suggest, avoid, finish, enjoy, consider, recommend, mind, keep take -ing. Want, need, decide, plan, agree, hope, manage take 'to'. There is no logic; it is memory.",
    ex:[["I suggest to use a queue.","I suggest using a queue."],
        ["We should avoid to change it now.","We should avoid changing it now."],
        ["I am looking forward to meet you.","I'm looking forward to meeting you."]] },

  { id:"modal", short:"Modals", name:"Modals: could, should, would, must",
    rule:"Modals are followed by the bare verb — no 'to', no -s, no past form. 'Could you' is the standard polite request; 'should' is advice; 'must' is close to an order.",
    ex:[["Can you please to check this?","Could you check this, please?"],
        ["He must to finish it today.","He has to finish it today."],
        ["You should to test it first.","You should test it first."]] },

  { id:"passive", short:"Passive voice", name:"The passive, and when not to use it",
    rule:"Passive is be + past participle. It is useful when the doer is unknown or irrelevant — but Indian business English overuses it. Say who did what.",
    ex:[["The same will be shared by me.","I'll share it."],
        ["The issue is resolve now.","The issue has been resolved."],
        ["It is being handle by the platform team.","The platform team is handling it."]] },

  { id:"compare", short:"Comparatives", name:"Comparatives and superlatives",
    rule:"Short words take -er/-est, long words take more/most. Never both. Superlatives always take 'the'. 'Than' for comparison, not 'then'.",
    ex:[["This approach is more better.","This approach is better."],
        ["He is best developer in the team.","He's the best developer on the team."],
        ["It is more faster then the old one.","It's faster than the old one."]] },

  { id:"wordchoice", short:"Confused words", name:"Words that get swapped",
    rule:"Say and tell, borrow and lend, do and make, come and go, learn and teach, remind and remember. Each pair has a fixed shape.",
    ex:[["He said me the answer.","He told me the answer."],
        ["Can you borrow me your charger?","Can you lend me your charger?"],
        ["I will do a call at four.","I'll make a call at four."]] },

  { id:"phrasal", short:"Phrasal verbs", name:"Phrasal verbs carry the meaning",
    rule:"Look into, run into, come up with, get back to, put off, sort out, figure out. These are not slang — they are the normal register of spoken work English.",
    ex:[["I will investigate the problem deeply.","I'll look into it."],
        ["We postponed the release.","We put the release off until Monday."],
        ["I could not solve why it fails.","I couldn't figure out why it fails."]] },

  { id:"questions", short:"Questions", name:"Forming questions and tags",
    rule:"Questions need do/does/did with the bare verb, or an auxiliary moved in front. Tag questions mirror the main verb — 'isn't it?' does not fit everything.",
    ex:[["You went to the office yesterday?","Did you go to the office yesterday?"],
        ["You will send it, isn't it?","You'll send it, won't you?"],
        ["What you are doing?","What are you doing?"]] },

  { id:"quantifier", short:"Much / many", name:"Much, many, few and little",
    rule:"Many and few for countable, much and little for uncountable. 'A few' and 'a little' mean some; 'few' and 'little' mean almost none — a real difference in meaning.",
    ex:[["I have much bugs to fix.","I have a lot of bugs to fix."],
        ["There is few time left.","There is little time left."],
        ["How much tickets are open?","How many tickets are open?"]] },

  { id:"relative", short:"Relative clauses", name:"Who, which, that and whose",
    rule:"Who for people, which for things, that for either in a defining clause. Don't repeat the object: 'the file which I opened it' is one word too many.",
    ex:[["The engineer which fixed it has left.","The engineer who fixed it has left."],
        ["This is the bug which I told you about it.","This is the bug I told you about."],
        ["The service who is failing is billing.","The service that's failing is billing."]] },

  { id:"futuretense", short:"Future forms", name:"Will, going to, and the present continuous",
    rule:"'Will' for decisions made now and predictions. 'Going to' for intentions already formed. Present continuous for fixed arrangements with a time and a person.",
    ex:[["I am going to send it right now, one second.","I'll send it right now."],
        ["I will meet the client tomorrow at ten.","I'm meeting the client tomorrow at ten."],
        ["We will migrate next quarter, it is already planned.","We're going to migrate next quarter."]] },

  { id:"register", short:"Register", name:"Sounding senior, not stiff",
    rule:"Hedge before you assert, own uncertainty out loud, and close with actions. Over-formality reads as junior; plain confident language reads as senior.",
    ex:[["Respected sir, kindly find the attached herewith.","Hi Ravi — the report is attached."],
        ["I think maybe possibly we could perhaps try this.","I'd suggest we try this."],
        ["I don't know.","I'm not sure — let me check and come back to you today."]] }
];
