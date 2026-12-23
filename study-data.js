const TASKS = {
  t1: { name: "Task 1", description: "Charts, maps and processes" },
  t2: { name: "Task 2", description: "Essays and arguments" }
};

const CRITERIA = {
  cohesion: "Coherence and Cohesion",
  lexical: "Lexical Resource",
  grammar: "Grammatical Range and Accuracy"
};

const GUIDANCE = {
  t1: {
    cohesion: "Group similar figures or successive stages. Use links such as whereas, at the next stage and this figure where the relationship is clear.",
    lexical: "Choose the phrase that matches the visual. A figure can level off, fluctuate or remain stable. Search for ‘process diagrams’ to find vocabulary for describing stages, materials and life cycles.",
    grammar: "Practise comparative clauses, relative clauses and passive process descriptions. Match the tense to the dates or stages shown."
  },
  t2: {
    cohesion: "Build each paragraph around one point. Use additions, contrasts and references such as additionally, nevertheless and this approach to show how ideas connect.",
    lexical: "Practise precise collocations for familiar topics, such as proficient in, mitigate the impact of and a viable alternative to.",
    grammar: "Practise conditional sentences, concessive clauses, inversion and reduced clauses. Use the structure that makes the relationship between your ideas clear."
  }
};

// Prompts are shared across tasks where the same card is useful.
const SKILL_CARDS = [
  ["group-figures", ["t1"], "cohesion", "Group figures by a clear feature", "Travel by car and rail rose, while bus travel and walking fell. How would you split the details?", "Describe the growing modes in one paragraph and the declining modes in another.", "Car and rail travel both rose. By contrast, fewer journeys were made by bus or on foot.",
    "سفر با خودرو و قطار بیشتر شد، اما سفر با اتوبوس و رفت‌وآمد پیاده کاهش یافت.", "While travel by car and train increased, the number of journeys by bus or on foot fell."],
  ["this-figure", ["t1"], "cohesion", "Refer back with this figure", "The share stood at 24% in 2010. Link the next value without repeating the full subject.", "Use this figure when it clearly points to one previously mentioned value.", "The share stood at 24% in 2010. This figure then rose to 31%.",
    "این سهم در سال ۲۰۱۰ برابر با ۲۴ درصد بود و سپس به ۳۱ درصد رسید.", "After standing at 24% in 2010, the share climbed to 31%."],
  ["contrast-pattern", ["t1", "t2"], "cohesion", "A different pattern can be seen in …", "Introduce a contrast in a new sentence and name the group that behaves differently.", "Use the pattern when describing two genuinely different results. Show the difference immediately.", "Cycling declined in the suburbs. A different pattern can be seen in the city centre, where it became more common.",
    "دوچرخه‌سواری در حومهٔ شهر کمتر شد، اما در مرکز شهر رواج بیشتری پیدا کرد.", "Cycling became more common in the city centre, whereas it declined in the suburbs."],
  ["taken-together", ["t1", "t2"], "cohesion", "Taken together, …", "Combine two observations into a single point.", "Use this pattern when the facts already introduced support a shared conclusion.", "Taken together, the two figures show that rail and bus travel made up more than half of all trips.",
    "با جمع کردن این دو رقم می‌بینیم که قطار و اتوبوس روی‌هم بیش از نیمی از کل سفرها را تشکیل می‌دادند.", "The combined figures show that over half of all trips were made by train or bus."],
  ["paragraph-chain", ["t2"], "cohesion", "Link a claim to its consequence", "A city builds more flats close to stations. Link this policy to a possible benefit without simply adding a transition word.", "Name what the reference points to, then explain the consequence.", "Building more flats near stations would put more residents within walking distance of public transport, making it easier to commute without a car.",
    "ساخت آپارتمان‌های بیشتر در نزدیکی ایستگاه‌ها باعث می‌شود افراد بیشتری بتوانند پیاده به وسایل حمل‌ونقل عمومی دسترسی پیدا کنند و بدون خودرو راحت‌تر رفت‌وآمد کنند.", "With more flats built near stations, more residents could walk to public transport and commute more easily without a car."],
  ["a-related-consideration", ["t2"], "cohesion", "A related consideration is whether …", "Move from the cost of a policy to a related issue about who benefits.", "Follow whether with a full clause. Make the connection to the preceding idea explicit.", "A related consideration is whether the people most in need can access the subsidy.",
    "مسئلهٔ مرتبط دیگری این است که آیا کسانی که بیشترین نیاز را دارند می‌توانند از این یارانه استفاده کنند.", "We should also consider whether the subsidy is accessible to those who need it most."],
  ["even-so", ["t2"], "cohesion", "Even so, …", "Acknowledge a drawback and connect it to a judgement that still holds.", "Use even so or nevertheless when the second point remains true despite the first.", "Rural bus routes are expensive to operate. Even so, they may be essential for residents without a car.",
    "ادارهٔ خطوط اتوبوس‌رانی روستایی پرهزینه است، اما این خطوط ممکن است برای ساکنانی که خودرو ندارند ضروری باشند.", "Despite their high operating costs, rural bus routes may be essential for residents who do not own a car."],
  ["parallel-comparison", ["t1"], "grammar", "Compare equivalent measures", "Fix: The population of Leeds was higher than York.", "Use that of to avoid repeating a singular measure when the reference is clear.", "The population of Leeds was higher than that of York.",
    "جمعیت لیدز از جمعیت یورک بیشتر بود.", "Leeds had a larger population than York.", "Start with the population of Leeds. Compare both populations without repeating the noun."],
  ["with-clause", ["t1"], "grammar", "With + noun + -ing for a supporting detail", "Both modes gained users. Rail rose fastest. Combine the two facts using with.", "Use the with-clause to attach a related detail. Choose a subject that can perform the -ing action.", "Both modes gained users, with rail recording the faster increase.",
    "تعداد کاربران هر دو شیوهٔ حمل‌ونقل بیشتر شد، اما این افزایش در بخش ریلی سریع‌تر بود.", "Although both modes attracted more users, rail saw the faster rise.", "Put both facts in one sentence. Attach the detail about rail using with and an -ing verb."],
  ["what-stands-out", ["t1"], "grammar", "What stands out is that …", "Highlight the only category to fall after 2010.", "Use a what-clause to introduce the main observation and follow is with a that-clause.", "What stands out is that domestic travel was the only category to decline after 2010.",
    "نکتهٔ قابل‌توجه این است که بعد از سال ۲۰۱۰ فقط سفرهای داخلی کاهش یافت.", "Domestic travel was the only category to fall after 2010, a particularly noticeable change.", "Use a clause beginning with what to introduce the main observation."],
  ["of-great-benefit", ["t2"], "grammar", "Of great benefit · be + of + noun phrase", "Rewrite ‘Free public transport can be very beneficial to low-income households’ using a noun phrase after of.",
    "Use be + of + noun phrase with established combinations. Very beneficial → of great benefit to someone. Very useful → of great use to someone or for doing something. Very important → of great importance. Very valuable → of great value.",
    "Free public transport can be [[of great benefit to]] low-income households.",
    "حمل‌ونقل عمومی رایگان می‌تواند برای خانوارهای کم‌درآمد بسیار سودمند باشد.",
    "Free public transport can be very beneficial to low-income households.", "Replace the adjective with a phrase beginning with of. Use the noun form of beneficial."],
  ["compound-complex", ["t1", "t2"], "grammar", "Compound-complex sentence", "Combine one time clause and two independent clauses in a sentence about recycling.",
    "A compound-complex sentence has at least two independent clauses and at least one dependent clause. Here, the opening Once clause is dependent. ‘The flakes are washed’ and ‘any remaining labels are removed’ are independent clauses joined by and. Use a comma after the opening clause and before the conjunction joining the independent clauses.",
    "[[Once the bottles have been crushed]], the flakes are washed, [[and]] any remaining labels are removed.",
    "پس از خرد شدن بطری‌ها، تکه‌های پلاستیک را می‌شویند و برچسب‌های باقی‌مانده را جدا می‌کنند.",
    "The flakes are washed once the bottles have been crushed, and any remaining labels are removed.", "Begin with a time clause using once. Then join two clauses that could each stand alone."],
  ["complex-multiple-dependent", ["t1", "t2"], "grammar", "Complex sentence with multiple dependent clauses (complex-complex)", "Combine a relative clause and a time clause in a sentence with one independent clause.",
    "A complex sentence can have one independent clause and several dependent clauses. Here, ‘The bottles are crushed’ is the main clause, ‘that pass inspection’ identifies which bottles, and ‘before they are washed’ gives the sequence. The defining relative clause takes no commas.",
    "The bottles [[that pass inspection]] are crushed [[before they are washed]].",
    "بطری‌هایی را که در بازرسی تأیید می‌شوند، پیش از شست‌وشو خرد می‌کنند.",
    "Once the bottles that pass inspection have been crushed, they are washed.", "Use a that-clause to identify the bottles and a before-clause to show the order of the stages."]
];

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
  if (transitions.has(use) || use === "Introducing a chart") return ["cohesion", [deck]];
  return ["lexical", [deck]];
}

const STUDY_CARDS = [
  ...SKILL_CARDS.map(([key, tasks, criterion, title, prompt, meaning, example, persianPrompt, alternate, grammarCue]) => ({
    id: "skill:" + key, tasks, criterion, title, prompt, meaning, example, persianPrompt, alternate, grammarCue
  })),
  ...WRITING_WORDS.map(row => {
    const [deck, use, title, ipa, meaning, persian, example, note, topic, prompt, persianPrompt, alternate, grammarCue] = row;
    const [criterion, tasks] = classifyWord(row);
    return {
      id: deck + ":" + title.toLowerCase().replace(/[^a-z]+/g, "-"),
      tasks, criterion, title, ipa, meaning, persian, example, note, topic, prompt, persianPrompt, alternate, grammarCue
    };
  }),
  ...WRITING_PARAPHRASES.map(({ id, cat, topic, fa, groups }) => ({
    id: "paraphrase:" + id, tasks: [cat], criterion: "grammar", title: "Rewrite · " + topic,
    prompt: "Express the meaning below in English. Try two sentence structures.", persian: fa, groups
  }))
];

const SAMPLE_PDF = "https://ielts.org/cdn/Sample-tests/ielts-academic-writing-sample-tasks-2023.pdf";
const MEDIA_TRANSCRIPT = "https://www.ielts.edu.vn/noi-dung/bai-mau-ielts-writing-task-1-radio-and-television-audiences-line-graph.html";
const BRICKS_TRANSCRIPT = "https://assets.ctfassets.net/unrdeg6se4ke/6oqu4QB4gp2zGcQLfWuzWz/e03846373a86a36e6160b62c1dd15f3e/IELTS_Academic_Writing_Task_1_-_Sample_task_2_-_Answers.pdf";
const BAND_7_ESSAYS = "https://www.ieltsbuddy.com/ielts-band-7-essay-samples.html";
const CAMBRIDGE_FREIGHT = "https://teach-edu.org/1-line-graph-questions--ielts-past-papers-sample-papers-writing-task-1-line-graph";
const REGIONAL_BUSINESS = "https://ieltsonlinetests.com/band-8-essay-samples/band-8-essay-sample";
const textLink = (page, excerpt) => page + "#:~:text=" + encodeURIComponent(excerpt);
const WRITING_MODELS = {
  media: {
    title: "Radio and television audiences", band: "7", question: SAMPLE_PDF + "#page=4",
    answer: textLink(MEDIA_TRANSCRIPT, "The bold graph shows the television audiences throughout the day")
  },
  bricks: {
    title: "How bricks are manufactured", band: "7", question: SAMPLE_PDF + "#page=5",
    answer: BRICKS_TRANSCRIPT
  },
  freight: {
    title: "UK freight by transport mode", band: "8", question: textLink(CAMBRIDGE_FREIGHT, "QUESTION PAPER 7"),
    answer: textLink(CAMBRIDGE_FREIGHT, "The line graph illustrates the quantities of goods transported")
  },
  migration: {
    title: "Young people moving to cities", band: "7",
    question: textLink(BAND_7_ESSAYS, "Young people are leaving their homes in rural areas"),
    answer: textLink(BAND_7_ESSAYS, "The comparison of standards of the cities")
  },
  sports: {
    title: "Why people take part in dangerous sports", band: "7",
    question: textLink(BAND_7_ESSAYS, "Large numbers of people participate in sports"),
    answer: textLink(BAND_7_ESSAYS, "Today many games are being played all over the world")
  },
  regional: {
    title: "Moving businesses to regional areas", band: "8",
    question: textLink(REGIONAL_BUSINESS, "In some countries, governments are encouraging industries and businesses"),
    answer: textLink(REGIONAL_BUSINESS, "With the dramatic increase in population globally")
  }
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

// Each day has one task and criterion and a focus for each source.
const DAY_ROWS = [
  ["t1", "cohesion", "media", "Find the phrase that introduces the contrast between the two peaks.", "migration", "Compare the position at the end of the introduction with the conclusion.", "flow", 12, "Listen for how a candidate moves from their answer to a reason."],
  ["t2", "cohesion", "bricks", "Look for a clear overview. Draft one if the script’s opening leaves it unclear.", "migration", "Trace how the writer moves from reasons for migrating to the drawbacks.", "flow", 82, "Listen for how the Band 8 speaker develops a point without drifting."],
  ["t1", "cohesion", "bricks", "Find the expression that moves the description from one stage to the next.", "sports", "Notice how the writer shifts from reasons for taking part to safety measures.", "flow", 12, "Notice the signpost that tells you why an example is coming."],
  ["t2", "cohesion", "media", "Trace references to the same audience over two sentences.", "sports", "Pick a paragraph and identify the claim, reason and example.", "flow", 82, "Listen for a reference to an earlier idea that helps the answer flow."],
  ["t1", "lexical", "media", "Find one expression for a high point and check it against the graph.", "migration", "Find two expressions the writer uses to describe employment or education.", "words", 0, "Listen for one precise phrase you could adapt when you speak."],
  ["t2", "lexical", "bricks", "Choose a precise verb for one process stage and check what it acts on.", "migration", "Pick one familiar word used in a precise collocation.", "words", 0, "Listen for how a speaker expresses a specific meaning with a short phrase."],
  ["t1", "grammar", "bricks", "Find a passive and identify which material receives the action.", "sports", "Find a modal verb and explain how it changes the strength of the claim.", "grammar", 12, "Listen for a subordinate clause and identify its main clause."],
  ["t2", "grammar", "media", "Find a comparison and check that the two figures use the same units.", "sports", "Find a sentence that combines two ideas and identify the connecting structure.", "grammar", 101, "Listen for how the Band 8 speaker controls a longer sentence."],
  ["t1", "lexical", "media", "Find two phrases that describe rising or falling audience figures.", "migration", "Identify one detail that directly supports the writer’s overall judgement.", "sound", 0, "Listen for the stressed word in a comparison."],
  ["t2", "lexical", "bricks", "Name the first and last stages and check them against the response.", "regional", "Find one precise collocation the writer uses to develop an idea.", "kopi", 0, "Notice how an explanation extends beyond the initial answer."],
  ["t2", "cohesion", "media", "Check what a reference word points to in the preceding sentence.", "sports", "Look at the opening of the safety paragraph and find the words that connect it to the previous discussion.", "flow", 12, "Notice which linking expression contributes most to clarity."],
  ["t1", "lexical", "freight", "Find the starting and ending quantities reported for a single transport mode.", "migration", "Find a precise expression for the cost of living or competition for jobs.", "words", 0, "Listen for a precise word replacing a more general one."],
  ["t2", "grammar", "bricks", "Find a sentence where sequence is expressed through clause structure.", "migration", "Identify a dependent clause and the idea it qualifies.", "grammar", 101, "Listen for where a complex clause ends and the main idea resumes."],
  ["t1", "cohesion", "bricks", "Find where two stages could be joined more clearly.", "sports", "Pick a transition whose meaning is contrast rather than addition.", "flow", 12, "Listen for how a contrast is introduced and resolved."],
  ["t2", "lexical", "media", "Link one trend verb to the actual shape of the line.", "sports", "Find a phrase that describes how players qualify to take part.", "words", 0, "Listen for a phrase that narrows or qualifies a claim."],
  ["t1", "grammar", "media", "Check the subject and verb of one sentence about a past trend.", "migration", "Find a comparative structure and identify the two things compared.", "grammar", 12, "Listen for accurate tense or agreement in a longer answer."],
  ["t2", "cohesion", "bricks", "Find one detail that helps the reader reconstruct the whole process.", "sports", "Find a risk the writer recognises and the measure they propose to reduce it.", "flow", 82, "Listen for how a speaker qualifies their own position."],
  ["t2", "cohesion", "freight", "Check which transport modes the writer compares in the same paragraph.", "regional", "Identify the function of each body paragraph in a few words.", "monika", 0, "Listen for which sentence a supporting detail develops."],
  ["t1", "grammar", "media", "Read the examiner’s comments on verb forms and find a sentence where you would change the tense.", "sports", "Check if the last paragraph is consistent with the opening.", "sound", 0, "Listen for how stress highlights important information."],
  ["t2", "grammar", "bricks", "Find what an -ing or participle phrase refers to.", "sports", "Identify one structure used to present a possibility rather than a certainty.", "grammar", 101, "Listen for how verb forms distinguish possibility from fact."],
  ["t2", "lexical", "media", "Locate a countable measurement and check how the quantity is expressed.", "migration", "Pick one noun phrase and think of a natural verb that goes with it.", "words", 0, "Listen for one natural verb–noun combination."],
  ["t1", "cohesion", "media", "Read two adjacent sentences and identify what links them.", "sports", "Spot a paragraph that could be split when the subject changes.", "flow", 12, "Listen for the moment the speaker changes to a related point."],
  ["t2", "lexical", "bricks", "Identify a stage the answer gives extra detail about and assess its importance.", "migration", "Check how the answer covers both the benefits and the negative impacts.", "hendrik", 0, "Listen for a direct answer to the question before supporting detail."],
  ["t1", "grammar", "bricks", "Find one short sequence and rewrite it using once or before.", "sports", "Choose a short sentence and see if joining it to a neighbour clarifies the link.", "grammar", 12, "Listen for the relationship expressed by a connecting clause."],
  ["t2", "lexical", "freight", "Check plateaued against the line it describes. Explain why remain stable would also fit that stretch.", "migration", "Find one word that conveys degree or scale accurately.", "words", 0, "Listen for a word that makes the degree of a claim clearer."],
  ["t2", "cohesion", "bricks", "Find where subject repetition helps the reader track the material through successive stages.", "sports", "Read the cohesion feedback and identify the main point of each body paragraph.", "flow", 82, "Listen for a reference that makes a repeated noun unnecessary."],
  ["t1", "lexical", "media", "Check the wording of one estimate against the graph.", "migration", "Pick one well-chosen collocation and note the topic where you could reuse it.", "sound", 0, "Listen to how the speaker groups words around an important detail."],
  ["t2", "grammar", "bricks", "Choose a passive clause and rewrite it in the active voice to check who does the action.", "regional", "Find a complex sentence, then check clause boundaries and punctuation.", "grammar", 101, "Listen for a change of structure between neighbouring sentences."],
  ["t2", "cohesion", "freight", "Explain in one sentence whether the response captures the main comparison.", "migration", "Trace a phrase in the conclusion back to the body paragraph it refers to.", "flow", 82, "Listen for how supporting details contribute to one overall answer."],
  ["t2", "grammar", "bricks", "Find one sentence worth emulating and explain why its structure suits a process.", "sports", "Compare one strength and one improvement from the examiner’s grammar comments.", "grammar", 101, "Choose one natural structure to practise in your own spoken answer."]
];

const PLAN_START = "2026-12-21";
const DAY_MS = 86_400_000;
// Keep the original lesson numbers so progress still match their lessons.
const PLAN_LESSONS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 14, 11, 12, 15, 16, 20, 19, 29, 30];
const STUDY_DAYS = PLAN_LESSONS.map((lesson, index) => {
  const [task, criterion, task1, task1Focus, task2, task2Focus, video, start, listening] =
    DAY_ROWS[lesson - 1];
  return {
    date: new Date(Date.parse(PLAN_START) + index * DAY_MS).toISOString().slice(0, 10),
    progressKey: lesson - 1,
    task, criterion,
    writing: [[WRITING_MODELS[task1], task1Focus], [WRITING_MODELS[task2], task2Focus]],
    video: { ...SPEAKING_MODELS[video], start, listening }
  };
});
