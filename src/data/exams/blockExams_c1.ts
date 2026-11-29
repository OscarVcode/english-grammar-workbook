import type { BlockExam } from '../../types/workbook';

export const C1_BLOCK_EXAMS: BlockExam[] = [
  {
    id: 'block-c1-inversion-emphasis',
    kind: 'block',
    level: 'C1',
    category: 'Inversion & Emphasis',
    title: 'Inversion & Emphasis — Block Consolidation Exam',
    subtitle:
      'Cumulative test across Units 39–42 (Negative Inversion, Time/Correlative Inversion, It-Clefts & Wh-Clefts)',
    recommendedMinutes: 25,
    passThresholdPercent: 65,
    coveredUnitIds: ['c1-01', 'c1-02', 'c1-03', 'c1-04'],
    groups: [
      {
        id: 'blk-c1-inv-g1',
        type: 'gap_fill',
        title: 'Part 1: Academic Gap-Fill',
        instructions:
          'Complete each formal sentence accurately using the cue in brackets where provided.',
        items: [
          {
            id: 'blk-c1-inv-01',
            sourceUnitId: 'c1-01',
            prompt:
              'Seldom {{blank}} such rigorous methodological scrutiny from an independent review panel.',
            hintWord: '(a clinical trial / undergo)',
            acceptedAnswers: ['has a clinical trial undergone', 'does a clinical trial undergo'],
            explanation:
              'Fronted "Seldom" triggers subject–auxiliary inversion ("has a clinical trial undergone" or habitual "does a clinical trial undergo").',
          },
          {
            id: 'blk-c1-inv-02',
            sourceUnitId: 'c1-02',
            prompt:
              'Not until the archival correspondence was declassified {{blank}} the full extent of the diplomatic rift.',
            hintWord: '(historians / grasp)',
            acceptedAnswers: ['did historians grasp', 'could historians grasp'],
            explanation:
              'With "Not until + subordinate clause", inversion is delayed until the main clause ("did historians grasp").',
          },
          {
            id: 'blk-c1-inv-03',
            sourceUnitId: 'c1-03',
            prompt:
              'It was only through sustained cross-border cooperation {{blank}} the maritime sanctuary was eventually established.',
            hintWord: '(that)',
            acceptedAnswers: ['that'],
            explanation:
              'An It-cleft focusing a prepositional phrase ("only through sustained cross-border cooperation") requires "that".',
          },
          {
            id: 'blk-c1-inv-04',
            sourceUnitId: 'c1-04',
            prompt:
              '{{blank}} is an unambiguous statutory framework that protects whistleblowers from retaliation.',
            hintWord: '(the sector / need)',
            acceptedAnswers: ['What the sector needs'],
            explanation:
              'A nominal Wh-cleft ("What the sector needs is...") foregrounds the required object as the complement of "is".',
          },
        ],
      },
      {
        id: 'blk-c1-inv-g2',
        type: 'multiple_choice',
        title: 'Part 2: Multiple-Choice Precision',
        instructions:
          'Select the option that best completes each sentence in formal academic or institutional prose.',
        items: [
          {
            id: 'blk-c1-inv-05',
            sourceUnitId: 'c1-01',
            prompt:
              'Under no circumstances {{blank}} to circulate unverified preliminary findings to the press.',
            options: [
              'are researchers permitted',
              'researchers are permitted',
              'do researchers permitted',
              'permitted are researchers',
            ],
            acceptedAnswers: ['are researchers permitted'],
            explanation:
              'Fronted prohibitive "Under no circumstances" requires subject–auxiliary inversion ("are researchers permitted").',
          },
          {
            id: 'blk-c1-inv-06',
            sourceUnitId: 'c1-02',
            prompt:
              'No sooner had the central bank announced the rate revision {{blank}} bond yields across the region adjusted.',
            options: ['than', 'when', 'that', 'before'],
            acceptedAnswers: ['than'],
            explanation:
              '"No sooner" pairs strictly with the comparative conjunction "than", whereas "hardly" and "scarcely" pair with "when".',
          },
          {
            id: 'blk-c1-inv-07',
            sourceUnitId: 'c1-03',
            prompt:
              'It is the chronic underfunding of primary care, rather than hospital capacity, {{blank}} drives emergency-room congestion.',
            options: ['that', 'what', 'who', 'where'],
            acceptedAnswers: ['that'],
            explanation:
              'In an It-cleft highlighting an inanimate noun phrase, the cleft clause is introduced by "that" (never "what").',
          },
          {
            id: 'blk-c1-inv-08',
            sourceUnitId: 'c1-04',
            prompt:
              'All the oversight committee requested {{blank}} an unredacted copy of the procurement audit.',
            options: ['was', 'were', 'it was', 'that was'],
            acceptedAnswers: ['was'],
            explanation:
              'An All-cleft ("All [that] + subject + verb") links to a singular noun complement with the singular copula "was".',
          },
        ],
      },
      {
        id: 'blk-c1-inv-g3',
        type: 'error_correction',
        title: 'Part 3: Error Correction',
        instructions:
          'Spot and correct the grammatical error in each sentence (write the corrected segment or full sentence), or click Correct (OK) if the sentence has no error.',
        items: [
          {
            id: 'blk-c1-inv-09',
            sourceUnitId: 'c1-01',
            prompt:
              'Little the regional planners foresaw that shifting rainfall patterns would overwhelm the drainage network.',
            acceptedAnswers: [
              'Little did the regional planners foresee',
              'did the regional planners foresee',
              'Little did the regional planners foresee that shifting rainfall patterns would overwhelm the drainage network.',
            ],
            explanation:
              'Fronted negative "Little" requires subject–auxiliary inversion with "did" + bare infinitive ("Little did the regional planners foresee").',
          },
          {
            id: 'blk-c1-inv-10',
            sourceUnitId: 'c1-02',
            prompt:
              'Only after the structural engineers completed their inspection did the bridge reopen to freight traffic.',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation:
              'Correct: with "Only after + clause", inversion occurs in the main clause ("did the bridge reopen"), not in the subordinate clause.',
          },
          {
            id: 'blk-c1-inv-11',
            sourceUnitId: 'c1-03',
            prompt:
              'It was in 1998 when the treaty establishing the international tribunal was formally ratified.',
            acceptedAnswers: [
              'It was in 1998 that',
              'that',
              'It was in 1998 that the treaty establishing the international tribunal was formally ratified.',
            ],
            explanation:
              'In an It-cleft focusing a time adverbial ("in 1998"), "that" is required rather than "when".',
          },
          {
            id: 'blk-c1-inv-12',
            sourceUnitId: 'c1-04',
            prompt:
              'The reason why the merger collapsed it was because the two boards could not agree on governance.',
            acceptedAnswers: [
              'The reason why the merger collapsed was that',
              'was that',
              'The reason the merger collapsed was that',
              'The reason why the merger collapsed was that the two boards could not agree on governance.',
              'The reason the merger collapsed was that the two boards could not agree on governance.',
            ],
            explanation:
              'A noun-headed cleft starting with "The reason (why)..." must not insert a resumptive "it" or follow "was" with "because"; use "was that".',
          },
        ],
      },
      {
        id: 'blk-c1-inv-g4',
        type: 'key_word_transformation',
        title: 'Part 4: Key Word Transformation',
        instructions:
          'Complete the second sentence so that it has a similar meaning to the first sentence, using the word given without changing its form.',
        items: [
          {
            id: 'blk-c1-inv-13',
            sourceUnitId: 'c1-01',
            prompt:
              'Public confidence has rarely eroded as swiftly as it did during the fiscal crisis.',
            contextLeadIn: 'Rarely ',
            contextEnding: ' as swiftly as it did during the fiscal crisis.',
            keyWord: 'ERODED',
            minWords: 3,
            maxWords: 6,
            acceptedAnswers: ['has public confidence eroded'],
            partialMatchClauses: [['has public'], ['confidence eroded']],
            explanation:
              'Fronted "Rarely" requires inversion of "has" before the subject "public confidence" followed by the past participle "eroded".',
          },
          {
            id: 'blk-c1-inv-14',
            sourceUnitId: 'c1-02',
            prompt:
              'Immediately after the envoy concluded her address, delegates tabled three amendments.',
            contextLeadIn: 'Hardly ',
            contextEnding: ' address when delegates tabled three amendments.',
            keyWord: 'CONCLUDED',
            minWords: 3,
            maxWords: 6,
            acceptedAnswers: ['had the envoy concluded her'],
            partialMatchClauses: [['had the envoy'], ['concluded her']],
            explanation:
              '"Hardly + had + subject + past participle ... when" expresses an immediate sequence in formal prose.',
          },
          {
            id: 'blk-c1-inv-15',
            sourceUnitId: 'c1-03',
            prompt:
              'The prolonged drought, rather than poor soil quality, caused the decline in grain yields.',
            contextLeadIn: 'It ',
            contextEnding:
              ', rather than poor soil quality, that caused the decline in grain yields.',
            keyWord: 'DROUGHT',
            minWords: 3,
            maxWords: 6,
            acceptedAnswers: ['was the prolonged drought'],
            partialMatchClauses: [['was the'], ['prolonged drought']],
            explanation:
              'An It-cleft places the contrasted subject ("the prolonged drought") directly after "It was".',
          },
          {
            id: 'blk-c1-inv-16',
            sourceUnitId: 'c1-04',
            prompt:
              'The board needs an independent audit of its procurement contracts more than anything else.',
            contextLeadIn: 'What ',
            contextEnding: ' an independent audit of its procurement contracts.',
            keyWord: 'MOST',
            minWords: 3,
            maxWords: 6,
            acceptedAnswers: ['the board needs most is', 'the board most needs is'],
            partialMatchClauses: [
              ['the board needs', 'the board most'],
              ['most is', 'needs is'],
            ],
            explanation:
              'A Wh-cleft ("What the board needs most is...") emphasises the primary requirement.',
          },
        ],
      },
    ],
  },
  {
    id: 'block-c1-reduced-conditionals',
    kind: 'block',
    level: 'C1',
    category: 'Reduced Clauses & Formal Conditionals',
    title: 'Reduced Clauses & Formal Conditionals — Block Consolidation Exam',
    subtitle:
      'Cumulative test across Units 43–46 (Present/Past/Perfect Participles, Subject Alignment & Should/Were/Had/But for Conditionals)',
    recommendedMinutes: 25,
    passThresholdPercent: 65,
    coveredUnitIds: ['c1-05', 'c1-06', 'c1-07', 'c1-08'],
    groups: [
      {
        id: 'blk-c1-red-g1',
        type: 'gap_fill',
        title: 'Part 1: Academic Gap-Fill',
        instructions:
          'Complete each formal sentence using the cue in brackets in the appropriate reduced-clause or conditional form.',
        items: [
          {
            id: 'blk-c1-red-01',
            sourceUnitId: 'c1-05',
            prompt:
              '{{blank}} by persistent inflation, several central banks postponed their planned liquidity easing.',
            hintWord: '(constrain)',
            acceptedAnswers: ['Constrained'],
            explanation:
              'A passive past-participle clause ("Constrained by...") expresses cause and aligns with the passive recipient "several central banks".',
          },
          {
            id: 'blk-c1-red-02',
            sourceUnitId: 'c1-06',
            prompt:
              '{{blank}} the preliminary environmental assessment, the engineering consortium submitted its revised blueprint.',
            hintWord: '(complete)',
            acceptedAnswers: ['Having completed'],
            explanation:
              'The perfect participle "Having completed" marks an action finished before the main verb "submitted" with the same subject.',
          },
          {
            id: 'blk-c1-red-03',
            sourceUnitId: 'c1-07',
            prompt:
              '{{blank}} to reject the compromise bill, the coalition would face an immediate confidence vote.',
            hintWord: '(the upper house / be)',
            acceptedAnswers: ['Were the upper house'],
            explanation:
              'An inverted second conditional uses "Were + subject + to-infinitive" ("Were the upper house to reject...").',
          },
          {
            id: 'blk-c1-red-04',
            sourceUnitId: 'c1-08',
            prompt:
              '{{blank}} the emergency spillway constructed in 2019, the downstream valley would have suffered catastrophic flooding.',
            hintWord: '(not / be for)',
            acceptedAnswers: ['Had it not been for'],
            explanation:
              'Formal past counterfactual inversion uses "Had it not been for + noun phrase" (equivalent to "If it had not been for...").',
          },
        ],
      },
      {
        id: 'blk-c1-red-g2',
        type: 'multiple_choice',
        title: 'Part 2: Multiple-Choice Precision',
        instructions:
          'Choose the option that preserves grammatical alignment, voice, and formal register.',
        items: [
          {
            id: 'blk-c1-red-05',
            sourceUnitId: 'c1-05',
            prompt:
              '{{blank}} clearly in the appendix, the statistical assumptions remain subject to future validation.',
            options: ['Although stated', 'Although stating', 'Having stated', 'Stating'],
            acceptedAnswers: ['Although stated'],
            explanation:
              'Because the subject "the statistical assumptions" is passive, the concessive reduced clause requires the past participle ("Although stated").',
          },
          {
            id: 'blk-c1-red-06',
            sourceUnitId: 'c1-06',
            prompt: 'Having analysed the satellite imagery over six months, {{blank}}.',
            options: [
              'the glaciologists published a sobering forecast',
              'a sobering forecast was published by the glaciologists',
              'it became clear that ice loss had accelerated',
              'the findings pointed to accelerated ice loss',
            ],
            acceptedAnswers: ['the glaciologists published a sobering forecast'],
            explanation:
              'The subject of the main clause must match the agent of "Having analysed" ("the glaciologists") to avoid a dangling participle.',
          },
          {
            id: 'blk-c1-red-07',
            sourceUnitId: 'c1-07',
            prompt:
              '{{blank}} any discrepancy in the customs manifest, please notify the compliance desk at once.',
            options: [
              'Should you detect',
              'Were you detect',
              'Should you to detect',
              'If you would detect',
            ],
            acceptedAnswers: ['Should you detect'],
            explanation:
              'Formal inverted first conditionals use "Should + subject + bare infinitive" ("Should you detect").',
          },
          {
            id: 'blk-c1-red-08',
            sourceUnitId: 'c1-08',
            prompt:
              '{{blank}} the timely intervention of the mediator, the port strike would undoubtedly have paralysed regional supply chains.',
            options: ['But for', 'Provided that', 'Supposing', 'Unless for'],
            acceptedAnswers: ['But for'],
            explanation:
              '"But for + noun phrase" introduces a past counterfactual condition meaning "If it had not been for...".',
          },
        ],
      },
      {
        id: 'blk-c1-red-g3',
        type: 'error_correction',
        title: 'Part 3: Error Correction',
        instructions:
          'Spot and correct the grammatical error in each sentence (write the corrected segment or full sentence), or click Correct (OK) if the sentence has no error.',
        items: [
          {
            id: 'blk-c1-red-09',
            sourceUnitId: 'c1-05',
            prompt:
              'Designing specifically for arid climates, the desalination plant consumes forty percent less electricity.',
            acceptedAnswers: [
              'Designed specifically for arid climates',
              'Designed',
              'Designed specifically for arid climates, the desalination plant consumes forty percent less electricity.',
            ],
            explanation:
              'Since "the desalination plant" received the action of designing, the passive past participle "Designed" is required instead of "Designing".',
          },
          {
            id: 'blk-c1-red-10',
            sourceUnitId: 'c1-06',
            prompt:
              'With the statutory deadline approached, the legal team worked through the weekend to finalise the brief.',
            acceptedAnswers: [
              'With the statutory deadline approaching',
              'approaching',
              'With the statutory deadline approaching, the legal team worked through the weekend to finalise the brief.',
            ],
            explanation:
              'In an absolute "with + noun + participle" clause describing an ongoing or imminent event, the active participle "approaching" is required.',
          },
          {
            id: 'blk-c1-red-11',
            sourceUnitId: 'c1-07',
            prompt:
              'Were the central bank raise interest rates prematurely, small manufacturers would face severe credit strain.',
            acceptedAnswers: [
              'Were the central bank to raise',
              'to raise',
              'Were the central bank to raise interest rates prematurely, small manufacturers would face severe credit strain.',
            ],
            explanation:
              'In an inverted second conditional with "Were + subject", an action verb requires "to + infinitive" ("Were the central bank to raise").',
          },
          {
            id: 'blk-c1-red-12',
            sourceUnitId: 'c1-08',
            prompt:
              'Had the coastal defences not been reinforced last decade, the storm surge would have inundated the harbour district.',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation:
              'Correct: formal third-conditional inversion places "not" after the subject ("Had the coastal defences not been reinforced...").',
          },
        ],
      },
      {
        id: 'blk-c1-red-g4',
        type: 'key_word_transformation',
        title: 'Part 4: Key Word Transformation',
        instructions:
          'Complete the second sentence so that it has a similar meaning to the first sentence, using the word given without changing its form.',
        items: [
          {
            id: 'blk-c1-red-13',
            sourceUnitId: 'c1-05',
            prompt:
              'If this adhesive is stored in a cool chamber, it retains its bonding strength for five years.',
            contextEnding:
              ' chamber, this adhesive retains its bonding strength for five years.',
            keyWord: 'STORED',
            minWords: 3,
            maxWords: 5,
            acceptedAnswers: ['Stored in a cool', 'If stored in a cool', 'When stored in a cool'],
            partialMatchClauses: [['stored in', 'if stored in', 'when stored in'], ['a cool']],
            explanation:
              'A passive conditional clause ("If this adhesive is stored...") reduces cleanly to "(If) stored in a cool chamber...".',
          },
          {
            id: 'blk-c1-red-14',
            sourceUnitId: 'c1-06',
            prompt:
              'After the panel had examined all the submissions, it issued its verdict.',
            contextEnding: ' submissions, the panel issued its verdict.',
            keyWord: 'HAVING',
            minWords: 3,
            maxWords: 5,
            acceptedAnswers: ['Having examined all the'],
            partialMatchClauses: [['having examined'], ['all the']],
            explanation:
              'A prior action with the same subject ("the panel") reduces to the perfect participle "Having examined all the...".',
          },
          {
            id: 'blk-c1-red-15',
            sourceUnitId: 'c1-07',
            prompt:
              'If the municipal council were to abolish the congestion charge, traffic volume would surge.',
            contextLeadIn: 'Were ',
            contextEnding: ' the congestion charge, traffic volume would surge.',
            keyWord: 'ABOLISH',
            minWords: 3,
            maxWords: 6,
            acceptedAnswers: ['the municipal council to abolish', 'the council to abolish'],
            partialMatchClauses: [['the municipal council', 'the council'], ['to abolish']],
            explanation:
              'Omitting "if" in a hypothetical "were to" clause produces "Were + subject + to-infinitive".',
          },
          {
            id: 'blk-c1-red-16',
            sourceUnitId: 'c1-08',
            prompt:
              'If the technician had not spotted the hairline fracture, the turbine would have failed.',
            contextLeadIn: 'Had ',
            contextEnding: ' the hairline fracture, the turbine would have failed.',
            keyWord: 'SPOTTED',
            minWords: 3,
            maxWords: 6,
            acceptedAnswers: ['the technician not spotted'],
            partialMatchClauses: [['the technician'], ['not spotted']],
            explanation:
              'Formal negative third-conditional inversion places "not" after the subject without contraction ("Had the technician not spotted...").',
          },
        ],
      },
    ],
  },
  {
    id: 'block-c1-subjunctive-stance',
    kind: 'block',
    level: 'C1',
    category: 'Subjunctive, Stance & Collocation',
    title: 'Subjunctive, Stance & Collocation — Block Consolidation Exam',
    subtitle:
      'Cumulative test across Units 47–52 (Mandative Subjunctive, Unreal Past, Hedging, Complex Determiners, Dependent Prepositions & Formal Connectors)',
    recommendedMinutes: 30,
    passThresholdPercent: 65,
    coveredUnitIds: ['c1-09', 'c1-10', 'c1-11', 'c1-12', 'c1-13', 'c1-14'],
    groups: [
      {
        id: 'blk-c1-sub-g1',
        type: 'gap_fill',
        title: 'Part 1: Academic Gap-Fill',
        instructions:
          'Complete each sentence with the exact grammatical form, quantifier, or dependent preposition required.',
        items: [
          {
            id: 'blk-c1-sub-01',
            sourceUnitId: 'c1-09',
            prompt:
              'The ethics board insisted that the clinical dataset {{blank}} anonymised prior to external sharing.',
            hintWord: '(be)',
            acceptedAnswers: ['be', 'should be'],
            explanation:
              'After mandative "insist that", formal usage selects the bare-infinitive subjunctive "be" (or "should be").',
          },
          {
            id: 'blk-c1-sub-02',
            sourceUnitId: 'c1-10',
            prompt:
              'It is high time the regulatory authority {{blank}} stricter sanctions on repeat industrial polluters.',
            hintWord: '(impose)',
            acceptedAnswers: ['imposed'],
            explanation:
              '"It is high time + subject" requires the unreal past simple ("imposed") to signal an overdue action.',
          },
          {
            id: 'blk-c1-sub-03',
            sourceUnitId: 'c1-11',
            prompt:
              'The medieval frescoes appear {{blank}} by an eighteenth-century workshop prior to the cathedral fire.',
            hintWord: '(alter)',
            acceptedAnswers: ['to have been altered'],
            explanation:
              'Evidential "appear" referring to an earlier passive event takes the passive perfect infinitive ("to have been altered").',
          },
          {
            id: 'blk-c1-sub-04',
            sourceUnitId: 'c1-12',
            prompt:
              'To date, the excavation has uncovered {{blank}} evidence whatsoever of fortified walls around the settlement.',
            acceptedAnswers: ['no'],
            explanation:
              'Emphatic zero quantification before an uncountable noun pairs with "no ... whatsoever" ("no evidence whatsoever").',
          },
          {
            id: 'blk-c1-sub-05',
            sourceUnitId: 'c1-13',
            prompt:
              'The revised medical curriculum is wholly consistent {{blank}} the international accreditation guidelines.',
            acceptedAnswers: ['with'],
            explanation:
              'The adjective "consistent" collocates with the preposition "with" when indicating alignment or compatibility.',
          },
        ],
      },
      {
        id: 'blk-c1-sub-g2',
        type: 'multiple_choice',
        title: 'Part 2: Multiple-Choice Precision',
        instructions:
          'Select the option that demonstrates accurate subjunctive syntax, hedging, quantification, collocation, or discourse cohesion.',
        items: [
          {
            id: 'blk-c1-sub-06',
            sourceUnitId: 'c1-09',
            prompt:
              'The presiding judge recommended that the witness {{blank}} cross-examined in closed session.',
            options: ['not be', 'is not', 'does not be', 'would not be'],
            acceptedAnswers: ['not be'],
            explanation:
              'Negative mandative subjunctives place "not" directly before the bare infinitive ("not be") without "do"-support.',
          },
          {
            id: 'blk-c1-sub-07',
            sourceUnitId: 'c1-11',
            prompt:
              'Without routine inspection, ageing suspension cables are {{blank}} suffer accelerated fatigue in coastal climates.',
            options: ['liable to', 'bound for', 'probable to', 'certain for'],
            acceptedAnswers: ['liable to'],
            explanation:
              '"Be liable to + infinitive" expresses a tendency toward an undesirable or damaging outcome.',
          },
          {
            id: 'blk-c1-sub-08',
            sourceUnitId: 'c1-12',
            prompt:
              '{{blank}} of the three proposed pension models addresses the demographic shortfall projected for 2045.',
            options: ['None', 'Neither', 'No', 'Every'],
            acceptedAnswers: ['None'],
            explanation:
              '"None of" is required for three or more referents, whereas "Neither of" is limited to two and "No"/"Every" cannot precede "of" directly.',
          },
          {
            id: 'blk-c1-sub-09',
            sourceUnitId: 'c1-13',
            prompt:
              'The defence counsel objected {{blank}} the admission of unauthenticated audio transcripts.',
            options: ['to', 'against', 'on', 'for'],
            acceptedAnswers: ['to'],
            explanation:
              'The verb "object" governs the dependent preposition "to" ("object to something").',
          },
          {
            id: 'blk-c1-sub-10',
            sourceUnitId: 'c1-14',
            prompt:
              'The pilot scheme reduced commuter waiting times by eighteen percent; {{blank}}, operating costs remained within budget.',
            options: ['moreover', 'although', 'whereas', 'despite'],
            acceptedAnswers: ['moreover'],
            explanation:
              'After a semicolon linking two independent clauses, a conjunctive adverb ("moreover") is required rather than a subordinator or preposition.',
          },
        ],
      },
      {
        id: 'blk-c1-sub-g3',
        type: 'error_correction',
        title: 'Part 3: Error Correction',
        instructions:
          'Spot and correct the grammatical error in each sentence (write the corrected segment or full sentence), or click Correct (OK) if the sentence has no error.',
        items: [
          {
            id: 'blk-c1-sub-11',
            sourceUnitId: 'c1-10',
            prompt:
              'The curator would rather the archival photographs are not exposed to direct sunlight during the tour.',
            acceptedAnswers: [
              'were not exposed',
              'The curator would rather the archival photographs were not exposed',
              'The curator would rather the archival photographs were not exposed to direct sunlight during the tour.',
            ],
            explanation:
              '"Would rather + different subject" requires the unreal past ("were not exposed"), not the present indicative ("are not exposed").',
          },
          {
            id: 'blk-c1-sub-12',
            sourceUnitId: 'c1-12',
            prompt:
              'Every member of the subcommittee were given access to the confidential feasibility dossier.',
            acceptedAnswers: [
              'was given',
              'Every member of the subcommittee was given',
              'Every member of the subcommittee was given access to the confidential feasibility dossier.',
            ],
            explanation:
              '"Every + singular countable noun" governs a singular verb ("was given", not "were given").',
          },
          {
            id: 'blk-c1-sub-13',
            sourceUnitId: 'c1-13',
            prompt:
              'The municipality was widely commended for its commitment to expanding affordable urban transit.',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation:
              'Correct: "commend (someone) for" and "commitment to + -ing" ("to expanding") are both accurate prepositional patterns.',
          },
          {
            id: 'blk-c1-sub-14',
            sourceUnitId: 'c1-14',
            prompt:
              'Despite the initial calibration phase proved costly, the observatory now yields unprecedentedly sharp imagery.',
            acceptedAnswers: [
              'Although the initial calibration phase proved costly',
              'Although',
              'Even though the initial calibration phase proved costly',
              'Despite the fact that the initial calibration phase proved costly',
              'Although the initial calibration phase proved costly, the observatory now yields unprecedentedly sharp imagery.',
              'Even though the initial calibration phase proved costly, the observatory now yields unprecedentedly sharp imagery.',
              'Despite the fact that the initial calibration phase proved costly, the observatory now yields unprecedentedly sharp imagery.',
            ],
            explanation:
              '"Despite" is a preposition and cannot take a finite clause directly; replace it with "Although" / "Even though" or expand to "Despite the fact that".',
          },
        ],
      },
      {
        id: 'blk-c1-sub-g4',
        type: 'key_word_transformation',
        title: 'Part 4: Key Word Transformation',
        instructions:
          'Complete the second sentence so that it has a similar meaning to the first sentence, using the word given without changing its form.',
        items: [
          {
            id: 'blk-c1-sub-15',
            sourceUnitId: 'c1-09',
            prompt:
              'The regulator said it was vital for the bank to disclose its liquidity reserves immediately.',
            contextLeadIn: 'The regulator insisted ',
            contextEnding: ' its liquidity reserves immediately.',
            keyWord: 'DISCLOSE',
            minWords: 3,
            maxWords: 6,
            acceptedAnswers: [
              'that the bank disclose',
              'the bank disclose',
              'that the bank should disclose',
            ],
            partialMatchClauses: [
              ['that the bank', 'the bank'],
              ['disclose', 'should disclose'],
            ],
            explanation:
              'Mandative "insist" takes a that-clause with the bare-infinitive subjunctive ("that the bank disclose") or "should disclose".',
          },
          {
            id: 'blk-c1-sub-16',
            sourceUnitId: 'c1-10',
            prompt:
              'We would prefer the contractors not to begin excavation before the heritage survey ends.',
            contextLeadIn: 'We would sooner ',
            contextEnding: ' excavation before the heritage survey ends.',
            keyWord: 'BEGIN',
            minWords: 3,
            maxWords: 6,
            acceptedAnswers: [
              'the contractors did not begin',
              'that the contractors did not begin',
            ],
            partialMatchClauses: [['the contractors', 'that the contractors'], ['did not begin']],
            explanation:
              '"Would sooner + different subject" uses the unreal past ("did not begin") to express a present or future preference.',
          },
          {
            id: 'blk-c1-sub-17',
            sourceUnitId: 'c1-11',
            prompt:
              'The evidence suggests that early coastal traders navigated by stellar alignment.',
            contextLeadIn: 'Early coastal traders appear ',
            contextEnding: ' by stellar alignment.',
            keyWord: 'HAVE',
            minWords: 3,
            maxWords: 5,
            acceptedAnswers: ['to have navigated'],
            partialMatchClauses: [['to have'], ['navigated']],
            explanation:
              'Subject-raising with evidential "appear" for a past action uses the perfect infinitive ("to have navigated").',
          },
          {
            id: 'blk-c1-sub-18',
            sourceUnitId: 'c1-14',
            prompt:
              'The archival vault is kept at a constant humidity so that the parchment does not deteriorate.',
            contextLeadIn: 'The archival vault is kept at a constant humidity ',
            contextEnding: '.',
            keyWord: 'LEST',
            minWords: 3,
            maxWords: 6,
            acceptedAnswers: [
              'lest the parchment should deteriorate',
              'lest the parchment deteriorate',
            ],
            partialMatchClauses: [
              ['lest the parchment'],
              ['should deteriorate', 'deteriorate'],
            ],
            explanation:
              'Formal negative purpose uses "lest + subject + (should) + bare infinitive" without an additional negative marker.',
          },
        ],
      },
    ],
  },
];
