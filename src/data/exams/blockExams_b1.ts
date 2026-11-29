import type { BlockExam } from '../../types/workbook';

export const B1_BLOCK_EXAMS: BlockExam[] = [
  {
    id: 'block-b1-present-past',
    kind: 'block',
    level: 'B1',
    category: 'Present & Past Time',
    title: 'Present & Past Time — Block Consolidation Exam',
    subtitle:
      'Cumulative diagnostic test across Units 1–8 (Simple, Continuous, Used to, Present Perfect & Past Perfect)',
    recommendedMinutes: 30,
    passThresholdPercent: 65,
    coveredUnitIds: [
      'b1-01',
      'b1-02',
      'b1-03',
      'b1-04',
      'b1-05',
      'b1-06',
      'b1-07',
      'b1-08',
    ],
    groups: [
      {
        id: 'blk-b1-pp-g1',
        type: 'gap_fill',
        title: 'Part 1: Open Cloze & Guided Gap Fill',
        instructions:
          'Complete each sentence with the correct form of the verb(s) in brackets.',
        items: [
          {
            id: 'blk-b1-pp-1',
            prompt:
              'Be quiet for a moment — the mechanic {{blank}} to the strange noise in the engine.',
            hintWord: '(listen)',
            acceptedAnswers: ["{is|'s} listening"],
            explanation:
              'Listen is an active verb describing an action happening right now, so use the Present Continuous ("is listening").',
            studySectionRef: 'A',
            sourceUnitId: 'b1-01',
          },
          {
            id: 'blk-b1-pp-2',
            prompt:
              'During the storm last Tuesday, a fallen branch {{blank}} the kitchen window.',
            hintWord: '(break)',
            acceptedAnswers: ['broke'],
            explanation:
              '"Last Tuesday" refers to a finished past time, so use the irregular Past Simple form "broke".',
            studySectionRef: 'A',
            sourceUnitId: 'b1-02',
          },
          {
            id: 'blk-b1-pp-3',
            prompt:
              'While Tariq {{blank}} the soup on the stove, the smoke alarm suddenly went off.',
            hintWord: '(stir)',
            acceptedAnswers: ['was stirring'],
            explanation:
              'Use the Past Continuous ("was stirring") after "while" for the longer background action in progress when an event interrupted it.',
            studySectionRef: 'B',
            sourceUnitId: 'b1-03',
          },
          {
            id: 'blk-b1-pp-4',
            prompt:
              'We need to hurry up because the museum tour {{blank}}.',
            hintWord: '(already / start)',
            acceptedAnswers: ["{has|'s} already started"],
            explanation:
              'For recent news with "already" affecting the present situation, use the Present Perfect Simple with "already" between "has" and the past participle.',
            studySectionRef: 'B',
            sourceUnitId: 'b1-05',
          },
          {
            id: 'blk-b1-pp-5',
            prompt:
              'Nadia {{blank}} in this coastal town since she finished university six years ago.',
            hintWord: '(live)',
            acceptedAnswers: ["{has|'s} lived / {has|'s} been living"],
            explanation:
              '"Since she finished university" connects the past to the present, requiring the Present Perfect ("has lived" or "has been living").',
            studySectionRef: 'A',
            sourceUnitId: 'b1-06',
          },
          {
            id: 'blk-b1-pp-6',
            prompt:
              'When we reached the ticket booth, we realised that someone {{blank}} the last two seats.',
            hintWord: '(already / book)',
            acceptedAnswers: ["{had|'d} already booked"],
            explanation:
              'The seats were booked earlier than the moment we reached the booth, so use the Past Perfect ("had already booked").',
            studySectionRef: 'A',
            sourceUnitId: 'b1-08',
          },
        ],
      },
      {
        id: 'blk-b1-pp-g2',
        type: 'multiple_choice',
        title: 'Part 2: Tense & Meaning Selection',
        instructions: 'Choose the option that best completes each sentence.',
        items: [
          {
            id: 'blk-b1-pp-7',
            prompt:
              'I {{blank}} this backpack belongs to Elena because her initials are stitched on the pocket.',
            options: ['think', 'am thinking', 'thought', 'have thought'],
            acceptedAnswers: ['think'],
            explanation:
              'When "think" means "have an opinion", it functions as a state verb and takes the Present Simple, not the continuous.',
            studySectionRef: 'B',
            sourceUnitId: 'b1-01',
          },
          {
            id: 'blk-b1-pp-8',
            prompt:
              "{{blank}} the parcel to the reception desk before five o'clock yesterday?",
            options: [
              'Did the courier deliver',
              'Was the courier deliver',
              'Did the courier delivered',
              'Has the courier delivered',
            ],
            acceptedAnswers: ['Did the courier deliver'],
            explanation:
              'Past Simple questions with "yesterday" use "Did + subject + base verb" ("deliver").',
            studySectionRef: 'B',
            sourceUnitId: 'b1-02',
          },
          {
            id: 'blk-b1-pp-9',
            prompt:
              'I was cycling across the bridge {{blank}} my front tyre went flat.',
            options: ['when', 'while', 'during', 'until'],
            acceptedAnswers: ['when'],
            explanation:
              'Use "when" to introduce the sudden Past Simple event ("my front tyre went flat") that interrupted a Past Continuous action.',
            studySectionRef: 'B',
            sourceUnitId: 'b1-03',
          },
          {
            id: 'blk-b1-pp-10',
            prompt:
              'In her twenties, my aunt {{blank}} in a jazz band at weekend festivals.',
            options: [
              'used to sing',
              'uses to sing',
              'is used to singing',
              'was used to sing',
            ],
            acceptedAnswers: ['used to sing'],
            explanation:
              'Repeated past habits that are no longer true use "used to + base verb". There is no present form "uses to".',
            studySectionRef: 'A',
            sourceUnitId: 'b1-04',
          },
          {
            id: 'blk-b1-pp-11',
            prompt:
              'Your hands are covered in blue paint! {{blank}} the garden gate?',
            options: [
              'Have you been painting',
              'Do you paint',
              'Did you paint',
              'Had you painted',
            ],
            acceptedAnswers: ['Have you been painting'],
            explanation:
              'Visible present evidence (paint on hands) of a recent continuous activity calls for the Present Perfect Continuous.',
            studySectionRef: 'B',
            sourceUnitId: 'b1-07',
          },
          {
            id: 'blk-b1-pp-12',
            prompt:
              'After the guests {{blank}}, Liam washed all the dishes and turned off the lights.',
            options: ['had left', 'have left', 'were leaving', 'would leave'],
            acceptedAnswers: ['had left'],
            explanation:
              'Use the Past Perfect ("had left") after "after" to show the earlier completed past action before Liam washed the dishes.',
            studySectionRef: 'B',
            sourceUnitId: 'b1-08',
          },
        ],
      },
      {
        id: 'blk-b1-pp-g3',
        type: 'error_correction',
        title: 'Part 3: Error Identification & Correction',
        instructions:
          'Write OK if the sentence is grammatically correct. Otherwise, type the corrected phrase or the full corrected sentence.',
        items: [
          {
            id: 'blk-b1-pp-13',
            prompt:
              'My brother is seeming very relaxed after his week by the lake.',
            acceptedAnswers: [
              'seems',
              'My brother seems very relaxed after his week by the lake.',
            ],
            explanation:
              '"Seem" is a state verb and cannot be used in continuous forms; use the Present Simple "seems".',
            studySectionRef: 'B',
            sourceUnitId: 'b1-01',
          },
          {
            id: 'blk-b1-pp-14',
            prompt:
              "The bakery on the corner didn't opened on Sunday because of a power cut.",
            acceptedAnswers: [
              "didn't open / did not open",
              "The bakery on the corner {didn't|did not} open on Sunday because of a power cut.",
            ],
            explanation:
              'After "didn\'t", use the base form of the verb ("open"), not the "-ed" form.',
            studySectionRef: 'B',
            sourceUnitId: 'b1-02',
          },
          {
            id: 'blk-b1-pp-15',
            prompt:
              "Now that I work from home, I usually make fresh coffee around ten o'clock.",
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation:
              'This sentence is correct: present habits use the Present Simple with "usually", not "used to".',
            studySectionRef: 'B',
            sourceUnitId: 'b1-04',
          },
          {
            id: 'blk-b1-pp-16',
            prompt:
              "Sam isn't at his desk — he has been to the post office and will be back in twenty minutes.",
            acceptedAnswers: [
              "has gone / 's gone",
              "Sam isn't at his desk — he {has|'s} gone to the post office and will be back in twenty minutes.",
            ],
            explanation:
              'Because Sam has not returned yet, use "has gone" (not "has been", which means he went and came back).',
            studySectionRef: 'C',
            sourceUnitId: 'b1-05',
          },
          {
            id: 'blk-b1-pp-17',
            prompt:
              "We haven't heard from our cousins in Toronto since almost eight months.",
            acceptedAnswers: [
              'for',
              'for almost eight months',
              "We haven't heard from our cousins in Toronto for almost eight months.",
            ],
            explanation:
              '"Almost eight months" is a period of time rather than a starting point, so use "for" instead of "since".',
            studySectionRef: 'A',
            sourceUnitId: 'b1-06',
          },
          {
            id: 'blk-b1-pp-18',
            prompt:
              'How long have you been practising the cello? Your tone sounds much clearer now.',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation:
              'This sentence is correct: "How long have you been practising...?" accurately asks about the duration of an ongoing activity.',
            studySectionRef: 'A',
            sourceUnitId: 'b1-07',
          },
        ],
      },
      {
        id: 'blk-b1-pp-g4',
        type: 'key_word_transformation',
        title: 'Part 4: Key Word Transformation',
        instructions:
          'Complete the second sentence so that it has a similar meaning to the first sentence, using between 2 and 5 words including the word given. Do not change the word given.',
        items: [
          {
            id: 'blk-b1-pp-19',
            prompt:
              'During our walk through the forest, a deer ran across the path.',
            contextLeadIn: 'We ',
            contextEnding: ' the forest when a deer ran across the path.',
            keyWord: 'WALKING',
            minWords: 2,
            maxWords: 4,
            acceptedAnswers: ['were walking through'],
            partialMatchClauses: [['were walking'], ['walking through']],
            explanation:
              'Replace the noun phrase "During our walk through" with the Past Continuous "were walking through" before "when".',
            studySectionRef: 'A',
            sourceUnitId: 'b1-03',
          },
          {
            id: 'blk-b1-pp-20',
            prompt:
              "Ten years ago, trains stopped at this village station every hour, though they don't now.",
            contextLeadIn: 'Trains ',
            contextEnding:
              ' at this village station every hour ten years ago.',
            keyWord: 'STOP',
            minWords: 2,
            maxWords: 4,
            acceptedAnswers: ['used to stop'],
            partialMatchClauses: [['used to'], ['to stop']],
            explanation:
              'Use "used to stop" to express a regular past habit that no longer happens today.',
            studySectionRef: 'A',
            sourceUnitId: 'b1-04',
          },
          {
            id: 'blk-b1-pp-21',
            prompt:
              'This is the first time I have ever ridden a tandem bicycle.',
            contextLeadIn: '',
            contextEnding: ' a tandem bicycle before.',
            keyWord: 'NEVER',
            minWords: 3,
            maxWords: 5,
            acceptedAnswers: ["{I've|I have} never ridden"],
            partialMatchClauses: [["i've never", 'i have never'], ['never ridden']],
            explanation:
              'Transform "This is the first time I have ever..." into "I\'ve never ridden..." or "I have never ridden..." (4 words under standard exam word count).',
            studySectionRef: 'A',
            sourceUnitId: 'b1-05',
          },
          {
            id: 'blk-b1-pp-22',
            prompt:
              'Marco bought his electric scooter two years ago, and he still uses it.',
            contextLeadIn: 'Marco ',
            contextEnding: ' his electric scooter for two years.',
            keyWord: 'HAS',
            minWords: 2,
            maxWords: 4,
            acceptedAnswers: ['has {had|owned}'],
            partialMatchClauses: [['has'], ['had', 'owned']],
            explanation:
              'Express unfinished ownership continuing into the present with the Present Perfect Simple "has had" (or "has owned") + "for".',
            studySectionRef: 'A',
            sourceUnitId: 'b1-06',
          },
          {
            id: 'blk-b1-pp-23',
            prompt:
              'Clara started learning Japanese nine months ago, and she is still taking classes.',
            contextLeadIn: 'Clara ',
            contextEnding: ' Japanese for nine months.',
            keyWord: 'BEEN',
            minWords: 3,
            maxWords: 5,
            acceptedAnswers: ['has been {learning|studying}'],
            partialMatchClauses: [
              ['has been'],
              ['been learning', 'been studying'],
            ],
            explanation:
              'Use the Present Perfect Continuous ("has been learning" or "has been studying") for an ongoing activity lasting up to now.',
            studySectionRef: 'A',
            sourceUnitId: 'b1-07',
          },
          {
            id: 'blk-b1-pp-24',
            prompt:
              'First the ferry departed, and then we arrived at the harbour.',
            contextLeadIn: 'By the time we arrived at the harbour, the ferry ',
            contextEnding: '.',
            keyWord: 'ALREADY',
            minWords: 2,
            maxWords: 4,
            acceptedAnswers: ['had already {departed|left}'],
            partialMatchClauses: [
              ['had already'],
              ['already departed', 'already left'],
            ],
            explanation:
              'Use the Past Perfect with "already" ("had already departed" or "had already left") after "By the time + Past Simple".',
            studySectionRef: 'A',
            sourceUnitId: 'b1-08',
          },
        ],
      },
    ],
  },
  {
    id: 'block-b1-future',
    kind: 'block',
    level: 'B1',
    category: 'Future Reference',
    title: 'Future Reference — Block Consolidation Exam',
    subtitle:
      'Cumulative test across Units 9–10 (Plans, Arrangements, Predictions, Decisions & Timetables)',
    recommendedMinutes: 20,
    passThresholdPercent: 65,
    coveredUnitIds: ['b1-09', 'b1-10'],
    groups: [
      {
        id: 'blk-b1-fut-g1',
        type: 'gap_fill',
        title: 'Part 1: Open Cloze & Guided Gap Fill',
        instructions:
          'Complete each sentence with the most suitable future form of the verb(s) in brackets.',
        items: [
          {
            id: 'blk-b1-fut-1',
            prompt:
              "Everything is confirmed: we {{blank}} the wedding photographer at her studio at four o'clock tomorrow.",
            hintWord: '(meet)',
            acceptedAnswers: ["{are|'re} meeting"],
            explanation:
              'A confirmed appointment with a fixed time and place uses the Present Continuous ("are meeting").',
            studySectionRef: 'A',
            sourceUnitId: 'b1-09',
          },
          {
            id: 'blk-b1-fut-2',
            prompt:
              "I haven't booked the lessons yet, but I {{blank}} how to swim properly this summer.",
            hintWord: '(going / learn)',
            acceptedAnswers: ["{am|'m} going to learn"],
            explanation:
              'A personal intention that has not yet been arranged with others uses "be going to + infinitive".',
            studySectionRef: 'A',
            sourceUnitId: 'b1-09',
          },
          {
            id: 'blk-b1-fut-3',
            prompt:
              '"These suitcases look far too heavy for you." "Don\'t worry, I {{blank}} one upstairs for you."',
            hintWord: '(carry)',
            acceptedAnswers: ["{will|'ll} carry"],
            explanation:
              'An offer or decision made spontaneously at the moment of speaking uses "will" ("\'ll carry").',
            studySectionRef: 'A',
            sourceUnitId: 'b1-10',
          },
          {
            id: 'blk-b1-fut-4',
            prompt:
              'Check the departure board — the evening express to Edinburgh {{blank}} from Platform 4 at 18:45.',
            hintWord: '(leave)',
            acceptedAnswers: ['leaves'],
            explanation:
              'Public transport timetables and fixed official schedules take the Present Simple ("leaves").',
            studySectionRef: 'B',
            sourceUnitId: 'b1-10',
          },
        ],
      },
      {
        id: 'blk-b1-fut-g2',
        type: 'multiple_choice',
        title: 'Part 2: Future Form Selection',
        instructions: 'Choose the option that best completes each sentence.',
        items: [
          {
            id: 'blk-b1-fut-5',
            prompt:
              "Hannah can't join us for dinner on Friday because she {{blank}} her grandparents in Brighton.",
            options: [
              'is visiting',
              'will have visited',
              'visits',
              'used to visit',
            ],
            acceptedAnswers: ['is visiting'],
            explanation:
              'Use the Present Continuous ("is visiting") for an existing social arrangement on Friday.',
            studySectionRef: 'A',
            sourceUnitId: 'b1-09',
          },
          {
            id: 'blk-b1-fut-6',
            prompt:
              'Look at all those boxes in the hallway — {{blank}} your study this weekend?',
            options: [
              'are you going to tidy',
              'will you tidying',
              'do you going to tidy',
              'are you tidy',
            ],
            acceptedAnswers: ['are you going to tidy'],
            explanation:
              'Ask about someone\'s plan or intention with "Are you going to + base verb?".',
            studySectionRef: 'A',
            sourceUnitId: 'b1-09',
          },
          {
            id: 'blk-b1-fut-7',
            prompt:
              "Watch out! That cyclist isn't looking at the kerb — he {{blank}} into the rubbish bin!",
            options: [
              'is going to crash',
              'crashes',
              'will be crash',
              'is crashing',
            ],
            acceptedAnswers: ['is going to crash'],
            explanation:
              'Use "be going to" for an immediate prediction based on clear visible evidence right in front of you.',
            studySectionRef: 'A',
            sourceUnitId: 'b1-10',
          },
          {
            id: 'blk-b1-fut-8',
            prompt:
              "I'll text you the door code as soon as I {{blank}} at the apartment.",
            options: ['arrive', 'will arrive', 'am arriving', 'arrived'],
            acceptedAnswers: ['arrive'],
            explanation:
              'In a future time clause introduced by "as soon as", use the Present Simple ("arrive"), never "will".',
            studySectionRef: 'B',
            sourceUnitId: 'b1-10',
          },
        ],
      },
      {
        id: 'blk-b1-fut-g3',
        type: 'error_correction',
        title: 'Part 3: Error Identification & Correction',
        instructions:
          'Write OK if the sentence is grammatically correct. Otherwise, type the corrected phrase or the full corrected sentence.',
        items: [
          {
            id: 'blk-b1-fut-9',
            prompt:
              'We are having lunch with the new client at noon tomorrow; the table is already reserved.',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation:
              'This sentence is correct: the Present Continuous ("are having") is natural for a booked arrangement at noon tomorrow.',
            studySectionRef: 'A',
            sourceUnitId: 'b1-09',
          },
          {
            id: 'blk-b1-fut-10',
            prompt:
              'My cousin going to apply for a part-time job at the botanical gardens next month.',
            acceptedAnswers: [
              "is going to apply / 's going to apply",
              "My cousin {is|'s} going to apply for a part-time job at the botanical gardens next month.",
            ],
            explanation:
              'Always include the auxiliary verb "be" ("is going to apply") before "going to".',
            studySectionRef: 'A',
            sourceUnitId: 'b1-09',
          },
          {
            id: 'blk-b1-fut-11',
            prompt:
              'Please wait here until the receptionist will return from her lunch break.',
            acceptedAnswers: [
              'returns',
              'Please wait here until the receptionist returns from her lunch break.',
            ],
            explanation:
              'After future time conjunctions such as "until", use the Present Simple ("returns") instead of "will".',
            studySectionRef: 'B',
            sourceUnitId: 'b1-10',
          },
          {
            id: 'blk-b1-fut-12',
            prompt:
              "Don't worry about the broken mug — I will buying you a new one this afternoon.",
            acceptedAnswers: [
              "will buy / 'll buy",
              "Don't worry about the broken mug — I {will|'ll} buy you a new one this afternoon.",
            ],
            explanation:
              'Follow the modal "will" with the bare infinitive ("buy"), never an "-ing" form.',
            studySectionRef: 'A',
            sourceUnitId: 'b1-10',
          },
        ],
      },
      {
        id: 'blk-b1-fut-g4',
        type: 'key_word_transformation',
        title: 'Part 4: Key Word Transformation',
        instructions:
          'Complete the second sentence so that it has a similar meaning to the first sentence, using between 2 and 5 words including the word given. Do not change the word given.',
        items: [
          {
            id: 'blk-b1-fut-13',
            prompt:
              'Dr Patel has an appointment to see Maya at 10:30 on Thursday.',
            contextLeadIn: 'Maya ',
            contextEnding: ' Dr Patel at 10:30 on Thursday.',
            keyWord: 'SEEING',
            minWords: 2,
            maxWords: 3,
            acceptedAnswers: ['is seeing'],
            partialMatchClauses: [['is'], ['seeing']],
            explanation:
              'Express a fixed appointment on Thursday using the Present Continuous ("is seeing").',
            studySectionRef: 'A',
            sourceUnitId: 'b1-09',
          },
          {
            id: 'blk-b1-fut-14',
            prompt:
              'Our plan is to repaint the front porch before the autumn rain begins.',
            contextLeadIn: 'We ',
            contextEnding: ' the front porch before the autumn rain begins.',
            keyWord: 'GOING',
            minWords: 3,
            maxWords: 5,
            acceptedAnswers: ['are going to repaint'],
            partialMatchClauses: [['are going'], ['to repaint']],
            explanation:
              'Rewrite "Our plan is to..." as an intention with "We are going to repaint".',
            studySectionRef: 'A',
            sourceUnitId: 'b1-09',
          },
          {
            id: 'blk-b1-fut-15',
            prompt:
              'I promise not to mention your surprise party to anyone at the office.',
            contextLeadIn: 'I ',
            contextEnding:
              ' anyone at the office about your surprise party.',
            keyWord: 'TELL',
            minWords: 2,
            maxWords: 4,
            acceptedAnswers: ["{won't|will not} tell"],
            partialMatchClauses: [["won't", 'will not'], ['tell']],
            explanation:
              'Promises about the future use "will" or "won\'t" ("won\'t tell" / "will not tell").',
            studySectionRef: 'A',
            sourceUnitId: 'b1-10',
          },
          {
            id: 'blk-b1-fut-16',
            prompt:
              'Wait until the oven cools down, and then clean the glass door.',
            contextLeadIn: "Don't clean the glass door ",
            contextEnding: ' down.',
            keyWord: 'COOLS',
            minWords: 3,
            maxWords: 5,
            acceptedAnswers: ['until the oven cools'],
            partialMatchClauses: [['until the'], ['oven cools']],
            explanation:
              'Use "until" + Present Simple ("until the oven cools") in a future time clause.',
            studySectionRef: 'B',
            sourceUnitId: 'b1-10',
          },
        ],
      },
    ],
  },
  {
    id: 'block-b1-modals-cond-passive',
    kind: 'block',
    level: 'B1',
    category: 'Modals, Conditionals & Passive',
    title: 'Modals, Conditionals & Passive — Block Consolidation Exam',
    subtitle:
      'Cumulative test across Units 11–15 (Obligation, Ability/Possibility, Zero/First/Second Conditionals & Core Passive)',
    recommendedMinutes: 25,
    passThresholdPercent: 65,
    coveredUnitIds: ['b1-11', 'b1-12', 'b1-13', 'b1-14', 'b1-15'],
    groups: [
      {
        id: 'blk-b1-mcp-g1',
        type: 'gap_fill',
        title: 'Part 1: Open Cloze & Guided Gap Fill',
        instructions:
          'Complete each sentence with the correct modal, conditional, or passive form.',
        items: [
          {
            id: 'blk-b1-mcp-1',
            prompt:
              'Admission to the sculpture park is completely free on Tuesdays, so visitors {{blank}} buy a ticket.',
            hintWord: '(not / have to)',
            acceptedAnswers: ["{don't|do not} have to"],
            explanation:
              'When there is no obligation or necessity, use "don\'t have to" (not "mustn\'t").',
            studySectionRef: 'B',
            sourceUnitId: 'b1-11',
          },
          {
            id: 'blk-b1-mcp-2',
            prompt:
              'After six months of intensive physiotherapy, my grandmother was finally {{blank}} walk up the stairs again.',
            acceptedAnswers: ['able to'],
            explanation:
              'After "was", use "able to" ("was finally able to walk") for a specific past achievement.',
            studySectionRef: 'A',
            sourceUnitId: 'b1-12',
          },
          {
            id: 'blk-b1-mcp-3',
            prompt:
              'Unless the storm {{blank}} before midday, the ferry company will cancel the afternoon crossing.',
            hintWord: '(stop)',
            acceptedAnswers: ['stops'],
            explanation:
              '"Unless" means "if ... not" and is followed by an affirmative Present Simple verb ("stops") in a First Conditional sentence.',
            studySectionRef: 'B',
            sourceUnitId: 'b1-13',
          },
          {
            id: 'blk-b1-mcp-4',
            prompt:
              'If you won a year-long travel grant, which continent {{blank}} first?',
            hintWord: '(you / visit)',
            acceptedAnswers: ['would you visit'],
            explanation:
              'The Second Conditional question form after an "if + Past Simple" clause is "would + subject + base verb" ("would you visit").',
            studySectionRef: 'A',
            sourceUnitId: 'b1-14',
          },
          {
            id: 'blk-b1-mcp-5',
            prompt:
              'Hundreds of ancient silver coins {{blank}} under the floorboards of the old farmhouse last month.',
            hintWord: '(find)',
            acceptedAnswers: ['were found'],
            explanation:
              'The plural subject "Hundreds of ancient silver coins" and finished time "last month" require the Past Simple passive "were found".',
            studySectionRef: 'A',
            sourceUnitId: 'b1-15',
          },
        ],
      },
      {
        id: 'blk-b1-mcp-g2',
        type: 'multiple_choice',
        title: 'Part 2: Structure & Meaning Selection',
        instructions: 'Choose the option that best completes each sentence.',
        items: [
          {
            id: 'blk-b1-mcp-6',
            prompt:
              'Passengers {{blank}} lean out of the train windows while the carriage is moving; it is strictly forbidden.',
            options: ["mustn't", "don't have to", 'need', 'ought'],
            acceptedAnswers: ["mustn't"],
            explanation:
              'Use "mustn\'t" to express strong prohibition ("it is strictly forbidden").',
            studySectionRef: 'B',
            sourceUnitId: 'b1-11',
          },
          {
            id: 'blk-b1-mcp-7',
            prompt:
              'The office lights are off and the reception desk is empty — everyone {{blank}} be at the team lunch.',
            options: ['must', "can't", 'is able', 'ought'],
            acceptedAnswers: ['must'],
            explanation:
              'Use "must" to express logical certainty based on strong present evidence.',
            studySectionRef: 'B',
            sourceUnitId: 'b1-12',
          },
          {
            id: 'blk-b1-mcp-8',
            prompt:
              'If you heat olive oil too much, it {{blank}} to smoke and loses its flavour.',
            options: ['starts', 'started', 'would start', 'is starting'],
            acceptedAnswers: ['starts'],
            explanation:
              'Zero Conditional general truths and scientific facts use Present Simple in both clauses ("starts").',
            studySectionRef: 'A',
            sourceUnitId: 'b1-13',
          },
          {
            id: 'blk-b1-mcp-9',
            prompt:
              'If I {{blank}} nearer to the botanical gardens, I would go for a morning run there every day.',
            options: ['lived', 'live', 'would live', 'am living'],
            acceptedAnswers: ['lived'],
            explanation:
              'The Second Conditional uses the Past Simple ("lived") in the if-clause to describe an imaginary present situation.',
            studySectionRef: 'A',
            sourceUnitId: 'b1-14',
          },
          {
            id: 'blk-b1-mcp-10',
            prompt:
              'All the organic vegetables on this stall {{blank}} on a family farm twenty kilometres away.',
            options: ['are grown', 'grow', 'are growing', 'were grow'],
            acceptedAnswers: ['are grown'],
            explanation:
              'Vegetables receive the action of growing, so use the Present Simple passive ("are grown").',
            studySectionRef: 'A',
            sourceUnitId: 'b1-15',
          },
        ],
      },
      {
        id: 'blk-b1-mcp-g3',
        type: 'error_correction',
        title: 'Part 3: Error Identification & Correction',
        instructions:
          'Write OK if the sentence is grammatically correct. Otherwise, type the corrected phrase or the full corrected sentence.',
        items: [
          {
            id: 'blk-b1-mcp-11',
            prompt:
              "You shouldn't to drink so much strong coffee late in the evening.",
            acceptedAnswers: [
              "shouldn't drink / should not drink",
              "You {shouldn't|should not} drink so much strong coffee late in the evening.",
            ],
            explanation:
              'Modal verbs like "should" and "shouldn\'t" take the bare infinitive without "to" ("shouldn\'t drink").',
            studySectionRef: 'C',
            sourceUnitId: 'b1-11',
          },
          {
            id: 'blk-b1-mcp-12',
            prompt:
              'Take an umbrella with you because it might rain later this afternoon.',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation:
              'This sentence is correct: "might rain" accurately expresses a present or future possibility.',
            studySectionRef: 'B',
            sourceUnitId: 'b1-12',
          },
          {
            id: 'blk-b1-mcp-13',
            prompt:
              "If the bakery won't have any sourdough loaves left, we'll buy a baguette instead.",
            acceptedAnswers: [
              "doesn't have / does not have",
              "If the bakery {doesn't|does not} have any sourdough loaves left, we'll buy a baguette instead.",
              "If the bakery {doesn't|does not} have any sourdough loaves left, we will buy a baguette instead.",
            ],
            explanation:
              'In a First Conditional if-clause, use the Present Simple ("doesn\'t have") rather than "won\'t".',
            studySectionRef: 'A',
            sourceUnitId: 'b1-13',
          },
          {
            id: 'blk-b1-mcp-14',
            prompt:
              "If I were you, I wouldn't lend my camera to someone I barely know.",
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation:
              'This sentence is correct: "If I were you, I wouldn\'t..." is the standard Second Conditional pattern for giving advice.',
            studySectionRef: 'B',
            sourceUnitId: 'b1-14',
          },
          {
            id: 'blk-b1-mcp-15',
            prompt:
              'The town library was designing by a local architect in 1964.',
            acceptedAnswers: [
              'was designed',
              'The town library was designed by a local architect in 1964.',
            ],
            explanation:
              'Passive sentences require "be + past participle" ("was designed"), not the "-ing" participle.',
            studySectionRef: 'A',
            sourceUnitId: 'b1-15',
          },
        ],
      },
      {
        id: 'blk-b1-mcp-g4',
        type: 'key_word_transformation',
        title: 'Part 4: Key Word Transformation',
        instructions:
          'Complete the second sentence so that it has a similar meaning to the first sentence, using between 2 and 5 words including the word given. Do not change the word given.',
        items: [
          {
            id: 'blk-b1-mcp-16',
            prompt:
              "It isn't necessary for guests to bring their own towels to the sports club.",
            contextLeadIn: 'Guests ',
            contextEnding: ' bring their own towels to the sports club.',
            keyWord: 'HAVE',
            minWords: 3,
            maxWords: 5,
            acceptedAnswers: ["{don't|do not} have to"],
            partialMatchClauses: [["don't", 'do not'], ['have to']],
            explanation:
              'Express lack of necessity ("isn\'t necessary") with "don\'t have to" or "do not have to".',
            studySectionRef: 'B',
            sourceUnitId: 'b1-11',
          },
          {
            id: 'blk-b1-mcp-17',
            prompt:
              'Perhaps Lucia is stuck in traffic on the ring road.',
            contextLeadIn: 'Lucia ',
            contextEnding: ' stuck in traffic on the ring road.',
            keyWord: 'MIGHT',
            minWords: 2,
            maxWords: 4,
            acceptedAnswers: ['might be'],
            partialMatchClauses: [['might'], ['be']],
            explanation:
              'Use "might be" to express present possibility ("Perhaps Lucia is...").',
            studySectionRef: 'B',
            sourceUnitId: 'b1-12',
          },
          {
            id: 'blk-b1-mcp-18',
            prompt:
              "If we don't leave before seven, we will miss the sunrise from the ridge.",
            contextLeadIn: '',
            contextEnding:
              ' before seven, we will miss the sunrise from the ridge.',
            keyWord: 'UNLESS',
            minWords: 2,
            maxWords: 4,
            acceptedAnswers: ['Unless we leave'],
            partialMatchClauses: [['unless we'], ['we leave']],
            explanation:
              'Replace "If we don\'t leave" with "Unless we leave" (affirmative verb after "unless").',
            studySectionRef: 'B',
            sourceUnitId: 'b1-13',
          },
          {
            id: 'blk-b1-mcp-19',
            prompt:
              'I think you should check the train times before booking the hotel.',
            contextLeadIn: 'If ',
            contextEnding:
              ', I would check the train times before booking the hotel.',
            keyWord: 'WERE',
            minWords: 2,
            maxWords: 4,
            acceptedAnswers: ['I were you'],
            partialMatchClauses: [['i were'], ['were you']],
            explanation:
              'Give hypothetical advice using the fixed Second Conditional opening "If I were you".',
            studySectionRef: 'B',
            sourceUnitId: 'b1-14',
          },
          {
            id: 'blk-b1-mcp-20',
            prompt:
              "Someone stole my cousin's folding bicycle outside the chemist's yesterday.",
            contextLeadIn: "My cousin's folding bicycle ",
            contextEnding: " outside the chemist's yesterday.",
            keyWord: 'STOLEN',
            minWords: 2,
            maxWords: 4,
            acceptedAnswers: ['was stolen'],
            partialMatchClauses: [['was'], ['stolen']],
            explanation:
              'Rewrite the active Past Simple sentence in the Past Simple passive: "was stolen" (omitting the unknown agent "someone").',
            studySectionRef: 'B',
            sourceUnitId: 'b1-15',
          },
        ],
      },
    ],
  },
  {
    id: 'block-b1-nouns-adj-clauses',
    kind: 'block',
    level: 'B1',
    category: 'Nouns, Adjectives & Clauses',
    title: 'Nouns, Adjectives & Clauses — Block Consolidation Exam',
    subtitle:
      'Cumulative test across Units 16–22 (Comparatives, Degree Modifiers, Quantifiers, Relatives, Verb Patterns, Indirect Questions & Reported Speech)',
    recommendedMinutes: 30,
    passThresholdPercent: 65,
    coveredUnitIds: [
      'b1-16',
      'b1-17',
      'b1-18',
      'b1-19',
      'b1-20',
      'b1-21',
      'b1-22',
    ],
    groups: [
      {
        id: 'blk-b1-nac-g1',
        type: 'gap_fill',
        title: 'Part 1: Open Cloze & Guided Gap Fill',
        instructions:
          'Complete each sentence with the most accurate word or phrase.',
        items: [
          {
            id: 'blk-b1-nac-1',
            prompt:
              'Cycling along the canal path is {{blank}} than riding on the main road during rush hour.',
            hintWord: '(much / safe)',
            acceptedAnswers: ['much safer'],
            explanation:
              'Use "much" to show a big difference before the short comparative adjective "safer".',
            studySectionRef: 'A',
            sourceUnitId: 'b1-16',
          },
          {
            id: 'blk-b1-nac-2',
            prompt:
              'It was {{blank}} a noisy restaurant that we could barely hear each other speak.',
            acceptedAnswers: ['such'],
            explanation:
              'Use "such" before "a/an + adjective + singular countable noun" ("such a noisy restaurant").',
            studySectionRef: 'A',
            sourceUnitId: 'b1-17',
          },
          {
            id: 'blk-b1-nac-3',
            prompt:
              'We only have {{blank}} olive oil left in the bottle — just enough to fry the onions.',
            acceptedAnswers: ['a little'],
            explanation:
              '"Olive oil" is uncountable, and "just enough" indicates a small positive amount, so use "a little".',
            studySectionRef: 'B',
            sourceUnitId: 'b1-18',
          },
          {
            id: 'blk-b1-nac-4',
            prompt:
              'Do you remember the name of the town {{blank}} your grandfather opened his first bookshop?',
            acceptedAnswers: ['where'],
            explanation:
              'Use the relative adverb "where" to refer to a place where an action happened ("in that town").',
            studySectionRef: 'A',
            sourceUnitId: 'b1-19',
          },
          {
            id: 'blk-b1-nac-5',
            prompt:
              "Would you mind {{blank}} the studio window for a few minutes? It's getting quite warm in here.",
            hintWord: '(open)',
            acceptedAnswers: ['opening'],
            explanation:
              'The verb "mind" is always followed by the "-ing" form ("mind opening").',
            studySectionRef: 'A',
            sourceUnitId: 'b1-20',
          },
          {
            id: 'blk-b1-nac-6',
            prompt:
              "You've already sent the confirmation email to the hotel, {{blank}}?",
            acceptedAnswers: ["haven't you"],
            explanation:
              'A positive Present Perfect statement ("You\'ve already sent...") takes the negative question tag "haven\'t you?".',
            studySectionRef: 'B',
            sourceUnitId: 'b1-21',
          },
        ],
      },
      {
        id: 'blk-b1-nac-g2',
        type: 'multiple_choice',
        title: 'Part 2: Grammar & Pattern Selection',
        instructions: 'Choose the option that best completes each sentence.',
        items: [
          {
            id: 'blk-b1-nac-7',
            prompt:
              'According to the local guide, this is {{blank}} wooden church in the entire region.',
            options: ['the oldest', 'the older', 'oldest', 'most old'],
            acceptedAnswers: ['the oldest'],
            explanation:
              'One-syllable superlatives take "the + -est" ("the oldest") and are followed by "in" for places.',
            studySectionRef: 'A',
            sourceUnitId: 'b1-16',
          },
          {
            id: 'blk-b1-nac-8',
            prompt:
              'My sister works as {{blank}} environmental engineer for a renewable energy firm.',
            options: ['an', 'a', 'the', 'any'],
            acceptedAnswers: ['an'],
            explanation:
              'Use the indefinite article "an" before a job title starting with a vowel sound ("environmental").',
            studySectionRef: 'C',
            sourceUnitId: 'b1-18',
          },
          {
            id: 'blk-b1-nac-9',
            prompt:
              'The sports centre {{blank}} opened last autumn now offers climbing lessons for teenagers.',
            options: ['which', 'where', 'who', 'whose'],
            acceptedAnswers: ['which'],
            explanation:
              'Because "The sports centre" is the subject of the verb "opened" (not a location adverbial), use "which" (or "that"), not "where".',
            studySectionRef: 'A',
            sourceUnitId: 'b1-19',
          },
          {
            id: 'blk-b1-nac-10',
            prompt:
              'After driving for three hours, we stopped {{blank}} some petrol and stretch our legs.',
            options: ['to get', 'getting', 'get', 'for get'],
            acceptedAnswers: ['to get'],
            explanation:
              'Use "stop + to infinitive" ("stopped to get") when stopping one activity in order to do another.',
            studySectionRef: 'C',
            sourceUnitId: 'b1-20',
          },
          {
            id: 'blk-b1-nac-11',
            prompt:
              'Nora {{blank}} us that she was planning to volunteer at the animal shelter.',
            options: ['told', 'said', 'spoke', 'explained'],
            acceptedAnswers: ['told'],
            explanation:
              'When reporting directly to a person object ("us"), use "told" ("told us that..."), not "said".',
            studySectionRef: 'A',
            sourceUnitId: 'b1-22',
          },
        ],
      },
      {
        id: 'blk-b1-nac-g3',
        type: 'error_correction',
        title: 'Part 3: Error Identification & Correction',
        instructions:
          'Write OK if the sentence is grammatically correct. Otherwise, type the corrected phrase or the full corrected sentence.',
        items: [
          {
            id: 'blk-b1-nac-12',
            prompt:
              "The suitcase isn't enough big to fit all my winter boots and coats.",
            acceptedAnswers: [
              'big enough',
              "The suitcase {isn't|is not} big enough to fit all my winter boots and coats.",
            ],
            explanation:
              '"Enough" always comes after an adjective or adverb ("big enough"), not before it.',
            studySectionRef: 'B',
            sourceUnitId: 'b1-17',
          },
          {
            id: 'blk-b1-nac-13',
            prompt:
              'How much suitcases are we allowed to check in on this flight?',
            acceptedAnswers: [
              'many / How many',
              'How many suitcases are we allowed to check in on this flight?',
            ],
            explanation:
              '"Suitcases" is a plural countable noun, so use "How many" instead of "How much".',
            studySectionRef: 'A',
            sourceUnitId: 'b1-18',
          },
          {
            id: 'blk-b1-nac-14',
            prompt:
              'The scarf that my aunt knitted it for me has kept me warm all winter.',
            acceptedAnswers: [
              'knitted / that my aunt knitted',
              'The scarf that my aunt knitted for me has kept me warm all winter.',
            ],
            explanation:
              'Do not repeat the object with "it" inside a relative clause; "that" already represents "the scarf".',
            studySectionRef: 'B',
            sourceUnitId: 'b1-19',
          },
          {
            id: 'blk-b1-nac-15',
            prompt:
              'Could you tell me what time the botanical gardens close on Sundays?',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation:
              'This sentence is correct: the indirect question uses statement word order ("what time the botanical gardens close") without "do".',
            studySectionRef: 'A',
            sourceUnitId: 'b1-21',
          },
          {
            id: 'blk-b1-nac-16',
            prompt:
              'The ticket inspector asked me where was I travelling that morning.',
            acceptedAnswers: [
              'where I was travelling / I was travelling',
              'The ticket inspector asked me where I was travelling that morning.',
            ],
            explanation:
              'Reported questions use statement word order (subject before verb): "where I was travelling".',
            studySectionRef: 'B',
            sourceUnitId: 'b1-22',
          },
        ],
      },
      {
        id: 'blk-b1-nac-g4',
        type: 'key_word_transformation',
        title: 'Part 4: Key Word Transformation',
        instructions:
          'Complete the second sentence so that it has a similar meaning to the first sentence, using between 2 and 5 words including the word given. Do not change the word given.',
        items: [
          {
            id: 'blk-b1-nac-17',
            prompt:
              'The riverside café is quieter than the café in the main square.',
            contextLeadIn: 'The café in the main square ',
            contextEnding: ' the riverside café.',
            keyWord: 'AS',
            minWords: 4,
            maxWords: 5,
            acceptedAnswers: ["{isn't|is not} as quiet as"],
            partialMatchClauses: [
              ["isn't as", 'is not as'],
              ['quiet as'],
            ],
            explanation:
              'Express an unequal comparison using "isn\'t as quiet as" or "is not as quiet as" (5 words under standard exam word count).',
            studySectionRef: 'B',
            sourceUnitId: 'b1-16',
          },
          {
            id: 'blk-b1-nac-18',
            prompt:
              'The water in the outdoor pool is too cold for us to swim today.',
            contextLeadIn: 'The water in the outdoor pool ',
            contextEnding: ' for us to swim today.',
            keyWord: 'ENOUGH',
            minWords: 3,
            maxWords: 5,
            acceptedAnswers: ["{isn't|is not} warm enough"],
            partialMatchClauses: [
              ["isn't", 'is not'],
              ['warm enough'],
            ],
            explanation:
              'Rewrite "too cold" using the opposite adjective before "enough": "isn\'t warm enough" or "is not warm enough".',
            studySectionRef: 'B',
            sourceUnitId: 'b1-17',
          },
          {
            id: 'blk-b1-nac-19',
            prompt:
              'Leo said, "Why don\'t we take the coastal path back to the village?"',
            contextLeadIn: 'Leo ',
            contextEnding: ' the coastal path back to the village.',
            keyWord: 'SUGGESTED',
            minWords: 2,
            maxWords: 4,
            acceptedAnswers: ['suggested taking'],
            partialMatchClauses: [['suggested'], ['taking']],
            explanation:
              'The verb "suggest" is followed by an "-ing" form ("suggested taking"), not "to take".',
            studySectionRef: 'A',
            sourceUnitId: 'b1-20',
          },
          {
            id: 'blk-b1-nac-20',
            prompt: 'Does the night pharmacy stay open after midnight?',
            contextLeadIn: 'Do you know ',
            contextEnding: ' open after midnight?',
            keyWord: 'IF',
            minWords: 4,
            maxWords: 5,
            acceptedAnswers: ['if the night pharmacy stays'],
            partialMatchClauses: [['if the'], ['pharmacy stays']],
            explanation:
              'Indirect yes/no questions use "if" followed by statement word order without "does": "if the night pharmacy stays".',
            studySectionRef: 'A',
            sourceUnitId: 'b1-21',
          },
          {
            id: 'blk-b1-nac-21',
            prompt:
              '"I won\'t forget to water your houseplants," Ben told me.',
            contextLeadIn: 'Ben promised me that ',
            contextEnding: ' to water my houseplants.',
            keyWord: 'FORGET',
            minWords: 3,
            maxWords: 5,
            acceptedAnswers: ["he {wouldn't|would not} forget"],
            partialMatchClauses: [
              ["he wouldn't", 'he would not'],
              ['forget'],
            ],
            explanation:
              'Shift "I won\'t forget" back to "he wouldn\'t forget" (or "he would not forget") in reported speech.',
            studySectionRef: 'A',
            sourceUnitId: 'b1-22',
          },
        ],
      },
    ],
  },
];
