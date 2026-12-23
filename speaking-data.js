// Topics transcribed from the IELTS speaking assistant screenshots, grouped by part.
const SPEAKING_TOPICS = [
  [
    {
      "title": "Street markets",
      "questions": [
        "What do street markets sell?",
        "What do people usually buy at street markets?",
        "Are there many street markets in your country?",
        "What is the difference between street markets and supermarkets?",
        "Do you prefer shopping in a shopping mall or at a street market?",
        "Do many people go to street markets in your country?",
        "Do you like going to street markets?"
      ]
    },
    {
      "title": "Travelling",
      "questions": [
        "Do you like traveling?",
        "Do you like travelling long distances?",
        "Would you like to travel long distances more often in the future?",
        "Do you often travel by plane?"
      ]
    },
    {
      "title": "Collecting things",
      "questions": [
        "Do you collect things?",
        "What items are considered collectibles in your country?",
        "Is collecting a popular pastime in your country?",
        "Do a lot of people in your country collect things?",
        "Why do people like collecting?",
        "What are the benefits of collecting?"
      ]
    },
    {
      "title": "Computers and tablets",
      "questions": [
        "Is it difficult for you to use a computer?",
        "Who taught you how to use a computer?",
        "When was the first time you used a computer?",
        "How often do you use a computer?",
        "What do you usually use your computer for?",
        "What kinds of computers are popular in your country?"
      ]
    },
    {
      "title": "Shoes",
      "questions": [
        "How often do you buy shoes?",
        "How much money do you usually spend on shoes?",
        "Have you ever bought shoes online?",
        "Do you like to wear shoes that are comfortable or good-looking?",
        "Do people like to wear shoes that are comfortable or good-looking?",
        "What is your favourite type of shoes?",
        "Why do some people have too many shoes?"
      ]
    },
    {
      "title": "Recycling and rubbish",
      "questions": [
        "Can you name products or materials that are commonly recycled?",
        "Do you always try to recycle things like paper and plastic?",
        "How do you feel when you see rubbish in the streets?",
        "Why have people's attitudes towards recycling changed over the last several years?",
        "Do you think recycling is important?"
      ]
    },
    {
      "title": "Politeness",
      "questions": [
        "Who taught you to be polite?",
        "How do people in your country show politeness?",
        "What rules of politeness have changed in your country since 10 or 20 years ago?"
      ]
    },
    {
      "title": "Names",
      "questions": [
        "Is it difficult for you to remember people's names?",
        "How do you remember people's names?",
        "How do you feel when people can't remember your name?",
        "Do you often forget people's names?"
      ]
    },
    {
      "title": "Being bored",
      "questions": [
        "Do you ever (often) get bored?",
        "When would you feel bored?",
        "Do you think school is boring?",
        "What things are boring to you?",
        "What do you do when you feel bored?",
        "Do you feel more bored than when you were young?"
      ]
    },
    {
      "title": "Advertising",
      "questions": [
        "Have you ever bought something because of an advertisement?",
        "Do you often see advertisements when you are on your phone or computer?",
        "Is there an advertisement that made an impression on you when you were a child?",
        "Do you see a lot of advertising on trains or other transport?",
        "Do you like advertisements?",
        "What kind of advertising do you like?"
      ]
    },
    {
      "title": "Friends",
      "questions": [
        "Is there a difference between where you meet friends now and where you used to meet them in the past?",
        "Why are some places suitable for meeting while others are not?",
        "Do you prefer to spend time with one friend or with a group of friends?",
        "Would you invite friends to your home?",
        "How important are friends to you?",
        "Do you often go out with your friends?",
        "Where do you often meet each other?",
        "What do you usually do with your friends?",
        "Do you have a friend you have known for a long time?"
      ]
    },
    {
      "title": "Being tired",
      "questions": [
        "Do you often feel tired?",
        "When would you feel tired?",
        "What do you do when you feel tired?",
        "When you feel tired, do you still go out with your friends?"
      ]
    },
    {
      "title": "Fruit and vegetables",
      "questions": [
        "How often do you eat fruit and vegetables?",
        "Where do you usually buy fruit and vegetables?",
        "What kind of fruits and vegetables do you dislike?",
        "Were there any fruits or vegetables you disliked as a child?",
        "Do people in your country like growing vegetables?"
      ]
    },
    {
      "title": "Paper",
      "questions": [
        "Have you ever made any crafts out of paper?",
        "What did you like to do with paper as a child?",
        "Do you still write letters by hand?",
        "Do you carry paper and pens with you when you go out?"
      ]
    },
    {
      "title": "Secondary school",
      "questions": [
        "Do you remember your first day at secondary school?",
        "Were there any subjects that you found difficult at secondary school?",
        "What was your favourite subject at secondary school?",
        "Is there anything you miss about your secondary school?"
      ]
    },
    {
      "title": "Lost and found",
      "questions": [
        "What would you do if you found something someone else had lost?",
        "Do you report lost items to the police if you find them?",
        "Have you ever lost anything?",
        "Would you post on social media if you lost something?",
        "Have you ever lost your keys?"
      ]
    },
    {
      "title": "Opportunities",
      "questions": [
        "Did you have any opportunities to take part in new activities as a child?",
        "Should people try as many different things as they can?",
        "Do you like taking advantage of new opportunities?",
        "Do you often get new opportunities?"
      ]
    }
  ],
  [
    {
      "title": "City you've been to and want to visit again",
      "prompt": "Describe a city you've been to and want to visit again",
      "cues": [
        "what city it was",
        "when you went there",
        "what you did there",
        "why you liked it"
      ]
    },
    {
      "title": "Gift you want to buy",
      "prompt": "Describe a gift you'd like to buy for your friend",
      "cues": [
        "what gift you want to buy",
        "who you'd like to give it to",
        "why you'd like to buy a gift",
        "why you've chosen that gift"
      ]
    },
    {
      "title": "Person you met and want to know more about",
      "prompt": "Describe a person you met only once and you want to know more about",
      "cues": [
        "who this person is",
        "how you met this person",
        "when you met this person",
        "why you want to know more about this person"
      ]
    },
    {
      "title": "Your least favourite movie",
      "prompt": "Describe your least favourite movie",
      "cues": [
        "what it was",
        "why you decided to watch it",
        "why it made you disappointed"
      ]
    },
    {
      "title": "Something you do that saves your time",
      "prompt": "Describe something you do that helps you save your time",
      "cues": [
        "what it is",
        "when you do it",
        "how you feel when you do this",
        "how it helps you"
      ]
    }
  ],
  [
    {
      "title": "Cities",
      "questions": [
        "What is the difference between living in the countryside and the city?",
        "Do you prefer to live in the city or in the countryside?",
        "Do you think modern cities are suitable for young people or old people?",
        "Is it good for elderly people to live in large cities?",
        "Is it possible that all of the population move to cities?",
        "Will people live in the countryside in the future?",
        "Do you think people in the countryside are friendlier than in cities?",
        "What should the government do to improve citizens' safety?",
        "What changes usually take place in cities and towns?",
        "Are there any changes in your city?"
      ]
    },
    {
      "title": "Gifts",
      "questions": [
        "Are there any unlucky things that people should not buy as gifts in your country?",
        "What do people usually consider when buying gifts?",
        "Which do people give on traditional festivals, money or other kinds of gifts?",
        "Why is it sometimes difficult to buy or choose a gift for someone?",
        "Is the price of a gift important?",
        "Will people feel happy when receiving an expensive gift?",
        "Do you like giving gifts?",
        "Why do people give gifts?",
        "When do people normally send gifts to others?"
      ]
    },
    {
      "title": "Making friends, meeting people",
      "questions": [
        "What should we not talk about when we meet a person for the first time?",
        "What qualities make true friends?",
        "What do you think of making friends online?",
        "Do we benefit from having friends with different personalities?",
        "Would you only make friends with people who are similar to you?",
        "Is it important to have the same interests and hobbies when making friends?",
        "How and where do people in your country make friends these days?",
        "In what situations would people be willing to get to know new people?",
        "Is it easy to find real friends on a social networking website?"
      ]
    },
    {
      "title": "Memory, history",
      "questions": [
        "What do people need to remember in their daily lives?",
        "Which can help people remember things better, words or photos?",
        "Do people like things of memorial significance?",
        "Can technology help people remember things better?",
        "Do you agree that learning history may help people understand the present?",
        "Is it true that modern society has much to learn from the past?",
        "Why do you think some people have better memory than others?"
      ]
    },
    {
      "title": "Making noise",
      "questions": [
        "How can people consider others' feelings when chatting in public?",
        "How would people usually respond to noises in your country?",
        "Is it good for children to make noise?",
        "Should children not be allowed to make noise under any circumstances?",
        "What type of noise do you come across in your daily life?",
        "Where is there louder noise, in cities or in the countryside?"
      ]
    },
    {
      "title": "Service, shopping",
      "questions": [
        "Why do some people not like shopping in small shops?",
        "What are the advantages and disadvantages of shopping at a big shopping centre?",
        "What makes large shopping malls so popular?",
        "What are the benefits and drawbacks of consumerism for a country's economy?",
        "Can consumption drive economic growth?",
        "Are small shops important?",
        "What are the differences between shopping online and in-store?",
        "What do you think are the pros and cons of shopping online?"
      ]
    },
    {
      "title": "Money",
      "questions": [
        "Should parents teach their children to spend money freely or to save money?",
        "Do you think it's easier to teach teenagers how to manage money when they are 16 or 17 years old?",
        "Is it easier to spend money or save money?",
        "What do people usually save money for?",
        "Is it good and necessary to teach children to save money?",
        "Do you think it is important to save money?",
        "Should children learn how to use money at school or from their parents?",
        "Why is it hard for some people to save money?",
        "What is the best way to save money?",
        "Do people in your country like to save money?",
        "What can parents do to teach children save money?",
        "What are the consequences of not saving money?",
        "Do you agree with the idea that the more you save, the better life will be?"
      ]
    },
    {
      "title": "Skills",
      "questions": [
        "What skills should children learn before they go to school?",
        "Do you think it is easier for children to learn new skills than for adults?",
        "Can a child learn skills from another child?",
        "Is it important for everyone to have a specialized skill?",
        "What's the difference between children learning and adults learning what they have to learn?",
        "Is it better to study in a group or individually?"
      ]
    },
    {
      "title": "Crowded places",
      "questions": [
        "Is it a good trend to have more big cities?",
        "Which cities are overcrowded in your country?",
        "Why do people go to crowded places?",
        "Do you think there are some people who enjoy crowded places?",
        "Will people use bikes more or less in cities in the future?",
        "Do you agree that in the future cities will become so crowded that they will have no green spots?",
        "What places are often crowded in your country?",
        "Do people change their behaviour when they get to a crowded place?",
        "What are the negative aspects of crowded places?"
      ]
    },
    {
      "title": "Time management, daily routine",
      "questions": [
        "Will you continue doing something when you're aware it's a waste of time?",
        "Do you think nowadays people have a better work-life balance than in the past?",
        "How do people balance life and work?",
        "Do you agree that having a routine gives people more time to think?",
        "How important is it to have a daily routine?",
        "Why do some people refuse to abide by rules?",
        "Do you agree that social media increases pressures of modern life?",
        "What kinds of things make people feel pressured?",
        "Do you think a small amount of stress can be beneficial for a person?"
      ]
    },
    {
      "title": "Movies",
      "questions": [
        "Are movies more likely to help people become more creative than books?",
        "Can movies help people better understand the cultural background of a country?",
        "Should documentary films be completely truthful?",
        "What kinds of movies are popular in your country?",
        "What are the differences between watching movies at home and in a cinema?",
        "Why do people of different ages like different types of movies?"
      ]
    },
    {
      "title": "Old people",
      "questions": [
        "Why is there a generation gap between the young and the old?",
        "What do old people usually do in their daily life?",
        "What kinds of things do the elderly remember for a long time?",
        "What kinds of things can young people learn from old people?",
        "What practical skills can young people teach old people?",
        "Do you think old people enjoy their life more these days compared with the past?",
        "Do you think old people and young people can share interests?",
        "What kinds of activities do old people like to do these days?"
      ]
    },
    {
      "title": "AI, talents",
      "questions": [
        "Why do some children enjoy making things by hand?",
        "Do children these days still like doing arts and crafts?",
        "Does art, like music or theatre, have an impact on society?",
        "What impact can artistic buildings have on society?",
        "Is it good to have creative people in a team?",
        "Have you ever had any experience with things related to AI?",
        "Have you ever used AI-based technology?",
        "Are art classes important in schools?",
        "Should all children learn to draw?"
      ]
    },
    {
      "title": "Meals",
      "questions": [
        "How do people get along in a big family?",
        "What can we do to bring family members closer together?",
        "Do older people prefer spending time with family or friends?",
        "What leisure activities do old and young people prefer?",
        "How do people spend their leisure time in your country?",
        "What is the difference between staying with friends or family?",
        "Do young people prefer spending time with family or with friends?",
        "Do you think friendship is important?",
        "Why do people need friends?"
      ]
    },
    {
      "title": "Losing things",
      "questions": [
        "What will people do when losing things?",
        "Is it effective to offer rewards to find lost things?",
        "What things do people often lose?",
        "Is it easy to lose something?",
        "What kinds of people lose things easily?",
        "How can we avoid or reduce the possibility of losing things?",
        "How can parents teach children to be organized?"
      ]
    },
    {
      "title": "Time management",
      "questions": [
        "Is it necessary for children to learn time management?",
        "What can schools do to help students learn time management?",
        "Do you think parents should be responsible for teaching children to save time?",
        "Is it important to manage your time efficiently?",
        "How do people manage their time?",
        "What can people do to spend their time efficiently?",
        "What do people do to save time?",
        "How does technology help with time management?",
        "Do you agree that today success mainly depends on being able to manage time effectively?",
        "Are people born with time management skills or can they develop them?"
      ]
    },
    {
      "title": "Communication",
      "questions": [
        "Do most young people in your country like to talk with elderly people?",
        "What do you think about talking with people who have different opinions?",
        "How can a teacher tell if students are listening in class?",
        "What would happen if the listener didn't listen carefully?",
        "What topics do young people talk about?",
        "How do you know if others aren't interested in your conversation?"
      ]
    },
    {
      "title": "Helping others",
      "questions": [
        "Should people be very kind when they help others?",
        "What kind of advice should parents give to their children?",
        "Should parents help their kids with their homework?",
        "What can children help parents with?",
        "Should children help their parents with household chores?",
        "In your view, should children be taught to help others?",
        "Should parents reward their children when they help others?",
        "Who should teach children to help others, parents or teachers?",
        "Do you think parents should give advice to their children?"
      ]
    },
    {
      "title": "Being organised",
      "questions": [
        "Do you think it is important for managers to be well organized?",
        "Should parents teach children to be organized?",
        "What can people do to become more organized?",
        "Why is it important for people to be organized?",
        "Are organized people more likely to be successful at work or in their studies?",
        "How can parents help children to be organized?"
      ]
    },
    {
      "title": "Learning history",
      "questions": [
        "Do you think children should begin learning history from an early age?",
        "At what age do you think people should begin to learn history?",
        "How do children learn history before they attend school?",
        "Is it important to learn how people in the past lived their lives?",
        "Do you think people should learn ancient history before learning modern history?",
        "Besides big historical events, what else is important when learning history?",
        "Do you agree that learning history may help people understand the present?",
        "Is it true that modern society has much to learn from the past?",
        "What are the differences between learning history from books and from videos?",
        "How can people learn about history?",
        "How can technology make learning history more interesting?"
      ]
    },
    {
      "title": "Parties and celebrations",
      "questions": [
        "Do you think people nowadays prefer attending big parties or small gatherings with close friends?",
        "Are there any differences between how young people and older people celebrate events with parties?",
        "What special events are celebrated in your country?",
        "Do you think it’s a waste of money for governments to celebrate national events?",
        "What festivals are the most important for people in your country?",
        "What kind of parties have you had so far?",
        "Why do some people dislike parties?",
        "What do adults do at parties?",
        "How do people celebrate their personal events?",
        "What do children do at a birthday party?",
        "Why do people organise family parties in your country?",
        "Do people in your country like to hold parties?",
        "Do you think people can make more friends if they often attend parties?"
      ]
    },
    {
      "title": "Buildings",
      "questions": [
        "Why do people visit historic buildings?",
        "Should modern buildings replace traditional buildings?",
        "Is it hard to protect historical buildings?",
        "Should old buildings be preserved?",
        "Why do many people move to the countryside?",
        "What's the difference between living in an apartment and in a house?",
        "Who should pay for the preservation of historic buildings?",
        "Who should be responsible for preserving historic buildings?"
      ]
    },
    {
      "title": "Photos",
      "questions": [
        "Why are some people keen on taking photos?",
        "What kind of photos do people often take?",
        "Do you think it's ok to take photos everywhere?",
        "What are the downsides of constantly taking photos while traveling?",
        "Some people don't mind others walking into their shot when they're taking photos. What do you think?",
        "When do people like taking photos?",
        "Why do some people like to keep photos?",
        "Do people in your country like to take photos?",
        "Why do people like to record important things with photos?",
        "On what occasions do most people take photos?",
        "What are the advantages and disadvantages of travelling with a camera?",
        "Where do people like to take photos?",
        "Who would like to take photos more often, young people or older people?",
        "Do people take more pictures now compared to the past?",
        "Is taking photos the best way to remember something?",
        "Is it easier to take pictures now than in the past?"
      ]
    },
    {
      "title": "Natural places",
      "questions": [
        "Do you think there should be many natural places in cities?",
        "Do you think staying in a natural place would help change people's mood?",
        "Which is more important, protecting the environment or developing the economy?",
        "Do you think people should spend more time in nature?",
        "What can governments do to encourage people to spend more time in nature?",
        "What kind of people like to visit natural places?",
        "What can people gain from going to natural places?",
        "Should all scenic spots charge an entry fee?",
        "Is visiting scenic spots the best choice for us while travelling?",
        "Do people relax when they see nature?",
        "What are the differences between a natural place and a city?",
        "Do you think that going to the park is the only way to get closer to nature?"
      ]
    }
  ]
];
