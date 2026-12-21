const TASKS = {
  t1: { name: "Task 1", description: "Charts, maps and processes" },
  t2: { name: "Task 2", description: "Essays and arguments" }
};

const CRITERIA = {
  task: { t1: "Task Achievement", t2: "Task Response" },
  cohesion: "Coherence and Cohesion",
  lexical: "Lexical Resource",
  grammar: "Grammatical Range and Accuracy"
};

const GUIDANCE = {
  t1: {
    task: "Give an overview of the main patterns or stages. Group the details and use figures or labels to support the most useful comparisons.",
    cohesion: "Group similar figures or successive stages. Use links such as whereas, at the next stage and this figure where the relationship is clear.",
    lexical: "Choose the phrase that matches the visual. A figure can level off, fluctuate or remain stable, and each phrase describes a different pattern.",
    grammar: "Practise comparative clauses, relative clauses and passive process descriptions. Match the tense to the dates or stages shown."
  },
  t2: {
    task: "Underline every instruction in the prompt. Give a clear position, develop it with reasons and examples, and check that each paragraph answers the question.",
    cohesion: "Build each paragraph around one point. Use additions, contrasts and references such as additionally, nevertheless and this approach to show how ideas connect.",
    lexical: "Practise precise collocations for familiar topics, such as proficient in, mitigate the impact of and a viable alternative to.",
    grammar: "Practise conditional sentences, concessive clauses, inversion and reduced clauses. Use the structure that makes the relationship between your ideas clear."
  }
};

// Prompts are shared across tasks where the same card is useful.
const SKILL_CARDS = [
  ["overview-trends", ["t1"], "task", "Select the main trends", "Sales in A rose from 20 to 50. Sales in B fell from 45 to 30. What belongs in the overview?", "Summarise the opposite movements before adding individual values.", "Overall, sales rose in A but fell in B, leaving A ahead by the end."],
  ["overview-process", ["t1"], "task", "Summarise a process", "Clay is extracted, shaped, dried, fired and delivered. What should the overview cover?", "Identify the start and end, and group stages into meaningful phases.", "Overall, the process starts with clay extraction, followed by shaping and heat treatment, and ends with delivery."],
  ["overview-map", ["t1"], "task", "Find the biggest changes on a map", "A car park replaces a field. A café opens beside an unchanged library. What should an overview highlight?", "Summarise the principal changes and mention an important unchanged feature when relevant.", "Overall, the site gained a car park and a café, while the library remained in place."],
  ["select-figures", ["t1"], "task", "Support a comparison with data", "Train 50%, bus 30%, walking 12%, cycling 8%. Which figures best support the claim that rail was the dominant mode?", "Use the rail figure and the next highest mode as a useful comparison.", "Rail accounted for half of all journeys, 20 percentage points more than bus travel."],
  ["check-units", ["t1"], "task", "Check units and labels", "A graph shows trips rising from 1.2 to 1.8 million. Does that show 1.8 million passengers?", "Keep the unit and the measure used in the visual. A person can make several trips.", "The number of trips increased by 600,000, from 1.2 million to 1.8 million."],
  ["avoid-speculation", ["t1"], "task", "Report what the visual shows", "A chart shows car use falling as rail use rises. Can you conclude that a new rail line caused this?", "The chart shows two changes. Report a cause only if the information supplied establishes one.", "Rail use increased over the period, while car use declined."],
  ["both-views", ["t2"], "task", "Answer every instruction", "The prompt says: Discuss both views and give your opinion. Which three jobs must your response do?", "Explain the case for each view and state your own judgement clearly.", "For free public transport, examine affordability, examine funding, then explain which argument carries more weight."],
  ["specific-position", ["t2"], "task", "State a precise position", "The prompt asks if governments should ban cars in city centres. How could you express partial agreement?", "State both the scope of your agreement and its main qualification.", "I support restrictions in busy shopping streets, although residents and emergency services should retain access."],
  ["develop-reason", ["t2"], "task", "Develop a reason", "You claim cheaper buses could reduce car use. What should the next sentence add?", "Explain the mechanism. A relevant example can then show how it works.", "Lower fares make buses a practical option for commuters who currently drive because the combined cost of tickets is too high."],
  ["weigh-sides", ["t2"], "task", "Explain which side outweighs the other", "Tourism creates jobs and can raise rents. How can you turn that list into a judgement?", "Compare the effects using a reasoned standard such as scale, duration or who bears the cost.", "The gains can outweigh higher rents where they fund year-round jobs and local housing protections limit displacement."],
  ["two-questions", ["t2"], "task", "Plan a two-question response", "Why do young people move to cities, and what problems does this create? What should your two paragraphs do?", "Answer both questions directly. Connect each cause or problem to the people or places affected.", "The first paragraph can explain employment opportunities. The second can examine the pressure on urban housing."],
  ["keep-conclusion", ["t2"], "task", "Close with the same position", "Your essay supports subsidies only where alternatives are scarce. What should your conclusion say?", "Restate your qualified position in fresh words and draw together the reasons already developed.", "On balance, subsidies are most justified in areas where few other transport options exist."],
  ["group-figures", ["t1"], "cohesion", "Group figures by a clear feature", "Travel by car and rail rose, while bus travel and walking fell. How would you split the details?", "Describe the growing modes in one paragraph and the declining modes in another.", "Car and rail travel both rose. By contrast, fewer journeys were made by bus or on foot."],
  ["this-figure", ["t1"], "cohesion", "Refer back with this figure", "The share stood at 24% in 2010. Link the next value without repeating the full subject.", "Use this figure when it clearly points to one previously mentioned value.", "The share stood at 24% in 2010. This figure then rose to 31%."],
  ["contrast-pattern", ["t1", "t2"], "cohesion", "A different pattern can be seen in …", "Introduce a contrast in a new sentence and name the group that behaves differently.", "Use the pattern when describing two genuinely different results. Show the difference immediately.", "Cycling declined in the suburbs. A different pattern can be seen in the city centre, where it became more common."],
  ["taken-together", ["t1", "t2"], "cohesion", "Taken together, …", "Combine two observations into a single point.", "Use this pattern when the facts already introduced support a shared conclusion.", "Taken together, the two figures show that rail and bus travel made up more than half of all trips."],
  ["paragraph-chain", ["t2"], "cohesion", "Link a claim to its consequence", "A city builds more flats close to stations. Link this policy to a possible benefit without simply adding a transition word.", "Name what the reference points to, then explain the consequence.", "This change would put more residents within walking distance of public transport, making it easier to commute without a car."],
  ["a-related-consideration", ["t2"], "cohesion", "A related consideration is whether …", "Move from the cost of a policy to a related issue about who benefits.", "Follow whether with a full clause. Make the connection to the preceding idea explicit.", "A related consideration is whether the people most in need can access the subsidy."],
  ["even-so", ["t2"], "cohesion", "Even so, …", "Acknowledge a drawback and connect it to a judgement that still holds.", "Use even so or nevertheless when the second point remains true despite the first.", "Rural bus routes are expensive to operate. Even so, they may be essential for residents without a car."],
  ["parallel-comparison", ["t1"], "grammar", "Compare equivalent measures", "Fix: The population of Leeds was higher than York.", "Use that of to avoid repeating a singular measure when the reference is clear.", "The population of Leeds was higher than that of York."],
  ["with-clause", ["t1"], "grammar", "With + noun + -ing for a supporting detail", "Both modes gained users. Rail rose fastest. Combine the two facts using with.", "Use the with-clause to attach a related detail. Choose a subject that can perform the -ing action.", "Both modes gained users, with rail recording the faster increase."],
  ["what-stands-out", ["t1"], "grammar", "What stands out is that …", "Highlight the only category to fall after 2010.", "Use a what-clause to introduce the main observation and follow is with a that-clause.", "What stands out is that domestic travel was the only category to decline after 2010."]
];

const outcomes = new Set(["Opinion essays", "Discussion essays", "Advantages and disadvantages", "Problems and solutions", "Two-part questions", "Positive or negative development"]);
const transitions = new Set(["Body paragraphs", "Conclusions by essay type"]);
const processGrammar = new Set(["be transferred to", "be fed into", "once", "after", "before"]);
const sharedLinkers = new Set(["Overall,", "however", "whereas", "conversely", "In addition,", "Additionally,", "also"]);

function classifyWord([deck, use, term]) {
  if (deck === "grammar") {
    const report = ["Non-defining relative clause", "Reduced passive relative clause", "Participle clause of result", "Comparative correlative", "Passive reporting", "What-cleft for emphasis"];
    return ["grammar", report.includes(term) ? ["t1", "t2"] : ["t2"]];
  }
  if (deck === "uncountable") return ["lexical", ["t1", "t2"]];
  if (term === "although") return ["grammar", ["t2"]];
  if (deck === "link") return ["cohesion", sharedLinkers.has(term) ? ["t1", "t2"] : ["t2"]];
  if (deck === "t1" && (["Future predictions", "Changing the grammar"].includes(use) || processGrammar.has(term))) return ["grammar", [deck]];
  if (deck === "t1" && use === "Processes") return ["cohesion", [deck]];
  if (term === "If … were introduced, …" || term === "It is high time that") return ["grammar", ["t2"]];
  if (outcomes.has(use) || use === "Evidence and support") return ["task", [deck]];
  if (transitions.has(use) || use === "Introducing a chart") return ["cohesion", [deck]];
  return ["lexical", [deck]];
}

const STUDY_CARDS = [
  ...SKILL_CARDS.map(([key, tasks, criterion, title, prompt, meaning, example]) => ({
    id: "skill:" + key, tasks, criterion, title, prompt, meaning, example, core: true
  })),
  ...WRITING_WORDS.map(row => {
    const [deck, use, title, ipa, meaning, persian, example, note, topic, prompt] = row;
    const [criterion, tasks] = classifyWord(row);
    return {
      id: deck + ":" + title.toLowerCase().replace(/[^a-z]+/g, "-"),
      tasks, criterion, title, ipa, meaning, persian, example, note, topic, prompt,
      core: use.endsWith("precision vocabulary") || deck === "grammar" || title === "Additionally,"
    };
  }),
  ...WRITING_PARAPHRASES.map(({ id, cat, topic, fa, groups }) => ({
    id: "paraphrase:" + id, tasks: [cat], criterion: "grammar", title: "Rewrite · " + topic,
    prompt: "Express the meaning below in English. Try two sentence structures.", persian: fa, groups
  }))
];

const SAMPLE_PDF = "https://ielts.org/cdn/Sample-tests/ielts-academic-writing-sample-tasks-2023.pdf";
const COMPUTER_SAMPLE = "https://ielts.org/cdn/computer-delivered-sample-tests-academic-writing/ielts-academic-writing-example-responses-to-parts-1-and-2-with-band-scores-and-examiner-comments.pdf";
const SCORES_GUIDE = "https://s3.eu-west-2.amazonaws.com/ielts-web-static/production/Guides/ielts-scores-guide.pdf";
const HEALTH_PROMPT = "https://ielts.inspera.com/player/?assessmentRunId=189733431&context=exam";
const CAMBRIDGE_FREIGHT = "https://teach-edu.org/1-line-graph-questions--ielts-past-papers-sample-papers-writing-task-1-line-graph";
const WRITING_MODELS = {
  media: { title: "Radio and television audiences", band: "7", question: SAMPLE_PDF + "#page=4", answer: SAMPLE_PDF + "#page=12" },
  bricks: { title: "How bricks are manufactured", band: "7", question: SAMPLE_PDF + "#page=5", answer: SAMPLE_PDF + "#page=14" },
  freight: { title: "UK freight by transport mode", band: "8", question: CAMBRIDGE_FREIGHT + "#:~:text=QUESTION%20PAPER%207",
    answer: CAMBRIDGE_FREIGHT + "#:~:text=The%20line%20graph%20illustrates%20the%20quantities%20of%20goods%20transported", source: "Cambridge IELTS 8, Test 4 via TEACH" },
  tourism: { title: "The effects of international tourism", band: "7.5", question: SAMPLE_PDF + "#page=7", answer: SAMPLE_PDF + "#page=25" },
  health: { title: "Future standards of health", band: "7.5", question: HEALTH_PROMPT, answer: COMPUTER_SAMPLE + "#page=5" },
  upbringing: { title: "Upbringing and adult life", band: "8", question: SAMPLE_PDF + "#page=6", answer: SCORES_GUIDE + "#page=53" }
};

const SPEAKING_MODELS = {
  flow: { id: "XwgskILvIfU", title: "Fluency and coherence" },
  grammar: { id: "7HnmrjPz06I", title: "Grammatical range and accuracy" },
  words: { id: "W-EkenvTvyA", title: "Lexical resource" },
  sound: { id: "2ANrFWj7LRA", title: "Pronunciation" },
  hendrik: { id: "HvdcDzG56ik", title: "Hendrik · Part 3", band: "7" },
  monika: { id: "Cy-OmEB-L1w", title: "Monika · Part 3", band: "8" },
  kopi: { id: "-ifJ2wscElY", title: "Kopi · Part 3", band: "8" }
};

// Each day has one task and criterion, one four-minute drill, and a focus for each source.
const DAY_ROWS = [
  ["t1", "task", "Write a two-sentence overview for the audiences graph. Cover the timing of peak radio and peak TV use.", "media", "Find where the writer compares the timing of the two peaks.", "tourism", "Underline the writer’s position in the opening.", "flow", 12, "Listen for how a candidate moves from their answer to a reason."],
  ["t2", "task", "Write your position on the tourism question in one sentence. Add two reasons that you could develop.", "bricks", "Look for a clear overview. Draft one if the script’s opening leaves it unclear.", "tourism", "Check how the opening answers the question about outweighing.", "flow", 82, "Listen for how the Band 8 speaker develops a point without drifting."],
  ["t1", "cohesion", "Group the brick-making stages into two body paragraphs. Give each group a short label and write one transition between them.", "bricks", "Find the expression that moves the description from one stage to the next.", "health", "Notice how the writer introduces the other side of the argument.", "flow", 12, "Notice the signpost that tells you why an example is coming."],
  ["t2", "cohesion", "Write a claim about public transport and two sentences that explain it. Use a precise noun phrase to refer back to the claim.", "media", "Trace references to the same audience over two sentences.", "health", "Pick a paragraph and identify the claim, reason and example.", "flow", 82, "Listen for a reference to an earlier idea that helps the answer flow."],
  ["t1", "lexical", "Write three short sentences about radio or TV using peak at, fall to and overtake. Check each verb against the graph.", "media", "Find one expression for a high point and check it against the graph.", "tourism", "Find two different ways the writer refers to the effects of tourism.", "words", 0, "Listen for one precise phrase you could adapt when you speak."],
  ["t2", "lexical", "Write two sentences about training or transport using proficient in and a viable alternative to.", "bricks", "Choose a precise verb for one process stage and check what it acts on.", "tourism", "Pick one familiar word used in a precise collocation.", "words", 0, "Listen for how a speaker expresses a specific meaning with a short phrase."],
  ["t1", "grammar", "Turn two brick-making steps into a passive sentence and a reduced passive relative clause.", "bricks", "Find a passive and identify which material receives the action.", "health", "Find a modal verb and explain how it changes the strength of the claim.", "grammar", 12, "Listen for a subordinate clause and identify its main clause."],
  ["t2", "grammar", "Imagine a tax on polluting vehicles. Write a realistic first conditional and a hypothetical second conditional about it.", "media", "Find a comparison and check that the two figures use the same units.", "health", "Find a sentence that combines two ideas and identify the connecting structure.", "grammar", 101, "Listen for how the Band 8 speaker controls a longer sentence."],
  ["t1", "task", "Pick three figures from the audiences graph that support its main comparison. Explain in one line why each matters.", "media", "Check which values the writer uses to support their main comparison.", "tourism", "Identify one detail that directly supports the writer’s overall judgement.", "sound", 0, "Listen for the stressed word in a comparison."],
  ["t2", "task", "Write one reason that tourism benefits local people, then explain who benefits and how.", "bricks", "Name the first and last stages and check them against the response.", "upbringing", "Find a supporting idea and see how far the writer develops it.", "kopi", 0, "Notice how an explanation extends beyond the initial answer."],
  ["t2", "cohesion", "Take two sentences beginning Firstly and Moreover. Rewrite the second to refer back with this policy or this change.", "media", "Check what a reference word points to in the preceding sentence.", "health", "Find where sequencers are close together. Try removing one while keeping the link clear.", "flow", 12, "Notice which linking expression contributes most to clarity."],
  ["t1", "lexical", "Write paired descriptions of a rise by eight points and a rise to 28%. Then explain the difference.", "freight", "Find the starting and ending quantities reported for a single transport mode.", "tourism", "Find a phrase that is more precise than good or bad.", "words", 0, "Listen for a precise word replacing a more general one."],
  ["t2", "grammar", "Combine a benefit and drawback of tourism into one concessive sentence. Then rewrite it using despite + noun phrase.", "bricks", "Find a sentence where sequence is expressed through clause structure.", "tourism", "Identify a dependent clause and the idea it qualifies.", "grammar", 101, "Listen for where a complex clause ends and the main idea resumes."],
  ["t1", "cohesion", "Write three brick-making stages in order. Use once to mark a required prior step and meanwhile only if steps genuinely overlap.", "bricks", "Find where two stages could be joined more clearly.", "health", "Pick a transition whose meaning is contrast rather than addition.", "flow", 12, "Listen for how a contrast is introduced and resolved."],
  ["t2", "lexical", "Use mitigate the impact of and a disproportionate burden in two sentences about energy costs.", "media", "Link one trend verb to the actual shape of the line.", "health", "Find a phrase that narrows a claim to a particular group.", "words", 0, "Listen for a phrase that narrows or qualifies a claim."],
  ["t1", "grammar", "Rewrite two audiences comparisons using whereas and that of. Check that you are comparing like with like.", "media", "Check the subject and verb of one sentence about a past trend.", "tourism", "Find a comparative structure and identify the two things compared.", "grammar", 12, "Listen for accurate tense or agreement in a longer answer."],
  ["t2", "task", "Write a short counterargument on future health. Then explain in one sentence why your position still holds.", "bricks", "Find one detail that helps the reader reconstruct the whole process.", "health", "Find the view the writer considers and then rejects.", "flow", 82, "Listen for how a speaker qualifies their own position."],
  ["t2", "cohesion", "Write three sentences about a policy: one claim, one explanation and one example. Use additionally only if adding a separate point.", "freight", "Check which transport modes the writer compares in the same paragraph.", "upbringing", "Identify the function of each body paragraph in a few words.", "monika", 0, "Listen for which sentence a supporting detail develops."],
  ["t1", "task", "Sketch an overview and two detail groups for the audiences graph. Check that you describe audiences, times and the comparison.", "media", "Read the examiner’s note about the opening. Decide what information you would add.", "health", "Check if the last paragraph is consistent with the opening.", "sound", 0, "Listen for how stress highlights important information."],
  ["t2", "grammar", "Write a mixed conditional about a past decision that affects cities now. Mark which clause refers to the present.", "bricks", "Find what an -ing or participle phrase refers to.", "health", "Identify one structure used to present a possibility rather than a certainty.", "grammar", 101, "Listen for how verb forms distinguish possibility from fact."],
  ["t2", "lexical", "Correct these combinations in full sentences: an advice, many research, fewer pollution. Use each corrected noun in a policy example.", "media", "Locate a countable measurement and check how the quantity is expressed.", "tourism", "Pick one noun phrase and think of a natural verb that goes with it.", "words", 0, "Listen for one natural verb–noun combination."],
  ["t1", "cohesion", "Write a three-sentence detail paragraph about the audiences graph. Make the second sentence refer to the first using this figure.", "media", "Read two adjacent sentences and identify what links them.", "health", "Spot a paragraph that could be split when the subject changes.", "flow", 12, "Listen for the moment the speaker changes to a related point."],
  ["t2", "task", "Plan a two-question answer: why people work remotely and how this affects cities. Write one clear claim for each question.", "bricks", "Identify a stage the answer gives extra detail about and assess its importance.", "tourism", "Check how the answer covers both the benefits and the negative impacts.", "hendrik", 0, "Listen for a direct answer to the question before supporting detail."],
  ["t1", "grammar", "Write two brick-process sentences, one using once + clause and one using before + -ing. Check the order of the actions.", "bricks", "Find one short sequence and rewrite it using once or before.", "health", "Choose a short sentence and see if joining it to a neighbour clarifies the link.", "grammar", 12, "Listen for the relationship expressed by a connecting clause."],
  ["t2", "lexical", "Write two sentences about education using allocate funding to and equitable access to. Name who benefits in each sentence.", "freight", "Check plateaued against the line it describes. Explain why remain stable would also fit that stretch.", "tourism", "Find one word that conveys degree or scale accurately.", "words", 0, "Listen for a word that makes the degree of a claim clearer."],
  ["t2", "cohesion", "Draft one paragraph with a claim, mechanism and consequence. Read it back and replace any vague this with a specific reference.", "bricks", "Find where subject repetition helps the reader track the material through successive stages.", "health", "Read the examiner’s cohesion feedback and rewrite one connection in simpler language.", "flow", 82, "Listen for a reference that makes a repeated noun unnecessary."],
  ["t1", "lexical", "Choose two audience figures and write one accurate comparison using approximately and one using just over or just under.", "media", "Check the wording of one estimate against the graph.", "tourism", "Pick one well-chosen collocation and note the topic where you could reuse it.", "sound", 0, "Listen to how the speaker groups words around an important detail."],
  ["t2", "grammar", "Write a concession about remote work, then add a conditional about when a hybrid policy could work. Check both clauses for agreement.", "bricks", "Choose a passive clause and rewrite it in the active voice to check who does the action.", "upbringing", "Find a complex sentence, then check clause boundaries and punctuation.", "grammar", 101, "Listen for a change of structure between neighbouring sentences."],
  ["t2", "task", "Write a thesis, two paragraph claims and a one-sentence conclusion for the tourism question. Check that all four lines support the same judgement.", "freight", "Explain in one sentence whether the response captures the main comparison.", "tourism", "Check whether the conclusion follows from the arguments in the body.", "flow", 82, "Listen for how supporting details contribute to one overall answer."],
  ["t2", "grammar", "Pick one sentence from an earlier drill. Correct its tense, articles and punctuation, then rewrite it using one useful complex structure.", "bricks", "Find one sentence worth emulating and explain why its structure suits a process.", "health", "Compare one strength and one improvement from the examiner’s grammar comments.", "grammar", 101, "Choose one natural structure to practise in your own spoken answer."]
];

const PLAN_START = "2026-12-21";
const DAY_MS = 86_400_000;
// Keep the original lesson numbers so drafts and progress still match their lessons.
const PLAN_LESSONS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 14, 11, 12, 15, 16, 20, 19, 29, 30];
const STUDY_DAYS = PLAN_LESSONS.map((lesson, index) => {
  const [task, criterion, drill, task1, task1Focus, task2, task2Focus, video, start, listening] =
    DAY_ROWS[lesson - 1];
  return {
    date: new Date(Date.parse(PLAN_START) + index * DAY_MS).toISOString().slice(0, 10),
    progressKey: lesson - 1,
    task, criterion, drill,
    writing: [[WRITING_MODELS[task1], task1Focus], [WRITING_MODELS[task2], task2Focus]],
    video: { ...SPEAKING_MODELS[video], start, listening }
  };
});
