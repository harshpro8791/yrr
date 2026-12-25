// ── Central curriculum data ──────────────────────────────────────────────
export type QuizQ = { q: string; options: string[]; answer: number; why: string };
export type Lesson = { id: string; title: string; level: string; minutes: number; body: string[]; quiz: QuizQ[] };
export type Skill = { id: string; title: string; tag: string; intro: string; explain: string[]; examples: string[]; assignment: string; quiz: QuizQ[] };
export type Book = { id: string; title: string; author: string; subject: string; level: string; pages: number; summary: string; source: string; audio?: boolean };

export const DAILY_SKILLS: Skill[] = [
  { id:"communication", title:"Communication", tag:"Life Skill", intro:"Communication is the art of transferring an idea from your mind to another mind without distortion.",
    explain:["Good communication has three parts: clarity (say it simply), listening (hear fully before replying), and feedback (check understanding).","Use short sentences. One idea per sentence. Replace vague words with specific ones.","Listen to understand, not to reply. Paraphrase what you heard before responding."],
    examples:["Instead of 'I need it soon' say 'I need it by 4 PM so I can finish the report.'","In a meeting, repeat the speaker's point: 'So your main concern is cost, correct?'"],
    assignment:"Write a 150-word explanation of any topic to a 12-year-old. Keep sentences short and clear.",
    quiz:[{q:"What is the most important part of listening?",options:["Interrupting quickly","Paraphrasing to check understanding","Thinking of your reply","Speaking first"],answer:1,why:"Paraphrasing confirms you understood correctly."},{q:"Which sentence is clearest?",options:["We should maybe do it sometime soon","Please send the file by 4 PM today","It would be nice if you could","Let's see what happens"],answer:1,why:"Specific time + specific action = clarity."},{q:"Communication fails mostly because of:",options:["Loud voice","Unclear message + poor listening","Long messages only","Eye contact"],answer:1,why:"Most breakdowns come from unclear encoding and weak listening."}] },
  { id:"time", title:"Time Management", tag:"Productivity", intro:"Time management is protecting your attention. You do not manage time — you manage what you do with it.",
    explain:["Time-block: assign every hour a job before the day starts.","Do the hardest task first (eat the frog). Energy is highest in the morning.","Batch small tasks. Review the day for 5 minutes at night."],
    examples:["9–10 AM: Deep work (no phone). 10–10:15: Break. 10:15–11: Messages."],
    assignment:"Plan tomorrow in 8 time-blocks. Complete the hardest task first and tick it off.",
    quiz:[{q:"Best first task of the day?",options:["Easiest task","Hardest important task","Messages","Social media"],answer:1,why:"Hardest first uses peak energy and removes dread."},{q:"What is time-blocking?",options:["Working faster","Assigning each hour a specific job","Multitasking","Ignoring breaks"],answer:1,why:"Each block has one job — no drift."},{q:"Why batch small tasks?",options:["They are fun","To reduce context-switching cost","To avoid them","They take longer"],answer:1,why:"Switching costs time and focus."}] },
  { id:"photography", title:"Photography", tag:"Creative", intro:"Photography is seeing light. Great photos come from great observation, not expensive cameras.",
    explain:["Light is everything: shoot in golden hour (1 hour after sunrise / before sunset).","Rule of thirds: place the subject on a grid intersection.","Fill the frame. Move closer instead of zooming."],
    examples:["Portrait by a window beats harsh noon sun.","Shoot a busy street from a corner, not the middle."],
    assignment:"Take 10 photos today using only the rule of thirds. Pick the best 3.",
    quiz:[{q:"Best light for photos?",options:["Harsh noon","Golden hour","Flash indoors","Backlit only"],answer:1,why:"Golden hour light is soft and warm."},{q:"Rule of thirds means:",options:["3 photos","Subject on grid intersection","3 subjects","3 filters"],answer:1,why:"Off-center placement creates balance."},{q:"To fill the frame you should:",options:["Zoom more","Move closer","Add filters","Shoot far"],answer:1,why:"Moving closer keeps quality and detail."}] },
  { id:"critical", title:"Critical Thinking", tag:"Mind", intro:"Critical thinking is questioning claims before believing them. It is the immune system of your mind.",
    explain:["Ask: Who says this? What is the evidence? What is the alternative explanation?","Separate facts from opinions. Facts can be checked; opinions are judgments.","Look for bias: who benefits if you believe this?"],
    examples:["Headline: 'Coffee causes cancer.' Ask: which study? how many people? who funded it?"],
    assignment:"Take one news headline today. Write 3 questions a critical thinker would ask.",
    quiz:[{q:"First question for any claim?",options:["Is it popular?","What is the evidence?","Is it new?","Who is famous?"],answer:1,why:"Evidence before belief."},{q:"A fact is:",options:["An opinion","Something checkable","A rumor","A feeling"],answer:1,why:"Facts can be verified."},{q:"Bias check asks:",options:["Is it long?","Who benefits if I believe this?","Is it in English?","Is it old?"],answer:1,why:"Incentives shape messages."}] },
  { id:"finance", title:"Financial Literacy", tag:"Life Skill", intro:"Financial literacy is understanding money so it works for you instead of against you.",
    explain:["Track every rupee/dollar for 30 days. You cannot fix what you do not see.","50/30/20 rule: 50% needs, 30% wants, 20% savings & debt payoff.","Build a 3-month emergency fund before investing."],
    examples:["Needs: rent, food, transport. Wants: eating out, subscriptions."],
    assignment:"List last week's spending. Sort into needs / wants / savings.",
    quiz:[{q:"First step to control money?",options:["Invest","Track spending for 30 days","Borrow","Ignore"],answer:1,why:"Visibility comes before control."},{q:"In 50/30/20, 20% is:",options:["Wants","Needs","Savings & debt payoff","Tax"],answer:2,why:"20% builds your future."},{q:"Emergency fund should cover:",options:["1 day","3 months of needs","1 year of wants","Nothing"],answer:1,why:"3 months covers most emergencies."}] },
  { id:"speaking", title:"Public Speaking", tag:"Communication", intro:"Public speaking is structured thinking out loud. Audiences forgive nervousness, not confusion.",
    explain:["Structure: Hook → 3 points → Story → Close with one line to remember.","Speak to one person, not the whole room.","Practice out loud 3 times. Record yourself once."],
    examples:["Hook: 'Last year I lost 2 hours a day to my phone.'"],
    assignment:"Record a 2-minute talk on a topic you know. Use Hook + 3 points + Close.",
    quiz:[{q:"Best opening?",options:["Sorry I'm nervous","A hook that grabs attention","Reading slides","Apologizing"],answer:1,why:"A hook earns attention."},{q:"Speak to:",options:["The wall","One person at a time","Your notes","The ceiling"],answer:1,why:"One-person focus feels natural."},{q:"How many main points?",options:["10","3","7","1"],answer:1,why:"Three points are memorable."}] },
  { id:"writing", title:"Creative Writing", tag:"Creative", intro:"Creative writing is thinking on paper. Show, don't tell — put the reader inside the scene.",
    explain:["Show emotion through action: 'He gripped the pen until his knuckles whitened.'","Every scene needs a goal, an obstacle, and a change.","Write ugly first drafts. Edit later."],
    examples:["Tell: 'She was nervous.' Show: 'She tapped the table, counting the seconds.'"],
    assignment:"Write 200 words: a character waiting for important news. Show, don't tell.",
    quiz:[{q:"'Show don't tell' means:",options:["No dialogue","Describe actions & senses","Write short","Use big words"],answer:1,why:"Actions and senses create scenes."},{q:"A scene needs:",options:["Goal + obstacle + change","More characters","Longer length","Rhyme"],answer:0,why:"Goal, obstacle, change = story engine."},{q:"First drafts should be:",options:["Perfect","Ugly and free","Short","Copied"],answer:1,why:"Editing comes after drafting."}] },
  { id:"problem", title:"Problem-Solving", tag:"Mind", intro:"Problem-solving is turning a big foggy problem into small clear steps.",
    explain:["Define the problem in one sentence. Vague problems have vague solutions.","Break it into smaller problems you can act on today.","Try the smallest test first. Learn, then scale."],
    examples:["'I am bad at math' → 'I lose marks on fractions' → 'Practice 10 fraction problems daily.'"],
    assignment:"Pick one real problem. Write it in one sentence, then list 3 small steps.",
    quiz:[{q:"Step one?",options:["Guess","Define in one sentence","Give up","Copy others"],answer:1,why:"Clear definition enables clear action."},{q:"Best test size?",options:["Huge","Smallest possible","None","Random"],answer:1,why:"Small tests are cheap and fast."},{q:"If stuck, you should:",options:["Quit","Break into smaller parts","Blame","Wait"],answer:1,why:"Smaller parts are solvable."}] },
  { id:"learning", title:"Learning Techniques", tag:"Study", intro:"Learning techniques turn reading into remembering. Active recall beats re-reading every time.",
    explain:["Active recall: close the book and write what you remember.","Spaced repetition: review after 1 day, 3 days, 7 days, 30 days.","Teach it: explaining to someone (or a wall) exposes gaps."],
    examples:["After a chapter, write 5 questions and answer them without looking."],
    assignment:"Take any lesson today. Close it and write everything you remember. Then check gaps.",
    quiz:[{q:"Strongest study method?",options:["Re-reading","Active recall","Highlighting","Copying"],answer:1,why:"Retrieval builds memory."},{q:"Spaced review schedule?",options:["Once","1, 3, 7, 30 days","Daily forever","Never"],answer:1,why:"Spacing fights forgetting."},{q:"Teaching helps because:",options:["It's fun","It exposes gaps","It's fast","It needs no notes"],answer:1,why:"You find what you don't know."}] },
  { id:"general", title:"General Knowledge", tag:"Knowledge", intro:"General knowledge is a connected map of the world — history, geography, science and current events.",
    explain:["Connect new facts to what you already know. Isolated facts fade.","Read one long-form article daily from a quality source.","Keep a 'wonder journal': 1 question per day, find the answer."],
    examples:["Learn about rivers → connect to maps, trade routes, and cities."],
    assignment:"Write 5 facts you learned today and connect each to something you knew before.",
    quiz:[{q:"Facts stick best when:",options:["Isolated","Connected to known ideas","Memorized once","Rushed"],answer:1,why:"Connections create memory hooks."},{q:"Wonder journal means:",options:["Diary of feelings","1 question + answer daily","No reading","Only news"],answer:1,why:"Curiosity compounds daily."},{q:"Best source habit?",options:["Random posts","One quality long-form article daily","No sources","Rumors"],answer:1,why:"Quality over volume."}] },
  { id:"tech", title:"Technology Skills", tag:"Modern", intro:"Technology skill is using tools with intent — keyboard, files, search, and AI — instead of being used by them.",
    explain:["Master keyboard shortcuts: Ctrl+C/V, Ctrl+Z, Ctrl+S, Ctrl+T, Ctrl+Shift+T.","Learn to search precisely: quotes for exact phrases, minus to exclude.","Use AI as a tutor: ask it to explain, quiz you, and critique your work."],
    examples:["Search: 'how to fix' -video to remove video results."],
    assignment:"Learn 5 new keyboard shortcuts today and use them at least 10 times.",
    quiz:[{q:"Ctrl+Shift+T does:",options:["Close tab","Reopen closed tab","New tab","Save"],answer:1,why:"It restores your last closed tab."},{q:"Quotes in search mean:",options:["Exact phrase","More results","No results","Images"],answer:0,why:"Quotes force exact matching."},{q:"Best AI use?",options:["Copy answers","Ask it to quiz & critique you","Avoid it","Only for homework"],answer:1,why:"Active use builds skill."}] },
  { id:"science", title:"Scientific Thinking", tag:"Knowledge", intro:"Scientific thinking is testing ideas against reality instead of arguing about them.",
    explain:["Hypothesis: a testable guess. 'If X, then Y.'","Control variables: change one thing at a time.","Accept results even when they prove you wrong. That is progress."],
    examples:["'Plants grow faster with music' → test with 2 identical plants, one with music."],
    assignment:"Design a tiny experiment for one claim you believe. List variables and how you'd test it.",
    quiz:[{q:"A hypothesis must be:",options:["Vague","Testable","Popular","Old"],answer:1,why:"Untestable ideas can't be tested."},{q:"Control means:",options:["Change everything","Change one thing at a time","No test","Guess"],answer:1,why:"One variable = clear cause."},{q:"If results disprove you:",options:["Hide them","Accept and update","Argue","Quit science"],answer:1,why:"Updating beliefs is the method."}] },
  { id:"memory", title:"Memory Mastery", tag:"Mind", intro:"Memory is a skill, not a gift. Your brain remembers stories, images, and connections — not lists.",
    explain:["Chunking: group items into meaningful units (phone numbers in 3s).","Visual pegs: link each item to a vivid, silly image.","Review at expanding intervals: 10 min, 1 day, 3 days, 1 week."],
    examples:["Shopping list: milk → imagine a cow swimming in milk."],
    assignment:"Memorize 10 items using vivid images. Test yourself after 1 hour.",
    quiz:[{q:"Brain remembers best:",options:["Lists","Stories & images","Numbers only","Long text"],answer:1,why:"Images and stories are sticky."},{q:"Chunking means:",options:["Rushing","Grouping into units","Copying","Ignoring"],answer:1,why:"Groups reduce load."},{q:"Review timing?",options:["Never","Expanding intervals","Once","Daily forever"],answer:1,why:"Spacing locks memory in."}] },
  { id:"discipline", title:"Discipline & Habits", tag:"Character", intro:"Discipline is doing what you said you would do, especially when you don't feel like it.",
    explain:["Habits run on cues: habit = cue + routine + reward. Design your cues.","Shrink the habit: 2 minutes beats 0 minutes. Start tiny, grow steadily.","Never miss twice. One miss is life; two is a new habit."],
    examples:["Want to read? Put the book on your pillow (cue). Read 5 pages (routine). Tick the calendar (reward)."],
    assignment:"Pick one habit. Make it 2-minute small and place its cue where you'll see it.",
    quiz:[{q:"Habit formula?",options:["Motivation","Cue + routine + reward","Luck","Talent"],answer:1,why:"Cues trigger routines; rewards repeat them."},{q:"Best start size?",options:["Huge","2 minutes","1 hour","Never"],answer:1,why:"Tiny starts beat zero."},{q:"'Never miss twice' means:",options:["Never fail","Recover next day","Quit after miss","Punish yourself"],answer:1,why:"One miss is fine; recovery is the skill."}] },
];

export const PSYCH_LESSONS: Lesson[] = [
  { id:"bias", title:"Cognitive Biases", level:"Beginner", minutes:8, body:["Your brain uses shortcuts (heuristics) to judge fast — but they distort reality.","Confirmation bias: you notice evidence that agrees with you and ignore the rest.","Availability bias: recent/vivid events feel more common than they are.","Halo effect: one good trait makes you judge everything good.","Counter-move: deliberately seek one piece of evidence against your own view."],
    quiz:[{q:"Confirmation bias is:",options:["Agreeing always","Noticing only evidence that fits your view","Being confident","Trusting experts"],answer:1,why:"We filter for agreement."},{q:"Availability bias makes:",options:["Rare vivid events feel common","Everything rare","You calm","You forget"],answer:0,why:"Vivid = feels frequent."},{q:"Best counter-move?",options:["Argue louder","Seek evidence against your view","Avoid news","Trust feelings"],answer:1,why:"Deliberate disconfirmation balances bias."}] },
  { id:"bodylang", title:"Body Language", level:"Beginner", minutes:10, body:["Read clusters, not single gestures. Crossed arms alone means little; crossed arms + leaning away + short answers = withdrawal.","Open posture (uncrossed, facing you, relaxed hands) usually signals engagement.","Mirroring: people unconsciously copy those they like. Notice when someone mirrors you.","Feet point where the mind wants to go. Watch feet in conversations.","Ethics: use this to understand and connect — never to manipulate."],
    quiz:[{q:"Read body language by:",options:["Single gesture","Clusters of signals","Eyes only","Hands only"],answer:1,why:"Clusters are reliable; singles are not."},{q:"Feet usually point:",options:["Randomly","Where the person wants to go","At you always","Nowhere"],answer:1,why:"Feet leak intention."},{q:"Mirroring usually means:",options:["Copying to mock","Rapport / liking","Fear","Boredom"],answer:1,why:"Mirroring signals connection."}] },
  { id:"manipulation", title:"Manipulation Recognition", level:"Intermediate", minutes:12, body:["Manipulation bypasses your rational mind: urgency ('now!'), scarcity ('only 1 left'), guilt, flattery, and fear.","Red flags: you feel rushed, confused, or guilty — and the other person benefits.","The pause defense: 'I need time to think.' Urgency is a tactic, not an emergency.","Check the source: who benefits if you say yes right now?","Resistance: slow down, write pros/cons, talk to a neutral person."],
    quiz:[{q:"Urgency is usually:",options:["Truth","A tactic to bypass thinking","Always real","Kindness"],answer:1,why:"Pressure kills rational choice."},{q:"Best defense?",options:["Say yes fast","Pause: 'I need time to think'","Argue","Ignore"],answer:1,why:"Time restores your judgment."},{q:"Ask yourself:",options:["Am I popular?","Who benefits if I say yes now?","Is it long?","Is it new?"],answer:1,why:"Incentives reveal manipulation."}] },
  { id:"emotion", title:"Emotional Intelligence", level:"Beginner", minutes:9, body:["EQ = notice the emotion, name it, understand its message, then choose your response.","Name it to tame it: labeling an emotion reduces its intensity.","Emotions are data, not commands. Anger says 'boundary crossed' — it doesn't have to become an attack.","Empathy: feel with, not for. 'That sounds heavy' beats fixing instantly."],
    quiz:[{q:"First EQ step?",options:["React","Notice & name the emotion","Suppress","Blame"],answer:1,why:"Naming reduces intensity."},{q:"Emotions are:",options:["Commands","Data, not commands","Facts","Weakness"],answer:1,why:"They inform; you decide."},{q:"Best empathy line?",options:["Just fix it","That sounds heavy","Calm down","Whatever"],answer:1,why:"Validation before solutions."}] },
  { id:"persuasion", title:"Persuasion & Resistance", level:"Intermediate", minutes:11, body:["Persuasion uses reciprocity, social proof, authority, liking, scarcity, and consistency.","Ethical persuasion = honest value + clear ask. Manipulation = hidden agenda + pressure.","Resistance toolkit: slow down, verify claims, check incentives, sleep on big decisions.","Protect yourself: pre-decide your rules ('I never buy under pressure')."],
    quiz:[{q:"Ethical persuasion is:",options:["Pressure","Honest value + clear ask","Tricks","Flattery"],answer:1,why:"Honesty + clarity = ethical."},{q:"Social proof means:",options:["Proof","'Everyone is doing it'","Science","Authority"],answer:1,why:"We copy the crowd."},{q:"Best protection?",options:["Impulse buys","Pre-decided rules","Trust all ads","Rush"],answer:1,why:"Rules beat impulses."}] },
  { id:"deception", title:"Recognizing Deception", level:"Advanced", minutes:12, body:["No single 'lie detector' gesture exists. Look for inconsistencies over time, not single tells.","Verbal cues: over-detailed stories, rehearsed phrasing, avoiding direct answers.","Ask open questions and compare answers across time. Liars struggle to stay consistent.","Focus on facts you can verify, not on 'reading' people like magic.","Ethics: use this to protect yourself and seek truth — never to accuse without evidence."],
    quiz:[{q:"Reliable deception detection uses:",options:["One gesture","Consistency over time + verifiable facts","Eye contact","Nervousness"],answer:1,why:"Consistency + facts beat tells."},{q:"Over-detailed stories often signal:",options:["Truth","Rehearsal","Honesty","Calm"],answer:1,why:"Liars over-explain."},{q:"Best approach?",options:["Accuse fast","Ask open questions, verify facts","Trust gut","Confront"],answer:1,why:"Evidence protects everyone."}] },
  { id:"cognitive", title:"Cognitive Psychology", level:"Intermediate", minutes:10, body:["Attention is limited: you cannot truly multitask — you switch, and each switch costs time.","Working memory holds ~4 chunks. Write things down to free it.","Focus is trainable: single-task blocks + phone in another room.","Flow happens when challenge matches skill — neither bored nor overwhelmed."],
    quiz:[{q:"Multitasking actually is:",options:["Superpower","Rapid switching with cost","Free","Focus"],answer:1,why:"Switching costs time."},{q:"Working memory holds about:",options:["20 items","4 chunks","100 items","1 item"],answer:1,why:"~4 chunks — externalize the rest."},{q:"Flow needs:",options:["Boredom","Challenge matched to skill","Distraction","Rush"],answer:1,why:"Balance creates flow."}] },
  { id:"social", title:"Social Intelligence", level:"Beginner", minutes:8, body:["Social intelligence = reading people + responding well. It grows with attention, not talent.","Listen for the feeling under the words. 'I'm fine' + tense body = not fine.","Ask questions that invite depth: 'What was the hardest part?' beats 'How are you?'","Repair quickly: a sincere 'I misspoke, sorry' rebuilds trust faster than silence."],
    quiz:[{q:"Social intelligence grows with:",options:["Talent","Attention & practice","Luck","Volume"],answer:1,why:"It's a trained skill."},{q:"Listen for:",options:["Words only","Feeling under words","Volume","Speed"],answer:1,why:"Feelings carry the message."},{q:"Best question?",options:["How are you?","What was hardest?","Why?","Who?"],answer:1,why:"Depth questions open real talk."}] },
];

export const DETECTIVE_CASES = [
  { id:"case1", title:"The Missing Trophy", level:"Beginner", minutes:10,
    story:"The school trophy vanished from the locked office between 3 PM and 4 PM. Only three people had keys: the principal (Mrs. Rao), the caretaker (Mr. Das), and the coach (Ms. Lee). A muddy footprint was found by the window. Mrs. Rao was in a meeting all hour (confirmed by 12 witnesses). Mr. Das was sweeping the corridor — his shoes were clean and dusty, not muddy. Ms. Lee had just finished football practice on the wet field and her shoes were muddy. A football was also found near the office door.",
    clues:["Trophy missing 3–4 PM, locked office","Muddy footprint by window","Mrs. Rao: meeting, 12 witnesses","Mr. Das: clean dusty shoes","Ms. Lee: muddy shoes from wet field","Football near office door"],
    question:"Who most likely took the trophy, and what is the strongest evidence?",
    options:["Mrs. Rao — she has a key","Mr. Das — he was nearby","Ms. Lee — muddy shoes + football + field","The caretaker's assistant"],
    answer:2, explain:"Ms. Lee matches the muddy footprint, the football, and the wet field. Keys alone prove nothing — opportunity + trace evidence points to her. (Fictional training case.)" },
  { id:"case2", title:"The Library Book Mystery", level:"Intermediate", minutes:12,
    story:"A rare book disappeared from the library reading room. The librarian says it was on the table at 10 AM and gone at 11 AM. Three students were present: Arjun (reading a newspaper), Meera (writing notes), and Kabir (sleeping). A bookmark with the initials 'M.K.' was left on the table. Meera's full name is Meera Kapoor. Kabir's bag was found open with a book-shaped gap. Arjun's newspaper was dated yesterday.",
    clues:["Rare book gone 10–11 AM","Bookmark 'M.K.' on table","Meera Kapoor — writing notes","Kabir — asleep, bag with book-shaped gap","Arjun — yesterday's newspaper"],
    question:"What is the most logical conclusion?",
    options:["Arjun — newspaper is old","Meera — initials M.K. match","Kabir — asleep, so innocent","Nobody — book was never there"],
    answer:1, explain:"The bookmark initials M.K. match Meera Kapoor. Kabir's gap is suspicious but circumstantial; Arjun's old newspaper just means he brought it from home. Strongest link: M.K. (Fictional training case.)" },
  { id:"case3", title:"The Garden Gate", level:"Advanced", minutes:15,
    story:"Flowers were crushed in the garden overnight. The gate was latched from inside. Three suspects: the gardener (home by 6 PM, confirmed by his wife), a neighbor (seen at 9 PM near the gate, carrying a ladder), and a delivery boy (left at 5 PM). A ladder was found leaning on the wall. The neighbor claims he was retrieving his cat from the roof. The cat was found asleep on the neighbor's porch.",
    clues:["Gate latched from inside","Gardener home by 6 PM (witness)","Neighbor seen 9 PM with ladder","Ladder found at wall","Neighbor's cat found on his own porch"],
    question:"What is the critical flaw in the neighbor's story?",
    options:["He likes cats","His cat was on his porch — no need for a ladder at 9 PM","Ladders are heavy","The gardener did it"],
    answer:1, explain:"If the cat was asleep on the neighbor's porch, the ladder story collapses. The neighbor was at the gate at 9 PM with a ladder — opportunity + false alibi. (Fictional training case.)" },
];

export const DETECTIVE_DRILLS = [
  { id:"obs", title:"Observation Drill", desc:"Study the scene for 20 seconds, then answer from memory.", game:"observation" },
  { id:"mem", title:"Memory Challenge", desc:"Memorize the sequence, then repeat it.", game:"memory" },
  { id:"logic", title:"Logic Grid", desc:"Solve the logic puzzle by elimination.", game:"logic" },
  { id:"pattern", title:"Pattern Recognition", desc:"Find the missing number in the pattern.", game:"pattern" },
];

export const FITNESS_LEVELS = {
  beginner: { label:"Beginner", weeks:"Weeks 1–4", routine:["5-min warm-up walk + arm circles","Bodyweight squats × 10","Wall push-ups × 10","Cat-cow stretch × 8","Standing balance 20s each side","5-min cool-down stretch"], drills:["Posture check: ears over shoulders","Neck rolls (slow, gentle)","Wrist & ankle circles","Deep breathing × 5"] },
  intermediate: { label:"Intermediate", weeks:"Weeks 5–12", routine:["5-min dynamic warm-up","Squats × 15 + lunges × 10","Push-ups × 10 (knees if needed)","Plank 30s × 3","Glute bridge × 12","Mobility flow 5 min"], drills:["Single-leg balance 30s","Shoulder mobility","Hip flexor stretch","Box breathing × 4 rounds"] },
  advanced: { label:"Advanced", weeks:"Weeks 13+", routine:["5-min dynamic warm-up","Jump squats × 12","Push-ups × 15 + pike push-ups × 8","Plank 60s × 3","Single-leg RDL × 8 each","Full mobility flow 8 min"], drills:["Pistol-squat progression","Handstand wall hold 20s","Agility ladder 3 min","Breath-hold tolerance (safe, seated)"] },
};

export const SPORTS_DRILLS = [
  { title:"Reaction Sprint", desc:"On 'GO', touch the target as fast as possible. 10 rounds.", level:"Beginner" },
  { title:"Agility Ladder", desc:"Quick feet: in-out-in-out through 6 rungs. 3 sets.", level:"Intermediate" },
  { title:"Cone Sprints", desc:"5m sprint, 5m backpedal, 5m shuffle. 6 reps.", level:"Intermediate" },
  { title:"Focus Catch", desc:"Partner (or wall) throws a ball — catch with one hand. 20 reps.", level:"Beginner" },
  { title:"Balance Beam Walk", desc:"Walk a line heel-to-toe, eyes forward. 3 passes.", level:"Beginner" },
  { title:"Explosive Jump", desc:"Max-height jump, soft landing. 8 reps, full rest between.", level:"Advanced" },
];

export const CHESS_PUZZLES = [
  { id:"p1", title:"Mate in 1 — Back Rank", level:"Beginner", fen:"6k1/5ppp/8/8/8/8/5PPP/3R2K1 w - - 0 1", solution:"Rd8#", hint:"The king is trapped by his own pawns. Bring the rook to the back rank.", explain:"Rd8 is checkmate: the king's own pawns block every escape." },
  { id:"p2", title:"Mate in 1 — Queen & King", level:"Beginner", fen:"7k/6Q1/6K1/8/8/8/8/8 w - - 0 1", solution:"Qg7#", hint:"Queen delivers mate next to the cornered king.", explain:"Qg7# — the queen is protected by the king." },
  { id:"p3", title:"Mate in 2 — Smothered Idea", level:"Intermediate", fen:"r1bqkb1r/pppp1ppp/2n2n2/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 0 1", solution:"Qxf7+ Ke7 Qxf8#", hint:"Sacrifice the queen on f7 to drag the king out.", explain:"Qxf7+ forces Ke7, then Qxf8# finishes." },
  { id:"p4", title:"Mate in 1 — Ladder", level:"Intermediate", fen:"8/8/8/8/8/6k1/8/KR6 w - - 0 1", solution:"Rb3#", hint:"The rook cuts off the king's escape.", explain:"Rb3# — the king has no flight square." },
];

export const LIBRARY: Book[] = [
  { id:"b1", title:"Meditations", author:"Marcus Aurelius", subject:"Philosophy", level:"Intermediate", pages:254, summary:"Stoic reflections on duty, mortality, and mastering your own mind. A manual for staying calm under pressure.", source:"Public domain (Project Gutenberg)", audio:true },
  { id:"b2", title:"Thinking, Fast and Slow", author:"Daniel Kahneman", subject:"Psychology", level:"Advanced", pages:499, summary:"How intuition and logic shape judgment — the science of cognitive biases.", source:"Licensed summary + study guide", audio:true },
  { id:"b3", title:"The Art of Observation", author:"Academy Original", subject:"Detective", level:"Beginner", pages:120, summary:"A practical guide to seeing details: scenes, faces, timelines, and inconsistencies.", source:"Academy original", audio:true },
  { id:"b4", title:"A Brief History of Time", author:"Stephen Hawking", subject:"Science", level:"Intermediate", pages:212, summary:"The universe, black holes, and the nature of time — explained for curious minds.", source:"Licensed summary + study guide" },
  { id:"b5", title:"Man's Search for Meaning", author:"Viktor Frankl", subject:"Personal Development", level:"Intermediate", pages:184, summary:"Finding purpose in suffering — a profound guide to resilience and meaning.", source:"Licensed summary + study guide", audio:true },
  { id:"b6", title:"The Mindful Brain", author:"Academy Original", subject:"Mind Training", level:"Beginner", pages:96, summary:"Attention, memory, and calm — practical brain training explained simply.", source:"Academy original", audio:true },
  { id:"b7", title:"The Adventures of Sherlock Holmes", author:"Arthur Conan Doyle", subject:"Detective", level:"Beginner", pages:307, summary:"Classic detective fiction that trains observation and deduction. Public domain.", source:"Public domain (Project Gutenberg)", audio:true },
  { id:"b8", title:"Beyond Good and Evil", author:"Friedrich Nietzsche", subject:"Philosophy", level:"Advanced", pages:240, summary:"A challenging exploration of values, morality, and human nature.", source:"Public domain (Project Gutenberg)" },
  { id:"b9", title:"Atomic Habits", author:"James Clear", subject:"Personal Development", level:"Beginner", pages:320, summary:"Tiny changes, remarkable results — the science of habit formation.", source:"Licensed summary + study guide", audio:true },
  { id:"b10", title:"The Republic", author:"Plato", subject:"Philosophy", level:"Advanced", pages:400, summary:"Justice, knowledge, and the ideal society — foundational Western philosophy.", source:"Public domain (Project Gutenberg)" },
  { id:"b11", title:"Why We Sleep", author:"Matthew Walker", subject:"Science", level:"Intermediate", pages:368, summary:"How sleep shapes memory, health, and intelligence — and how to protect it.", source:"Licensed summary + study guide" },
  { id:"b12", title:"Influence", author:"Robert Cialdini", subject:"Psychology", level:"Intermediate", pages:320, summary:"The psychology of persuasion — and how to resist manipulation ethically.", source:"Licensed summary + study guide", audio:true },
];

export const SUBJECTS = [
  { id:"math", title:"Mathematics", icon:"Σ", chapters:["Number Sense","Algebra Basics","Geometry","Fractions & Ratios","Probability","Advanced Problem Solving"], desc:"From counting to calculus thinking — step by step." },
  { id:"science", title:"Science", icon:"⚗", chapters:["Scientific Method","Physics Basics","Chemistry Basics","Biology Basics","Earth & Space","Experiments"], desc:"How the world works, tested by evidence." },
  { id:"history", title:"History", icon:"🏛", chapters:["Ancient Civilizations","Medieval World","Modern Era","Freedom Movements","World Wars","Contemporary World"], desc:"Stories that explain how we got here." },
  { id:"english", title:"English & Language", icon:"Aa", chapters:["Grammar Foundations","Vocabulary Building","Reading Comprehension","Writing Skills","Speaking & Debate","Literature"], desc:"Read, write, and speak with clarity." },
  { id:"geography", title:"Geography", icon:"◎", chapters:["Maps & Directions","Continents","Rivers & Mountains","Climate","Countries & Capitals","Resources"], desc:"Know the planet you live on." },
  { id:"philosophy", title:"Philosophy", icon:"?", chapters:["What Is Philosophy?","Logic & Reasoning","Ethics","Mind & Knowledge","Existence","Wisdom"], desc:"Ask better questions about life." },
  { id:"economics", title:"Economics & Money", icon:"₹", chapters:["Needs & Wants","Saving & Budgeting","Markets","Banking","Investing Basics","Business Thinking"], desc:"Understand money and how economies move." },
  { id:"computer", title:"Computer Science", icon:"</>", chapters:["How Computers Work","Internet & Safety","Typing & Files","Programming Logic","Python Basics","AI & Future"], desc:"Digital literacy for the modern world." },
];

export const DIET_TEMPLATES = {
  veg: { breakfast:["Poha with peanuts + curd","Idli (3) + sambar + coconut chutney","Upma + banana","Moong dal chilla + curd","Oats porridge with milk + jaggery"], lunch:["Rice + dal + sabzi + curd + salad","2 roti + paneer sabzi + dal + salad","Khichdi + papad + pickle + curd","Rice + sambar + poriyal + buttermilk","Roti + chole + rice + salad"], snack:["Roasted chana + chai","Fruit + handful of nuts","Buttermilk + bhuna chana","Sprouts chaat","Milk + dates (3)"], dinner:["Light khichdi + sabzi","2 roti + dal + sabzi","Soup + grilled paneer sandwich","Rice + rasam + sabzi","Dal soup + roti + salad"] },
  nonveg: { breakfast:["Egg omelette (2) + toast + milk","Boiled eggs (2) + banana + milk","Chicken sandwich + chai","Egg bhurji + roti","Oats + boiled egg + banana"], lunch:["Rice + chicken curry + dal + salad","2 roti + egg curry + rice + salad","Chicken biryani (light) + raita + salad","Rice + fish curry + sabzi + curd","Roti + chicken sabzi + dal + salad"], snack:["Roasted chana + chai","Fruit + handful of nuts","Boiled egg + chai","Chicken soup (small bowl)","Milk + dates (3)"], dinner:["Grilled chicken + soup + salad","Egg curry + roti + salad","Chicken soup + toast","Fish fry (light) + rice + sabzi","Dal + grilled chicken + salad"] },
};

export const ACHIEVEMENTS = [
  { id:"first", title:"First Step", desc:"Complete your first mission", xp:50 },
  { id:"streak3", title:"3-Day Streak", desc:"Train 3 days in a row", xp:100 },
  { id:"streak7", title:"Week Warrior", desc:"Train 7 days in a row", xp:250 },
  { id:"detective", title:"Case Closed", desc:"Solve a detective case", xp:150 },
  { id:"chess1", title:"Checkmate!", desc:"Win a chess puzzle", xp:100 },
  { id:"mind10", title:"Sharp Mind", desc:"Score 10+ in a mind game", xp:100 },
  { id:"meditate", title:"Still Mind", desc:"Complete a meditation session", xp:75 },
  { id:"reader", title:"Bookworm", desc:"Read 50% of any book", xp:150 },
  { id:"scholar", title:"Knowledge Seeker", desc:"Finish a daily skill quiz", xp:100 },
  { id:"athlete", title:"Athlete", desc:"Complete a sports drill", xp:100 },
  { id:"master1000", title:"1000 XP Club", desc:"Earn 1000 total XP", xp:0 },
  { id:"master5000", title:"Academy Master", desc:"Earn 5000 total XP", xp:0 },
];

export function todayKey(d = new Date()) { return d.toISOString().slice(0,10); }
export function dayIndex(d = new Date()) { const s = new Date(d.getFullYear(),0,0); return Math.floor((d.getTime()-s.getTime())/86400000); }
export function skillForDate(d = new Date()) { return DAILY_SKILLS[dayIndex(d) % DAILY_SKILLS.length]; }
export function seededPick<T>(arr: T[], seed: number, offset = 0): T { return arr[(seed + offset) % arr.length]; }
