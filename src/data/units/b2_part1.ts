import type { WorkbookUnit } from '../../types/workbook';

export const B2_PART1_UNITS: WorkbookUnit[] = [
  // ============================================================================
  // UNIT 23: Present Perfect Simple vs Continuous: Result vs Duration
  // ============================================================================
  {
    id: 'b2-01',
    unitNumber: 23,
    level: 'B2',
    category: 'Aspect & Future',
    title: 'Present Perfect Simple vs Continuous: Result vs Duration',
    subtitle: 'Distinguishing completed achievements and quantities from ongoing processes and stative constraints',
    estimatedMinutes: 13,
    studySections: [
      {
        id: 'A',
        title: 'Completed Result & Quantity vs Ongoing Process',
        explanation: [
          'The Present Perfect Simple (have/has + past participle) highlights a completed result, an achievement, or a specific quantity or number of times an action has happened up to now (answering "How many?" or "How much?").',
          'The Present Perfect Continuous (have/has been + -ing) highlights the ongoing process itself, its duration (answering "How long?"), or a recently stopped activity whose physical evidence is visible in the present.',
          'When a sentence states a precise completed number or total (for example, "three proposals", "fourteen kilometres", "twice this week"), English requires the Simple form rather than the Continuous.',
        ],
        examples: [
          {
            english: 'Elena has drafted three grant proposals since Monday morning.',
            note: 'Completed quantity ("three grant proposals") requires the Present Perfect Simple.',
            wrong: 'Elena has been drafting three grant proposals since Monday morning.',
          },
          {
            english: 'Elena has been drafting grant proposals all morning, so her eyes are strained.',
            note: 'Focuses on the uninterrupted process, duration ("all morning"), and visible present effect.',
          },
          {
            english: 'Why is the hallway floor wet? Have the technicians been servicing the radiator?',
            note: 'Present visible evidence points to a recent ongoing activity.',
          },
        ],
        comparisonTable: {
          headers: ['Present Perfect Simple', 'Present Perfect Continuous'],
          rows: [
            ['Emphasises completion or end result', 'Emphasises the activity, effort, or process'],
            ['Answers "How many?" / "How much?" / "How many times?"', 'Answers "How long?"'],
            ['Implies the task or target is finished', 'Suggests the activity is still in progress or just stopped'],
            ['Example: I have read four chapters today.', 'Example: I have been reading for two hours.'],
          ],
        },
        pitfallNote:
          'Never pair the Present Perfect Continuous with a stated completed quantity such as "ten emails", "two reports", or "three times".',
      },
      {
        id: 'B',
        title: 'Stative Verb Constraints & Temporary vs Long-Term Situations',
        explanation: [
          'Stative verbs describing possession, mental states, knowledge, perception, or relationships (such as know, own, belong, believe, understand, owe, seem) are NOT used in the Present Perfect Continuous, even when "for" or "since" emphasises duration.',
          'With dynamic verbs that describe ongoing life situations such as live, work, or study, both forms are grammatically possible. However, the Continuous often implies a temporary arrangement or recent change, whereas the Simple presents the situation as more permanent.',
          'Notice that verbs with both stative and dynamic meanings (such as have, think, see) allow the Continuous only in their dynamic sense (e.g., "We have been having trouble with the server").',
        ],
        examples: [
          {
            english: 'We have known the chief architect for nearly twelve years.',
            note: '"Know" is stative and must stay in the Present Perfect Simple.',
            wrong: 'We have been knowing the chief architect for nearly twelve years.',
          },
          {
            english: 'Liam has been living in a rented studio while his flat is renovated.',
            note: 'Temporary situation favours the Present Perfect Continuous.',
          },
          {
            english: 'My parents have lived in that coastal town since 1998.',
            note: 'Long-term, permanent situation naturally takes the Present Perfect Simple.',
          },
        ],
        comparisonTable: {
          headers: ['Situation Type', 'Preferred Form & Example'],
          rows: [
            ['Stative verb + for / since', 'Simple only: She has owned this gallery since 2016.'],
            ['Temporary / evolving activity', 'Continuous: I have been staying with colleagues this month.'],
            ['Long-term / permanent state', 'Simple: He has worked at the ministry for twenty years.'],
          ],
        },
        pitfallNote:
          'Do not force "-ing" onto stative verbs like "know", "own", "belong", or "agree" just because "for" or "since" appears in the sentence.',
      },
    ],
    exerciseGroups: [
      {
        id: '23.1',
        type: 'gap_fill',
        title: 'Result, Duration & Stative Limits',
        instructions:
          'Complete each sentence with the Present Perfect Simple or Present Perfect Continuous of the verb in brackets.',
        items: [
          {
            id: 'b2-01-1',
            prompt: 'The auditing team {{blank}} over two hundred invoices since eight o’clock, and they still have fifty left.',
            hintWord: '(verify)',
            acceptedAnswers: ['has verified', 'have verified', "'s verified", "'ve verified"],
            explanation:
              'A stated completed quantity ("over two hundred invoices") calls for the Present Perfect Simple.',
            studySectionRef: 'A',
          },
          {
            id: 'b2-01-2',
            prompt: 'Sorry about the sawdust everywhere—I {{blank}} the bookshelves all afternoon.',
            hintWord: '(sand)',
            acceptedAnswers: ['have been sanding', "'ve been sanding"],
            explanation:
              'Visible evidence in the present ("sawdust everywhere") plus duration ("all afternoon") requires the Present Perfect Continuous.',
            studySectionRef: 'A',
          },
          {
            id: 'b2-01-3',
            prompt: 'How long {{blank}} that vintage violin? The craftsmanship looks remarkable.',
            hintWord: '(you / own)',
            acceptedAnswers: ['have you owned'],
            explanation:
              '"Own" is a stative verb of possession, so it cannot take the continuous form even in a "How long?" question.',
            studySectionRef: 'B',
          },
          {
            id: 'b2-01-4',
            prompt: 'Claire {{blank}} as an interim editor in Dublin for the past three weeks while the senior editor is away.',
            hintWord: '(work)',
            acceptedAnswers: ['has been working', "'s been working", 'has worked', "'s worked"],
            explanation:
              'A temporary arrangement ("interim editor", "for the past three weeks") naturally uses the Present Perfect Continuous ("has been working"); Simple is also acceptable.',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '23.2',
        type: 'multiple_choice',
        title: 'Selecting the Accurate Aspect',
        instructions: 'Choose the option that best completes each sentence.',
        items: [
          {
            id: 'b2-01-5',
            prompt: 'My boots are soaked because I {{blank}} through flooded footpaths for the past hour.',
            options: [
              'have walked',
              'have been walking',
              'am walking',
              'was walking',
            ],
            acceptedAnswers: ['have been walking'],
            explanation:
              'The present physical effect ("My boots are soaked") combined with duration ("for the past hour") requires the Present Perfect Continuous.',
            studySectionRef: 'A',
          },
          {
            id: 'b2-01-6',
            prompt: 'The committee {{blank}} the budget three times already, yet the figures still fail to balance.',
            options: [
              'has been revising',
              'is revising',
              'has revised',
              'revised',
            ],
            acceptedAnswers: ['has revised'],
            explanation:
              'When specifying how many times an action has taken place ("three times already"), use the Present Perfect Simple.',
            studySectionRef: 'A',
          },
          {
            id: 'b2-01-7',
            prompt: 'This corner building {{blank}} to the municipal archive since the end of the nineteenth century.',
            options: [
              'has been belonging',
              'belongs',
              'has belonged',
              'is belonging',
            ],
            acceptedAnswers: ['has belonged'],
            explanation:
              '"Belong" is a stative verb and cannot be used in continuous forms; duration up to now with "since" requires the Present Perfect Simple.',
            studySectionRef: 'B',
          },
          {
            id: 'b2-01-8',
            prompt: 'Look at how crisp the lawn looks—someone {{blank}} the grass while we were out.',
            options: [
              'has been mowing',
              'has mown',
              'mowed',
              'had been mowing',
            ],
            acceptedAnswers: ['has mown'],
            explanation:
              'The sentence highlights the finished result ("how crisp the lawn looks" = the job is completely done), so the Present Perfect Simple ("has mown") is most accurate.',
            studySectionRef: 'A',
          },
        ],
      },
      {
        id: '23.3',
        type: 'error_correction',
        title: 'Inspect & Correct Aspect Errors',
        instructions:
          'Identify the grammatical error and write the corrected phrase or full sentence. If the sentence is already correct, type OK.',
        items: [
          {
            id: 'b2-01-9',
            prompt: 'How many pages of the annual report have you been translating so far?',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'have you translated',
              'How many pages of the annual report have you translated so far',
            ],
            explanation:
              'Questions asking "How many...?" focus on completed quantity and require the Present Perfect Simple ("have you translated").',
            studySectionRef: 'A',
          },
          {
            id: 'b2-01-10',
            prompt: 'I have been knowing my business partner ever since we shared a flat at university.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'have known',
              "'ve known",
              'I have known my business partner ever since we shared a flat at university',
              "I've known my business partner ever since we shared a flat at university",
            ],
            explanation:
              '"Know" is a stative verb and cannot take "-ing"; use "have known".',
            studySectionRef: 'B',
          },
          {
            id: 'b2-01-11',
            prompt: 'Has the courier been waiting outside in the rain for long?',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation:
              'This sentence is completely accurate: "wait" is a dynamic verb expressing ongoing duration up to the present.',
            studySectionRef: 'A',
          },
          {
            id: 'b2-01-12',
            prompt: 'She has been losing her keycard twice this month, so security issued a warning.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'has lost',
              "'s lost",
              'She has lost her keycard twice this month, so security issued a warning',
              "She's lost her keycard twice this month, so security issued a warning",
            ],
            explanation:
              'Both the punctual nature of "lose" and the counted frequency ("twice this month") require the Present Perfect Simple ("has lost").',
            studySectionRef: 'A',
          },
        ],
      },
    ],
  },

  // ============================================================================
  // UNIT 24: Narrative Tenses Combined
  // ============================================================================
  {
    id: 'b2-02',
    unitNumber: 24,
    level: 'B2',
    category: 'Aspect & Future',
    title: 'Narrative Tenses Combined',
    subtitle: 'Integrating Past Simple, Past Continuous, Past Perfect Simple, and Past Perfect Continuous in storytelling',
    estimatedMinutes: 14,
    studySections: [
      {
        id: 'A',
        title: 'Main Events vs Background Scenes (Past Simple & Past Continuous)',
        explanation: [
          'In a narrative, the Past Simple drives the storyline forward by presenting completed actions in chronological order.',
          'The Past Continuous (was/were + -ing) sets the scene or describes an ongoing background activity that was already in progress when a shorter Past Simple event interrupted it or occurred alongside it.',
          'Two simultaneous background activities can both take the Past Continuous ("While the pianist was rehearsing, the stage crew were adjusting the spotlights").',
        ],
        examples: [
          {
            english: 'As the ferry was approaching the harbour, a thick fog rolled across the pier.',
            note: 'Ongoing background scene ("was approaching") interrupted by a sudden main event ("rolled").',
          },
          {
            english: 'I unlocked the studio, switched on the monitor, and noticed the missing file.',
            note: 'Sequential finished events use the Past Simple.',
            wrong: 'I was unlocking the studio, switched on the monitor, and noticed the missing file.',
          },
        ],
        comparisonTable: {
          headers: ['Narrative Tense', 'Role in a Story'],
          rows: [
            ['Past Simple', 'Sequential main events and completed actions'],
            ['Past Continuous', 'Background setting and actions in progress at a past moment'],
            ['Past Perfect Simple', 'Earlier completed actions or states prior to the main past time'],
            ['Past Perfect Continuous', 'Continuous duration or visible cause leading up to a past point'],
          ],
        },
        pitfallNote:
          'Avoid using the Past Continuous for a sequence of rapid, finished actions; save it for atmospheric background or actions interrupted mid-way.',
      },
      {
        id: 'B',
        title: 'Retrospective Depth: Past Perfect Simple vs Past Perfect Continuous',
        explanation: [
          'Use the Past Perfect Simple (had + past participle) to step backwards from the main past timeline and show that an event happened earlier, or to report a completed quantity or stative condition before a past moment.',
          'Use the Past Perfect Continuous (had been + -ing) to emphasise the uninterrupted duration of an activity up to a past turning point, or to explain a visible past state (e.g., why someone looked exhausted or why the ground was muddy).',
          'As in the present, stative verbs (know, own, believe, be) remain in the Past Perfect Simple even when "for" or "since" describes duration before a past event.',
        ],
        examples: [
          {
            english: 'By the time the paramedics reached the chalet, the hikers had already lit a fire.',
            note: 'Completed action prior to the past anchor ("reached") -> Past Perfect Simple.',
            wrong: 'By the time the paramedics reached the chalet, the hikers already lit a fire.',
          },
          {
            english: 'Her hands were trembling because she had been climbing in freezing wind for three hours.',
            note: 'Duration and visible past cause ("were trembling") -> Past Perfect Continuous.',
          },
          {
            english: 'They had owned the bookshop for forty years before they finally retired in 2021.',
            note: 'Stative verb ("own") stays in Past Perfect Simple despite "for forty years".',
            wrong: 'They had been owning the bookshop for forty years before they finally retired in 2021.',
          },
        ],
        pitfallNote:
          'When events are listed strictly in the order they occurred with "after" or "before", Past Simple is sometimes acceptable, but "by the time" and backward jumps require the Past Perfect to prevent ambiguity.',
      },
    ],
    exerciseGroups: [
      {
        id: '24.1',
        type: 'gap_fill',
        title: 'Weaving the Narrative Timeline',
        instructions:
          'Complete each sentence with the most accurate past tense (Past Simple, Past Continuous, Past Perfect Simple, or Past Perfect Continuous).',
        items: [
          {
            id: 'b2-02-1',
            prompt: 'When we stepped onto the terrace, the streets were glistening because it {{blank}} heavily all night.',
            hintWord: '(rain)',
            acceptedAnswers: ['had been raining', "'d been raining"],
            explanation:
              'Visible past evidence ("the streets were glistening") caused by an extended earlier activity ("all night") calls for the Past Perfect Continuous.',
            studySectionRef: 'B',
          },
          {
            id: 'b2-02-2',
            prompt: 'While the curator {{blank}} the glass display case, a sudden power cut plunged the wing into darkness.',
            hintWord: '(seal)',
            acceptedAnswers: ['was sealing'],
            explanation:
              'An ongoing background action interrupted by a sudden main event ("plunged") takes the Past Continuous.',
            studySectionRef: 'A',
          },
          {
            id: 'b2-02-3',
            prompt: 'By the time the rescue boat arrived, the crew {{blank}} five distress flares without success.',
            hintWord: '(launch)',
            acceptedAnswers: ['had launched', "'d launched"],
            explanation:
              'A completed countable action ("five distress flares") occurring prior to a past anchor ("arrived") requires the Past Perfect Simple.',
            studySectionRef: 'B',
          },
          {
            id: 'b2-02-4',
            prompt: 'Dr Patel {{blank}} her notes, turned off the projector, and invited questions from the floor.',
            hintWord: '(gather)',
            acceptedAnswers: ['gathered'],
            explanation:
              'A series of consecutive completed actions in the main storyline uses the Past Simple.',
            studySectionRef: 'A',
          },
        ],
      },
      {
        id: '24.2',
        type: 'key_word_transformation',
        title: 'Key Word Transformation',
        instructions:
          'Complete the second sentence so that it has a similar meaning to the first sentence, using between 2 and 5 words including the word given.',
        items: [
          {
            id: 'b2-02-5',
            prompt: 'We started restoring the clock tower two years before the museum opened.',
            contextLeadIn: 'When the museum opened, we ',
            contextEnding: ' the clock tower for two years.',
            keyWord: 'RESTORING',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ['had been restoring', "'d been restoring"],
            partialMatchClauses: [['had been', "'d been"], ['restoring']],
            explanation:
              'An ongoing activity that began earlier and continued up to a past anchor ("When the museum opened") requires the Past Perfect Continuous.',
            studySectionRef: 'B',
          },
          {
            id: 'b2-02-6',
            prompt: 'First the keynote speaker left the stage, and then the journalists rushed forward.',
            contextLeadIn: 'By the time the journalists rushed forward, the keynote speaker ',
            contextEnding: ' the stage.',
            keyWord: 'ALREADY',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ['had already left', "'d already left"],
            partialMatchClauses: [['had already', "'d already"], ['already left']],
            explanation:
              'With "By the time + Past Simple", an action completed beforehand takes the Past Perfect Simple ("had already left").',
            studySectionRef: 'B',
          },
          {
            id: 'b2-02-7',
            prompt: 'Nadia was halfway through writing her speech when the printer broke down.',
            contextLeadIn: 'The printer broke down while Nadia ',
            contextEnding: ' her speech.',
            keyWord: 'WAS',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ['was writing', 'was still writing'],
            partialMatchClauses: [['was'], ['writing']],
            explanation:
              'An interrupted background action in progress at a past moment takes the Past Continuous after "while".',
            studySectionRef: 'A',
          },
          {
            id: 'b2-02-8',
            prompt: 'The last time I saw my cousin was six months before the wedding.',
            contextLeadIn: 'At the wedding, I ',
            contextEnding: ' my cousin for six months.',
            keyWord: 'SEEN',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ['had not seen', "hadn't seen"],
            partialMatchClauses: [['had not', "hadn't"], ['seen']],
            explanation:
              'A negative state persisting up to a past event ("At the wedding") uses the Past Perfect Simple ("had not seen" / "hadn\'t seen").',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '24.3',
        type: 'error_correction',
        title: 'Spot & Correct Narrative Tense Errors',
        instructions:
          'Identify the grammatical error and type the corrected phrase or full sentence. If the sentence is already correct, type OK.',
        items: [
          {
            id: 'b2-02-9',
            prompt: 'She had been knowing the truth about the forged signature for weeks before she spoke up.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'had known',
              "'d known",
              'She had known the truth about the forged signature for weeks before she spoke up',
              "She'd known the truth about the forged signature for weeks before she spoke up",
            ],
            explanation:
              '"Know" is a stative verb and cannot take the Past Perfect Continuous; use the Past Perfect Simple ("had known").',
            studySectionRef: 'B',
          },
          {
            id: 'b2-02-10',
            prompt: 'While I was crossing the footbridge, I was noticing a kingfisher perched on the rail.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'noticed',
              'I noticed',
              'While I was crossing the footbridge, I noticed a kingfisher perched on the rail',
            ],
            explanation:
              'The sudden perception ("noticed") is a brief completed event interrupting the background action ("was crossing"), so it requires the Past Simple.',
            studySectionRef: 'A',
          },
          {
            id: 'b2-02-11',
            prompt: 'The runners were exhausted because they had been sprinting uphill against a headwind.',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation:
              'Accurate use of the Past Perfect Continuous to explain the cause of a past physical state ("were exhausted").',
            studySectionRef: 'B',
          },
          {
            id: 'b2-02-12',
            prompt: 'When we reached the box office, all the front-row seats were already sold out an hour earlier.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'had already sold out',
              'had already been sold out',
              'When we reached the box office, all the front-row seats had already sold out an hour earlier',
              'When we reached the box office, all the front-row seats had already been sold out an hour earlier',
            ],
            explanation:
              'Because the tickets sold out prior to the main past point ("When we reached"), use the Past Perfect ("had already sold out").',
            studySectionRef: 'B',
          },
        ],
      },
    ],
  },

  // ============================================================================
  // UNIT 25: Past Habits vs Familiarity: used to, would & be / get used to + -ing
  // ============================================================================
  {
    id: 'b2-03',
    unitNumber: 25,
    level: 'B2',
    category: 'Aspect & Future',
    title: 'Past Habits vs Familiarity: used to, would & be / get used to',
    subtitle: 'Contrasting discontinued past habits and states with present or developing familiarity',
    estimatedMinutes: 13,
    studySections: [
      {
        id: 'A',
        title: 'Discontinued Past Habits & States: used to vs would',
        explanation: [
          'Use "used to + bare infinitive" for repeated past actions OR past states and situations that are no longer true today. In negatives and questions, drop the "-d": "didn\'t use to" and "Did you use to...?"',
          'Use "would + bare infinitive" ONLY for repeated, typical past actions (often nostalgic or narrative, supported by a past time frame). Never use "would" for past states with stative verbs such as be, live, have, own, know, or like.',
          'Neither "used to" nor "would" can be used for a single event on one specific occasion, or when stating exact duration or frequency (use the Past Simple instead: "I visited Lisbon twice in 2018").',
        ],
        examples: [
          {
            english: 'Every summer, my grandfather would wake at dawn and mend the fishing nets.',
            note: 'Repeated dynamic past actions within a clear past context -> "would" is natural.',
          },
          {
            english: 'There used to be a timber warehouse where the concert hall now stands.',
            note: 'Past state ("be") -> only "used to" is grammatical.',
            wrong: 'There would be a timber warehouse where the concert hall now stands.',
          },
          {
            english: 'We visited Prague three times between 2015 and 2019.',
            note: 'Specific countable occasions require the Past Simple, not "used to" or "would".',
            wrong: 'We used to visit Prague three times between 2015 and 2019.',
          },
        ],
        comparisonTable: {
          headers: ['Structure', 'Allowed Meaning & Grammar'],
          rows: [
            ['used to + infinitive', 'Past repeated actions AND past states (be, live, have, know)'],
            ['would + infinitive', 'Past repeated dynamic actions ONLY (never past states)'],
            ['be used to + noun / -ing', 'Be accustomed or familiar (past, present, or future)'],
            ['get used to + noun / -ing', 'Become accustomed over time (process of adapting)'],
          ],
        },
        pitfallNote:
          'Always check whether the verb after a past-habit gap is stative (live, own, be, believe). If it is a state, "would" is impossible—use "used to".',
      },
      {
        id: 'B',
        title: 'Familiarity & Adaptation: be used to vs get used to + -ing',
        explanation: [
          'In "be used to" and "get used to", the word "used" is an adjective meaning "accustomed" and "to" is a PREPOSITION, not part of an infinitive. Therefore, it must be followed by a noun phrase, a pronoun, or an "-ing" gerund.',
          '"Be used to" describes an established state of familiarity ("I am used to working night shifts"). "Get used to" describes the gradual process of adapting to something new or initially strange ("It took months to get used to driving on the left").',
          'Unlike modal "used to + infinitive" (which is fixed in the past), "be used to" and "get used to" can be conjugated in any tense: present, past, future ("will get used to"), or after modals ("must get used to").',
        ],
        examples: [
          {
            english: 'After six months in Reykjavik, Omar is finally used to cycling in strong wind.',
            note: '"to" is a preposition -> followed by "-ing" ("cycling").',
            wrong: 'After six months in Reykjavik, Omar is finally used to cycle in strong wind.',
          },
          {
            english: 'You will soon get used to the faster pace of the newsroom.',
            note: '"get used to" + noun phrase expresses gradual adaptation in the future.',
          },
          {
            english: 'Did you use to commute by ferry before the bridge opened?',
            note: 'Questions about past habits drop the "-d" in "use to".',
            wrong: 'Did you used to commute by ferry before the bridge opened?',
          },
        ],
        pitfallNote:
          'Never write "am used to wake up" or "getting used to live"—because "to" is a preposition here, the following verb must always end in "-ing".',
      },
    ],
    exerciseGroups: [
      {
        id: '25.1',
        type: 'multiple_choice',
        title: 'Habits, States & Familiarity',
        instructions: 'Choose the option that accurately completes each sentence.',
        items: [
          {
            id: 'b2-03-1',
            prompt: 'My aunt {{blank}} a tiny ceramic workshop overlooking the bay before she retired to the mountains.',
            options: [
              'used to own',
              'would own',
              'was used to owning',
              'got used to own',
            ],
            acceptedAnswers: ['used to own'],
            explanation:
              '"Own" is a stative verb, so "would own" is ungrammatical for a past state; "used to own" is required.',
            studySectionRef: 'A',
          },
          {
            id: 'b2-03-2',
            prompt: 'Moving from a quiet village to central Tokyo was overwhelming, and it took me months to {{blank}} the crowds.',
            options: [
              'used to',
              'get used to',
              'be use to',
              'would get used',
            ],
            acceptedAnswers: ['get used to'],
            explanation:
              '"Get used to + noun" expresses the gradual process of adapting to an unfamiliar situation.',
            studySectionRef: 'B',
          },
          {
            id: 'b2-03-3',
            prompt: 'Whenever winter storms hit the valley, the neighbours {{blank}} around the stove and trade stories.',
            options: [
              'were used to gather',
              'got used to gather',
              'would gather',
              'use to gather',
            ],
            acceptedAnswers: ['would gather'],
            explanation:
              'A repeated dynamic action set within a past habitual time frame ("Whenever winter storms hit...") naturally uses "would gather".',
            studySectionRef: 'A',
          },
          {
            id: 'b2-03-4',
            prompt: 'As an experienced paramedic, Clara is completely {{blank}} under intense time pressure.',
            options: [
              'used to work',
              'used to working',
              'use to working',
              'would work',
            ],
            acceptedAnswers: ['used to working'],
            explanation:
              'After "be used to" (meaning accustomed to), "to" is a preposition and takes the "-ing" form ("working").',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '25.2',
        type: 'key_word_transformation',
        title: 'Key Word Transformation',
        instructions:
          'Complete the second sentence using between 2 and 5 words, including the key word in capitals.',
        items: [
          {
            id: 'b2-03-5',
            prompt: 'Working the early shift still feels strange to our new trainee.',
            contextLeadIn: 'Our new trainee ',
            contextEnding: ' the early shift yet.',
            keyWord: 'USED',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ['is not used to working', "isn't used to working"],
            partialMatchClauses: [['is not used', "isn't used"], ['used to working']],
            explanation:
              'Lack of familiarity is expressed with "not be used to + -ing" or "not have got used to + -ing".',
            studySectionRef: 'B',
          },
          {
            id: 'b2-03-6',
            prompt: 'Did you often take the night train when you lived in northern Italy?',
            contextLeadIn: '',
            contextEnding: ' the night train when you lived in northern Italy?',
            keyWord: 'USE',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ['Did you use to take', 'Did you use to catch'],
            partialMatchClauses: [['Did you use'], ['use to take', 'use to catch']],
            explanation:
              'Questions about discontinued past habits use "Did + subject + use to + infinitive" (without "-d").',
            studySectionRef: 'A',
          },
          {
            id: 'b2-03-7',
            prompt: 'At first I hated wearing safety goggles, though I gradually found them comfortable.',
            contextLeadIn: 'At first I hated safety goggles, though I gradually ',
            contextEnding: ' them.',
            keyWord: 'GOT',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ['got used to wearing'],
            partialMatchClauses: [['got used to'], ['used to wearing']],
            explanation:
              'Becoming accustomed to something over time uses "get used to + -ing" ("got used to wearing").',
            studySectionRef: 'B',
          },
          {
            id: 'b2-03-8',
            prompt: 'There was a small botanical garden behind the library years ago.',
            contextLeadIn: 'There ',
            contextEnding: ' a small botanical garden behind the library.',
            keyWord: 'BE',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ['used to be'],
            partialMatchClauses: [['used to'], ['to be']],
            explanation:
              'Discontinued past existence ("There was...") uses "used to be" (never "would be").',
            studySectionRef: 'A',
          },
        ],
      },
      {
        id: '25.3',
        type: 'error_correction',
        title: 'Spot & Correct Habit & Familiarity Errors',
        instructions:
          'Identify the grammatical error and type the corrected phrase or full sentence. If the sentence is already correct, type OK.',
        items: [
          {
            id: 'b2-03-9',
            prompt: 'Before the motorway was built, my grandparents would live in an isolated farmhouse.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'used to live',
              'Before the motorway was built, my grandparents used to live in an isolated farmhouse',
            ],
            explanation:
              '"Live" here describes a long-term past state rather than a repeated action, so "would" is not possible; use "used to live".',
            studySectionRef: 'A',
          },
          {
            id: 'b2-03-10',
            prompt: 'It took our rescue dog several weeks to get used to sleep indoors during winter.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'sleeping',
              'to get used to sleeping',
              'It took our rescue dog several weeks to get used to sleeping indoors during winter',
            ],
            explanation:
              'In "get used to", "to" is a preposition and must be followed by "-ing" ("sleeping"), not a bare infinitive.',
            studySectionRef: 'B',
          },
          {
            id: 'b2-03-11',
            prompt: 'Did the interns use to prepare the weekly briefing slides before the software upgrade?',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation:
              'Correct question form: "Did + subject + use to + bare infinitive".',
            studySectionRef: 'A',
          },
          {
            id: 'b2-03-12',
            prompt: 'I didn’t used to enjoy spicy food, yet now I cook curries every weekend.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              "didn't use to",
              'did not use to',
              'use to',
              "I didn't use to enjoy spicy food, yet now I cook curries every weekend",
              'I did not use to enjoy spicy food, yet now I cook curries every weekend',
            ],
            explanation:
              'After the auxiliary "didn\'t", use the base form "use to" without the "-d".',
            studySectionRef: 'A',
          },
        ],
      },
    ],
  },

  // ============================================================================
  // UNIT 26: Future Continuous & Future Perfect
  // ============================================================================
  {
    id: 'b2-04',
    unitNumber: 26,
    level: 'B2',
    category: 'Aspect & Future',
    title: 'Future Continuous & Future Perfect',
    subtitle: 'Describing actions in progress at a future moment versus actions completed or ongoing up to a future deadline',
    estimatedMinutes: 13,
    studySections: [
      {
        id: 'A',
        title: 'Future Continuous: Actions in Progress & Polite Enquiries',
        explanation: [
          'Form the Future Continuous with "will be + -ing". Use it to describe an activity that will already be in progress at a specific moment in the future (e.g., "This time tomorrow, we will be crossing the Alps").',
          'It is also widely used to describe an event that will happen naturally as part of an established routine or schedule, and to make polite, non-intrusive enquiries about someone’s existing plans without sounding demanding ("Will you be using the projector later?").',
          'As with other continuous tenses, stative verbs (know, own, need, belong) do not take the Future Continuous.',
        ],
        examples: [
          {
            english: 'At 10:30 tomorrow morning, the board will be interviewing the final candidate.',
            note: 'Action in progress at a stated future time.',
            wrong: 'At 10:30 tomorrow morning, the board will have interviewed the final candidate for two hours.',
          },
          {
            english: 'Will you be passing the post office on your way home this evening?',
            note: 'Polite, indirect enquiry about an existing routine plan.',
          },
        ],
        comparisonTable: {
          headers: ['Future Aspect', 'Core Focus & Typical Time Markers'],
          rows: [
            ['Future Continuous (will be -ing)', 'In progress at a future point ("this time next week", "at 8 p.m.")'],
            ['Future Perfect Simple (will have + pp)', 'Completed by a future deadline ("by Friday", "before noon")'],
            ['Future Perfect Continuous (will have been -ing)', 'Total duration up to a future point ("for ten years by May")'],
          ],
        },
        pitfallNote:
          'Do not confuse "at 5 p.m." (a point during an ongoing action -> Future Continuous) with "by 5 p.m." (a deadline for completion -> Future Perfect).',
      },
      {
        id: 'B',
        title: 'Future Perfect Simple & Future Perfect Continuous',
        explanation: [
          'Form the Future Perfect Simple with "will have + past participle". Use it to look back from a future point and state that an action will already be finished by then—typically paired with "by + time", "by the time + present simple", or "before".',
          'Form the Future Perfect Continuous with "will have been + -ing". Use it to measure how long an ongoing activity will have lasted when we reach a future milestone ("By July, I will have been teaching here for six years").',
          'Remember two strict limits: (1) stative verbs (know, be, own) use Future Perfect Simple even with "for + duration", and (2) never use "will" inside a "by the time" or "when" time clause—use the Present Simple instead.',
        ],
        examples: [
          {
            english: 'By the time the guests arrive, the caterers will have set out every dish.',
            note: 'Completed before a future point; note Present Simple ("arrive") in the time clause.',
            wrong: 'By the time the guests will arrive, the caterers will have set out every dish.',
          },
          {
            english: 'Next September, Dr Okafor will have been researching marine acoustics for two decades.',
            note: 'Accumulated duration of a dynamic activity up to a future milestone.',
          },
          {
            english: 'By Friday, we will have known the results for a full fortnight.',
            note: 'Stative verb ("know") takes Future Perfect Simple, not Continuous.',
            wrong: 'By Friday, we will have been knowing the results for a full fortnight.',
          },
        ],
        pitfallNote:
          'Never put "will" after "by the time", "when", or "before" in future time clauses: say "By the time the train reaches York", not "By the time the train will reach York".',
      },
    ],
    exerciseGroups: [
      {
        id: '26.1',
        type: 'gap_fill',
        title: 'In Progress vs Completed by a Deadline',
        instructions:
          'Complete each sentence using the Future Continuous, Future Perfect Simple, or Future Perfect Continuous of the verb in brackets.',
        items: [
          {
            id: 'b2-04-1',
            prompt: 'This time next Saturday, we {{blank}} across the Aegean Sea on the overnight ferry.',
            hintWord: '(sail)',
            acceptedAnswers: ['will be sailing', "'ll be sailing"],
            explanation:
              '"This time next Saturday" marks an activity in progress at a specific future moment -> Future Continuous.',
            studySectionRef: 'A',
          },
          {
            id: 'b2-04-2',
            prompt: 'By five o’clock this afternoon, the engineers {{blank}} all twelve turbines.',
            hintWord: '(inspect)',
            acceptedAnswers: ['will have inspected', "'ll have inspected"],
            explanation:
              'A deadline ("By five o’clock") plus a completed quantity ("all twelve turbines") requires the Future Perfect Simple.',
            studySectionRef: 'B',
          },
          {
            id: 'b2-04-3',
            prompt: 'When the clock strikes midnight, the orchestra {{blank}} without a break for nearly three hours.',
            hintWord: '(perform)',
            acceptedAnswers: ['will have been performing', "'ll have been performing"],
            explanation:
              'Measuring the ongoing duration of a dynamic action up to a future milestone ("for nearly three hours") uses the Future Perfect Continuous.',
            studySectionRef: 'B',
          },
          {
            id: 'b2-04-4',
            prompt: 'By next April, my brother and his wife {{blank}} that bookshop for twenty years.',
            hintWord: '(own)',
            acceptedAnswers: ['will have owned', "'ll have owned"],
            explanation:
              'Because "own" is a stative verb, duration up to a future date uses the Future Perfect Simple rather than Continuous.',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '26.2',
        type: 'multiple_choice',
        title: 'Choose the Accurate Future Form',
        instructions: 'Select the option that best completes each sentence.',
        items: [
          {
            id: 'b2-04-5',
            prompt: '{{blank}} the studio camera tomorrow afternoon, or may I borrow it for the interview?',
            options: [
              'Will you have used',
              'Will you be using',
              'Will you have been using',
              'Do you use',
            ],
            acceptedAnswers: ['Will you be using'],
            explanation:
              'Polite, non-intrusive enquiries about someone’s existing plans use the Future Continuous ("Will you be using...?").',
            studySectionRef: 'A',
          },
          {
            id: 'b2-04-6',
            prompt: 'By the time the courier {{blank}}, the parcel will already have been sealed and labelled.',
            options: [
              'will arrive',
              'is arriving',
              'arrives',
              'will have arrived',
            ],
            acceptedAnswers: ['arrives'],
            explanation:
              'Future time clauses introduced by "By the time" require the Present Simple ("arrives"), never "will".',
            studySectionRef: 'B',
          },
          {
            id: 'b2-04-7',
            prompt: 'Don’t ring Hannah between seven and eight—she {{blank}} her evening violin lesson.',
            options: [
              'will have had',
              'will be having',
              'will have been having',
              'has',
            ],
            acceptedAnswers: ['will be having'],
            explanation:
              'An event in progress during a future interval ("between seven and eight") takes the Future Continuous.',
            studySectionRef: 'A',
          },
          {
            id: 'b2-04-8',
            prompt: 'Hopefully, the builders {{blank}} the roof repairs before the autumn rains begin.',
            options: [
              'will be finishing',
              'will have been finishing',
              'will have finished',
              'are finishing',
            ],
            acceptedAnswers: ['will have finished'],
            explanation:
              'Completion prior to a future event ("before the autumn rains begin") requires the Future Perfect Simple.',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '26.3',
        type: 'key_word_transformation',
        title: 'Key Word Transformation',
        instructions:
          'Complete the second sentence using between 2 and 5 words, including the key word in capitals.',
        items: [
          {
            id: 'b2-04-9',
            prompt: 'I expect to finish marking all sixty essays before Friday evening.',
            contextLeadIn: 'By Friday evening, I ',
            contextEnding: ' all sixty essays.',
            keyWord: 'MARKED',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ['will have marked', "'ll have marked"],
            partialMatchClauses: [['will have', "'ll have"], ['marked']],
            explanation:
              'Anticipated completion before a future deadline ("By Friday evening") uses the Future Perfect Simple ("will have marked").',
            studySectionRef: 'B',
          },
          {
            id: 'b2-04-10',
            prompt: 'Next month marks ten years since Maya joined the symphony orchestra.',
            contextLeadIn: 'Next month, Maya ',
            contextEnding: ' in the symphony orchestra for ten years.',
            keyWord: 'PLAYING',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ['will have been playing', "'ll have been playing"],
            partialMatchClauses: [['will have been', "'ll have been"], ['been playing']],
            explanation:
              'Accumulated duration up to a future date ("Next month... for ten years") uses the Future Perfect Continuous.',
            studySectionRef: 'B',
          },
          {
            id: 'b2-04-11',
            prompt: 'Is it convenient to ask if you plan to drive into town later today?',
            contextLeadIn: '',
            contextEnding: ' into town later today?',
            keyWord: 'DRIVING',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ['Will you be driving'],
            partialMatchClauses: [['Will you'], ['be driving']],
            explanation:
              'Polite enquiry about someone’s existing plan uses the Future Continuous ("Will you be driving...?").',
            studySectionRef: 'A',
          },
          {
            id: 'b2-04-12',
            prompt: 'Our flight takes off at 8:45, so at 9:15 we will be in mid-air.',
            contextLeadIn: 'At 9:15, we ',
            contextEnding: ' over the Channel.',
            keyWord: 'FLYING',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ['will be flying', "'ll be flying"],
            partialMatchClauses: [['will be', "'ll be"], ['flying']],
            explanation:
              'An action in progress at a specific future clock time ("At 9:15") requires the Future Continuous ("will be flying").',
            studySectionRef: 'A',
          },
        ],
      },
    ],
  },

  // ============================================================================
  // UNIT 27: Third Conditional
  // ============================================================================
  {
    id: 'b2-05',
    unitNumber: 27,
    level: 'B2',
    category: 'Hypotheticals & Past Modals',
    title: 'Third Conditional: Unreal Past Outcomes',
    subtitle: 'Imagining alternative past situations and their hypothetical past consequences',
    estimatedMinutes: 12,
    studySections: [
      {
        id: 'A',
        title: 'Core Structure & Modal Variations (would / could / might have)',
        explanation: [
          'Use the Third Conditional to speculate about how a finished past situation could have turned out differently. Because both the condition and the consequence lie completely in the past, neither can be altered.',
          'Standard pattern: If + past perfect (had + past participle), ... would / could / might + have + past participle. Choose "would have" for an expected or certain hypothetical outcome, "could have" for hypothetical ability or opportunity, and "might have" for a less certain possibility.',
          'Never use "would have" inside the "if"-clause. Also remember that spoken "\'d" represents "had" in the "if"-clause ("If I\'d known") and "would" in the main clause ("I\'d have called").',
        ],
        examples: [
          {
            english: 'If the crew had checked the pressure valve, the pipe would not have burst.',
            note: 'Standard third conditional: unreal past cause + certain unreal past result.',
            wrong: 'If the crew would have checked the pressure valve, the pipe would not have burst.',
          },
          {
            english: 'If we had left twenty minutes earlier, we might have caught the express coach.',
            note: '"Might have" signals a possible rather than guaranteed past outcome.',
          },
          {
            english: 'She could have won the scholarship if she had submitted her portfolio before the cutoff.',
            note: '"Could have" expresses hypothetical past ability or opportunity.',
          },
        ],
        comparisonTable: {
          headers: ['Third Conditional Variant', 'Meaning & Register'],
          rows: [
            ['If + past perfect, would have + pp', 'Certain counterfactual past result'],
            ['If + past perfect, could have + pp', 'Hypothetical past ability or opportunity'],
            ['If + past perfect, might have + pp', 'Tentative or possible past consequence'],
            ['Had + subject + (not) + pp, ...', 'Formal inversion omitting "if"'],
          ],
        },
        pitfallNote:
          'Do not put "would have" in the "if"-clause—even though it is common in casual speech in some regions, it is considered ungrammatical in standard B2 English.',
      },
      {
        id: 'B',
        title: 'Formal Inversion & Prepositional Alternatives',
        explanation: [
          'In formal or written English, "if" can be omitted by inverting "had" and the subject: "Had + subject + (not) + past participle". Notice that in negative inversions, "not" always follows the subject—never use "Hadn\'t" at the start of an inverted clause.',
          'You can also introduce a counterfactual past condition concisely with "If it hadn\'t been for + noun phrase", its formal inverted equivalent "Had it not been for + noun phrase", or "But for + noun phrase".',
        ],
        examples: [
          {
            english: 'Had the architect noticed the discrepancy earlier, the contractor would have saved thousands.',
            note: 'Formal inversion replacing "If the architect had noticed...".',
          },
          {
            english: 'Had it not been for the lifeguard’s swift reaction, the swimmer could have drowned.',
            note: 'Negative formal inversion: "not" goes after the subject ("it").',
            wrong: 'Hadn’t it been for the lifeguard’s swift reaction, the swimmer could have drowned.',
          },
          {
            english: 'But for the sudden thunderstorm, the open-air concert would have continued until midnight.',
            note: '"But for + noun phrase" replaces an entire negative third-conditional clause.',
          },
        ],
        pitfallNote:
          'In negative inverted clauses, always write "Had + subject + not + past participle" (e.g., "Had she not intervened"). Never start with "Hadn\'t she...".',
      },
    ],
    exerciseGroups: [
      {
        id: '27.1',
        type: 'gap_fill',
        title: 'Third Conditional Forms & Modals',
        instructions:
          'Complete each third conditional sentence using the prompt in brackets.',
        items: [
          {
            id: 'b2-05-1',
            prompt: 'If you {{blank}} the instructions carefully, you would not have assembled the frame backwards.',
            hintWord: '(read)',
            acceptedAnswers: ['had read', "'d read"],
            explanation:
              'The "if"-clause of a third conditional requires the past perfect ("had read").',
            studySectionRef: 'A',
          },
          {
            id: 'b2-05-2',
            prompt: 'The expedition {{blank}} the summit before dusk if the radio mast had not failed.',
            hintWord: '(might / reach)',
            acceptedAnswers: ['might have reached'],
            explanation:
              'Hypothetical past possibility in the main clause uses "might have + past participle".',
            studySectionRef: 'A',
          },
          {
            id: 'b2-05-3',
            prompt: '{{blank}} the backup generator, the laboratory samples would have spoiled overnight.',
            hintWord: '(had / it / not / be / for)',
            acceptedAnswers: ['Had it not been for'],
            explanation:
              'Formal negative inversion without "if": "Had + subject + not + been for".',
            studySectionRef: 'B',
          },
          {
            id: 'b2-05-4',
            prompt: 'If the cyclists {{blank}} helmets, their injuries would have been far more serious.',
            hintWord: '(not / wear)',
            acceptedAnswers: ['had not worn', "hadn't worn", 'had not been wearing', "hadn't been wearing"],
            explanation:
              'An unreal past condition in the negative uses the past perfect ("had not worn" / "hadn\'t worn").',
            studySectionRef: 'A',
          },
        ],
      },
      {
        id: '27.2',
        type: 'key_word_transformation',
        title: 'Key Word Transformation',
        instructions:
          'Complete the second sentence using between 2 and 5 words, including the key word in capitals.',
        items: [
          {
            id: 'b2-05-5',
            prompt: 'Because the ferry was cancelled, we didn’t reach the island before nightfall.',
            contextLeadIn: 'We ',
            contextEnding: ' the island before nightfall if the ferry had not been cancelled.',
            keyWord: 'COULD',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ['could have reached'],
            partialMatchClauses: [['could have'], ['have reached']],
            explanation:
              'Hypothetical past ability/opportunity is expressed with "could have + past participle".',
            studySectionRef: 'A',
          },
          {
            id: 'b2-05-6',
            prompt: 'I missed the deadline because nobody reminded me about the time-zone difference.',
            contextLeadIn: 'If someone had reminded me about the time-zone difference, I ',
            contextEnding: ' the deadline.',
            keyWord: 'MISSED',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ['would not have missed', "wouldn't have missed"],
            partialMatchClauses: [['would not have', "wouldn't have"], ['have missed']],
            explanation:
              'Negative counterfactual past outcome uses "would not have + past participle".',
            studySectionRef: 'A',
          },
          {
            id: 'b2-05-7',
            prompt: 'If the local residents hadn’t volunteered, the archive would have flooded.',
            contextLeadIn: '',
            contextEnding: ' local residents’ help, the archive would have flooded.',
            keyWord: 'FOR',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ['But for the', 'Had it not been for'],
            partialMatchClauses: [['But for', 'Had it not been'], ['for the', 'been for']],
            explanation:
              '"But for + noun phrase" or "Had it not been for" introduces a counterfactual past dependency.',
            studySectionRef: 'B',
          },
          {
            id: 'b2-05-8',
            prompt: 'If I had known the museum was shut on Mondays, I wouldn’t have travelled across town.',
            contextLeadIn: '',
            contextEnding: ' the museum was shut on Mondays, I wouldn’t have travelled across town.',
            keyWord: 'KNOWN',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ['Had I known', 'Had I known that'],
            partialMatchClauses: [['Had I'], ['I known']],
            explanation:
              'Formal inversion omits "if" by placing "Had" before the subject ("Had I known...").',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '27.3',
        type: 'error_correction',
        title: 'Spot & Correct Third Conditional Errors',
        instructions:
          'Identify the grammatical error and type the corrected phrase or full sentence. If the sentence is already correct, type OK.',
        items: [
          {
            id: 'b2-05-9',
            prompt: 'If the translator would have double-checked the footnote, the publisher would have approved the proof.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'had double-checked',
              'If the translator had double-checked the footnote, the publisher would have approved the proof',
            ],
            explanation:
              'Never use "would have" inside the "if"-clause; use the past perfect ("had double-checked").',
            studySectionRef: 'A',
          },
          {
            id: 'b2-05-10',
            prompt: "Hadn't the pilot spotted the crosswind early, the landing would have been far rougher.",
            isSentenceCorrect: false,
            acceptedAnswers: [
              'Had the pilot not spotted',
              'If the pilot had not spotted',
              "If the pilot hadn't spotted",
              'Had the pilot not spotted the crosswind early, the landing would have been far rougher',
              'If the pilot had not spotted the crosswind early, the landing would have been far rougher',
            ],
            explanation:
              'Do not contract "had not" before the subject in an inverted conditional; write "Had the pilot not spotted".',
            studySectionRef: 'B',
          },
          {
            id: 'b2-05-11',
            prompt: 'We might have avoided the traffic jam altogether if we had taken the coastal bypass.',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation:
              'Grammatically accurate third conditional using "might have + past participle" for a possible past result.',
            studySectionRef: 'A',
          },
          {
            id: 'b2-05-12',
            prompt: 'If she had told me about the allergy yesterday, I wouldn’t buy shellfish for dinner.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              "wouldn't have bought",
              'would not have bought',
              "If she had told me about the allergy yesterday, I wouldn't have bought shellfish for dinner",
              'If she had told me about the allergy yesterday, I would not have bought shellfish for dinner',
            ],
            explanation:
              'Both the condition and the dinner happened yesterday (finished past), so the main clause requires "wouldn\'t have bought".',
            studySectionRef: 'A',
          },
        ],
      },
    ],
  },

  // ============================================================================
  // UNIT 28: Mixed Conditionals & Condition Linkers
  // ============================================================================
  {
    id: 'b2-06',
    unitNumber: 28,
    level: 'B2',
    category: 'Hypotheticals & Past Modals',
    title: 'Mixed Conditionals & Condition Linkers',
    subtitle: 'Connecting past causes to present outcomes, permanent traits to past events, and using precise condition linkers',
    estimatedMinutes: 14,
    studySections: [
      {
        id: 'A',
        title: 'Mixed Conditionals: Cross-Time Cause and Effect',
        explanation: [
          'Mixed conditionals combine clauses from Second and Third Conditionals when the condition and the result belong to different time frames.',
          'Pattern 1 (Past Action -> Present Result): If + past perfect, ... would / could / might + bare infinitive. Time markers such as "now", "today", or "still" in the main clause confirm that the consequence exists in the present.',
          'Pattern 2 (Permanent Present State -> Past Result): If + past simple (or "were"), ... would / could / might + have + past participle. Use this when an ongoing character trait, skill, or permanent fact affected a past event.',
        ],
        examples: [
          {
            english: 'If I had accepted that fellowship in Zurich, I would be speaking fluent German today.',
            note: 'Past decision ("had accepted") shaping a present situation ("today").',
            wrong: 'If I had accepted that fellowship in Zurich, I would have spoken fluent German today.',
          },
          {
            english: 'If David were less impulsive, he would not have signed the lease without reading the small print.',
            note: 'Ongoing personality trait ("were less impulsive") affecting a finished past action.',
          },
        ],
        comparisonTable: {
          headers: ['Pattern / Linker', 'Time Frame & Key Rule'],
          rows: [
            ['Past -> Present', 'If + past perfect, would + infinitive (often with "now" / "today")'],
            ['Present -> Past', 'If + past simple/were, would have + pp (ongoing trait -> past event)'],
            ['provided (that) / as long as', 'Means "only if"; followed by present tense for future meaning'],
            ['in case', 'Precaution ("because X might happen"); never means "if"'],
          ],
        },
        pitfallNote:
          'Watch for "now" or "today" in the main clause—if the consequence is still happening right now, use "would + infinitive" (or "would be -ing"), NOT "would have + pp".',
      },
      {
        id: 'B',
        title: 'Condition Linkers: provided (that), as long as, unless & in case',
        explanation: [
          '"Provided (that)", "providing (that)", "as long as", and "on condition that" mean "if and only if" and highlight a strict requirement. Like "if", they take a present tense (not "will") when referring to the future.',
          '"Unless" means "if ... not" in real or open conditions and is followed by a positive verb ("Unless the rain eases, we will postpone" = "If the rain does not ease...").',
          '"In case" expresses precaution against a possible future event—doing something beforehand so you are ready ("Take a spare battery in case the camera dies"). Never use "will" after "in case", and do not confuse "in case" (preventive preparation) with "if" (conditional trigger).',
        ],
        examples: [
          {
            english: 'You may borrow the archive maps provided that you return them by Friday.',
            note: 'Strict condition; uses Present Simple ("return") for future reference.',
            wrong: 'You may borrow the archive maps provided that you will return them by Friday.',
          },
          {
            english: 'Pack a lightweight waterproof jacket in case the weather turns on the ridge.',
            note: 'Precaution taken beforehand; "in case" takes Present Simple ("turns").',
            wrong: 'Pack a lightweight waterproof jacket in case the weather will turn on the ridge.',
          },
          {
            english: 'Unless we secure additional funding, the community clinic will close next spring.',
            note: '"Unless" already contains negative meaning ("if we do not").',
            wrong: 'Unless we don’t secure additional funding, the community clinic will close next spring.',
          },
        ],
        pitfallNote:
          'Never follow "provided that", "as long as", "unless", or "in case" with "will" for future reference, and never put a second negative inside an "unless"-clause.',
      },
    ],
    exerciseGroups: [
      {
        id: '28.1',
        type: 'multiple_choice',
        title: 'Cross-Time Logic & Condition Linkers',
        instructions: 'Choose the best option to complete each sentence.',
        items: [
          {
            id: 'b2-06-1',
            prompt: 'If Nora had saved her bonus instead of upgrading her car, she {{blank}} mortgage-free today.',
            options: [
              'would have been',
              'would be',
              'had been',
              'will be',
            ],
            acceptedAnswers: ['would be'],
            explanation:
              'Mixed conditional (past decision -> present result marked by "today"): use "would be".',
            studySectionRef: 'A',
          },
          {
            id: 'b2-06-2',
            prompt: 'If I {{blank}} better at mental arithmetic, I wouldn’t have needed a spreadsheet during the negotiation.',
            options: [
              'had been',
              'would be',
              'were',
              'have been',
            ],
            acceptedAnswers: ['were'],
            explanation:
              'A permanent present trait affecting a past event takes the past simple / "were" in the "if"-clause.',
            studySectionRef: 'A',
          },
          {
            id: 'b2-06-3',
            prompt: 'We kept a thermos of hot soup in the boot {{blank}} the mountain pass closed unexpectedly.',
            options: [
              'provided that',
              'as long as',
              'in case',
              'unless',
            ],
            acceptedAnswers: ['in case'],
            explanation:
              'Taking something beforehand as a precaution uses "in case".',
            studySectionRef: 'B',
          },
          {
            id: 'b2-06-4',
            prompt: 'The gallery will lend the painting {{blank}} the museum guarantees climate-controlled transport.',
            options: [
              'in case',
              'on condition that',
              'unless',
              'even if',
            ],
            acceptedAnswers: ['on condition that'],
            explanation:
              '"On condition that" introduces a strict requirement equivalent to "if and only if".',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '28.2',
        type: 'key_word_transformation',
        title: 'Key Word Transformation',
        instructions:
          'Complete the second sentence using between 2 and 5 words, including the key word in capitals.',
        items: [
          {
            id: 'b2-06-5',
            prompt: 'Because Leo isn’t fluent in Portuguese, he didn’t apply for the Lisbon posting.',
            contextLeadIn: 'If Leo ',
            contextEnding: ' Portuguese, he would have applied for the Lisbon posting.',
            keyWord: 'SPOKE',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ['spoke fluent'],
            partialMatchClauses: [['spoke'], ['fluent']],
            explanation:
              'Mixed conditional (present ability -> past action): "If Leo spoke fluent Portuguese, he would have applied...".',
            studySectionRef: 'A',
          },
          {
            id: 'b2-06-6',
            prompt: 'We missed the turning an hour ago, so we are stuck on this narrow lane now.',
            contextLeadIn: 'If we hadn’t missed the turning an hour ago, we ',
            contextEnding: ' on this narrow lane now.',
            keyWord: 'STUCK',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ['would not be stuck', "wouldn't be stuck"],
            partialMatchClauses: [['would not be', "wouldn't be"], ['be stuck']],
            explanation:
              'Mixed conditional (past mistake -> present consequence "now"): "would not be stuck".',
            studySectionRef: 'A',
          },
          {
            id: 'b2-06-7',
            prompt: 'You can use the rehearsal room as long as you leave the equipment tidy.',
            contextLeadIn: 'You can use the rehearsal room ',
            contextEnding: ' leave the equipment tidy.',
            keyWord: 'PROVIDED',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ['provided that you', 'provided you'],
            partialMatchClauses: [['provided'], ['that you', 'provided you']],
            explanation:
              '"Provided (that) + subject + present simple" expresses the same strict condition as "as long as".',
            studySectionRef: 'B',
          },
          {
            id: 'b2-06-8',
            prompt: 'Write down the confirmation code because the Wi-Fi might drop at the station.',
            contextLeadIn: 'Write down the confirmation code ',
            contextEnding: ' at the station.',
            keyWord: 'CASE',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ['in case the Wi-Fi drops'],
            partialMatchClauses: [['in case'], ['Wi-Fi drops']],
            explanation:
              'Precaution uses "in case + Present Simple" ("in case the Wi-Fi drops"), without "might" or "will".',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '28.3',
        type: 'error_correction',
        title: 'Spot & Correct Mixed & Linker Errors',
        instructions:
          'Identify the grammatical error and type the corrected phrase or full sentence. If the sentence is already correct, type OK.',
        items: [
          {
            id: 'b2-06-9',
            prompt: 'You may keep the studio key as long as you will lock the side gate before leaving.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'lock',
              'you lock',
              'You may keep the studio key as long as you lock the side gate before leaving',
            ],
            explanation:
              'Condition linkers like "as long as" take a present tense ("lock"), never "will", to refer to the future.',
            studySectionRef: 'B',
          },
          {
            id: 'b2-06-10',
            prompt: 'If I had taken that nutrition course last autumn, I would have felt far healthier right now.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'would feel',
              "'d feel",
              'would be feeling',
              'If I had taken that nutrition course last autumn, I would feel far healthier right now',
              "If I had taken that nutrition course last autumn, I'd feel far healthier right now",
            ],
            explanation:
              'The present time marker "right now" signals a mixed conditional result: use "would feel" rather than "would have felt".',
            studySectionRef: 'A',
          },
          {
            id: 'b2-06-11',
            prompt: 'Unless the supplier confirms delivery by noon, we will source the timber elsewhere.',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation:
              '"Unless" + affirmative Present Simple ("confirms") accurately expresses "if ... does not confirm".',
            studySectionRef: 'B',
          },
          {
            id: 'b2-06-12',
            prompt: 'Bring an extra memory card in case your camera will run out of space during the ceremony.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'runs out',
              'your camera runs out',
              'Bring an extra memory card in case your camera runs out of space during the ceremony',
            ],
            explanation:
              'Never use "will" after "in case"; use the Present Simple ("runs out").',
            studySectionRef: 'B',
          },
        ],
      },
    ],
  },

  // ============================================================================
  // UNIT 29: Wishes, Regrets & Preferences
  // ============================================================================
  {
    id: 'b2-07',
    unitNumber: 29,
    level: 'B2',
    category: 'Hypotheticals & Past Modals',
    title: 'Wishes, Regrets & Preferences',
    subtitle: "Using wish, if only, would rather, it's high time, and had better for unreal states, regrets, and urgent preferences",
    estimatedMinutes: 14,
    studySections: [
      {
        id: 'A',
        title: 'Wishes & Regrets: wish / if only + Past Simple, Past Perfect & would',
        explanation: [
          '"Wish" and the more emphatic "If only" shift the verb tense one step back to mark an unreal or counterfactual attitude.',
          '1. Present or future dissatisfaction: wish / if only + past simple (or formal "were" / "could") for states or abilities you want to be different right now ("I wish I lived closer to the station").',
          '2. Past regret: wish / if only + past perfect for completed past actions you cannot undo ("If only we had backed up the drive").',
          '3. Annoyance or desire for change: wish / if only + someone/something + would + bare infinitive. Never use "would" when the two subjects are identical ("I wish I would..." is wrong; use "I wish I could..." or a past simple verb).',
        ],
        examples: [
          {
            english: 'I wish our office had better natural light during winter.',
            note: 'Present counterfactual state -> past simple ("had").',
            wrong: 'I wish our office has better natural light during winter.',
          },
          {
            english: 'If only I had listened to the weather forecast before setting off.',
            note: 'Past regret -> past perfect ("had listened").',
            wrong: 'If only I would have listened to the weather forecast before setting off.',
          },
          {
            english: 'I wish the neighbours would stop practising the trumpet at midnight.',
            note: 'Different subject ("the neighbours") + "would" expresses irritation at a repeated habit.',
            wrong: 'I wish I would have more patience with noisy neighbours.',
          },
        ],
        comparisonTable: {
          headers: ['Expression', 'Grammar Pattern & Meaning'],
          rows: [
            ['wish / if only + past simple / were', 'Present counterfactual state ("I wish I were taller")'],
            ['wish / if only + past perfect', 'Past regret ("If only I hadn’t lost the receipt")'],
            ['wish / if only + other subject + would', 'Annoyance / desire for someone else to change'],
            ['would rather + same subject', 'Bare infinitive (present) or "have + pp" (past)'],
            ['would rather + different subject', 'Past simple (present/future) or past perfect (past)'],
            ["it's (high / about) time + subject + past simple", 'Overdue present action with mild urgency'],
            ['had better (not) + bare infinitive', 'Urgent warning or strong advice for now / near future'],
          ],
        },
        pitfallNote:
          'Never write "I wish I would..." about yourself or "If only I would have..." for a past regret—use "could" / past simple for the present, and past perfect for the past.',
      },
      {
        id: 'B',
        title: "Preferences & Urgent Warnings: would rather, it's high time & had better",
        explanation: [
          '"Would rather" depends on whether the subjects match. With ONE subject, use a bare infinitive for now/future ("I\'d rather stay home") or a perfect infinitive for the past ("I\'d rather have stayed"). With TWO different subjects, use Past Simple for present/future preference ("I\'d rather you didn\'t smoke inside") and Past Perfect for past preference ("I\'d rather you had told me earlier").',
          '"It\'s time", "It\'s high time", and "It\'s about time" + subject + Past Simple mean an action is overdue right now ("It\'s high time the council repaired that bridge").',
          '"Had better (not) + bare infinitive" gives urgent advice or a warning about a specific immediate situation—unlike "should", it implies negative consequences if ignored ("You\'d better leave now or you\'ll miss the coach").',
        ],
        examples: [
          {
            english: 'I’d rather you didn’t share the draft figures until Tuesday’s meeting.',
            note: 'Different subjects ("I" vs "you") + Past Simple for a present/future preference.',
            wrong: 'I’d rather you don’t share the draft figures until Tuesday’s meeting.',
          },
          {
            english: 'It’s high time the committee published its safety audit.',
            note: 'Overdue action -> Past Simple ("published").',
            wrong: 'It’s high time the committee publishes its safety audit.',
          },
          {
            english: 'You’d better not leave your passport in the hotel safe overnight.',
            note: 'Negative urgent warning: "had better not + bare infinitive" (never "to").',
            wrong: 'You’d better not to leave your passport in the hotel safe overnight.',
          },
        ],
        pitfallNote:
          'Never insert "to" after "would rather" or "had better", and never use a present verb after "It\'s high time + subject".',
      },
    ],
    exerciseGroups: [
      {
        id: '29.1',
        type: 'gap_fill',
        title: 'Wishes, Regrets & Unreal Past',
        instructions:
          'Complete each sentence with the correct verb form using the bracketed prompt.',
        items: [
          {
            id: 'b2-07-1',
            prompt: 'If only I {{blank}} my winter coat before we drove up to the pass yesterday.',
            hintWord: '(pack)',
            acceptedAnswers: ['had packed', "'d packed"],
            explanation:
              'A regret about a finished past action ("yesterday") requires "If only + past perfect" ("had packed").',
            studySectionRef: 'A',
          },
          {
            id: 'b2-07-2',
            prompt: 'I wish the delivery driver {{blank}} blocking our driveway every morning.',
            hintWord: '(stop)',
            acceptedAnswers: ['would stop'],
            explanation:
              'Annoyance at another person’s repeated behaviour uses "wish + subject + would + bare infinitive".',
            studySectionRef: 'A',
          },
          {
            id: 'b2-07-3',
            prompt: 'I’d rather you {{blank}} the client about the price increase before speaking to me first.',
            hintWord: '(not / email)',
            acceptedAnswers: ['had not emailed', "hadn't emailed"],
            explanation:
              'Two different subjects referring to a past event ("before speaking to me") require "would rather + subject + past perfect".',
            studySectionRef: 'B',
          },
          {
            id: 'b2-07-4',
            prompt: 'You {{blank}} that wet umbrella outside; the hallway rug is already soaked.',
            hintWord: '(had better / leave)',
            acceptedAnswers: ['had better leave', "'d better leave"],
            explanation:
              'Urgent advice for a specific immediate situation takes "had better + bare infinitive".',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '29.2',
        type: 'multiple_choice',
        title: 'Choose the Accurate Structure',
        instructions: 'Select the option that best completes each sentence.',
        items: [
          {
            id: 'b2-07-5',
            prompt: 'I wish I {{blank}} how to repair a bicycle puncture myself instead of waiting for a mechanic.',
            options: [
              'would know',
              'know',
              'knew',
              'have known',
            ],
            acceptedAnswers: ['knew'],
            explanation:
              'Present dissatisfaction about your own knowledge requires the past simple ("knew"); never use "would" with the same subject.',
            studySectionRef: 'A',
          },
          {
            id: 'b2-07-6',
            prompt: 'It’s high time the local authority {{blank}} the cracked paving stones outside the primary school.',
            options: [
              'replaces',
              'replaced',
              'will replace',
              'has replaced',
            ],
            acceptedAnswers: ['replaced'],
            explanation:
              '"It’s high time + subject" takes the past simple ("replaced") to express urgency about an overdue action.',
            studySectionRef: 'B',
          },
          {
            id: 'b2-07-7',
            prompt: 'We’re exhausted after the hike, so we’d rather {{blank}} in tonight than go to the reception.',
            options: [
              'to stay',
              'stayed',
              'stay',
              'staying',
            ],
            acceptedAnswers: ['stay'],
            explanation:
              'When "would rather" has the same subject ("we... we"), it is followed directly by a bare infinitive ("stay").',
            studySectionRef: 'B',
          },
          {
            id: 'b2-07-8',
            prompt: 'You’d better {{blank}} the server warning; if the drive fails, we will lose a week of recordings.',
            options: [
              'not ignore',
              'not to ignore',
              'didn’t ignore',
              'haven’t ignored',
            ],
            acceptedAnswers: ['not ignore'],
            explanation:
              'The negative of "had better" is "had better not + bare infinitive" ("not ignore").',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '29.3',
        type: 'key_word_transformation',
        title: 'Key Word Transformation',
        instructions:
          'Complete the second sentence using between 2 and 5 words, including the key word in capitals.',
        items: [
          {
            id: 'b2-07-9',
            prompt: 'I really regret not checking the train timetable before leaving home.',
            contextLeadIn: 'I ',
            contextEnding: ' the train timetable before leaving home.',
            keyWord: 'WISH',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ['wish I had checked', "wish I'd checked"],
            partialMatchClauses: [['wish I'], ['had checked', "'d checked"]],
            explanation:
              'Regret about a past action uses "wish + subject + past perfect" ("wish I had checked").',
            studySectionRef: 'A',
          },
          {
            id: 'b2-07-10',
            prompt: 'Please don’t open the window while the projector is running.',
            contextLeadIn: 'I ',
            contextEnding: ' open the window while the projector is running.',
            keyWord: 'RATHER',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ["would rather you didn't", 'would rather you did not'],
            partialMatchClauses: [['would rather'], ["you didn't", 'you did not']],
            explanation:
              'Different-subject present/future preference uses "would rather + subject + past simple".',
            studySectionRef: 'B',
          },
          {
            id: 'b2-07-11',
            prompt: 'You really ought to submit your expense claim before Friday.',
            contextLeadIn: 'It’s ',
            contextEnding: ' your expense claim.',
            keyWord: 'TIME',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ['(high) time you submitted', '(about) time you submitted'],
            partialMatchClauses: [['high time', 'about time', 'time'], ['you submitted']],
            explanation:
              '"It’s (high/about) time + subject + past simple" expresses that something should happen promptly.',
            studySectionRef: 'B',
          },
          {
            id: 'b2-07-12',
            prompt: 'I strongly advise you to back up those photos right away or you could lose them.',
            contextLeadIn: 'You ',
            contextEnding: ' those photos right away.',
            keyWord: 'BETTER',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ['had better back up', "'d better back up"],
            partialMatchClauses: [['had better', "'d better"], ['back up']],
            explanation:
              'Urgent advice with implied negative consequences uses "had better + bare infinitive".',
            studySectionRef: 'B',
          },
        ],
      },
    ],
  },

  // ============================================================================
  // UNIT 30: Past Modals of Deduction & Speculation
  // ============================================================================
  {
    id: 'b2-08',
    unitNumber: 30,
    level: 'B2',
    category: 'Hypotheticals & Past Modals',
    title: 'Past Modals of Deduction & Speculation',
    subtitle: "Evaluating past evidence with must have, can't / couldn't have, and may / might / could have",
    estimatedMinutes: 13,
    studySections: [
      {
        id: 'A',
        title: "Logical Certainty & Impossibility: must have vs can't / couldn't have",
        explanation: [
          'Use "must have + past participle" when present or past evidence leads you to a near-certain logical conclusion about what happened ("The grass is drenched—it must have rained overnight").',
          'To express logical impossibility—that something definitely did NOT happen—use "can\'t have + past participle" or "couldn\'t have + past participle". Never use "mustn\'t have" for negative deduction.',
          'When deducing an action that was in progress at a specific moment in the past, use the continuous form: "must / can\'t / couldn\'t have been + -ing" ("She can\'t have been listening if she missed the announcement").',
        ],
        examples: [
          {
            english: 'Owen’s laptop is still warm; he must have left the study only moments ago.',
            note: 'Strong positive deduction based on clear physical evidence.',
          },
          {
            english: 'Tessa can’t have sent that email—she has been offline in the mountains all week.',
            note: 'Logical impossibility uses "can\'t have" or "couldn\'t have", never "mustn\'t have".',
            wrong: 'Tessa mustn’t have sent that email—she has been offline all week.',
          },
          {
            english: 'They couldn’t have been concentrating on the road if they drove past two warning signs.',
            note: 'Continuous past deduction for an action in progress at a past moment.',
          },
        ],
        comparisonTable: {
          headers: ['Past Modal of Deduction', 'Degree of Certainty & Meaning'],
          rows: [
            ['must have + pp', 'Near-certainty that something happened (~95%)'],
            ["can't / couldn't have + pp", 'Near-certainty that something was impossible (~95% sure it did not)'],
            ['may / might / could have + pp', 'Uncertain possibility (~30–50% sure it happened)'],
            ['may not / might not have + pp', 'Uncertain possibility that something did NOT happen'],
          ],
        },
        pitfallNote:
          'Never use "mustn\'t have" to deduce that something did not happen! The opposite of "must have" in deduction is always "can\'t have" or "couldn\'t have".',
      },
      {
        id: 'B',
        title: 'Speculation & Possibility: may / might / could have',
        explanation: [
          'When evidence is inconclusive and several explanations are possible, use "may have", "might have", or "could have + past participle" ("The courier might have left the parcel with a neighbour").',
          'Be very careful with negative forms: "might not have" and "may not have" mean it is possible something did NOT happen ("He may not have seen your message yet"). By contrast, "couldn\'t have" means it was completely impossible.',
          'Note that "could have + past participle" can also describe a counterfactual past opportunity that was not taken, especially in non-deductive contexts ("I could have taken a taxi, but I chose to walk").',
        ],
        examples: [
          {
            english: 'I’m not sure why the alarm went off—a stray cat might have triggered the motion sensor.',
            note: 'Open speculation with incomplete evidence -> "might / may / could have".',
          },
          {
            english: 'Don’t assume she ignored your call; she may not have heard her phone in the workshop.',
            note: 'Possible negative explanation ("perhaps she didn\'t hear it").',
            wrong: 'She couldn’t have heard her phone—perhaps the workshop was noisy, or perhaps she left it on silent.',
          },
          {
            english: 'The hikers may have been resting in the shelter when the storm broke.',
            note: 'Uncertain speculation about a continuous action in progress.',
          },
        ],
        pitfallNote:
          'Distinguish "might not have + pp" (perhaps it did not happen) from "couldn\'t have + pp" (it is impossible that it happened). They are not interchangeable.',
      },
    ],
    exerciseGroups: [
      {
        id: '30.1',
        type: 'gap_fill',
        title: 'Deducing & Speculating About the Past',
        instructions:
          'Complete each sentence with an appropriate past modal of deduction or speculation using the prompt in brackets.',
        items: [
          {
            id: 'b2-08-1',
            prompt: 'Every seat in the café is taken and there are umbrellas dripping by the door—a tour group {{blank}} just minutes ago.',
            hintWord: '(must / arrive)',
            acceptedAnswers: ['must have arrived'],
            explanation:
              'Clear present evidence supports a near-certain logical deduction -> "must have arrived".',
            studySectionRef: 'A',
          },
          {
            id: 'b2-08-2',
            prompt: 'Marcus {{blank}} the museum yesterday; it has been closed for roof repairs all month.',
            hintWord: "(can't / visit)",
            acceptedAnswers: ["can't have visited", 'cannot have visited', "couldn't have visited", 'could not have visited'],
            explanation:
              'Logical impossibility about the past uses "can\'t / couldn\'t have + past participle".',
            studySectionRef: 'A',
          },
          {
            id: 'b2-08-3',
            prompt: 'Nobody answered the intercom when I rang, so they {{blank}} in the garden out back.',
            hintWord: '(might / work)',
            acceptedAnswers: ['might have been working', 'might have worked'],
            explanation:
              'An uncertain explanation about an action possibly in progress at that past moment uses "might have been working".',
            studySectionRef: 'B',
          },
          {
            id: 'b2-08-4',
            prompt: 'I wouldn’t jump to conclusions—the technician {{blank}} your email before leaving for the weekend.',
            hintWord: '(may / not / see)',
            acceptedAnswers: ['may not have seen'],
            explanation:
              'Uncertain negative possibility ("perhaps he didn\'t see it") uses "may not have seen".',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '30.2',
        type: 'multiple_choice',
        title: 'Weighing the Evidence',
        instructions: 'Choose the modal phrase that accurately matches the evidence in each sentence.',
        items: [
          {
            id: 'b2-08-5',
            prompt: 'Helena didn’t even own a driving licence in 2019, so she {{blank}} the van in that photo.',
            options: [
              'mustn’t have driven',
              'couldn’t have been driving',
              'might not have driven',
              'must have been driving',
            ],
            acceptedAnswers: ['couldn’t have been driving'],
            explanation:
              'Logical impossibility about an action in progress in the photo requires "couldn\'t have been driving" (never "mustn\'t have").',
            studySectionRef: 'A',
          },
          {
            id: 'b2-08-6',
            prompt: 'I can’t find my notebook anywhere—I suppose I {{blank}} it on the commuter train, though I’m not certain.',
            options: [
              'must have left',
              'can’t have left',
              'might have left',
              'mustn’t have left',
            ],
            acceptedAnswers: ['might have left'],
            explanation:
              '"I suppose... though I’m not certain" indicates open speculation, so "might have left" is the accurate choice.',
            studySectionRef: 'B',
          },
          {
            id: 'b2-08-7',
            prompt: 'Judging by the freshly painted shutters and swept steps, the new tenants {{blank}} in already.',
            options: [
              'must have moved',
              'can’t have moved',
              'may not have moved',
              'could move',
            ],
            acceptedAnswers: ['must have moved'],
            explanation:
              'Strong positive evidence ("freshly painted shutters and swept steps") leads to a near-certain conclusion -> "must have moved".',
            studySectionRef: 'A',
          },
          {
            id: 'b2-08-8',
            prompt: 'Why hasn’t Liam replied yet? It’s possible he {{blank}} his charger at the office.',
            options: [
              'couldn’t have forgotten',
              'may have forgotten',
              'mustn’t have forgotten',
              'can’t have forgotten',
            ],
            acceptedAnswers: ['may have forgotten'],
            explanation:
              '"It’s possible" signals uncertain speculation -> "may have forgotten".',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '30.3',
        type: 'error_correction',
        title: 'Spot & Correct Past Modal Errors',
        instructions:
          'Identify the grammatical error and type the corrected phrase or full sentence. If the sentence is already correct, type OK.',
        items: [
          {
            id: 'b2-08-9',
            prompt: 'David mustn’t have forged the signature; he was away on a research vessel with no internet access.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              "can't have forged",
              "couldn't have forged",
              'cannot have forged',
              'could not have forged',
              "David can't have forged the signature; he was away on a research vessel with no internet access",
              "David couldn't have forged the signature; he was away on a research vessel with no internet access",
            ],
            explanation:
              'Do not use "mustn\'t have" for negative logical deduction; use "can\'t have" or "couldn\'t have".',
            studySectionRef: 'A',
          },
          {
            id: 'b2-08-10',
            prompt: 'The cyclist must has taken a wrong turn at the roundabout because she never reached the checkpoint.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'must have taken',
              'The cyclist must have taken a wrong turn at the roundabout because she never reached the checkpoint',
            ],
            explanation:
              'Modal verbs are always followed by the bare infinitive "have" (never "has"), even after a third-person singular subject.',
            studySectionRef: 'A',
          },
          {
            id: 'b2-08-11',
            prompt: 'The courier might not have noticed the side entrance if the porch light was switched off.',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation:
              '"Might not have + past participle" accurately expresses a plausible negative explanation.',
            studySectionRef: 'B',
          },
          {
            id: 'b2-08-12',
            prompt: 'You couldn’t have seen Maya at the book launch—Wait, maybe you did if she flew back early, or maybe she didn’t go.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'might not have seen',
              'may not have seen',
              'You might not have seen Maya at the book launch—Wait, maybe you did if she flew back early, or maybe she didn’t go',
              'You may not have seen Maya at the book launch—Wait, maybe you did if she flew back early, or maybe she didn’t go',
              'You might not have seen Maya at the book launch—Wait, maybe you did if she flew back early, or maybe she didn\'t go',
            ],
            explanation:
              '"Couldn\'t have" expresses complete impossibility, which contradicts "maybe you did"; use "might not have seen" or "may not have seen" for uncertainty.',
            studySectionRef: 'B',
          },
        ],
      },
    ],
  },
];
