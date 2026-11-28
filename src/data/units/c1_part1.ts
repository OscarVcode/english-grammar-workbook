import type { WorkbookUnit } from '../../types/workbook';

export const C1_PART1_UNITS: WorkbookUnit[] = [
  // =========================================================================
  // UNIT 39: Negative Inversion (1): Frequency & Degree
  // =========================================================================
  {
    id: 'c1-01',
    unitNumber: 39,
    level: 'C1',
    category: 'Inversion & Emphasis',
    title: 'Negative Inversion (1): Frequency & Degree',
    subtitle: 'Fronting negative frequency, degree, and prohibitive adverbials with subject–auxiliary inversion',
    estimatedMinutes: 13,
    studySections: [
      {
        id: 'A',
        title: 'Fronted Negative & Restrictive Frequency Adverbials',
        explanation: [
          'In formal, academic, and literary English, placing a negative or restrictive frequency adverbial at the start of a clause triggers subject–auxiliary inversion: fronted adverbial + auxiliary/modal + subject + main verb.',
          'Key frequency triggers include Never, Never before, Seldom, Rarely, and Scarcely ever. If the clause already contains an auxiliary (have, be, or a modal such as can, will, should), that auxiliary moves directly before the subject.',
          'When the verb is in the Present Simple or Past Simple (other than be), insert do, does, or did before the subject and keep the main verb in the bare infinitive.',
        ],
        examples: [
          {
            english: 'Never before had the regulatory authority imposed such sweeping sanctions.',
            note: 'Auxiliary "had" moves before the subject "the regulatory authority".',
            wrong: 'Never before the regulatory authority had imposed such sweeping sanctions.',
          },
          {
            english: 'Seldom does a single policy address both inflation and housing affordability.',
            note: 'Present simple requires "does" + subject + bare infinitive ("address").',
            wrong: 'Seldom a single policy addresses both inflation and housing affordability.',
          },
          {
            english: 'Rarely have coastal communities faced three consecutive storm surges in one winter.',
            note: 'Plural subject "coastal communities" agrees with plural auxiliary "have".',
          },
        ],
        comparisonTable: {
          headers: ['Neutral Word Order', 'Formal Inverted Order'],
          rows: [
            ['She has rarely encountered such resistance.', 'Rarely has she encountered such resistance.'],
            ['We had never before witnessed such unanimity.', 'Never before had we witnessed such unanimity.'],
            ['He seldom speaks without consulting his notes.', 'Seldom does he speak without consulting his notes.'],
            ['They scarcely ever diverge from protocol.', 'Scarcely ever do they diverge from protocol.'],
          ],
        },
        pitfallNote:
          'Never pair a fronted negative adverbial with a negative verb: write "Never before have I seen...", never "Never before haven\'t I seen...".',
      },
      {
        id: 'B',
        title: 'Fronted Little & Spatial/Degree Negatives (Nowhere)',
        explanation: [
          'When negative "Little" (= not at all) introduces a clause — especially with verbs of awareness such as know, realise, suspect, imagine, or anticipate — the clause inverts using do/does/did or an existing auxiliary.',
          'By contrast, "A little" has a positive meaning (= somewhat) and NEVER triggers inversion. Fronted "Nowhere" (= in no place) also triggers subject–auxiliary inversion.',
        ],
        examples: [
          {
            english: 'Little did the commuters suspect that the entire signalling network had failed.',
            note: 'Past simple "suspected" becomes "did ... suspect".',
            wrong: 'Little the commuters suspected that the entire signalling network had failed.',
          },
          {
            english: 'Nowhere is the contrast between rural depopulation and urban overcrowding starker than here.',
            note: 'Copula "is" inverts with the long noun phrase subject.',
          },
        ],
        pitfallNote:
          'Do not confuse negative "Little did we know..." (inversion) with positive "A little knowledge helped us..." (no inversion). Also ensure the verb reverts to the bare infinitive after "did" ("Little did she realise", not "Little did she realised").',
      },
      {
        id: 'C',
        title: 'Categorical Prohibitions: Under No Circumstances, On No Account, At No Time, In No Way',
        explanation: [
          'Prepositional phrases containing "no" — such as Under no circumstances, On no account, At no time, In no way, and By no means — carry absolute negative force and trigger inversion when fronted.',
          'Because the fronted phrase already negates the sentence, the inverted verb phrase must remain affirmative.',
        ],
        examples: [
          {
            english: 'Under no circumstances must laboratory staff override the containment alarm.',
            note: 'Modal "must" inverts with "laboratory staff".',
            wrong: 'Under no circumstances laboratory staff must not override the containment alarm.',
          },
          {
            english: 'At no time during the cross-examination did the witness waver from her statement.',
            note: 'A fronted time adjunct attached to "At no time" stays before the inverted auxiliary "did".',
          },
          {
            english: 'In no way does this amendment diminish the rights of minority shareholders.',
            note: 'Auxiliary "does" precedes "this amendment", followed by bare infinitive "diminish".',
          },
        ],
        comparisonTable: {
          headers: ['Neutral Negative Clause', 'Inverted Formal Equivalent'],
          rows: [
            ['You must not open this valve on any account.', 'On no account must you open this valve.'],
            ['The firm was not liable at any time.', 'At no time was the firm liable.'],
            ['This finding does not invalidate the model in any way.', 'In no way does this finding invalidate the model.'],
          ],
        },
        pitfallNote:
          'Remember to transform "not ... any" into "no" when fronting: "not ... under any circumstances" becomes "Under no circumstances" + positive inverted verb.',
      },
    ],
    exerciseGroups: [
      {
        id: '39.1',
        type: 'gap_fill',
        title: 'Frequency, Degree & Prohibitive Inversion',
        instructions: 'Complete each formal sentence using the words in brackets in the correct inverted order.',
        items: [
          {
            id: 'c1-01-1',
            prompt: 'Seldom {{blank}} such unanimous support across rival parliamentary committees.',
            hintWord: '(a proposal / receive)',
            acceptedAnswers: ['has a proposal received', 'does a proposal receive'],
            explanation: 'Fronted "Seldom" triggers subject–auxiliary inversion: "has a proposal received" (or present habitual "does a proposal receive").',
            studySectionRef: 'A',
          },
          {
            id: 'c1-01-2',
            prompt: 'Little {{blank}} how swiftly the drought would deplete the highland reservoirs.',
            hintWord: '(the planners / anticipate)',
            acceptedAnswers: ['did the planners anticipate'],
            explanation: 'Negative "Little" with a past simple verb requires "did + subject + bare infinitive".',
            studySectionRef: 'B',
          },
          {
            id: 'c1-01-3',
            prompt: 'On no account {{blank}} left unattended while the centrifuge is running.',
            hintWord: '(specimens / should be)',
            acceptedAnswers: ['should specimens be', 'should the specimens be'],
            explanation: 'Fronted "On no account" inverts the modal "should" before the subject "specimens".',
            studySectionRef: 'C',
          },
          {
            id: 'c1-01-4',
            prompt: 'Nowhere in the northern hemisphere {{blank}} more dramatically than in the Arctic.',
            hintWord: '(temperatures / be rising)',
            acceptedAnswers: ['are temperatures rising'],
            explanation: 'Fronted "Nowhere" (with its locative modifier) triggers inversion of "are" before "temperatures".',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '39.2',
        type: 'key_word_transformation',
        title: 'Key Word Transformation',
        instructions: 'Complete the second sentence using 3 to 6 words, including the word given without changing it.',
        items: [
          {
            id: 'c1-01-5',
            prompt: 'I have never heard such a compelling defence of public libraries before.',
            contextLeadIn: 'Never ',
            contextEnding: ' such a compelling defence of public libraries.',
            keyWord: 'BEFORE',
            minWords: 3,
            maxWords: 6,
            acceptedAnswers: ['before have i heard'],
            partialMatchClauses: [['before have'], ['i heard']],
            explanation: '"Never before" at the start of a sentence requires inversion of "have" and "I".',
            studySectionRef: 'A',
          },
          {
            id: 'c1-01-6',
            prompt: 'Journalists are not allowed to record closed-door briefings under any circumstances.',
            contextLeadIn: 'Under ',
            contextEnding: ' allowed to record closed-door briefings.',
            keyWord: 'CIRCUMSTANCES',
            minWords: 3,
            maxWords: 6,
            acceptedAnswers: ['no circumstances are journalists'],
            partialMatchClauses: [['no circumstances'], ['are journalists']],
            explanation: 'Negative "not ... under any circumstances" transforms into fronted "Under no circumstances" + "are journalists".',
            studySectionRef: 'C',
          },
          {
            id: 'c1-01-7',
            prompt: 'The auditors did not realise at all that two ledgers had been falsified.',
            contextLeadIn: 'Little ',
            contextEnding: ' that two ledgers had been falsified.',
            keyWord: 'REALISE',
            minWords: 3,
            maxWords: 6,
            acceptedAnswers: ['did the auditors realise'],
            partialMatchClauses: [['did the'], ['auditors realise']],
            explanation: '"Not ... at all" with "realise" transforms into fronted "Little did the auditors realise".',
            studySectionRef: 'B',
          },
          {
            id: 'c1-01-8',
            prompt: 'The minister did not admit responsibility for the delay at any point during the debate.',
            contextLeadIn: 'At ',
            contextEnding: ' responsibility for the delay during the debate.',
            keyWord: 'TIME',
            minWords: 3,
            maxWords: 6,
            acceptedAnswers: ['no time did the minister admit'],
            partialMatchClauses: [['no time did'], ['the minister admit']],
            explanation: '"Not ... at any point" transforms into "At no time did the minister admit".',
            studySectionRef: 'C',
          },
        ],
      },
      {
        id: '39.3',
        type: 'error_correction',
        title: 'Spot & Fix Negative Inversion Errors',
        instructions: 'Identify the error in each sentence and write the corrected segment (or full sentence). Type OK if the sentence is already correct.',
        items: [
          {
            id: 'c1-01-9',
            prompt: 'Rarely the municipal council approves zoning exemptions without a public hearing.',
            acceptedAnswers: [
              'Rarely does the municipal council approve',
              'does the municipal council approve',
              'Rarely does the municipal council approve zoning exemptions without a public hearing.',
            ],
            explanation: 'Fronted "Rarely" requires subject–auxiliary inversion ("Rarely does the municipal council approve").',
            studySectionRef: 'A',
          },
          {
            id: 'c1-01-10',
            prompt: 'Under no circumstances mustn\'t contractors disclose client encryption keys.',
            acceptedAnswers: [
              'Under no circumstances must contractors',
              'must contractors',
              'Under no circumstances must contractors disclose client encryption keys.',
            ],
            explanation: '"Under no circumstances" is already negative; using "mustn\'t" creates a double negative.',
            studySectionRef: 'C',
          },
          {
            id: 'c1-01-11',
            prompt: 'In no way does the new licensing framework restrict independent researchers.',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation: 'Correct: fronted "In no way" properly triggers "does" + subject + bare infinitive ("restrict").',
            studySectionRef: 'C',
          },
          {
            id: 'c1-01-12',
            prompt: 'Little did the curators imagined that the exhibition would draw half a million visitors.',
            acceptedAnswers: [
              'Little did the curators imagine',
              'did the curators imagine',
              'imagine',
              'Little did the curators imagine that the exhibition would draw half a million visitors.',
            ],
            explanation: 'After the inverted auxiliary "did", the main verb must be in the bare infinitive ("imagine", not "imagined").',
            studySectionRef: 'B',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // UNIT 40: Negative Inversion (2): Time & Correlatives
  // =========================================================================
  {
    id: 'c1-02',
    unitNumber: 40,
    level: 'C1',
    category: 'Inversion & Emphasis',
    title: 'Negative Inversion (2): Time & Correlatives',
    subtitle: 'Mastering Hardly/No sooner sequences, delayed Not until/Only when, and Not only...but also',
    estimatedMinutes: 14,
    studySections: [
      {
        id: 'A',
        title: 'Immediate Sequence: Hardly / Scarcely / Barely ... when & No sooner ... than',
        explanation: [
          'To emphasise that a second event occurred immediately after the first, formal prose fronts Hardly, Scarcely, Barely, or No sooner with subject–auxiliary inversion.',
          'The inverted first clause normally takes the Past Perfect (had + subject + past participle), while the second clause takes the Past Simple.',
          'Correlative pairing is strict: Hardly, Scarcely, and Barely always pair with when, whereas comparative No sooner always pairs with than.',
        ],
        examples: [
          {
            english: 'Hardly had the ferry cleared the breakwater when a squall struck the harbour.',
            note: '"Hardly" pairs with "when".',
            wrong: 'Hardly had the ferry cleared the breakwater than a squall struck the harbour.',
          },
          {
            english: 'No sooner had the treaty been signed than border tariffs were lifted.',
            note: 'Comparative "No sooner" requires "than".',
            wrong: 'No sooner had the treaty been signed when border tariffs were lifted.',
          },
        ],
        comparisonTable: {
          headers: ['Fronted Trigger', 'Required Correlative Conjunction'],
          rows: [
            ['Hardly had + S + past participle', '... when + Past Simple'],
            ['Scarcely had + S + past participle', '... when + Past Simple'],
            ['Barely had + S + past participle', '... when + Past Simple'],
            ['No sooner had + S + past participle', '... than + Past Simple'],
          ],
        },
        pitfallNote:
          'Never mix the correlatives: "No sooner ... when" and "Hardly ... than" are frequent C1 errors. Associate "-er" in "sooner" with comparative "than".',
      },
      {
        id: 'B',
        title: 'Delayed Inversion: Not until, Only when, Only after',
        explanation: [
          'When Not until, Only when, or Only after introduces a subordinate time clause or time phrase, inversion is DELAYED until the main clause.',
          'Keep normal subject–verb order inside the subordinate clause immediately after Not until / Only when / Only after, then invert the auxiliary and subject in the main clause.',
          'If "Only" modifies the subject noun directly (e.g. Only two delegates objected), do NOT invert at all.',
        ],
        examples: [
          {
            english: 'Not until the final batch was tested did the lab confirm the contamination.',
            note: 'Normal order in "the final batch was tested"; inversion in "did the lab confirm".',
            wrong: 'Not until was the final batch tested did the lab confirm the contamination.',
          },
          {
            english: 'Only when the fog lifted could the rescue helicopter locate the vessel.',
            note: 'Inversion appears in the main clause ("could the rescue helicopter locate").',
          },
          {
            english: 'Only after weeks of negotiation did both parties accept the compromise.',
            note: 'With a noun phrase after "Only after", inversion follows immediately.',
          },
        ],
        pitfallNote:
          'Check where the subordinate clause ends: inverting right after "Not until" or "Only when" is wrong unless a simple noun phrase follows rather than a full clause.',
      },
      {
        id: 'C',
        title: 'Additive Correlative Inversion: Not only ... but (also)',
        explanation: [
          'When "Not only" opens a sentence to link two clauses, the first clause undergoes subject–auxiliary inversion while the second clause ("but ... also" / "but ... as well") retains standard word order.',
          'If "Not only" merely introduces a subject noun phrase (e.g. Not only the staff but also the patients welcomed the change), no inversion occurs.',
        ],
        examples: [
          {
            english: 'Not only did the restoration preserve the facade, but it also cut heating losses by a third.',
            note: 'Invert after "Not only"; keep normal order after "but it also".',
            wrong: 'Not only the restoration preserved the facade, but it also cut heating losses by a third.',
          },
          {
            english: 'Not only is the algorithm faster, but it also requires far less memory.',
            note: 'Copula "is" moves before "the algorithm".',
          },
        ],
        pitfallNote:
          'Do not invert the second clause after "but (also)": write "but it also cut...", not "but also did it cut...".',
      },
    ],
    exerciseGroups: [
      {
        id: '40.1',
        type: 'multiple_choice',
        title: 'Time & Correlative Word Order',
        instructions: 'Choose the option that completes each formal sentence accurately.',
        items: [
          {
            id: 'c1-02-1',
            prompt: 'No sooner had the keynote speaker stepped onto the stage {{blank}} the microphone cut out.',
            options: ['than', 'when', 'as', 'that'],
            acceptedAnswers: ['than'],
            explanation: 'Comparative "No sooner" always pairs with "than".',
            studySectionRef: 'A',
          },
          {
            id: 'c1-02-2',
            prompt: 'Not until the coastal barrier was reinforced {{blank}} to rebuild the harbour road.',
            options: [
              'could engineers begin',
              'engineers could begin',
              'did engineers began',
              'began engineers',
            ],
            acceptedAnswers: ['could engineers begin'],
            explanation: 'With "Not until + clause", inversion occurs in the main clause ("could engineers begin").',
            studySectionRef: 'B',
          },
          {
            id: 'c1-02-3',
            prompt: 'Not only {{blank}} the deadline, but she also streamlined the approval workflow.',
            options: [
              'did she meet',
              'she met',
              'did she met',
              'had she meet',
            ],
            acceptedAnswers: ['did she meet'],
            explanation: 'Fronted "Not only" before a clause requires "did + subject + bare infinitive".',
            studySectionRef: 'C',
          },
          {
            id: 'c1-02-4',
            prompt: 'Only when {{blank}} did the committee release the environmental impact report.',
            options: [
              'all objections had been reviewed',
              'had all objections been reviewed',
              'were all objections reviewed',
              'did all objections get reviewed',
            ],
            acceptedAnswers: ['all objections had been reviewed'],
            explanation: 'Inside the subordinate clause after "Only when", word order must remain uninverted; inversion is already in the main clause ("did the committee release").',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '40.2',
        type: 'key_word_transformation',
        title: 'Key Word Transformation',
        instructions: 'Complete the second sentence using 3 to 6 words, including the word given without changing it.',
        items: [
          {
            id: 'c1-02-5',
            prompt: 'The gallery opened its doors and moments later every ticket had sold out.',
            contextLeadIn: 'No ',
            contextEnding: ' its doors than every ticket sold out.',
            keyWord: 'SOONER',
            minWords: 3,
            maxWords: 6,
            acceptedAnswers: ['sooner had the gallery opened'],
            partialMatchClauses: [['sooner had'], ['the gallery opened']],
            explanation: '"No sooner" triggers Past Perfect inversion ("had the gallery opened") before "than".',
            studySectionRef: 'A',
          },
          {
            id: 'c1-02-6',
            prompt: 'They did not notice the missing manuscript until the archive closed for the night.',
            contextLeadIn: 'Not until the archive closed for the night ',
            contextEnding: ' the missing manuscript.',
            keyWord: 'NOTICE',
            minWords: 3,
            maxWords: 6,
            acceptedAnswers: ['did they notice'],
            partialMatchClauses: [['did they'], ['notice']],
            explanation: 'Delayed inversion after "Not until + clause" requires "did they notice" in the main clause.',
            studySectionRef: 'B',
          },
          {
            id: 'c1-02-7',
            prompt: 'The train had barely pulled into the station when passengers rushed towards the exit.',
            contextLeadIn: 'Hardly ',
            contextEnding: ' into the station when passengers rushed towards the exit.',
            keyWord: 'PULLED',
            minWords: 3,
            maxWords: 6,
            acceptedAnswers: ['had the train pulled'],
            partialMatchClauses: [['had the'], ['train pulled']],
            explanation: '"Barely ... when" transforms into inverted "Hardly had the train pulled ... when".',
            studySectionRef: 'A',
          },
          {
            id: 'c1-02-8',
            prompt: 'The new rail link reduces congestion and also cuts regional emissions.',
            contextLeadIn: 'Not ',
            contextEnding: ' congestion, but it also cuts regional emissions.',
            keyWord: 'REDUCE',
            minWords: 3,
            maxWords: 6,
            acceptedAnswers: ['only does the rail link reduce'],
            partialMatchClauses: [['only does'], ['rail link reduce']],
            explanation: 'Fronted "Not only" triggers "does + subject + bare infinitive (reduce)" in the first clause.',
            studySectionRef: 'C',
          },
        ],
      },
      {
        id: '40.3',
        type: 'error_correction',
        title: 'Spot & Fix Correlative Inversion Errors',
        instructions: 'Identify the error in each sentence and write the corrected segment (or full sentence). Type OK if the sentence is already correct.',
        items: [
          {
            id: 'c1-02-9',
            prompt: 'Scarcely had the delegates signed the accord than fresh protests erupted outside.',
            acceptedAnswers: [
              'when fresh protests erupted outside',
              'when',
              'Scarcely had the delegates signed the accord when fresh protests erupted outside.',
            ],
            explanation: '"Scarcely" must pair with "when", not "than".',
            studySectionRef: 'A',
          },
          {
            id: 'c1-02-10',
            prompt: 'Only after did the auditors inspect the warehouse could the shipment be cleared.',
            acceptedAnswers: [
              'Only after the auditors inspected the warehouse',
              'Only after the auditors had inspected the warehouse',
              'Only after the auditors inspected the warehouse could the shipment be cleared.',
              'Only after the auditors had inspected the warehouse could the shipment be cleared.',
            ],
            explanation: 'Do not invert inside the subordinate clause after "Only after"; inversion belongs in the main clause ("could the shipment be cleared").',
            studySectionRef: 'B',
          },
          {
            id: 'c1-02-11',
            prompt: 'Only after prolonged negotiations did the two ministries reach a binding agreement.',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation: 'Correct: "prolonged negotiations" is a noun phrase, so main-clause inversion ("did the two ministries reach") follows cleanly.',
            studySectionRef: 'B',
          },
          {
            id: 'c1-02-12',
            prompt: 'Not only did the storm damage the pier, but also did it flood the coastal highway.',
            acceptedAnswers: [
              'but it also flooded the coastal highway',
              'but it also flooded',
              'Not only did the storm damage the pier, but it also flooded the coastal highway.',
            ],
            explanation: 'Only the first clause after "Not only" inverts; the second clause after "but ... also" keeps normal subject–verb order.',
            studySectionRef: 'C',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // UNIT 41: It-Cleft Sentences for Focus
  // =========================================================================
  {
    id: 'c1-03',
    unitNumber: 41,
    level: 'C1',
    category: 'Inversion & Emphasis',
    title: 'It-Cleft Sentences for Focus',
    subtitle: 'Highlighting subjects, objects, adverbials, and prepositional phrases with It is/was...that/who',
    estimatedMinutes: 12,
    studySections: [
      {
        id: 'A',
        title: 'Focusing Subjects & Objects with It-Clefts',
        explanation: [
          'An it-cleft divides a single clause into two parts in order to place contrastive emphasis on one specific constituent: It + is/was + focused element + that/who/which + rest of clause.',
          'The introductory verb "be" is ALWAYS singular (It is / It was / It has been), even when the focused noun phrase is plural.',
          'When a subject noun phrase is focused, the verb inside the who/that-clause agrees in number with that focused subject. Formal English prefers personal object pronouns after "It was" ("It was me/her/them", though "It was I" is literary/archaic), while the verb in the relative clause follows standard agreement.',
        ],
        examples: [
          {
            english: 'It was the junior analysts who spotted the discrepancy in the quarterly figures.',
            note: 'Introductory "It was" remains singular despite plural "junior analysts".',
            wrong: 'It were the junior analysts who spotted the discrepancy in the quarterly figures.',
          },
          {
            english: 'It is the distribution network, rather than manufacturing capacity, that limits growth.',
            note: 'Focusing a singular subject noun phrase with "that".',
          },
          {
            english: 'It was the second draft that the editorial board eventually approved.',
            note: 'Focusing a direct object ("the second draft").',
          },
        ],
        comparisonTable: {
          headers: ['Focused Constituent', 'It-Cleft Example'],
          rows: [
            ['Subject (person)', 'It was Dr Patel who drafted the ethics charter.'],
            ['Subject (plural)', 'It is the coastal wetlands that absorb the floodwater.'],
            ['Direct Object', 'It was the late amendment that the senate rejected.'],
            ['Prepositional Phrase', 'It is through peer review that flaws are detected.'],
          ],
        },
        pitfallNote:
          'Never write "It were..." before a plural focused noun, and never use "whom" as a subject relative pronoun in a cleft ("It was the directors who objected", not "whom objected").',
      },
      {
        id: 'B',
        title: 'Focusing Adverbials & Prepositional Phrases',
        explanation: [
          'It-clefts frequently highlight adverbials of time, place, manner, means, or reason — including entire "because"-clauses or prepositional phrases.',
          'In formal C1 English, the relative linker after ANY focused adverbial or prepositional phrase is "that" — NOT "when", "where", or "why".',
          'For example, write "It was in Vienna that the treaty was signed" and "It was solely because of the frost that the harvest failed".',
        ],
        examples: [
          {
            english: 'It was only in 2018 that the municipality introduced congestion pricing.',
            note: 'Focused time phrase linked with "that".',
            wrong: 'It was only in 2018 when the municipality introduced congestion pricing.',
          },
          {
            english: 'It was precisely because of those delays that the consortium withdrew.',
            note: 'Use "that" (never "why") after a focused reason phrase.',
            wrong: 'It was precisely because of those delays why the consortium withdrew.',
          },
          {
            english: 'It is in the outer suburbs that housing demand has risen fastest.',
            note: 'Use "that" after a focused prepositional phrase of place.',
            wrong: 'It is in the outer suburbs where housing demand has risen fastest.',
          },
        ],
        pitfallNote:
          'Avoid "It is because ... why ..." and "It was in London where ...": standard formal style requires "that" after prepositional and adverbial focus elements.',
      },
      {
        id: 'C',
        title: 'Negative & Contrastive It-Clefts',
        explanation: [
          'Negative it-clefts ("It wasn\'t X that..., it was Y" or "It isn\'t only X that...") sharpen an argument by explicitly ruling out one explanation before asserting another.',
          'The pattern "It wasn\'t until + time expression + that + clause" is a classic alternative to inverted "Not until...". Notice that when "It wasn\'t until..." is used, there is NO inversion in the that-clause.',
        ],
        examples: [
          {
            english: 'It wasn\'t lack of funding that stalled the bridge; it was unresolved land disputes.',
            note: 'Explicit contrast between two causes.',
          },
          {
            english: 'It wasn\'t until the third recount that the returning officer declared a winner.',
            note: 'No inversion inside the "that"-clause after "It wasn\'t until...".',
            wrong: 'It wasn\'t until the third recount that did the returning officer declare a winner.',
          },
        ],
        pitfallNote:
          'Do not mix "Not until" inversion with an "It wasn\'t until... that..." cleft: inside the "that"-clause, keep normal subject–verb word order.',
      },
    ],
    exerciseGroups: [
      {
        id: '41.1',
        type: 'gap_fill',
        title: 'Building Accurate It-Clefts',
        instructions: 'Complete each it-cleft sentence with the most appropriate word or short phrase.',
        items: [
          {
            id: 'c1-03-1',
            prompt: 'It {{blank}} the regional coordinators who first raised concerns about staffing.',
            acceptedAnswers: ['was', 'is'],
            explanation: 'The introductory verb in an it-cleft is always singular ("was" or "is"), even when the focused noun phrase is plural.',
            studySectionRef: 'A',
          },
          {
            id: 'c1-03-2',
            prompt: 'It was solely because of the port strike {{blank}} component deliveries fell behind schedule.',
            acceptedAnswers: ['that'],
            explanation: 'Formal it-clefts use "that" (never "why") after a focused reason phrase.',
            studySectionRef: 'B',
          },
          {
            id: 'c1-03-3',
            prompt: 'It is in the archive basement {{blank}} the earliest parish registers are stored.',
            acceptedAnswers: ['that'],
            explanation: 'After a focused prepositional phrase of place ("in the archive basement"), formal English uses "that" rather than "where".',
            studySectionRef: 'B',
          },
          {
            id: 'c1-03-4',
            prompt: 'It wasn\'t until the final quarter {{blank}} household consumption began to recover.',
            acceptedAnswers: ['that'],
            explanation: 'The negative time cleft "It wasn\'t until ... that ..." links to the main event with "that" and normal word order.',
            studySectionRef: 'C',
          },
        ],
      },
      {
        id: '41.2',
        type: 'key_word_transformation',
        title: 'Key Word Transformation',
        instructions: 'Complete the second sentence using 3 to 6 words, including the word given without changing it.',
        items: [
          {
            id: 'c1-03-5',
            prompt: 'The unexpected frost, rather than poor soil, ruined the orchard yield.',
            contextLeadIn: 'It ',
            contextEnding: ', rather than poor soil, that ruined the orchard yield.',
            keyWord: 'FROST',
            minWords: 3,
            maxWords: 6,
            acceptedAnswers: ['was the unexpected frost'],
            partialMatchClauses: [['was the'], ['unexpected frost']],
            explanation: 'An it-cleft highlights the contrastive subject: "It was the unexpected frost ... that ...".',
            studySectionRef: 'A',
          },
          {
            id: 'c1-03-6',
            prompt: 'The board only approved the merger after the watchdog issued fresh conditions.',
            contextLeadIn: 'It ',
            contextEnding: ' fresh conditions that the board approved the merger.',
            keyWord: 'UNTIL',
            minWords: 3,
            maxWords: 6,
            acceptedAnswers: ['was not until the watchdog issued', "wasn't until the watchdog issued"],
            partialMatchClauses: [['was not until', "wasn't until"], ['watchdog issued']],
            explanation: '"Only ... after" maps onto the negative time cleft "It was not until ... that ...".',
            studySectionRef: 'C',
          },
          {
            id: 'c1-03-7',
            prompt: 'Consistent rehearsal, not raw talent, explains the quartet\'s precision.',
            contextLeadIn: 'It ',
            contextEnding: ' explains the quartet\'s precision, not raw talent.',
            keyWord: 'REHEARSAL',
            minWords: 3,
            maxWords: 6,
            acceptedAnswers: ['is consistent rehearsal that'],
            partialMatchClauses: [['is consistent'], ['rehearsal that']],
            explanation: 'Present-time it-cleft focusing the noun phrase: "It is consistent rehearsal that ...".',
            studySectionRef: 'A',
          },
          {
            id: 'c1-03-8',
            prompt: 'The negotiations finally broke down because neither side would compromise on tariffs.',
            contextLeadIn: 'It ',
            contextEnding: ' compromise on tariffs that the negotiations broke down.',
            keyWord: 'NEITHER',
            minWords: 3,
            maxWords: 6,
            acceptedAnswers: ['was because neither side would'],
            partialMatchClauses: [['was because'], ['neither side would']],
            explanation: 'Focusing a reason clause in an it-cleft: "It was because neither side would ... that ...".',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '41.3',
        type: 'word_formation',
        title: 'Abstract Nouns in Cleft Focus',
        instructions: 'Use the word in capitals to form a word that fits naturally in the gap.',
        items: [
          {
            id: 'c1-03-9',
            prompt: 'It was the sheer {{blank}} of the coastal cliff that deterred early surveyors.',
            rootWord: 'ACCESS',
            acceptedAnswers: ['inaccessibility'],
            explanation: 'After "the sheer", a negative abstract noun from ACCESS is needed to explain why surveyors were deterred ("inaccessibility").',
            studySectionRef: 'A',
          },
          {
            id: 'c1-03-10',
            prompt: 'It is through rigorous {{blank}} that subtle flaws in clinical trials are uncovered.',
            rootWord: 'EVALUATE',
            acceptedAnswers: ['evaluation'],
            explanation: 'After the adjective "rigorous", form the noun "evaluation" from EVALUATE.',
            studySectionRef: 'B',
          },
          {
            id: 'c1-03-11',
            prompt: 'It wasn\'t the cost alone, but the {{blank}} of the timeline that alarmed investors.',
            rootWord: 'CERTAIN',
            acceptedAnswers: ['uncertainty'],
            explanation: 'Investor alarm signals a negative noun derived from CERTAIN ("uncertainty").',
            studySectionRef: 'C',
          },
          {
            id: 'c1-03-12',
            prompt: 'It was her unfailing {{blank}} under pressure that earned the respect of the panel.',
            rootWord: 'COMPOSE',
            acceptedAnswers: ['composure'],
            explanation: 'After "unfailing", the noun meaning calmness and self-control is "composure".',
            studySectionRef: 'A',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // UNIT 42: Wh-Clefts & Emphatic Structures
  // =========================================================================
  {
    id: 'c1-04',
    unitNumber: 42,
    level: 'C1',
    category: 'Inversion & Emphasis',
    title: 'Wh-Clefts & Emphatic Structures',
    subtitle: 'Structuring focus with What-clauses, All-clefts, and noun-headed cleft frames',
    estimatedMinutes: 13,
    studySections: [
      {
        id: 'A',
        title: 'Wh-Clefts (Nominal What-Clauses)',
        explanation: [
          'A wh-cleft (pseudo-cleft) places known or background context inside a nominal what-clause and positions the key new information after the verb "be": What + clause + is/was + focused element.',
          'Verb-focused wh-clefts use "do" inside the what-clause: What + subject + do/did + is/was + (to) + bare infinitive. Both the bare infinitive and the to-infinitive are acceptable, though the bare infinitive is especially natural after "did".',
          'A wh-cleft can also be reversed for crisp emphasis: "A full independent audit is what we need most".',
        ],
        examples: [
          {
            english: 'What struck the inspectors most was the complete absence of maintenance logs.',
            note: 'Background reaction ("struck the inspectors most") leads into the focused noun phrase.',
          },
          {
            english: 'What the agency should do now is publish the raw telemetry without delay.',
            note: 'Bare infinitive ("publish") or "to publish" follows "is" when "do" appears in the what-clause.',
            wrong: 'What the agency should do now is publishing the raw telemetry without delay.',
          },
          {
            english: 'What baffled economists was why inflation persisted despite higher interest rates.',
            note: 'The focused element after "was" can itself be a nominal clause.',
          },
        ],
        comparisonTable: {
          headers: ['Wh-Cleft / Emphatic Frame', 'Typical Function'],
          rows: [
            ['What struck / surprised / worried me was...', 'Highlights an emotional or analytical reaction'],
            ['What + S + need to do / did + is / was...', 'Spotlights a specific action or remedy'],
            ['All (that) + S + did / want + was / is...', 'Restricts focus to "the sole thing"'],
            ['The reason (why) ... is that...', 'Presents a formal explanation without "because"'],
          ],
        },
        pitfallNote:
          'When "do" is in the what-clause ("What he did was..."), do not follow "is/was" with an -ing form unless the what-clause itself uses continuous aspect ("What he was doing was checking...").',
      },
      {
        id: 'B',
        title: 'All-Clefts for Restrictive Focus',
        explanation: [
          '"All (that) + subject + verb + is/was..." works like a wh-cleft with the added sense of "the only thing".',
          'Just like "What ... do", when "All ... do" contains the verb "do", the complement after "is/was" takes a bare infinitive or a to-infinitive ("All they did was apologise").',
          'When "All" refers to a singular concept ("the only thing"), the verb "be" is singular ("All we ask is transparency"); when "All" refers to countable plural items ("all the people"), it takes a plural verb.',
        ],
        examples: [
          {
            english: 'All the residents requested was advance notice before the roadworks began.',
            note: '"All" = the only thing -> singular "was".',
          },
          {
            english: 'All they did was issue a brief statement denying any involvement.',
            note: 'Bare infinitive "issue" after "All they did was".',
            wrong: 'All they did was issued a brief statement denying any involvement.',
          },
        ],
        pitfallNote:
          'Avoid using a past-tense verb after "All they did was...": write "All they did was resign" or "to resign", never "All they did was resigned".',
      },
      {
        id: 'C',
        title: 'Noun-Headed Clefts: The reason why..., The person who..., The place where...',
        explanation: [
          'Unlike "What", the words "Who", "Where", and "Why" cannot normally stand alone as the subject of a cleft sentence in standard English.',
          'To focus a person, place, time, or reason, introduce a general noun head: "The person who...", "The place where...", "The moment when...", or "The reason (why)... is/was that...".',
          'In formal academic and exam style, follow "The reason (why) ... is/was" with "that" rather than "because" (to avoid redundant causation).',
        ],
        examples: [
          {
            english: 'The reason why the pilot scheme stalled is that local clinics lacked trained staff.',
            note: 'Formal "The reason (why)... is that...".',
            wrong: 'The reason why the pilot scheme stalled is because local clinics lacked trained staff.',
          },
          {
            english: 'The person who drafted the dissenting opinion was the senior appellate judge.',
            note: 'Noun head "The person who..." replaces ungrammatical bare "Who...".',
            wrong: 'Who drafted the dissenting opinion was the senior appellate judge.',
          },
        ],
        pitfallNote:
          'Never start a pseudo-cleft with bare "Who..." or "Where...", and avoid "The reason why ... is because ..." in formal C1 writing.',
      },
    ],
    exerciseGroups: [
      {
        id: '42.1',
        type: 'multiple_choice',
        title: 'Wh-Cleft & Emphatic Structure Selection',
        instructions: 'Choose the grammatically accurate option to complete each formal sentence.',
        items: [
          {
            id: 'c1-04-1',
            prompt: 'All the committee did during the three-hour session {{blank}} the vote until Tuesday.',
            options: ['was postpone', 'was postponed', 'were postpone', 'was postponing'],
            acceptedAnswers: ['was postpone'],
            explanation: 'After "All + subject + did + was", use a bare infinitive (or to-infinitive), never a past tense form.',
            studySectionRef: 'B',
          },
          {
            id: 'c1-04-2',
            prompt: 'The reason why the coastal railway remains closed {{blank}} the embankment is still unstable.',
            options: ['is that', 'is because', 'is why', 'is due'],
            acceptedAnswers: ['is that'],
            explanation: 'Formal style pairs "The reason (why)..." with "is that", avoiding redundant "is because".',
            studySectionRef: 'C',
          },
          {
            id: 'c1-04-3',
            prompt: '{{blank}} most was how calmly the crew handled the sudden cabin depressurisation.',
            options: [
              'What impressed investigators',
              'That impressed investigators',
              'Which impressed investigators',
              'How impressed investigators',
            ],
            acceptedAnswers: ['What impressed investigators'],
            explanation: 'A nominal wh-cleft subject begins with "What" (= the thing that).',
            studySectionRef: 'A',
          },
          {
            id: 'c1-04-4',
            prompt: '{{blank}} authorised the emergency disbursement was the deputy treasurer.',
            options: [
              'The person who',
              'Who',
              'Whom',
              'What',
            ],
            acceptedAnswers: ['The person who'],
            explanation: 'Standard English requires a noun head ("The person who...") rather than bare "Who..." at the start of a cleft.',
            studySectionRef: 'C',
          },
        ],
      },
      {
        id: '42.2',
        type: 'key_word_transformation',
        title: 'Key Word Transformation',
        instructions: 'Complete the second sentence using 3 to 6 words, including the word given without changing it.',
        items: [
          {
            id: 'c1-04-5',
            prompt: 'The sheer scale of the glacier\'s retreat astonished the visiting climatologists.',
            contextLeadIn: 'What ',
            contextEnding: ' was the sheer scale of the glacier\'s retreat.',
            keyWord: 'STRUCK',
            minWords: 3,
            maxWords: 6,
            acceptedAnswers: ['struck the visiting climatologists most', 'most struck the visiting climatologists'],
            partialMatchClauses: [['struck the', 'most struck'], ['climatologists most', 'visiting climatologists']],
            explanation: '"What struck [someone] most was..." is a standard C1 wh-cleft for emphatic reaction.',
            studySectionRef: 'A',
          },
          {
            id: 'c1-04-6',
            prompt: 'The union only wanted an independent review of night-shift allowances.',
            contextLeadIn: 'All ',
            contextEnding: ' an independent review of night-shift allowances.',
            keyWord: 'WANTED',
            minWords: 3,
            maxWords: 6,
            acceptedAnswers: ['the union wanted was', '(that) the union wanted was'],
            partialMatchClauses: [['the union', 'that the union'], ['wanted was']],
            explanation: '"Only wanted" transforms into the restrictive all-cleft "All (that) the union wanted was".',
            studySectionRef: 'B',
          },
          {
            id: 'c1-04-7',
            prompt: 'The satellite failed to transmit because a solar flare disrupted its guidance sensor.',
            contextLeadIn: 'The ',
            contextEnding: ' failed to transmit is that a solar flare disrupted its guidance sensor.',
            keyWord: 'REASON',
            minWords: 3,
            maxWords: 6,
            acceptedAnswers: ['reason (why) the satellite'],
            partialMatchClauses: [['reason the', 'reason why the'], ['satellite']],
            explanation: '"The reason (why) [subject] ... is that ..." introduces a formal causal cleft.',
            studySectionRef: 'C',
          },
          {
            id: 'c1-04-8',
            prompt: 'You simply need to submit a certified copy of your academic transcript.',
            contextLeadIn: 'All ',
            contextEnding: ' submit a certified copy of your academic transcript.',
            keyWord: 'DO',
            minWords: 3,
            maxWords: 6,
            acceptedAnswers: ['you need to do is'],
            partialMatchClauses: [['you need'], ['to do is']],
            explanation: '"All you need to do is + bare infinitive" restricts focus to the single required action.',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '42.3',
        type: 'error_correction',
        title: 'Spot & Fix Wh-Cleft Errors',
        instructions: 'Identify the error in each sentence and write the corrected segment (or full sentence). Type OK if the sentence is already correct.',
        items: [
          {
            id: 'c1-04-9',
            prompt: 'Who revealed the existence of the secret memo was a former legal adviser.',
            acceptedAnswers: [
              'The person who revealed',
              'The one who revealed',
              'The person who revealed the existence of the secret memo was a former legal adviser.',
            ],
            explanation: 'Bare "Who..." cannot serve as the subject of a pseudo-cleft; use "The person who..." (or an it-cleft).',
            studySectionRef: 'C',
          },
          {
            id: 'c1-04-10',
            prompt: 'What the administration ought to do next is revising the outdated procurement rules.',
            acceptedAnswers: [
              'is revise the outdated procurement rules',
              'is to revise the outdated procurement rules',
              'is revise',
              'is to revise',
              'What the administration ought to do next is revise the outdated procurement rules.',
              'What the administration ought to do next is to revise the outdated procurement rules.',
            ],
            explanation: 'When the what-clause contains "do", the focus takes a bare infinitive ("revise") or to-infinitive ("to revise"), not an -ing form.',
            studySectionRef: 'A',
          },
          {
            id: 'c1-04-11',
            prompt: 'What worried the economists most was the steep decline in manufacturing investment.',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation: 'Correct: nominal "What"-clause with singular "was" focusing the noun phrase.',
            studySectionRef: 'A',
          },
          {
            id: 'c1-04-12',
            prompt: 'The reason why the ferry service was suspended was because gale-force winds damaged the berth.',
            acceptedAnswers: [
              'was that gale-force winds',
              'that gale-force winds',
              'The reason why the ferry service was suspended was that gale-force winds damaged the berth.',
            ],
            explanation: 'After "The reason why ... was", formal English uses "that", avoiding redundant "because".',
            studySectionRef: 'C',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // UNIT 43: Present & Past Participle Clauses
  // =========================================================================
  {
    id: 'c1-05',
    unitNumber: 43,
    level: 'C1',
    category: 'Reduced Clauses & Formal Conditionals',
    title: 'Present & Past Participle Clauses',
    subtitle: 'Compressing relative and adverbial clauses using active -ing and passive -ed participles',
    estimatedMinutes: 13,
    studySections: [
      {
        id: 'A',
        title: 'Reduced Relative Clauses (-ing vs -ed)',
        explanation: [
          'A relative clause whose pronoun is the subject can be reduced to a participle phrase placed immediately after the noun.',
          'Use a present participle (-ing) when the verb is active — even when the clause describes a permanent state or past action ("Passengers wishing to board..." = who wish; "The road leading to the port..." = which leads).',
          'Use a past participle (-ed / irregular third form) when the verb is passive ("The manuscript discovered in the vault..." = which was discovered). Never use an -ing form for a passive meaning or an -ed form for an active meaning.',
        ],
        examples: [
          {
            english: 'The aqueduct, built in 1890, still supplies water to three mountain villages.',
            note: 'Passive meaning ("which was built in 1890") -> past participle "built".',
            wrong: 'The aqueduct, building in 1890, still supplies water to three mountain villages.',
          },
          {
            english: 'Applicants holding an accredited diploma may bypass the preliminary test.',
            note: 'Active meaning ("who hold") -> present participle "holding".',
            wrong: 'Applicants held an accredited diploma may bypass the preliminary test.',
          },
        ],
        comparisonTable: {
          headers: ['Full Clause', 'Reduced Participle Clause'],
          rows: [
            ['Anyone who wishes to appeal...', 'Anyone wishing to appeal... (active)'],
            ['Data which are collected remotely...', 'Data collected remotely... (passive)'],
            ['Because she did not know how to reply...', 'Not knowing how to reply... (active reason)'],
            ['Since it was written in haste, the memo...', 'Written in haste, the memo... (passive reason)'],
          ],
        },
        pitfallNote:
          'You cannot reduce a relative clause with a single past participle when it refers to a one-off event with a different time that creates ambiguity — or when the relative pronoun is the object ("The book I read", never "*The book read I").',
      },
      {
        id: 'B',
        title: 'Adverbial Participle Clauses of Reason, Time & Condition',
        explanation: [
          'Fronted participle clauses condense adverbial clauses of cause/reason, simultaneous action, or condition into concise formal prose.',
          'Present participle clauses express active causes or simultaneous actions ("Not knowing how to reply, she paused"; "Walking through the archive, he noticed...").',
          'Past participle clauses express passive causes or conditions ("Faced with rising deficits, the council..."; "Viewed from above, the delta resembles...").',
        ],
        examples: [
          {
            english: 'Faced with mounting legal costs, the publisher settled out of court.',
            note: 'Passive adverbial reason ("Because it was faced with...").',
            wrong: 'Facing with mounting legal costs, the publisher settled out of court.',
          },
          {
            english: 'Not knowing how to reply to the allegation, the spokesperson deferred to legal counsel.',
            note: 'Negative active participle ("Not + -ing").',
            wrong: 'Knowing not how to reply to the allegation, the spokesperson deferred to legal counsel.',
          },
        ],
        pitfallNote:
          'Beware of "Facing with..." (ungrammatical): write either passive "Faced with mounting costs..." or active "Facing mounting costs..." (without "with").',
      },
      {
        id: 'C',
        title: 'Negation, Conjunctions & Being in Participle Clauses',
        explanation: [
          'To negate a participle clause, ALWAYS place "Not" or "Never" BEFORE the participle ("Not wanting to...", "Never having seen...").',
          'Conjunctions such as when, while, once, until, although, though, and if may remain before a participle to clarify the logical link ("Once approved, the grant...", "Although written a century ago...").',
          'Use "Being + adjective/noun" to express a present or ongoing reason ("Being short of time, we took the express train"). For passive ongoing states, "Being" is normally omitted unless stressing "while it is being done".',
        ],
        examples: [
          {
            english: 'Once ratified by parliament, the directive will take effect within sixty days.',
            note: 'Conjunction "Once" + past participle clarifies a conditional/temporal link.',
          },
          {
            english: 'Being unfamiliar with the local dialect, the envoy relied on an interpreter.',
            note: '"Being + adjective" expresses a causal state (= Because he was unfamiliar...).',
          },
        ],
        pitfallNote:
          'Place "not" strictly before the participle ("Not wishing to intrude..."), never after it ("*Wishing not to intrude...").',
      },
    ],
    exerciseGroups: [
      {
        id: '43.1',
        type: 'gap_fill',
        title: 'Active vs Passive Participle Clauses',
        instructions: 'Complete each sentence with the correct present or past participle form of the verb in brackets (include "not" if given).',
        items: [
          {
            id: 'c1-05-1',
            prompt: '{{blank}} in 1890, the stone viaduct remains a vital freight corridor.',
            hintWord: '(build)',
            acceptedAnswers: ['Built'],
            explanation: 'Passive reduced clause ("Which was built in 1890") requires the past participle "Built".',
            studySectionRef: 'A',
          },
          {
            id: 'c1-05-2',
            prompt: '{{blank}} how to reply to the unexpected question, the delegate asked for a brief recess.',
            hintWord: '(not / know)',
            acceptedAnswers: ['Not knowing'],
            explanation: 'Negative active reason clause places "Not" before the present participle: "Not knowing".',
            studySectionRef: 'B',
          },
          {
            id: 'c1-05-3',
            prompt: 'Any researcher {{blank}} access to the restricted archive must submit a written justification.',
            hintWord: '(seek)',
            acceptedAnswers: ['seeking'],
            explanation: 'Active reduced relative clause ("who seeks") uses the present participle "seeking".',
            studySectionRef: 'A',
          },
          {
            id: 'c1-05-4',
            prompt: 'Once {{blank}} by the ethics board, the clinical trial can recruit volunteers immediately.',
            hintWord: '(approve)',
            acceptedAnswers: ['approved'],
            explanation: 'Conjunction "Once" + passive past participle ("approved") condenses "Once it is approved".',
            studySectionRef: 'C',
          },
        ],
      },
      {
        id: '43.2',
        type: 'word_formation',
        title: 'Participles & Collocations in Reduced Clauses',
        instructions: 'Use the word in capitals to form a word that fits naturally in the gap.',
        items: [
          {
            id: 'c1-05-5',
            prompt: 'Delayed by {{blank}} customs inspections, the perishable cargo lost much of its value.',
            rootWord: 'EXTEND',
            acceptedAnswers: ['extended'],
            explanation: 'Past-participial adjective "extended" (= prolonged) modifies "customs inspections".',
            studySectionRef: 'A',
          },
          {
            id: 'c1-05-6',
            prompt: 'Being {{blank}} to verify the witness\'s alibi, the prosecutor withdrew the charge.',
            rootWord: 'ABLE',
            acceptedAnswers: ['unable'],
            explanation: 'After "Being", the negative adjective "unable" explains why the prosecutor withdrew the charge.',
            studySectionRef: 'C',
          },
          {
            id: 'c1-05-7',
            prompt: 'Viewed through an {{blank}} lens, the 1930s tariff reforms look far less protectionist.',
            rootWord: 'HISTORY',
            acceptedAnswers: ['historical'],
            explanation: 'Adjective "historical" modifies "lens" (relating to history, rather than "historic" = momentous).',
            studySectionRef: 'B',
          },
          {
            id: 'c1-05-8',
            prompt: 'Published {{blank}}, the novelist\'s final letters revealed a lifelong fascination with botany.',
            rootWord: 'POSTHUMOUS',
            acceptedAnswers: ['posthumously'],
            explanation: 'An adverb ("posthumously" = after the author\'s death) is needed to modify the past participle "Published".',
            studySectionRef: 'A',
          },
        ],
      },
      {
        id: '43.3',
        type: 'key_word_transformation',
        title: 'Key Word Transformation',
        instructions: 'Complete the second sentence using 3 to 6 words, including the word given without changing it.',
        items: [
          {
            id: 'c1-05-9',
            prompt: 'Because she did not want to delay the departure, Elena skipped breakfast.',
            contextLeadIn: '',
            contextEnding: ' the departure, Elena skipped breakfast.',
            keyWord: 'WANTING',
            minWords: 3,
            maxWords: 6,
            acceptedAnswers: ['Not wanting to delay'],
            partialMatchClauses: [['not wanting'], ['to delay']],
            explanation: 'A negative active causal clause condenses to "Not wanting to delay".',
            studySectionRef: 'C',
          },
          {
            id: 'c1-05-10',
            prompt: 'Because the fortress was constructed on a volcanic ridge, it withstood repeated sieges.',
            contextLeadIn: '',
            contextEnding: ' ridge, the fortress withstood repeated sieges.',
            keyWord: 'BUILT',
            minWords: 3,
            maxWords: 6,
            acceptedAnswers: ['Built on a volcanic'],
            partialMatchClauses: [['built on'], ['a volcanic']],
            explanation: 'Passive causal clause reduces directly to the past participle phrase "Built on a volcanic...".',
            studySectionRef: 'B',
          },
          {
            id: 'c1-05-11',
            prompt: 'Candidates who arrive after nine o\'clock will not be admitted to the hall.',
            contextLeadIn: 'Candidates ',
            contextEnding: ' will not be admitted to the hall.',
            keyWord: 'ARRIVING',
            minWords: 3,
            maxWords: 6,
            acceptedAnswers: ['arriving after nine o\'clock', "arriving after 9 o'clock"],
            partialMatchClauses: [['arriving after'], ['nine o\'clock', "9 o'clock"]],
            explanation: 'Active relative clause "who arrive..." reduces to "arriving after nine o\'clock".',
            studySectionRef: 'A',
          },
          {
            id: 'c1-05-12',
            prompt: 'Although the manual was translated into twelve languages, it omitted vital safety warnings.',
            contextLeadIn: 'Although ',
            contextEnding: ', the manual omitted vital safety warnings.',
            keyWord: 'TRANSLATED',
            minWords: 3,
            maxWords: 6,
            acceptedAnswers: ['translated into twelve languages'],
            partialMatchClauses: [['translated into'], ['twelve languages']],
            explanation: '"Although" can precede a reduced passive participle ("translated into twelve languages").',
            studySectionRef: 'C',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // UNIT 44: Perfect Participle Clauses & Subject Alignment
  // =========================================================================
  {
    id: 'c1-06',
    unitNumber: 44,
    level: 'C1',
    category: 'Reduced Clauses & Formal Conditionals',
    title: 'Perfect Participle Clauses & Subject Alignment',
    subtitle: 'Sequencing prior actions with Having + past participle, avoiding dangling participles, and using With-clauses',
    estimatedMinutes: 13,
    studySections: [
      {
        id: 'A',
        title: 'Perfect Participle Clauses (Having + Past Participle)',
        explanation: [
          'Use a perfect participle clause when one action was clearly completed BEFORE the action of the main clause.',
          'Active form: Having + past participle ("Having completed the audit, the team filed its report"). Negative: Not having + past participle ("Not having received a reply, she telephoned").',
          'Passive form: Having been + past participle ("Having been warned of the storm, the fleet stayed in port"). Note that "Having been + -ed" emphasises prior completion more strongly than a simple past participle.',
        ],
        examples: [
          {
            english: 'Having completed the field survey, the botanists returned to the capital.',
            note: 'The survey finished before they returned (active perfect participle).',
            wrong: 'Completing the field survey, the botanists returned to the capital.',
          },
          {
            english: 'Having been briefed on the merger, the staff representatives requested guarantees.',
            note: 'Passive prior action ("After they had been briefed...").',
          },
          {
            english: 'Not having read the appendix, he misunderstood the table\'s baseline.',
            note: '"Not" precedes "having".',
          },
        ],
        comparisonTable: {
          headers: ['Participle Form', 'Time & Voice Relationship'],
          rows: [
            ['Having + past participle', 'Active action completed BEFORE main verb'],
            ['Not having + past participle', 'Negative active action prior to main verb'],
            ['Having been + past participle', 'Passive action completed BEFORE main verb'],
            ['With + noun + -ing / -ed', 'Independent subject in an absolute background clause'],
          ],
        },
        pitfallNote:
          'Do not use "Having + past participle" for two actions happening at the exact same moment: use simple "-ing" for simultaneous actions ("Walking into the room, she noticed...") and "Having + -ed" for finished prior actions.',
      },
      {
        id: 'B',
        title: 'Subject Alignment & Avoiding Dangling Participles',
        explanation: [
          'A participle clause has no overt grammatical subject of its own, so English automatically interprets its implied subject as the SUBJECT OF THE MAIN CLAUSE.',
          'If the subject of the main clause is NOT the person or thing performing (or receiving) the participle action, the sentence contains a "dangling" (misrelated) participle.',
          'To fix a dangling participle, change the main clause subject to match the participle\'s agent, or restore a full subordinate clause ("After I had completed...").',
        ],
        examples: [
          {
            english: 'Having inspected the turbine blades, the engineers cleared the aircraft for flight.',
            note: 'Main subject ("the engineers") performed the inspection — aligned.',
            wrong: 'Having inspected the turbine blades, the aircraft was cleared for flight.',
          },
          {
            english: 'Driving along the coastal ridge, we spotted a pod of grey whales.',
            note: 'Main subject ("we") were driving — aligned.',
            wrong: 'Driving along the coastal ridge, a pod of grey whales came into view.',
          },
        ],
        pitfallNote:
          'Only a small set of fixed discourse markers ("Strictly speaking", "Considering the cost", "Generally speaking", "Taking everything into account") are permitted without subject alignment.',
      },
      {
        id: 'C',
        title: 'Absolute Clauses & With-Clauses for Different Subjects',
        explanation: [
          'When the background clause has a DIFFERENT subject from the main clause, you can avoid a dangling participle by introducing a noun phrase explicitly.',
          'The most natural C1 structure uses "With + noun phrase + participle / prepositional phrase": "With demand rising sharply, suppliers expanded shifts" or "With the contract signed, work began immediately".',
          'In highly formal or literary prose, "with" is sometimes omitted in an absolute construction ("Weather permitting...", "All things considered...", "Her voice trembling, she began...").',
        ],
        examples: [
          {
            english: 'With demand rising across southern Europe, rail operators added overnight services.',
            note: 'Subject of participle ("demand") differs from main subject ("rail operators"); "With" bridges them cleanly.',
          },
          {
            english: 'With the preliminary hearings concluded, the tribunal retired to deliberate.',
            note: 'Passive "With + NP + past participle".',
          },
        ],
        pitfallNote:
          'Never omit the subject or "With" when two different actors are involved: "*Demand rising sharply, rail operators added services" sounds unnatural unless phrased with "With demand rising...".',
      },
    ],
    exerciseGroups: [
      {
        id: '44.1',
        type: 'multiple_choice',
        title: 'Perfect Participles & Subject Alignment',
        instructions: 'Select the option that completes each sentence grammatically and logically.',
        items: [
          {
            id: 'c1-06-1',
            prompt: 'Having analysed the sediment cores, {{blank}} that the lake had dried up twice.',
            options: [
              'the geologists concluded',
              'it was concluded',
              'the conclusion was reached',
              'there was a conclusion',
            ],
            acceptedAnswers: ['the geologists concluded'],
            explanation: 'The main clause subject must be the agent who analysed the cores ("the geologists") to avoid a dangling participle.',
            studySectionRef: 'B',
          },
          {
            id: 'c1-06-2',
            prompt: '{{blank}} a formal invitation, the ambassador chose not to attend the reception.',
            options: [
              'Not having received',
              'Having not received',
              'Not receiving',
              'Having been not received',
            ],
            acceptedAnswers: ['Not having received'],
            explanation: 'Negating a perfect participle places "Not" first ("Not having received"), showing a prior unfulfilled condition.',
            studySectionRef: 'A',
          },
          {
            id: 'c1-06-3',
            prompt: '{{blank}} rising steadily, local bakeries struggled to absorb higher energy bills.',
            options: [
              'With grain prices',
              'Grain prices',
              'Having grain prices',
              'By grain prices',
            ],
            acceptedAnswers: ['With grain prices'],
            explanation: 'Because "grain prices" differs from the main subject ("local bakeries"), use "With + noun phrase + -ing".',
            studySectionRef: 'C',
          },
          {
            id: 'c1-06-4',
            prompt: '{{blank}} repeatedly by independent auditors, the charity overhauled its accounting system.',
            options: [
              'Having been criticised',
              'Having criticised',
              'Criticising',
              'Having been criticising',
            ],
            acceptedAnswers: ['Having been criticised'],
            explanation: 'The charity received the criticism prior to overhauling its system, requiring the passive perfect participle "Having been criticised".',
            studySectionRef: 'A',
          },
        ],
      },
      {
        id: '44.2',
        type: 'error_correction',
        title: 'Spot & Fix Dangling & Participle Errors',
        instructions: 'Identify the error in each sentence and write the corrected segment (or full sentence). Type OK if the sentence is already correct.',
        items: [
          {
            id: 'c1-06-5',
            prompt: 'Having locked every gallery door, the night alarm was activated by the guard.',
            acceptedAnswers: [
              'the guard activated the night alarm',
              'Having locked every gallery door, the guard activated the night alarm.',
            ],
            explanation: 'Dangling participle: "the night alarm" did not lock the doors. Make "the guard" the subject of the main clause.',
            studySectionRef: 'B',
          },
          {
            id: 'c1-06-6',
            prompt: 'Having not checked the tide tables, the kayakers were stranded on the sandbank.',
            acceptedAnswers: [
              'Not having checked the tide tables',
              'Not having checked',
              'Not having checked the tide tables, the kayakers were stranded on the sandbank.',
            ],
            explanation: 'In a negative perfect participle, "Not" must precede "having" ("Not having checked").',
            studySectionRef: 'A',
          },
          {
            id: 'c1-06-7',
            prompt: 'With the ceasefire taking effect at midnight, relief convoys prepared to cross the bridge.',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation: 'Correct: "With + noun phrase + -ing" properly introduces an independent background subject.',
            studySectionRef: 'C',
          },
          {
            id: 'c1-06-8',
            prompt: 'Entering the conservatory, the scent of jasmine immediately greeted the guests.',
            acceptedAnswers: [
              'the guests were immediately greeted by the scent of jasmine',
              'the guests immediately noticed the scent of jasmine',
              'Entering the conservatory, the guests were immediately greeted by the scent of jasmine.',
              'Entering the conservatory, the guests immediately noticed the scent of jasmine.',
            ],
            explanation: 'Dangling participle: "the scent of jasmine" did not enter the conservatory; make "the guests" the main subject.',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '44.3',
        type: 'key_word_transformation',
        title: 'Key Word Transformation',
        instructions: 'Complete the second sentence using 3 to 6 words, including the word given without changing it.',
        items: [
          {
            id: 'c1-06-9',
            prompt: 'After she had completed her residency in Zurich, Dr Lin opened a research clinic.',
            contextLeadIn: '',
            contextEnding: ' in Zurich, Dr Lin opened a research clinic.',
            keyWord: 'HAVING',
            minWords: 3,
            maxWords: 6,
            acceptedAnswers: ['Having completed her residency'],
            partialMatchClauses: [['having completed'], ['her residency']],
            explanation: 'Prior active action with matching subject ("Dr Lin") condenses to "Having completed her residency".',
            studySectionRef: 'A',
          },
          {
            id: 'c1-06-10',
            prompt: 'Because the winter was unusually mild, utility companies recorded lower gas demand.',
            contextLeadIn: '',
            contextEnding: ' mild, utility companies recorded lower gas demand.',
            keyWord: 'BEING',
            minWords: 3,
            maxWords: 6,
            acceptedAnswers: ['With the winter being unusually'],
            partialMatchClauses: [['with the winter'], ['being unusually']],
            explanation: 'Different subjects ("the winter" vs "utility companies") require "With + noun phrase + being...".',
            studySectionRef: 'C',
          },
          {
            id: 'c1-06-11',
            prompt: 'Since the committee had not received any counter-proposals, it adopted the original draft.',
            contextLeadIn: '',
            contextEnding: ' counter-proposals, the committee adopted the original draft.',
            keyWord: 'RECEIVED',
            minWords: 3,
            maxWords: 6,
            acceptedAnswers: ['Not having received any'],
            partialMatchClauses: [['not having'], ['received any']],
            explanation: 'Negative prior action reduces to "Not having received any...".',
            studySectionRef: 'A',
          },
          {
            id: 'c1-06-12',
            prompt: 'After the witness had been cautioned by the magistrate, he answered more directly.',
            contextLeadIn: '',
            contextEnding: ' by the magistrate, the witness answered more directly.',
            keyWord: 'BEEN',
            minWords: 3,
            maxWords: 6,
            acceptedAnswers: ['Having been cautioned'],
            partialMatchClauses: [['having been'], ['cautioned']],
            explanation: 'Prior passive action with aligned subject ("the witness") reduces to "Having been cautioned".',
            studySectionRef: 'A',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // UNIT 45: Inverted Conditionals (1): Should & Were
  // =========================================================================
  {
    id: 'c1-07',
    unitNumber: 45,
    level: 'C1',
    category: 'Reduced Clauses & Formal Conditionals',
    title: 'Inverted Conditionals (1): Should & Were',
    subtitle: 'Omitting "if" with formal Should + subject + verb and Were + subject + to-infinitive / Were it not for',
    estimatedMinutes: 14,
    studySections: [
      {
        id: 'A',
        title: 'Inverted First Conditionals: Should + Subject + Bare Infinitive',
        explanation: [
          'In formal, legal, and business correspondence, "If + subject + should + verb" can omit "if" and invert "Should" before the subject: Should + subject + bare infinitive, ... main clause.',
          'This structure expresses a tentative or polite future possibility (= If by any chance...), and pairs with standard first-conditional main clauses (will, may, can, or an imperative).',
          'For negative inverted clauses, NEVER contract "should not" before the subject: place "not" AFTER the subject ("Should you not receive confirmation...").',
        ],
        examples: [
          {
            english: 'Should you require further documentation, please contact the registrar\'s office.',
            note: '"Should + subject + bare infinitive" replaces "If you should require...".',
            wrong: 'Should you to require further documentation, please contact the registrar\'s office.',
          },
          {
            english: 'Should the temperature drop below freezing, the automatic drainage valves will open.',
            note: 'Main clause uses "will + bare infinitive".',
          },
          {
            english: 'Should the applicant not submit proof of residence, the file will be deferred.',
            note: '"not" follows the subject; never write "Shouldn\'t the applicant...".',
            wrong: 'Shouldn\'t the applicant submit proof of residence, the file will be deferred.',
          },
        ],
        comparisonTable: {
          headers: ['Standard If-Clause', 'Formal Inverted Conditional'],
          rows: [
            ['If you happen to see any irregularities...', 'Should you see any irregularities...'],
            ['If you do not receive a reply...', 'Should you not receive a reply...'],
            ['If the board rejected the bid...', 'Were the board to reject the bid...'],
            ['If it were not for the subsidy...', 'Were it not for the subsidy...'],
          ],
        },
        pitfallNote:
          'Never place "to" before the verb after inverted "Should" ("Should you need...", never "Should you to need..."), and never contract "Shouldn\'t" in initial position.',
      },
      {
        id: 'B',
        title: 'Inverted Second Conditionals: Were + Subject + to-Infinitive',
        explanation: [
          'To make an unlikely or hypothetical future condition sound formal and diplomatic, replace "If + subject + past simple" with "Were + subject + to + bare infinitive, ... would/could/might + verb".',
          'Notice that "Were" is used for ALL subjects, including singular "I", "he", "she", and "it" ("Were he to resign...", never "Was he to resign...").',
          'To negate this structure, place "not" before the to-infinitive ("Were they not to accept the terms..."). Never write "Weren\'t they to accept...".',
        ],
        examples: [
          {
            english: 'Were the central bank to raise rates again, mortgage defaults might increase.',
            note: '"Were + singular subject + to-infinitive" replaces "If the central bank raised...".',
            wrong: 'Was the central bank to raise rates again, mortgage defaults might increase.',
          },
          {
            english: 'Were she not to secure parliamentary backing, the bill would lapse.',
            note: 'Negative "not" comes after the subject, before "to secure".',
            wrong: 'Weren\'t she to secure parliamentary backing, the bill would lapse.',
          },
        ],
        pitfallNote:
          'Never use "Was" in an inverted second conditional, even with first- or third-person singular subjects: always use "Were I...", "Were he...", "Were the council...".',
      },
      {
        id: 'C',
        title: 'Inverted Were with States & Were it not for',
        explanation: [
          'When the second-conditional verb itself is "be" (expressing a present counterfactual state rather than an action), invert "Were" directly before the subject WITHOUT adding "to": "Were I in your position..." (= If I were in your position...).',
          'The fixed frame "Were it not for + noun phrase" means "If it were not for..." (= without this factor right now). It pairs with "would / could / might + bare infinitive" for a present counterfactual result.',
        ],
        examples: [
          {
            english: 'Were I in charge of recruitment, I would abolish unpaid internships.',
            note: 'State verb "be" inverts directly without "to".',
            wrong: 'Were I to be in charge of recruitment, I would abolish unpaid internships.',
          },
          {
            english: 'Were it not for the coastal marshland, tidal surges would inundate the town.',
            note: '"Were it not for + noun phrase" expresses a present protective condition.',
            wrong: 'Weren\'t it for the coastal marshland, tidal surges would inundate the town.',
          },
        ],
        pitfallNote:
          'Distinguish "Were + S + to + verb" (hypothetical action: "Were they to accept...") from "Were + S + noun/adjective/prepositional phrase" (present state: "Were the budget larger...", "Were it not for...").',
      },
    ],
    exerciseGroups: [
      {
        id: '45.1',
        type: 'gap_fill',
        title: 'Formal Should & Were Conditionals',
        instructions: 'Complete each inverted conditional sentence using the prompt in brackets.',
        items: [
          {
            id: 'c1-07-1',
            prompt: '{{blank}} any technical difficulties during installation, our support desk is available twenty-four hours a day.',
            hintWord: '(you / encounter)',
            acceptedAnswers: ['Should you encounter'],
            explanation: 'Formal first conditional inversion: "Should + subject + bare infinitive".',
            studySectionRef: 'A',
          },
          {
            id: 'c1-07-2',
            prompt: '{{blank}} the proposal at tomorrow\'s assembly, the consortium would begin drilling in May.',
            hintWord: '(the delegates / accept)',
            acceptedAnswers: ['Were the delegates to accept'],
            explanation: 'Hypothetical future action in an inverted second conditional uses "Were + subject + to-infinitive".',
            studySectionRef: 'B',
          },
          {
            id: 'c1-07-3',
            prompt: '{{blank}} the emergency generator, the hospital wing would lose power during grid maintenance.',
            hintWord: '(it / not be / for)',
            acceptedAnswers: ['Were it not for'],
            explanation: 'Present counterfactual dependency uses the uncontracted inverted frame "Were it not for".',
            studySectionRef: 'C',
          },
          {
            id: 'c1-07-4',
            prompt: '{{blank}} their consent before Friday, the archive cannot publish the photographs.',
            hintWord: '(the heirs / not give)',
            acceptedAnswers: ['Should the heirs not give'],
            explanation: 'Negative inverted first conditional places "not" after the subject: "Should the heirs not give".',
            studySectionRef: 'A',
          },
        ],
      },
      {
        id: '45.2',
        type: 'key_word_transformation',
        title: 'Key Word Transformation',
        instructions: 'Complete the second sentence using 3 to 6 words, including the word given without changing it.',
        items: [
          {
            id: 'c1-07-5',
            prompt: 'If you happen to need additional copies of the prospectus, please email the admissions team.',
            contextLeadIn: '',
            contextEnding: ' additional copies of the prospectus, please email the admissions team.',
            keyWord: 'REQUIRE',
            minWords: 3,
            maxWords: 6,
            acceptedAnswers: ['Should you require'],
            partialMatchClauses: [['should you'], ['require']],
            explanation: '"If you happen to need..." transforms into formal inverted "Should you require...".',
            studySectionRef: 'A',
          },
          {
            id: 'c1-07-6',
            prompt: 'If the governor vetoed the transport bill, regional rail upgrades would stall.',
            contextLeadIn: '',
            contextEnding: ' the transport bill, regional rail upgrades would stall.',
            keyWord: 'WERE',
            minWords: 3,
            maxWords: 6,
            acceptedAnswers: ['Were the governor to veto'],
            partialMatchClauses: [['were the governor'], ['to veto']],
            explanation: 'Inverted second conditional for a hypothetical action uses "Were + subject + to + verb".',
            studySectionRef: 'B',
          },
          {
            id: 'c1-07-7',
            prompt: 'Without the volunteers\' rapid response, the wetlands would face severe pollution today.',
            contextLeadIn: '',
            contextEnding: ' the volunteers\' rapid response, the wetlands would face severe pollution today.',
            keyWord: 'NOT',
            minWords: 3,
            maxWords: 6,
            acceptedAnswers: ['Were it not for'],
            partialMatchClauses: [['were it'], ['not for']],
            explanation: '"Without + noun phrase" with a present counterfactual result transforms into "Were it not for".',
            studySectionRef: 'C',
          },
          {
            id: 'c1-07-8',
            prompt: 'If I were in your position, I would insist on a written indemnity clause.',
            contextLeadIn: '',
            contextEnding: ', I would insist on a written indemnity clause.',
            keyWord: 'WERE',
            minWords: 3,
            maxWords: 6,
            acceptedAnswers: ['Were I in your position'],
            partialMatchClauses: [['were i'], ['in your position']],
            explanation: 'Inverted second conditional with state verb "be" omits "if" and places "Were" before "I".',
            studySectionRef: 'C',
          },
        ],
      },
      {
        id: '45.3',
        type: 'error_correction',
        title: 'Spot & Fix Inverted Conditional Errors',
        instructions: 'Identify the error in each sentence and write the corrected segment (or full sentence). Type OK if the sentence is already correct.',
        items: [
          {
            id: 'c1-07-9',
            prompt: 'Was the ministry to withdraw the subsidy, small dairy farms would close within months.',
            acceptedAnswers: [
              'Were the ministry to withdraw',
              'Were the ministry',
              'Were',
              'Were the ministry to withdraw the subsidy, small dairy farms would close within months.',
            ],
            explanation: 'Inverted second conditionals always use "Were" (never "Was"), even with singular subjects.',
            studySectionRef: 'B',
          },
          {
            id: 'c1-07-10',
            prompt: 'Shouldn\'t the parcel arrive by Thursday, our courier partner will issue a replacement.',
            acceptedAnswers: [
              'Should the parcel not arrive',
              'Should the parcel not arrive by Thursday',
              'Should the parcel not arrive by Thursday, our courier partner will issue a replacement.',
            ],
            explanation: 'Never contract "Should not" before the subject in an inverted conditional; write "Should the parcel not arrive".',
            studySectionRef: 'A',
          },
          {
            id: 'c1-07-11',
            prompt: 'Were the municipality to pedestrianise the historic quarter, local air quality would improve.',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation: 'Correct: "Were + singular subject + to-infinitive" with "would + bare infinitive".',
            studySectionRef: 'B',
          },
          {
            id: 'c1-07-12',
            prompt: 'Should you to have any queries regarding the invoice, quote reference 408-B.',
            acceptedAnswers: [
              'Should you have any queries',
              'Should you have',
              'Should you have any queries regarding the invoice, quote reference 408-B.',
            ],
            explanation: 'Inverted "Should" takes a bare infinitive ("Should you have"), never a to-infinitive.',
            studySectionRef: 'A',
          },
        ],
      },
    ],
  },
];
