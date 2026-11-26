import type { WorkbookUnit } from '../../types/workbook';

export const B1_UNITS: WorkbookUnit[] = [
  {
    id: 'b1-u01',
    unitNumber: 1,
    level: 'B1',
    category: 'Tenses & Aspect',
    title: 'Present Perfect Simple vs Continuous & Past Simple',
    subtitle: 'Connecting past events to the present, unfinished actions, and finished past time',
    estimatedMinutes: 18,
    studySections: [
      {
        id: 'A',
        title: 'Present Perfect Simple vs Past Simple',
        explanation: [
          'Use the Past Simple (verb + -ed / irregular past) for completed actions at a finished, specific time in the past (e.g., yesterday, in 2022, two weeks ago, when I was at school).',
          'Use the Present Perfect Simple (have/has + past participle) when an action happened at an unspecified time before now, describes life experience (ever/never), or has a clear result in the present.',
        ],
        examples: [
          {
            english: 'I lost my wallet on the train yesterday.',
            note: 'Finished time expression ("yesterday") → Past Simple.',
            wrong: 'I have lost my wallet on the train yesterday.',
          },
          {
            english: "I've lost my wallet! Could you help me look under the seats?",
            note: 'Present result (I do not have my wallet now) → Present Perfect Simple.',
          },
          {
            english: 'When did you move to Edinburgh?',
            note: 'Questions with "When...?" ask about a finished time → Past Simple.',
            wrong: 'When have you moved to Edinburgh?',
          },
        ],
        comparisonTable: {
          headers: ['Present Perfect Simple', 'Past Simple'],
          rows: [
            ['Time is unspecified or continues up to now', 'Time is finished and stated or understood'],
            ['Used with ever, never, just, already, yet', 'Used with yesterday, ago, last week, in 2019'],
            ['Asks "How long have you lived here?" (still true)', 'Asks "When did you arrive?" / "How long did you stay?"'],
            ['Focuses on present relevance or result', 'Places the event firmly in the past'],
          ],
        },
        pitfallNote:
          'Never combine the Present Perfect with a finished past time marker such as yesterday, last night, in 2021, or three days ago.',
      },
      {
        id: 'B',
        title: 'Present Perfect Simple vs Present Perfect Continuous',
        explanation: [
          'Use the Present Perfect Continuous (have/has been + -ing) to emphasise an ongoing activity, its duration (how long?), or a recently stopped activity that has visible evidence right now.',
          'Use the Present Perfect Simple (have/has + past participle) to emphasise completion, achievement, or quantity (how many? / how much?).',
        ],
        examples: [
          {
            english: "I've been painting the hallway all morning, so my arms ache.",
            note: 'Focuses on the activity and its duration / visible effect.',
          },
          {
            english: "I've painted two walls already, and only one is left.",
            note: 'Focuses on the completed quantity ("two walls").',
            wrong: "I've been painting two walls already.",
          },
          {
            english: "We've known our neighbours for nearly ten years.",
            note: 'State verbs (know, own, believe, like, be) take the Simple form.',
            wrong: "We've been knowing our neighbours for nearly ten years.",
          },
        ],
        comparisonTable: {
          headers: ['Present Perfect Simple', 'Present Perfect Continuous'],
          rows: [
            ['Focus on result / finished achievement', 'Focus on ongoing activity / process'],
            ['Answers "How many?" or "How much?"', 'Answers "How long?"'],
            ['Required for state verbs (know, own, have)', 'Used with dynamic action verbs (wait, work, rain)'],
          ],
        },
        pitfallNote:
          'State verbs such as know, understand, own, love, and belong are not used in continuous tenses, even with for or since.',
      },
      {
        id: 'C',
        title: 'Time Markers (for, since, already, yet, just) & been vs gone',
        explanation: [
          'Use "for" with a length of time (for twenty minutes, for six years) and "since" with a starting point in time (since Monday, since 2019, since we met).',
          'Use "just" (a very short time ago) and "already" (earlier than expected) before the past participle; use "yet" at the end of negatives and questions. Use "has been to" when someone visited and returned, and "has gone to" when they are still there or on the way.',
        ],
        examples: [
          {
            english: 'They have lived in this flat since 2020.',
            note: 'Action started in the past and continues now → Present Perfect + since.',
            wrong: 'They live in this flat since 2020.',
          },
          {
            english: "Maya isn't at her desk—she's gone to the post office.",
            note: 'She has not returned yet → has gone to.',
          },
          {
            english: "Have you finished reading the report yet?",
            note: '"Yet" goes at the end of questions and negative statements.',
          },
        ],
        pitfallNote:
          'Do not use the Present Simple (e.g., "I live here since 2020") for a situation that began in the past and continues to the present; English requires the Present Perfect.',
      },
    ],
    exerciseGroups: [
      {
        id: '1.1',
        type: 'gap_fill',
        title: 'Choose the right tense in context',
        instructions:
          'Complete each sentence using the Present Perfect Simple, Present Perfect Continuous, or Past Simple of the verb in brackets.',
        items: [
          {
            id: 'b1-u01-1',
            prompt: 'Look at your muddy boots! What {{blank}} in the garden all morning?',
            hintWord: '(you / do)',
            acceptedAnswers: ['have you been doing'],
            explanation:
              'Visible present evidence ("muddy boots") and duration ("all morning") call for the Present Perfect Continuous.',
            studySectionRef: 'B',
          },
          {
            id: 'b1-u01-2',
            prompt: "My sister {{blank}} to Lisbon for a conference; she won't be back until Thursday.",
            hintWord: '(go)',
            acceptedAnswers: ['has gone', "'s gone"],
            explanation:
              'Because she is still away and has not returned yet, we use "has gone" (rather than "has been").',
            studySectionRef: 'C',
          },
          {
            id: 'b1-u01-3',
            prompt: "I {{blank}} my keys on the kitchen table before leaving, but now they aren't there.",
            hintWord: '(leave)',
            acceptedAnswers: ['left'],
            explanation:
              'Leaving the keys happened at a finished moment in the past ("before leaving"), so use the Past Simple.',
            studySectionRef: 'A',
          },
          {
            id: 'b1-u01-4',
            prompt: "Marco {{blank}} over forty emails since nine o'clock, and he still has ten more to answer.",
            hintWord: '(write)',
            acceptedAnswers: ['has written', "'s written"],
            explanation:
              'When stating how many things have been completed ("over forty emails"), use the Present Perfect Simple.',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '1.2',
        type: 'multiple_choice',
        title: 'Select the accurate form or time word',
        instructions: 'Choose the option that best completes each sentence.',
        items: [
          {
            id: 'b1-u01-5',
            prompt: 'When {{blank}} your first bicycle?',
            options: ['did you get', 'have you got', 'have you been getting', 'were you getting'],
            acceptedAnswers: ['did you get'],
            explanation:
              'Questions starting with "When...?" ask about a specific finished time in the past and take the Past Simple.',
            studySectionRef: 'A',
          },
          {
            id: 'b1-u01-6',
            prompt: 'We have been waiting for the airport shuttle {{blank}} nearly forty-five minutes.',
            options: ['for', 'since', 'ago', 'during'],
            acceptedAnswers: ['for'],
            explanation:
              'Use "for" before a period of time ("nearly forty-five minutes"); "since" is used with a starting point.',
            studySectionRef: 'C',
          },
          {
            id: 'b1-u01-7',
            prompt: "Don't worry about booking the train tickets—I've {{blank}} bought them online.",
            options: ['already', 'yet', 'still', 'ever'],
            acceptedAnswers: ['already'],
            explanation:
              'Use "already" in affirmative Present Perfect sentences to show something happened sooner than expected.',
            studySectionRef: 'C',
          },
          {
            id: 'b1-u01-8',
            prompt: "Sorry I'm out of breath. I {{blank}} up the hill from the station.",
            options: ['have been running', 'have run', 'was running', 'run'],
            acceptedAnswers: ['have been running'],
            explanation:
              'The Present Perfect Continuous explains a present physical state ("out of breath") caused by a recent continuous activity.',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '1.3',
        type: 'error_correction',
        title: 'Spot and fix the tense error',
        instructions:
          'Write OK if the sentence is grammatically correct. Otherwise, type the corrected phrase or the full corrected sentence.',
        items: [
          {
            id: 'b1-u01-9',
            prompt: 'Have you ever been to the Science Museum in London?',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation:
              'This sentence is correct: Present Perfect Simple with "ever" asks about life experience, and "been to" means visited.',
            studySectionRef: 'A',
          },
          {
            id: 'b1-u01-10',
            prompt: 'I have met my cousin at the café yesterday afternoon.',
            acceptedAnswers: ['met', 'I met my cousin at the café yesterday afternoon.'],
            explanation:
              '"Yesterday afternoon" is a finished past time expression, so the Past Simple ("met") is required instead of the Present Perfect.',
            studySectionRef: 'A',
          },
          {
            id: 'b1-u01-11',
            prompt: 'Clara has been knowing her neighbour since they were at primary school.',
            acceptedAnswers: [
              'has known',
              'Clara has known her neighbour since they were at primary school.',
            ],
            explanation:
              '"Know" is a state verb and cannot be used in the continuous form; use the Present Perfect Simple ("has known").',
            studySectionRef: 'B',
          },
          {
            id: 'b1-u01-12',
            prompt: 'They are living in Manchester since 2020 and love the city.',
            acceptedAnswers: [
              'have lived / have been living',
              'They {have lived|have been living} in Manchester since 2020 and love the city.',
            ],
            explanation:
              'An unfinished state or action starting in 2020 and continuing until now requires the Present Perfect ("have lived" or "have been living"), not the Present Continuous.',
            studySectionRef: 'C',
          },
        ],
      },
      {
        id: '1.4',
        type: 'key_word_transformation',
        title: 'Key Word Transformation',
        instructions:
          'Complete the second sentence so that it has a similar meaning to the first sentence, using between 2 and 5 words including the word given. Do not change the word given.',
        items: [
          {
            id: 'b1-u01-13',
            prompt: 'It started raining two hours ago and it is still raining.',
            contextLeadIn: 'It ',
            contextEnding: ' two hours.',
            keyWord: 'FOR',
            minWords: 3,
            maxWords: 5,
            acceptedAnswers: ['has been raining for'],
            partialMatchClauses: [['has been raining'], ['raining for']],
            explanation:
              'Use the Present Perfect Continuous ("has been raining") with "for" to describe an action that started in the past and is still continuing.',
            studySectionRef: 'B',
          },
          {
            id: 'b1-u01-14',
            prompt: "Paul hasn't visited Madrid before.",
            contextLeadIn: 'Paul ',
            contextEnding: ' Madrid before.',
            keyWord: 'NEVER',
            minWords: 2,
            maxWords: 4,
            acceptedAnswers: ['has never visited', "has never been to"],
            partialMatchClauses: [['has never'], ['never visited', 'never been to']],
            explanation:
              'Negative life experience ("hasn\'t visited ... before") can be expressed with "has never visited" (or "has never been to").',
            studySectionRef: 'A',
          },
          {
            id: 'b1-u01-15',
            prompt: 'I last spoke to Priya in October.',
            contextLeadIn: "I haven't ",
            contextEnding: ' October.',
            keyWord: 'SINCE',
            minWords: 3,
            maxWords: 5,
            acceptedAnswers: ['spoken to Priya since'],
            partialMatchClauses: [['spoken to Priya'], ['Priya since']],
            explanation:
              '"Last + Past Simple + in [month]" transforms into "haven\'t + past participle + since [month]".',
            studySectionRef: 'C',
          },
          {
            id: 'b1-u01-16',
            prompt: 'How long ago did you buy that laptop?',
            contextLeadIn: 'How long ',
            contextEnding: ' that laptop?',
            keyWord: 'HAD',
            minWords: 2,
            maxWords: 4,
            acceptedAnswers: ['have you had'],
            partialMatchClauses: [['have you'], ['you had']],
            explanation:
              'Use the Present Perfect Simple ("have you had") with "How long...?" because "have" (meaning possess) is a state verb.',
            studySectionRef: 'B',
          },
        ],
      },
    ],
  },
  {
    id: 'b1-u02',
    unitNumber: 2,
    level: 'B1',
    category: 'Narrative & Habits',
    title: 'Narrative Tenses & Past Habits',
    subtitle: 'Telling stories in the past and contrasting used to, would, and be/get used to',
    estimatedMinutes: 18,
    studySections: [
      {
        id: 'A',
        title: 'Past Simple, Past Continuous & Past Perfect in Stories',
        explanation: [
          'When telling a story, use the Past Simple for the main sequence of completed events, the Past Continuous (was/were + -ing) for background scenes or longer actions interrupted by another event, and the Past Perfect (had + past participle) for an earlier event that happened before the main past time.',
          'Often two clauses combine: "While we were driving home (background), a deer ran across the road (interruption)."',
        ],
        examples: [
          {
            english: 'When I reached the cinema, the film had already started.',
            note: 'The film started earlier than my arrival → Past Perfect.',
          },
          {
            english: 'She was cooking dinner when the lights suddenly went out.',
            note: 'Action in progress interrupted by a shorter past event.',
            wrong: 'She cooked dinner when the lights suddenly went out.',
          },
          {
            english: 'He grabbed his coat, opened the door, and ran outside.',
            note: 'Actions happening one after another in order → all Past Simple.',
          },
        ],
        comparisonTable: {
          headers: ['Narrative Tense', 'Role in a Story'],
          rows: [
            ['Past Simple (walked)', 'Main actions happening in chronological order'],
            ['Past Continuous (was walking)', 'Background atmosphere or action in progress at a past moment'],
            ['Past Perfect (had walked)', 'Flashback to an earlier action completed before another past event'],
          ],
        },
        pitfallNote:
          'Do not use the Past Perfect for every past event; use it only when you look back from one past moment to something that happened earlier.',
      },
      {
        id: 'B',
        title: 'Past Habits and States: used to vs would',
        explanation: [
          'Use "used to + base verb" for both repeated past actions and past states (situations, feelings, ownership) that are no longer true today.',
          'Use "would + base verb" only for repeated past actions in a clearly established past time frame (often nostalgic memories). Never use "would" for past states like be, live, have, or love.',
        ],
        examples: [
          {
            english: 'When we stayed at my aunt’s farm, we would wake up at dawn to feed the hens.',
            note: 'Repeated past action within an established past frame → "would" (or "used to") works.',
          },
          {
            english: 'There used to be an old bookshop on the corner.',
            note: 'Past state ("be") → only "used to" is possible.',
            wrong: 'There would be an old bookshop on the corner.',
          },
          {
            english: "Did you use to play outside after school? I didn't use to stay indoors.",
            note: 'In questions and negatives, use "use to" (without "-d").',
            wrong: "Did you used to play outside after school?",
          },
        ],
        comparisonTable: {
          headers: ['used to + infinitive', 'would + infinitive'],
          rows: [
            ['Repeated past actions (Yes)', 'Repeated past actions (Yes, in a past context)'],
            ['Past states: be, live, have, know (Yes)', 'Past states (No — never used for states)'],
            ['Negatives/questions: didn’t use to / Did ... use to?', 'Usually affirmative in nostalgic storytelling'],
          ],
        },
        pitfallNote:
          'Always drop the final -d in negatives and questions: write "didn\'t use to" and "Did you use to...?", never "didn\'t used to" or "Did you used to...?".',
      },
      {
        id: 'C',
        title: 'Familiarity & Adaptation: be used to vs get used to',
        explanation: [
          '"be used to + noun / -ing" means you are already familiar with something and it no longer feels strange or difficult.',
          '"get used to + noun / -ing" describes the gradual process of becoming accustomed to something new. Unlike "used to + verb", "to" here is a preposition.',
        ],
        examples: [
          {
            english: 'After a month in London, I am finally used to driving on the left.',
            note: 'Preposition "to" is followed by the -ing form.',
            wrong: 'After a month in London, I am finally used to drive on the left.',
          },
          {
            english: "It took me a few weeks to get used to the early morning train.",
            note: 'Followed by a noun phrase ("the early morning train").',
          },
        ],
        pitfallNote:
          'Because "to" in "be/get used to" is a preposition, always follow it with a noun, pronoun, or -ing verb—never a bare infinitive.',
      },
    ],
    exerciseGroups: [
      {
        id: '2.1',
        type: 'gap_fill',
        title: 'Complete the narrative extracts',
        instructions:
          'Put each verb in brackets into the Past Simple, Past Continuous, or Past Perfect.',
        items: [
          {
            id: 'b1-u02-1',
            prompt: 'While we {{blank}} across the bridge, a sudden storm broke out.',
            hintWord: '(walk)',
            acceptedAnswers: ['were walking'],
            explanation:
              'The longer background activity in progress ("walking across the bridge") was interrupted by the storm, so use the Past Continuous.',
            studySectionRef: 'A',
          },
          {
            id: 'b1-u02-2',
            prompt: 'By the time the firefighters arrived, the neighbours {{blank}} the small kitchen fire.',
            hintWord: '(already / put out)',
            acceptedAnswers: ['had already put out', "'d already put out"],
            explanation:
              'Putting out the fire happened before the firefighters arrived ("By the time..."), requiring the Past Perfect.',
            studySectionRef: 'A',
          },
          {
            id: 'b1-u02-3',
            prompt: "When I opened the fridge, I realised someone {{blank}} the last slice of cake.",
            hintWord: '(eat)',
            acceptedAnswers: ['had eaten', "'d eaten"],
            explanation:
              'Eating the cake occurred prior to opening the fridge and realising it, so use the Past Perfect.',
            studySectionRef: 'A',
          },
          {
            id: 'b1-u02-4',
            prompt: 'Liam picked up his backpack, locked the front door, and {{blank}} down the street.',
            hintWord: '(hurry)',
            acceptedAnswers: ['hurried'],
            explanation:
              'This is the third action in a sequence of completed past events ("picked up... locked... hurried"), so use the Past Simple.',
            studySectionRef: 'A',
          },
        ],
      },
      {
        id: '2.2',
        type: 'multiple_choice',
        title: 'Past habits and adapting to change',
        instructions: 'Choose the correct expression to complete each sentence.',
        items: [
          {
            id: 'b1-u02-5',
            prompt: 'My grandfather {{blank}} a bright red Vespa before he bought his first car.',
            options: ['used to own', 'would own', 'was used to owning', 'got used to own'],
            acceptedAnswers: ['used to own'],
            explanation:
              '"Own" is a state verb describing past possession, so only "used to own" (never "would own") is grammatically acceptable.',
            studySectionRef: 'B',
          },
          {
            id: 'b1-u02-6',
            prompt: 'When we stayed in Seville, we {{blank}} to the plaza every evening for ice cream.',
            options: ['would walk', 'were used to walk', 'used to walking', 'got used to walk'],
            acceptedAnswers: ['would walk'],
            explanation:
              'Within an established past setting ("When we stayed in Seville"), "would walk" accurately describes a repeated past action.',
            studySectionRef: 'B',
          },
          {
            id: 'b1-u02-7',
            prompt: 'It took me a few weeks to {{blank}} up at 5:30 a.m. for my new job.',
            options: ['get used to waking', 'get used to wake', 'used to waking', 'be used to wake'],
            acceptedAnswers: ['get used to waking'],
            explanation:
              '"Get used to" expresses the process of adapting and must be followed by an -ing verb ("waking").',
            studySectionRef: 'C',
          },
          {
            id: 'b1-u02-8',
            prompt: 'Nora grew up in Oslo, so she {{blank}} in sub-zero winters.',
            options: ['is used to living', 'used to live', 'is used to live', 'would live'],
            acceptedAnswers: ['is used to living'],
            explanation:
              '"Is used to living" means she is already accustomed to cold winters now; "used to live" would mean she no longer lives there.',
            studySectionRef: 'C',
          },
        ],
      },
      {
        id: '2.3',
        type: 'error_correction',
        title: 'Check past habit and familiarity structures',
        instructions:
          'Write OK if the sentence is correct. Otherwise, type the corrected phrase or the full corrected sentence.',
        items: [
          {
            id: 'b1-u02-9',
            prompt: 'Did you use to play chess with your brother when you were younger?',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation:
              'This sentence is correct: questions with "Did" drop the "-d" and use "use to + base verb".',
            studySectionRef: 'B',
          },
          {
            id: 'b1-u02-10',
            prompt: 'After two months in Tokyo, I am finally used to commute by bullet train.',
            acceptedAnswers: [
              'commuting',
              'used to commuting',
              'After two months in Tokyo, I am finally used to commuting by bullet train.',
            ],
            explanation:
              'After "be used to", "to" is a preposition and requires the -ing form ("commuting"), not a bare infinitive.',
            studySectionRef: 'C',
          },
          {
            id: 'b1-u02-11',
            prompt: 'When I was a child, I would have a treehouse in our back garden.',
            acceptedAnswers: [
              'used to have / had',
              'When I was a child, I {used to have|had} a treehouse in our back garden.',
            ],
            explanation:
              '"Have" (possess) is a state verb; "would" cannot be used for past states, so use "used to have" or "had".',
            studySectionRef: 'B',
          },
          {
            id: 'b1-u02-12',
            prompt: "She didn't used to drink coffee, but now she has two cups every morning.",
            acceptedAnswers: [
              "didn't use to",
              'did not use to',
              'use to',
              "She {didn't|did not} use to drink coffee, but now she has two cups every morning.",
            ],
            explanation:
              'After "didn\'t", the base form "use to" (without "-d") is required.',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '2.4',
        type: 'word_formation',
        title: 'Word Formation in Narrative Contexts',
        instructions:
          'Use the word in capitals to form a word that fits accurately in the gap.',
        items: [
          {
            id: 'b1-u02-13',
            prompt: 'The sudden {{blank}} of the coastal fog forced the hikers to turn back before noon.',
            rootWord: 'APPEAR',
            acceptedAnswers: ['appearance'],
            explanation:
              'Following the adjective "sudden" and article "The", a noun is needed: "appearance".',
            studySectionRef: 'A',
          },
          {
            id: 'b1-u02-14',
            prompt: 'Everyone was {{blank}} when the old steam train finally pulled into the station.',
            rootWord: 'EXCITE',
            acceptedAnswers: ['excited'],
            explanation:
              'Use the -ed adjective ("excited") to describe how people felt during the past event.',
            studySectionRef: 'A',
          },
          {
            id: 'b1-u02-15',
            prompt: 'At first, working the night shift felt {{blank}}, though I soon adapted to the routine.',
            rootWord: 'COMFORT',
            acceptedAnswers: ['uncomfortable'],
            explanation:
              'The contrast ("though I soon adapted") shows a negative adjective is needed: "uncomfortable".',
            studySectionRef: 'C',
          },
          {
            id: 'b1-u02-16',
            prompt: 'Looking back, our summers at Lake Como were full of {{blank}} adventures.',
            rootWord: 'FORGET',
            acceptedAnswers: ['unforgettable'],
            explanation:
              'Fond past memories call for the adjective "unforgettable" (impossible to forget).',
            studySectionRef: 'B',
          },
        ],
      },
    ],
  },
  {
    id: 'b1-u03',
    unitNumber: 3,
    level: 'B1',
    category: 'Future Reference',
    title: 'Future Forms in Context',
    subtitle: 'Choosing between will, going to, Present Continuous, Present Simple, and future time clauses',
    estimatedMinutes: 18,
    studySections: [
      {
        id: 'A',
        title: 'Decisions & Predictions: will vs going to',
        explanation: [
          'Use "will / \'ll + base verb" for spontaneous decisions made at the moment of speaking, offers, promises, and predictions based on personal opinion or belief (often after I think, I\'m sure, probably).',
          'Use "be going to + base verb" for prior plans and intentions already decided before speaking, as well as predictions based on clear present evidence.',
        ],
        examples: [
          {
            english: "Oh, we're out of milk. I'll pop to the corner shop right now.",
            note: 'Spontaneous decision made at the moment of speaking → "will".',
          },
          {
            english: 'Look at those black clouds! It is going to pour in a minute.',
            note: 'Prediction based on immediate visible evidence → "going to".',
            wrong: 'Look at those black clouds! It will pour in a minute.',
          },
          {
            english: "I've bought the paint because I'm going to redecorate the spare room.",
            note: 'Prior intention already decided before speaking → "going to".',
          },
        ],
        comparisonTable: {
          headers: ['will + infinitive', 'be going to + infinitive'],
          rows: [
            ['Decision made right now ("I’ll answer the door")', 'Decision made earlier ("I’m going to apply tomorrow")'],
            ['Prediction based on opinion ("I think she’ll win")', 'Prediction based on present evidence ("Look, he’s going to drop it!")'],
            ['Promises, offers, and requests', 'Personal intentions and plans'],
          ],
        },
        pitfallNote:
          'Avoid using "will" when talking about a plan you already made earlier; use "going to" (or Present Continuous if it is a fixed arrangement).',
      },
      {
        id: 'B',
        title: 'Fixed Arrangements & Timetables: Present Continuous vs Present Simple',
        explanation: [
          'Use the Present Continuous (am/is/are + -ing) for personal arrangements fixed with another person or organisation at a stated future time or place (e.g., booked appointments, meetings, trips).',
          'Use the Present Simple for official timetables, flight/train schedules, and public programmes that operate on a fixed calendar.',
        ],
        examples: [
          {
            english: "I'm seeing the dentist at 4 p.m. on Tuesday.",
            note: 'Fixed appointment in a diary → Present Continuous.',
          },
          {
            english: 'The night ferry to Bilbao departs at 21:30.',
            note: 'Official transport timetable → Present Simple.',
            wrong: 'The night ferry to Bilbao is departing at 21:30 every Friday.',
          },
        ],
        pitfallNote:
          'Use "going to" rather than the Present Continuous for general intentions that do not involve an arrangement (say "I\'m going to eat healthier", not "I\'m eating healthier").',
      },
      {
        id: 'C',
        title: 'Future Time Clauses (when, as soon as, until, before, after)',
        explanation: [
          'In subordinate clauses introduced by time conjunctions (when, as soon as, until, before, after, once, by the time) that refer to the future, English uses a present tense—usually the Present Simple (or Present Perfect to emphasise completion).',
          'The main clause uses "will", "going to", or an imperative, while the time clause stays in the present.',
        ],
        examples: [
          {
            english: "I'll text you as soon as the train arrives at Paddington.",
            note: 'Present Simple ("arrives") after "as soon as" for future time.',
            wrong: "I'll text you as soon as the train will arrive at Paddington.",
          },
          {
            english: "Wait here until the green light comes on.",
            note: 'Imperative main clause + Present Simple in the "until" clause.',
          },
        ],
        pitfallNote:
          'Never use "will" or "won\'t" immediately after future time conjunctions like when, as soon as, until, before, or after.',
      },
    ],
    exerciseGroups: [
      {
        id: '3.1',
        type: 'gap_fill',
        title: 'Choose the natural future form',
        instructions:
          'Complete each sentence with will, going to, Present Continuous, or Present Simple using the verb in brackets.',
        items: [
          {
            id: 'b1-u03-1',
            prompt: "Wait a second—your bag looks heavy. I {{blank}} it upstairs for you.",
            hintWord: '(carry)',
            acceptedAnswers: ["'ll carry", 'will carry'],
            explanation:
              'Offering help at the moment of speaking takes "will / \'ll" + base verb.',
            studySectionRef: 'A',
          },
          {
            id: 'b1-u03-2',
            prompt: 'Look at the queue outside the box office! We {{blank}} the start of the play.',
            hintWord: '(miss)',
            acceptedAnswers: ['are going to miss', "'re going to miss"],
            explanation:
              'A prediction based on clear visible evidence right in front of you ("Look at the queue") uses "be going to".',
            studySectionRef: 'A',
          },
          {
            id: 'b1-u03-3',
            prompt: 'According to the official timetable, the last express train {{blank}} at 23:40.',
            hintWord: '(depart)',
            acceptedAnswers: ['departs'],
            explanation:
              'Scheduled public transport timetables use the Present Simple even when referring to tonight or tomorrow.',
            studySectionRef: 'B',
          },
          {
            id: 'b1-u03-4',
            prompt:
              'We {{blank}} dinner with Marta and Leo at that new bistro on Friday evening—we booked a table yesterday.',
            hintWord: '(have)',
            acceptedAnswers: ['are having', "'re having", 'are going to have', "'re going to have"],
            explanation:
              'Because the table is booked with other people for a specific time, the Present Continuous ("are having") is the most natural choice (with "are going to have" also acceptable).',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '3.2',
        type: 'multiple_choice',
        title: 'Time clauses, plans, and predictions',
        instructions: 'Select the best option to complete each sentence.',
        items: [
          {
            id: 'b1-u03-5',
            prompt: "I'll send you the revised slides as soon as I {{blank}} home.",
            options: ['get', 'will get', 'am getting', 'got'],
            acceptedAnswers: ['get'],
            explanation:
              'After "as soon as" with future meaning, English uses the Present Simple ("get"), never "will get".',
            studySectionRef: 'C',
          },
          {
            id: 'b1-u03-6',
            prompt: "Don't leave the laboratory until the supervisor {{blank}} your safety form.",
            options: ['signs', 'will sign', 'is going to sign', 'signed'],
            acceptedAnswers: ['signs'],
            explanation:
              'Future time clauses introduced by "until" take the Present Simple ("signs").',
            studySectionRef: 'C',
          },
          {
            id: 'b1-u03-7',
            prompt: "I've saved enough money, so I {{blank}} a photography course next autumn.",
            options: ['am going to take', 'will take', 'take', 'took'],
            acceptedAnswers: ['am going to take'],
            explanation:
              'A decision already made before speaking ("I\'ve saved enough money") uses "be going to".',
            studySectionRef: 'A',
          },
          {
            id: 'b1-u03-8',
            prompt: "Ask Elena—I'm sure she {{blank}} you the way to the town hall.",
            options: ['will show', 'shows', 'is showing', 'showed'],
            acceptedAnswers: ['will show'],
            explanation:
              'Opinions and confident expectations ("I\'m sure") use "will".',
            studySectionRef: 'A',
          },
        ],
      },
      {
        id: '3.3',
        type: 'error_correction',
        title: 'Correct future-form mistakes',
        instructions:
          'Write OK if the sentence is accurate. Otherwise, type the corrected phrase or the full corrected sentence.',
        items: [
          {
            id: 'b1-u03-9',
            prompt: 'Our flight to Edinburgh takes off at 08:25 tomorrow morning.',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation:
              'This sentence is correct: the Present Simple ("takes off") is standard for scheduled flight times.',
            studySectionRef: 'B',
          },
          {
            id: 'b1-u03-10',
            prompt: 'Please wait here until the receptionist will call your name.',
            acceptedAnswers: [
              'calls',
              'the receptionist calls',
              'Please wait here until the receptionist calls your name.',
            ],
            explanation:
              'Remove "will" after the time conjunction "until" and use the Present Simple ("calls").',
            studySectionRef: 'C',
          },
          {
            id: 'b1-u03-11',
            prompt: "Watch out! That cyclist isn't looking and he will hit the barrier.",
            acceptedAnswers: [
              'is going to hit',
              "'s going to hit",
              "Watch out! That cyclist isn't looking and he {is going to hit|'s going to hit} the barrier.",
            ],
            explanation:
              'Because there is immediate visual evidence of what is about to happen, use "is going to hit" instead of "will hit".',
            studySectionRef: 'A',
          },
          {
            id: 'b1-u03-12',
            prompt: 'Before you will submit the application, check that your passport number is correct.',
            acceptedAnswers: [
              'submit',
              'you submit',
              'Before you submit the application, check that your passport number is correct.',
            ],
            explanation:
              'Time clauses starting with "Before" take the Present Simple ("submit"), not "will submit".',
            studySectionRef: 'C',
          },
        ],
      },
      {
        id: '3.4',
        type: 'word_formation',
        title: 'Word Formation: Travel & Arrangements',
        instructions:
          'Use the word in capitals to form a word that completes each sentence.',
        items: [
          {
            id: 'b1-u03-13',
            prompt: 'Please confirm your flight {{blank}} at least forty-eight hours before departure.',
            rootWord: 'RESERVE',
            acceptedAnswers: ['reservation'],
            explanation:
              'After "your flight", a singular countable noun is required: "reservation".',
            studySectionRef: 'B',
          },
          {
            id: 'b1-u03-14',
            prompt: 'There is a slight {{blank}} that the outdoor concert will be moved indoors.',
            rootWord: 'POSSIBLE',
            acceptedAnswers: ['possibility'],
            explanation:
              'Following the article and adjective ("a slight"), use the noun "possibility".',
            studySectionRef: 'A',
          },
          {
            id: 'b1-u03-15',
            prompt: 'Passengers should wait in the main lounge until an {{blank}} is made at the gate.',
            rootWord: 'ANNOUNCE',
            acceptedAnswers: ['announcement'],
            explanation:
              'After "an", form the noun "announcement".',
            studySectionRef: 'C',
          },
          {
            id: 'b1-u03-16',
            prompt: "We've made all the {{blank}} for the weekend workshop in Bristol.",
            rootWord: 'ARRANGE',
            acceptedAnswers: ['arrangements'],
            explanation:
              'The determiner "all the" and common collocation ("make arrangements") require the plural noun "arrangements".',
            studySectionRef: 'B',
          },
        ],
      },
    ],
  },
  {
    id: 'b1-u04',
    unitNumber: 4,
    level: 'B1',
    category: 'Modality',
    title: 'Modals of Obligation, Prohibition, Necessity & Advice',
    subtitle: "Mastering must, have to, mustn't, don't have to, should, ought to, and had better",
    estimatedMinutes: 20,
    studySections: [
      {
        id: 'A',
        title: "Obligation & Prohibition: must, have to, mustn't & don't have to",
        explanation: [
          'Both "must" and "have to" express obligation. Often "must" reflects the speaker\'s personal feeling or a written rule, while "have to" refers to an external rule or practical necessity. In the past and future, always use "had to" and "will have to".',
          'Be very careful with negatives: "mustn\'t" means prohibition (it is forbidden), whereas "don\'t have to" / "needn\'t" / "don\'t need to" means there is no obligation (it is optional).',
        ],
        examples: [
          {
            english: 'You mustn’t park near the hospital entrance—your car will be towed.',
            note: 'Prohibition (not allowed) → "mustn\'t".',
            wrong: "You don't have to park near the hospital entrance—your car will be towed.",
          },
          {
            english: "You don't have to wear a suit; the office dress code is relaxed.",
            note: 'No obligation (optional) → "don\'t have to".',
          },
          {
            english: 'Our train was cancelled, so we had to take a taxi.',
            note: 'Past obligation always uses "had to".',
            wrong: 'Our train was cancelled, so we musted take a taxi.',
          },
        ],
        comparisonTable: {
          headers: ['Expression', 'Meaning'],
          rows: [
            ['must / have to + verb', 'It is necessary or required'],
            ["mustn't + verb", 'It is forbidden (do NOT do it)'],
            ["don't have to / needn't + verb", 'It is not necessary (optional)'],
            ['had to + verb', 'Past obligation (replaces must in the past)'],
          ],
        },
        pitfallNote:
          '"must" has no past or future tense. Use "had to" for the past and "will have to" for the future—never "musted" or "will must".',
      },
      {
        id: 'B',
        title: "Past Lack of Necessity: didn't need to vs needn't have",
        explanation: [
          'Use "didn\'t need to + base verb" when an action was not necessary in the past, and usually it was not done.',
          'Use "needn\'t have + past participle" when someone actually did something in the past, and only afterwards realised that it was unnecessary.',
        ],
        examples: [
          {
            english: "My colleague gave me a lift, so I didn't need to wait for the bus.",
            note: 'Waiting was unnecessary and did not happen.',
          },
          {
            english: "You needn't have cooked so much food—half of the guests had already eaten.",
            note: 'You cooked the food, even though it turned out to be unnecessary.',
            wrong: "You needn't have to cook so much food.",
          },
        ],
        pitfallNote:
          'Never mix the two patterns: "didn\'t need to + infinitive" (no action needed), versus "needn\'t have + past participle" (done unnecessarily).',
      },
      {
        id: 'C',
        title: 'Advice & Strong Warnings: should, ought to & had better',
        explanation: [
          'Use "should" or "ought to" for general advice, recommendations, and talking about the right thing to do (negatives: shouldn\'t / ought not to).',
          'Use "had better (\'d better) + bare infinitive" for urgent advice in a specific situation where ignoring the advice will cause a problem. Its negative is "had better not".',
        ],
        examples: [
          {
            english: "We ought to leave early if we want good seats at the theatre.",
            note: '"ought" is followed by "to + infinitive".',
          },
          {
            english: "You'd better hurry, or you'll miss the last ferry!",
            note: 'Specific warning with a negative consequence → "had better" + bare verb.',
            wrong: "You'd better to hurry, or you'll miss the last ferry!",
          },
          {
            english: "You'd better not tell anyone the password.",
            note: 'Negative form is "had better not" (not "didn\'t have better").',
          },
        ],
        pitfallNote:
          '"had better" always refers to the present or future (not the past) and never takes "to" before the main verb.',
      },
    ],
    exerciseGroups: [
      {
        id: '4.1',
        type: 'multiple_choice',
        title: 'Obligation, prohibition, and advice',
        instructions: 'Choose the modal expression that matches the meaning of each sentence.',
        items: [
          {
            id: 'b1-u04-1',
            prompt: 'Visitors {{blank}} touch the paintings in the gallery; alarms will sound immediately.',
            options: ["mustn't", "don't have to", "needn't", "didn't have to"],
            acceptedAnswers: ["mustn't"],
            explanation:
              'Touching the paintings is strictly forbidden ("alarms will sound"), so prohibition requires "mustn\'t".',
            studySectionRef: 'A',
          },
          {
            id: 'b1-u04-2',
            prompt: 'Entrance to the botanical gardens is free on Sundays, so you {{blank}} buy a ticket.',
            options: ["don't have to", "mustn't", 'had better not', "can't"],
            acceptedAnswers: ["don't have to"],
            explanation:
              'Because entry is free, buying a ticket is unnecessary ("don\'t have to").',
            studySectionRef: 'A',
          },
          {
            id: 'b1-u04-3',
            prompt: 'The last bus broke down yesterday evening, so we {{blank}} walk four kilometres home.',
            options: ['had to', 'must', 'should', 'ought to'],
            acceptedAnswers: ['had to'],
            explanation:
              'Past external necessity ("yesterday evening") requires "had to", as "must" has no past form.',
            studySectionRef: 'A',
          },
          {
            id: 'b1-u04-4',
            prompt:
              'You {{blank}} forget your passport tomorrow morning—the ferry check-in closes thirty minutes early.',
            options: ['had better not', "don't have to", "needn't", "didn't need to"],
            acceptedAnswers: ['had better not'],
            explanation:
              'This is an urgent specific warning with a serious consequence, expressed by "had better not".',
            studySectionRef: 'C',
          },
        ],
      },
      {
        id: '4.2',
        type: 'gap_fill',
        title: 'Modal structures in context',
        instructions: 'Complete each sentence using the hint in brackets.',
        items: [
          {
            id: 'b1-u04-5',
            prompt:
              'I {{blank}} an umbrella after all—it stayed completely dry all afternoon, so carrying it was pointless.',
            hintWord: '(need / bring)',
            acceptedAnswers: ["needn't have brought", 'need not have brought'],
            explanation:
              'Because you actually carried the umbrella unnecessarily ("carrying it was pointless"), use "needn\'t have + past participle".',
            studySectionRef: 'B',
          },
          {
            id: 'b1-u04-6',
            prompt: 'The hotel provided fresh towels, so we {{blank}} any from home.',
            hintWord: '(not / need / pack)',
            acceptedAnswers: ["didn't need to pack", 'did not need to pack'],
            explanation:
              'Packing towels was unnecessary and did not need to happen, so use "didn\'t need to pack".',
            studySectionRef: 'B',
          },
          {
            id: 'b1-u04-7',
            prompt: 'You {{blank}} the doctor if that cough lasts another week.',
            hintWord: '(ought / see)',
            acceptedAnswers: ['ought to see'],
            explanation:
              '"ought" always takes "to" + bare infinitive: "ought to see".',
            studySectionRef: 'C',
          },
          {
            id: 'b1-u04-8',
            prompt: "All cyclists {{blank}} a helmet on this mountain trail—it's a strict park rule.",
            hintWord: '(have / wear)',
            acceptedAnswers: ['have to wear', 'must wear'],
            explanation:
              'An external rule uses "have to wear" (or "must wear" for a stated regulation).',
            studySectionRef: 'A',
          },
        ],
      },
      {
        id: '4.3',
        type: 'error_correction',
        title: 'Spot the modal error',
        instructions:
          'Write OK if the sentence is correct. Otherwise, type the corrected phrase or the full corrected sentence.',
        items: [
          {
            id: 'b1-u04-9',
            prompt: 'We ought to book the train seats before Friday if we want to sit together.',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation:
              'This sentence is correct: "ought to + base verb" gives sound advice.',
            studySectionRef: 'C',
          },
          {
            id: 'b1-u04-10',
            prompt: 'You had better to apologise to Sam before the meeting starts.',
            acceptedAnswers: [
              'apologise',
              'had better apologise',
              'You had better apologise to Sam before the meeting starts.',
            ],
            explanation:
              '"had better" takes a bare infinitive without "to" ("had better apologise").',
            studySectionRef: 'C',
          },
          {
            id: 'b1-u04-11',
            prompt: "Students mustn't wear a tie on Fridays; casual clothes are welcome.",
            acceptedAnswers: [
              "don't have to",
              'do not have to',
              "needn't",
              "don't need to",
              "Students {don't have to|do not have to|needn't|don't need to} wear a tie on Fridays; casual clothes are welcome.",
            ],
            explanation:
              'Wearing a tie is optional, not forbidden, so replace "mustn\'t" with "don\'t have to" (or "needn\'t" / "don\'t need to").',
            studySectionRef: 'A',
          },
          {
            id: 'b1-u04-12',
            prompt: "I musted wake up at five o'clock yesterday to catch the early coach.",
            acceptedAnswers: [
              'had to',
              "I had to wake up at five o'clock yesterday to catch the early coach.",
            ],
            explanation:
              '"must" has no past form; use "had to" for past obligation.',
            studySectionRef: 'A',
          },
        ],
      },
      {
        id: '4.4',
        type: 'key_word_transformation',
        title: 'Key Word Transformation',
        instructions:
          'Complete the second sentence so that it has a similar meaning to the first sentence, using between 2 and 5 words including the word given.',
        items: [
          {
            id: 'b1-u04-13',
            prompt: 'Taking photographs inside the cathedral is strictly forbidden.',
            contextLeadIn: 'Visitors ',
            contextEnding: ' photographs inside the cathedral.',
            keyWord: 'ALLOWED',
            minWords: 4,
            maxWords: 5,
            acceptedAnswers: ['are not allowed to take', "aren't allowed to take"],
            partialMatchClauses: [
              ['are not allowed', "aren't allowed"],
              ['allowed to take'],
            ],
            explanation:
              'Prohibition ("strictly forbidden") transforms naturally into "are not allowed to + verb".',
            studySectionRef: 'A',
          },
          {
            id: 'b1-u04-14',
            prompt: "It isn't necessary for guests to bring their own hairdryers.",
            contextLeadIn: 'Guests ',
            contextEnding: ' bring their own hairdryers.',
            keyWord: 'HAVE',
            minWords: 3,
            maxWords: 5,
            acceptedAnswers: ["don't have to", 'do not have to'],
            partialMatchClauses: [["don't have", 'do not have'], ['have to']],
            explanation:
              '"It isn\'t necessary for [someone] to..." equals "[someone] don\'t have to...".',
            studySectionRef: 'A',
          },
          {
            id: 'b1-u04-15',
            prompt: 'I strongly advise you to back up your essay right now.',
            contextLeadIn: 'You ',
            contextEnding: ' your essay right now.',
            keyWord: 'BETTER',
            minWords: 3,
            maxWords: 5,
            acceptedAnswers: ['had better back up', "'d better back up"],
            partialMatchClauses: [['had better', "'d better"], ['better back up']],
            explanation:
              'Strong advice for an immediate situation can be rewritten with "had better + bare infinitive".',
            studySectionRef: 'C',
          },
          {
            id: 'b1-u04-16',
            prompt: 'Why did you buy milk? We already had two cartons in the fridge.',
            contextLeadIn: 'You ',
            contextEnding: ' milk because we already had two cartons.',
            keyWord: 'BOUGHT',
            minWords: 3,
            maxWords: 5,
            acceptedAnswers: ["needn't have bought", 'need not have bought'],
            partialMatchClauses: [["needn't have", 'need not have'], ['have bought']],
            explanation:
              'An action performed in the past that turned out to be unnecessary uses "needn\'t have + past participle".',
            studySectionRef: 'B',
          },
        ],
      },
    ],
  },
  {
    id: 'b1-u05',
    unitNumber: 5,
    level: 'B1',
    category: 'Conditionals',
    title: 'First & Second Conditionals + Condition Linkers',
    subtitle: 'Real vs hypothetical conditions and using unless, provided that, as long as, and in case',
    estimatedMinutes: 20,
    studySections: [
      {
        id: 'A',
        title: 'First Conditional: Real & Likely Future Situations',
        explanation: [
          'Use the First Conditional (If + Present Simple, will / can / might / imperative) to talk about real, possible situations in the future and their likely results.',
          'Just like future time clauses, the "if"-clause uses the Present Simple (not "will") to refer to the future.',
        ],
        examples: [
          {
            english: "If you leave now, you'll catch the 10:15 coach.",
            note: 'Present Simple in the if-clause; "will" in the result clause.',
            wrong: "If you will leave now, you'll catch the 10:15 coach.",
          },
          {
            english: 'If the traffic is heavy, we might arrive twenty minutes late.',
            note: '"might" or "can" can replace "will" for possibility or permission.',
          },
        ],
        comparisonTable: {
          headers: ['Conditional Type', 'Structure & Meaning'],
          rows: [
            ['Zero Conditional', 'If + Present Simple, Present Simple (general truths & facts)'],
            ['First Conditional', 'If + Present Simple, will / can / might + verb (real future possibilities)'],
            ['Second Conditional', 'If + Past Simple, would / could / might + verb (unreal / unlikely now or future)'],
          ],
        },
        pitfallNote:
          'Do not put "will" inside the if-clause of a First Conditional; use the Present Simple instead.',
      },
      {
        id: 'B',
        title: 'Second Conditional: Hypothetical & Unreal Situations',
        explanation: [
          'Use the Second Conditional (If + Past Simple, would / could / might + base verb) for imaginary, unlikely, or impossible situations in the present or future.',
          'With the verb "be", "were" is used for all persons in formal style and in the fixed advice phrase "If I were you, I would..." (though "was" is heard in informal speech with I/he/she/it).',
        ],
        examples: [
          {
            english: 'If I had a bigger balcony, I would grow tomatoes and herbs.',
            note: 'Unreal present situation (I do not have a bigger balcony) → Past Simple + would.',
            wrong: 'If I would have a bigger balcony, I would grow tomatoes and herbs.',
          },
          {
            english: "If I were you, I'd ask the manager for a written contract.",
            note: 'Classic Second Conditional structure for giving advice.',
          },
        ],
        pitfallNote:
          'Never put "would" inside the if-clause of a Second Conditional; the if-clause takes the Past Simple (e.g., "If I lived..." or "If I were...").',
      },
      {
        id: 'C',
        title: 'Condition Linkers: unless, as long as, provided that & in case',
        explanation: [
          '"unless" means "if ... not" and is followed by a positive verb (e.g., "unless you hurry" = "if you don\'t hurry").',
          '"as long as", "so long as", and "provided (that)" mean "only if / on the condition that". "in case" introduces a precaution you take BEFORE something might happen—it does not mean "if".',
        ],
        examples: [
          {
            english: "We'll eat on the terrace unless it gets windy.",
            note: '"unless it gets windy" = "if it doesn\'t get windy".',
            wrong: "We'll eat on the terrace unless it doesn't get windy.",
          },
          {
            english: 'Take a spare key in case I am still at work when you get back.',
            note: 'Precaution taken beforehand → "in case" (NOT "if").',
          },
          {
            english: 'You can borrow my bike as long as you lock it properly.',
            note: '"as long as" / "provided that" sets a clear condition.',
          },
        ],
        pitfallNote:
          'Never use a negative verb after "unless" when you mean "if not", and remember that "in case" expresses preparation beforehand, unlike "if".',
      },
    ],
    exerciseGroups: [
      {
        id: '5.1',
        type: 'gap_fill',
        title: 'Complete First and Second Conditionals',
        instructions:
          'Put each verb in brackets into the correct form for a First or Second Conditional sentence.',
        items: [
          {
            id: 'b1-u05-1',
            prompt: "If the parcel {{blank}} before five o'clock, I'll text you straight away.",
            hintWord: '(arrive)',
            acceptedAnswers: ['arrives'],
            explanation:
              'In a First Conditional ("I\'ll text you"), the if-clause takes the Present Simple ("arrives").',
            studySectionRef: 'A',
          },
          {
            id: 'b1-u05-2',
            prompt:
              "If I {{blank}} closer to the university, I wouldn't need to catch two buses every morning.",
            hintWord: '(live)',
            acceptedAnswers: ['lived'],
            explanation:
              'An unreal present situation ("wouldn\'t need") calls for the Past Simple ("lived") in the if-clause.',
            studySectionRef: 'B',
          },
          {
            id: 'b1-u05-3',
            prompt: 'She {{blank}} a lot more relaxed if she didn’t check her work emails at weekends.',
            hintWord: '(feel)',
            acceptedAnswers: ['would feel', "'d feel"],
            explanation:
              'The Second Conditional main clause pairs "would / \'d + base verb" with the Past Simple in the if-clause.',
            studySectionRef: 'B',
          },
          {
            id: 'b1-u05-4',
            prompt: 'If you leave your bike unlocked outside the library, someone {{blank}} it.',
            hintWord: '(might / steal)',
            acceptedAnswers: ['might steal'],
            explanation:
              'In a First Conditional, modal verbs such as "might" can be used in the result clause to show possibility.',
            studySectionRef: 'A',
          },
        ],
      },
      {
        id: '5.2',
        type: 'multiple_choice',
        title: 'Condition linkers and unreal clauses',
        instructions: 'Choose the best option to complete each sentence.',
        items: [
          {
            id: 'b1-u05-5',
            prompt: "You won't pass the driving test {{blank}} you practise parallel parking.",
            options: ['unless', 'as long as', 'in case', 'provided'],
            acceptedAnswers: ['unless'],
            explanation:
              '"unless" means "if you do not", matching the negative result ("won\'t pass").',
            studySectionRef: 'C',
          },
          {
            id: 'b1-u05-6',
            prompt: 'Take a portable charger with you {{blank}} your phone battery runs out on the trail.',
            options: ['in case', 'unless', 'provided that', 'if'],
            acceptedAnswers: ['in case'],
            explanation:
              'You pack the charger beforehand as a precaution against a possible event → "in case".',
            studySectionRef: 'C',
          },
          {
            id: 'b1-u05-7',
            prompt: 'You can borrow my camera {{blank}} you promise to keep the lens cap on.',
            options: ['as long as', 'unless', 'in case', 'even if'],
            acceptedAnswers: ['as long as'],
            explanation:
              '"as long as" means "only if / on condition that", expressing the required condition for borrowing the camera.',
            studySectionRef: 'C',
          },
          {
            id: 'b1-u05-8',
            prompt: "If I {{blank}} you, I'd ask the landlord to fix the radiator before winter.",
            options: ['were', 'am', 'would be', 'had been'],
            acceptedAnswers: ['were'],
            explanation:
              '"If I were you" is the standard Second Conditional expression for giving advice.',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '5.3',
        type: 'word_formation',
        title: 'Word Formation in Conditional Contexts',
        instructions: 'Use the word in capitals to form a word that fits the gap.',
        items: [
          {
            id: 'b1-u05-9',
            prompt:
              "If you read the instructions {{blank}}, you won't make any mistakes when assembling the desk.",
            rootWord: 'CARE',
            acceptedAnswers: ['carefully'],
            explanation:
              'An adverb is needed to modify the verb "read": "carefully".',
            studySectionRef: 'A',
          },
          {
            id: 'b1-u05-10',
            prompt: 'What would your {{blank}} be if the company offered you a transfer to Dublin?',
            rootWord: 'DECIDE',
            acceptedAnswers: ['decision'],
            explanation:
              'After the possessive adjective "your", a noun is needed: "decision".',
            studySectionRef: 'B',
          },
          {
            id: 'b1-u05-11',
            prompt: 'Take a waterproof jacket in case you need extra {{blank}} from the wind.',
            rootWord: 'PROTECT',
            acceptedAnswers: ['protection'],
            explanation:
              'Following the adjective "extra", use the noun "protection".',
            studySectionRef: 'C',
          },
          {
            id: 'b1-u05-12',
            prompt: 'Unless we find an {{blank}} solution soon, the project will run over budget.',
            rootWord: 'EFFECT',
            acceptedAnswers: ['effective'],
            explanation:
              'Before the noun "solution" (and after "an"), use the adjective "effective".',
            studySectionRef: 'C',
          },
        ],
      },
      {
        id: '5.4',
        type: 'key_word_transformation',
        title: 'Key Word Transformation',
        instructions:
          'Complete the second sentence so that it has a similar meaning to the first sentence, using between 2 and 5 words including the word given.',
        items: [
          {
            id: 'b1-u05-13',
            prompt: "We will miss the ferry if we don't leave for the port right now.",
            contextLeadIn: 'We will miss the ferry ',
            contextEnding: ' for the port right now.',
            keyWord: 'UNLESS',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ['unless we leave'],
            partialMatchClauses: [['unless'], ['we leave']],
            explanation:
              '"if we don\'t leave" transforms directly into "unless we leave".',
            studySectionRef: 'C',
          },
          {
            id: 'b1-u05-14',
            prompt: "I'm bringing a spare jumper because the evenings might get chilly.",
            contextLeadIn: "I'm bringing a spare jumper ",
            contextEnding: ' chilly in the evenings.',
            keyWord: 'CASE',
            minWords: 3,
            maxWords: 5,
            acceptedAnswers: ['in case it {gets|is|turns}'],
            partialMatchClauses: [['in case'], ['it gets', 'it is', 'it turns']],
            explanation:
              'Preparing for a possibility ("because ... might") is expressed using "in case" + Present Simple.',
            studySectionRef: 'C',
          },
          {
            id: 'b1-u05-15',
            prompt: "You can use my laptop if you return it before six o'clock.",
            contextLeadIn: 'You can use my laptop ',
            contextEnding: " return it before six o'clock.",
            keyWord: 'LONG',
            minWords: 3,
            maxWords: 5,
            acceptedAnswers: ['{as|so} long as you'],
            partialMatchClauses: [['as long', 'so long'], ['as you']],
            explanation:
              '"if" meaning "on condition that" can be replaced by "as long as" (or "so long as").',
            studySectionRef: 'C',
          },
          {
            id: 'b1-u05-16',
            prompt: 'I think you should book a hotel room in advance.',
            contextLeadIn: 'If ',
            contextEnding: ' book a hotel room in advance.',
            keyWord: 'WERE',
            minWords: 4,
            maxWords: 5,
            acceptedAnswers: ["I were you(,) {I would|I'd}"],
            partialMatchClauses: [['I were you'], ['I would', "I'd"]],
            explanation:
              '"I think you should..." transforms into the Second Conditional advice pattern "If I were you, I would / I\'d...".',
            studySectionRef: 'B',
          },
        ],
      },
    ],
  },
  {
    id: 'b1-u06',
    unitNumber: 6,
    level: 'B1',
    category: 'Clauses & Voice',
    title: 'Defining & Non-Defining Relative Clauses + Core Passive Voice',
    subtitle: 'Adding essential or extra details with relative clauses and using the passive across tenses',
    estimatedMinutes: 20,
    studySections: [
      {
        id: 'A',
        title: 'Defining Relative Clauses (Essential Information)',
        explanation: [
          'A defining relative clause identifies exactly which person, thing, or place we mean. Use "who/that" for people, "which/that" for things, "whose" for possession, and "where" for places—with NO commas.',
          'You can omit "who", "which", or "that" only when it is the object of the relative clause ("The laptop [that] I bought"), never when it is the subject ("The woman who called").',
        ],
        examples: [
          {
            english: 'The engineer who designed this bridge won an international award.',
            note: '"who" is the subject of "designed", so it cannot be omitted.',
          },
          {
            english: 'The restaurant (that) we visited last night was fully booked.',
            note: '"that" is the object of "visited", so it is optional. Never repeat "it".',
            wrong: 'The restaurant that we visited it last night was fully booked.',
          },
        ],
        comparisonTable: {
          headers: ['Defining Relative Clause', 'Non-Defining Relative Clause'],
          rows: [
            ['Essential: identifies who/what we mean', 'Extra info: the noun is already clearly identified'],
            ['No commas used', 'Must be separated by commas'],
            ['"that" can replace "who" or "which"', '"that" is NEVER allowed (use who / which)'],
            ['Object pronoun can be omitted', 'Relative pronoun can NEVER be omitted'],
          ],
        },
        pitfallNote:
          'Never keep a redundant pronoun such as "it", "him", or "them" inside a relative clause (say "the jacket I bought", not "the jacket that I bought it").',
      },
      {
        id: 'B',
        title: 'Non-Defining Relative Clauses (Extra Information)',
        explanation: [
          'A non-defining relative clause adds non-essential information about a noun that is already specific (such as a person\'s name, a city, or "my mother"). Always separate it with commas.',
          'In non-defining clauses, never use "that" and never omit the relative pronoun. You can also use ", which ..." at the end of a sentence to comment on the whole previous clause.',
        ],
        examples: [
          {
            english: 'My cousin, who lives in York, works as a marine biologist.',
            note: 'Extra information between commas → use "who", never "that".',
            wrong: 'My cousin, that lives in York, works as a marine biologist.',
          },
          {
            english: 'The train arrived twenty minutes early, which surprised everyone.',
            note: 'Sentence-relative "which" refers to the whole fact before the comma.',
          },
        ],
        pitfallNote:
          'Remember the golden rule for non-defining clauses (between commas): no "that", and no omission of the pronoun.',
      },
      {
        id: 'C',
        title: 'Core Passive Voice Across Tenses & Modals',
        explanation: [
          'Form the passive with "be" (in the required tense) + past participle (V3): Present Simple (is made), Past Simple (was built), Present Continuous (is being repaired), Present Perfect (has been sent), and Future/Modals (will be announced, must be signed).',
          'Use the passive when the action or receiver is more important than the agent, or when the agent is unknown or obvious. Add "by + agent" only when who did it carries important information.',
        ],
        examples: [
          {
            english: 'The town library is being renovated at the moment.',
            note: 'Present Continuous passive: "is/are being + past participle".',
          },
          {
            english: 'The parcel was delivered by a courier at nine o’clock.',
            note: '"by + agent" specifies who performed the action.',
          },
          {
            english: 'The earthquake happened shortly after midnight.',
            note: 'Intransitive verbs (happen, arrive, seem, sleep) have no passive.',
            wrong: 'The earthquake was happened shortly after midnight.',
          },
        ],
        pitfallNote:
          'Intransitive verbs such as happen, occur, arrive, die, and sleep do not take an object and can never be put into the passive voice.',
      },
    ],
    exerciseGroups: [
      {
        id: '6.1',
        type: 'multiple_choice',
        title: 'Choose the right relative pronoun',
        instructions: 'Select the relative pronoun that correctly completes each sentence.',
        items: [
          {
            id: 'b1-u06-1',
            prompt: 'The architect {{blank}} designed the new library won a national prize.',
            options: ['who', 'which', 'whose', 'whom'],
            acceptedAnswers: ['who'],
            explanation:
              'Use "who" (or "that") as the subject referring to a person ("The architect").',
            studySectionRef: 'A',
          },
          {
            id: 'b1-u06-2',
            prompt: 'Bristol, {{blank}} my parents met at university, is famous for its suspension bridge.',
            options: ['where', 'that', 'which', 'when'],
            acceptedAnswers: ['where'],
            explanation:
              'Use "where" (meaning "in which") to add extra information about a place ("Bristol").',
            studySectionRef: 'B',
          },
          {
            id: 'b1-u06-3',
            prompt: "That's the musician {{blank}} violin was stolen outside the concert hall.",
            options: ['whose', 'who', 'which', 'that'],
            acceptedAnswers: ['whose'],
            explanation:
              '"whose" shows possession ("his/her violin") before a noun.',
            studySectionRef: 'A',
          },
          {
            id: 'b1-u06-4',
            prompt: 'Our flight was delayed by three hours, {{blank}} meant we missed the connecting train.',
            options: ['which', 'that', 'what', 'who'],
            acceptedAnswers: ['which'],
            explanation:
              'Only ", which" (never "that" or "what") can refer back to an entire preceding clause.',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '6.2',
        type: 'gap_fill',
        title: 'Form the passive voice across tenses',
        instructions: 'Complete each sentence with the correct passive form of the verb in brackets.',
        items: [
          {
            id: 'b1-u06-5',
            prompt: 'The museum roof {{blank}} at the moment, so the upper gallery is closed.',
            hintWord: '(repair)',
            acceptedAnswers: ['is being repaired', "'s being repaired"],
            explanation:
              '"at the moment" signals an action in progress now → Present Continuous passive ("is being repaired").',
            studySectionRef: 'C',
          },
          {
            id: 'b1-u06-6',
            prompt: "Over two thousand solar panels {{blank}} on the town's school roofs last year.",
            hintWord: '(install)',
            acceptedAnswers: ['were installed'],
            explanation:
              'A plural subject ("panels") with a finished past time ("last year") requires the Past Simple passive ("were installed").',
            studySectionRef: 'C',
          },
          {
            id: 'b1-u06-7',
            prompt: 'All exam results {{blank}} to students by email tomorrow afternoon.',
            hintWord: '(send)',
            acceptedAnswers: ['will be sent', 'are going to be sent'],
            explanation:
              'Future reference ("tomorrow afternoon") uses "will be + past participle" (or "are going to be sent").',
            studySectionRef: 'C',
          },
          {
            id: 'b1-u06-8',
            prompt: 'Three new cycle lanes {{blank}} in the city centre since January.',
            hintWord: '(open)',
            acceptedAnswers: ['have been opened'],
            explanation:
              '"since January" connects the past to the present, requiring the Present Perfect passive ("have been opened").',
            studySectionRef: 'C',
          },
        ],
      },
      {
        id: '6.3',
        type: 'error_correction',
        title: 'Check relative clauses and passive verbs',
        instructions:
          'Write OK if the sentence is grammatically accurate. Otherwise, type the corrected phrase or the full corrected sentence.',
        items: [
          {
            id: 'b1-u06-9',
            prompt: 'The parcel that you ordered on Monday has already been delivered.',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation:
              'This sentence is correct: defining relative clause with "that" and Present Perfect passive ("has already been delivered").',
            studySectionRef: 'A',
          },
          {
            id: 'b1-u06-10',
            prompt: 'My aunt, that teaches chemistry in Glasgow, is retiring next summer.',
            acceptedAnswers: [
              'who',
              'My aunt, who teaches chemistry in Glasgow, is retiring next summer.',
            ],
            explanation:
              'In a non-defining relative clause (between commas), "that" is not allowed—use "who" for a person.',
            studySectionRef: 'B',
          },
          {
            id: 'b1-u06-11',
            prompt: "The jacket that I bought it yesterday doesn't fit properly.",
            acceptedAnswers: [
              'bought',
              'that I bought',
              "The jacket (that )I bought yesterday doesn't fit properly.",
            ],
            explanation:
              'Delete the repeated object pronoun "it", because "that" already represents "the jacket".',
            studySectionRef: 'A',
          },
          {
            id: 'b1-u06-12',
            prompt: 'The accident was happened near the crossroads during heavy rain.',
            acceptedAnswers: [
              'happened',
              'The accident happened near the crossroads during heavy rain.',
            ],
            explanation:
              '"Happen" is an intransitive verb with no object, so it cannot be used in the passive voice.',
            studySectionRef: 'C',
          },
        ],
      },
      {
        id: '6.4',
        type: 'key_word_transformation',
        title: 'Key Word Transformation',
        instructions:
          'Complete the second sentence so that it has a similar meaning to the first sentence, using between 2 and 5 words including the word given.',
        items: [
          {
            id: 'b1-u06-13',
            prompt: 'A local journalist wrote that inspiring article about urban gardens.',
            contextLeadIn: 'That inspiring article about urban gardens ',
            contextEnding: ' a local journalist.',
            keyWord: 'BY',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ['was written by'],
            partialMatchClauses: [['was written'], ['written by']],
            explanation:
              'Transform the active Past Simple ("wrote") into the Past Simple passive ("was written") plus "by" for the agent.',
            studySectionRef: 'C',
          },
          {
            id: 'b1-u06-14',
            prompt: "Someone has stolen my brother's bicycle from the station rack.",
            contextLeadIn: "My brother's bicycle ",
            contextEnding: ' from the station rack.',
            keyWord: 'BEEN',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ['has been stolen'],
            partialMatchClauses: [['has been'], ['been stolen']],
            explanation:
              'Transform the active Present Perfect ("has stolen") into the Present Perfect passive ("has been stolen").',
            studySectionRef: 'C',
          },
          {
            id: 'b1-u06-15',
            prompt: 'I spoke to a neighbour; her dog had wandered into our garden.',
            contextLeadIn: 'I spoke to the neighbour ',
            contextEnding: ' into our garden.',
            keyWord: 'WHOSE',
            minWords: 3,
            maxWords: 5,
            acceptedAnswers: ['whose dog had wandered'],
            partialMatchClauses: [['whose dog'], ['dog had wandered']],
            explanation:
              'Combine the two sentences with the possessive relative pronoun "whose" replacing "her".',
            studySectionRef: 'A',
          },
          {
            id: 'b1-u06-16',
            prompt: 'The hotel overlooks the harbour, and it was built in 1924.',
            contextLeadIn: 'The hotel, ',
            contextEnding: ', was built in 1924.',
            keyWord: 'WHICH',
            minWords: 3,
            maxWords: 5,
            acceptedAnswers: ['which overlooks the harbour'],
            partialMatchClauses: [['which overlooks'], ['overlooks the harbour']],
            explanation:
              'Turn the first clause into a non-defining relative clause between commas using "which" (never "that").',
            studySectionRef: 'B',
          },
        ],
      },
    ],
  },
];
