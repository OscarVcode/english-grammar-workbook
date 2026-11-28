import type { WorkbookUnit } from '../../types/workbook';

export const B1_PART1_UNITS: WorkbookUnit[] = [
  {
    id: 'b1-01',
    unitNumber: 1,
    level: 'B1',
    category: 'Present & Past Time',
    title: 'Present Simple vs Present Continuous',
    subtitle: 'Routines, permanent facts, actions in progress, and core state verbs',
    estimatedMinutes: 10,
    studySections: [
      {
        id: 'A',
        title: 'Routines & Facts vs Actions in Progress',
        explanation: [
          'Use the Present Simple for regular habits, daily routines, permanent situations, and general facts. Common time markers include always, usually, often, sometimes, never, and every day.',
          'Use the Present Continuous (am / is / are + -ing) for actions happening right now at the moment of speaking, or for temporary situations around the present time (e.g., today, this week, at the moment).',
        ],
        examples: [
          {
            english: 'My train usually leaves at 7:45, but today I am taking the bus.',
            note: 'Regular routine ("usually leaves") vs temporary change today ("am taking").',
            wrong: 'My train is usually leaving at 7:45, but today I take the bus.',
          },
          {
            english: 'Please speak quietly—Daniel is talking to a client on the phone.',
            note: 'Action in progress right now → Present Continuous.',
            wrong: 'Please speak quietly—Daniel talks to a client on the phone.',
          },
          {
            english: 'Water freezes at zero degrees Celsius.',
            note: 'Permanent scientific fact → Present Simple.',
          },
        ],
        comparisonTable: {
          headers: ['Present Simple', 'Present Continuous'],
          rows: [
            ['Habits, routines, and repeated actions', 'Actions happening right now'],
            ['Permanent facts and general truths', 'Temporary situations around now'],
            ['Time markers: usually, often, every week', 'Time markers: now, right now, this month'],
            ['Question / negative with do / does', 'Question / negative with am / is / are'],
          ],
        },
        pitfallNote:
          'Remember to include the auxiliary am, is, or are in Present Continuous sentences, and do not forget the third-person -s ending in Present Simple statements (he works, she goes).',
      },
      {
        id: 'B',
        title: 'Core State Verbs',
        explanation: [
          'Some verbs describe states, thoughts, feelings, or possession rather than physical actions. Core B1 state verbs include know, like, love, hate, want, need, prefer, believe, understand, remember, belong, and own.',
          'State verbs normally take the Present Simple, even when they describe something true right now at the moment of speaking.',
        ],
        examples: [
          {
            english: 'I know the answer to this question now.',
            note: '"Know" describes a mental state, so use the Present Simple even with "now".',
            wrong: 'I am knowing the answer to this question now.',
          },
          {
            english: 'This blue umbrella belongs to my neighbour.',
            note: 'Possession ("belong") takes the Present Simple.',
            wrong: 'This blue umbrella is belonging to my neighbour.',
          },
          {
            english: 'Do you believe what the weather forecast says for tomorrow?',
            note: 'Opinions and beliefs ("believe") use the Present Simple.',
          },
        ],
        pitfallNote:
          'A few verbs change meaning when used continuously: "I think she is right" (opinion = Simple) vs "I am thinking about moving house" (mental process = Continuous). At B1, keep know, like, belong, and believe in the Simple form.',
      },
    ],
    exerciseGroups: [
      {
        id: '1.1',
        type: 'gap_fill',
        title: 'Complete the sentences with the correct present form',
        instructions:
          'Complete each sentence using the Present Simple or Present Continuous of the verb in brackets.',
        items: [
          {
            id: 'b1-01-1',
            prompt: 'Quiet, please! The baby {{blank}} upstairs right now.',
            hintWord: '(sleep)',
            acceptedAnswers: ['is sleeping', "'s sleeping"],
            explanation:
              '"Right now" indicates an action in progress at the moment of speaking, so use the Present Continuous.',
            studySectionRef: 'A',
          },
          {
            id: 'b1-01-2',
            prompt: 'My brother usually {{blank}} to work by bike, unless it rains heavily.',
            hintWord: '(go)',
            acceptedAnswers: ['goes'],
            explanation:
              '"Usually" describes a regular routine, so use the Present Simple third-person singular ("goes").',
            studySectionRef: 'A',
          },
          {
            id: 'b1-01-3',
            prompt: "I {{blank}} what you mean now, so you don't need to explain it again.",
            hintWord: '(understand)',
            acceptedAnswers: ['understand'],
            explanation:
              '"Understand" is a state verb and takes the Present Simple even with "now".',
            studySectionRef: 'B',
          },
          {
            id: 'b1-01-4',
            prompt:
              "Our office printer isn't working this week, so we {{blank}} the one on the second floor.",
            hintWord: '(use)',
            acceptedAnswers: ['are using', "'re using"],
            explanation:
              '"This week" describes a temporary situation, which requires the Present Continuous.',
            studySectionRef: 'A',
          },
        ],
      },
      {
        id: '1.2',
        type: 'multiple_choice',
        title: 'Choose the accurate present tense',
        instructions: 'Select the option that best completes each sentence.',
        items: [
          {
            id: 'b1-01-5',
            prompt: 'Look out of the window—it {{blank}} heavily, so take an umbrella.',
            options: ['is snowing', 'snows', 'snow', 'is snow'],
            acceptedAnswers: ['is snowing'],
            explanation:
              '"Look out of the window" points to an action happening right now → Present Continuous ("is snowing").',
            studySectionRef: 'A',
          },
          {
            id: 'b1-01-6',
            prompt: 'This leather backpack {{blank}} to Daniel; he left it under his chair.',
            options: ['belongs', 'is belonging', 'belong', 'are belonging'],
            acceptedAnswers: ['belongs'],
            explanation:
              '"Belong" is a state verb describing possession and is not used in continuous tenses.',
            studySectionRef: 'B',
          },
          {
            id: 'b1-01-7',
            prompt: 'How often {{blank}} your grandparents during the school year?',
            options: ['do you visit', 'are you visiting', 'you visit', 'visiting you'],
            acceptedAnswers: ['do you visit'],
            explanation:
              '"How often...?" asks about a repeated habit, so use a Present Simple question with "do".',
            studySectionRef: 'A',
          },
          {
            id: 'b1-01-8',
            prompt: 'Excuse me, I {{blank}} for the central post office. Is it near here?',
            options: ["'m looking", 'look', 'looks', "'m look"],
            acceptedAnswers: ["'m looking"],
            explanation:
              'Looking for a place right now is an action in progress → Present Continuous ("\'m looking").',
            studySectionRef: 'A',
          },
        ],
      },
      {
        id: '1.3',
        type: 'error_correction',
        title: 'Spot and correct the present-tense error',
        instructions:
          'Write OK if the sentence is grammatically correct. Otherwise, type the corrected phrase or the full corrected sentence.',
        items: [
          {
            id: 'b1-01-9',
            prompt: 'Water boils at 100 degrees Celsius at sea level.',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation:
              'This sentence is correct: general scientific facts always use the Present Simple.',
            studySectionRef: 'A',
          },
          {
            id: 'b1-01-10',
            prompt: 'I am believing that learning a second language takes daily practice.',
            acceptedAnswers: [
              'believe',
              'I believe that learning a second language takes daily practice.',
            ],
            explanation:
              '"Believe" is a state verb and cannot be used in the continuous form here; use "believe".',
            studySectionRef: 'B',
          },
          {
            id: 'b1-01-11',
            prompt: "Please don't turn off the radio; I listen to the news.",
            acceptedAnswers: [
              "am listening / 'm listening",
              "Please don't turn off the radio; I {am|'m} listening to the news.",
            ],
            explanation:
              'Listening to the radio right now is an action in progress, so use "am listening" (or "\'m listening").',
            studySectionRef: 'A',
          },
          {
            id: 'b1-01-12',
            prompt: 'Does your sister staying with you in Madrid this month?',
            acceptedAnswers: [
              'Is your sister staying',
              'Is your sister staying with you in Madrid this month?',
            ],
            explanation:
              'A Present Continuous question uses the auxiliary "Is" (not "Does") before the subject and "-ing" verb.',
            studySectionRef: 'A',
          },
        ],
      },
    ],
  },
  {
    id: 'b1-02',
    unitNumber: 2,
    level: 'B1',
    category: 'Present & Past Time',
    title: 'Past Simple: Completed Actions & Finished Time',
    subtitle: 'Regular and irregular verbs, questions, negatives, and finished past time markers',
    estimatedMinutes: 10,
    studySections: [
      {
        id: 'A',
        title: 'Affirmative Forms & Finished Time Expressions',
        explanation: [
          'Use the Past Simple for actions and events that started and finished at a specific time in the past. Common finished time expressions include yesterday, last night, two days ago, and in 2021.',
          'Regular verbs add -ed (worked, stopped, studied). Many common verbs have irregular past forms that must be memorised (e.g., buy → bought, catch → caught, find → found, leave → left, teach → taught).',
        ],
        examples: [
          {
            english: 'We moved into this apartment in 2021.',
            note: 'Finished year ("in 2021") → Past Simple regular form.',
            wrong: 'We move into this apartment in 2021.',
          },
          {
            english: 'Elena bought a second-hand bicycle two weeks ago.',
            note: 'Irregular past of "buy" is "bought"; "ago" always goes after the time period.',
            wrong: 'Elena buyed a second-hand bicycle two weeks ago.',
          },
          {
            english: 'I missed the 8:10 train yesterday morning.',
            note: 'Specific finished time ("yesterday morning") → Past Simple.',
          },
        ],
        pitfallNote:
          'Never add -ed to irregular verbs (say "taught", not "teached"; "bought", not "buyed"). Also remember that "ago" comes after the length of time ("three years ago", not "ago three years").',
      },
      {
        id: 'B',
        title: 'Negatives, Questions & the Verb "be"',
        explanation: [
          'For all verbs except "be", form Past Simple negatives with didn\'t + base verb and questions with Did + subject + base verb. The main verb stays in the infinitive form without -ed or irregular past changes.',
          'The verb "be" has two past forms—was (I, he, she, it) and were (you, we, they)—and never uses did or didn\'t.',
        ],
        examples: [
          {
            english: 'Did you see the documentary about Antarctica last night?',
            note: 'Question uses "Did + subject + base verb (see)".',
            wrong: 'Did you saw the documentary about Antarctica last night?',
          },
          {
            english: "Mark didn't bring his umbrella, so he got soaked.",
            note: 'Negative uses "didn\'t + base verb (bring)".',
            wrong: "Mark didn't brought his umbrella, so he got soaked.",
          },
          {
            english: "Why weren't you at football practice on Tuesday?",
            note: 'Past of "be" forms negatives and questions directly with was / were.',
            wrong: "Why didn't you be at football practice on Tuesday?",
          },
        ],
        comparisonTable: {
          headers: ['Standard Verbs (work, go, see)', 'Verb "be" (was / were)'],
          rows: [
            ['Affirmative: I worked / she went', 'Affirmative: I was / they were'],
            ["Negative: didn't work / didn't go", "Negative: wasn't / weren't"],
            ['Question: Did you work / go?', 'Question: Was he / Were you?'],
          ],
        },
        pitfallNote:
          'In questions and negatives with did / didn\'t, always return the main verb to its base form: "Did she go?", "We didn\'t enjoy it."',
      },
    ],
    exerciseGroups: [
      {
        id: '2.1',
        type: 'gap_fill',
        title: 'Complete the past-tense sentences',
        instructions:
          'Complete each sentence using the Past Simple form of the verb in brackets.',
        items: [
          {
            id: 'b1-02-1',
            prompt: 'We {{blank}} a wonderful little café near the harbour last Friday.',
            hintWord: '(find)',
            acceptedAnswers: ['found'],
            explanation:
              'The irregular Past Simple form of "find" is "found".',
            studySectionRef: 'A',
          },
          {
            id: 'b1-02-2',
            prompt: "I {{blank}} the early train yesterday because my alarm didn't ring.",
            hintWord: '(not / catch)',
            acceptedAnswers: ["didn't catch", 'did not catch'],
            explanation:
              'Use "didn\'t + base verb (catch)" for a Past Simple negative.',
            studySectionRef: 'B',
          },
          {
            id: 'b1-02-3',
            prompt: 'Where {{blank}} your first car in 2021?',
            hintWord: '(you / buy)',
            acceptedAnswers: ['did you buy'],
            explanation:
              'Use "did + subject + base verb (buy)" for a Past Simple question about a finished year.',
            studySectionRef: 'B',
          },
          {
            id: 'b1-02-4',
            prompt: 'The roads {{blank}} very icy after the storm two nights ago.',
            hintWord: '(be)',
            acceptedAnswers: ['were'],
            explanation:
              'With the plural subject "the roads", the Past Simple of "be" is "were".',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '2.2',
        type: 'multiple_choice',
        title: 'Choose the correct Past Simple option',
        instructions: 'Select the option that best completes each sentence.',
        items: [
          {
            id: 'b1-02-5',
            prompt:
              'Mrs Alvarez {{blank}} biology at our high school for twelve years before she retired.',
            options: ['taught', 'teached', 'was teach', 'did teach'],
            acceptedAnswers: ['taught'],
            explanation:
              '"Teach" is irregular; its Past Simple form is "taught" (never "teached").',
            studySectionRef: 'A',
          },
          {
            id: 'b1-02-6',
            prompt: 'Why {{blank}} at the team meeting on Tuesday morning?',
            options: ["weren't you", "didn't you be", "wasn't you", "you weren't"],
            acceptedAnswers: ["weren't you"],
            explanation:
              'Questions with "be" invert "were / weren\'t" before "you" without using "did".',
            studySectionRef: 'B',
          },
          {
            id: 'b1-02-7',
            prompt: 'Sam moved to Valencia three years {{blank}} to study architecture.',
            options: ['ago', 'before', 'since', 'last'],
            acceptedAnswers: ['ago'],
            explanation:
              'Use "ago" after a length of time ("three years ago") to refer to a finished point in the past.',
            studySectionRef: 'A',
          },
          {
            id: 'b1-02-8',
            prompt: 'Did you {{blank}} to lock the back door before you left the house?',
            options: ['remember', 'remembered', 'remembering', 'to remember'],
            acceptedAnswers: ['remember'],
            explanation:
              'After "Did + subject", use the base form of the verb ("remember"), not the "-ed" form.',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '2.3',
        type: 'error_correction',
        title: 'Spot and fix the Past Simple error',
        instructions:
          'Write OK if the sentence is grammatically correct. Otherwise, type the corrected phrase or the full corrected sentence.',
        items: [
          {
            id: 'b1-02-9',
            prompt: 'My grandparents travelled across northern Spain by train in 2019.',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation:
              'This sentence is correct: "travelled" is the Past Simple form matching the finished time "in 2019".',
            studySectionRef: 'A',
          },
          {
            id: 'b1-02-10',
            prompt: 'Did Sofia went to the dentist after lunch yesterday?',
            acceptedAnswers: ['go', 'Did Sofia go to the dentist after lunch yesterday?'],
            explanation:
              'In a question with "Did", the main verb must stay in the base form ("go", not "went").',
            studySectionRef: 'B',
          },
          {
            id: 'b1-02-11',
            prompt: "We didn't enjoyed the film because the ending was too predictable.",
            acceptedAnswers: [
              'enjoy',
              "We didn't enjoy the film because the ending was too predictable.",
            ],
            explanation:
              'After "didn\'t", use the base form of the verb ("enjoy") without "-ed".',
            studySectionRef: 'B',
          },
          {
            id: 'b1-02-12',
            prompt: 'I buyed these hiking boots at a sports shop in town last weekend.',
            acceptedAnswers: [
              'bought',
              'I bought these hiking boots at a sports shop in town last weekend.',
            ],
            explanation:
              '"Buy" is an irregular verb; its Past Simple form is "bought" (not "buyed").',
            studySectionRef: 'A',
          },
        ],
      },
    ],
  },
  {
    id: 'b1-03',
    unitNumber: 3,
    level: 'B1',
    category: 'Present & Past Time',
    title: 'Past Continuous vs Past Simple',
    subtitle: 'Background actions in progress and interrupting past events with when and while',
    estimatedMinutes: 11,
    studySections: [
      {
        id: 'A',
        title: 'Background Actions vs Interrupting Events',
        explanation: [
          'Use the Past Continuous (was / were + -ing) to describe an action that was in progress at a particular moment in the past or to set the background scene of a story.',
          'Use the Past Simple for a shorter, completed action that happened during that background activity and often interrupted it.',
        ],
        examples: [
          {
            english: 'I was cycling home when my chain suddenly broke.',
            note: 'Longer background action ("was cycling") interrupted by a single event ("broke").',
            wrong: 'I cycled home when my chain was suddenly breaking.',
          },
          {
            english: 'At nine o’clock last night, Sara was preparing her presentation.',
            note: 'Action in progress at a specific past time → Past Continuous.',
          },
          {
            english: 'When the fire alarm rang, everyone left the building calmly.',
            note: 'One action followed another in sequence → both in Past Simple.',
          },
        ],
        comparisonTable: {
          headers: ['Past Continuous (was / were + -ing)', 'Past Simple (-ed / irregular)'],
          rows: [
            ['Longer action already in progress', 'Shorter event that interrupts or finishes'],
            ['Sets the background in a story', 'Moves the main events forward in order'],
            ['Describes what was happening at a specific time', 'States what happened from start to finish'],
          ],
        },
        pitfallNote:
          'Do not use the Past Continuous for state verbs such as know, believe, own, or want. Say "I knew the answer when he asked", not "I was knowing".',
      },
      {
        id: 'B',
        title: 'Using "when" and "while"',
        explanation: [
          'Use while before the longer background action in the Past Continuous (e.g., While I was cooking, the phone rang). You can also use while for two actions happening at the same time in the past.',
          'Use when before the shorter interrupting action in the Past Simple (e.g., I was cooking when the phone rang). Remember to use a comma when the when / while clause comes at the start of the sentence.',
        ],
        examples: [
          {
            english: 'While we were waiting for the bus, it started to snow.',
            note: '"While" introduces the ongoing Past Continuous action.',
            wrong: 'While we waited for the bus, it was starting to snow.',
          },
          {
            english: 'Were you sleeping when the storm hit the coast?',
            note: '"When" introduces the shorter Past Simple event.',
          },
          {
            english: 'While Nadia was chopping onions, Leo was laying the table.',
            note: 'Two simultaneous ongoing actions → both in Past Continuous.',
          },
        ],
        pitfallNote:
          'Avoid using "during" before a subject + verb clause: "during" is followed by a noun ("during the flight"), whereas "while" is followed by a clause ("while we were flying").',
      },
    ],
    exerciseGroups: [
      {
        id: '3.1',
        type: 'multiple_choice',
        title: 'Choose the right past form or connector',
        instructions: 'Select the option that best completes each sentence.',
        items: [
          {
            id: 'b1-03-1',
            prompt: 'I {{blank}} across the park when it suddenly started to pour with rain.',
            options: ['was walking', 'walked', 'am walking', 'were walking'],
            acceptedAnswers: ['was walking'],
            explanation:
              'Walking across the park was the longer background action in progress when the rain started.',
            studySectionRef: 'A',
          },
          {
            id: 'b1-03-2',
            prompt: 'While Nadia was chopping the onions, she accidentally {{blank}} her finger.',
            options: ['cut', 'was cutting', 'cuts', 'were cutting'],
            acceptedAnswers: ['cut'],
            explanation:
              'Cutting her finger was a sudden, single interrupting event, so use the Past Simple ("cut").',
            studySectionRef: 'A',
          },
          {
            id: 'b1-03-3',
            prompt: "At eight o'clock last night, we {{blank}} dinner and watching the news.",
            options: ['were having', 'had', 'are having', 'was having'],
            acceptedAnswers: ['were having'],
            explanation:
              'Here "have dinner" is an action in progress at a specific past time ("at eight o\'clock") → Past Continuous ("were having").',
            studySectionRef: 'A',
          },
          {
            id: 'b1-03-4',
            prompt: 'The lights went out {{blank}} I was saving my essay on the laptop.',
            options: ['while', 'during', 'until', 'since'],
            acceptedAnswers: ['while'],
            explanation:
              'Use "while" (not "during") before a clause with a subject and verb ("I was saving").',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '3.2',
        type: 'gap_fill',
        title: 'Complete the story in the past',
        instructions:
          'Complete each sentence with the Past Simple or Past Continuous form of the verb in brackets.',
        items: [
          {
            id: 'b1-03-5',
            prompt: "When the doorbell rang, Pablo {{blank}} a shower so he didn't hear it.",
            hintWord: '(take)',
            acceptedAnswers: ['was taking'],
            explanation:
              'Taking a shower was already in progress when the doorbell rang → Past Continuous.',
            studySectionRef: 'A',
          },
          {
            id: 'b1-03-6',
            prompt: 'As soon as we saw the smoke, we {{blank}} the fire brigade immediately.',
            hintWord: '(call)',
            acceptedAnswers: ['called'],
            explanation:
              'This is a quick sequence of completed actions ("saw ... called"), so both verbs take the Past Simple.',
            studySectionRef: 'A',
          },
          {
            id: 'b1-03-7',
            prompt:
              'What {{blank}} at seven o’clock yesterday evening when I phoned you?',
            hintWord: '(you / do)',
            acceptedAnswers: ['were you doing'],
            explanation:
              'Asking about an activity in progress at a specific past moment ("at seven o\'clock") requires the Past Continuous.',
            studySectionRef: 'B',
          },
          {
            id: 'b1-03-8',
            prompt:
              "Elena wasn't looking at the steps, so she {{blank}} and dropped her shopping bag.",
            hintWord: '(trip)',
            acceptedAnswers: ['tripped'],
            explanation:
              'Tripping is a short, completed event interrupting the background ("wasn\'t looking") → Past Simple ("tripped").',
            studySectionRef: 'A',
          },
        ],
      },
      {
        id: '3.3',
        type: 'error_correction',
        title: 'Spot and fix the past-tense error',
        instructions:
          'Write OK if the sentence is grammatically correct. Otherwise, type the corrected phrase or the full corrected sentence.',
        items: [
          {
            id: 'b1-03-9',
            prompt: 'While we were waiting for the ferry, a dolphin swam past the pier.',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation:
              'This sentence is correct: "while + Past Continuous" sets the background, and "swam" gives the shorter event.',
            studySectionRef: 'B',
          },
          {
            id: 'b1-03-10',
            prompt: 'I was knowing the answer immediately when the teacher asked the question.',
            acceptedAnswers: [
              'knew',
              'I knew the answer immediately when the teacher asked the question.',
            ],
            explanation:
              '"Know" is a state verb and does not take the continuous form; use the Past Simple ("knew").',
            studySectionRef: 'A',
          },
          {
            id: 'b1-03-11',
            prompt: 'What were you doing when the power cut was happening last night?',
            acceptedAnswers: [
              'happened',
              'What were you doing when the power cut happened last night?',
            ],
            explanation:
              'The power cut is a sudden interrupting event introduced by "when", so use the Past Simple ("happened").',
            studySectionRef: 'B',
          },
          {
            id: 'b1-03-12',
            prompt: 'While they drove along the coast road, a deer ran in front of the car.',
            acceptedAnswers: [
              'were driving',
              'While they were driving along the coast road, a deer ran in front of the car.',
            ],
            explanation:
              'After "while", use the Past Continuous ("were driving") to show the ongoing background action.',
            studySectionRef: 'B',
          },
        ],
      },
    ],
  },
  {
    id: 'b1-04',
    unitNumber: 4,
    level: 'B1',
    category: 'Present & Past Time',
    title: 'Past Habits & States with used to',
    subtitle: 'Talking about past habits and situations that are no longer true vs present habits with usually',
    estimatedMinutes: 10,
    studySections: [
      {
        id: 'A',
        title: 'Forms of "used to" (Affirmative, Negative & Questions)',
        explanation: [
          'Use used to + base verb to talk about repeated habits or states in the past that are no longer true in the present. It is the same for all subjects (I, you, he, we, they).',
          'In negatives and questions, use did / didn\'t + use to + base verb. Notice that the final -d disappears because did already shows the past tense.',
        ],
        examples: [
          {
            english: 'My sister used to play the violin, but she gave it up two years ago.',
            note: 'Past habit that has stopped → used to + base verb.',
          },
          {
            english: "I didn't use to drink coffee when I was at school.",
            note: 'Negative drops the -d: "didn\'t use to".',
            wrong: "I didn't used to drink coffee when I was at school.",
          },
          {
            english: 'Did your family use to spend August by the sea?',
            note: 'Question drops the -d: "Did ... use to".',
            wrong: 'Did your family used to spend August by the sea?',
          },
        ],
        pitfallNote:
          'Never write "didn\'t used to" or "Did you used to?". After did or didn\'t, always spell it "use to" without the -d.',
      },
      {
        id: 'B',
        title: 'Past Habits ("used to") vs Present Habits ("usually")',
        explanation: [
          'Used to only refers to the past. There is no present form "I use to" in English.',
          'To describe a habit or routine that is true now in the present, use usually (or normally) with the Present Simple.',
        ],
        examples: [
          {
            english: 'There used to be an old cinema on this street.',
            note: 'Past state that no longer exists → used to.',
          },
          {
            english: 'On Sundays, I usually go for a long walk in the hills.',
            note: 'Current present habit → usually + Present Simple.',
            wrong: 'On Sundays, I use to go for a long walk in the hills.',
          },
        ],
        comparisonTable: {
          headers: ['Past Habit or State (used to)', 'Present Habit (usually + Present Simple)'],
          rows: [
            ['I used to live in a small town.', 'I usually live near my office. / I live in the city now.'],
            ["She didn't use to wear glasses.", "She doesn't usually wear contact lenses."],
            ['Did you use to cycle to school?', 'Do you usually cycle to work?'],
            ['No longer true today', 'True and regular in the present'],
          ],
        },
        pitfallNote:
          'Avoid translating present routines with "I use to...". Use "I usually + Present Simple" for habits you still have today, and save "used to" strictly for the past.',
      },
    ],
    exerciseGroups: [
      {
        id: '4.1',
        type: 'gap_fill',
        title: 'Complete with used to or usually',
        instructions:
          'Complete each sentence using the correct form of used to or usually with the verb in brackets.',
        items: [
          {
            id: 'b1-04-1',
            prompt: 'There {{blank}} a small bookshop on this corner, but it closed down last year.',
            hintWord: '(used to / be)',
            acceptedAnswers: ['used to be'],
            explanation:
              'Use "used to be" for a past situation or state that no longer exists.',
            studySectionRef: 'B',
          },
          {
            id: 'b1-04-2',
            prompt: 'We {{blank}} much free time when we were preparing for our final exams.',
            hintWord: '(not / use to / have)',
            acceptedAnswers: ["didn't use to have", 'did not use to have'],
            explanation:
              'Past negative form: "didn\'t use to + base verb (have)" without -d on "use".',
            studySectionRef: 'A',
          },
          {
            id: 'b1-04-3',
            prompt: 'Where {{blank}} on summer holidays when you were a child?',
            hintWord: '(you / use to / go)',
            acceptedAnswers: ['did you use to go'],
            explanation:
              'Past question form: "did + subject + use to + base verb (go)".',
            studySectionRef: 'A',
          },
          {
            id: 'b1-04-4',
            prompt: 'Nowadays, Marta {{blank}} herbal tea after dinner instead of coffee.',
            hintWord: '(usually / drink)',
            acceptedAnswers: ['usually drinks'],
            explanation:
              '"Nowadays" signals a present habit, so use "usually" with the Present Simple ("usually drinks").',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '4.2',
        type: 'error_correction',
        title: 'Spot and fix the habit-expression error',
        instructions:
          'Write OK if the sentence is grammatically correct. Otherwise, type the corrected phrase or the full corrected sentence.',
        items: [
          {
            id: 'b1-04-5',
            prompt: 'My grandfather used to walk five kilometres to school every morning.',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation:
              'This sentence is correct: "used to walk" accurately describes a past repeated habit.',
            studySectionRef: 'A',
          },
          {
            id: 'b1-04-6',
            prompt: "I didn't used to like spicy food, but now I cook curry every week.",
            acceptedAnswers: [
              "didn't use to / use to",
              "I {didn't|did not} use to like spicy food, but now I cook curry every week.",
            ],
            explanation:
              'After "didn\'t", drop the -d and write "use to" ("I didn\'t use to like").',
            studySectionRef: 'A',
          },
          {
            id: 'b1-04-7',
            prompt: 'Did your parents used to live in a village before moving to Bilbao?',
            acceptedAnswers: [
              'use to',
              'Did your parents use to live in a village before moving to Bilbao?',
            ],
            explanation:
              'In a question with "Did", drop the -d and write "use to" ("Did your parents use to live").',
            studySectionRef: 'A',
          },
          {
            id: 'b1-04-8',
            prompt: 'At weekends, I use to go cycling with my neighbours along the river.',
            acceptedAnswers: [
              'usually go',
              'At weekends, I usually go cycling with my neighbours along the river.',
            ],
            explanation:
              'For a present habit, use "usually + Present Simple" ("usually go") rather than "use to".',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '4.3',
        type: 'key_word_transformation',
        title: 'Key Word Transformation',
        instructions:
          'Complete the second sentence so that it has a similar meaning to the first sentence, using between 2 and 5 words including the word given. Do not change the word given.',
        items: [
          {
            id: 'b1-04-9',
            prompt:
              "As a teenager, Carlos played basketball every Saturday, but he doesn't now.",
            contextLeadIn: 'Carlos ',
            contextEnding: ' basketball every Saturday when he was a teenager.',
            keyWord: 'USED',
            minWords: 3,
            maxWords: 4,
            acceptedAnswers: ['used to play'],
            partialMatchClauses: [['used to'], ['to play']],
            explanation:
              'Use "used to play" for a repeated past activity that has stopped.',
            studySectionRef: 'A',
          },
          {
            id: 'b1-04-10',
            prompt: 'In the past, this quiet street had no traffic lights.',
            contextLeadIn: 'There ',
            contextEnding: ' any traffic lights on this quiet street.',
            keyWord: 'USE',
            minWords: 4,
            maxWords: 5,
            acceptedAnswers: ["{didn't|did not} use to be"],
            partialMatchClauses: [["didn't use to", 'did not use to'], ['use to be']],
            explanation:
              'Express a past negative state with "There didn\'t use to be" (5 words in standard contraction counting).',
            studySectionRef: 'A',
          },
          {
            id: 'b1-04-11',
            prompt: 'Did you have a pet dog when you lived in the countryside?',
            contextLeadIn: '',
            contextEnding: ' a pet dog when you lived in the countryside?',
            keyWord: 'USE',
            minWords: 4,
            maxWords: 5,
            acceptedAnswers: ['Did you use to have'],
            partialMatchClauses: [['did you use'], ['use to have']],
            explanation:
              'Form the past-habit question with "Did you use to have" (without -d on "use").',
            studySectionRef: 'A',
          },
          {
            id: 'b1-04-12',
            prompt: 'Olivia worked in a bakery before she became a nurse.',
            contextLeadIn: 'Olivia ',
            contextEnding: ' in a bakery before she became a nurse.',
            keyWord: 'USED',
            minWords: 2,
            maxWords: 4,
            acceptedAnswers: ['used to work'],
            partialMatchClauses: [['used to'], ['to work']],
            explanation:
              'Use "used to work" for a past job or situation that is no longer true.',
            studySectionRef: 'B',
          },
        ],
      },
    ],
  },
  {
    id: 'b1-05',
    unitNumber: 5,
    level: 'B1',
    category: 'Present & Past Time',
    title: 'Present Perfect Simple (1): Experiences & Recent News',
    subtitle: 'Using ever, never, just, already, yet, and distinguishing been to from gone to',
    estimatedMinutes: 11,
    studySections: [
      {
        id: 'A',
        title: 'Life Experiences with "ever" and "never"',
        explanation: [
          'Use the Present Perfect Simple (have / has + past participle) to talk about life experiences up to now without saying exactly when they happened.',
          'Use ever in questions ("at any time in your life") and never with a positive verb ("have never / has never") to say something has not happened in your life.',
        ],
        examples: [
          {
            english: 'Have you ever visited the Alhambra in Granada?',
            note: 'Question about life experience → ever before the past participle.',
          },
          {
            english: 'I have never eaten oysters in my life.',
            note: 'Negative experience uses "have + never" (not "haven\'t never").',
            wrong: "I haven't never eaten oysters in my life.",
          },
        ],
        pitfallNote:
          'Never combine two negatives: say "She has never travelled abroad", NOT "She hasn\'t never travelled abroad".',
      },
      {
        id: 'B',
        title: 'Recent News with "just", "already", and "yet"',
        explanation: [
          'Use just (a very short time ago) and already (sooner than expected) between have / has and the past participle in affirmative statements.',
          'Use yet (until now) at the end of negative sentences and questions.',
        ],
        examples: [
          {
            english: 'Good news—our train has just arrived at platform four!',
            note: '"Just" shows something happened moments ago.',
          },
          {
            english: "I've already paid the electricity bill, so you don't need to worry.",
            note: '"Already" goes before the past participle in affirmative sentences.',
            wrong: "I've paid the electricity bill yet.",
          },
          {
            english: "Have you checked your inbox yet? I haven't replied to the message yet.",
            note: '"Yet" goes at the end of questions and negatives.',
          },
        ],
        comparisonTable: {
          headers: ['Adverb', 'Meaning & Sentence Position'],
          rows: [
            ['ever', 'At any time (questions): Have you ever tried skiing?'],
            ['never', 'At no time (positive verb): He has never broken a bone.'],
            ['just', 'A moment ago (before past participle): She has just left.'],
            ['already', 'Earlier than expected (before past participle): We have already eaten.'],
            ['yet', 'Until now (end of negatives & questions): Has it arrived yet?'],
          ],
        },
        pitfallNote:
          'Use the Present Perfect—not the Past Simple—with yet and already in standard British/EOI English ("I haven\'t finished yet", not "I didn\'t finish yet").',
      },
      {
        id: 'C',
        title: '"been to" vs "gone to"',
        explanation: [
          'Use have / has been to when someone went to a place and has already come back, or when talking about places you have visited in your life.',
          'Use have / has gone to when someone left for a place and is still there or on the way there now.',
        ],
        examples: [
          {
            english: 'Mark has been to Lisbon three times and knows the city well.',
            note: 'Visited and returned → has been to.',
          },
          {
            english: "Anna isn't at her desk—she's gone to the chemist's.",
            note: 'She has not returned yet → has gone to.',
            wrong: "Anna isn't at her desk—she's been to the chemist's.",
          },
        ],
        pitfallNote:
          'Remember the quick test: if the person is here now (or you are talking about past trips), use "been to"; if the person is still away, use "gone to".',
      },
    ],
    exerciseGroups: [
      {
        id: '5.1',
        type: 'multiple_choice',
        title: 'Choose the right adverb or participle',
        instructions: 'Select the option that best completes each sentence.',
        items: [
          {
            id: 'b1-05-1',
            prompt: 'Have you {{blank}} flown in a hot-air balloon?',
            options: ['ever', 'never', 'already', 'yet'],
            acceptedAnswers: ['ever'],
            explanation:
              'Use "ever" in Present Perfect questions to ask about life experience at any time.',
            studySectionRef: 'A',
          },
          {
            id: 'b1-05-2',
            prompt:
              "We don't need to buy milk—Daniel has {{blank}} picked up two bottles from the shop.",
            options: ['already', 'yet', 'ever', 'never'],
            acceptedAnswers: ['already'],
            explanation:
              'Use "already" in affirmative sentences before the past participle to show an action is done sooner than expected.',
            studySectionRef: 'B',
          },
          {
            id: 'b1-05-3',
            prompt:
              "Rosa isn't at home right now; she's {{blank}} to the dentist and will be back at four.",
            options: ['gone', 'been', 'went', 'going'],
            acceptedAnswers: ['gone'],
            explanation:
              'Rosa has left and has not returned yet, so use "has gone to" ("\'s gone").',
            studySectionRef: 'C',
          },
          {
            id: 'b1-05-4',
            prompt:
              'The train has {{blank}} pulled into the platform—look, the doors are opening now!',
            options: ['just', 'yet', 'ever', 'still'],
            acceptedAnswers: ['just'],
            explanation:
              'Use "just" for an event that happened a very short time ago.',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '5.2',
        type: 'gap_fill',
        title: 'Complete with the Present Perfect Simple',
        instructions:
          'Complete each sentence using the Present Perfect Simple and any adverb in brackets.',
        items: [
          {
            id: 'b1-05-5',
            prompt:
              "I'm sorry, I {{blank}} the book you lent me yet, but I'll finish it tonight.",
            hintWord: '(not / read)',
            acceptedAnswers: ["haven't read", 'have not read', "'ve not read"],
            explanation:
              'With "yet" at the end of a negative sentence, use "haven\'t read" (or "have not read").',
            studySectionRef: 'B',
          },
          {
            id: 'b1-05-6',
            prompt: 'My cousin {{blank}} to Japan twice and speaks quite a lot of Japanese.',
            hintWord: '(be)',
            acceptedAnswers: ['has been', "'s been"],
            explanation:
              'For life experience where someone visited and returned, use "has been" (to).',
            studySectionRef: 'C',
          },
          {
            id: 'b1-05-7',
            prompt:
              'Lucas {{blank}} Korean food before, so this restaurant will be a new experience for him.',
            hintWord: '(never / try)',
            acceptedAnswers: ['has never tried', "'s never tried"],
            explanation:
              'Use "has never + past participle" ("has never tried") for a negative life experience.',
            studySectionRef: 'A',
          },
          {
            id: 'b1-05-8',
            prompt: '{{blank}} the email from the travel agency yet?',
            hintWord: '(you / receive)',
            acceptedAnswers: ['Have you received'],
            explanation:
              'Form the Present Perfect question with "Have + subject + past participle" ("Have you received").',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '5.3',
        type: 'error_correction',
        title: 'Spot and fix the Present Perfect error',
        instructions:
          'Write OK if the sentence is grammatically correct. Otherwise, type the corrected phrase or the full corrected sentence.',
        items: [
          {
            id: 'b1-05-9',
            prompt: 'Have you been to the new science exhibition at the city museum yet?',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation:
              'This sentence is correct: "Have you been to ... yet?" accurately asks about a recent visit.',
            studySectionRef: 'C',
          },
          {
            id: 'b1-05-10',
            prompt: "No thanks, I've already ate lunch with my colleagues.",
            acceptedAnswers: [
              'eaten / already eaten',
              "No thanks, I've already eaten lunch with my colleagues. / No thanks, I have already eaten lunch with my colleagues.",
            ],
            explanation:
              'The Present Perfect requires the past participle "eaten" (not the Past Simple "ate").',
            studySectionRef: 'B',
          },
          {
            id: 'b1-05-11',
            prompt:
              "Carla hasn't never visited Scotland, although she lives in the north of England.",
            acceptedAnswers: [
              'has never visited / has never',
              'Carla has never visited Scotland, although she lives in the north of England.',
            ],
            explanation:
              'Do not use "never" with a negative verb ("hasn\'t"); use the positive verb "has never visited".',
            studySectionRef: 'A',
          },
          {
            id: 'b1-05-12',
            prompt:
              "Where's Ben? He's been to the supermarket, so the house is quiet until he gets back.",
            acceptedAnswers: [
              "gone / 's gone / has gone",
              "Where's Ben? {He's|He has} gone to the supermarket, so the house is quiet until he gets back.",
            ],
            explanation:
              'Because Ben has not returned yet ("until he gets back"), use "gone" ("\'s gone" / "has gone") instead of "been".',
            studySectionRef: 'C',
          },
        ],
      },
    ],
  },
  {
    id: 'b1-06',
    unitNumber: 6,
    level: 'B1',
    category: 'Present & Past Time',
    title: 'Present Perfect (2): Unfinished Time vs Past Simple',
    subtitle: 'Duration with for and since, and How long have you...? vs When did you...?',
    estimatedMinutes: 11,
    studySections: [
      {
        id: 'A',
        title: 'Unfinished Time with "for" and "since"',
        explanation: [
          'Use the Present Perfect Simple (have / has + past participle) for states and situations that started in the past and are still true now. Do not use the Present Simple for unfinished duration.',
          'Use for with a length or period of time (for twenty minutes, for three years, for a long time). Use since with a specific starting point in time (since Monday, since 2019, since we left school).',
        ],
        examples: [
          {
            english: 'We have lived in this flat since 2020.',
            note: 'Started in 2020 and still true now → Present Perfect + since.',
            wrong: 'We live in this flat since 2020.',
          },
          {
            english: 'David has worked at the hospital for six years.',
            note: 'Period of time ("six years") → for.',
            wrong: 'David has worked at the hospital since six years.',
          },
        ],
        comparisonTable: {
          headers: ['for + Period of Time', 'since + Starting Point'],
          rows: [
            ['for ten minutes', 'since 9:30'],
            ['for four days', 'since Monday'],
            ['for six months', 'since January'],
            ['for over ten years', 'since 2014 / since I met her'],
          ],
        },
        pitfallNote:
          'Never use "since" with a duration like "three years" or "a few weeks". Use "for" for how long, and "since" for when it started.',
      },
      {
        id: 'B',
        title: '"How long have you...?" vs "When did you...?"',
        explanation: [
          'Ask "How long have you + past participle?" when a situation continues up to the present moment.',
          'Ask "When did you + base verb?" to find out the finished moment in the past when an event happened or began. Questions with "When...?" always take the Past Simple.',
        ],
        examples: [
          {
            english: 'How long have you known your next-door neighbour?',
            note: 'You still know them now → Present Perfect.',
          },
          {
            english: 'When did you buy that winter coat?',
            note: '"When...?" asks about a finished time in the past → Past Simple.',
            wrong: 'When have you bought that winter coat?',
          },
        ],
        comparisonTable: {
          headers: ['Present Perfect (Unfinished up to now)', 'Past Simple (Finished past time)'],
          rows: [
            ['How long have you had this car?', 'When did you buy this car?'],
            ['I have had it for two years.', 'I bought it two years ago.'],
            ['She has been married since 2018.', 'She got married in 2018.'],
          ],
        },
        pitfallNote:
          'Remember: "When did you...?" + "ago / in 2018" (Past Simple) pairs naturally with "How long have you...?" + "for / since" (Present Perfect).',
      },
    ],
    exerciseGroups: [
      {
        id: '6.1',
        type: 'gap_fill',
        title: 'Choose Present Perfect or Past Simple',
        instructions:
          'Complete each sentence using the Present Perfect Simple or Past Simple of the verb in brackets.',
        items: [
          {
            id: 'b1-06-1',
            prompt: 'We {{blank}} in this neighbourhood since 2019, and we really like it.',
            hintWord: '(live)',
            acceptedAnswers: ['have lived', "'ve lived"],
            explanation:
              'An unfinished situation starting in 2019 and continuing now requires the Present Perfect Simple ("have lived").',
            studySectionRef: 'A',
          },
          {
            id: 'b1-06-2',
            prompt: 'How long {{blank}} your driving licence?',
            hintWord: '(you / have)',
            acceptedAnswers: ['have you had'],
            explanation:
              '"How long...?" about something you still have now takes the Present Perfect ("have you had").',
            studySectionRef: 'B',
          },
          {
            id: 'b1-06-3',
            prompt: 'When {{blank}} your driving test?',
            hintWord: '(you / pass)',
            acceptedAnswers: ['did you pass'],
            explanation:
              'Questions beginning with "When...?" refer to a finished moment in the past and take the Past Simple.',
            studySectionRef: 'B',
          },
          {
            id: 'b1-06-4',
            prompt: 'They {{blank}} each other since they shared a flat at university.',
            hintWord: '(know)',
            acceptedAnswers: ['have known', "'ve known"],
            explanation:
              '"Know" is a state verb continuing up to the present ("since..."), so use the Present Perfect Simple.',
            studySectionRef: 'A',
          },
        ],
      },
      {
        id: '6.2',
        type: 'error_correction',
        title: 'Spot and fix the time-reference error',
        instructions:
          'Write OK if the sentence is grammatically correct. Otherwise, type the corrected phrase or the full corrected sentence.',
        items: [
          {
            id: 'b1-06-5',
            prompt: 'How long have you known your English teacher?',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation:
              'This sentence is correct: "How long have you known...?" asks about an unfinished state continuing now.',
            studySectionRef: 'B',
          },
          {
            id: 'b1-06-6',
            prompt: 'Julia works at the city library since January.',
            acceptedAnswers: [
              'has worked / has been working',
              'Julia {has worked|has been working} at the city library since January.',
            ],
            explanation:
              'Do not use the Present Simple with "since January"; use the Present Perfect ("has worked").',
            studySectionRef: 'A',
          },
          {
            id: 'b1-06-7',
            prompt: 'When have you moved to Seville?',
            acceptedAnswers: ['did you move', 'When did you move to Seville?'],
            explanation:
              '"When...?" asks about a finished past moment, so use the Past Simple ("did you move").',
            studySectionRef: 'B',
          },
          {
            id: 'b1-06-8',
            prompt: 'We have owned this caravan since more than ten years.',
            acceptedAnswers: [
              'for',
              'We have owned this caravan for more than ten years.',
            ],
            explanation:
              '"More than ten years" is a period of time, so use "for" instead of "since".',
            studySectionRef: 'A',
          },
        ],
      },
      {
        id: '6.3',
        type: 'key_word_transformation',
        title: 'Key Word Transformation',
        instructions:
          'Complete the second sentence so that it has a similar meaning to the first sentence, using between 2 and 5 words including the word given. Do not change the word given.',
        items: [
          {
            id: 'b1-06-9',
            prompt: 'Leo moved to Dublin in 2020 and he still lives there.',
            contextLeadIn: 'Leo ',
            contextEnding: ' Dublin since 2020.',
            keyWord: 'LIVED',
            minWords: 3,
            maxWords: 4,
            acceptedAnswers: ['has lived in'],
            partialMatchClauses: [['has lived'], ['lived in']],
            explanation:
              'An unfinished state starting in 2020 uses "has lived in ... since 2020".',
            studySectionRef: 'A',
          },
          {
            id: 'b1-06-10',
            prompt: "I haven't eaten sushi since March.",
            contextLeadIn: 'The last time ',
            contextEnding: ' was in March.',
            keyWord: 'ATE',
            minWords: 3,
            maxWords: 4,
            acceptedAnswers: ['I ate sushi'],
            partialMatchClauses: [['i ate'], ['ate sushi']],
            explanation:
              'After "The last time", use the Past Simple ("I ate sushi") to state when the finished event occurred.',
            studySectionRef: 'B',
          },
          {
            id: 'b1-06-11',
            prompt: 'Ana bought her guitar three years ago and still plays it.',
            contextLeadIn: 'Ana ',
            contextEnding: ' her guitar for three years.',
            keyWord: 'HAD',
            minWords: 2,
            maxWords: 3,
            acceptedAnswers: ['has had'],
            partialMatchClauses: [['has'], ['had']],
            explanation:
              'Use the Present Perfect "has had" with "for three years" to show she still owns the guitar.',
            studySectionRef: 'A',
          },
          {
            id: 'b1-06-12',
            prompt: 'Dan and Nora got married in 2016 and are still married.',
            contextLeadIn: 'Dan and Nora ',
            contextEnding: ' married since 2016.',
            keyWord: 'BEEN',
            minWords: 2,
            maxWords: 3,
            acceptedAnswers: ['have been'],
            partialMatchClauses: [['have'], ['been']],
            explanation:
              'Describe an ongoing state since 2016 with "have been married".',
            studySectionRef: 'A',
          },
        ],
      },
    ],
  },
  {
    id: 'b1-07',
    unitNumber: 7,
    level: 'B1',
    category: 'Present & Past Time',
    title: 'Introduction to Present Perfect Continuous',
    subtitle: 'Ongoing duration with for/since and visible present evidence of a recent activity',
    estimatedMinutes: 11,
    studySections: [
      {
        id: 'A',
        title: 'Form & Ongoing Duration (for / since)',
        explanation: [
          'Form the Present Perfect Continuous with have / has + been + verb-ing (e.g., I have been waiting, she has been studying).',
          'Use it to emphasise how long an activity has been going on from the past up to the present, often with for, since, all morning, all day, or How long...?.',
        ],
        examples: [
          {
            english: 'It has been raining steadily since seven o’clock this morning.',
            note: 'Continuous activity continuing up to now → Present Perfect Continuous.',
            wrong: 'It is raining steadily since seven o’clock this morning.',
          },
          {
            english: 'How long have you been learning to play the cello?',
            note: '"How long...?" with an action verb → Present Perfect Continuous.',
          },
        ],
        pitfallNote:
          'Do not use the Present Continuous ("I am waiting for an hour") when you state how long an action has continued; English requires "have/has been + -ing".',
      },
      {
        id: 'B',
        title: 'Visible Present Evidence & State Verb Limits',
        explanation: [
          'We also use the Present Perfect Continuous for an activity that has recently stopped (or is still continuing) when we can see, hear, or feel its effect right now.',
          'Remember that state verbs (know, like, belong, believe, own, have for possession) cannot take the -ing form; use the Present Perfect Simple for them instead.',
        ],
        examples: [
          {
            english: "Your jacket is covered in paint! Have you been painting the fence?",
            note: 'Present visible evidence ("covered in paint") → Present Perfect Continuous.',
          },
          {
            english: 'We have known our neighbours for nearly ten years.',
            note: '"Know" is a state verb → Present Perfect Simple.',
            wrong: 'We have been knowing our neighbours for nearly ten years.',
          },
        ],
        comparisonTable: {
          headers: ['Present Perfect Continuous', 'Present Perfect Simple (State Verbs)'],
          rows: [
            ['Used for dynamic actions (wait, rain, work, run)', 'Used for state verbs (know, own, like, believe)'],
            ['Emphasises ongoing activity & visible evidence', 'Emphasises ongoing state or finished result'],
            ['She has been running (she is out of breath).', 'She has owned that bike since 2021.'],
          ],
        },
        pitfallNote:
          'Check the verb before choosing "-ing": action verbs like wait, study, and rain fit the Present Perfect Continuous, while state verbs like know and have (possess) stay in the Simple form.',
      },
    ],
    exerciseGroups: [
      {
        id: '7.1',
        type: 'gap_fill',
        title: 'Complete with the Present Perfect Continuous',
        instructions:
          'Complete each sentence using the Present Perfect Continuous of the verb in brackets.',
        items: [
          {
            id: 'b1-07-1',
            prompt: 'Why are your hands covered in flour? {{blank}} bread?',
            hintWord: '(you / make)',
            acceptedAnswers: ['Have you been making'],
            explanation:
              'Visible evidence in the present ("hands covered in flour") calls for the Present Perfect Continuous question "Have you been making...?".',
            studySectionRef: 'B',
          },
          {
            id: 'b1-07-2',
            prompt: 'It {{blank}} steadily since breakfast, so the streets are completely wet.',
            hintWord: '(rain)',
            acceptedAnswers: ['has been raining', "'s been raining"],
            explanation:
              'An ongoing activity from breakfast until now takes "has been raining".',
            studySectionRef: 'A',
          },
          {
            id: 'b1-07-3',
            prompt: 'I {{blank}} for the mechanic to call back for over two hours.',
            hintWord: '(wait)',
            acceptedAnswers: ['have been waiting', "'ve been waiting"],
            explanation:
              'Ongoing duration ("for over two hours") with an action verb uses "have been waiting".',
            studySectionRef: 'A',
          },
          {
            id: 'b1-07-4',
            prompt: 'How long {{blank}} Italian at the evening school?',
            hintWord: '(Clara / study)',
            acceptedAnswers: ['has Clara been studying'],
            explanation:
              'Form the question with "has + subject + been + -ing" ("has Clara been studying").',
            studySectionRef: 'A',
          },
        ],
      },
      {
        id: '7.2',
        type: 'multiple_choice',
        title: 'Choose the accurate Present Perfect form',
        instructions: 'Select the option that best completes each sentence.',
        items: [
          {
            id: 'b1-07-5',
            prompt: 'Sam is out of breath right now because he {{blank}} up the stairs.',
            options: ['has been running', 'runs', 'was run', 'has been run'],
            acceptedAnswers: ['has been running'],
            explanation:
              'The Present Perfect Continuous ("has been running") explains a present physical state ("out of breath") caused by a recent activity.',
            studySectionRef: 'B',
          },
          {
            id: 'b1-07-6',
            prompt: 'We {{blank}} each other since our first year at university.',
            options: ['have known', 'have been knowing', 'are knowing', 'know'],
            acceptedAnswers: ['have known'],
            explanation:
              '"Know" is a state verb and cannot take "-ing", so use the Present Perfect Simple ("have known").',
            studySectionRef: 'B',
          },
          {
            id: 'b1-07-7',
            prompt:
              "Nina's eyes are sore because she {{blank}} at a computer screen all afternoon.",
            options: ['has been staring', 'has stared', 'is staring', 'stares'],
            acceptedAnswers: ['has been staring'],
            explanation:
              'Visible present result ("eyes are sore") combined with duration ("all afternoon") takes the Present Perfect Continuous.',
            studySectionRef: 'B',
          },
          {
            id: 'b1-07-8',
            prompt: 'How long {{blank}} in this apartment?',
            options: [
              'have you been living',
              'are you living',
              'do you live',
              'were you living',
            ],
            acceptedAnswers: ['have you been living'],
            explanation:
              'Asking "How long...?" about an ongoing situation up to the present requires the Present Perfect Continuous ("have you been living").',
            studySectionRef: 'A',
          },
        ],
      },
      {
        id: '7.3',
        type: 'error_correction',
        title: 'Spot and fix the Present Perfect Continuous error',
        instructions:
          'Write OK if the sentence is grammatically correct. Otherwise, type the corrected phrase or the full corrected sentence.',
        items: [
          {
            id: 'b1-07-9',
            prompt:
              "I've been practising the piano since four o'clock, so my fingers are tired.",
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation:
              'This sentence is correct: ongoing duration since four o\'clock with a present effect.',
            studySectionRef: 'A',
          },
          {
            id: 'b1-07-10',
            prompt: 'They are waiting at the bus stop for twenty-five minutes.',
            acceptedAnswers: [
              'have been waiting',
              "They {have|'ve} been waiting at the bus stop for twenty-five minutes.",
            ],
            explanation:
              'Use the Present Perfect Continuous ("have been waiting"), not the Present Continuous, with "for twenty-five minutes".',
            studySectionRef: 'A',
          },
          {
            id: 'b1-07-11',
            prompt: 'Tomas has been having that old bicycle since he was twelve.',
            acceptedAnswers: [
              'has had',
              'Tomas has had that old bicycle since he was twelve.',
            ],
            explanation:
              'When "have" means possess/own, it is a state verb and cannot be continuous; use "has had".',
            studySectionRef: 'B',
          },
          {
            id: 'b1-07-12',
            prompt: "Sorry I'm late—I've been try to find a parking space near the station.",
            acceptedAnswers: [
              'trying / been trying',
              "Sorry I'm late—{I've|I have} been trying to find a parking space near the station.",
            ],
            explanation:
              'After "have been", the main verb must take the "-ing" form ("trying").',
            studySectionRef: 'A',
          },
        ],
      },
    ],
  },
  {
    id: 'b1-08',
    unitNumber: 8,
    level: 'B1',
    category: 'Present & Past Time',
    title: 'Past Perfect Simple',
    subtitle: 'Showing an earlier past action before another past event with already, by the time, and after',
    estimatedMinutes: 11,
    studySections: [
      {
        id: 'A',
        title: 'An Earlier Action Before Another Past Event',
        explanation: [
          'Form the Past Perfect Simple with had / hadn\'t + past participle (e.g., had left, had seen, hadn\'t finished).',
          'Use the Past Perfect when you are already talking about a past moment and want to refer back to an earlier action that happened before it.',
        ],
        examples: [
          {
            english: 'When we reached the cinema, the film had already started.',
            note: 'The film started (1st, Past Perfect) before we reached the cinema (2nd, Past Simple).',
            wrong: 'When we reached the cinema, the film already started.',
          },
          {
            english: "I couldn't get into my flat because I had forgotten my keys at work.",
            note: 'Forgetting the keys happened earlier than trying to enter → Past Perfect.',
            wrong: "I couldn't get into my flat because I have forgotten my keys at work.",
          },
        ],
        comparisonTable: {
          headers: ['Earlier Past Action (Past Perfect)', 'Later Past Action (Past Simple)'],
          rows: [
            ['The train had left', 'when we arrived at the station.'],
            ['She had packed her suitcase', 'before the taxi came.'],
            ["They hadn't eaten all day,", 'so they ordered a huge meal.'],
          ],
        },
        pitfallNote:
          'Do not use the Present Perfect ("has left") inside a past-tense story; when the main verb is in the Past Simple ("arrived", "realised"), the earlier event needs "had + past participle".',
      },
      {
        id: 'B',
        title: 'Time Connectors: "already", "by the time", and "after"',
        explanation: [
          'By the time + Past Simple is commonly followed by the Past Perfect to show that an action was completed before that later past point.',
          'After + Past Perfect introduces the earlier completed action. Note that if two actions happen in simple chronological order without needing emphasis on which came first, the Past Simple is enough.',
        ],
        examples: [
          {
            english: 'By the time the mechanic arrived, we had pushed the car off the road.',
            note: '"By the time + Past Simple" pairs with Past Perfect ("had pushed").',
            wrong: 'By the time the mechanic arrived, we had push the car off the road.',
          },
          {
            english: 'After the guests had gone, we washed the dishes.',
            note: '"After + Past Perfect" marks the earlier event clearly.',
          },
        ],
        pitfallNote:
          'Always use the past participle (written, seen, left, eaten) after had—never the base verb or Past Simple form.',
      },
    ],
    exerciseGroups: [
      {
        id: '8.1',
        type: 'multiple_choice',
        title: 'Order past events accurately',
        instructions: 'Select the option that best completes each sentence.',
        items: [
          {
            id: 'b1-08-1',
            prompt: 'By the time we reached the cinema, the film {{blank}} started.',
            options: ['had already', 'has already', 'already', 'was already'],
            acceptedAnswers: ['had already'],
            explanation:
              'The film started before the past moment we reached the cinema → Past Perfect ("had already").',
            studySectionRef: 'A',
          },
          {
            id: 'b1-08-2',
            prompt:
              "Sara couldn't open her flat door because she {{blank}} her keys at the office.",
            options: ['had left', 'has left', 'was leaving', 'leaves'],
            acceptedAnswers: ['had left'],
            explanation:
              'Leaving the keys happened earlier than the past moment ("couldn\'t open") → Past Perfect ("had left").',
            studySectionRef: 'A',
          },
          {
            id: 'b1-08-3',
            prompt:
              'When I checked my phone after the flight, my sister {{blank}} me three messages.',
            options: ['had sent', 'has sent', 'sends', 'was sending'],
            acceptedAnswers: ['had sent'],
            explanation:
              'The messages were sent earlier, before checking the phone in the past → "had sent".',
            studySectionRef: 'A',
          },
          {
            id: 'b1-08-4',
            prompt:
              'After the guests {{blank}}, we tidied the living room and washed the plates.',
            options: ['had gone', 'have gone', 'are going', 'go'],
            acceptedAnswers: ['had gone'],
            explanation:
              'After "After" in a past narrative, use the Past Perfect ("had gone") for the earlier event.',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '8.2',
        type: 'gap_fill',
        title: 'Complete with the Past Perfect Simple',
        instructions:
          'Complete each sentence using the Past Perfect Simple of the verb in brackets.',
        items: [
          {
            id: 'b1-08-5',
            prompt: "I didn't recognise my cousin at first because he {{blank}} a beard.",
            hintWord: '(grow)',
            acceptedAnswers: ['had grown', "'d grown"],
            explanation:
              'Growing the beard happened earlier than the past moment ("didn\'t recognise") → "had grown".',
            studySectionRef: 'A',
          },
          {
            id: 'b1-08-6',
            prompt: 'Before visiting Rome last summer, Helena {{blank}} Italy before.',
            hintWord: '(never / visit)',
            acceptedAnswers: ['had never visited', "'d never visited"],
            explanation:
              'Negative experience up to a past point ("last summer") takes "had never visited".',
            studySectionRef: 'A',
          },
          {
            id: 'b1-08-7',
            prompt:
              'When we got to the bakery at five, they {{blank}} all the fresh loaves.',
            hintWord: '(already / sell)',
            acceptedAnswers: ['had already sold', "'d already sold"],
            explanation:
              'Place "already" between "had" and the past participle ("had already sold").',
            studySectionRef: 'B',
          },
          {
            id: 'b1-08-8',
            prompt:
              'Marco felt nervous before the interview because he {{blank}} a suit for years.',
            hintWord: '(not / wear)',
            acceptedAnswers: ["hadn't worn", 'had not worn'],
            explanation:
              'The past participle of "wear" is "worn"; negative form is "hadn\'t worn".',
            studySectionRef: 'A',
          },
        ],
      },
      {
        id: '8.3',
        type: 'error_correction',
        title: 'Spot and fix the Past Perfect error',
        instructions:
          'Write OK if the sentence is grammatically correct. Otherwise, type the corrected phrase or the full corrected sentence.',
        items: [
          {
            id: 'b1-08-9',
            prompt:
              'By the time the ambulance arrived, someone had already called his family.',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation:
              'This sentence is correct: "had already called" clearly occurred before "arrived".',
            studySectionRef: 'B',
          },
          {
            id: 'b1-08-10',
            prompt:
              'When I opened the fridge, I realised my brother has eaten the last slice of cake.',
            acceptedAnswers: [
              'had eaten',
              'When I opened the fridge, I realised my brother had eaten the last slice of cake.',
            ],
            explanation:
              'In a past narrative ("opened", "realised"), use "had eaten" rather than the Present Perfect "has eaten".',
            studySectionRef: 'A',
          },
          {
            id: 'b1-08-11',
            prompt: 'By the time we got to the station, the bus had already leave.',
            acceptedAnswers: [
              'left / had already left',
              'By the time we got to the station, the bus had already left.',
            ],
            explanation:
              'After "had", use the past participle "left" instead of the base verb "leave".',
            studySectionRef: 'B',
          },
          {
            id: 'b1-08-12',
            prompt:
              "Laura didn't want to see the film because she already saw it twice before.",
            acceptedAnswers: [
              'had already seen',
              "Laura didn't want to see the film because she had already seen it twice before.",
            ],
            explanation:
              'Seeing the film happened before she refused to go in the past, so use "had already seen".',
            studySectionRef: 'A',
          },
        ],
      },
    ],
  },
  {
    id: 'b1-09',
    unitNumber: 9,
    level: 'B1',
    category: 'Future Reference',
    title: 'Future Plans & Arrangements',
    subtitle: 'Distinguishing be going to for intentions from Present Continuous for fixed arrangements',
    estimatedMinutes: 10,
    studySections: [
      {
        id: 'A',
        title: 'Intentions & Personal Plans ("be going to")',
        explanation: [
          'Use am / is / are + going to + base verb to talk about personal plans and intentions that you have already decided on before speaking, even if no date, time, or booking has been arranged yet.',
          'Always include both the verb "be" (am, is, are) and "to" before the base verb.',
        ],
        examples: [
          {
            english: "I'm going to look for a new flat this autumn.",
            note: 'Personal intention/decision (details not fixed yet) → be going to.',
            wrong: 'I going to look for a new flat this autumn.',
          },
          {
            english: 'Are you going to invite everyone from the football team?',
            note: 'Asking about someone’s plan or intention → be going to.',
            wrong: 'Are you go to invite everyone from the football team?',
          },
        ],
        pitfallNote:
          'Do not drop "am / is / are" before "going to", and never write "going to + -ing" (say "going to buy", not "going to buying").',
      },
      {
        id: 'B',
        title: 'Fixed Arrangements ("Present Continuous")',
        explanation: [
          'Use the Present Continuous (am / is / are + verb-ing) with a future time expression (tonight, tomorrow morning, next Friday) for fixed arrangements made with other people, appointments, or bookings that are already confirmed.',
          'While "be going to" is often possible when talking about a plan in general, the Present Continuous sounds most natural for diary arrangements with a specific time or place.',
        ],
        examples: [
          {
            english: 'We are meeting our architect at ten o’clock tomorrow morning.',
            note: 'Confirmed appointment with time and another person → Present Continuous.',
            wrong: 'We meet our architect at ten o’clock tomorrow morning.',
          },
          {
            english: "I'm flying to Rome on Sunday; I printed my boarding pass this morning.",
            note: 'Confirmed travel booking → Present Continuous.',
          },
        ],
        comparisonTable: {
          headers: ['be going to (Intention / Plan)', 'Present Continuous (Fixed Arrangement)'],
          rows: [
            ['Personal decision made before speaking', 'Confirmed arrangement, often with others'],
            ['Time/place may still be undecided', 'Usually includes a future time or place'],
            ["I'm going to save more money this year.", "I'm seeing the dentist on Tuesday at 4:00."],
          ],
        },
        pitfallNote:
          'Avoid using the Present Simple ("I meet my friends tomorrow") for personal social arrangements; English uses the Present Continuous ("I\'m meeting my friends tomorrow").',
      },
    ],
    exerciseGroups: [
      {
        id: '9.1',
        type: 'multiple_choice',
        title: 'Choose the right future form for plans',
        instructions: 'Select the option that best completes each sentence.',
        items: [
          {
            id: 'b1-09-1',
            prompt:
              "I've booked the table for eight o'clock—we {{blank}} dinner with Laura tonight.",
            options: ["'re having", 'have', 'are have', 'had'],
            acceptedAnswers: ["'re having"],
            explanation:
              'A confirmed dinner booking with another person at a specific time uses the Present Continuous ("\'re having").',
            studySectionRef: 'B',
          },
          {
            id: 'b1-09-2',
            prompt:
              "This summer I {{blank}} to learn how to swim properly, though I haven't chosen a pool yet.",
            options: ["'m going", 'am', 'go', 'going'],
            acceptedAnswers: ["'m going"],
            explanation:
              'An unbooked personal intention ("I\'m going to learn") uses "be going to".',
            studySectionRef: 'A',
          },
          {
            id: 'b1-09-3',
            prompt: 'What time {{blank}} the dentist tomorrow morning?',
            options: ['are you seeing', 'do you seeing', 'you are seeing', 'are you see'],
            acceptedAnswers: ['are you seeing'],
            explanation:
              'Asking about a scheduled appointment uses the Present Continuous question ("are you seeing").',
            studySectionRef: 'B',
          },
          {
            id: 'b1-09-4',
            prompt:
              'My brother has bought his plane ticket; he {{blank}} to Berlin next Wednesday.',
            options: ['is flying', 'flies to going', 'is fly', 'flew'],
            acceptedAnswers: ['is flying'],
            explanation:
              'Confirmed travel with a ticket already bought uses the Present Continuous ("is flying").',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '9.2',
        type: 'gap_fill',
        title: 'Complete the plans and arrangements',
        instructions:
          'Complete each sentence using be going to or the Present Continuous of the verb in brackets.',
        items: [
          {
            id: 'b1-09-5',
            prompt: "I've decided I {{blank}} more water every day from now on.",
            hintWord: '(drink)',
            acceptedAnswers: ['am going to drink', "'m going to drink"],
            explanation:
              'A personal decision or intention without a diary arrangement requires "be going to" ("am going to drink").',
            studySectionRef: 'A',
          },
          {
            id: 'b1-09-6',
            prompt:
              "I've got the concert tickets right here! Leo and I {{blank}} at the front entrance at 7:30.",
            hintWord: '(meet)',
            acceptedAnswers: [
              'are meeting',
              "'re meeting",
              'are going to meet',
              "'re going to meet",
            ],
            explanation:
              'A confirmed arrangement with a time and place naturally takes the Present Continuous ("are meeting") or "are going to meet".',
            studySectionRef: 'B',
          },
          {
            id: 'b1-09-7',
            prompt:
              "Paula isn't free on Thursday evening because she {{blank}} her aunt at the hospital.",
            hintWord: '(visit)',
            acceptedAnswers: [
              'is visiting',
              "'s visiting",
              'is going to visit',
              "'s going to visit",
            ],
            explanation:
              'A fixed arrangement for Thursday evening takes "is visiting" (or "is going to visit").',
            studySectionRef: 'B',
          },
          {
            id: 'b1-09-8',
            prompt:
              "What {{blank}} with your old sofa? You've talked about replacing it for months.",
            hintWord: '(you / do)',
            acceptedAnswers: ['are you going to do'],
            explanation:
              'Asking about someone\'s general intention or plan uses "are you going to do".',
            studySectionRef: 'A',
          },
        ],
      },
      {
        id: '9.3',
        type: 'error_correction',
        title: 'Spot and fix the future-plan error',
        instructions:
          'Write OK if the sentence is grammatically correct. Otherwise, type the corrected phrase or the full corrected sentence.',
        items: [
          {
            id: 'b1-09-9',
            prompt:
              "We're flying to Dublin on Friday morning; our seats are already reserved.",
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation:
              'This sentence is correct: a confirmed flight arrangement uses the Present Continuous.',
            studySectionRef: 'B',
          },
          {
            id: 'b1-09-10',
            prompt: 'I going to join a local running club next month to get fitter.',
            acceptedAnswers: [
              "am going to join / 'm going to join / am going to / 'm going to",
              "I {am|'m} going to join a local running club next month to get fitter.",
            ],
            explanation:
              'Always include the auxiliary "am" (or "\'m") before "going to".',
            studySectionRef: 'A',
          },
          {
            id: 'b1-09-11',
            prompt: 'Are you go to invite your neighbours to the barbecue on Sunday?',
            acceptedAnswers: [
              'going to invite / going to',
              'Are you going to invite your neighbours to the barbecue on Sunday?',
            ],
            explanation:
              'The structure is "be + going to + base verb", so use "going to invite" (not "go to invite").',
            studySectionRef: 'A',
          },
          {
            id: 'b1-09-12',
            prompt:
              "My parents meet the estate agent at three o'clock tomorrow afternoon.",
            acceptedAnswers: [
              'are meeting',
              "My parents {are|'re} meeting the estate agent at three o'clock tomorrow afternoon.",
            ],
            explanation:
              'Personal appointments use the Present Continuous ("are meeting"), not the Present Simple.',
            studySectionRef: 'B',
          },
        ],
      },
    ],
  },
  {
    id: 'b1-10',
    unitNumber: 10,
    level: 'B1',
    category: 'Future Reference',
    title: 'Predictions, Decisions & Timetables',
    subtitle: "will / won't vs going to for visible evidence, Present Simple schedules, and time clauses",
    estimatedMinutes: 12,
    studySections: [
      {
        id: 'A',
        title: "Predictions & Instant Decisions (will / won't vs going to)",
        explanation: [
          'Use will / \'ll / won\'t + base verb for predictions based on what you think, believe, or expect (often with I think, I\'m sure, probably), and for spontaneous decisions, offers, and promises made at the moment of speaking.',
          'Use be going to + base verb for predictions when you can see clear present evidence right in front of you that something is about to happen.',
        ],
        examples: [
          {
            english: "Look at those black clouds—it's going to pour in a few minutes.",
            note: 'Present visible evidence ("black clouds") → be going to.',
            wrong: "Look at those black clouds—it'll pour in a few minutes.",
          },
          {
            english: "Don't worry, I'll carry that heavy suitcase for you.",
            note: 'Spontaneous offer at the moment of speaking → will (\'ll).',
            wrong: "Don't worry, I carry that heavy suitcase for you.",
          },
          {
            english: 'I think the traffic will be lighter after seven o’clock.',
            note: 'Personal opinion about the future ("I think") → will.',
          },
        ],
        comparisonTable: {
          headers: ["will / won't + base verb", 'be going to + base verb'],
          rows: [
            ['Predictions from opinion (I think / I hope)', 'Predictions from visible present evidence'],
            ['Instant decisions, offers, and promises', 'Plans or decisions made earlier'],
            ["I'll answer the door!", 'Watch out! You are going to drop that plate!'],
          ],
        },
        pitfallNote:
          'Never put "to" after will or won\'t: say "I won\'t forget", NOT "I won\'t to forget".',
      },
      {
        id: 'B',
        title: 'Timetables & Future Time Clauses',
        explanation: [
          'Use the Present Simple for fixed public timetables, transport schedules, cinema programmes, and opening hours.',
          'In future time clauses introduced by when, as soon as, before, after, or until, always use the Present Simple (not will), even when the main clause uses will.',
        ],
        examples: [
          {
            english: 'The last coach to Oxford leaves at 22:15 tonight.',
            note: 'Public timetable → Present Simple ("leaves").',
          },
          {
            english: "I'll call you as soon as I arrive at the hotel.",
            note: 'After "as soon as", use Present Simple ("arrive"), not "will arrive".',
            wrong: "I'll call you as soon as I will arrive at the hotel.",
          },
        ],
        pitfallNote:
          'Watch out for time words like when, as soon as, and until: English never uses "will" directly after them when referring to the future.',
      },
    ],
    exerciseGroups: [
      {
        id: '10.1',
        type: 'gap_fill',
        title: 'Complete with the right future structure',
        instructions:
          'Complete each sentence using will / won\'t, be going to, or the Present Simple of the verb in brackets.',
        items: [
          {
            id: 'b1-10-1',
            prompt:
              '"Those shopping bags look heavy." "Don\'t worry, I {{blank}} you carry them upstairs."',
            hintWord: '(help)',
            acceptedAnswers: ["'ll help", 'will help'],
            explanation:
              'An immediate offer made at the moment of speaking uses "will" ("\'ll help").',
            studySectionRef: 'A',
          },
          {
            id: 'b1-10-2',
            prompt: 'Look at those dark grey clouds over the hills—it {{blank}} any minute!',
            hintWord: '(rain)',
            acceptedAnswers: ['is going to rain', "'s going to rain"],
            explanation:
              'A prediction based on clear visible evidence ("dark grey clouds") uses "be going to".',
            studySectionRef: 'A',
          },
          {
            id: 'b1-10-3',
            prompt:
              'According to the timetable, the fast train to Seville {{blank}} at 08:45 tomorrow morning.',
            hintWord: '(leave)',
            acceptedAnswers: ['leaves'],
            explanation:
              'Public transport timetables take the Present Simple ("leaves").',
            studySectionRef: 'B',
          },
          {
            id: 'b1-10-4',
            prompt: "I'll send you the photos as soon as I {{blank}} home tonight.",
            hintWord: '(get)',
            acceptedAnswers: ['get'],
            explanation:
              'In a future time clause after "as soon as", use the Present Simple ("get"), not "will get".',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '10.2',
        type: 'multiple_choice',
        title: 'Choose the accurate future option',
        instructions: 'Select the option that best completes each sentence.',
        items: [
          {
            id: 'b1-10-5',
            prompt: "I'm sure you {{blank}} the driving test—you've practised every day.",
            options: ['will pass', 'are passing', 'pass', 'will passing'],
            acceptedAnswers: ['will pass'],
            explanation:
              'Predictions based on belief or confidence ("I\'m sure") use "will + base verb" ("will pass").',
            studySectionRef: 'A',
          },
          {
            id: 'b1-10-6',
            prompt:
              'Watch out! That cup is right on the edge of the table—it {{blank}}!',
            options: ['is going to fall', 'will be falling', 'falls', 'is falling to'],
            acceptedAnswers: ['is going to fall'],
            explanation:
              'Seeing the cup on the edge of the table is immediate present evidence → "is going to fall".',
            studySectionRef: 'A',
          },
          {
            id: 'b1-10-7',
            prompt: "We won't leave for the airport until the taxi {{blank}} outside.",
            options: ['arrives', 'will arrive', 'is going to arrive', 'arrived'],
            acceptedAnswers: ['arrives'],
            explanation:
              'After "until" in a future time clause, use the Present Simple ("arrives").',
            studySectionRef: 'B',
          },
          {
            id: 'b1-10-8',
            prompt:
              '"We\'ve run out of coffee." "Have we? I {{blank}} some on my way back from work."',
            options: ["'ll buy", "'m buying", 'buy', 'am going buy'],
            acceptedAnswers: ["'ll buy"],
            explanation:
              'A spontaneous decision made right at the moment of hearing the news uses "\'ll buy".',
            studySectionRef: 'A',
          },
        ],
      },
      {
        id: '10.3',
        type: 'error_correction',
        title: 'Spot and fix the future-reference error',
        instructions:
          'Write OK if the sentence is grammatically correct. Otherwise, type the corrected phrase or the full corrected sentence.',
        items: [
          {
            id: 'b1-10-9',
            prompt: 'Please text me as soon as your plane lands in London.',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation:
              'This sentence is correct: "as soon as" is followed by the Present Simple ("lands").',
            studySectionRef: 'B',
          },
          {
            id: 'b1-10-10',
            prompt: "I'll lock the gate when everyone will leave the garden.",
            acceptedAnswers: [
              'leaves',
              "{I'll|I will} lock the gate when everyone leaves the garden.",
            ],
            explanation:
              'Do not use "will" after "when"; use the Present Simple ("leaves").',
            studySectionRef: 'B',
          },
          {
            id: 'b1-10-11',
            prompt: "Don't tell anyone my secret—I promise I won't to say a word.",
            acceptedAnswers: [
              "won't say / say",
              "Don't tell anyone my secret—I promise I {won't|will not} say a word.",
            ],
            explanation:
              'Modal verbs like "won\'t" take the bare infinitive without "to" ("won\'t say").',
            studySectionRef: 'A',
          },
          {
            id: 'b1-10-12',
            prompt:
              'The museum is opening at ten o’clock every Saturday according to the notice.',
            acceptedAnswers: [
              'opens',
              "The museum opens at ten o'clock every Saturday according to the notice.",
            ],
            explanation:
              'Regular opening times and schedules take the Present Simple ("opens").',
            studySectionRef: 'B',
          },
        ],
      },
    ],
  },
  {
    id: 'b1-11',
    unitNumber: 11,
    level: 'B1',
    category: 'Modals, Conditionals & Passive',
    title: 'Modals of Obligation, Prohibition & Advice',
    subtitle: "must, have to, mustn't vs don't have to, and should / ought to",
    estimatedMinutes: 12,
    studySections: [
      {
        id: 'A',
        title: 'Obligation: "must" vs "have to"',
        explanation: [
          'Use must + base verb and have to + base verb to express strong obligation or necessity in the present.',
          'Must often expresses the speaker’s personal authority or strong official rules, while have to is often used for external rules, timetables, and routines. Have to changes to has to with he/she/it and uses do / does in questions and negatives.',
        ],
        examples: [
          {
            english: 'All passengers must fasten their seatbelts before take-off.',
            note: 'Official rule → must + base verb (no "to").',
            wrong: 'All passengers must to fasten their seatbelts before take-off.',
          },
          {
            english: 'Does Maya have to work every second Saturday?',
            note: 'Questions with "have to" use "Do / Does + subject + have to".',
            wrong: 'Has Maya to work every second Saturday?',
          },
        ],
        pitfallNote:
          'Never add -s to "must" ("he musts") or put "to" after it ("must to go"). Follow "must" directly with the base verb.',
      },
      {
        id: 'B',
        title: 'Prohibition vs No Obligation: "mustn\'t" vs "don\'t have to"',
        explanation: [
          'Although must and have to have similar positive meanings, their negative forms have completely different meanings.',
          'Use mustn\'t + base verb to express prohibition (it is forbidden; do not do it). Use don\'t / doesn\'t have to + base verb when there is no obligation (it is unnecessary; you have a choice).',
        ],
        examples: [
          {
            english: 'You mustn’t take photographs inside the art gallery.',
            note: 'Prohibited / against the rules → mustn\'t.',
          },
          {
            english: "Entry is free for students, so you don't have to pay.",
            note: 'Not necessary → don\'t have to.',
            wrong: "Entry is free for students, so you mustn't pay.",
          },
        ],
        comparisonTable: {
          headers: ["mustn't (Prohibition)", "don't / doesn't have to (No Obligation)"],
          rows: [
            ['Meaning: Do NOT do this! It is forbidden.', 'Meaning: You can do it if you want, but it is not necessary.'],
            ["You mustn't park on double yellow lines.", "You don't have to wear a tie at our office."],
            ["He mustn't share his password with anyone.", "She doesn't have to catch the early bus on Sundays."],
          ],
        },
        pitfallNote:
          'Watch out for the "mustn\'t vs don\'t have to" trap: saying "you mustn\'t bring food" means food is banned, whereas "you don\'t have to bring food" means food is already provided.',
      },
      {
        id: 'C',
        title: 'Giving Advice: "should / shouldn\'t" and "ought to"',
        explanation: [
          'Use should / shouldn\'t + base verb or ought to + base verb to give advice, make a recommendation, or say what the right thing to do is.',
          'Notice that should is followed directly by the base verb (without "to"), whereas ought always includes "to" before the base verb.',
        ],
        examples: [
          {
            english: "You look tired; you should get an early night.",
            note: 'Advice using "should + base verb".',
            wrong: 'You look tired; you should to get an early night.',
          },
          {
            english: 'We ought to check the weather forecast before climbing the mountain.',
            note: 'Recommendation using "ought to + base verb".',
            wrong: 'We ought check the weather forecast before climbing the mountain.',
          },
        ],
        pitfallNote:
          'Keep the "to" rule clear: "should + verb" (no to) vs "ought to + verb" (always includes to).',
      },
    ],
    exerciseGroups: [
      {
        id: '11.1',
        type: 'multiple_choice',
        title: 'Choose the right modal meaning',
        instructions: 'Select the option that best completes each sentence.',
        items: [
          {
            id: 'b1-11-1',
            prompt: 'The museum is free on Sundays, so you {{blank}} buy a ticket.',
            options: ["don't have to", "mustn't", "shouldn't", "haven't to"],
            acceptedAnswers: ["don't have to"],
            explanation:
              'Buying a ticket is unnecessary (no obligation), so use "don\'t have to".',
            studySectionRef: 'B',
          },
          {
            id: 'b1-11-2',
            prompt:
              'Passengers {{blank}} cross the railway tracks—it is strictly forbidden and dangerous.',
            options: ["mustn't", "don't have to", "oughtn't", "haven't to"],
            acceptedAnswers: ["mustn't"],
            explanation:
              'Prohibition ("strictly forbidden") requires "mustn\'t".',
            studySectionRef: 'B',
          },
          {
            id: 'b1-11-3',
            prompt: 'You look exhausted; I think you {{blank}} go to bed early tonight.',
            options: ['should', "mustn't", 'have', 'ought'],
            acceptedAnswers: ['should'],
            explanation:
              'Giving friendly advice without "to" before "go" takes "should".',
            studySectionRef: 'C',
          },
          {
            id: 'b1-11-4',
            prompt: 'Does Alex {{blank}} wear a uniform in his new job at the hotel?',
            options: ['have to', 'must', 'has to', 'ought to'],
            acceptedAnswers: ['have to'],
            explanation:
              'After "Does + subject", use the base form "have to" (not "has to" or "must").',
            studySectionRef: 'A',
          },
        ],
      },
      {
        id: '11.2',
        type: 'error_correction',
        title: 'Spot and fix the modal-verb error',
        instructions:
          'Write OK if the sentence is grammatically correct. Otherwise, type the corrected phrase or the full corrected sentence.',
        items: [
          {
            id: 'b1-11-5',
            prompt: 'We have to show our passports before boarding an international flight.',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation:
              'This sentence is correct: "have to show" accurately expresses an external travel rule.',
            studySectionRef: 'A',
          },
          {
            id: 'b1-11-6',
            prompt: 'You must to switch off your mobile phone inside the theatre.',
            acceptedAnswers: [
              'must switch off / must switch',
              'You must switch off your mobile phone inside the theatre.',
            ],
            explanation:
              'Never put "to" after "must"; use "must switch off".',
            studySectionRef: 'A',
          },
          {
            id: 'b1-11-7',
            prompt: 'Children ought wear a helmet whenever they ride a bicycle on the road.',
            acceptedAnswers: [
              'ought to wear / ought to',
              'Children ought to wear a helmet whenever they ride a bicycle on the road.',
            ],
            explanation:
              '"Ought" must be followed by "to" before the base verb ("ought to wear").',
            studySectionRef: 'C',
          },
          {
            id: 'b1-11-8',
            prompt: "It's Saturday tomorrow, so we mustn't get up early for school.",
            acceptedAnswers: [
              "don't have to",
              "It's Saturday tomorrow, so we {don't|do not} have to get up early for school.",
            ],
            explanation:
              'There is no obligation to get up early on Saturday, so use "don\'t have to" instead of "mustn\'t".',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '11.3',
        type: 'key_word_transformation',
        title: 'Key Word Transformation',
        instructions:
          'Complete the second sentence so that it has a similar meaning to the first sentence, using between 2 and 5 words including the word given. Do not change the word given.',
        items: [
          {
            id: 'b1-11-9',
            prompt: "It isn't necessary for you to bring a towel to the swimming pool.",
            contextLeadIn: 'You ',
            contextEnding: ' bring a towel to the swimming pool.',
            keyWord: 'HAVE',
            minWords: 3,
            maxWords: 5,
            acceptedAnswers: ["{don't|do not} have to"],
            partialMatchClauses: [["don't have", 'do not have'], ['have to']],
            explanation:
              'Lack of necessity ("isn\'t necessary") is expressed with "don\'t have to" (4 words).',
            studySectionRef: 'B',
          },
          {
            id: 'b1-11-10',
            prompt: 'It is essential for everyone to wear a seatbelt in the car.',
            contextLeadIn: 'Everyone ',
            contextEnding: ' a seatbelt in the car.',
            keyWord: 'MUST',
            minWords: 2,
            maxWords: 3,
            acceptedAnswers: ['must wear'],
            partialMatchClauses: [['must'], ['wear']],
            explanation:
              'Strong obligation ("it is essential") can be expressed concisely with "must wear".',
            studySectionRef: 'A',
          },
          {
            id: 'b1-11-11',
            prompt: 'I advise you to book your train ticket early.',
            contextLeadIn: 'You ',
            contextEnding: ' your train ticket early.',
            keyWord: 'SHOULD',
            minWords: 2,
            maxWords: 3,
            acceptedAnswers: ['should book'],
            partialMatchClauses: [['should'], ['book']],
            explanation:
              'Use "should + base verb" ("should book") to give advice.',
            studySectionRef: 'C',
          },
          {
            id: 'b1-11-12',
            prompt: 'It would be a good idea for Mia to apologise to her friend.',
            contextLeadIn: 'Mia ',
            contextEnding: ' to her friend.',
            keyWord: 'OUGHT',
            minWords: 3,
            maxWords: 4,
            acceptedAnswers: ['ought to {apologise|apologize}'],
            partialMatchClauses: [['ought to'], ['to apologise', 'to apologize']],
            explanation:
              'Use "ought to + base verb" ("ought to apologise") to express what is a good idea or the right thing to do.',
            studySectionRef: 'C',
          },
        ],
      },
    ],
  },
];
