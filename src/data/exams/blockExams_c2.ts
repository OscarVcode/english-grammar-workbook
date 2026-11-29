import type { BlockExam } from '../../types/workbook';

export const C2_BLOCK_EXAMS: BlockExam[] = [
  // =========================================================================
  // BLOCK EXAM 1: Modal Nuance & Rhetorical Syntax (Units 53–55: c2-01..c2-03)
  // =========================================================================
  {
    id: 'block-c2-modal-rhetorical',
    kind: 'block',
    level: 'C2',
    category: 'Modal Nuance & Rhetorical Syntax',
    title: 'Modal Nuance & Rhetorical Syntax — Block Consolidation Exam',
    subtitle:
      'Cumulative test across Units 53–55 (Modal Idioms, Characteristic Will/Would, Future-in-the-Past & Such/So Fronting)',
    recommendedMinutes: 25,
    passThresholdPercent: 65,
    coveredUnitIds: ['c2-01', 'c2-02', 'c2-03'],
    groups: [
      {
        id: 'blk-c2-modal-g1',
        type: 'gap_fill',
        title: 'Part 1: Modal Idioms & Rhetorical Fronting Gap-Fill',
        instructions:
          'Complete each sentence with the exact word or structural expression required by the context and any bracketed cue.',
        items: [
          {
            id: 'blk-c2-1-01',
            prompt:
              'Given the stark discrepancies in the quarterly ledger, the external auditors cannot {{blank}} recommend a full forensic review.',
            hintWord: '(1 word)',
            acceptedAnswers: ['but'],
            explanation:
              '"Cannot but + bare infinitive" ("cannot but recommend") is the formal C2 idiom for inescapable intellectual or moral necessity.',
            studySectionRef: 'C',
            sourceUnitId: 'c2-01',
          },
          {
            id: 'blk-c2-1-02',
            prompt:
              'The bilateral tariff accord {{blank}} ratified in Geneva last spring, only for a sudden ministerial reshuffle to shelve the talks.',
            hintWord: '(unfulfilled plan / passive)',
            acceptedAnswers: ['was to have been'],
            explanation:
              '"Was to have been + past participle" encodes a scheduled passive arrangement that was subsequently cancelled or thwarted.',
            studySectionRef: 'B',
            sourceUnitId: 'c2-02',
          },
          {
            id: 'blk-c2-1-03',
            prompt:
              '{{blank}} the complexity of the maritime boundary dispute that three rounds of arbitration failed to yield a settlement.',
            hintWord: '(such / be)',
            acceptedAnswers: ['Such was'],
            explanation:
              'Fronted "Such + singular be + noun phrase + that" creates formal degree-result inversion agreeing with "the complexity".',
            studySectionRef: 'A',
            sourceUnitId: 'c2-03',
          },
          {
            id: 'blk-c2-1-04',
            prompt:
              'With the ferry delayed until dawn by dense fog, the stranded passengers might {{blank}} as well book rooms near the quay.',
            hintWord: '(1 word)',
            acceptedAnswers: ['just'],
            explanation:
              '"Might just as well + bare infinitive" conveys pragmatic resignation when no preferable alternative exists.',
            studySectionRef: 'B',
            sourceUnitId: 'c2-01',
          },
        ],
      },
      {
        id: 'blk-c2-modal-g2',
        type: 'multiple_choice',
        title: 'Part 2: Register, Stative Constraints & Inversion Selection',
        instructions:
          'Choose the option that accurately satisfies the grammatical constraint and pragmatic nuance of the sentence.',
        items: [
          {
            id: 'blk-c2-1-05',
            prompt:
              'Throughout the early 1990s, the civic trust {{blank}} four Georgian townhouses overlooking the old dockyard.',
            options: ['would own', 'used to own', 'was to have owned', 'might well own'],
            acceptedAnswers: ['used to own'],
            explanation:
              'Past stative verbs such as "own" cannot combine with habitual "would"; "used to own" is required for past states.',
            studySectionRef: 'A',
            sourceUnitId: 'c2-02',
          },
          {
            id: 'blk-c2-1-06',
            prompt:
              '{{blank}} the revised actuarial tables and an appendix detailing the sampling methodology.',
            options: [
              'Attached to the memorandum is',
              'Attached to the memorandum are',
              'Attaching to the memorandum are',
              'To attach to the memorandum were',
            ],
            acceptedAnswers: ['Attached to the memorandum are'],
            explanation:
              'Fronted passive participle clauses require verb agreement with the post-verbal compound plural subject ("tables and an appendix" -> "are").',
            studySectionRef: 'C',
            sourceUnitId: 'c2-03',
          },
          {
            id: 'blk-c2-1-07',
            prompt:
              'In light of the prolonged drought across the river basin, hydroelectric output {{blank}} fall short of winter projections.',
            options: ['may well', 'might just as well', 'cannot but to', 'had better not to'],
            acceptedAnswers: ['may well'],
            explanation:
              '"May well + bare infinitive" expresses strong epistemic likelihood grounded in observable evidence.',
            studySectionRef: 'A',
            sourceUnitId: 'c2-01',
          },
          {
            id: 'blk-c2-1-08',
            prompt:
              'At the time of the ceasefire, the diplomatic envoy was on the {{blank}} signing a framework protocol.',
            options: ['brink to', 'verge to', 'point of', 'edge for'],
            acceptedAnswers: ['point of'],
            explanation:
              '"On the point of + -ing" captures the exact threshold immediately prior to an action; "verge" and "brink" also require "of", never "to".',
            studySectionRef: 'C',
            sourceUnitId: 'c2-02',
          },
        ],
      },
      {
        id: 'blk-c2-modal-g3',
        type: 'error_correction',
        title: 'Part 3: Diagnostic Proof-Reading',
        instructions:
          'Decide whether each sentence is grammatically accurate ("OK") or contains a structural error. If erroneous, enter the corrected span or the full corrected sentence.',
        items: [
          {
            id: 'blk-c2-1-09',
            prompt:
              'Reading the declassified diplomatic cables, even sceptical historians cannot help but admiring the envoy’s foresight.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'cannot help but admire',
              'cannot help admiring',
              "can't help but admire",
              "can't help admiring",
              'Reading the declassified diplomatic cables, even sceptical historians cannot help but admire the envoy’s foresight.',
              'Reading the declassified diplomatic cables, even sceptical historians cannot help admiring the envoy’s foresight.',
            ],
            explanation:
              '"Cannot help but" governs a bare infinitive ("admire"), whereas "cannot help" without "but" governs an "-ing" participle ("admiring").',
            studySectionRef: 'C',
            sourceUnitId: 'c2-01',
          },
          {
            id: 'blk-c2-1-10',
            prompt:
              'Despite repeated warnings from the laboratory director, the junior technician will leave the centrifuge uncalibrated.',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation:
              'Uncontracted "will" before a bare infinitive accurately expresses exasperating persistence in a present habit.',
            studySectionRef: 'A',
            sourceUnitId: 'c2-02',
          },
          {
            id: 'blk-c2-1-11',
            prompt:
              'Unconvincing though may the minister’s explanation sound, the coalition backbenchers voted to adjourn debate.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'though the minister’s explanation may sound',
              'the minister’s explanation may sound',
              'Unconvincing though the minister’s explanation may sound, the coalition backbenchers voted to adjourn debate.',
              'Unconvincing as the minister’s explanation may sound, the coalition backbenchers voted to adjourn debate.',
            ],
            explanation:
              'Fronted concessive "adjective + though/as + subject + verb" preserves standard subject–auxiliary order ("the minister’s explanation may sound") without inversion.',
            studySectionRef: 'B',
            sourceUnitId: 'c2-03',
          },
        ],
      },
      {
        id: 'blk-c2-modal-g4',
        type: 'key_word_transformation',
        title: 'Part 4: Key Word Transformations',
        instructions:
          'Complete the second sentence so that it has a similar meaning to the first, using 3 to 8 words including the word given. Do not alter the given word.',
        items: [
          {
            id: 'blk-c2-1-12',
            prompt:
              'The auditors checked the ledger so meticulously that two concealed transfers surfaced.',
            contextLeadIn: 'So ',
            contextEnding: ' the ledger that two concealed transfers surfaced.',
            keyWord: 'METICULOUSLY',
            minWords: 4,
            maxWords: 6,
            acceptedAnswers: ['meticulously did the auditors check'],
            partialMatchClauses: [['meticulously did'], ['auditors check']],
            explanation:
              'Fronted "So + adverb" triggers obligatory "did"-support inversion ("did the auditors check") before the "that"-result clause.',
            studySectionRef: 'A',
            sourceUnitId: 'c2-03',
          },
          {
            id: 'blk-c2-1-13',
            prompt:
              'Since the archive reading room is locked for fumigation, staying here serves no purpose.',
            contextLeadIn: 'Since the archive reading room is locked for fumigation, we ',
            contextEnding: ' for the afternoon.',
            keyWord: 'MIGHT',
            minWords: 4,
            maxWords: 6,
            acceptedAnswers: ['might (just) as well {leave|go}'],
            partialMatchClauses: [
              ['might as well', 'might just as well'],
              ['well leave', 'well go'],
            ],
            explanation:
              '"Might (just) as well + bare infinitive" expresses reluctant acceptance when no better course of action remains.',
            studySectionRef: 'B',
            sourceUnitId: 'c2-01',
          },
          {
            id: 'blk-c2-1-14',
            prompt:
              'Moments before the emergency valve sealed automatically, the crew was about to evacuate the chamber.',
            contextLeadIn: 'The crew was ',
            contextEnding: ' the chamber when the emergency valve sealed automatically.',
            keyWord: 'VERGE',
            minWords: 4,
            maxWords: 6,
            acceptedAnswers: ['on the verge of evacuating'],
            partialMatchClauses: [['on the verge'], ['of evacuating']],
            explanation:
              '"On the verge of + -ing" encodes dramatic past imminence interrupted by a subsequent clause.',
            studySectionRef: 'C',
            sourceUnitId: 'c2-02',
          },
          {
            id: 'blk-c2-1-15',
            prompt:
              'Although the geological hypothesis sounded outlandish, core samples soon corroborated it.',
            contextLeadIn: '',
            contextEnding: ' sound, core samples soon corroborated it.',
            keyWord: 'THOUGH',
            minWords: 4,
            maxWords: 7,
            acceptedAnswers: [
              'Outlandish though the hypothesis {might|may|did}',
              'Outlandish though the geological hypothesis {might|may|did}',
            ],
            partialMatchClauses: [
              ['outlandish though'],
              ['hypothesis might', 'hypothesis may', 'hypothesis did'],
            ],
            explanation:
              'Concessive predicative fronting ("Outlandish though + S + aux") maintains normal subject–verb order before the bare infinitive "sound".',
            studySectionRef: 'B',
            sourceUnitId: 'c2-03',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // BLOCK EXAM 2: Cohesion & Academic Register (Units 56–59: c2-04..c2-07)
  // =========================================================================
  {
    id: 'block-c2-cohesion-academic',
    kind: 'block',
    level: 'C2',
    category: 'Cohesion & Academic Register',
    title: 'Cohesion & Academic Register — Block Consolidation Exam',
    subtitle:
      'Cumulative test across Units 56–59 (Substitution, Ellipsis, Nominalisation & High-Register Prepositional Phrases)',
    recommendedMinutes: 25,
    passThresholdPercent: 65,
    coveredUnitIds: ['c2-04', 'c2-05', 'c2-06', 'c2-07'],
    groups: [
      {
        id: 'blk-c2-coh-g1',
        type: 'gap_fill',
        title: 'Part 1: Cohesive Substitution, Ellipsis & Prepositional Frames',
        instructions:
          'Complete each sentence with the exact word or grammatical expression that fits the register and structural frame.',
        items: [
          {
            id: 'blk-c2-2-01',
            prompt:
              'Will the revised procurement guidelines take effect before the fiscal audit? — I suspect {{blank}}, as the board has yet to vote.',
            hintWord: '(1 word)',
            acceptedAnswers: ['not'],
            explanation:
              'Attitudinal verbs such as "suspect", "hope", and "fear" never allow transferred negation (*"don’t suspect so"*); they take affirmative verb + clausal "not".',
            studySectionRef: 'B',
            sourceUnitId: 'c2-04',
          },
          {
            id: 'blk-c2-2-02',
            prompt:
              'The northern pumping station is not yet fully automated, though engineers expect it {{blank}} by October.',
            hintWord: '(infinitival ellipsis)',
            acceptedAnswers: ['to be'],
            explanation:
              'When the ellipted predicate is copular or passive "be", infinitival ellipsis must retain "to be" rather than stranding bare "to".',
            studySectionRef: 'B',
            sourceUnitId: 'c2-05',
          },
          {
            id: 'blk-c2-2-03',
            prompt:
              'The consortium {{blank}} a formal objection to the revised zoning map ahead of Friday’s hearing.',
            hintWord: '(delexical verb)',
            acceptedAnswers: ['lodged', 'raised'],
            explanation:
              'High-register delexical collocation pairs "lodge" (or "raise") with "a formal objection to".',
            studySectionRef: 'B',
            sourceUnitId: 'c2-06',
          },
          {
            id: 'blk-c2-2-04',
            prompt:
              'By {{blank}} of her statutory mandate as ombudsman, she subpoenaed the unredacted ledgers.',
            hintWord: '(1 word)',
            acceptedAnswers: ['virtue'],
            explanation:
              '"By virtue of" attributes an action or entitlement to an official status, right, or inherent mechanism.',
            studySectionRef: 'A',
            sourceUnitId: 'c2-07',
          },
        ],
      },
      {
        id: 'blk-c2-coh-g2',
        type: 'multiple_choice',
        title: 'Part 2: Academic Cohesion & Collocation Selection',
        instructions:
          'Choose the option that accurately maintains grammatical ellipsis, substitution, or high-register collocation.',
        items: [
          {
            id: 'blk-c2-2-05',
            prompt:
              'Professor Sato doubts the reliability of the reconstructed chronology, and {{blank}}.',
            options: [
              'her doctoral fellows do so too',
              'so do her doctoral fellows',
              'her doctoral fellows do it too',
              'neither do her doctoral fellows',
            ],
            acceptedAnswers: ['so do her doctoral fellows'],
            explanation:
              'Stative verbs like "doubt" cannot be replaced by "do so"; an affirmative parallel subject takes inverted "so + auxiliary + subject".',
            studySectionRef: 'A',
            sourceUnitId: 'c2-04',
          },
          {
            id: 'blk-c2-2-06',
            prompt:
              'The first monograph examines maritime trade; the {{blank}} overland caravans.',
            options: ['second,', 'second examines,', 'secondly,', 'second one'],
            acceptedAnswers: ['second,'],
            explanation:
              'Coordinated gapping omits both the repeated head noun ("monograph") and medial verb ("examines"), signalled strictly by a comma after the ordinal.',
            studySectionRef: 'C',
            sourceUnitId: 'c2-05',
          },
          {
            id: 'blk-c2-2-07',
            prompt:
              'Strict {{blank}} the sterilisation schedule prevented post-operative infection across the surgical unit.',
            options: ['adherence to', 'adhering for', 'adherence with', 'adherent to'],
            acceptedAnswers: ['adherence to'],
            explanation:
              'Nominalised "adherence" strictly governs the preposition "to" ("adherence to" protocols or schedules).',
            studySectionRef: 'A',
            sourceUnitId: 'c2-06',
          },
          {
            id: 'blk-c2-2-08',
            prompt:
              'The municipal authority widened the arterial ring road with a view {{blank}} morning commuter bottlenecks.',
            options: ['to alleviate', 'to alleviating', 'of alleviating', 'at alleviating'],
            acceptedAnswers: ['to alleviating'],
            explanation:
              'In "with a view to", the final "to" is a preposition and therefore governs the "-ing" gerund ("alleviating") or a noun phrase.',
            studySectionRef: 'B',
            sourceUnitId: 'c2-07',
          },
        ],
      },
      {
        id: 'blk-c2-coh-g3',
        type: 'error_correction',
        title: 'Part 3: Diagnostic Proof-Reading',
        instructions:
          'Decide whether each sentence is grammatically accurate ("OK") or contains a cohesive, morphological, or syntactic error. If erroneous, enter the corrected span or full sentence.',
        items: [
          {
            id: 'blk-c2-2-09',
            prompt:
              'Neither could the maritime tribunal verify the cargo manifest, nor couldn’t the port authority trace the consignee.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'nor could the port authority trace',
              'nor could the port authority',
              'Neither could the maritime tribunal verify the cargo manifest, nor could the port authority trace the consignee.',
            ],
            explanation:
              '"Nor" already carries negative polarity and triggers auxiliary–subject inversion with a positive auxiliary ("nor could"), never *"nor couldn’t"*.',
            studySectionRef: 'C',
            sourceUnitId: 'c2-04',
          },
          {
            id: 'blk-c2-2-10',
            prompt:
              'Several analysts predicted that the sovereign bond auction would falter, yet it didn’t.',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation:
              'Unlike affirmative contractions (*"it’d"*), negative contractions such as "didn’t" are fully grammatical in stranded post-auxiliary ellipsis.',
            studySectionRef: 'A',
            sourceUnitId: 'c2-05',
          },
          {
            id: 'blk-c2-2-11',
            prompt:
              'The contractor’s persistent reluctant to disclose subcontractor invoices delayed final sign-off.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'persistent reluctance to disclose',
              'reluctance',
              'The contractor’s persistent reluctance to disclose subcontractor invoices delayed final sign-off.',
            ],
            explanation:
              'A pre-modified possessive noun phrase requires the abstract noun "reluctance" ("persistent reluctance to disclose"), not the adjective "reluctant".',
            studySectionRef: 'A',
            sourceUnitId: 'c2-06',
          },
          {
            id: 'blk-c2-2-12',
            prompt:
              'On no account unredacted witness depositions must be transmitted over unencrypted channels.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'On no account must unredacted witness depositions',
              'must unredacted witness depositions be transmitted',
              'On no account must unredacted witness depositions be transmitted over unencrypted channels.',
            ],
            explanation:
              'Fronted negative directive "On no account" triggers obligatory subject–auxiliary inversion ("must unredacted witness depositions be").',
            studySectionRef: 'B',
            sourceUnitId: 'c2-07',
          },
        ],
      },
      {
        id: 'blk-c2-coh-g4',
        type: 'key_word_transformation',
        title: 'Part 4: Key Word Transformations',
        instructions:
          'Complete the second sentence so that it has a similar meaning to the first, using 3 to 8 words including the word given. Do not alter the given word.',
        items: [
          {
            id: 'blk-c2-2-13',
            prompt:
              'Researchers who wish to consult the fragile folios can gain access only if they submit a formal request in advance.',
            contextLeadIn: 'Researchers wishing to consult the fragile folios may ',
            contextEnding: ' a formal request in advance.',
            keyWord: 'SO',
            minWords: 4,
            maxWords: 6,
            acceptedAnswers: ['{only do so|do so only} by submitting'],
            partialMatchClauses: [
              ['only do so', 'do so only'],
              ['by submitting'],
            ],
            explanation:
              'Formal verbal substitute "do so" replaces "consult the fragile folios", paired with restrictive "only by + -ing".',
            studySectionRef: 'A',
            sourceUnitId: 'c2-04',
          },
          {
            id: 'blk-c2-2-14',
            prompt:
              'The committee should have ratified the amended charter months ago, yet it has still not done so.',
            contextLeadIn: 'The amended charter still hasn’t been ratified, though ',
            contextEnding: ' months ago.',
            keyWord: 'OUGHT',
            minWords: 4,
            maxWords: 6,
            acceptedAnswers: ['it ought to have been'],
            partialMatchClauses: [['it ought to'], ['have been']],
            explanation:
              'Post-auxiliary ellipsis under a shift to passive perfect aspect must retain "to have been" after "ought".',
            studySectionRef: 'A',
            sourceUnitId: 'c2-05',
          },
          {
            id: 'blk-c2-2-15',
            prompt:
              'Because urban groundwater reserves declined sharply, the municipality had to ration irrigation.',
            contextLeadIn: 'The sharp ',
            contextEnding: ' the rationing of irrigation by the municipality.',
            keyWord: 'NECESSITATED',
            minWords: 5,
            maxWords: 7,
            acceptedAnswers: ['decline {in|of} urban groundwater reserves necessitated'],
            partialMatchClauses: [
              ['decline in', 'decline of'],
              ['reserves necessitated'],
            ],
            explanation:
              'Condenses a finite causal clause into an abstract nominal group subject ("The sharp decline in...") paired with formal causal "necessitated".',
            studySectionRef: 'A',
            sourceUnitId: 'c2-06',
          },
          {
            id: 'blk-c2-2-16',
            prompt:
              'The board promoted Dr Chen solely because her peer-reviewed monograph was exceptionally strong.',
            contextLeadIn: 'Dr Chen was promoted ',
            contextEnding: ' her peer-reviewed monograph.',
            keyWord: 'STRENGTH',
            minWords: 4,
            maxWords: 6,
            acceptedAnswers: ['solely on the strength of', 'on the strength of'],
            partialMatchClauses: [
              ['solely on the', 'on the'],
              ['strength of'],
            ],
            explanation:
              '"On the strength of" identifies the specific credential, evidence, or achievement justifying an official decision.',
            studySectionRef: 'A',
            sourceUnitId: 'c2-07',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // BLOCK EXAM 3: Complex Subordination & Synthesis (Units 60–64: c2-08..c2-12)
  // =========================================================================
  {
    id: 'block-c2-subordination-synthesis',
    kind: 'block',
    level: 'C2',
    category: 'Complex Subordination & Synthesis',
    title: 'Complex Subordination & Synthesis — Block Consolidation Exam',
    subtitle:
      'Cumulative test across Units 60–64 (Pied-Piping Relatives, Concessive Subordinators, Multi-Affix Morphology, Multi-Shift Restructuring & C2 Diagnostic)',
    recommendedMinutes: 30,
    passThresholdPercent: 65,
    coveredUnitIds: ['c2-08', 'c2-09', 'c2-10', 'c2-11', 'c2-12'],
    groups: [
      {
        id: 'blk-c2-sub-g1',
        type: 'gap_fill',
        title: 'Part 1: Integrated C2 Open Cloze (1 Word Each)',
        instructions:
          'Fill each blank with ONE single grammatical word that accurately completes the clause architecture.',
        items: [
          {
            id: 'blk-c2-3-01',
            prompt:
              'The arbitration treaty establishes an independent clearing house {{blank}} cross-border claims are settled without litigation.',
            hintWord: '(1 word)',
            acceptedAnswers: ['whereby'],
            explanation:
              '"Whereby" (= by/through which) links institutional nouns such as "clearing house", "mechanism", or "scheme" to the process clause.',
            studySectionRef: 'B',
            sourceUnitId: 'c2-08',
          },
          {
            id: 'blk-c2-3-02',
            prompt:
              'The observatory delivered a lucid, {{blank}} markedly pessimistic, forecast of glacial retreat.',
            hintWord: '(1 word)',
            acceptedAnswers: ['albeit'],
            explanation:
              '"Albeit" introduces a compact parenthetical non-finite modifier ("markedly pessimistic") without a conjugated verb.',
            studySectionRef: 'A',
            sourceUnitId: 'c2-09',
          },
          {
            id: 'blk-c2-3-03',
            prompt:
              'Twelve botanical illustrations were recovered from the estate, several of {{blank}} bore Linnaeus’s marginalia.',
            hintWord: '(1 word)',
            acceptedAnswers: ['which'],
            explanation:
              'Non-defining partitive relative referring to inanimate illustrations requires "several of which" after the comma.',
            studySectionRef: 'B',
            sourceUnitId: 'c2-08',
          },
          {
            id: 'blk-c2-3-04',
            prompt:
              'Not until the final hydrological survey had been certified {{blank}} the municipal council authorise drilling.',
            hintWord: '(1 word)',
            acceptedAnswers: ['did'],
            explanation:
              'Fronted "Not until + subordinate clause" triggers "did"-support inversion strictly in the delayed main clause ("did the municipal council authorise").',
            studySectionRef: 'B',
            sourceUnitId: 'c2-11',
          },
          {
            id: 'blk-c2-3-05',
            prompt:
              'On no {{blank}} must unverified clinical trial figures be cited in the ministerial white paper.',
            hintWord: '(1 word)',
            acceptedAnswers: ['account'],
            explanation:
              '"On no account" is the fixed negative directive opener triggering subject–auxiliary inversion ("must unverified clinical trial figures be").',
            studySectionRef: 'A',
            sourceUnitId: 'c2-12',
          },
        ],
      },
      {
        id: 'blk-c2-sub-g2',
        type: 'word_formation',
        title: 'Part 2: Multi-Affix & Stem-Shift Word Formation',
        instructions:
          'Use the uppercase root word to form a single word that fits the sentence grammatically, morphologically, and idiomatically.',
        items: [
          {
            id: 'blk-c2-3-06',
            prompt:
              'The unexpected {{blank}} of two swing delegates left the constitutional amendment one vote short of passage.',
            rootWord: 'ABSTAIN',
            acceptedAnswers: ['abstention'],
            explanation:
              'Verb "abstain" undergoes an internal vowel and consonant shift ("-ain" -> "-ent-") to form the noun "abstention".',
            studySectionRef: 'A',
            sourceUnitId: 'c2-10',
          },
          {
            id: 'blk-c2-3-07',
            prompt:
              'Once the floodgates had been breached, the low-lying salt marshes were {{blank}} altered.',
            rootWord: 'REVOKE',
            acceptedAnswers: ['irrevocably'],
            explanation:
              '"Revoke" shifts stem consonant "-k-" to "-c-", takes assimilated prefix "ir-", and adds "-ably" to form "irrevocably".',
            studySectionRef: 'B',
            sourceUnitId: 'c2-10',
          },
          {
            id: 'blk-c2-3-08',
            prompt:
              'Even her sharpest parliamentary adversaries conceded that the speaker’s conduct had been {{blank}}.',
            rootWord: 'REPROACH',
            acceptedAnswers: ['irreproachable'],
            explanation:
              '"Reproach" takes the assimilated negative prefix "ir-" and suffix "-able" to form "irreproachable" (= beyond criticism).',
            studySectionRef: 'B',
            sourceUnitId: 'c2-10',
          },
          {
            id: 'blk-c2-3-09',
            prompt:
              'Compelling though the memoir appears, several of its central claims remain {{blank}} by contemporary records.',
            rootWord: 'SUBSTANTIATE',
            acceptedAnswers: ['unsubstantiated'],
            explanation:
              'Participial adjective "unsubstantiated" combines productive negative "un-" with "substantiated" to mark unverified claims.',
            studySectionRef: 'A',
            sourceUnitId: 'c2-09',
          },
          {
            id: 'blk-c2-3-10',
            prompt:
              'Deferred structural inspections meant the timber trusses were {{blank}} damaged by dry rot.',
            rootWord: 'REPAIR',
            acceptedAnswers: ['irreparably'],
            explanation:
              '"Repair" drops the internal "i" ("-air" -> "-ar-"), takes assimilated "ir-", and adds "-ably" to form "irreparably".',
            studySectionRef: 'B',
            sourceUnitId: 'c2-12',
          },
        ],
      },
      {
        id: 'blk-c2-sub-g3',
        type: 'multiple_choice',
        title: 'Part 3: Subordination, Morphology & Syntactic Precision',
        instructions:
          'Choose the option that accurately satisfies the syntactic, morphological, or conditional constraint.',
        items: [
          {
            id: 'blk-c2-3-11',
            prompt:
              'The inspector could not determine the precision {{blank}} the acoustic sensors had been calibrated.',
            options: ['with which', 'with that', 'by whom', 'which'],
            acceptedAnswers: ['with which'],
            explanation:
              'Pied-piped "with which" preserves the prepositional complement of "calibrated with" and blocks "that" after a fronted preposition.',
            studySectionRef: 'A',
            sourceUnitId: 'c2-08',
          },
          {
            id: 'blk-c2-3-12',
            prompt:
              'The multilateral accord remains binding {{blank}} signatory states submit annual verification logs.',
            options: ['insofar as', 'albeit', 'notwithstanding that', 'much as'],
            acceptedAnswers: ['insofar as'],
            explanation:
              '"Insofar as" restricts the validity of the proposition strictly to the stated scope or condition.',
            studySectionRef: 'B',
            sourceUnitId: 'c2-09',
          },
          {
            id: 'blk-c2-3-13',
            prompt:
              'Following the sudden {{blank}} of the coastal railway embankment, freight traffic was diverted inland.',
            options: ['subsidence', 'subsidingly', 'subside', 'subsistence'],
            acceptedAnswers: ['subsidence'],
            explanation:
              '"Subside" nominalises to "subsidence" (= sinking of ground), distinct in stem and meaning from "subsistence" (= minimal survival).',
            studySectionRef: 'A',
            sourceUnitId: 'c2-10',
          },
          {
            id: 'blk-c2-3-14',
            prompt:
              '{{blank}} the timely intervention of the central bank, three regional clearing houses would have collapsed.',
            options: [
              'Were it not for',
              'Had it not been for',
              'Should it not be for',
              'If it were not for',
            ],
            acceptedAnswers: ['Had it not been for'],
            explanation:
              'Past counterfactual result ("would have collapsed") requires inverted third-conditional "Had it not been for".',
            studySectionRef: 'B',
            sourceUnitId: 'c2-11',
          },
          {
            id: 'blk-c2-3-15',
            prompt:
              'Nine reinsurance firms underwrote the Arctic shipping syndicate, {{blank}} liability for hull damage caused by pack ice.',
            options: [
              'each of which capped',
              'each of them capped',
              'each of whom capped',
              'neither of which capped',
            ],
            acceptedAnswers: ['each of which capped'],
            explanation:
              'Nine non-human corporate entities after a comma require partitive "each of which", avoiding both comma splices ("each of them") and dual "neither".',
            studySectionRef: 'B',
            sourceUnitId: 'c2-12',
          },
        ],
      },
      {
        id: 'blk-c2-sub-g4',
        type: 'key_word_transformation',
        title: 'Part 4: Multi-Shift Key Word Transformations',
        instructions:
          'Complete the second sentence so that it has a similar meaning to the first, using 3 to 8 words including the word given. Do not alter the given word.',
        items: [
          {
            id: 'blk-c2-3-16',
            prompt:
              'If the contractor misses the October handover date, penalty clauses will automatically take effect.',
            contextLeadIn: 'The contractor may miss the October handover date, ',
            contextEnding: ' penalty clauses will automatically take effect.',
            keyWord: 'CASE',
            minWords: 3,
            maxWords: 4,
            acceptedAnswers: ['in which case'],
            partialMatchClauses: [['in which'], ['which case']],
            explanation:
              'Sentential relative connector "in which case" turns the preceding clause into the condition triggering the outcome.',
            studySectionRef: 'B',
            sourceUnitId: 'c2-08',
          },
          {
            id: 'blk-c2-3-17',
            prompt:
              'Although she was an experienced diplomat, the envoy was unprepared for the abrupt breakdown in talks.',
            contextLeadIn: '',
            contextEnding: ' was, the envoy was unprepared for the abrupt breakdown in talks.',
            keyWord: 'THOUGH',
            minWords: 3,
            maxWords: 5,
            acceptedAnswers: ['Experienced diplomat though she'],
            partialMatchClauses: [['experienced diplomat'], ['though she']],
            explanation:
              'Fronting a singular countable noun phrase before "though" deletes the indefinite article ("Experienced diplomat though she was", never *"An experienced..."*).',
            studySectionRef: 'B',
            sourceUnitId: 'c2-09',
          },
          {
            id: 'blk-c2-3-18',
            prompt:
              'Critics rarely have the opportunity to examine unedited royal correspondence at such close quarters.',
            contextLeadIn: 'Seldom ',
            contextEnding: ' to examine unedited royal correspondence at such close quarters.',
            keyWord: 'AFFORDED',
            minWords: 4,
            maxWords: 6,
            acceptedAnswers: ['are critics afforded the {opportunity|chance}'],
            partialMatchClauses: [
              ['are critics afforded'],
              ['the opportunity', 'the chance'],
            ],
            explanation:
              'Combines negative adverbial fronting ("Seldom are critics...") with passive transformation and the formal collocation "be afforded the opportunity".',
            studySectionRef: 'A',
            sourceUnitId: 'c2-11',
          },
          {
            id: 'blk-c2-3-19',
            prompt:
              'The conservatory can preserve the fragile frescoes only if it strictly regulates gallery humidity.',
            contextLeadIn: 'Only by strictly regulating gallery humidity ',
            contextEnding: ' preserved.',
            keyWord: 'CAN',
            minWords: 4,
            maxWords: 6,
            acceptedAnswers: ['can the fragile frescoes be', 'can the frescoes be'],
            partialMatchClauses: [
              ['can the fragile', 'can the'],
              ['frescoes be'],
            ],
            explanation:
              'Pairs fronted prepositional gerund ("Only by strictly regulating...") with delayed main-clause inversion and passive voice ("can the fragile frescoes be").',
            studySectionRef: 'B',
            sourceUnitId: 'c2-11',
          },
          {
            id: 'blk-c2-3-20',
            prompt:
              'Immediately after the new tariff took effect, port inspectors confiscated forty undocumented containers.',
            contextLeadIn: 'No sooner ',
            contextEnding: ' than port inspectors confiscated forty undocumented containers.',
            keyWord: 'COME',
            minWords: 6,
            maxWords: 8,
            acceptedAnswers: ['had the new tariff come into {effect|force}'],
            partialMatchClauses: [
              ['had the new tariff'],
              ['come into effect', 'come into force'],
            ],
            explanation:
              'Pairs inverted past perfect ("No sooner had the new tariff...") with the formal verbal idiom "come into effect/force" and correlative "than".',
            studySectionRef: 'B',
            sourceUnitId: 'c2-12',
          },
        ],
      },
    ],
  },
];
