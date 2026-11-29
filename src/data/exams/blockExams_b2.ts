import type { BlockExam } from '../../types/workbook';

export const B2_BLOCK_EXAMS: BlockExam[] = [
  // ============================================================================
  // BLOCK EXAM 1: Aspect & Future (Units 23–26: b2-01 to b2-04)
  // ============================================================================
  {
    id: 'block-b2-aspect-future',
    kind: 'block',
    level: 'B2',
    category: 'Aspect & Future',
    title: 'Aspect & Future — Block Consolidation Exam',
    subtitle:
      'Cumulative test across Units 23–26 (Perfect Aspect, Narrative Tenses, Used to/Would/Be used to & Future Continuous/Perfect)',
    recommendedMinutes: 25,
    passThresholdPercent: 65,
    coveredUnitIds: ['b2-01', 'b2-02', 'b2-03', 'b2-04'],
    groups: [
      {
        id: 'blk-b2-af-g1',
        type: 'gap_fill',
        title: 'Part 1: Aspect, Narrative & Future Gap-Fill',
        instructions:
          'Complete each sentence with the accurate form of the verb or expression in brackets.',
        items: [
          {
            id: 'blk-b2-af-01',
            sourceUnitId: 'b2-01',
            prompt:
              'Dr Alvarez {{blank}} three peer-reviewed articles on coral bleaching so far this year.',
            hintWord: '(publish)',
            acceptedAnswers: ['has published'],
            explanation:
              'A completed quantity up to the present ("three peer-reviewed articles ... so far this year") requires Present Perfect Simple.',
            studySectionRef: 'A',
          },
          {
            id: 'blk-b2-af-02',
            sourceUnitId: 'b2-02',
            prompt:
              'Liam’s boots were caked in mud because he {{blank}} along the riverbank trails all morning.',
            hintWord: '(walk)',
            acceptedAnswers: ['had been walking'],
            explanation:
              'Visible past evidence ("were caked in mud") resulting from an uninterrupted prior activity ("all morning") takes Past Perfect Continuous.',
            studySectionRef: 'B',
          },
          {
            id: 'blk-b2-af-03',
            sourceUnitId: 'b2-03',
            prompt:
              'Although Maya moved to Edinburgh six months ago, she still hasn’t {{blank}} the early winter sunsets.',
            hintWord: '(get / used to)',
            acceptedAnswers: ['got used to', 'gotten used to'],
            explanation:
              'The ongoing process of becoming familiar with something takes "get used to + noun phrase"; after "hasn\'t", use the past participle "got" (or "gotten").',
            studySectionRef: 'B',
          },
          {
            id: 'blk-b2-af-04',
            sourceUnitId: 'b2-04',
            prompt:
              'By midnight on Friday, the technicians {{blank}} the entire server migration and locked the old database.',
            hintWord: '(complete)',
            acceptedAnswers: ["{will|'ll} have completed"],
            explanation:
              'An action finished before a specific future deadline ("By midnight on Friday") requires Future Perfect Simple.',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: 'blk-b2-af-g2',
        type: 'multiple_choice',
        title: 'Part 2: Selecting the Accurate Aspect & Time Form',
        instructions: 'Choose the option that accurately completes each sentence.',
        items: [
          {
            id: 'blk-b2-af-05',
            sourceUnitId: 'b2-01',
            prompt:
              'Wait—how long {{blank}} that antique brass compass? You’ve never mentioned it before.',
            options: [
              'have you owned',
              'have you been owning',
              'did you own',
              'are you owning',
            ],
            acceptedAnswers: ['have you owned'],
            explanation:
              '"Own" is a stative verb expressing possession and is not used in continuous forms; duration up to now takes Present Perfect Simple.',
            studySectionRef: 'B',
          },
          {
            id: 'blk-b2-af-06',
            sourceUnitId: 'b2-02',
            prompt:
              'While the ferry {{blank}} into the harbour, a pod of dolphins surfaced beside the bow.',
            options: ['was gliding', 'had glided', 'glided', 'had been gliding'],
            acceptedAnswers: ['was gliding'],
            explanation:
              'An ongoing background action ("was gliding") interrupted by a single past event ("surfaced") uses Past Continuous.',
            studySectionRef: 'A',
          },
          {
            id: 'blk-b2-af-07',
            sourceUnitId: 'b2-03',
            prompt:
              'Before the motorway bypass opened, heavy lorries {{blank}} past our front gate at dawn.',
            options: [
              'would thunder',
              'were used to thunder',
              'use to thunder',
              'got used to thunder',
            ],
            acceptedAnswers: ['would thunder'],
            explanation:
              '"Would + bare infinitive" expresses repeated past actions or habits; "be/get used to" requires an "-ing" form or noun, not a bare infinitive.',
            studySectionRef: 'A',
          },
          {
            id: 'blk-b2-af-08',
            sourceUnitId: 'b2-04',
            prompt:
              'Don’t phone me between two and four tomorrow afternoon—I {{blank}} a workshop with the new interns.',
            options: [
              'will be running',
              'will have run',
              'will have been running',
              'am run',
            ],
            acceptedAnswers: ['will be running'],
            explanation:
              'An activity in progress during a specified future window ("between two and four tomorrow") uses Future Continuous.',
            studySectionRef: 'A',
          },
        ],
      },
      {
        id: 'blk-b2-af-g3',
        type: 'error_correction',
        title: 'Part 3: Spot & Correct Aspect & Time Errors',
        instructions:
          'Identify the grammatical error and type the corrected phrase (or the full corrected sentence). If the sentence is already correct, type OK.',
        items: [
          {
            id: 'blk-b2-af-09',
            sourceUnitId: 'b2-01',
            prompt:
              'My colleague has been knowing the chief architect ever since they collaborated on the harbour bridge.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'has known',
              'My colleague has known the chief architect ever since they collaborated on the harbour bridge',
            ],
            explanation:
              '"Know" is a stative verb and cannot take the continuous aspect; use Present Perfect Simple ("has known").',
            studySectionRef: 'B',
          },
          {
            id: 'blk-b2-af-10',
            sourceUnitId: 'b2-02',
            prompt:
              'When the fire alarm rang, the archivists had already packed the rarest manuscripts into metal cases.',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation:
              'Correct: Past Perfect Simple ("had already packed") clearly marks an action completed before the Past Simple event ("rang").',
            studySectionRef: 'B',
          },
          {
            id: 'blk-b2-af-11',
            sourceUnitId: 'b2-03',
            prompt:
              'In his twenties, Grandfather would own a small bookshop near the university canal.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'used to own / owned',
              'In his twenties, Grandfather {used to own|owned} a small bookshop near the university canal',
            ],
            explanation:
              '"Would" cannot describe past states such as possession ("own"); use "used to own" or Past Simple "owned".',
            studySectionRef: 'A',
          },
          {
            id: 'blk-b2-af-12',
            sourceUnitId: 'b2-04',
            prompt:
              'Next September, Professor Lin will be teaching marine ecology at this university for twenty years.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'will have been teaching / will have taught',
              'Next September, Professor Lin {will have been teaching|will have taught} marine ecology at this university for twenty years',
            ],
            explanation:
              'Measuring duration up to a future milestone ("Next September ... for twenty years") requires Future Perfect Continuous or Future Perfect Simple, not Future Continuous.',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: 'blk-b2-af-g4',
        type: 'key_word_transformation',
        title: 'Part 4: Key Word Transformation',
        instructions:
          'Complete the second sentence using 2 to 5 words, including the key word in capitals. Do not change the key word.',
        items: [
          {
            id: 'blk-b2-af-13',
            sourceUnitId: 'b2-01',
            prompt:
              'Clara started learning Japanese four years ago and still attends weekly classes.',
            contextLeadIn: 'Clara ',
            contextEnding: ' four years.',
            keyWord: 'BEEN',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ['has been learning Japanese for'],
            partialMatchClauses: [['has been learning'], ['japanese for']],
            explanation:
              'An ongoing activity that began in the past and continues into the present uses Present Perfect Continuous + "for".',
            studySectionRef: 'A',
          },
          {
            id: 'blk-b2-af-14',
            sourceUnitId: 'b2-02',
            prompt:
              'First the orchestra finished tuning their instruments, and then the conductor walked onto the stage.',
            contextLeadIn: 'The conductor walked onto the stage ',
            contextEnding: ' tuning their instruments.',
            keyWord: 'HAD',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: [
              'after the orchestra had finished',
              'once the orchestra had finished',
              'when the orchestra had finished',
            ],
            partialMatchClauses: [
              ['after the orchestra', 'once the orchestra', 'when the orchestra'],
              ['had finished'],
            ],
            explanation:
              'Use "after / once / when + Past Perfect" to sequence the earlier completed action before the Past Simple main event.',
            studySectionRef: 'B',
          },
          {
            id: 'blk-b2-af-15',
            sourceUnitId: 'b2-03',
            prompt:
              'Working night shifts at the hospital no longer feels strange to Daniel.',
            contextLeadIn: 'Daniel ',
            contextEnding: ' night shifts at the hospital.',
            keyWord: 'USED',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ['is used to working', 'has got used to working'],
            partialMatchClauses: [['is used to', 'has got used to'], ['working']],
            explanation:
              'Present familiarity with a routine is expressed with "be used to + -ing" (or "has got used to + -ing").',
            studySectionRef: 'B',
          },
          {
            id: 'blk-b2-af-16',
            sourceUnitId: 'b2-04',
            prompt:
              'We will finish painting the studio before the photographer arrives on Monday.',
            contextLeadIn: 'By the time the photographer arrives on Monday, we ',
            contextEnding: ' the studio.',
            keyWord: 'HAVE',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ['will have finished painting'],
            partialMatchClauses: [['will have'], ['finished painting']],
            explanation:
              '"By the time + present simple" pairs with Future Perfect ("will have finished painting") to show completion before that future point.',
            studySectionRef: 'B',
          },
        ],
      },
    ],
  },

  // ============================================================================
  // BLOCK EXAM 2: Hypotheticals & Past Modals (Units 27–31: b2-05 to b2-09)
  // ============================================================================
  {
    id: 'block-b2-hypotheticals-modals',
    kind: 'block',
    level: 'B2',
    category: 'Hypotheticals & Past Modals',
    title: 'Hypotheticals & Past Modals — Block Consolidation Exam',
    subtitle:
      "Cumulative test across Units 27–31 (Third & Mixed Conditionals, Wishes/Regrets, Past Deduction & Criticism/Needn't have)",
    recommendedMinutes: 25,
    passThresholdPercent: 65,
    coveredUnitIds: ['b2-05', 'b2-06', 'b2-07', 'b2-08', 'b2-09'],
    groups: [
      {
        id: 'blk-b2-hm-g1',
        type: 'gap_fill',
        title: 'Part 1: Conditionals, Wishes & Past Modals Gap-Fill',
        instructions:
          'Complete each sentence with the accurate hypothetical or past modal form using the prompt in brackets.',
        items: [
          {
            id: 'blk-b2-hm-01',
            sourceUnitId: 'b2-05',
            prompt:
              'If the paramedics {{blank}} ten minutes later, the hiker’s condition would have been far worse.',
            hintWord: '(arrive)',
            acceptedAnswers: ['had arrived'],
            explanation:
              'A third conditional requires Past Perfect ("had arrived") in the "if"-clause to imagine an alternative past.',
            studySectionRef: 'A',
          },
          {
            id: 'blk-b2-hm-02',
            sourceUnitId: 'b2-06',
            prompt:
              'If Nadia hadn’t turned down the fellowship in Vienna last autumn, she {{blank}} at the conservatory right now.',
            hintWord: '(study)',
            acceptedAnswers: ['would be studying', 'would study'],
            explanation:
              'This mixed conditional links an unreal past decision ("hadn\'t turned down") to an ongoing present result ("right now"): "would be studying".',
            studySectionRef: 'A',
          },
          {
            id: 'blk-b2-hm-03',
            sourceUnitId: 'b2-07',
            prompt:
              'It’s high time the municipal council {{blank}} the narrow bridge for cyclists and pedestrians.',
            hintWord: '(widen)',
            acceptedAnswers: ['widened'],
            explanation:
              '"It\'s high time + subject" takes the Past Simple ("widened") to express an overdue present action.',
            studySectionRef: 'B',
          },
          {
            id: 'blk-b2-hm-04',
            sourceUnitId: 'b2-08',
            prompt:
              'All the bakery shelves are completely bare at 9 a.m.—an early tour bus {{blank}} every single loaf in minutes.',
            hintWord: '(must / buy)',
            acceptedAnswers: ['must have bought'],
            explanation:
              'Near-certain deduction about a past event based on clear present evidence uses "must have + past participle".',
            studySectionRef: 'A',
          },
          {
            id: 'blk-b2-hm-05',
            sourceUnitId: 'b2-09',
            prompt:
              'Look at all those woollen jumpers you brought—you {{blank}} them when the forecast was twenty-five degrees!',
            hintWord: '(not / need / bring)',
            acceptedAnswers: ["{needn't|need not} have brought"],
            explanation:
              'Because the jumpers were actually brought unnecessarily, use "needn\'t have + past participle".',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: 'blk-b2-hm-g2',
        type: 'multiple_choice',
        title: 'Part 2: Choosing Conditionals, Preferences & Past Modals',
        instructions: 'Select the option that accurately completes each sentence.',
        items: [
          {
            id: 'blk-b2-hm-06',
            sourceUnitId: 'b2-05',
            prompt:
              '{{blank}} the backup batteries failed during the night, the observatory sensors would have shut down.',
            options: ['Had', 'Were', 'Should', 'If'],
            acceptedAnswers: ['Had'],
            explanation:
              'Formal third-conditional inversion drops "if" and fronts "Had" before the subject + past participle ("Had the backup batteries failed...").',
            studySectionRef: 'B',
          },
          {
            id: 'blk-b2-hm-07',
            sourceUnitId: 'b2-06',
            prompt:
              'Keep a printed boarding pass in your jacket pocket {{blank}} the airport Wi-Fi drops at the gate.',
            options: ['in case', 'unless', 'provided that', 'as long as'],
            acceptedAnswers: ['in case'],
            explanation:
              '"In case" introduces a precaution taken ahead of a possible problem, whereas "unless" and "provided that / as long as" state conditions.',
            studySectionRef: 'B',
          },
          {
            id: 'blk-b2-hm-08',
            sourceUnitId: 'b2-07',
            prompt:
              'I’d rather you {{blank}} the draft contract to the client until our legal adviser reviews Clause 4.',
            options: ["didn't send", "don't send", "haven't sent", "wouldn't send"],
            acceptedAnswers: ["didn't send"],
            explanation:
              '"Would rather + different subject" requires the Past Simple ("didn\'t send") for a present or future preference.',
            studySectionRef: 'B',
          },
          {
            id: 'blk-b2-hm-09',
            sourceUnitId: 'b2-08',
            prompt:
              'Rosa {{blank}} the midnight train; she was still helping me lock up the theatre at 12:15.',
            options: [
              "couldn't have caught",
              "mustn't have caught",
              "needn't have caught",
              "shouldn't have caught",
            ],
            acceptedAnswers: ["couldn't have caught"],
            explanation:
              'Logical impossibility in the past is expressed with "couldn\'t / can\'t have + past participle", never "mustn\'t have".',
            studySectionRef: 'A',
          },
          {
            id: 'blk-b2-hm-10',
            sourceUnitId: 'b2-09',
            prompt:
              'Because the hotel provided complimentary towels, we {{blank}} any in our rucksacks and had plenty of room left.',
            options: [
              "didn't need to carry",
              "needn't have carried",
              "oughtn't to carry",
              "shouldn't have carried",
            ],
            acceptedAnswers: ["didn't need to carry"],
            explanation:
              '"Didn\'t need to carry" indicates that carrying towels was unnecessary and therefore not done ("had plenty of room left").',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: 'blk-b2-hm-g3',
        type: 'error_correction',
        title: 'Part 3: Spot & Correct Hypothetical & Modal Errors',
        instructions:
          'Identify the grammatical error and type the corrected phrase (or the full corrected sentence). If the sentence is already correct, type OK.',
        items: [
          {
            id: 'blk-b2-hm-11',
            sourceUnitId: 'b2-05',
            prompt:
              'If the curator would have noticed the damp patch earlier, the fresco would not have been damaged.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'had noticed',
              'If the curator had noticed the damp patch earlier, the fresco would not have been damaged',
            ],
            explanation:
              'Never place "would have" inside a third-conditional "if"-clause; use Past Perfect ("had noticed").',
            studySectionRef: 'A',
          },
          {
            id: 'blk-b2-hm-12',
            sourceUnitId: 'b2-06',
            prompt:
              'If my brother hadn’t broken his collarbone last week, he would be competing in tomorrow’s rowing final.',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation:
              'Correct: this mixed conditional accurately links an unreal past injury ("hadn\'t broken") to a present/future consequence ("would be competing").',
            studySectionRef: 'A',
          },
          {
            id: 'blk-b2-hm-13',
            sourceUnitId: 'b2-07',
            prompt:
              'You had better to confirm your rail seat tonight before the holiday fare expires.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'had better confirm',
              'You had better confirm your rail seat tonight before the holiday fare expires',
            ],
            explanation:
              '"Had better" always takes the bare infinitive ("confirm"), without "to".',
            studySectionRef: 'B',
          },
          {
            id: 'blk-b2-hm-14',
            sourceUnitId: 'b2-08',
            prompt:
              'The courier mustn’t have left the parcel on the porch because we were sitting right beside the window all afternoon.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              "can't have left / couldn't have left",
              "The courier {can't|couldn't|cannot|could not} have left the parcel on the porch because we were sitting right beside the window all afternoon",
            ],
            explanation:
              'Negative past deduction uses "can\'t have" or "couldn\'t have", never "mustn\'t have".',
            studySectionRef: 'A',
          },
          {
            id: 'blk-b2-hm-15',
            sourceUnitId: 'b2-09',
            prompt:
              'The catering manager ought to checked the dietary list before ordering thirty shellfish platters.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'ought to have checked',
              'The catering manager ought to have checked the dietary list before ordering thirty shellfish platters',
            ],
            explanation:
              'Past criticism requires "ought to have + past participle" ("ought to have checked").',
            studySectionRef: 'A',
          },
        ],
      },
      {
        id: 'blk-b2-hm-g4',
        type: 'key_word_transformation',
        title: 'Part 4: Key Word Transformation',
        instructions:
          'Complete the second sentence using 2 to 5 words, including the key word in capitals. Do not change the key word.',
        items: [
          {
            id: 'blk-b2-hm-16',
            sourceUnitId: 'b2-05',
            prompt:
              'Without the volunteers’ quick response, the flooded cellar would have ruined the archive.',
            contextLeadIn: 'If ',
            contextEnding:
              ' quickly, the flooded cellar would have ruined the archive.',
            keyWord: 'RESPONDED',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: [
              'the volunteers had not responded',
              "the volunteers hadn't responded",
            ],
            partialMatchClauses: [
              ['the volunteers'],
              ['had not responded', "hadn't responded"],
            ],
            explanation:
              'Replacing "Without + noun phrase" with an "if"-clause in a third conditional uses "If + subject + had not + past participle".',
            studySectionRef: 'B',
          },
          {
            id: 'blk-b2-hm-17',
            sourceUnitId: 'b2-06',
            prompt:
              'You can borrow the darkroom equipment on condition that you rinse the trays afterwards.',
            contextLeadIn: 'You can borrow the darkroom equipment ',
            contextEnding: ' the trays afterwards.',
            keyWord: 'LONG',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ['as long as you rinse', 'so long as you rinse'],
            partialMatchClauses: [['as long as', 'so long as'], ['you rinse']],
            explanation:
              '"On condition that" can be paraphrased with the condition linker "as long as" (or "so long as") + Present Simple.',
            studySectionRef: 'B',
          },
          {
            id: 'blk-b2-hm-18',
            sourceUnitId: 'b2-07',
            prompt:
              'It’s a pity I didn’t ask the violin maker for a written certificate of authenticity.',
            contextLeadIn: 'I wish ',
            contextEnding:
              ' the violin maker for a written certificate of authenticity.',
            keyWord: 'HAD',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ['I had asked'],
            partialMatchClauses: [['i had'], ['asked']],
            explanation:
              'Regret about a past omission is expressed using "wish + subject + Past Perfect" ("I wish I had asked").',
            studySectionRef: 'A',
          },
          {
            id: 'blk-b2-hm-19',
            sourceUnitId: 'b2-08',
            prompt:
              'I am almost certain that Owen forgot to set the studio alarm before locking up.',
            contextLeadIn: 'Owen ',
            contextEnding: ' to set the studio alarm before locking up.',
            keyWord: 'MUST',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ['must have forgotten'],
            partialMatchClauses: [['must have'], ['forgotten']],
            explanation:
              'Strong certainty about a past event is rewritten with "must have + past participle".',
            studySectionRef: 'A',
          },
          {
            id: 'blk-b2-hm-20',
            sourceUnitId: 'b2-09',
            prompt:
              'It wasn’t necessary for you to print fifty copies of the agenda, because everyone already has the PDF.',
            contextLeadIn: 'You ',
            contextEnding:
              ' fifty copies of the agenda, because everyone already has the PDF.',
            keyWord: 'PRINTED',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ["needn't have printed", 'need not have printed'],
            partialMatchClauses: [["needn't have", 'need not have'], ['printed']],
            explanation:
              'Because the copies were printed even though everyone already had the PDF, use "needn\'t / need not have printed".',
            studySectionRef: 'B',
          },
        ],
      },
    ],
  },

  // ============================================================================
  // BLOCK EXAM 3: Voice, Verb Patterns & Discourse (Units 32–38: b2-10 to b2-16)
  // ============================================================================
  {
    id: 'block-b2-voice-patterns-discourse',
    kind: 'block',
    level: 'B2',
    category: 'Voice, Verb Patterns & Discourse',
    title: 'Voice, Verb Patterns & Discourse — Block Consolidation Exam',
    subtitle:
      'Cumulative test across Units 32–38 (Impersonal Passive, Causatives, Gerund/Infinitive Shifts, Reporting Verbs, Relatives, Concession & Word Formation)',
    recommendedMinutes: 30,
    passThresholdPercent: 65,
    coveredUnitIds: ['b2-10', 'b2-11', 'b2-12', 'b2-13', 'b2-14', 'b2-15', 'b2-16'],
    groups: [
      {
        id: 'blk-b2-vpd-g1',
        type: 'gap_fill',
        title: 'Part 1: Voice, Verb Patterns & Clause Structure Gap-Fill',
        instructions:
          'Complete each sentence accurately using the cue in brackets where provided.',
        items: [
          {
            id: 'blk-b2-vpd-01',
            sourceUnitId: 'b2-10',
            prompt:
              'The lost merchant ship is thought {{blank}} off the rocky coast during a seventeenth-century gale.',
            hintWord: '(sink)',
            acceptedAnswers: ['to have sunk'],
            explanation:
              'Impersonal passive reporting referring to an earlier completed event uses a perfect infinitive ("is thought to have sunk").',
            studySectionRef: 'B',
          },
          {
            id: 'blk-b2-vpd-02',
            sourceUnitId: 'b2-11',
            prompt:
              'Before winter arrives, the upstairs radiator valves desperately need {{blank}}.',
            hintWord: '(replace)',
            acceptedAnswers: ['replacing', 'to be replaced'],
            explanation:
              'With an inanimate subject ("valves"), "need + -ing" carries a passive causative/necessity meaning equivalent to "need to be replaced".',
            studySectionRef: 'B',
          },
          {
            id: 'blk-b2-vpd-03',
            sourceUnitId: 'b2-12',
            prompt:
              'On our way up the mountain pass, we stopped {{blank}} our water bottles at a cold spring.',
            hintWord: '(fill)',
            acceptedAnswers: ['to fill'],
            explanation:
              '"Stop + to-infinitive" means pausing one activity (hiking) in order to perform another (fill the bottles).',
            studySectionRef: 'B',
          },
          {
            id: 'blk-b2-vpd-04',
            sourceUnitId: 'b2-14',
            prompt:
              'The panel interviewed twelve finalists, the majority of {{blank}} held postgraduate degrees in acoustics.',
            hintWord: '(relative pronoun)',
            acceptedAnswers: ['whom'],
            explanation:
              'In a non-defining relative clause after a quantifier + preposition ("the majority of") referring to people, use "whom".',
            studySectionRef: 'B',
          },
          {
            id: 'blk-b2-vpd-05',
            sourceUnitId: 'b2-15',
            prompt:
              'The botanist labelled each seed packet carefully {{blank}} mix up the rare alpine varieties.',
            hintWord: '(so / not)',
            acceptedAnswers: ['so as not to', 'in order not to'],
            explanation:
              'Negative purpose with the same subject takes "so as not to" (or "in order not to") before the bare infinitive.',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: 'blk-b2-vpd-g2',
        type: 'word_formation',
        title: 'Part 2: Word Formation in Context',
        instructions:
          'Use the root word in capitals to form a word (adding prefixes and/or suffixes as needed) that fits the gap.',
        items: [
          {
            id: 'blk-b2-vpd-06',
            sourceUnitId: 'b2-13',
            prompt:
              'Following the billing error, the energy supplier issued a written {{blank}} to every affected household.',
            rootWord: 'APOLOGISE',
            acceptedAnswers: ['apology'],
            explanation:
              'Following the article and adjective ("a written"), the noun form of "APOLOGISE" is "apology".',
            studySectionRef: 'B',
          },
          {
            id: 'blk-b2-vpd-07',
            sourceUnitId: 'b2-15',
            prompt:
              'Despite an {{blank}} first attempt to cross the glacier in March, the expedition succeeded in June.',
            rootWord: 'SUCCESS',
            acceptedAnswers: ['unsuccessful'],
            explanation:
              'The concessive contrast with "Despite ... succeeded in June" calls for the negative adjective "unsuccessful".',
            studySectionRef: 'A',
          },
          {
            id: 'blk-b2-vpd-08',
            sourceUnitId: 'b2-16',
            prompt:
              'Providing {{blank}} data on air quality would undermine public trust in the monitoring station.',
            rootWord: 'ACCURATE',
            acceptedAnswers: ['inaccurate'],
            explanation:
              'Context ("undermine public trust") requires the negative prefix "in-" before "accurate": "inaccurate".',
            studySectionRef: 'A',
          },
          {
            id: 'blk-b2-vpd-09',
            sourceUnitId: 'b2-16',
            prompt:
              'The volunteers worked {{blank}} throughout the weekend to clear fallen branches from the cycle path.',
            rootWord: 'TIRE',
            acceptedAnswers: ['tirelessly'],
            explanation:
              'Modifying the verb "worked" requires the adverb "tirelessly" (without getting tired).',
            studySectionRef: 'B',
          },
          {
            id: 'blk-b2-vpd-10',
            sourceUnitId: 'b2-16',
            prompt:
              'A minor {{blank}} of the safety regulations led to a two-day delay at the port.',
            rootWord: 'INTERPRET',
            acceptedAnswers: ['misinterpretation'],
            explanation:
              'Context ("led to a two-day delay") requires double affixation with "mis-" (wrongly) and "-ation": "misinterpretation".',
            studySectionRef: 'A',
          },
        ],
      },
      {
        id: 'blk-b2-vpd-g3',
        type: 'multiple_choice',
        title: 'Part 3: Passive, Causative, Verb Pattern & Clause Precision',
        instructions: 'Choose the option that accurately completes each sentence.',
        items: [
          {
            id: 'blk-b2-vpd-11',
            sourceUnitId: 'b2-10',
            prompt:
              'No candidate appreciates {{blank}} vague answers during a final job interview.',
            options: ['being given', 'to be given', 'to give', 'having gave'],
            acceptedAnswers: ['being given'],
            explanation:
              '"Appreciate" is followed by a gerund ("-ing"); when the subject is the recipient, use the passive gerund "being given".',
            studySectionRef: 'A',
          },
          {
            id: 'blk-b2-vpd-12',
            sourceUnitId: 'b2-11',
            prompt:
              'How did you manage to get the reluctant witness {{blank}} a signed statement?',
            options: ['to provide', 'provide', 'provided', 'providing'],
            acceptedAnswers: ['to provide'],
            explanation:
              'Persuasive causative "get + person" requires a "to-infinitive" ("get the witness to provide"), unlike "have + person + bare infinitive".',
            studySectionRef: 'B',
          },
          {
            id: 'blk-b2-vpd-13',
            sourceUnitId: 'b2-12',
            prompt:
              'After outlining the quarterly losses, the director went on {{blank}} three cost-saving measures.',
            options: ['to propose', 'proposing', 'propose', 'to proposing'],
            acceptedAnswers: ['to propose'],
            explanation:
              '"Go on + to-infinitive" indicates moving on to a new stage or topic, whereas "go on + -ing" means continuing the same action.',
            studySectionRef: 'B',
          },
          {
            id: 'blk-b2-vpd-14',
            sourceUnitId: 'b2-13',
            prompt:
              'The head gardener strongly advised the trainees {{blank}} the young apple trees before the frost ended.',
            options: [
              'not to prune',
              'against to prune',
              'to not pruning',
              'not pruning',
            ],
            acceptedAnswers: ['not to prune'],
            explanation:
              'The verb "advise" follows the pattern "advise + object + (not) to-infinitive" ("advised the trainees not to prune").',
            studySectionRef: 'A',
          },
          {
            id: 'blk-b2-vpd-15',
            sourceUnitId: 'b2-14',
            prompt:
              'The museum’s east roof was damaged by hail, {{blank}} meant the sculpture gallery had to close for a week.',
            options: ['which', 'that', 'what', 'whose'],
            acceptedAnswers: ['which'],
            explanation:
              'A sentential relative clause commenting on the whole preceding clause after a comma always uses "which", never "that" or "what".',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: 'blk-b2-vpd-g4',
        type: 'key_word_transformation',
        title: 'Part 4: Key Word Transformation',
        instructions:
          'Complete the second sentence using 2 to 5 words, including the key word in capitals. Do not change the key word.',
        items: [
          {
            id: 'blk-b2-vpd-16',
            sourceUnitId: 'b2-10',
            prompt:
              'Historians believe that a fire destroyed the wooden library in 1640.',
            contextLeadIn: 'A fire ',
            contextEnding: ' the wooden library in 1640.',
            keyWord: 'BELIEVED',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ['is believed to have destroyed'],
            partialMatchClauses: [['is believed'], ['to have destroyed']],
            explanation:
              'Personal passive reporting of a past event shifts "Historians believe that..." to "Subject + is believed + to have + past participle".',
            studySectionRef: 'B',
          },
          {
            id: 'blk-b2-vpd-17',
            sourceUnitId: 'b2-11',
            prompt:
              'A local tailor shortened my winter coat yesterday afternoon.',
            contextLeadIn: 'I ',
            contextEnding: ' by a local tailor yesterday afternoon.',
            keyWord: 'HAD',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ['had my winter coat shortened'],
            partialMatchClauses: [['had my'], ['winter coat shortened']],
            explanation:
              'Arranged professional service uses the causative pattern "have + object + past participle".',
            studySectionRef: 'A',
          },
          {
            id: 'blk-b2-vpd-18',
            sourceUnitId: 'b2-12',
            prompt: 'I am sorry I didn’t keep a copy of the original receipt.',
            contextLeadIn: 'I ',
            contextEnding: ' a copy of the original receipt.',
            keyWord: 'REGRET',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ['regret not keeping', 'regret not having kept'],
            partialMatchClauses: [['regret not'], ['keeping', 'having kept']],
            explanation:
              'Remorse over a past action or omission takes "regret + (not) -ing" (or "not having + past participle").',
            studySectionRef: 'A',
          },
          {
            id: 'blk-b2-vpd-19',
            sourceUnitId: 'b2-13',
            prompt:
              '“You copied my lab measurements without permission!” Sam told his classmate.',
            contextLeadIn: 'Sam ',
            contextEnding: ' his lab measurements without permission.',
            keyWord: 'ACCUSED',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ['accused his classmate of copying'],
            partialMatchClauses: [['accused his classmate'], ['of copying']],
            explanation:
              'The reporting verb "accuse" requires the prepositional pattern "accuse + person + of + -ing".',
            studySectionRef: 'B',
          },
          {
            id: 'blk-b2-vpd-20',
            sourceUnitId: 'b2-14',
            prompt:
              'We stayed at a hilltop guesthouse, and its terrace overlooked the entire bay.',
            contextLeadIn: 'We stayed at a hilltop guesthouse, ',
            contextEnding: ' the entire bay.',
            keyWord: 'WHOSE',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ['whose terrace overlooked'],
            partialMatchClauses: [['whose terrace'], ['overlooked']],
            explanation:
              'Possessive relative relationships ("and its terrace") combine smoothly with ", whose + noun" in a non-defining clause.',
            studySectionRef: 'A',
          },
          {
            id: 'blk-b2-vpd-21',
            sourceUnitId: 'b2-15',
            prompt:
              'The storm was so severe that coastal trains were cancelled until noon.',
            contextLeadIn: 'It was ',
            contextEnding: ' coastal trains were cancelled until noon.',
            keyWord: 'SUCH',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ['such a severe storm that'],
            partialMatchClauses: [['such a severe'], ['storm that']],
            explanation:
              'With a singular countable noun phrase ("severe storm"), result clauses use "such + a/an + adjective + noun + that".',
            studySectionRef: 'B',
          },
        ],
      },
    ],
  },
];
