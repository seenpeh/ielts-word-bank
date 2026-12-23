// [original deck, use, term, IPA, English, Persian, example, note, topic, prompt, Persian sentence, alternate example, grammar cue]
const WRITING_WORDS = [
    ["t1", "Share and proportion", "represent", "", "to be a particular share of a total", "نشان‌دهنده‌ی سهم، معادل بودن", "Women [[represent]] 45% of the workforce.", ""],
    ["t1", "Share and proportion", "account for", "", "to make up a particular proportion of a whole", "سهم … را داشتن", "Rent [[accounts for]] 35% of household spending.", ""],
    ["t1", "Share and proportion", "make up", "", "to form a part of a whole", "تشکیل دادن", "Young people [[make up]] nearly half of the audience.", ""],
    ["t1", "Share and proportion", "comprise", "", "to consist of; the whole comprises the parts", "شامل بودن، متشکل از … بودن", "The workforce [[comprises]] 60% women and 40% men.", "The whole comprises the parts. In formal writing, avoid “is comprised of”."],
    ["t1", "Share and proportion", "constitute", "", "to form a part of a whole", "تشکیل دادن، به شمار آمدن", "Imports [[constitute]] roughly a third of total supply.", "Spelling: constitute (not constitue)."],
    ["t1", "Share and proportion", "be concentrated in", "", "to be gathered mainly in one place or group", "در یک مکان یا گروه متمرکز بودن، انباشته بودن", "Most of the population is [[concentrated in]] urban areas.", "Use it with a place or a group of people."],

    ["t1", "Notable change", "substantially", "", "by a large amount", "به‌طور قابل‌توجه", "Sales rose [[substantially]] between 2010 and 2015.", ""],
    ["t1", "Notable change", "significantly", "", "by an important, noticeable amount", "به‌طور معناداری، به‌طور قابل‌توجه", "Unemployment fell [[significantly]] after 2012.", "Spelling: significantly."],
    ["t1", "Notable change", "considerably", "", "by a large amount", "به‌میزان زیادی، به‌طور قابل‌ملاحظه", "Prices varied [[considerably]] from region to region.", ""],
    ["t1", "Notable change", "noticeably", "", "in a way that can be clearly seen", "به‌طور محسوس", "The figure dipped [[noticeably]] in March.", ""],

    ["t1", "Steady change", "gradual", "", "happening slowly, in small steps", "تدریجی", "There was a [[gradual]] decline in the number of smokers.", "Adjective. The adverb is gradually."],
    ["t1", "Steady change", "continuous", "", "without stopping or a break", "پیوسته، بی‌وقفه", "The graph shows a [[continuous]] rise in internet use.", ""],
    ["t1", "Steady change", "steadily", "", "at an even, regular rate", "به‌طور پیوسته و یکنواخت", "Enrolment grew [[steadily]] over the decade.", ""],

    ["t1", "Differences", "gap", "", "a space or difference between two amounts", "شکاف، فاصله", "The [[gap]] between rich and poor widened.", "Often: the gap between A and B."],
    ["t1", "Differences", "disparity", "", "a large difference, often an unfair one", "نابرابری، تفاوت فاحش", "There is a clear [[disparity]] between urban and rural incomes.", ""],
    ["t1", "Differences", "a marked difference", "", "a very obvious difference", "تفاوت آشکار", "There was [[a marked difference]] between the two age groups.", ""],
    ["t1", "Differences", "a marginal difference", "", "a very small difference", "تفاوت جزئی", "[[A marginal difference]] separated the two countries.", ""],
    ["t1", "Differences", "a negligible difference", "", "a difference so small it is not worth considering", "تفاوت ناچیز", "There was [[a negligible difference]] in the results for men and women.", ""],

    ["t1", "Future predictions", "is projected to", "", "is calculated to happen, based on current data", "بر اساس داده‌های فعلی پیش‌بینی می‌شود", "The population [[is projected to]] reach 10 million by 2040.", "Use for charts with future figures.",
      "", "", "بر اساس پیش‌بینی‌ها، جمعیت تا سال ۲۰۴۰ به ۱۰ میلیون نفر می‌رسد.", "Projections indicate that the population will reach 10 million by 2040.", "Start with the population and report the projection in the passive."],
    ["t1", "Future predictions", "is predicted to", "", "is said to be what will happen", "پیش‌بینی می‌شود", "Demand [[is predicted to]] double within ten years.", "",
      "", "", "پیش‌بینی می‌شود تقاضا ظرف ده سال دو برابر شود.", "Predictions suggest that demand will double within ten years.", "Start with demand and report the prediction in the passive."],
    ["t1", "Future predictions", "is expected to", "", "is thought likely to happen", "انتظار می‌رود", "Enrolment [[is expected to]] fall after 2025.", "",
      "", "", "انتظار می‌رود تعداد ثبت‌نام‌ها پس از سال ۲۰۲۵ کاهش پیدا کند.", "The expectation is that enrolment will decline after 2025.", "Start with enrolment and express the expectation in the passive."],
    ["t1", "Future predictions", "is forecast to", "", "is officially predicted, often using statistics", "پیش‌بینی می‌شود (معمولاً بر پایه‌ی آمار)", "Growth [[is forecast to]] slow to 2% next year.", "Forecast stays the same in the passive: is forecast.",
      "", "", "پیش‌بینی می‌شود رشد در سال آینده کندتر شود و به ۲ درصد برسد.", "According to the forecast, growth will slow to 2% next year.", "Start with growth and report the forecast in the passive."],
    ["t1", "Future predictions", "is estimated to", "", "is roughly calculated to be", "تخمین زده می‌شود", "The market [[is estimated to]] be worth $5 billion by 2030.", "",
      "", "", "تخمین زده می‌شود ارزش بازار تا سال ۲۰۳۰ به ۵ میلیارد دلار برسد.", "Estimates put the market’s value at $5 billion by 2030.", "Start with the market and report the estimate in the passive."],
    ["t1", "Future predictions", "will likely", "", "will probably", "احتمالاً", "Car ownership [[will likely]] continue to rise.", "Use: will likely + base verb.",
      "", "", "احتمالاً مالکیت خودرو همچنان افزایش خواهد یافت.", "Car ownership is likely to keep rising.", "Use a future verb and an adverb of probability."],

    ["t1", "Overtaking", "overtake", "", "to become greater than something that was previously higher", "پیشی گرفتن، سبقت گرفتن", "Mobile sales [[overtook]] desktop sales in 2016.", "Past tense: overtook."],
    ["t1", "Overtaking", "surpass", "", "to be or become greater than a figure, standard or achievement", "پیشی گرفتن، فراتر رفتن از", "In 2020, solar power output [[surpassed]] power output from coal.", ""],
    ["t1", "Overtaking", "exceed", "", "to be greater than a number or limit", "بیشتر بودن از، فراتر رفتن", "Exports [[exceeded]] imports throughout the period.", "No preposition: exceed something."],
    ["t1", "Overtaking", "outpace", "", "to grow faster than something else", "سریع‌تر رشد کردن از", "Growth in India [[outpaced]] that of Japan.", ""],
    ["t1", "Introducing a chart", "illustrates", "", "shows information clearly, usually in a graph, chart or diagram", "نشان می‌دهد، به تصویر می‌کشد (برای نمودار)", "The line graph [[illustrates]] changes in car ownership between 2000 and 2020.", "Natural for graphs, charts, maps and processes. Use it instead of shows."],
    ["t1", "Introducing a chart", "depicts", "", "shows something in a picture, map or diagram", "نشان می‌دهد، ترسیم می‌کند", "The two maps [[depict]] the town centre before and after redevelopment.", "Best for maps, diagrams and processes."],
    ["t1", "Introducing a chart", "provides information about", "", "gives facts and figures on a topic", "اطلاعاتی درباره‌ی … ارائه می‌دهد", "The table [[provides information about]] household spending in five countries.", "A good choice for tables."],
    ["t1", "Introducing a chart", "gives data on", "", "gives numbers or statistics on a topic", "داده‌هایی درباره‌ی … ارائه می‌دهد", "The table [[gives data on]] spending on food in five countries.", "Use for tables and charts full of numbers."],
    ["t1", "Introducing a chart", "compares", "", "shows the differences or similarities between two or more things", "مقایسه می‌کند", "The bar chart [[compares]] energy use in four countries.", "Use it only when the chart really compares items."],
    ["t1", "Introducing a chart", "presents", "", "shows information in an organised way", "ارائه می‌دهد", "The pie chart [[presents]] the sources of the country’s electricity.", "Neutral and safe for almost any chart."],
    ["t1", "Introducing a chart", "outlines", "", "gives the main points or stages of something", "خطوط اصلی … را بیان می‌کند", "The diagram [[outlines]] the main stages of recycling plastic.", "Works best for processes and diagrams."],

    ["t1", "Number, amount and percentage", "the number of", "", "how many; used with countable nouns", "تعداد", "[[The number of]] cars sold fell sharply in 2009.", "Countable nouns only: the number of cars, the amount of water."],
    ["t1", "Number, amount and percentage", "the figure for", "", "the number or amount recorded for something", "رقم مربوط به، آمار …", "[[The figure for]] car ownership rose from 20% to 35%.", "Works with both countable and uncountable nouns, so it is safe in every chart."],
    ["t1", "Number, amount and percentage", "the total number of", "", "the full count of something, added together", "تعداد کل", "[[The total number of]] visitors reached two million in 2018.", ""],
    ["t1", "Number, amount and percentage", "the amount of", "", "how much; used with uncountable nouns", "مقدار", "[[The amount of]] water used in homes doubled.", "Uncountable nouns only: the amount of water, money, energy."],
    ["t1", "Number, amount and percentage", "the volume of", "", "the amount of a liquid, traffic or passengers", "حجم", "[[The volume of]] traffic on the bridge doubled.", "Natural with liquids, traffic and passengers."],
    ["t1", "Number, amount and percentage", "the quantity of", "", "the amount of goods or materials", "مقدار (برای کالا و مواد)", "[[The quantity of]] coal imported fell sharply.", "Natural with goods and materials. It sounds odd with people or cars."],
    ["t1", "Number, amount and percentage", "the level of", "", "how high or low something is", "سطح، میزان", "[[The level of]] energy consumption fell by 10%.", "Common with consumption, production and pollution."],
    ["t1", "Number, amount and percentage", "the proportion of", "", "a part of a whole, as a fraction or percentage", "نسبت", "[[The proportion of]] women in the workforce rose to 45%.", ""],
    ["t1", "Number, amount and percentage", "the share of", "", "the part of a total that belongs to something", "سهم", "[[The share of]] renewable energy doubled in ten years.", ""],
    ["t1", "Number, amount and percentage", "the rate of", "", "how fast or how often something happens", "نرخ", "[[The rate of]] unemployment fell from 8% to 5%.", "Use rate only for real rates, such as unemployment, crime and birth. Never write “the rate of people”. Write “the number of people”."],

    ["t1", "Time periods", "over a ten-year period", "", "during a span of ten years", "در طول یک دوره‌ی ده‌ساله", "Sales rose steadily [[over a ten-year period]].", "Inside a compound, year stays singular: a ten-year period (not ten-years)."],
    ["t1", "Time periods", "during the period from … to …", "", "formal way to give a start and end date", "در بازه‌ی … تا …", "[[During the period from]] 1990 [[to]] 2010, car ownership tripled.", ""],
    ["t1", "Time periods", "spanning", "", "covering a length of time", "که … را در بر می‌گیرد", "The graph shows data [[spanning]] two decades.", "Use it after a noun: data spanning 50 years."],
    ["t1", "Time periods", "throughout", "", "during the whole of a period", "در سراسر", "Prices rose [[throughout]] the twentieth century.", "It means during all of the period, with no break."],
    ["t1", "Time periods", "in the years", "", "in each of the years named", "در سال‌های", "The table compares prices [[in the years]] 1863 and 1927.", "Use it instead of repeating “in 1863 and in 1927”."],

    ["t1", "Age groups", "in their twenties", "", "aged between 20 and 29", "افراد بیست‌ساله (۲۰ تا ۲۹ سال)", "People [[in their twenties]] spent the most time online.", "Twenties means 20–29, not 20–30. For an exact range use an age bracket."],
    ["t1", "Age groups", "the 20–30 age bracket", "", "the group of people aged 20 to 30", "گروه سنی ۲۰ تا ۳۰", "[[The 20–30 age bracket]] had the highest unemployment rate.", "Also: age group, age band."],
    ["t1", "Age groups", "young adults", "", "people in their late teens and twenties, roughly", "جوانان", "[[Young adults]] made up the largest group of voters.", "Less exact than a number range. Use it when the range roughly fits."],
    ["t1", "Age groups", "the elderly", "", "old people as a group", "سالمندان", "[[The elderly]] spent more on healthcare than any other group.", "Always with the: the elderly (not “elderlies”)."],
    ["t1", "Age groups", "those aged 65 and above", "", "people who are 65 or older", "افراد ۶۵ سال و بالاتر", "[[Those aged 65 and above]] represented 15% of the population.", "Also: people over 65, those aged 65 or over."],

    ["t1", "Money and income", "spending on", "", "money spent on something", "هزینه‌ی … برای، خرج کردن برای", "[[Spending on]] education rose by 10%.", ""],
    ["t1", "Money and income", "expenditure on", "", "the amount of money spent on something (formal)", "هزینه‌ی … (رسمی)", "[[Expenditure on]] food rose slightly between 2005 and 2010.", "Always followed by on."],
    ["t1", "Money and income", "earnings", "", "money that a person or company gets from work or business", "درآمد (از کار یا کسب‌وکار)", "Average [[earnings]] rose in all regions.", ""],
    ["t1", "Money and income", "wages", "", "regular pay for work", "دستمزد", "Average [[wages]] in the service sector fell in 2012.", "Pay for workers, so it isn’t a general word for income."],
    ["t1", "Money and income", "revenue", "", "money that a company or government receives", "درآمد (شرکت یا دولت)", "Government [[revenue]] from tax fell in 2009.", "Use it for organisations, not for individual people."],

    ["t1", "Transport and networks", "commenced operations", "", "started working or running (formal for opened)", "شروع به کار کرد", "The Paris metro [[commenced operations]] in 1900.", "Formal. Use it as another way to say opened."],
    ["t1", "Transport and networks", "launch date", "", "the date when something began", "تاریخ شروع به کار", "The table gives the [[launch date]] of each metro system.", ""],
    ["t1", "Transport and networks", "route length", "", "the total length of a transport line", "طول مسیر", "[[Route length]] varied from 10 km to 400 km.", ""],
    ["t1", "Transport and networks", "total distance", "", "the sum of all the distances", "مسافت کل", "The [[total distance]] covered by the network was 400 km.", ""],
    ["t1", "Transport and networks", "network size", "", "the total size of a system of routes", "اندازه‌ی شبکه", "[[Network size]] was greatest in Tokyo.", ""],
    ["t1", "Transport and networks", "annual ridership", "", "the number of passengers who use a service in a year", "تعداد مسافران سالانه", "[[Annual ridership]] exceeded 100 million in London.", "Ridership already means passengers, so don’t add “the number of”."],
    ["t1", "Transport and networks", "passenger volume", "", "how many passengers travel", "حجم مسافران", "[[Passenger volume]] peaked in 2015.", ""],
    ["t1", "Transport and networks", "commuter numbers", "", "how many people travel regularly to work or study", "تعداد مسافران رفت‌وآمدی", "[[Commuter numbers]] peaked in 2015.", "Plural noun, so use were or rose, not was."],

    ["t1", "Changing the grammar", "how many / how much", "", "turns a number or an amount into a clause", "چند / چقدر (جمله‌ی پرسشی غیرمستقیم)", "The chart illustrates [[how many]] tourists visited Paris.", "Use how many with countable nouns and how much with uncountable ones. Keep normal word order: how many tourists visited (not did tourists visit).",
      "", "", "نمودار نشان می‌دهد چند گردشگر از پاریس بازدید کردند.", "The chart shows the number of tourists who visited Paris.", "Embed a question about the number of tourists inside a statement about the chart."],
    ["t1", "Changing the grammar", "a dramatic increase in", "", "turns verb + adverb into adjective + noun", "افزایش شدید در", "There was [[a dramatic increase in]] sales.", "Sales increased dramatically becomes There was a dramatic increase in sales.",
      "", "", "فروش به‌شدت افزایش یافت.", "Sales increased dramatically.", "Describe the change with a noun phrase."],
    ["t1", "Changing the grammar", "a 400-kilometre-long", "", "turns a relative clause into a compound adjective", "… ی ۴۰۰ کیلومتری", "The city has [[a 400-kilometre-long]] railway network.", "Keep the hyphens. The unit stays singular before the noun: a 400-kilometre network (not kilometres).",
      "", "", "شبکهٔ راه‌آهن این شهر ۴۰۰ کیلومتر طول دارد.", "The city’s railway network stretches for 400 kilometres.", "Put the length before the noun as one compound adjective."],

    ["link", "Giving reasons", "This is because", "", "to explain the reason for what you just said", "این به این دلیل است که…", "Many people work from home. [[This is because]] commuting is expensive.", ""],
    ["link", "Giving reasons", "The main reason is that", "", "to state the biggest cause", "دلیل اصلی این است که…", "[[The main reason is that]] fresh food is cheaper in rural areas.", ""],
    ["link", "Giving reasons", "This can be attributed to", "", "to say that something is caused by something else", "این را می‌توان به … نسبت داد", "Obesity has risen sharply. [[This can be attributed to]] poor diets.", "Followed by a noun or an -ing form."],
    ["link", "Giving reasons", "One key factor is", "", "to introduce an important cause", "یک عامل کلیدی … است", "[[One key factor is]] the rising cost of housing.", ""],

    ["link", "Adding a point", "Furthermore,", "", "to add a stronger extra point (formal)", "علاوه بر این، افزون بر این", "Cycling is cheap. [[Furthermore]], it keeps people fit.", ""],
    ["link", "Adding a point", "Moreover,", "", "to add an extra point that strengthens your argument", "به‌علاوه، افزون بر این", "Online classes are flexible. [[Moreover]], they cost less.", ""],
    ["link", "Adding a point", "In addition,", "", "to add another point", "همچنین، به‌علاوه", "[[In addition]], most students own a laptop.", ""],
    ["link", "Adding a point", "Additionally,", "", "to add another point", "همچنین، علاوه بر آن", "[[Additionally]], the city plans to build two new parks.", ""],
    ["link", "Adding a point", "Another important point is", "", "to introduce a further key idea", "نکته‌ی مهم دیگر این است که…", "[[Another important point is]] that public transport reduces traffic.", ""],
    ["link", "Adding a point", "also", "", "in addition", "نیز، همچنین", "The tour is cheap, and it [[also]] includes lunch.", "Put also before the main verb, but after be: “It is also…”."],

    ["link", "Showing results", "As a result,", "", "to show the effect of something", "در نتیجه", "Fuel prices rose. [[As a result]], fewer people drove to work.", ""],
    ["link", "Showing results", "Consequently,", "", "as a result (formal)", "در نتیجه‌ی آن، بنابراین", "Rainfall was low. [[Consequently]], crop yields fell.", ""],
    ["link", "Showing results", "Therefore,", "", "for that reason", "بنابراین، از این رو", "Cars are expensive to run. [[Therefore]], many people choose to cycle.", ""],
    ["link", "Showing results", "This leads to", "", "to say that something causes a result", "این به … منجر می‌شود", "Sitting all day is common. [[This leads to]] back pain.", "Followed by a noun or an -ing form."],
    ["link", "Showing results", "so", "", "for this reason; joins a cause and a result in one sentence", "پس، بنابراین", "Fuel prices rose, [[so]] fewer people drove to work.", "Use a comma before so. Avoid starting a formal sentence with So."],
    ["link", "Showing results", "Thus,", "", "as a result (very formal)", "بدین ترتیب، از این رو", "Rainfall was low. [[Thus]], crop yields fell.", "Thus can also mean “in this way”."],
    ["link", "Showing results", "Hence,", "", "for this reason (formal)", "از این رو، به همین دلیل", "The roads are narrow. [[Hence]], traffic jams are common.", "Hence can also go before a noun: hence the traffic."],
    ["link", "Showing results", "For this reason,", "", "because of what was just said", "به همین دلیل", "Housing is expensive. [[For this reason]], many young people rent.", ""],
    ["link", "Showing results", "As a consequence,", "", "as a result (formal)", "در نتیجه، به دنبال آن", "Factories closed. [[As a consequence]], unemployment rose.", "As a consequence of + noun: as a consequence of the crisis."],
    ["link", "Showing results", "result in", "", "to cause something to happen", "منجر شدن به، باعث شدن", "Poor diets can [[result in]] serious health problems.", "Cause first: X results in Y. Compare: Y results from X."],

    ["link", "Concluding paragraph", "In conclusion,", "", "the most common way to start a final paragraph", "در نتیجه‌گیری، در پایان", "[[In conclusion]], the advantages of remote work outweigh its drawbacks.", "Safe for every Task 2 essay. Don’t use it in Task 1; use Overall instead."],
    ["link", "Concluding paragraph", "To conclude,", "", "to start your final paragraph", "برای جمع‌بندی، در پایان", "[[To conclude]], governments should invest more in public transport.", ""],
    ["link", "Concluding paragraph", "To sum up,", "", "to give a short summary of your main points", "به طور خلاصه، در مجموع", "[[To sum up]], both views have merit, but I favour the first.", "Slightly less formal than In conclusion."],
    ["link", "Concluding paragraph", "In summary,", "", "to summarise the main points briefly", "به طور خلاصه", "[[In summary]], technology has changed how we work and learn.", ""],
    ["link", "Concluding paragraph", "Overall,", "", "considering everything; also the opener for a Task 1 overview", "در کل، به طور کلی", "[[Overall]], sales rose steadily, while costs remained stable.", "Use Overall for the Task 1 overview, not In conclusion."],
    ["link", "Concluding paragraph", "On balance,", "", "after weighing both sides", "با سنجیدن همه‌ی جوانب", "[[On balance]], I believe the benefits are greater than the risks.", "Ideal for advantages-and-disadvantages and discussion essays."],

    ["link", "Contrast and concession", "however", "", "to introduce a contrasting idea", "با این حال، اما", "Cars are convenient. [[However]], they cause serious pollution.", "Use a comma after however at the start of a sentence."],
    ["link", "Contrast and concession", "although", "", "even though; links two contrasting ideas in one sentence", "اگرچه، هرچند", "[[Although]] cars are convenient, they cause serious pollution.", "Do not use although and but in the same sentence.",
      "", "", "خودروها با اینکه استفاده از آن‌ها راحت است، آلودگی شدیدی ایجاد می‌کنند.", "Despite their convenience, cars cause serious pollution.", "Start with a clause that acknowledges the benefit, then state the drawback."],
    ["link", "Contrast and concession", "whereas", "", "while; compares two things that are different", "در حالی که (برای مقایسه‌ی دو چیز)", "Men prefer football, [[whereas]] women prefer swimming.", ""],
    ["link", "Contrast and concession", "admittedly", "", "I have to admit; concedes a point before you argue the opposite", "باید اعتراف کرد؛ (پذیرفتن یک نکته پیش از رد آن)", "[[Admittedly]], cars are convenient; however, they cause serious pollution.", "It does not mean “certainly”. It concedes a point, then you argue the other side."],
    ["link", "Contrast and concession", "nevertheless", "", "despite what was just said", "با این همه، با وجود این", "The exam was difficult. [[Nevertheless]], most students passed.", ""],
    ["link", "Contrast and concession", "conversely", "", "introduces the opposite situation", "برعکس، در مقابل", "Sales of vinyl rose. [[Conversely]], CD sales fell.", "A linking word, not a noun like gap or difference."],

    ["t2", "Conditionals", "If … were introduced, …", "", "a second conditional for a realistic proposal", "اگر … اجرا شود، …", "[[If]] stricter laws [[were introduced]], pollution would fall.", "If + past simple, would + base verb.",
      "", "", "اگر قوانین سخت‌گیرانه‌تری وضع می‌شد، آلودگی کاهش می‌یافت.", "Introducing stricter laws would reduce pollution.", "Make the condition hypothetical. Use the passive in that part of the sentence."],

    ["t2", "Introductions", "It is widely believed that", "", "to start your introduction with a common idea", "به‌طور گسترده باور بر این است که", "[[It is widely believed that]] children should learn a second language at primary school.", "Paraphrase the question, don’t copy it."],
    ["t2", "Introductions", "Nowadays, an increasing number of people", "", "to introduce a growing trend", "امروزه تعداد بیشتر و بیشتری از مردم", "[[Nowadays, an increasing number of people]] choose to work from home.", "Also: More and more people. Number of + plural noun, plural verb."],
    ["t2", "Introductions", "In recent years,", "", "to introduce a recent change", "در سال‌های اخیر", "[[In recent years]], online shopping has become increasingly popular.", "Use it with the present perfect: has become."],
    ["t2", "Introductions", "There is a growing debate over whether", "", "to introduce a controversial topic", "بحث فزاینده‌ای درباره‌ی این هست که آیا", "[[There is a growing debate over whether]] university education should be free.", ""],
    ["t2", "Introductions", "The question of whether", "", "to introduce a topic as a debate", "این پرسش که آیا", "[[The question of whether]] zoos should exist is highly controversial.", ""],
    ["t2", "Introductions", "I will argue that", "", "to state your thesis", "استدلال خواهم کرد که", "[[I will argue that]] the advantages clearly outweigh the disadvantages.", "Put your thesis in the last sentence of the introduction."],

    ["t2", "Body paragraphs", "To begin with,", "", "to start your first point", "برای شروع، نخست", "[[To begin with]], remote work saves time and money.", "Also: Firstly."],
    ["t2", "Body paragraphs", "Another point worth considering is that", "", "to add a further important point", "نکته‌ی قابل‌توجه دیگر این است که", "[[Another point worth considering is that]] public transport reduces traffic.", "Followed by a full sentence."],
    ["t2", "Body paragraphs", "For instance,", "", "to introduce an example", "برای مثال", "Many cities have cut pollution. [[For instance]], London introduced a charge for polluting vehicles.", "Put a comma after it. For example works the same way."],
    ["t2", "Body paragraphs", "To illustrate this,", "", "to introduce an example that explains your point", "برای روشن شدن موضوع", "[[To illustrate this]], consider the case of Singapore.", ""],
    ["t2", "Body paragraphs", "A case in point is", "", "a clear example of this is", "نمونه‌ی بارز آن … است", "[[A case in point is]] Norway, where most new cars are electric.", "Followed by a noun. Use a real, general example, not a personal story."],
    ["t2", "Body paragraphs", "such as", "", "for example (inside a sentence)", "مانند", "Developing countries, [[such as]] India and Brazil, are growing fast.", "Don’t add etc. after a such as list."],
    ["t2", "Body paragraphs", "In other words,", "", "to explain a point in simpler words", "به عبارت دیگر", "Education is an investment. [[In other words]], money spent on schools benefits the whole economy.", ""],
    ["t2", "Body paragraphs", "This is particularly true of", "", "to say that something applies especially to one group", "این به‌ویژه درباره‌ی … صادق است", "Stress affects everyone. [[This is particularly true of]] students during exams.", "Followed by a noun."],

    ["t2", "Hedging and generalising", "tend to", "", "usually do something", "گرایش دارند به", "Young people [[tend to]] spend more time online than older people.", "Followed by the base verb."],
    ["t2", "Hedging and generalising", "is likely to", "", "will probably", "احتمالاً", "Demand for electric cars [[is likely to]] keep rising.", "Followed by the base verb."],
    ["t2", "Hedging and generalising", "in many cases", "", "often, but not always", "در بسیاری از موارد", "[[In many cases]], children learn faster than adults.", ""],
    ["t2", "Hedging and generalising", "arguably", "", "it can be argued that", "می‌توان ادعا کرد، شاید", "[[Arguably]], the internet is the most important invention of the century.", "It softens a strong claim."],
    ["t2", "Hedging and generalising", "it could be argued that", "", "to present an idea carefully", "می‌توان گفت که", "[[It could be argued that]] free education benefits society as a whole.", "Followed by a full sentence."],
    ["t2", "Hedging and generalising", "generally speaking,", "", "in most cases", "به‌طور کلی", "[[Generally speaking]], people in cities have easier access to healthcare.", ""],
    ["t2", "Hedging and generalising", "the majority of", "", "most", "اکثر", "[[The majority of]] people prefer to live in cities.", "Followed by a plural noun and a plural verb: the majority of people prefer."],
    ["t2", "Hedging and generalising", "a growing number of", "", "more and more", "تعداد رو‌به‌رشدی از", "[[A growing number of]] employers allow flexible hours.", "Followed by a plural noun and a plural verb."],

    ["t2", "Conclusions by essay type", "Both views have merit, but", "", "to conclude a discussion essay and give your opinion", "هر دو دیدگاه ارزش دارند، اما", "In conclusion, [[both views have merit, but]] I personally favour the second.", "For discussion essays."],
    ["t2", "Conclusions by essay type", "the advantages far outweigh the disadvantages", "", "to conclude an advantages and disadvantages essay", "مزایا بسیار بیشتر از معایب است", "To sum up, [[the advantages far outweigh the disadvantages]].", "Use it for the advantages and disadvantages essay type."],
    ["t2", "Conclusions by essay type", "The best way forward is", "", "to suggest what should happen next", "بهترین راه پیش رو این است که", "[[The best way forward is]] to combine stricter laws with public education.", "For problem and solution essays."],
    ["t2", "Conclusions by essay type", "It is high time that", "", "it is now urgent that", "زمان آن رسیده است که", "[[It is high time that]] governments took urgent action.", "Followed by the past simple: It is high time they took action.",
      "", "", "دیگر وقت آن رسیده است که دولت‌ها فوراً اقدام کنند.", "Governments urgently need to act.", "Use a phrase that shows the action is overdue. Try a past verb form for the action."],

    ["t2", "Having an effect", "have an effect on", "", "to cause a change in something", "تأثیر داشتن بر", "Social media [[has an effect on]] teenagers’ sleep.", "Effect is a noun: have an effect on. Affect is a verb with no preposition: affect something."],
    ["t2", "Having an effect", "affect", "", "to have an effect on something or someone", "تحت‌تأثیر قرار دادن", "Noise pollution [[affects]] people’s health.", "A verb: affect + object (not affect on). The noun is effect."],
    ["t2", "Having an effect", "influence", "", "to change how someone thinks or behaves, or how something develops", "تحت‌تأثیر قرار دادن، نفوذ کردن بر", "Advertising [[influences]] what children want to buy.", "Both a verb and a noun: have an influence on."],
    ["t2", "Having an effect", "have an impact on", "", "to have a strong effect on something", "تأثیر (قوی) داشتن بر", "Climate change [[has an impact on]] food prices.", "Stronger than have an effect on. Add an adjective: a major, significant or profound impact."],
    ["t2", "Having an effect", "shape", "", "to form or decide how something develops", "شکل دادن به", "Early experiences [[shape]] a child’s character.", ""],
    ["t2", "Having an effect", "play a role in", "", "to be one of the things that affect something", "نقش داشتن در", "Parents [[play a key role in]] their children’s education.", "Also: play an important part in."],
    ["t2", "Having an effect", "exert an influence on", "", "to use power to change something (formal)", "اعمال نفوذ کردن بر", "Peers [[exert a strong influence on]] teenagers’ choices.", "Formal. Often with a strong, powerful or considerable influence."],

    ["t2", "Positive impact", "benefit", "", "to help someone or something and make it better", "سود رساندن به", "Regular exercise [[benefits]] both body and mind.", "Benefit someone, or benefit from something."],
    ["t2", "Positive impact", "enhance", "", "to improve the quality of something", "ارتقا دادن، بهبود بخشیدن", "Travelling [[enhances]] cultural understanding.", "Good with quality, skills and experience."],
    ["t2", "Positive impact", "boost", "", "to increase or improve something", "تقویت کردن، افزایش دادن", "Tourism [[boosts]] the local economy.", "Common with the economy, sales and confidence."],
    ["t2", "Positive impact", "foster", "", "to help something develop over time", "پرورش دادن، ترویج دادن", "Team sports [[foster]] cooperation among children.", "Common with skills, relationships and attitudes."],
    ["t2", "Positive impact", "promote", "", "to encourage something or help it spread", "ترویج دادن", "Schools should [[promote]] healthy eating.", "Common with habits, health and ideas."],
    ["t2", "Positive impact", "make a difference", "", "to have a real, positive effect", "تفاوت ایجاد کردن، مؤثر بودن", "Small changes can [[make a real difference]] to the environment.", "Followed by to or in."],

    ["t2", "Negative impact", "harm", "", "to damage the health or well-being of someone or something", "آسیب زدن به", "Pollution [[harms]] wildlife.", "Also a noun: do harm to."],
    ["t2", "Negative impact", "undermine", "", "to weaken something slowly", "تضعیف کردن", "Constant testing can [[undermine]] students’ confidence.", "Common with confidence, trust and efforts."],
    ["t2", "Negative impact", "hinder", "", "to slow something down or stop it from developing", "مانع شدن، کند کردن", "Lack of funding [[hinders]] scientific research.", "Hinder + object. Hinder someone from + -ing."],
    ["t2", "Negative impact", "take a toll on", "", "to cause damage or stress over time", "آسیب زدن (به‌مرور)، فشار وارد کردن بر", "Long working hours [[take a toll on]] people’s health.", "Verb agrees with the subject: takes / take."],
    ["t2", "Negative impact", "have a detrimental effect on", "", "to cause harm to something (formal)", "اثر زیان‌آور داشتن بر", "Junk food [[has a detrimental effect on]] children’s health.", "Also: be detrimental to."],
    ["t2", "Negative impact", "pose a threat to", "", "to be a danger to something", "تهدیدی برای … بودن", "Plastic waste [[poses a threat to]] marine life.", "Verb agrees with the subject: poses / pose."],
    ["t2", "Negative impact", "put pressure on", "", "to make something harder to manage", "فشار آوردن بر", "Population growth [[puts pressure on]] public services.", "Common with services, resources and budgets."],
    ["t2", "Negative impact", "exacerbate", "", "to make a problem worse", "بدتر کردن، وخیم‌تر کردن", "Cheap flights [[exacerbate]] climate change.", "Formal. Use it for problems only."],
    ["t2", "Negative impact", "erode", "", "to wear something away slowly", "فرسوده کردن، به‌تدریج از بین بردن", "Social media may [[erode]] face-to-face communication skills.", "Suggests a slow loss over a long time."],

    ["t2", "Strength and type of effect", "a profound impact", "", "a very strong and deep effect", "تأثیر عمیق", "The internet has had [[a profound impact]] on how we communicate.", "Used as have/has a profound impact on."],
    ["t2", "Strength and type of effect", "far-reaching consequences", "", "results that affect many areas", "پیامدهای گسترده", "Deforestation has [[far-reaching consequences]] for the planet.", "Consequences are usually serious."],
    ["t2", "Strength and type of effect", "a negligible effect", "", "an effect so small it is not worth considering", "تأثیر ناچیز", "Small fines have [[a negligible effect]] on large companies.", "Also: a marginal effect, little impact."],
    ["t2", "Strength and type of effect", "long-term effects", "", "results that last for many years", "اثرات بلندمدت", "The [[long-term effects]] of stress are serious.", "The opposite: short-term effects."],
    ["t2", "Strength and type of effect", "a knock-on effect", "", "a result that leads to other results", "اثر زنجیره‌ای", "A rise in fuel prices has [[a knock-on effect]] on food costs.", "Also: a ripple effect."],
    ["t2", "Strength and type of effect", "a side effect", "", "an extra, usually unwanted, result", "اثر جانبی", "Traffic is [[a side effect]] of rapid urban growth.", "Often used for unwanted results."],

    ["t2", "Cause and result verbs", "lead to", "", "to cause something to happen", "منجر شدن به", "Overfishing [[leads to]] the loss of marine species.", "Cause leads to effect. To is a preposition: use a noun or an -ing form."],
    ["t2", "Cause and result verbs", "bring about", "", "to make a change happen", "به وجود آوردن، ایجاد کردن", "Technology has [[brought about]] major changes in education.", "Best for changes and developments."],
    ["t2", "Cause and result verbs", "give rise to", "", "to cause something to begin, often a problem (formal)", "منجر شدن به، سبب شدن", "Poor housing can [[give rise to]] social problems.", "Formal."],
    ["t2", "Cause and result verbs", "trigger", "", "to cause something to start suddenly", "برانگیختن، ایجاد کردن", "Stress can [[trigger]] serious health problems.", ""],
    ["t2", "Cause and result verbs", "result from", "", "to be caused by", "ناشی شدن از", "Many health problems [[result from]] poor diet.", "Effect results from cause. Cause results in effect."],
    ["t2", "Cause and result verbs", "be responsible for", "", "to be the cause of something", "مسئول … بودن، دلیل … بودن", "Cars are [[responsible for]] much of the air pollution in cities.", "Followed by a noun or an -ing form."],

    ["t2", "Reasons and justification", "since", "", "because (the reason is already known to the reader)", "چون، از آنجا که", "[[Since]] housing is expensive, many young people rent.", "Followed by a full sentence. It usually starts the sentence."],
    ["t2", "Reasons and justification", "given that", "", "because of the fact that; taking this into account", "با توجه به اینکه", "[[Given that]] fuel prices are rising, more people are cycling.", "Followed by a full sentence. Also: considering that."],
    ["t2", "Reasons and justification", "in view of", "", "because of; taking something into account (formal)", "با توجه به", "[[In view of]] the high cost of living, many families rely on two incomes.", "Followed by a noun phrase."],
    ["t2", "Reasons and justification", "on the grounds that", "", "for the reason that; used to justify a decision or opinion", "با این استدلال که، به این دلیل که", "Some people oppose the plan [[on the grounds that]] it is too expensive.", "Followed by a full sentence. Used for a reason people give to justify something."],
    ["t2", "Reasons and justification", "owing to", "", "because of", "به دلیل", "[[Owing to]] heavy traffic, many people take the train.", "Followed by a noun phrase."],
    ["t2", "Reasons and justification", "thanks to", "", "because of (a good reason)", "به لطف، به واسطه‌ی", "[[Thanks to]] the internet, people can study from home.", "Use it for positive reasons only."],
    ["t2", "Reasons and justification", "on account of", "", "because of (formal)", "به سبب", "Many flights were cancelled [[on account of]] bad weather.", "Followed by a noun phrase."],
    ["t2", "Reasons and justification", "a compelling reason", "", "a strong reason that makes people agree", "دلیل قانع‌کننده", "There is [[a compelling reason]] to invest in renewable energy.", "Also: a strong reason, a convincing argument."],
    ["t2", "Reasons and justification", "justify", "", "to show that something is reasonable or right", "توجیه کردن", "Nothing can [[justify]] the destruction of rainforests.", "Noun: justification. Followed by an object or an -ing form."],
    ["t2", "Reasons and justification", "the rationale behind", "", "the reasoning behind a decision (formal)", "منطق پشت، دلیل پشت", "[[The rationale behind]] this policy is to reduce traffic.", "Formal."],
    ["t2", "Reasons and justification", "the underlying reason", "", "the deeper, real reason", "دلیل اصلی و زیربنایی", "[[The underlying reason]] for the shortage is a lack of investment.", "Also: the root cause."],

    ["t2", "Criteria and standards", "criteria", "", "the rules or standards used to judge or decide something", "معیارها", "Employers use several [[criteria]] when choosing candidates.", "Plural of criterion: one criterion, two criteria."],
    ["t2", "Criteria and standards", "a key criterion for", "", "an important standard used to decide something", "یک معیار کلیدی برای", "[[A key criterion for]] choosing a university is its reputation.", "Singular: a criterion. Followed by for or of."],
    ["t2", "Criteria and standards", "standard", "", "a level of quality that is expected", "استاندارد، سطح مورد انتظار", "Schools must meet strict safety [[standards]].", "Go with meet, set, raise or fall below."],
    ["t2", "Criteria and standards", "benchmark", "", "a point of comparison used to judge other things", "معیار مقایسه، شاخص مرجع", "Finland’s results are a [[benchmark]] for other education systems.", "A benchmark is something you compare others with."],
    ["t2", "Criteria and standards", "indicator", "", "a sign that shows the level or condition of something", "شاخص", "Life expectancy is a key [[indicator]] of a country’s well-being.", "An indicator of something."],
    ["t2", "Criteria and standards", "measure", "", "a way of judging or a standard; also, to find the size of something", "معیار، سنجه؛ سنجیدن", "GDP is not the only [[measure]] of a nation’s success.", "A noun: a measure of. A verb: measure something."],
    ["t2", "Criteria and standards", "gauge", "", "to judge or estimate something carefully", "سنجیدن، ارزیابی کردن", "Surveys help companies [[gauge]] customer satisfaction.", "Verb. Also: assess, evaluate."],
    ["t2", "Criteria and standards", "be judged by", "", "to be evaluated according to something", "با … سنجیده شدن", "A country’s success should not be [[judged by]] its wealth alone.", "Also: be measured by, be assessed by."],
    ["t2", "Criteria and standards", "meet the requirements", "", "to have everything that is needed", "شرایط لازم را داشتن", "Applicants must [[meet the requirements]] to qualify.", "Also: meet the criteria, meet the standards."],
    ["t2", "Criteria and standards", "fall short of", "", "to be lower or worse than what is expected", "کمتر از حد انتظار بودن، به معیار نرسیدن", "Many schools [[fall short of]] national standards.", "Followed by a noun phrase."],

    ["t2", "Evaluating and comparing", "in terms of", "", "regarding a particular aspect", "از نظر، از لحاظ", "Cities are attractive [[in terms of]] job opportunities.", "Followed by a noun phrase."],
    ["t2", "Evaluating and comparing", "with regard to", "", "concerning; about", "در مورد، با توجه به", "[[With regard to]] costs, online courses are cheaper.", "Also: regarding, as regards."],
    ["t2", "Evaluating and comparing", "on the basis of", "", "using something as the reason or standard", "بر اساس", "Candidates should be chosen [[on the basis of]] merit.", "Followed by a noun phrase."],
    ["t2", "Evaluating and comparing", "from an economic standpoint", "", "looking at something from an economic point of view", "از دیدگاه اقتصادی", "[[From an economic standpoint]], investing in education makes sense.", "Change economic to social, ethical, practical or environmental."],
    ["t2", "Evaluating and comparing", "assess", "", "to judge the quality or size of something", "ارزیابی کردن", "Teachers [[assess]] pupils through exams and coursework.", "Noun: assessment."],
    ["t2", "Evaluating and comparing", "evaluate", "", "to judge how good or effective something is", "ارزیابی کردن، سنجیدن", "It is difficult to [[evaluate]] the long-term effects of the policy.", "Noun: evaluation."],
    ["t2", "Evaluating and comparing", "determine", "", "to decide or control what will happen", "تعیین کردن", "Many factors [[determine]] whether a business succeeds.", "Often with whether."],
    ["t2", "Evaluating and comparing", "a key determinant of", "", "the main factor that decides something", "عامل تعیین‌کننده‌ی", "Income is [[a key determinant of]] access to healthcare.", "Formal."],
    ["t2", "Evaluating and comparing", "by comparison,", "", "compared with the thing just mentioned", "در مقایسه، در قیاس", "Rural areas have few jobs. [[By comparison]], cities offer many opportunities.", "Starts a sentence."],
    ["t2", "Evaluating and comparing", "relative to", "", "compared with", "نسبت به", "Spending on health is low [[relative to]] other countries.", "Followed by a noun phrase."],

    ["t2", "Proposing measures", "ease traffic congestion", "", "reduce traffic jams", "از شدت ترافیک کاستن", "More frequent trains could [[ease traffic congestion]] during rush hour.", "Congestion is uncountable. Reduce congestion is also natural.", "Transport", "How could your city reduce rush-hour traffic? Write one sentence explaining how your proposal would help.",
      "حرکت قطارها با فاصله‌های زمانی کوتاه‌تر می‌تواند ترافیک ساعات اوج را کمتر کند.", "Running trains more often could reduce rush-hour traffic."],
    ["t2", "Proposing measures", "invest in public transport", "", "put money into buses, trains and other shared services", "در حمل‌ونقل عمومی سرمایه‌گذاری کردن", "Cities should [[invest in public transport]] so that fewer residents need to drive.", "Pattern: invest in + service or infrastructure.", "Transport"],
    ["t2", "Explaining benefits", "develop practical skills", "", "learn abilities that can be applied outside the classroom", "مهارت‌های عملی کسب کردن", "Vocational courses help students [[develop practical skills]] they can use at work.", "Also: acquire practical skills. Develop often suggests progress over time.", "Education", "How can schools prepare pupils for work? Give one example.",
      "دوره‌های فنی‌وحرفه‌ای به دانش‌آموزان کمک می‌کنند مهارت‌های عملی لازم برای کار را یاد بگیرند.", "Students can acquire practical workplace skills through vocational training."],
    ["t2", "Proposing measures", "widen access to higher education", "", "make university-level education available to more people", "دسترسی به آموزش عالی را گسترش دادن", "Need-based grants can [[widen access to higher education]].", "Pattern: access to + noun. Access is uncountable here.", "Education"],
    ["t2", "Explaining benefits", "gain work experience", "", "learn what a job involves by doing it", "تجربهٔ کاری کسب کردن", "Internships allow students to [[gain work experience]] before they graduate.", "Experience is uncountable when it means accumulated knowledge or skill.", "Work"],
    ["t2", "Proposing measures", "offer flexible working hours", "", "let employees vary when they start and finish work", "ساعت کاری شناور ارائه دادن", "Companies can [[offer flexible working hours]] to help employees manage childcare.", "The employer offers flexible hours. The employee works flexible hours.", "Work"],
    ["t2", "Proposing measures", "provide affordable housing", "", "make housing available at a price people can reasonably pay", "مسکن مقرون‌به‌صرفه فراهم کردن", "Local authorities can [[provide affordable housing]] for low-income households.", "Housing is uncountable. Use homes or properties to count individual units.", "Housing"],
    ["t2", "Having an effect", "drive up rents", "", "cause the cost of renting to rise", "باعث افزایش اجاره‌بها شدن", "A shortage of rental properties can [[drive up rents]].", "The cause drives up rents. Rents rise as a result.", "Housing"],
    ["t2", "Proposing measures", "reduce carbon emissions", "", "cut the amount of carbon dioxide and related emissions released", "انتشار کربن را کاهش دادن", "Replacing coal with cleaner energy can [[reduce carbon emissions]].", "Cut emissions is also common. Use by for the amount of a reduction.", "Environment"],
    ["t2", "Giving reasons", "rely on fossil fuels", "", "depend on coal, oil or natural gas", "به سوخت‌های فسیلی متکی بودن", "Many industries still [[rely on fossil fuels]] for heat and power.", "Pattern: rely on + noun. Use reliance on for the noun phrase.", "Environment"],
    ["t2", "Proposing measures", "protect personal data", "", "keep information about individuals safe", "از داده‌های شخصی محافظت کردن", "Banks should encrypt customer records to [[protect personal data]].", "Pattern: protect something from unauthorised access.", "Technology"],
    ["t2", "Explaining benefits", "improve digital literacy", "", "help people use digital tools and assess information online more effectively", "سواد دیجیتال را بهبود دادن", "Free training could [[improve digital literacy]] among older adults.", "Digital literacy includes finding and evaluating information, as well as using devices.", "Technology"],
    ["t2", "Explaining risks", "lead a sedentary lifestyle", "", "spend much of the day sitting with little physical activity", "سبک زندگی کم‌تحرکی داشتن", "People who [[lead a sedentary lifestyle]] may benefit from taking short walks during the day.", "Pattern: lead a … lifestyle. Use be physically inactive for a simpler alternative.", "Health"],
    ["t2", "Proposing measures", "raise awareness of health risks", "", "help more people understand potential harms to health", "آگاهی دربارهٔ خطرهای سلامتی را افزایش دادن", "Public campaigns can [[raise awareness of health risks]] associated with smoking.", "Pattern: raise awareness of or about + issue.", "Health"],

    ["t1", "Trends and endpoints", "peak at", "", "reach the highest value at a particular level", "در یک مقدار به اوج رسیدن", "Passenger numbers [[peaked at]] 80,000 in 2019.", "Use at for the value and in for a year. A figure peaks at a value or reaches a peak of that value.", "Transport"],
    ["t1", "Trends and endpoints", "rise by", "", "increase by a stated amount", "به اندازهٔ مشخصی افزایش یافتن", "The number of visitors [[rose by]] 200, from 800 to 1,000.", "By gives the change. To gives the final value. A change from 10% to 15% is 5 percentage points."],
    ["t1", "Trends and endpoints", "rise to", "", "increase until a stated value is reached", "تا مقدار مشخصی افزایش یافتن", "The number of visitors [[rose to]] 1,000 in June.", "Pattern: rise from a starting value to an ending value."],
    ["t1", "Trends and endpoints", "remain stable", "", "stay at roughly the same level", "تقریباً ثابت ماندن", "Enrolment [[remained stable]] at around 500 students.", "Use at for a level. Use fluctuate when repeated movements up and down are important.", "Education"],
    ["t1", "Trends and endpoints", "fluctuate between", "", "move up and down within a stated range", "بین دو مقدار نوسان داشتن", "Monthly sales [[fluctuated between]] 300 and 450 units.", "Pattern: between X and Y. Use this for repeated rises and falls."],
    ["t1", "Maps and plans", "be converted into", "", "be changed so it has a different use", "به چیز دیگری تبدیل شدن", "The warehouse [[was converted into]] a library.", "Use the passive for a building whose use changes. Use replaced by if the old feature gives way to a different one.", "Housing", "An old warehouse became a library. Describe the change in one sentence.",
      "انبار را به کتابخانه تبدیل کردند.", "The warehouse was repurposed as a library."],
    ["t1", "Maps and plans", "be located to the north of", "", "be situated north of another place", "در شمالِ چیزی قرار داشتن", "The new car park [[is located to the north of]] the station.", "To the north of the town means north of the town. In the north of the town means within its northern part.", "Transport"],
    ["t1", "Maps and plans", "be replaced by", "", "give way to a different feature", "جای خود را به چیز دیگری دادن", "The tennis courts [[were replaced by]] a playground.", "Put the old feature first in the passive. The new feature follows by."],
    ["t1", "Processes", "be transferred to", "", "be moved to another place or stage", "به محل یا مرحله‌ای دیگر منتقل شدن", "The mixture [[is transferred to]] a cooling tank.", "Use the present passive for a process without a named actor.", "", "A diagram shows a mixture moving to a cooling tank. Describe this step in the passive.",
      "مخلوط را به مخزن خنک‌کننده منتقل می‌کنند.", "The next step is to move the mixture into a cooling tank.", "Start with the mixture and use the passive to describe the step."],
    ["t1", "Processes", "be fed into", "", "be put into a machine as part of a process", "وارد دستگاه شدن", "The plastic flakes [[are fed into]] a heating chamber.", "Pattern: material + is or are fed into + machine.",
      "", "", "پولک‌های پلاستیکی را وارد محفظهٔ گرم‌کن می‌کنند.", "The next stage involves feeding the plastic flakes into a heating chamber.", "Start with the plastic flakes and describe what happens to them in the passive."],
    ["t1", "Processes", "the process begins with", "", "introduces the first stage of a process", "فرایند با … آغاز می‌شود", "[[The process begins with]] the collection of used bottles.", "Use with a noun phrase or an -ing form, such as collecting bottles."],
    ["t1", "Processes", "first", "", "at the beginning of a sequence", "ابتدا، در مرحلهٔ اول", "[[First]], the used bottles are sorted by colour.", "You can also place first after the first verb in a passive phrase: The bottles are first sorted by colour."],
    ["t1", "Processes", "next", "", "at the step immediately following the one just described", "در مرحلهٔ بعد", "[[Next]], the sorted bottles are crushed into small pieces.", "Use next to introduce the following stage. You can also write at the next stage."],
    ["t1", "Processes", "then", "", "at the next step in a sequence", "سپس، بعد از آن", "The crushed glass is [[then]] washed.", "In a passive sentence, then often goes between be and the past participle: is then washed."],
    ["t1", "Processes", "afterward / afterwards", "", "after the event or stage just mentioned", "پس از آن، بعد از آن", "The glass is washed. [[Afterward]], it is dried.", "Afterwards is more common in British English. Both forms can start a new sentence on their own."],
    ["t1", "Processes", "subsequently", "", "at a later stage in the sequence", "متعاقباً، سپس", "The dried glass is [[subsequently]] melted in a furnace.", "A formal option for describing a later step. It does not specify how much time passes."],
    ["t1", "Processes", "once", "", "when a stage has been completed or a condition has been met", "وقتی که …، پس از اینکه …", "[[Once]] the glass has melted, it is poured into moulds.", "In this sense, once introduces a clause with a subject and verb, such as once the glass has melted.", "", "The glass must melt before it is poured into moulds. Link the two steps using once.",
      "پس از ذوب شدن شیشه، آن را داخل قالب‌ها می‌ریزند.", "After the glass has melted, it is poured into moulds.", "Start with the finished melting stage, then use the passive to say what happens next."],
    ["t1", "Processes", "after", "", "introduces an event or stage that happens earlier", "پس از …، بعد از اینکه …", "[[After]] the bottles have cooled, they are inspected.", "Use after with a clause, a noun phrase or an -ing form: after they cool, after cooling, or after the cooling stage.",
      "", "", "پس از خنک شدن بطری‌ها، آن‌ها را بررسی می‌کنند.", "The bottles are inspected once they have cooled.", "Start with the cooling stage, then describe the inspection in the passive."],
    ["t1", "Processes", "before", "", "introduces an event or stage that happens later", "پیش از …، قبل از اینکه …", "The bottles are inspected [[before]] they are packed.", "Use before with a clause, a noun phrase or an -ing form: before they are packed, before packaging, or before being packed.",
      "", "", "بطری‌ها را پیش از بسته‌بندی بررسی می‌کنند.", "The bottles are packed only after they have been inspected.", "Start with the inspection. Keep the focus on what happens to the bottles."],
    ["t1", "Processes", "be followed by", "", "have another stage come next", "پس از …، … انجام می‌شود", "Inspection [[is followed by]] packaging.", "Put the earlier stage first and name the next stage after by."],
    ["t1", "Processes", "meanwhile", "", "during the same period as another activity", "در همین حین، هم‌زمان", "The bottles cool in a separate chamber. [[Meanwhile]], the boxes are prepared.", "Use meanwhile when two activities overlap in time."],
    ["t1", "Processes", "finally", "", "at the last step of a sequence", "در نهایت، در آخرین مرحله", "[[Finally]], the boxed bottles are loaded onto lorries.", "Use finally to introduce the last action shown in the diagram."],
    ["t1", "Processes", "at the final stage", "", "during the last step of a process", "در مرحلهٔ پایانی", "[[At the final stage]], the bottles are sealed and labelled.", "Use at the first, next or final stage to mark steps in a sequence."],

    ["t1", "Small changes", "rise slightly", "", "increase by a small amount", "کمی افزایش یافتن", "The share of households renting [[rose slightly]] from 20% to 21%.", "Slightly describes size. This is a rise of one percentage point, or 5% relative to the starting value.", "Housing", "The share of households renting went from 20% to 21%. Describe the change and give both figures.",
      "سهم خانوارهای مستأجر اندکی افزایش یافت و از ۲۰ درصد به ۲۱ درصد رسید.", "There was a small increase in the share of households renting, from 20% to 21%."],
    ["t1", "Small changes", "fall slightly", "", "decrease by a small amount", "کمی کاهش یافتن", "Average journey time [[fell slightly]] from 42 to 41 minutes.", "Use fall slightly or decrease slightly. In a noun phrase, use a slight fall in + the measure.", "Transport"],
    ["t1", "Small changes", "a slight increase in", "", "a small rise in a value", "افزایش جزئی در", "There was [[a slight increase in]] enrolment from 800 to 810 students.", "Use an increase in + the measure, an increase of + the amount of change.", "Education"],
    ["t1", "Small changes", "a slight decline in", "", "a small fall in a value", "کاهش جزئی در", "There was [[a slight decline in]] average journey time from 42 to 41 minutes.", "Decline is a noun here. Average journey time declined slightly uses the verb instead.", "Transport"],
    ["t1", "Small changes", "edge up", "", "rise by a small amount", "اندکی بالا رفتن", "The employment rate [[edged up]] from 72% to 73%.", "Edge up already suggests a small increase. Give the figures to show its size.", "Work"],
    ["t1", "Small changes", "edge down", "", "fall by a small amount", "اندکی پایین آمدن", "Average journey time [[edged down]] from 42 to 41 minutes.", "Edge down already suggests a small decrease.", "Transport"],
    ["t1", "Small changes", "a marginal increase in", "", "a very small rise in a value", "افزایش بسیار جزئی در", "There was [[a marginal increase in]] the recycling rate from 50% to 50.2%.", "Marginally is the adverb: the recycling rate increased marginally.", "Environment"],
    ["t1", "Small changes", "dip slightly", "", "fall by a small amount, often briefly", "اندکی افت کردن، اغلب برای مدتی کوتاه", "Sales [[dipped slightly]] in February before recovering in March.", "Dip suits a brief fall, especially when the figure recovers. Fall slightly is more neutral."],
    ["t1", "Small changes", "fluctuate slightly", "", "move up and down several times within a narrow range", "نوسان اندک داشتن", "Monthly passenger numbers [[fluctuated slightly]] between 9,900 and 10,100.", "Use for repeated rises and falls. Give the range with between X and Y.", "Transport", "Across five months, passenger totals were 10,000, 10,100, 9,900, 10,100 and 10,000. Describe the overall movement and give the range.",
      "تعداد ماهانهٔ مسافران بین ۹٬۹۰۰ تا ۱۰٬۱۰۰ نفر اندکی نوسان داشت.", "Monthly passenger totals varied only slightly, ranging from 9,900 to 10,100."],
    ["t1", "Small changes", "remain virtually unchanged", "", "stay almost the same despite any small movements", "تقریباً بدون تغییر ماندن", "Average rent [[remained virtually unchanged]] at around £800 per month.", "Virtually means almost here. Use remained unchanged when the figure actually stayed the same.", "Housing"],
    ["t1", "Small changes", "a negligible change", "", "a change too small to matter in context", "تغییر قابل چشم‌پوشی", "In an index set to 100 at baseline, the shift to 100.01 was [[a negligible change]].", "Negligible judges the importance of the change, so use it only when the scale or context supports that judgement."],

    ["t1", "Fluctuations and ranges", "fluctuate widely", "", "rise and fall repeatedly across a wide range", "نوسان زیاد داشتن", "Monthly sales [[fluctuated widely]] between 200 and 800 units.", "Widely describes the size of the range. Fluctuated sharply emphasises abrupt movements.", "", "Monthly sales were 200, 750, 300, 800 and 250 units. Describe the pattern and give the range.",
      "فروش ماهانه بین ۲۰۰ تا ۸۰۰ واحد نوسان زیادی داشت.", "Monthly sales varied considerably, with a low of 200 units and a high of 800."],
    ["t1", "Fluctuations and ranges", "fluctuate around", "", "rise and fall on either side of a typical level", "حول یک مقدار نوسان داشتن", "Daily passenger numbers [[fluctuated around]] 10,000.", "Use around for a typical level and between X and Y for the lower and upper values.", "Transport"],
    ["t1", "Fluctuations and ranges", "range from … to …", "", "have values between a stated minimum and maximum", "از یک مقدار تا مقداری دیگر متغیر بودن", "Monthly rents [[ranged from]] £700 [[to]] £1,200 across the five cities.", "A range gives the extremes. It can describe differences across categories as well as values over time.", "Housing"],
    ["t1", "Fluctuations and ranges", "show an upward trend despite fluctuations", "", "rise overall while moving up and down along the way", "با وجود نوسان، روندی صعودی داشتن", "Sales [[showed an upward trend despite fluctuations]], rising from 100 to 200 units over the year.", "Use an upward or a downward trend to describe the overall direction. The intervening movements can go both ways.", "", "Sales were 100, 160, 130, 190, 170 and 200 units. Describe the overall trend and mention the intervening changes.",
      "فروش در طول سال بالا و پایین شد، اما در مجموع از ۱۰۰ به ۲۰۰ واحد رسید.", "Although sales fluctuated, they went up overall from 100 to 200 units during the year."],
    ["t1", "Fluctuations and ranges", "show no clear overall trend", "", "have no obvious upward or downward direction over the period", "روند کلی مشخصی نداشتن", "Monthly sales fluctuated but [[showed no clear overall trend]].", "Judge the direction using the full period. Similar starting and ending values alone do not establish this pattern."],
    ["t1", "Fluctuations and ranges", "follow a seasonal pattern", "", "show a similar pattern at the same times of year", "از الگویی فصلی پیروی کردن", "Visitor numbers [[followed a seasonal pattern]], peaking each summer.", "Use seasonal when the pattern recurs at similar times of year. A single peak alone does not show recurrence."],

    ["t1", "Turning points and stability", "hit a low of", "", "reach the lowest value during the period you describe", "به کمترین مقدارِ … رسیدن", "Passenger numbers [[hit a low of]] 8,000 in February.", "Use of before the value and in before the month or year. Compare peaked at for the highest point.", "Transport"],
    ["t1", "Turning points and stability", "spike to", "", "rise suddenly and sharply to a stated level", "ناگهان تا مقدار مشخصی جهش کردن", "Electricity demand [[spiked to]] 500 megawatts before returning to 350.", "Useful for a sudden, often short-lived jump. Peak at identifies the highest point without specifying how quickly it was reached."],
    ["t1", "Turning points and stability", "recover to", "", "rise again after a fall, reaching a stated level", "پس از افت، دوباره تا مقدار مشخصی بالا رفتن", "After falling to 200 units in February, sales [[recovered to]] 350 in March.", "Use recover from for the setback and recover to for the new level. Rebound suggests a stronger or faster recovery."],
    ["t1", "Turning points and stability", "level off at", "", "stop rising or falling and settle near a stated value", "پس از افزایش یا کاهش، در مقداری تقریباً ثابت ماندن", "After climbing for three years, enrolment [[levelled off at]] around 800 students.", "Level off highlights the transition to stability. Remain stable describes the stable period itself. Plateau is a similar verb.", "Education", "Enrolment rose from 600 to around 800, then stayed near 800 for three years. Describe both stages.",
      "تعداد ثبت‌نام‌ها پس از سه سال افزایش، در حدود ۸۰۰ دانشجو ثابت ماند.", "After three years of growth, enrolment stabilised at around 800 students."],
    ["t1", "Turning points and stability", "reverse its upward trend", "", "start falling after a period of growth", "روند صعودی را معکوس کردن", "The recycling rate [[reversed its upward trend]] after 2020, falling from 60% to 52% over the next three years.", "Use reverse its downward trend when a sustained decline turns into a rise. For a brief drop, use dip.", "Environment"],
    ["t1", "Turning points and stability", "rise before falling back", "", "go up and then come down towards an earlier level", "بالا رفتن و سپس به سمت سطح قبلی پایین آمدن", "Demand [[rose]] from 300 to 450 megawatts [[before falling back]] to 310.", "Before takes the -ing form here. Use fall back to give the later level, even if the figure does not return all the way."],

    ["grammar", "Conditionals", "Zero conditional", "", "If + present simple, present simple. Use it for general facts and regular outcomes.", "شرطی نوع صفر؛ واقعیت یا نتیجهٔ همیشگی", "[[If water reaches 100°C at standard atmospheric pressure, it boils.]]", "If and when can both describe a regular outcome. Use a comma when the if-clause comes first.", "", "At standard atmospheric pressure, water boils at 100°C. Express this as a general rule with if.",
      "در فشار استاندارد جو، آب وقتی به ۱۰۰ درجهٔ سانتی‌گراد برسد، می‌جوشد.", "At standard atmospheric pressure, water boils upon reaching 100°C.", "State a general rule. Use the same tense in the condition and the result."],
    ["grammar", "Conditionals", "First conditional", "", "If + present simple, will/can/may + base verb. Use it for a real future possibility.", "شرطی نوع اول؛ احتمال واقعی در آینده", "[[If the city extends its bus network, more residents will be able to use public transport.]]", "Use the present simple after if in this pattern. May can express a less certain result.", "Transport", "The city may extend its bus network. Predict a likely benefit if it does.",
      "اگر شهر شبکهٔ اتوبوس‌رانی‌اش را گسترش دهد، افراد بیشتری می‌توانند از حمل‌ونقل عمومی استفاده کنند.", "Expanding the bus network will allow more residents to use public transport.", "Start with a real future possibility. Use a present tense in the condition."],
    ["grammar", "Conditionals", "Second conditional", "", "If + past simple, would/could/might + base verb. Use it to imagine a different present or future.", "شرطی نوع دوم؛ موقعیت فرضی در حال یا آینده", "[[If public transport were cheaper, more commuters might leave their cars at home.]]", "Were works with any subject in formal hypothetical writing. The past form marks an imagined situation here.", "Transport", "Public transport is expensive. Imagine what commuters might do if fares were cheaper.",
      "اگر حمل‌ونقل عمومی ارزان‌تر بود، شاید افراد بیشتری برای رفتن به محل کار خودرویشان را در خانه می‌گذاشتند.", "Cheaper public transport might encourage more commuters to leave their cars at home.", "Imagine a different situation now. Use a past form in the condition and a modal in the result."],
    ["grammar", "Conditionals", "Third conditional", "", "If + past perfect, would/could/might have + past participle. Use it to imagine a different past.", "شرطی نوع سوم؛ گذشتهٔ فرضی", "[[If the council had repaired the bridge earlier, it could have avoided last year’s closure.]]", "Put had repaired in the condition and could have avoided in the result.", "Transport", "The council repaired a bridge too late to avoid a closure. Imagine a different past outcome.",
      "اگر شورای شهر پل را زودتر تعمیر کرده بود، شاید می‌توانست از بسته شدن آن در سال گذشته جلوگیری کند.", "Had the council repaired the bridge sooner, it might have been able to keep it open last year.", "Imagine changing a past action and its past result. Start the condition with if."],
    ["grammar", "Conditionals", "Mixed conditional (past to present)", "", "If + past perfect, would/could/might + base verb. Connect an imagined past change to a present result.", "شرطی ترکیبی؛ شرط در گذشته و نتیجه در حال", "[[If the city had invested in buses earlier, residents would have more travel options today.]]", "Today makes the result’s timing clear. Would have means would possess in this example.", "Transport", "The city invested too little in buses in the past. Imagine how residents’ options could be different today.",
      "اگر شهر زودتر در اتوبوس‌رانی سرمایه‌گذاری کرده بود، امروز ساکنان گزینه‌های بیشتری برای رفت‌وآمد داشتند.", "Earlier investment in buses would mean more travel options for residents today.", "Link an imagined past action to a result today. Make the two time references clear."],
    ["grammar", "Conditionals", "Mixed conditional (present to past)", "", "If + past simple, would/could/might have + past participle. Connect a continuing state to a different past result.", "شرطی ترکیبی؛ وضعیت پایدار در حال و نتیجه در گذشته", "[[If the town were closer to the coast, it might have attracted more visitors last summer.]]", "The town’s location is a continuing fact. Last summer places the imagined result in the past.", "", "A town is far from the coast. Imagine how a different location might have affected tourism last summer.",
      "اگر شهر به ساحل نزدیک‌تر بود، شاید تابستان گذشته گردشگران بیشتری جذب می‌کرد.", "A location closer to the coast might have brought the town more visitors last summer.", "Link an imagined location today to what might have happened last summer."],
    ["grammar", "Conditionals", "Unless", "", "Unless + clause means except if. Use it for a condition that would prevent the stated result.", "مگر اینکه", "Congestion is likely to worsen [[unless the city improves public transport]].", "You can express the same condition with if the city does not improve public transport.", "Transport", "Congestion will probably worsen if public transport does not improve. Rewrite using unless.",
      "اگر شهر حمل‌ونقل عمومی را بهبود ندهد، احتمالاً ترافیک سنگین‌تر می‌شود.", "If the city fails to improve public transport, congestion will probably get worse.", "Express the negative condition with a single word meaning ‘except if’."],
    ["grammar", "Advanced sentence structures", "Inverted conditional", "", "Had + subject + past participle can replace if + subject + had + past participle.", "وارونگی در جملهٔ شرطی", "[[Had the council invested earlier]], the town could have avoided the water shortage.", "Use had at the start and omit if. This is a formal version of the third conditional.", "", "Rewrite this without if: If the council had invested earlier, the town could have avoided the water shortage.",
      "اگر شورای شهر زودتر سرمایه‌گذاری کرده بود، شهر می‌توانست از کمبود آب جلوگیری کند.", "The town could have avoided the water shortage if the council had invested sooner.", "Make the past condition without using if. Put the auxiliary before the subject."],
    ["grammar", "Advanced sentence structures", "Concessive clause", "", "Although or even though + subject + verb introduces a fact that contrasts with the main point.", "بند امتیازی با وجود اینکه", "[[Although the policy reduced emissions]], it increased costs for small businesses.", "Use although with a clause. Use despite with a noun or an -ing form, such as despite reducing emissions.", "Environment", "A policy reduced emissions and increased costs. Acknowledge the first result with although.",
      "این سیاست با وجود کاهش انتشار آلاینده‌ها، هزینه‌های کسب‌وکارهای کوچک را بالا برد.", "Despite reducing emissions, the policy raised costs for small businesses.", "Begin by acknowledging the benefit in a full clause, then explain the drawback."],
    ["grammar", "Advanced sentence structures", "Non-defining relative clause", "", "Use commas around a who or which clause that adds extra information.", "بند موصولی توضیحی", "The library, [[which opened in 2015]], will be converted into a community centre.", "Use which for things and who for people. Use that in defining clauses only.", "", "A library opened in 2015. It will become a community centre. Combine the facts with which.",
      "این کتابخانه در سال ۲۰۱۵ افتتاح شد و قرار است به یک مرکز محلی تبدیل شود.", "Opened in 2015, the library will be turned into a community centre.", "Add the opening date as extra information inside the sentence about the library."],
    ["grammar", "Advanced sentence structures", "Reduced passive relative clause", "", "Use a past participle after a noun to shorten a passive relative clause.", "بند موصولی مجهولِ کوتاه‌شده", "The materials [[collected at the first stage]] are sorted by type.", "Materials collected means materials that are collected. Keep the clause next to the noun it describes.", "", "Shorten the relative clause: The materials that are collected at the first stage are sorted by type.",
      "موادی را که در مرحلهٔ اول جمع‌آوری می‌کنند، بر اساس نوعشان دسته‌بندی می‌کنند.", "After collecting the materials in the first stage, workers sort them by type.", "Describe the materials with a past participle directly after the noun."],
    ["grammar", "Advanced sentence structures", "Participle clause of result", "", "A comma followed by an -ing clause can express the result of the main action.", "بند وجه وصفی برای بیان نتیجه", "The city expanded its bus network, [[reducing travel times for many commuters]].", "Use the -ing clause when the first action leads to the result. In Task 1, report causation only when the visual supports it.", "Transport", "The city expanded its bus network and this reduced travel times. Write one sentence ending with an -ing clause.",
      "شهر شبکهٔ اتوبوس‌رانی خود را گسترش داد و در نتیجه زمان رفت‌وآمد بسیاری از مسافران کمتر شد.", "Travel times fell for many commuters as a result of the expansion of the city’s bus network.", "Combine the ideas in one sentence and express the result with an -ing clause."],
    ["grammar", "Advanced sentence structures", "Comparative correlative", "", "The + comparative clause, the + comparative clause shows how two changes are linked.", "ساختار مقایسه‌ایِ هرچه …، به همان اندازه …", "[[The more reliable public transport becomes, the more likely people are to use it.]]", "Use the in both halves. Leave a comma between the clauses.", "Transport", "People are more likely to use public transport when it is more reliable. Rewrite with the more …, the more ….",
      "هرچه حمل‌ونقل عمومی قابل‌اعتمادتر باشد، احتمال استفادهٔ مردم از آن بیشتر می‌شود.", "People are more likely to use public transport as it becomes more reliable.", "Use matching comparative clauses to show how the two changes go together."],
    ["grammar", "Advanced sentence structures", "Only by inversion", "", "Only by + -ing, followed by modal or auxiliary + subject + main verb.", "وارونگی پس از only by", "[[Only by improving bus services can cities reduce]] dependence on cars.", "Use it for a condition you can justify as necessary. After the opening phrase, write can cities reduce.", "Transport", "Suppose improving bus services is the only way to cut car dependence. Start with Only by.",
      "شهرها فقط با بهبود خدمات اتوبوس‌رانی می‌توانند وابستگی به خودرو را کاهش دهند.", "Improving bus services is the only way for cities to reduce their dependence on cars.", "Start with the only way to achieve the result. Put the modal before the subject."],
    ["grammar", "Advanced sentence structures", "Passive reporting", "", "Subject + be + expected/projected + to-infinitive reports a prediction.", "ساختار گزارشیِ مجهول", "The population [[is projected to exceed]] two million by 2040.", "This pattern is useful for forecasts in Task 1. You can also write It is projected that the population will exceed two million.", "", "A report predicts more than two million residents by 2040. Start with The population is projected.",
      "پیش‌بینی می‌شود جمعیت تا سال ۲۰۴۰ از دو میلیون نفر بیشتر شود.", "Projections suggest that the population will exceed two million by 2040.", "Start with the population and report the prediction in the passive."],
    ["grammar", "Advanced sentence structures", "What-cleft for emphasis", "", "What + clause + be + focus highlights the part of the sentence you want to emphasise.", "جملهٔ شکافته با what برای تأکید", "[[What matters most is]] whether people can afford the service.", "Use this pattern to focus the reader on a specific issue. Keep the material after be grammatically parallel if you list several items.", "", "Affordability matters most when evaluating a service. Start with What matters most.",
      "مهم‌ترین نکته این است که آیا مردم می‌توانند هزینهٔ این خدمات را بپردازند.", "Whether people can afford the service is the most important consideration.", "Start with a clause beginning with what to emphasise the most important point."],

    ["uncountable", "Common uncountable nouns", "advice", "", "guidance about what to do", "توصیه، راهنمایی", "Schools should offer practical [[advice]] on choosing a career.", "Use some advice, a piece of advice or several suggestions."],
    ["uncountable", "Common uncountable nouns", "information", "", "facts or details about a subject", "اطلاعات", "Applicants need clear [[information]] about course fees.", "Use useful information, more information or two pieces of information.", "Education"],
    ["uncountable", "Common uncountable nouns", "research", "", "systematic study of a subject", "پژوهش، تحقیق", "More [[research]] is needed on the benefits of remote work.", "Use do or conduct research. To count individual investigations, use studies."],
    ["uncountable", "Common uncountable nouns", "evidence", "", "facts or signs that support a conclusion", "شواهد، مدارک", "There is little [[evidence]] that longer school days improve results.", "Use evidence suggests, a piece of evidence or several findings.", "Education"],
    ["uncountable", "Common uncountable nouns", "equipment", "", "tools or items needed for an activity", "تجهیزات", "The laboratory received new [[equipment]] in 2020.", "Use equipment is, a piece of equipment or several devices."],
    ["uncountable", "Common uncountable nouns", "furniture", "", "movable items such as desks and chairs", "اثاثیه، مبلمان", "Household spending on [[furniture]] fell after 2015.", "Use an item of furniture or name the items, such as chairs."],
    ["uncountable", "Common uncountable nouns", "knowledge", "", "what someone knows about a subject", "دانش، آگاهی", "Practical experience can deepen students’ [[knowledge]] of science.", "Use gain knowledge or knowledge of. A good knowledge of is also a natural fixed pattern.", "Education"],
    ["uncountable", "Common uncountable nouns", "progress", "", "movement towards a goal or a better state", "پیشرفت", "The city has made steady [[progress]] in reducing waste.", "Use make progress, little progress or significant progress.", "Environment"],
    ["uncountable", "Common uncountable nouns", "work", "", "effort or tasks, especially those done for a job", "کار", "Some employees take on extra [[work]] to increase their income.", "Use much work or a lot of work. Use jobs, tasks, or works of art when counting those individual things.", "Work"],
    ["uncountable", "Common uncountable nouns", "work experience", "", "practical knowledge gained through employment", "سابقهٔ کار، تجربهٔ کاری", "Graduates with relevant [[work experience]] may find jobs more quickly.", "Use gain work experience or two years of work experience. An experience is a particular event.", "Work"],
    ["uncountable", "Common uncountable nouns", "traffic", "", "vehicles using a road or network", "ترافیک، رفت‌وآمد وسایل نقلیه", "There was less [[traffic]] in the city centre after the charge was introduced.", "Use heavy traffic, less traffic or fewer vehicles.", "Transport"],
    ["uncountable", "Common uncountable nouns", "pollution", "", "contamination of air, water or land", "آلودگی", "Air [[pollution]] remains a concern in many cities.", "Use levels of pollution or types of pollution. Individual substances are pollutants.", "Environment"],
    ["uncountable", "Common uncountable nouns", "homework", "", "schoolwork assigned outside class", "تکلیف درسی", "There is debate over how much [[homework]] younger pupils should receive.", "Use too much homework or fewer homework assignments.", "Education"],
    ["uncountable", "Common uncountable nouns", "waste", "", "material that is discarded", "پسماند، زباله", "The amount of household [[waste]] fell between 2010 and 2020.", "Use less waste, the amount of waste or tonnes of waste.", "Environment"],
    ["uncountable", "Common uncountable nouns", "housing", "", "homes viewed as a supply or a sector", "مسکن", "Demand for affordable [[housing]] rose in all three cities.", "Use more housing or a shortage of housing. Count houses, flats or homes.", "Housing"],
    ["uncountable", "Common uncountable nouns", "funding", "", "money provided for a purpose", "بودجه، تأمین مالی", "Public [[funding]] for libraries increased by 12%.", "Use more funding or an increase in funding. Count grants or sources of funding."],
    ["uncountable", "Common uncountable nouns", "employment", "", "the state of having paid work", "اشتغال", "[[Employment]] in manufacturing declined over the period.", "Use levels of employment or an employment rate. Count jobs or employed people.", "Work"],
    ["uncountable", "Common uncountable nouns", "access", "", "the ability or opportunity to use something", "دسترسی", "Rural communities often have limited [[access]] to specialist healthcare.", "Use have access to, gain access to or improve access to.", "Health"],
    ["uncountable", "Common uncountable nouns", "accommodation", "", "a place to stay or live", "محل اقامت", "Universities should provide affordable [[accommodation]] for students.", "In British English, use student accommodation or some accommodation. Count rooms or places to stay.", "Housing"],
    ["uncountable", "Common uncountable nouns", "machinery", "", "machines viewed collectively", "ماشین‌آلات", "The raw materials are processed using specialised [[machinery]].", "Use machinery is or a piece of machinery. Count individual machines."],
    ["uncountable", "Common uncountable nouns", "software", "", "programs used by computers", "نرم‌افزار", "Schools can use [[software]] to help students practise independently.", "Use educational software or a piece of software. Count apps or programs.", "Technology"],

    ["t1", "Task 1 precision vocabulary", "respectively", "", "in the same order as the items were named", "به‌ترتیب", "France and Spain accounted for 18% and 24% of exports, [[respectively]].", "Match each figure to its subject in the same order. France is 18% and Spain is 24%."],
    ["t1", "Task 1 precision vocabulary", "approximately", "", "close to a stated number", "تقریباً، حدودِ", "[[Approximately]] 40% of households owned two cars in 2015.", "Use with a rounded or estimated figure. Give the exact value when the distinction matters."],
    ["t1", "Task 1 precision vocabulary", "just under / just over", "", "slightly below or above a stated number", "کمی کمتر از / کمی بیشتر از", "In 2020, [[just under]] a third of commuters travelled by train.", "Use just under 50% for a figure a little below 50%. Use just over for a figure a little above.", "Transport"],
    ["t1", "Task 1 precision vocabulary", "roughly equivalent to", "", "about the same as", "تقریباً معادلِ", "Wind generated 21 TWh in 2020, [[roughly equivalent to]] the output from solar power at 20 TWh.", "Use equivalent to with comparable quantities, units or measures.", "Environment"],
    ["t1", "Task 1 precision vocabulary", "the predominant mode", "", "the most common method in a group", "شیوهٔ غالب", "Driving remained [[the predominant mode]] of transport throughout the period.", "Predominant is useful for the largest category. Name the category and give the figure if it helps.", "Transport"],
    ["t1", "Task 1 precision vocabulary", "in descending order", "", "from highest to lowest", "به‌ترتیب نزولی", "The table lists the five cities [[in descending order]] of population.", "Use in ascending order when values are arranged from lowest to highest."],
    ["t1", "Task 1 precision vocabulary", "percentage points", "", "the units used for the difference between two percentages", "واحد درصد", "The recycling rate rose by 8 [[percentage points]], from 20% to 28%.", "The percentage-point rise is 8 points. The relative increase is 40%.", "Environment"],
    ["t1", "Task 1 precision vocabulary", "narrow / widen", "", "become smaller or larger, especially a gap between figures", "کم شدن / بیشتر شدنِ شکاف", "The gap between the two participation rates [[narrowed]] from ten percentage points to three.", "Use the gap narrowed from X to Y or the gap widened by Z."],
    ["t1", "Task 1 precision vocabulary", "double / halve", "", "become twice as large or become half as large", "دو برابر شدن / نصف شدن", "Exports [[doubled]] from £5 million to £10 million over the decade.", "Use double from 5 to 10 or halve from 10 to 5. Double means an increase of 100%."],

    ["t2", "Task 2 precision vocabulary", "proficient in", "", "able to use a language, skill or tool well", "ماهر یا مسلط در", "Students who are [[proficient in]] a second language may have more employment opportunities.", "Use proficient in English, data analysis or using a tool. Proficiency is the noun.", "Education"],
    ["t2", "Task 2 precision vocabulary", "allocate funding to", "", "assign money to a particular purpose", "بودجه اختصاص دادن به", "Governments should [[allocate more funding to]] teacher training.", "Use allocate money, time or resources to a programme or activity.", "Education"],
    ["t2", "Task 2 precision vocabulary", "implement a policy", "", "put a policy into practice", "سیاستی را اجرا کردن", "Local authorities could [[implement a policy]] requiring landlords to improve insulation.", "Use implement a policy, plan or measure when discussing how it is put into effect.", "Housing"],
    ["t2", "Task 2 precision vocabulary", "mitigate the impact of", "", "make the effects of something less severe", "کاهش دادن شدتِ تأثیرِ", "Planting trees can [[mitigate the impact of]] extreme heat in cities.", "Use mitigate risks, mitigate harm or mitigate the effects of a problem.", "Environment"],
    ["t2", "Task 2 precision vocabulary", "a viable alternative to", "", "another option that can work in practice", "جایگزین عملی برای", "Reliable buses can be [[a viable alternative to]] private cars for short trips.", "Follow alternative to with a noun or an -ing form, such as driving.", "Transport"],
    ["t2", "Task 2 precision vocabulary", "a disproportionate burden", "", "a share of a cost or problem that is unusually large", "بار نامتناسب", "Higher energy prices place [[a disproportionate burden]] on low-income households.", "Use place a burden on a group. Explain what the burden is and why that group is affected more.", "Housing"],
    ["t2", "Task 2 precision vocabulary", "equitable access to", "", "fair opportunity to use a service or resource", "دسترسی عادلانه به", "Public investment can promote [[equitable access to]] healthcare in rural areas.", "Equitable focuses on fairness. Explain which barriers or differences in need the policy addresses.", "Health"],
    ["t2", "Task 2 precision vocabulary", "prioritise", "", "give one need or activity greater importance than others", "در اولویت قرار دادن", "City planners should [[prioritise]] reliable public transport in areas with few alternatives.", "Use prioritise road safety or prioritise improving access. Prioritize is also a valid spelling.", "Transport"],
    ["t2", "Task 2 precision vocabulary", "subsidise", "", "help pay for a service or product to lower its cost", "یارانه دادن، کمک‌هزینه پرداختن", "Governments could [[subsidise]] childcare for low-income families.", "Use subsidise a service. A subsidy is the money provided. Subsidize is also a valid spelling.", "Work"],
    ["t2", "Task 2 precision vocabulary", "a disincentive to", "", "something that makes an action less attractive", "عامل بازدارندهٔ", "High parking charges can act as [[a disincentive to]] driving into the city centre.", "Use a disincentive to + noun or -ing form, or a disincentive for someone to do something.", "Transport"],

    ["t1", "Task 1 precision vocabulary", "the corresponding figure", "", "the value for the same measure in another group or period", "رقم متناظر", "In 2010, 30% of households in City A rented their homes. [[The corresponding figure]] for City B was 42%.", "Use corresponding when both figures measure the same thing.", "Housing"],
    ["t1", "Task 1 precision vocabulary", "overtake as the largest category", "", "move ahead of another category to become the largest", "پیشی گرفتن و تبدیل شدن به بزرگ‌ترین گروه", "By 2020, rail had [[overtaken]] buses [[as the largest category]] in the survey.", "Use overtook when the ranking changed during the period shown.", "Transport"],
    ["t1", "Task 1 precision vocabulary", "a comparable proportion", "", "a percentage or share that is similar in size", "سهمی قابل‌مقایسه", "Some 38% of households in City A rented their homes, with [[a comparable proportion]] of 40% in City B.", "Use comparable when the figures are close enough for that description to be fair.", "Housing"],
    ["t1", "Task 1 precision vocabulary", "a sustained decline", "", "a fall that continues over a period", "کاهش مداوم", "The first decade saw [[a sustained decline]] in coal consumption.", "Sustained describes duration. A sharp decline describes the size or speed of the fall.", "Environment"],
    ["t1", "Task 1 precision vocabulary", "combined total", "", "the sum of two or more figures", "مجموع کل", "Walking and cycling represented a [[combined total]] of 27% of journeys.", "Add figures only if the categories do not overlap and the denominators match.", "Transport"],
    ["t2", "Task 2 precision vocabulary", "address a barrier to", "", "act on something that makes access or progress difficult", "رفع مانعِ", "Expanding evening classes can [[address a barrier to]] training for workers with full-time jobs.", "After to, write a noun or an -ing form: a barrier to participation.", "Education"],
    ["t2", "Task 2 precision vocabulary", "cost-effective", "", "providing a useful result for the money spent", "مقرون‌به‌صرفه", "Insulating older homes can be a [[cost-effective]] way to reduce demand for heating.", "Explain the result that makes the expenditure worthwhile.", "Housing"],
    ["t2", "Task 2 precision vocabulary", "financial constraints", "", "limits on what can be done because money is limited", "محدودیت‌های مالی", "Some councils face [[financial constraints]] that prevent them from expanding bus services.", "Common patterns include face constraints and operate under constraints.", "Transport"],
    ["t2", "Task 2 precision vocabulary", "strengthen safeguards", "", "improve protections against harm or misuse", "تقویت تدابیر حفاظتی", "Schools can [[strengthen safeguards]] for pupils’ data by limiting who can access it.", "Specify what is being protected and from what risk.", "Technology"],
    ["t2", "Task 2 precision vocabulary", "an unintended consequence", "", "an outcome that was not part of the original aim", "پیامد ناخواسته", "Higher rents can be [[an unintended consequence]] of investment that makes a neighbourhood more attractive.", "Show how the action could lead to the unexpected outcome.", "Housing"]
];

// Writing paraphrases with English alternatives organised by their sentence pattern.
const WRITING_PARAPHRASES = [
    { id: "c1", cat: "t2", topic: "Conceding a point", fa: "اگرچه آزادی خوب است، اما نمی‌توان آن را به شکل مطلق به مردم داد.", groups: [
      { f: "Although / even though / while + clause", items: ["[[Although]] freedom is valuable, it cannot be given to people in an absolute form.", "[[Even though]] freedom is a good thing, people cannot be granted unlimited freedom.", "[[While]] freedom is undoubtedly beneficial, it should not be absolute."] },
      { f: "Despite / in spite of + noun or -ing", items: ["[[Despite]] the value of freedom, it cannot be granted without limits.", "[[In spite of being]] valuable, freedom cannot be absolute."] },
      { f: "Two sentences with a linker", items: ["Freedom is valuable. [[However]], it cannot be given to people without any limits.", "[[Admittedly]], freedom is beneficial; [[nevertheless]], it cannot be unlimited.", "Freedom is important. [[That said]], it must have some limits."] },
      { f: "Shorter, more advanced forms", items: ["Freedom, [[though desirable]], cannot be absolute.", "[[Much as]] freedom is valued, it cannot be completely unrestricted.", "[[However valuable]] freedom may be, it cannot be granted in an absolute sense."] }
    ] },
    { id: "c2", cat: "t2", topic: "Giving the main cause", fa: "دلیل اصلی این مشکل، افزایش جمعیت شهرهاست.", groups: [
      { f: "The reason / cause as the subject", items: ["[[The main reason for]] this problem is the growth of urban populations.", "[[The primary cause of]] this issue is population growth in cities."] },
      { f: "Because / due to", items: ["This problem exists [[mainly because]] the number of people living in cities is increasing.", "This issue arises [[largely due to]] the rising number of people living in cities."] },
      { f: "Attributed to / stems from", items: ["This problem [[can be attributed to]] the growth of urban populations.", "This issue [[stems mainly from]] population growth in cities."] },
      { f: "The cause as the subject", items: ["Urban population growth [[is the main driver of]] this problem.", "The growing number of city dwellers [[lies at the root of]] this issue."] }
    ] },
    { id: "c3", cat: "t2", topic: "Showing a result", fa: "قیمت مسکن به‌شدت بالا رفته است. در نتیجه، بسیاری از جوانان توان خرید خانه را ندارند.", groups: [
      { f: "Linking words", items: ["House prices have risen sharply. [[As a result]], many young people cannot afford to buy a home.", "House prices have risen sharply. [[Consequently]], buying a home is out of reach for many young people."] },
      { f: "Lead to / result in", items: ["The sharp rise in house prices [[has led to]] many young people being priced out of the housing market.", "The sharp rise in house prices [[has resulted in]] many young people being unable to afford a home."] },
      { f: "Which means that / so", items: ["House prices have risen sharply, [[which means that]] many young people cannot afford to buy a home.", "House prices have risen sharply, [[so]] many young people cannot afford to buy a home."] },
      { f: "Make + object + adjective", items: ["The sharp rise in house prices [[has made]] home ownership [[unaffordable]] for many young people."] }
    ] },
    { id: "c4", cat: "t2", topic: "Saying something is important", fa: "یادگیری زبان دوم برای آیندهٔ شغلی بسیار مهم است.", groups: [
      { f: "It is + adjective + to", items: ["[[It is very important to]] learn a second language for your future career.", "[[It is particularly important to]] learn a second language to improve your career prospects."] },
      { f: "Adjective after the subject", items: ["Learning a second language is [[highly valuable]] for future employment.", "Learning a second language is [[of great importance]] for career prospects."] },
      { f: "Play a role", items: ["Learning a second language [[plays an important role in]] improving career prospects."] },
      { f: "Career prospects as the subject", items: ["Your career prospects can [[benefit greatly from]] learning a second language."] }
    ] },
    { id: "c5", cat: "t2", topic: "Saying something is harmful", fa: "استفاده‌ی بیش از حد از شبکه‌های اجتماعی برای سلامت روان مضر است.", groups: [
      { f: "Adjective + to", items: ["Excessive use of social media [[is harmful to]] mental health.", "Spending too much time on social media [[is detrimental to]] people’s mental well-being."] },
      { f: "Verbs", items: ["Overusing social media [[damages]] mental health.", "Excessive social media use [[undermines]] psychological well-being."] },
      { f: "Have an effect on / take a toll on", items: ["Heavy social media use [[has a negative impact on]] mental health.", "Excessive social media use [[takes a toll on]] people’s mental health."] },
      { f: "Mental health as the subject", items: ["Mental health [[suffers]] when people use social media excessively.", "People’s psychological well-being [[is harmed by]] excessive social media use."] }
    ] },
    { id: "c6", cat: "t2", topic: "Giving your opinion", fa: "به نظر من، دولت‌ها باید هزینه‌ی بیشتری برای آموزش کنند.", groups: [
      { f: "Opinion phrases", items: ["[[In my opinion]], governments should spend more on education.", "[[I firmly believe that]] governments ought to invest more in education.", "[[From my perspective]], education deserves greater government spending."] },
      { f: "Modal verbs", items: ["Governments [[should]] increase their spending on education.", "Governments [[ought to]] allocate more funds to education."] },
      { f: "Passive", items: ["More public money [[should be spent on]] education.", "More government funding [[should be allocated to]] education."] },
      { f: "Public spending as the subject", items: ["In my view, [[public spending on education should]] increase."] }
    ] },
    { id: "c7", cat: "t2", topic: "Weighing advantages and disadvantages", fa: "به نظر من، مزایای کار از خانه بیشتر از معایب آن است.", groups: [
      { f: "Outweigh", items: ["I believe the advantages of working from home [[outweigh]] the disadvantages.", "In my view, the drawbacks of remote work [[are outweighed by]] its benefits."] },
      { f: "Comparatives", items: ["The benefits of working from home [[are greater than]] its drawbacks.", "Working from home [[has more advantages than disadvantages]]."] },
      { f: "Overall judgement", items: ["[[On balance]], working from home is more beneficial than harmful.", "[[Overall]], remote work [[does more good than harm]]."] }
    ] },
    { id: "c8", cat: "t2", topic: "Suggesting a solution", fa: "یکی از راه‌حل‌های این مشکل، بهبود حمل‌ونقل عمومی است.", groups: [
      { f: "One solution is …", items: ["[[One solution to]] this problem [[is to]] improve public transport.", "[[One way to tackle]] this issue [[is by]] improving public transport."] },
      { f: "Improving public transport as the subject", items: ["Improving public transport [[is one way to address]] this problem.", "Better public transport [[is one possible solution to]] this issue."] },
      { f: "Passive", items: ["One way this problem [[could be addressed is by]] improving public transport."] }
    ] },
    { id: "c9", cat: "t2", topic: "Describing a growing trend", fa: "امروزه افراد بیشتری از خانه کار می‌کنند.", groups: [
      { f: "More and more / an increasing number of", items: ["[[More and more]] people are working from home these days.", "[[An increasing number of]] people now work from home."] },
      { f: "The activity as the subject", items: ["Working from home [[has become increasingly common]].", "Remote work [[is growing in popularity]]."] },
      { f: "Noun phrase", items: ["[[There has been a rise in]] the number of people working from home.", "Recent years [[have seen an increase in]] the number of people working remotely."] }
    ] },
    { id: "c17", cat: "t2", topic: "Partly agreeing", fa: "تا حدی با این دیدگاه موافقم.", groups: [
      { f: "Agree + limit phrase", items: ["I agree with this view [[to some extent]].", "I [[partly agree]] with this opinion.", "I agree with this idea [[up to a point]]."] },
      { f: "Accept part, reject part", items: ["[[While I accept some aspects of]] this view, I do not agree with it entirely.", "I agree with this statement, [[but only partially]]."] },
      { f: "There is some truth", items: ["[[There is some truth in]] this view.", "I think this view [[has some merit]]."] }
    ] },
    { id: "c18", cat: "t2", topic: "Writing the conclusion", fa: "در نتیجه‌گیری، من معتقدم که مزایای فناوری بیشتر از معایب آن است.", groups: [
      { f: "Standard openers", items: ["[[In conclusion]], I believe that the advantages of technology outweigh its disadvantages.", "[[To conclude]], I would argue that technology does more good than harm.", "[[To sum up]], technology brings more benefits than drawbacks."] },
      { f: "After weighing both sides", items: ["[[On balance]], the benefits of technology are greater than its drawbacks."] },
      { f: "Opener + although (concede, then conclude)", items: ["[[In conclusion, although]] technology has some drawbacks, I believe its benefits outweigh them.", "[[To conclude, while]] technology does create some problems, its advantages clearly outweigh them."] },
      { f: "Overall (also for the Task 1 overview)", items: ["[[Overall]], technology brings more benefits than drawbacks."] }
    ] },
    { id: "c19", cat: "t2", topic: "Showing a result in one sentence", fa: "قیمت سوخت بالا رفت، پس افراد کمتری با ماشین سر کار رفتند.", groups: [
      { f: "One sentence with so", items: ["Fuel prices rose, [[so]] fewer people drove to work."] },
      { f: "Two sentences with a linker", items: ["Fuel prices rose. [[Therefore]], fewer people drove to work.", "Fuel prices rose. [[Thus]], fewer people commuted by car.", "Fuel prices rose. [[For this reason]], fewer people drove to work.", "Fuel prices rose. [[As a consequence]], car commuting declined."] },
      { f: "Noun phrase + verb of result", items: ["The rise in fuel prices [[resulted in]] fewer people driving to work.", "Higher fuel prices [[led to]] a fall in car commuting."] },
      { f: "Result first", items: ["Fewer people drove to work [[as a result of]] rising fuel prices.", "Car commuting fell [[because of]] higher fuel prices."] }
    ] },
    { id: "c20", cat: "t1", topic: "Introducing a chart", fa: "نمودار تعداد گردشگرانی را که از پاریس بازدید کرده‌اند نشان می‌دهد.", groups: [
      { f: "Another verb of showing", items: ["The chart [[illustrates]] the number of tourists who visited Paris.", "The chart [[presents]] data on the number of tourists visiting Paris.", "The chart [[provides information about]] the number of tourists who visited Paris.", "The chart [[gives data on]] how many tourists visited Paris."] },
      { f: "How many + clause", items: ["The chart illustrates [[how many]] tourists visited Paris.", "The chart shows [[how many]] people travelled to Paris as tourists."] },
      { f: "Different words for the number", items: ["The chart shows [[the figure for]] tourists visiting Paris.", "The chart presents [[tourist numbers in]] Paris."] }
    ] },
    { id: "c21", cat: "t1", topic: "Introducing a table with a time period", fa: "جدول هزینه‌ی مردم پنج کشور برای غذا را از سال ۱۹۹۰ تا ۲۰۱۰ مقایسه می‌کند.", groups: [
      { f: "A verb that fits the table", items: ["The table [[compares]] food expenditure in five countries between 1990 and 2010.", "The table [[provides data on]] spending on food in five countries from 1990 to 2010."] },
      { f: "Another noun for the money", items: ["The table compares [[expenditure on]] food in five countries from 1990 to 2010.", "The table compares [[how much money people in five countries spent on]] food from 1990 to 2010."] },
      { f: "Another way to say the time period", items: ["The table compares food expenditure in five countries [[over the twenty-year period from 1990 to 2010]].", "The table compares food spending in five countries [[during the period from 1990 to 2010]].", "The table compares food spending in five countries over two decades [[spanning 1990 to 2010]]."] }
    ] },
    { id: "c22", cat: "t1", topic: "Comparing passenger numbers", fa: "تعداد مسافران مترو در توکیو بیشتر از لندن بود.", groups: [
      { f: "Another noun for passengers", items: ["[[Metro ridership]] was higher in Tokyo than in London.", "[[Passenger volume]] was higher on Tokyo’s metro than on London’s.", "Tokyo’s metro [[had more passengers]] than London’s.", "[[The number of metro passengers]] was greater in Tokyo than in London."] },
      { f: "Flip the comparison", items: ["London’s metro carried [[fewer passengers]] than Tokyo’s.", "[[Compared with]] Tokyo’s metro, London’s had lower ridership."] }
    ] },
    { id: "c23", cat: "t1", topic: "Age groups and spending", fa: "افراد ۶۵ ساله و بالاتر بیشترین هزینه را برای مراقبت‌های بهداشتی داشتند.", groups: [
      { f: "Exact ways to express the age threshold", items: ["[[People aged 65 or over]] spent the most on healthcare.", "[[People aged at least 65]] had the highest spending on healthcare.", "[[Those aged 65 and above]] spent more on healthcare than any other group."] },
      { f: "Another word for spending", items: ["[[Expenditure on]] healthcare was highest among people aged 65 or over.", "[[Healthcare spending]] was greatest among those aged 65 and above."] }
    ] },
    { id: "c24", cat: "t1", topic: "Describing the size of a network", fa: "شبکه‌ی راه‌آهن این شهر ۴۰۰ کیلومتر طول دارد.", groups: [
      { f: "Compound adjective", items: ["The city has [[a 400-kilometre-long]] railway network.", "[[A 400-km]] railway system serves the city."] },
      { f: "Relative clause", items: ["The city has a railway network [[that is 400 km long]].", "The city has a railway network [[which stretches for 400 km]]."] },
      { f: "Noun phrase", items: ["[[The total length of]] the city’s railway network is 400 km.", "The city’s railway network [[is 400 km in length]].", "[[Route length]] in the city totals 400 km."] }
    ] },
    { id: "c25", cat: "t1", topic: "Steady growth over a period", fa: "فروش در یک دوره‌ی ده‌ساله به‌طور پیوسته افزایش یافت.", groups: [
      { f: "Time phrase at the end", items: ["Sales rose steadily [[over a ten-year period]].", "Sales grew steadily [[throughout the decade]]."] },
      { f: "Time phrase at the start", items: ["[[Over a period of ten years]], sales rose steadily.", "[[Over the course of ten years]], sales grew at a steady rate."] },
      { f: "Adjective + noun", items: ["There was [[a steady increase in]] sales [[over the decade]].", "Sales showed [[a steady rise]] [[over a ten-year period]]."] }
    ] },
    { id: "c26", cat: "t2", topic: "Introducing both views", fa: "برخی معتقدند فناوری زندگی را آسان‌تر کرده است، در حالی که دیگران با این نظر مخالفند.", groups: [
      { f: "Some people … while others …", items: ["[[Some people argue that]] technology has made life easier, [[while others disagree]].", "[[Some people believe that]] technology has made life easier, [[whereas others take the opposite view]].", "[[Some people claim that]] technology has simplified our lives, [[but others disagree]]."] },
      { f: "On the one hand … On the other hand …", items: ["[[On the one hand]], some people argue that technology has made life easier. [[On the other hand]], some disagree."] },
      { f: "It is often claimed … however", items: ["[[Some people claim that]] technology has made life easier. [[However, others argue that]] this is not the case."] },
      { f: "Proponents and critics", items: ["[[Proponents of]] modern technology [[argue that]] it has made life easier, [[while critics disagree]]."] }
    ] },
    { id: "c27", cat: "t2", topic: "Giving a key advantage", fa: "یکی از مزیت‌های مهم کار از خانه این است که کارکنان زمان کمتری صرف رفت‌وآمد می‌کنند.", groups: [
      { f: "One major advantage … is that", items: ["[[One major advantage of]] working from home [[is that]] employees save commuting time.", "[[A key benefit of]] remote work [[is]] the commuting time that employees save."] },
      { f: "Benefits as a verb phrase", items: ["Working from home [[offers a major benefit]]: employees save time on commuting."] },
      { f: "Employees as the subject", items: ["Employees [[benefit substantially from]] the commuting time they save by working from home."] }
    ] },
    { id: "c28", cat: "t2", topic: "Offering a solution", fa: "برای حل این مشکل، دولت‌ها باید قوانین سخت‌گیرانه‌تری وضع کنند.", groups: [
      { f: "Should + base verb", items: ["[[To tackle this issue,]] governments [[should]] introduce stricter laws.", "Governments [[should introduce stricter laws]] to address the problem."] },
      { f: "By + -ing", items: ["This problem [[should be addressed by]] governments introducing stricter laws.", "Governments [[should tackle the problem by]] introducing stricter laws."] },
      { f: "Purpose phrase", items: ["[[In order to combat]] this problem, governments should introduce stricter laws."] },
      { f: "Advisable + for + to", items: ["To address this problem, [[it would be advisable for]] governments [[to]] introduce stricter laws."] }
    ] },
    { id: "c29", cat: "t2", topic: "Saying something has a big effect", fa: "شبکه‌های اجتماعی تأثیر زیادی بر خواب نوجوانان دارند.", groups: [
      { f: "Effect or impact as a noun", items: ["Social media [[has a significant effect on]] teenagers’ sleep.", "Social media [[has a major impact on]] teenagers’ sleep.", "Social media [[exerts a strong influence on]] teenagers’ sleep."] },
      { f: "A verb", items: ["Social media [[strongly affects]] teenagers’ sleep.", "Social media [[greatly influences]] teenagers’ sleep."] },
      { f: "The effect as the subject", items: ["[[The effect of]] social media on teenagers’ sleep [[is considerable]].", "[[The impact of]] social media on teenagers’ sleep [[should not be underestimated]]."] },
      { f: "Passive", items: ["Teenagers’ sleep [[is greatly affected by]] social media."] }
    ] },
    { id: "c30", cat: "t2", topic: "Saying something is a threat", fa: "آلودگی هوا تهدیدی برای سلامت شهروندان است.", groups: [
      { f: "Pose a threat to", items: ["[[Air pollution poses a threat to]] the health of city residents.", "[[Air pollution threatens]] the health of city dwellers."] },
      { f: "Potential harm", items: ["Air pollution [[can harm]] the health of city residents.", "Air pollution [[puts the health of]] urban residents [[at risk]]."] }
    ] },
    { id: "c31", cat: "t2", topic: "Saying something has wide consequences", fa: "تغییرات آب‌وهوایی پیامدهای گسترده‌ای برای کشاورزی دارد.", groups: [
      { f: "Consequences as the object", items: ["Climate change [[has far-reaching consequences for]] agriculture.", "Climate change [[affects]] many aspects of agriculture."] },
      { f: "Consequences as the subject", items: ["[[The consequences of]] climate change for agriculture [[are far-reaching]].", "[[A wide range of agricultural activities are affected by]] climate change."] },
      { f: "Agriculture as the subject", items: ["Agriculture [[is affected in many ways by]] climate change."] }
    ] },
    { id: "c32", cat: "t2", topic: "Giving a reason", fa: "با توجه به هزینه‌ی بالای زندگی، بسیاری از خانواده‌ها به دو درآمد وابسته‌اند.", groups: [
      { f: "Given that / since + full sentence", items: ["[[Given that]] the cost of living is high, many families rely on two incomes.", "[[Since]] living costs are high, many families depend on two incomes."] },
      { f: "In view of / owing to + noun phrase", items: ["[[In view of]] the high cost of living, many families rely on two incomes.", "[[Owing to]] the high cost of living, many families depend on two incomes."] },
      { f: "Reason at the end", items: ["Many families rely on two incomes [[because]] the cost of living is high.", "Many families rely on two incomes [[on account of]] the high cost of living."] },
      { f: "Reason as the subject", items: ["[[The high cost of living is why]] many families rely on two incomes."] }
    ] },
    { id: "c33", cat: "t2", topic: "Judging success", fa: "موفقیت یک کشور را نباید فقط با ثروت آن سنجید.", groups: [
      { f: "Be judged by / measured by", items: ["A country’s success should not be [[judged by]] its wealth alone.", "A country’s success should not be [[measured solely by]] its wealth."] },
      { f: "Not the only measure", items: ["Wealth is not the only [[measure]] of a nation’s success.", "Wealth is not the only [[indicator]] of a country’s success."] },
      { f: "Criterion", items: ["[[Wealth should not be the only criterion]] for judging a country’s success."] }
    ] },
    { id: "c34", cat: "t2", topic: "Supporting a point with evidence", fa: "آمار نشان می‌دهد که افراد بیشتری در شهرها زندگی می‌کنند.", groups: [
      { f: "A verb phrase + that", items: ["[[Statistics show that]] more people are living in cities.", "[[The figures show that]] the number of people living in cities has increased.", "[[The data show that]] more people now live in cities."] },
      { f: "As shown by", items: ["More people are living in cities, [[as evidenced by]] population figures.", "More people are living in cities, [[as demonstrated by]] recent population data."] },
      { f: "Evidence as the subject", items: ["[[The figures indicate an increase in]] the number of people living in cities."] }
    ] },
    { id: "c10", cat: "t1", topic: "Describing a big rise", fa: "تعداد گردشگران بین سال‌های ۲۰۱۰ تا ۲۰۲۰ به‌طور چشمگیری افزایش یافت.", groups: [
      { f: "Verb + adverb", items: ["The number of tourists [[rose significantly]] between 2010 and 2020.", "Tourist numbers [[increased considerably]] from 2010 to 2020."] },
      { f: "There was + adjective + noun", items: ["[[There was a significant rise in]] the number of tourists between 2010 and 2020.", "[[There was a substantial increase in]] tourist numbers over the decade."] },
      { f: "The time period as the subject", items: ["[[The period between 2010 and 2020 saw]] a substantial rise in tourist numbers.", "[[The decade from 2010 to 2020 witnessed]] considerable growth in tourist numbers."] },
      { f: "Experience + noun", items: ["Tourist numbers [[experienced considerable growth]] between 2010 and 2020."] }
    ] },
    { id: "c11", cat: "t1", topic: "Giving a share of the total", fa: "اجاره‌بها حدود یک‌سوم هزینه‌های خانوار را تشکیل می‌دهد.", groups: [
      { f: "Share verbs", items: ["Rent [[accounts for]] about a third of household spending.", "Rent [[makes up]] roughly one third of household expenditure.", "Rent [[represents]] approximately a third of what households spend."] },
      { f: "The amount as the subject", items: ["[[Around 33% of]] household spending goes on rent.", "[[Roughly one in every three pounds]] that households spend goes on rent."] },
      { f: "People as the subject", items: ["Households [[spend about a third of their budget on]] rent."] }
    ] },
    { id: "c12", cat: "t1", topic: "Comparing two groups", fa: "مردان بیشتر از زنان برای ورزش وقت صرف کردند.", groups: [
      { f: "More … than / less … than", items: ["Men spent [[more time]] on sport [[than]] women.", "Women spent [[less time]] on sport [[than]] men."] },
      { f: "Noun phrase as the subject", items: ["[[The amount of time spent on sport was higher among]] men than among women."] },
      { f: "Compared with / whereas", items: ["[[Compared with]] women, men devoted more time to sport.", "Women spent less time on sport, [[whereas]] men spent more."] }
    ] },
    { id: "c13", cat: "t1", topic: "Making a prediction", fa: "پیش‌بینی می‌شود جمعیت تا سال ۲۰۵۰ به ۱۰ میلیون نفر برسد.", groups: [
      { f: "Passive + to", items: ["The population [[is predicted to]] reach 10 million by 2050.", "The population [[is projected to]] hit 10 million by 2050.", "The population [[is expected to]] reach 10 million by 2050."] },
      { f: "It is + passive + that", items: ["[[It is forecast that]] the population will reach 10 million by 2050."] },
      { f: "Forecast or projection as the subject", items: ["[[The forecast is that]] the population will reach 10 million by 2050.", "[[The projected figure]] for 2050 is 10 million."] },
      { f: "Likely", items: ["The population [[will likely]] rise to 10 million by 2050.", "The population [[is likely to]] reach 10 million by 2050."] }
    ] },
    { id: "c14", cat: "t1", topic: "One figure passing another", fa: "در سال ۲۰۱۶ فروش آنلاین از فروش حضوری پیشی گرفت.", groups: [
      { f: "Overtaking verbs", items: ["Online sales [[overtook]] in-store sales in 2016.", "Online sales [[surpassed]] in-store sales in 2016.", "Online sales [[moved ahead of]] in-store sales in 2016."] },
      { f: "Passive", items: ["In 2016, in-store sales [[were overtaken by]] online sales."] },
      { f: "Became higher than", items: ["In 2016, online sales [[became higher than]] in-store sales."] },
      { f: "The year as the subject", items: ["[[2016 was the year when]] online sales overtook in-store sales.", "[[2016 saw]] online sales overtake in-store sales."] }
    ] },
    { id: "c35", cat: "t1", topic: "Describing a small rise", fa: "سهم خانوارهای اجاره‌نشین اندکی افزایش یافت و از ۲۰ درصد به ۲۱ درصد رسید.", groups: [
      { f: "Verb + adverb", items: ["The share of households renting [[rose slightly]] from 20% to 21%.", "The proportion of households renting [[increased slightly]] from 20% to 21%."] },
      { f: "Noun phrase", items: ["There was [[a slight increase in]] the share of households renting from 20% to 21%."] },
      { f: "Edge up", items: ["The share of households renting [[edged up]] from 20% to 21%."] }
    ] },
    { id: "c36", cat: "t1", topic: "Describing small fluctuations", fa: "تعداد ماهانهٔ مسافران بین ۹٬۹۰۰ و ۱۰٬۱۰۰ نفر نوسان اندکی داشت.", groups: [
      { f: "Verb + adverb", items: ["Monthly passenger numbers [[fluctuated slightly]] between 9,900 and 10,100."] },
      { f: "Noun phrase", items: ["There were [[small fluctuations in]] monthly passenger numbers, which ranged from 9,900 to 10,100."] },
      { f: "Up and down", items: ["Monthly passenger numbers [[moved up and down within a narrow range]] of 9,900 to 10,100."] }
    ] },
    { id: "c37", cat: "t1", topic: "An overall rise with fluctuations", fa: "فروش با وجود نوسان، در مجموع از ۱۰۰ به ۲۰۰ واحد رسید.", groups: [
      { f: "Despite + noun", items: ["[[Despite fluctuations]], sales rose overall from 100 to 200 units."] },
      { f: "Although + clause", items: ["[[Although sales fluctuated]], they rose overall from 100 to 200 units."] },
      { f: "Trend + figures", items: ["Sales [[showed an overall upward trend]], rising from 100 to 200 units despite fluctuations."] }
    ] },
    { id: "c38", cat: "t1", topic: "Levelling off after a rise", fa: "تعداد ثبت‌نام‌ها افزایش یافت و سپس در حدود ۸۰۰ نفر ثابت ماند.", groups: [
      { f: "Before + -ing", items: ["Enrolment rose [[before levelling off]] at around 800 students."] },
      { f: "Then + verb", items: ["Enrolment rose and [[then plateaued]] at around 800 students."] },
      { f: "After + -ing", items: ["[[After rising]], enrolment settled at around 800 students."] }
    ] }
];
