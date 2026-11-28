import type { WorkbookUnit } from '../../types/workbook';

export const C2_PART2_UNITS: WorkbookUnit[] = [
  // =========================================================================
  // UNIT 59: High-Register Prepositional Phrases
  // =========================================================================
  {
    id: 'c2-07',
    unitNumber: 59,
    level: 'C2',
    category: 'Cohesion & Academic Register',
    title: 'High-Register Prepositional Phrases',
    subtitle:
      'Precision framing with by virtue of, in the wake of, on no account, at the expense of, and with a view to -ing',
    estimatedMinutes: 13,
    studySections: [
      {
        id: 'A',
        title: 'Causal, Attributional & Aftermath Frames',
        explanation: [
          'Academic, legal, and institutional prose compresses complex causal and sequential relationships into fixed complex prepositions. Selecting the wrong frame distorts register or semantic logic even when the sentence remains superficially grammatical.',
          '"By virtue of" attributes an outcome to an inherent quality, legal entitlement, or structural mechanism ("By virtue of her seniority, she chaired the inquiry"). It is ill-suited to adverse accidents or sudden mishaps, where "owing to" or "on account of" is required.',
          '"In the wake of" locates developments in the immediate aftermath of a major or disruptive event, whereas "on the strength of" identifies a specific piece of evidence, credential, or recommendation that justified a decision, and "for want of" indicates failure or substitution caused by an absence.',
        ],
        examples: [
          {
            english: 'By virtue of its deep-water harbour, the port serves as the region’s primary maritime hub.',
            wrong: 'By virtue of the freezing gale, the ferry service was suspended.',
            note: '"By virtue of" suits enabling status or intrinsic attributes, not adverse weather or mishaps.',
          },
          {
            english: 'Stricter capital-adequacy rules were enacted in the wake of the regional banking collapse.',
            note: '"In the wake of" marks policies or consequences trailing directly behind a major upheaval.',
          },
          {
            english: 'The tribunal dismissed the claim for want of corroborating documentary evidence.',
            note: '"For want of" (= owing to a lack of) takes an abstract or uncountable noun phrase without an article.',
          },
        ],
        comparisonTable: {
          headers: ['Prepositional Frame', 'Semantic Boundary & Complement'],
          rows: [
            ['by virtue of + NP', 'Inherent status, right, or enabling mechanism'],
            ['in the wake of + NP', 'Immediate aftermath following a major/disruptive event'],
            ['on the strength of + NP', 'Direct evidential or credential basis for a decision'],
            ['for want of + NP', 'Deficiency or lack causing failure or substitution'],
            ['at the expense of + NP / -ing', 'Detrimental trade-off or sacrifice of one value for another'],
            ['with a view to + NP / -ing', 'Deliberate aim or intended future outcome (prepositional "to")'],
          ],
        },
        pitfallNote:
          'Never substitute *"on the wake of"* for "in the wake of", and avoid using "in light of" (= taking newly disclosed facts into account) when you mean the turbulent aftermath conveyed by "in the wake of".',
      },
      {
        id: 'B',
        title: 'Purpose, Trade-Off & Fronted Directive Frames',
        explanation: [
          'In "with a view to", the final "to" is a true preposition, not an infinitive marker. Consequently, it must govern a noun phrase or an "-ing" gerund clause ("with a view to streamlining procedures"), never a bare infinitive.',
          '"At the expense of" introduces the party, principle, or standard harmed by pursuing another goal ("short-term efficiency at the expense of transparency").',
          '"On no account" (parallel to "under no circumstances") expresses an absolute prohibition. When placed in sentence-initial position for formal emphasis, it triggers obligatory subject–auxiliary inversion ("On no account must confidential minutes be circulated").',
        ],
        examples: [
          {
            english: 'The board commissioned an external audit with a view to overhauling its compliance framework.',
            wrong: 'The board commissioned an external audit with a view to overhaul its compliance framework.',
            note: 'Prepositional "to" in "with a view to" requires "-ing" ("overhauling"), never a bare infinitive.',
          },
          {
            english: 'Critics argued that rapid automation boosted output at the expense of editorial accuracy.',
            note: '"At the expense of" frames an explicit trade-off or detriment.',
          },
          {
            english: 'On no account should unverified figures be cited in the ministerial briefing.',
            wrong: 'On no account unverified figures should be cited in the ministerial briefing.',
            note: 'Fronted "On no account" requires immediate subject–auxiliary inversion ("should unverified figures be").',
          },
        ],
        pitfallNote:
          'When "on no account" appears mid-clause after an auxiliary ("You must on no account disclose..."), no inversion occurs; inversion is triggered strictly when the negative phrase opens the clause.',
      },
    ],
    exerciseGroups: [
      {
        id: '59.1',
        type: 'multiple_choice',
        title: 'Selecting High-Register Prepositional Frames',
        instructions: 'Choose the prepositional phrase that accurately fits both the register and logic of each sentence.',
        items: [
          {
            id: 'c2-07-1',
            prompt:
              'The coastal municipality secured priority flood-defence grants {{blank}} its designation as a critical heritage zone.',
            options: ['by virtue of', 'at the expense of', 'in the wake of', 'for want of'],
            acceptedAnswers: ['by virtue of'],
            explanation:
              '"By virtue of" attributes the grant entitlement to an official status or designation.',
            studySectionRef: 'A',
          },
          {
            id: 'c2-07-2',
            prompt:
              'Sweeping revisions to maritime safety codes were introduced {{blank}} the cargo vessel’s grounding.',
            options: ['in the wake of', 'with a view to', 'on no account of', 'for want of'],
            acceptedAnswers: ['in the wake of'],
            explanation:
              '"In the wake of" locates the regulatory overhaul in the immediate aftermath of a major incident.',
            studySectionRef: 'A',
          },
          {
            id: 'c2-07-3',
            prompt:
              'Analysts cautioned that aggressive cost-cutting had lifted quarterly margins {{blank}} long-term grid resilience.',
            options: ['at the expense of', 'by virtue of', 'on the strength of', 'with a view to'],
            acceptedAnswers: ['at the expense of'],
            explanation:
              '"At the expense of" highlights a damaging trade-off between quarterly profits and infrastructure reliability.',
            studySectionRef: 'B',
          },
          {
            id: 'c2-07-4',
            prompt:
              'The editorial board convened a specialist panel {{blank}} tightening its archival verification standards.',
            options: ['with a view to', 'in the wake of', 'by virtue of', 'for want of'],
            acceptedAnswers: ['with a view to'],
            explanation:
              '"With a view to" introduces the intended purpose and properly governs the "-ing" gerund "tightening".',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '59.2',
        type: 'gap_fill',
        title: 'Prepositional Collocations & Complements',
        instructions: 'Complete each sentence with the exact word(s) required by the high-register prepositional frame.',
        items: [
          {
            id: 'c2-07-5',
            prompt:
              '{{blank}} account should unredacted witness statements be uploaded to a shared network.',
            hintWord: '(negative directive / 2 words)',
            acceptedAnswers: ['On no'],
            explanation:
              '"On no account" opens the clause and triggers subject–auxiliary inversion ("should unredacted witness statements be").',
            studySectionRef: 'B',
          },
          {
            id: 'c2-07-6',
            prompt:
              'The consortium acquired the disused rail corridor with a view to {{blank}} it into a freight artery.',
            hintWord: '(convert)',
            acceptedAnswers: ['converting'],
            explanation:
              'Because "to" in "with a view to" is a preposition, the verb "convert" must take the gerund form "converting".',
            studySectionRef: 'B',
          },
          {
            id: 'c2-07-7',
            prompt:
              'The inquiry stalled {{blank}} want of corroborating archival records from the regional office.',
            hintWord: '(preposition)',
            acceptedAnswers: ['for'],
            explanation:
              '"For want of" is the fixed C2 prepositional phrase meaning "due to a lack of".',
            studySectionRef: 'A',
          },
          {
            id: 'c2-07-8',
            prompt:
              'She was invited to join the ethics commission {{blank}} the strength of her landmark rulings on data privacy.',
            hintWord: '(preposition)',
            acceptedAnswers: ['on'],
            explanation:
              '"On the strength of" identifies the decisive credentials or evidence behind an appointment.',
            studySectionRef: 'A',
          },
        ],
      },
      {
        id: '59.3',
        type: 'error_correction',
        title: 'Proof-Reading Prepositional Register & Syntax',
        instructions:
          'Decide whether each sentence is correct ("OK") or contains a grammatical or prepositional error. If erroneous, enter the corrected span or the full corrected sentence.',
        items: [
          {
            id: 'c2-07-9',
            prompt:
              'By virtue of her dual accreditation, the arbitrator was empowered to preside over both hearings.',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation:
              '"By virtue of" accurately links an enabling legal qualification to the authority conferred.',
            studySectionRef: 'A',
          },
          {
            id: 'c2-07-10',
            prompt:
              'The ministry convened a working party with a view to harmonise cross-border licensing standards.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'to harmonising',
              'with a view to harmonising',
              'harmonising',
              'The ministry convened a working party with a view to harmonising cross-border licensing standards.',
            ],
            explanation:
              '"With a view to" ends in the preposition "to", so it requires the "-ing" form "harmonising" rather than the bare infinitive "harmonise".',
            studySectionRef: 'B',
          },
          {
            id: 'c2-07-11',
            prompt:
              'On no account laboratory staff should bypass the decontamination airlock before logging out.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'should laboratory staff',
              'On no account should laboratory staff',
              'On no account should laboratory staff bypass the decontamination airlock before logging out.',
            ],
            explanation:
              'Fronting the negative directive "On no account" makes subject–auxiliary inversion obligatory ("should laboratory staff").',
            studySectionRef: 'B',
          },
          {
            id: 'c2-07-12',
            prompt:
              'Several rural clinics were shuttered in the wake at the severe austerity budget.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'in the wake of',
              'of',
              'Several rural clinics were shuttered in the wake of the severe austerity budget.',
            ],
            explanation:
              'The fixed complex preposition is "in the wake of", never *"in the wake at"*.',
            studySectionRef: 'A',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // UNIT 60: Pied-Piping & Formal Relative Clauses
  // =========================================================================
  {
    id: 'c2-08',
    unitNumber: 60,
    level: 'C2',
    category: 'Complex Subordination & Synthesis',
    title: 'Pied-Piping & Formal Relative Clauses',
    subtitle:
      'Preposition fronting (the extent to which), quantifier relatives (each/many of whom), whereby, and in which case',
    estimatedMinutes: 13,
    studySections: [
      {
        id: 'A',
        title: 'Preposition Fronting (Pied-Piping) in Formal Prose',
        explanation: [
          'In high-register academic, legal, and policy prose, a preposition belonging to a relative clause is fronted ("pied-piped") ahead of the relative pronoun rather than stranded at the end of the clause: "the extent to which the policy succeeded", "the criteria by which bids are judged".',
          'Once a preposition is fronted, only "which" (for non-human antecedents), "whom" (for human antecedents), and "whose" (possessive) are grammatical. Neither "that" nor "who" may immediately follow a preposition.',
          'Take care not to omit the required preposition after abstract head nouns ("extent", "degree", "rate", "precision") and never to duplicate the preposition at the end of the clause.',
        ],
        examples: [
          {
            english: 'The inquiry assessed the extent to which regional regulators had enforced the cap.',
            wrong: 'The inquiry assessed the extent that regional regulators had enforced the cap.',
            note: '"Extent" collocates with "to", so pied-piping yields "the extent to which" (never *"to that"* or bare *"which"*).',
          },
          {
            english: 'The archivist with whom we corresponded supplied three previously uncatalogued folios.',
            wrong: 'The archivist with who we corresponded supplied three previously uncatalogued folios.',
            note: 'After a fronted preposition, personal reference strictly requires "whom", not "who".',
          },
          {
            english: 'This is the premise on which the entire constitutional argument rests.',
            wrong: 'This is the premise on which the entire constitutional argument rests on.',
            note: 'Do not strand a duplicate preposition ("rests on") once "on" has been pied-piped.',
          },
        ],
        comparisonTable: {
          headers: ['Formal Pied-Piped / Relative Pattern', 'Syntactic Role & Restriction'],
          rows: [
            ['the extent / degree to which', 'Measures scope; never omit "to" or use *"to that"'],
            ['the criteria / means by which', 'Identifies method or standard of evaluation'],
            ['each / many / none of whom / which', 'Non-defining partitive clause (comma + relative pronoun)'],
            ['whereby + clause', 'Process/mechanism relative ("by/through which") for schemes/systems'],
            ['in which case + clause', 'Sentential conditional relative ("and if that occurs")'],
          ],
        },
        pitfallNote:
          'Avoid pied-piping inseparable phrasal verbs (*"the child after whom she looked"*, *"the issue up with which he put"*). Keep pied-piping for genuine prepositional complements such as "rely on", "correspond with", or "apply to".',
      },
      {
        id: 'B',
        title: 'Partitive Relatives & Sentential Connectors (whereby, in which case)',
        explanation: [
          'Non-defining partitive relative clauses join a quantified subgroup to a preceding noun phrase using a comma plus "quantifier/numeral + of + whom/which/whose": "twelve panellists, each of whom testified"; "four drafts, neither of which satisfied the board".',
          'Substituting a personal pronoun ("each of them", "most of them") after a comma creates a comma splice unless coordinated with "and" or separated by a semicolon.',
          'Two specialised relative linkers serve whole-clause synthesis: "whereby" (= by which / through which) introduces the operational mechanism of a treaty, system, or arrangement; "in which case" (= and should that happen) links a hypothetical or conditional outcome to the preceding clause.',
        ],
        examples: [
          {
            english: 'The committee interviewed nine witnesses, each of whom corroborated the timeline.',
            wrong: 'The committee interviewed nine witnesses, each of them corroborated the timeline.',
            note: 'A comma requires the relative pronoun "whom"; "each of them" creates an ungrammatical comma splice.',
          },
          {
            english: 'The charter establishes an escrow mechanism whereby disputed royalties are held securely.',
            note: '"Whereby" concisely replaces "by means of which" after nouns like "mechanism", "scheme", or "process".',
          },
          {
            english: 'The appellant may withdraw the motion before Friday, in which case no costs will be awarded.',
            note: '"In which case" refers back to the entire preceding clause as a condition.',
          },
        ],
        pitfallNote:
          'Ensure partitive pronouns match animacy: use "of whom" for people ("nine witnesses, most of whom") and "of which" for organisations, objects, or clauses ("fourteen clinics, most of which").',
      },
    ],
    exerciseGroups: [
      {
        id: '60.1',
        type: 'gap_fill',
        title: 'Formal Relative & Pied-Piped Connectors',
        instructions: 'Complete each sentence with the exact pied-piped preposition, partitive relative, or sentential relative.',
        items: [
          {
            id: 'c2-08-1',
            prompt:
              'The auditor questioned the extent {{blank}} the subsidiary had disclosed its off-balance-sheet liabilities.',
            hintWord: '(preposition + relative)',
            acceptedAnswers: ['to which'],
            explanation:
              '"Extent" requires the pied-piped preposition "to" before "which".',
            studySectionRef: 'A',
          },
          {
            id: 'c2-08-2',
            prompt:
              'Parliament ratified a framework {{blank}} coastal regions may pool emergency flood-relief reserves.',
            hintWord: '(process relative / 1 word)',
            acceptedAnswers: ['whereby'],
            explanation:
              '"Whereby" introduces the procedural mechanism established by the framework.',
            studySectionRef: 'B',
          },
          {
            id: 'c2-08-3',
            prompt:
              'The archive holds forty medieval charters, several {{blank}} remain largely undeciphered.',
            hintWord: '(partitive relative / 2 words)',
            acceptedAnswers: ['of which'],
            explanation:
              'Because "charters" is inanimate, the non-defining partitive relative uses "of which" after "several".',
            studySectionRef: 'B',
          },
          {
            id: 'c2-08-4',
            prompt:
              'The mediator may declare an impasse, {{blank}} the dispute proceeds directly to binding arbitration.',
            hintWord: '(conditional relative / 3 words)',
            acceptedAnswers: ['in which case'],
            explanation:
              '"In which case" introduces the procedural consequence if the preceding clause occurs.',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '60.2',
        type: 'error_correction',
        title: 'Identifying Pied-Piping & Partitive Errors',
        instructions:
          'Decide whether each sentence is correct ("OK") or contains a relative-clause error. If erroneous, enter the corrected span or the full corrected sentence.',
        items: [
          {
            id: 'c2-08-5',
            prompt:
              'The panel interviewed nine whistle-blowers, each of whom corroborated the accounting discrepancy.',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation:
              'The partitive relative "each of whom" correctly follows a comma and refers to human antecedents.',
            studySectionRef: 'B',
          },
          {
            id: 'c2-08-6',
            prompt:
              'The monograph examines the precision with that late-medieval navigators charted magnetic declination.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'with which',
              'which',
              'The monograph examines the precision with which late-medieval navigators charted magnetic declination.',
            ],
            explanation:
              'The relative pronoun "that" cannot immediately follow a fronted preposition; use "with which".',
            studySectionRef: 'A',
          },
          {
            id: 'c2-08-7',
            prompt:
              'Fourteen clinical centres participated in the trial, most of them reported minimal adverse reactions.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'most of which',
              'of which',
              'Fourteen clinical centres participated in the trial, most of which reported minimal adverse reactions.',
            ],
            explanation:
              'Joining two finite clauses with a comma and "most of them" creates a comma splice; convert to the partitive relative "most of which".',
            studySectionRef: 'B',
          },
          {
            id: 'c2-08-8',
            prompt:
              'The arbitrator sought to establish the premise on which the claimant relied on.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'on which the claimant relied',
              'relied',
              'The arbitrator sought to establish the premise on which the claimant relied.',
            ],
            explanation:
              'Since "on" has already been pied-piped before "which", the trailing "on" after "relied" is redundant and ungrammatical.',
            studySectionRef: 'A',
          },
        ],
      },
      {
        id: '60.3',
        type: 'key_word_transformation',
        title: 'Pied-Piping & Partitive Clause Synthesis',
        instructions:
          'Complete the second sentence so that it has a similar meaning to the first sentence, using 3 to 8 words including the word given.',
        items: [
          {
            id: 'c2-08-9',
            prompt:
              'The board approved three restructuring proposals, and none of them involved compulsory redundancies.',
            contextLeadIn: 'The board approved three restructuring proposals, ',
            contextEnding: ' compulsory redundancies.',
            keyWord: 'WHICH',
            minWords: 4,
            maxWords: 5,
            acceptedAnswers: ['none of which involved', 'not one of which involved'],
            partialMatchClauses: [
              ['none of which', 'not one of which'],
              ['which involved'],
            ],
            explanation:
              'Replacing coordinated "and none of them" with the partitive relative "none of which" eliminates repetition and elevates register.',
            studySectionRef: 'B',
          },
          {
            id: 'c2-08-10',
            prompt:
              'It remains unclear how far local authorities can enforce the revised emissions cap.',
            contextLeadIn: 'The ',
            contextEnding: ' enforce the revised emissions cap remains unclear.',
            keyWord: 'EXTENT',
            minWords: 6,
            maxWords: 6,
            acceptedAnswers: ['extent to which local authorities can'],
            partialMatchClauses: [
              ['extent to which'],
              ['local authorities can'],
            ],
            explanation:
              'Indirect degree clause "how far..." nominalises into the pied-piped frame "the extent to which...".',
            studySectionRef: 'A',
          },
          {
            id: 'c2-08-11',
            prompt:
              'The treaty establishes a formal mechanism through which signatory states can resolve water disputes.',
            contextLeadIn: 'The treaty establishes a formal mechanism ',
            contextEnding: ' water disputes.',
            keyWord: 'WHEREBY',
            minWords: 5,
            maxWords: 5,
            acceptedAnswers: ['whereby signatory states {can|may} resolve'],
            partialMatchClauses: [
              ['whereby signatory states'],
              ['can resolve', 'may resolve'],
            ],
            explanation:
              '"Whereby" concisely replaces "through which" when specifying an institutional mechanism.',
            studySectionRef: 'B',
          },
          {
            id: 'c2-08-12',
            prompt:
              'Should the appeal fail to secure a quorum, the motion will automatically lapse.',
            contextLeadIn: 'The appeal may fail to secure a quorum, ',
            contextEnding: ' automatically lapse.',
            keyWord: 'CASE',
            minWords: 6,
            maxWords: 6,
            acceptedAnswers: ['in which case the motion will'],
            partialMatchClauses: [
              ['in which case'],
              ['the motion will'],
            ],
            explanation:
              'Inverted conditional "Should the appeal fail..." transforms cleanly into a sentential relative with "in which case".',
            studySectionRef: 'B',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // UNIT 61: Concessive & Restrictive Subordinators
  // =========================================================================
  {
    id: 'c2-09',
    unitNumber: 61,
    level: 'C2',
    category: 'Complex Subordination & Synthesis',
    title: 'Concessive & Restrictive Subordinators',
    subtitle:
      'Mastering albeit, notwithstanding, insofar as, much as, and fronted adjective/adverb + as/though',
    estimatedMinutes: 13,
    studySections: [
      {
        id: 'A',
        title: 'Compact Concession & Attitude: albeit, notwithstanding, much as',
        explanation: [
          'C2 prose achieves nuanced qualification through compact concessive linkers that obey strict syntactic boundaries. "Albeit" (= although it be / even though) introduces a non-finite phrase—typically an adjective, adverb, or prepositional phrase ("a decisive, albeit costly, intervention")—and never takes a finite clause with a conjugated verb.',
          '"Notwithstanding" functions either as a formal preposition ("notwithstanding the embargo"), which may also be postposed after its noun phrase ("the embargo notwithstanding"), or as a formal conjunction ("notwithstanding that...").',
          '"Much as" (= although ... very much) opens a concessive finite clause exclusively with verbs of emotion, attitude, or mental stance ("Much as I admire his candour, I cannot endorse the motion").',
        ],
        examples: [
          {
            english: 'The central bank engineered a welcome, albeit uneven, deceleration in consumer borrowing.',
            wrong: 'The central bank engineered a welcome, albeit it was uneven, deceleration in consumer borrowing.',
            note: '"Albeit" cannot govern a finite clause (*"it was uneven"*); supply only the reduced adjective or phrase.',
          },
          {
            english: 'The tight fiscal constraints notwithstanding, the conservatory endowed four new fellowships.',
            note: 'Postposed "notwithstanding" immediately follows the noun phrase it concedes in elevated formal prose.',
          },
          {
            english: 'Much as I respect the curator’s vision, mounting the retrospective in ten weeks is unfeasible.',
            wrong: 'Much as the weather was inclement, the survey team pressed ahead.',
            note: 'Reserve "Much as" for attitudinal/psychological verbs ("admire", "regret", "sympathise"), not external states.',
          },
        ],
        comparisonTable: {
          headers: ['Concessive / Restrictive Marker', 'Required Complement & Register'],
          rows: [
            ['albeit + Adj / Adv / PP', 'Reduced non-finite phrase only; never a finite clause'],
            ['notwithstanding + NP / NP + notwithstanding', 'Formal preposition (= despite); may precede or follow NP'],
            ['much as + Subject + attitudinal verb', 'Concedes a strong feeling/stance before a refusal or contrast'],
            ['insofar as / inasmuch as + clause', 'Restricts truth/validity to a defined scope or condition'],
            ['Adj / Adv / Noun + as / though + Subject + Verb', 'Emphatic fronted concession; singular noun drops article'],
          ],
        },
        pitfallNote:
          'Never place a comma splice or finite verb after "albeit": write "albeit reluctantly" or "albeit with reservations", never *"albeit he was reluctant"*.',
      },
      {
        id: 'B',
        title: 'Fronted Predicative Concession & Restrictive Scope (insofar as)',
        explanation: [
          'To foreground a conceded quality or effort, English fronts the adjective, adverb, bare verb, or article-less singular noun before "as" or "though": "Compelling as the evidence appears...", "Try as the mediators might...", "Seasoned diplomat though she was...".',
          'Note two non-negotiable constraints: (1) a fronted singular countable noun drops its indefinite article ("Genius though he was", not *"A genius though he was"*), and (2) "although" can never appear in this fronted pattern.',
          'Restrictive "insofar as" (also written "in so far as") narrows the exact condition or degree under which a proposition holds true (= to the extent that), whereas "inasmuch as" leans towards causal justification (= seeing that / given that).',
        ],
        examples: [
          {
            english: 'Seasoned negotiator though he was, the envoy was visibly rattled by the walkout.',
            wrong: 'A seasoned negotiator though he was, the envoy was visibly rattled by the walkout.',
            note: 'Drop the indefinite article "a/an" whenever a singular noun phrase is fronted before "though/as".',
          },
          {
            english: 'Plausible as the hypothesis initially seemed, subsequent ice-core data refuted it.',
            wrong: 'Although plausible as the hypothesis initially seemed, subsequent ice-core data refuted it.',
            note: 'Do not combine "although" with fronted "Adj + as/though".',
          },
          {
            english: 'The directive is effective only insofar as member states maintain independent inspection regimes.',
            note: '"Insofar as" precisely delimits the scope within which the directive succeeds.',
          },
        ],
        pitfallNote:
          'When fronting a verb ("Try as they might..."), use the bare infinitive without "to" and pair it with a modal ("may/might/could") or simple past/present in the subordinate clause.',
      },
    ],
    exerciseGroups: [
      {
        id: '61.1',
        type: 'multiple_choice',
        title: 'Nuanced Concessive & Restrictive Selection',
        instructions: 'Choose the subordinator or preposition that accurately completes each formal sentence.',
        items: [
          {
            id: 'c2-09-1',
            prompt:
              'The quarterly audit revealed a modest, {{blank}} encouraging, recovery in manufacturing exports.',
            options: ['albeit', 'notwithstanding', 'insofar as', 'much as'],
            acceptedAnswers: ['albeit'],
            explanation:
              '"Albeit" neatly introduces the reduced parenthetical adjective "encouraging" without a finite verb.',
            studySectionRef: 'A',
          },
          {
            id: 'c2-09-2',
            prompt:
              'The indemnity clause remains enforceable {{blank}} the subsequent dissolution of the parent consortium.',
            options: ['notwithstanding', 'albeit', 'inasmuch as', 'though'],
            acceptedAnswers: ['notwithstanding'],
            explanation:
              '"Notwithstanding" functions as a formal concessive preposition (= despite) governing the noun phrase.',
            studySectionRef: 'A',
          },
          {
            id: 'c2-09-3',
            prompt:
              'The longitudinal survey is authoritative {{blank}} its sample mirrors genuine regional diversity.',
            options: ['insofar as', 'albeit', 'much as', 'notwithstanding'],
            acceptedAnswers: ['insofar as'],
            explanation:
              '"Insofar as" restricts the claim of authority strictly to the degree that the sampling criterion is met.',
            studySectionRef: 'B',
          },
          {
            id: 'c2-09-4',
            prompt:
              '{{blank}} I sympathise with the archivists’ plea for extra space, the basement vault cannot be expanded.',
            options: ['Much as', 'Albeit', 'Insofar as', 'Notwithstanding'],
            acceptedAnswers: ['Much as'],
            explanation:
              '"Much as" pairs with the attitudinal verb "sympathise" to concede empathy before a firm refusal.',
            studySectionRef: 'A',
          },
        ],
      },
      {
        id: '61.2',
        type: 'gap_fill',
        title: 'Fronted Concession & Scope Clauses',
        instructions: 'Fill each gap with a single word that completes the C2 concessive or restrictive structure.',
        items: [
          {
            id: 'c2-09-5',
            prompt:
              '{{blank}} as the mediators might to narrow the tariff gap, neither delegation would yield.',
            hintWord: '(bare verb / 1 word)',
            acceptedAnswers: ['Try'],
            explanation:
              '"Try as + subject + may/might" fronts the bare verb to express persistent yet unsuccessful effort.',
            studySectionRef: 'B',
          },
          {
            id: 'c2-09-6',
            prompt:
              'Seasoned diplomat {{blank}} she was, the envoy was visibly taken aback by the unscheduled announcement.',
            hintWord: '(concessive linker / 1 word)',
            acceptedAnswers: ['though', 'as'],
            explanation:
              'A fronted article-less noun phrase ("Seasoned diplomat") takes "though" or "as" before the subject and verb.',
            studySectionRef: 'B',
          },
          {
            id: 'c2-09-7',
            prompt:
              'The exemption applies only {{blank}} as domestic statutes fail to provide equivalent safeguards.',
            hintWord: '(restrictive subordinator / 1 word)',
            acceptedAnswers: ['insofar'],
            explanation:
              '"Only insofar as" restricts the scope of the exemption to cases lacking equivalent domestic rules.',
            studySectionRef: 'B',
          },
          {
            id: 'c2-09-8',
            prompt:
              'Its daunting technical complexity {{blank}}, the restoration project finished ahead of schedule.',
            hintWord: '(postposed concessive / 1 word)',
            acceptedAnswers: ['notwithstanding'],
            explanation:
              '"Notwithstanding" is the only formal concessive preposition here that can appear postposed after the noun phrase.',
            studySectionRef: 'A',
          },
        ],
      },
      {
        id: '61.3',
        type: 'key_word_transformation',
        title: 'Concessive & Restrictive Transformations',
        instructions:
          'Complete the second sentence so that it has a similar meaning to the first sentence, using 3 to 8 words including the word given.',
        items: [
          {
            id: 'c2-09-9',
            prompt:
              'Although I admire his scholarly rigour, I cannot overlook the omissions in his bibliography.',
            contextLeadIn: 'Much ',
            contextEnding: ', I cannot overlook the omissions in his bibliography.',
            keyWord: 'ADMIRE',
            minWords: 6,
            maxWords: 6,
            acceptedAnswers: ['as I admire his scholarly rigour'],
            partialMatchClauses: [
              ['as i admire'],
              ['his scholarly rigour'],
            ],
            explanation:
              '"Much as + subject + attitudinal verb" elevates "Although I admire..." into formal concessive register.',
            studySectionRef: 'A',
          },
          {
            id: 'c2-09-10',
            prompt:
              'Although the treaty was hastily drafted, it averted an immediate border crisis.',
            contextLeadIn: 'The treaty, ',
            contextEnding: ', averted an immediate border crisis.',
            keyWord: 'ALBEIT',
            minWords: 3,
            maxWords: 4,
            acceptedAnswers: ['albeit hastily drafted', 'albeit one hastily drafted'],
            partialMatchClauses: [
              ['albeit'],
              ['hastily drafted'],
            ],
            explanation:
              '"Albeit" condenses the finite concessive clause into a crisp parenthetical participial phrase.',
            studySectionRef: 'A',
          },
          {
            id: 'c2-09-11',
            prompt:
              'Even though the manuscript looked remarkably fragile, the archivists managed to digitise every folio.',
            contextLeadIn: 'Remarkably ',
            contextEnding: ', the archivists managed to digitise every folio.',
            keyWord: 'FRAGILE',
            minWords: 5,
            maxWords: 5,
            acceptedAnswers: ['fragile {though|as} the manuscript looked'],
            partialMatchClauses: [
              ['fragile though', 'fragile as'],
              ['the manuscript looked'],
            ],
            explanation:
              'Fronting the modified adjective before "though/as" achieves emphatic predicative concession.',
            studySectionRef: 'B',
          },
          {
            id: 'c2-09-12',
            prompt:
              'The statutory guarantee holds good only to the degree that regional clinics maintain baseline staffing.',
            contextLeadIn: 'The statutory guarantee holds good only ',
            contextEnding: ' maintain baseline staffing.',
            keyWord: 'INSOFAR',
            minWords: 4,
            maxWords: 4,
            acceptedAnswers: ['insofar as regional clinics'],
            partialMatchClauses: [
              ['insofar as'],
              ['regional clinics'],
            ],
            explanation:
              '"Insofar as" precisely renders the restrictive degree phrase "to the degree that".',
            studySectionRef: 'B',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // UNIT 62: Multi-Affix Morphology & Internal Stem Shifts
  // =========================================================================
  {
    id: 'c2-10',
    unitNumber: 62,
    level: 'C2',
    category: 'Complex Subordination & Synthesis',
    title: 'Multi-Affix Morphology & Internal Stem Shifts',
    subtitle:
      'Latinate stem alternations, multi-affix chains, and orthographic traps (maintenance, procedural, compelling, exemplary)',
    estimatedMinutes: 13,
    studySections: [
      {
        id: 'A',
        title: 'Internal Vowel & Consonant Shifts in Latinate Stems',
        explanation: [
          'At C2 proficiency, word formation regularly requires altering the internal spelling or syllable structure of a root stem rather than merely attaching a suffix. Verbs ending in "-ain" shift their stressed vowel when nominalised: "maintain" becomes "maintenance" (dropping the "i" from the stem), "retain" becomes "retention", and "sustain" becomes "sustenance".',
          'Similarly, "-eed" stems simplify to "-ed-" before adjectival or nominal suffixes ("proceed" -> "procedural"; "succeed" -> "successive"; "recede" -> "recession"), while "-ify" verbs frequently derive learned adjectives in "-ary" or "-able" ("exemplify" -> "exemplary").',
          'Other high-frequency stem shifts include "compel" -> "compelling" (persuasive, doubling "l") vs "compulsory" (mandatory), and "explain" -> "inexplicable / inexplicably" (losing the "ai" diphthong entirely).',
        ],
        examples: [
          {
            english: 'Deferred maintenance of the suspension cables forced an emergency lane closure.',
            wrong: 'Deferred maintainance of the suspension cables forced an emergency lane closure.',
            note: '"Maintain" shifts internally to "-ten-" in "maintenance", never *"maintainance"*.',
          },
          {
            english: 'The defence counsel challenged the warrant on strictly procedural grounds.',
            wrong: 'The defence counsel challenged the warrant on strictly proceedural grounds.',
            note: '"Proceed" contracts from double "ee" to single "e" in "procedural".',
          },
          {
            english: 'She received a citation for her exemplary stewardship of the coastal wetlands.',
            note: '"Exemplify" yields the evaluative adjective "exemplary" (= serving as a model of excellence).',
          },
        ],
        comparisonTable: {
          headers: ['Root Stem', 'Internal Shift + C2 Derivative'],
          rows: [
            ['MAINTAIN', 'maintenance (-ain -> -ten-, no "i")'],
            ['PROCEED', 'procedural (-eed -> -ed- + -ural)'],
            ['COMPEL', 'compelling (doubled -ll-) / compulsory'],
            ['EXEMPLIFY', 'exemplary (-ify -> -ary)'],
            ['RECONCILE', 'irreconcilable (ir- assimilation + -able)'],
            ['PERCEIVE', 'imperceptible / imperceptibly (-eive -> -ept-)'],
            ['SUSTAIN', 'unsustainable / sustenance (-ain -> -ten-)'],
            ['EXPLAIN', 'inexplicable / inexplicably (-ain -> -ic-)'],
          ],
        },
        pitfallNote:
          'Distinguish semantic doublets formed from the same stem: "compelling" means irresistibly persuasive ("a compelling argument"), whereas "compulsory" means legally obligatory ("compulsory attendance").',
      },
      {
        id: 'B',
        title: 'Multi-Affix Chains & Negative Prefix Assimilation',
        explanation: [
          'C2 derivatives often combine three morphological steps in a single word: negative prefix + internal stem shift + derivational suffix (+ adverbial "-ly"). For example, "PERCEIVE" -> "percept" + "-ible" -> "imperceptible" -> "imperceptibly".',
          'Latinate negative prefixes assimilate to the initial consonant of the stem: "im-" before "p, b, m" ("imperceptible"), "ir-" before "r" ("irreconcilable", "irrefutable"), and "il-" before "l" ("illegible").',
          'By contrast, "un-" attaches broadly to Germanic and productive "-able" stems without consonant assimilation ("unsustainable", "unprecedented"), so choosing between "in-/ir-/im-" and "un-" is a classic lexical precision test.',
        ],
        examples: [
          {
            english: 'Over the decade, glacier thickness declined almost imperceptibly.',
            wrong: 'Over the decade, glacier thickness declined almost unperceptibly.',
            note: '"Perceive" shifts to "-cept-" and takes assimilated "im-", forming "imperceptibly".',
          },
          {
            english: 'The two ministries held irreconcilable positions on cross-border water quotas.',
            wrong: 'The two ministries held unreconcilable positions on cross-border water quotas.',
            note: '"Reconcile" requires assimilated "ir-" ("irreconcilable"), never *"unreconcilable"*.',
          },
          {
            english: 'Flight-recorder telemetry dropped out inexplicably for forty minutes.',
            wrong: 'Flight-recorder telemetry dropped out unexplainably for forty minutes.',
            note: 'Adverbial negation of "explain" uses "in-" plus stem contraction: "inexplicably".',
          },
        ],
        pitfallNote:
          'Always re-read the whole sentence to check part of speech after applying an internal shift: an "-ly" adverb ("imperceptibly", "inexplicably") is needed to modify a verb or adjective, whereas a predicate or pre-nominal slot takes the adjective ("irreconcilable", "unsustainable").',
      },
    ],
    exerciseGroups: [
      {
        id: '62.1',
        type: 'word_formation',
        title: 'Internal Stem-Shift Word Formation',
        instructions: 'Use the uppercase stem to form a single word that fits the sentence grammatically and idiomatically.',
        items: [
          {
            id: 'c2-10-1',
            prompt:
              'Deferred {{blank}} of the subterranean aqueducts eventually caused widespread seepage.',
            rootWord: 'MAINTAIN',
            acceptedAnswers: ['maintenance'],
            explanation:
              'Verb "maintain" undergoes an internal vowel shift ("-ain" -> "-en-") to form the noun "maintenance".',
            studySectionRef: 'A',
          },
          {
            id: 'c2-10-2',
            prompt:
              'The defence counsel sought to have the deposition struck out on strictly {{blank}} grounds.',
            rootWord: 'PROCEED',
            acceptedAnswers: ['procedural'],
            explanation:
              'Verb "proceed" contracts "-eed" to "-ed-" when forming the adjective "procedural".',
            studySectionRef: 'A',
          },
          {
            id: 'c2-10-3',
            prompt:
              'The prosecution presented a {{blank}} timeline backed by timestamped satellite imagery.',
            rootWord: 'COMPEL',
            acceptedAnswers: ['compelling'],
            explanation:
              'Verb "compel" doubles the final "l" to form the evaluative adjective "compelling" (= highly persuasive).',
            studySectionRef: 'A',
          },
          {
            id: 'c2-10-4',
            prompt:
              'For her {{blank}} stewardship of the coastal wetlands, the botanist received a national citation.',
            rootWord: 'EXEMPLIFY',
            acceptedAnswers: ['exemplary'],
            explanation:
              'Verb "exemplify" drops "-ify" and takes "-ary" to form the C2 adjective "exemplary" (= model, commendable).',
            studySectionRef: 'A',
          },
        ],
      },
      {
        id: '62.2',
        type: 'word_formation',
        title: 'Multi-Affix Chains & Prefix Assimilation',
        instructions: 'Derive the exact multi-affix C2 word from the uppercase root stem.',
        items: [
          {
            id: 'c2-10-5',
            prompt:
              'The two factions held {{blank}} views on sovereign debt restructuring, scuppering the summit.',
            rootWord: 'RECONCILE',
            acceptedAnswers: ['irreconcilable'],
            explanation:
              '"Reconcile" takes the assimilated prefix "ir-" and "-able" (dropping final "-e") to form "irreconcilable".',
            studySectionRef: 'B',
          },
          {
            id: 'c2-10-6',
            prompt:
              'Over the decade, aquifer levels dropped almost {{blank}} until satellite gravimetry revealed the trend.',
            rootWord: 'PERCEIVE',
            acceptedAnswers: ['imperceptibly'],
            explanation:
              '"Perceive" shifts stem to "-cept-", takes assimilated "im-", and adds "-ibly" to form the adverb "imperceptibly".',
            studySectionRef: 'B',
          },
          {
            id: 'c2-10-7',
            prompt:
              'The auditor condemned the municipality’s {{blank}} borrowing spree as fiscally reckless.',
            rootWord: 'SUSTAIN',
            acceptedAnswers: ['unsustainable'],
            explanation:
              '"Sustain" combines productive negative "un-" with "-able" to form "unsustainable".',
            studySectionRef: 'B',
          },
          {
            id: 'c2-10-8',
            prompt:
              'Telemetry from the deep-sea probe vanished {{blank}} for forty minutes before resuming.',
            rootWord: 'EXPLAIN',
            acceptedAnswers: ['inexplicably'],
            explanation:
              '"Explain" contracts internally ("-ain" -> "-ic-") with "in-" and "-ably" to form "inexplicably".',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '62.3',
        type: 'error_correction',
        title: 'Morphological Accuracy in Context',
        instructions:
          'Decide whether each sentence is correct ("OK") or contains a derivational or spelling error. If erroneous, enter the corrected word or the full corrected sentence.',
        items: [
          {
            id: 'c2-10-9',
            prompt:
              'It seemed inconceivable that a routine clerical oversight could invalidate the entire tender.',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation:
              '"Inconceivable" is accurately formed from "conceive" with "in-" and "-able" (note "ei" after "c").',
            studySectionRef: 'A',
          },
          {
            id: 'c2-10-10',
            prompt:
              'Annual maintainance of the suspension cables requires closing two lanes overnight.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'maintenance',
              'Annual maintenance of the suspension cables requires closing two lanes overnight.',
            ],
            explanation:
              'The nominalisation of "maintain" shifts the stem vowel to "e": "maintenance", never *"maintainance"*.',
            studySectionRef: 'A',
          },
          {
            id: 'c2-10-11',
            prompt:
              'Witnesses described the sudden voltage drop as unexplainably abrupt.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'inexplicably',
              'Witnesses described the sudden voltage drop as inexplicably abrupt.',
            ],
            explanation:
              'The standard C2 negative adverb from "explain" requires internal stem contraction to "inexplicably".',
            studySectionRef: 'B',
          },
          {
            id: 'c2-10-12',
            prompt:
              'The tribunal flagged several proceedural irregularities in how the ballots were tallied.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'procedural',
              'The tribunal flagged several procedural irregularities in how the ballots were tallied.',
            ],
            explanation:
              'Adjectival derivation from "proceed" simplifies "-eed" to single "e": "procedural".',
            studySectionRef: 'A',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // UNIT 63: Multi-Shift Sentence Restructuring
  // =========================================================================
  {
    id: 'c2-11',
    unitNumber: 63,
    level: 'C2',
    category: 'Complex Subordination & Synthesis',
    title: 'Multi-Shift Sentence Restructuring',
    subtitle:
      'Integrating idiom, passive voice, negative inversion, and prepositional shifts within 3–8 word transformations',
    estimatedMinutes: 14,
    studySections: [
      {
        id: 'A',
        title: 'Coordinating Idiom, Voice & Aspect Shifts',
        explanation: [
          'C2 sentence transformations rarely test a single isolated rule. Instead, they require executing two or three coordinated structural shifts at once—for example, converting an active clause into a passive reporting structure ("People think the syndicate laundered..." -> "Millions are widely thought to have been laundered..."), or recasting blame into an idiomatic passive ("The blame... was laid at the door of...").',
          'Before writing, identify three anchors: (1) whether the new subject flips the clause from active to passive, (2) whether past-time reference requires a perfect infinitive ("to have been + -ed"), and (3) which exact preposition or particle the target idiom demands.',
        ],
        examples: [
          {
            english: 'Millions are widely thought to have been laundered through offshore shell firms.',
            wrong: 'Millions are widely thought to be laundered through offshore shell firms.',
            note: 'Because the laundering occurred prior to the present belief, passive perfect infinitive ("to have been laundered") is essential.',
          },
          {
            english: 'The blame for the missing reserves was laid at the door of the former treasurer.',
            note: 'Combines nominalisation ("the blame"), passive voice ("was laid"), and the fixed C2 idiom ("at the door of").',
          },
        ],
        comparisonTable: {
          headers: ['Source Construction', 'Coordinated Multi-Shift Target'],
          rows: [
            ['Active past + widely think', 'Subject + be widely thought to have been + -ed'],
            ['Refuse until + past perfect', 'Not until + clause + did/would + subject + bare inf'],
            ['Staff are forbidden under any circumstances', 'Under no circumstances + must/are + subject + (to) be + -ed'],
            ['Prioritise X, damaging Y', 'X + be prioritised + at the expense of + Y'],
          ],
        },
        pitfallNote:
          'Never inflect or alter the given uppercase key word, and verify your word count carefully: contractions such as "didn’t" or "hadn’t" count as two words, whereas "cannot" and hyphenated compounds count as one.',
      },
      {
        id: 'B',
        title: 'Combining Inversion, Conditionals & Prepositional Gerunds',
        explanation: [
          'A second hallmark of C2 restructuring is pairing fronted inversion ("Under no circumstances", "Little", "Not until") with passive modals or delayed main-clause inversion.',
          'When "Not until" opens the sentence, keep normal subject–verb order inside the subordinate time clause and invert ONLY the main clause ("Not until every disputed clause had been deleted did the ambassador agree to sign").',
          'Similarly, transforming purpose or conditional clauses often replaces finite verbs with prepositional gerunds ("with a view to converting") or inverted third-conditional passives ("Had the harbour not been dredged...").',
        ],
        examples: [
          {
            english: 'Under no circumstances must confidential dossiers be left unattended.',
            wrong: 'Under no circumstances confidential dossiers must be left unattended.',
            note: 'Combines fronted negative inversion ("must confidential dossiers") with passive "be left".',
          },
          {
            english: 'Not until every disputed clause had been deleted did the ambassador agree to sign.',
            wrong: 'Not until had every disputed clause been deleted did the ambassador agree to sign.',
            note: 'Invert only the main clause ("did the ambassador agree"), never the "Not until" time clause.',
          },
        ],
        pitfallNote:
          'Check both ends of the transformation against the printed lead-in and ending so you neither duplicate a word already printed nor drop a mandatory preposition or auxiliary.',
      },
    ],
    exerciseGroups: [
      {
        id: '63.1',
        type: 'multiple_choice',
        title: 'Evaluating Multi-Shift Paraphrases',
        instructions: 'Select the continuation that preserves exact meaning, register, and grammatical alignment across all structural shifts.',
        items: [
          {
            id: 'c2-11-1',
            prompt:
              'Paraphrase: "Management completely ignored the engineers’ warnings about metal fatigue." -> The engineers’ warnings about metal fatigue {{blank}} by management.',
            options: [
              'went completely unheeded',
              'were completely unheeding',
              'had gone completely unheeding',
              'turned a deaf ear',
            ],
            acceptedAnswers: ['went completely unheeded'],
            explanation:
              '"Go unheeded" is the idiomatic passive-like collocation compatible with an inanimate subject ("warnings").',
            studySectionRef: 'A',
          },
          {
            id: 'c2-11-2',
            prompt:
              'Paraphrase: "People widely believe that the envoy brokered the ceasefire in secret." -> The envoy is widely {{blank}} the ceasefire in secret.',
            options: [
              'believed to have brokered',
              'believed to be brokering',
              'believing to have brokered',
              'believed having brokered',
            ],
            acceptedAnswers: ['believed to have brokered'],
            explanation:
              'Present reporting of a completed past action requires the perfect infinitive "to have brokered".',
            studySectionRef: 'A',
          },
          {
            id: 'c2-11-3',
            prompt:
              'Paraphrase: "You must not divulge the terms of the settlement to the press under any circumstances." -> On no account {{blank}} to the press.',
            options: [
              'must the terms of the settlement be divulged',
              'the terms of the settlement must be divulged',
              'must divulge the terms of the settlement',
              'should the terms of the settlement divulge',
            ],
            acceptedAnswers: ['must the terms of the settlement be divulged'],
            explanation:
              'Fronted "On no account" requires both auxiliary inversion ("must the terms...") and passive voice ("be divulged").',
            studySectionRef: 'B',
          },
          {
            id: 'c2-11-4',
            prompt:
              'Paraphrase: "The committee rejected the proposal solely because its budget projections were unrealistic." -> It was solely {{blank}} that the committee rejected the proposal.',
            options: [
              'on account of its unrealistic budget projections',
              'by virtue of its unrealistic budget projections',
              'in the wake of its unrealistic budget projections',
              'with a view to its unrealistic budget projections',
            ],
            acceptedAnswers: ['on account of its unrealistic budget projections'],
            explanation:
              '"On account of" accurately introduces an unfavourable reason inside an "It was... that" cleft.',
            studySectionRef: 'A',
          },
        ],
      },
      {
        id: '63.2',
        type: 'key_word_transformation',
        title: 'Voice, Inversion & Idiom Restructuring',
        instructions:
          'Complete the second sentence so that it has a similar meaning to the first sentence, using 3 to 8 words including the word given.',
        items: [
          {
            id: 'c2-11-5',
            prompt:
              'Staff are forbidden to leave confidential dossiers unattended on their desks under any circumstances.',
            contextLeadIn: 'Under no circumstances ',
            contextEnding: ' unattended on their desks.',
            keyWord: 'BE',
            minWords: 5,
            maxWords: 6,
            acceptedAnswers: [
              '{must|should} confidential dossiers be left',
              'are confidential dossiers to be left',
            ],
            partialMatchClauses: [
              ['must confidential dossiers', 'should confidential dossiers', 'are confidential dossiers'],
              ['be left', 'to be left'],
            ],
            explanation:
              'Combines fronted negative inversion with passive obligation ("must/should ... be left" or "are ... to be left").',
            studySectionRef: 'B',
          },
          {
            id: 'c2-11-6',
            prompt:
              'The council had no idea that the contractor was about to file for insolvency.',
            contextLeadIn: 'Little ',
            contextEnding: ' about to file for insolvency.',
            keyWord: 'SUSPECT',
            minWords: 7,
            maxWords: 8,
            acceptedAnswers: ['did the council suspect (that) the contractor was'],
            partialMatchClauses: [
              ['did the council suspect'],
              ['the contractor was'],
            ],
            explanation:
              'Fronted "Little" triggers "did"-support inversion and lexical shift from "had no idea" to "suspect".',
            studySectionRef: 'B',
          },
          {
            id: 'c2-11-7',
            prompt:
              'People widely think that the syndicate laundered millions through offshore shell firms.',
            contextLeadIn: 'Millions ',
            contextEnding: ' through offshore shell firms by the syndicate.',
            keyWord: 'THOUGHT',
            minWords: 7,
            maxWords: 7,
            acceptedAnswers: ['are widely thought to have been laundered'],
            partialMatchClauses: [
              ['are widely thought'],
              ['to have been laundered'],
            ],
            explanation:
              'Double passive transformation: passive reporting ("are widely thought") + passive perfect infinitive ("to have been laundered").',
            studySectionRef: 'A',
          },
          {
            id: 'c2-11-8',
            prompt:
              'The audit committee blamed the former treasurer for the missing reserves.',
            contextLeadIn: 'The blame for the missing reserves ',
            contextEnding: ' the former treasurer by the audit committee.',
            keyWord: 'LAID',
            minWords: 3,
            maxWords: 6,
            acceptedAnswers: ['was laid at the door of', 'was laid on'],
            partialMatchClauses: [
              ['was laid'],
              ['door of', 'laid on'],
            ],
            explanation:
              'Shifts active "blamed" into passive voice paired with the C2 idiom "lay the blame at the door of / on".',
            studySectionRef: 'A',
          },
        ],
      },
      {
        id: '63.3',
        type: 'key_word_transformation',
        title: 'Preposition, Conditional & Clause Restructuring',
        instructions:
          'Complete the second sentence so that it has a similar meaning to the first sentence, using 3 to 8 words including the word given.',
        items: [
          {
            id: 'c2-11-9',
            prompt:
              'The municipality bought the abandoned shipyard because it intends to convert it into a maritime museum.',
            contextLeadIn: 'The municipality bought the abandoned shipyard ',
            contextEnding: ' it into a maritime museum.',
            keyWord: 'VIEW',
            minWords: 5,
            maxWords: 5,
            acceptedAnswers: ['with a view to converting'],
            partialMatchClauses: [
              ['with a view to'],
              ['to converting'],
            ],
            explanation:
              'Transforms finite purpose clause into the complex preposition "with a view to" + gerund "converting".',
            studySectionRef: 'B',
          },
          {
            id: 'c2-11-10',
            prompt:
              'If the harbour had not been dredged at short notice, the cargo vessel would have run aground.',
            contextLeadIn: 'Had ',
            contextEnding: ' at short notice, the cargo vessel would have run aground.',
            keyWord: 'BEEN',
            minWords: 5,
            maxWords: 5,
            acceptedAnswers: ['the harbour not been dredged'],
            partialMatchClauses: [
              ['the harbour not'],
              ['been dredged'],
            ],
            explanation:
              'Inverts the negative third conditional without contracting "not" ("Had the harbour not been dredged").',
            studySectionRef: 'B',
          },
          {
            id: 'c2-11-11',
            prompt:
              'The ambassador refused to sign the communiqué until every disputed clause had been deleted.',
            contextLeadIn: 'Not until every disputed clause had been deleted ',
            contextEnding: ' the communiqué.',
            keyWord: 'SIGN',
            minWords: 4,
            maxWords: 6,
            acceptedAnswers: [
              'did the ambassador {agree|consent} to sign',
              '{did|would} the ambassador sign',
            ],
            partialMatchClauses: [
              ['did the ambassador', 'would the ambassador'],
              ['to sign', 'ambassador sign'],
            ],
            explanation:
              'Delays inversion until the main clause after fronted "Not until...", shifting negative "refused" into positive delayed action.',
            studySectionRef: 'B',
          },
          {
            id: 'c2-11-12',
            prompt:
              'Newsrooms frequently prioritise rapid publication, which damages editorial accuracy.',
            contextLeadIn: 'Rapid publication is frequently ',
            contextEnding: ' editorial accuracy.',
            keyWord: 'EXPENSE',
            minWords: 5,
            maxWords: 5,
            acceptedAnswers: ['{prioritised|pursued} at the expense of'],
            partialMatchClauses: [
              ['prioritised at', 'pursued at'],
              ['the expense of'],
            ],
            explanation:
              'Combines passive voice ("is frequently prioritised") with the trade-off preposition "at the expense of".',
            studySectionRef: 'A',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // UNIT 64: C2 Mastery Mixed Diagnostic
  // =========================================================================
  {
    id: 'c2-12',
    unitNumber: 64,
    level: 'C2',
    category: 'Complex Subordination & Synthesis',
    title: 'C2 Mastery Mixed Diagnostic',
    subtitle:
      'Integrated open cloze, subtle proof-reading of morphology and syntax, and multi-shift restructuring',
    estimatedMinutes: 14,
    studySections: [
      {
        id: 'A',
        title: 'Structural Cohesion in Open Cloze: Prepositions, Relatives & Concession',
        explanation: [
          'In open-cloze tasks, every missing slot requires a single grammatical word whose identity is locked in by surrounding punctuation, collocation, and clause architecture rather than open vocabulary.',
          'Before committing to an answer, diagnose the clause type: (1) fixed prepositional idioms ("in the wake of", "at the expense of", "with a view to"), (2) pied-piped or partitive relatives ("whereby", "each of whom", "the extent to which"), and (3) concessive or restrictive linkers ("albeit" before reduced phrases, "notwithstanding" before or after noun phrases, "insofar as").',
        ],
        examples: [
          {
            english: 'Six senior actuaries reviewed the tables, none of whom detected any methodological flaw.',
            wrong: 'Six senior actuaries reviewed the tables, none of them detected any methodological flaw.',
            note: 'Comma + quantifier + "of" before a finite verb demands the relative pronoun "whom" (human antecedent).',
          },
          {
            english: 'The restoration yielded a faithful, albeit noticeably brighter, rendering of the frescoes.',
            note: 'Parenthetical commas framing a reduced adjectival phrase point directly to "albeit".',
          },
        ],
        comparisonTable: {
          headers: ['Structural Diagnostic Cue', 'Target C2 Form'],
          rows: [
            ['Comma + quantifier + of + ___ + finite verb', 'whom (people) / which (things)'],
            ['Noun ("formula / scheme") + ___ + full clause', 'whereby (= by which)'],
            ['Comma + ___ + Adj / Adv + comma (no verb)', 'albeit'],
            ['___ + no account + auxiliary + subject', 'On'],
            ['with a view to + ___', '-ing gerund or noun phrase'],
          ],
        },
        pitfallNote:
          'Never guess a content word in a grammatical open-cloze gap; scan backwards for a preposition, determiner, or comma structure that uniquely selects one functional item.',
      },
      {
        id: 'B',
        title: 'Diagnostic Proof-Reading & Multi-Shift Verification',
        explanation: [
          'High-level proof-reading and sentence restructuring converge on the same three fault lines: (1) Latinate stem shifts ("maintenance", "procedural", "inexplicably", "exemplary"), (2) prepositional integrity in relative clauses and "-ing" frames ("by which", never *"by that"*; "with a view to fostering", never *"with a view to foster"*), and (3) coordinated inversion, voice, and possessive alignment in 3–8 word transformations.',
          'Run a three-pass check on every completed sentence: verify stem spelling, verify that every fronted preposition governs "which/whom" (not "that/who"), and verify that inverted openers ("On no account", "Much as", "Compelling though") match their clause type.',
        ],
        examples: [
          {
            english: 'The panel examined the criteria by which rival bids had been weighted.',
            wrong: 'The panel examined the criteria by that rival bids had been weighted.',
            note: 'Fronted preposition "by" blocks "that"; only "which" is grammatical.',
          },
          {
            english: 'Routine maintenance of the archival vaults takes place in August.',
            wrong: 'Routine maintainance of the archival vaults takes place in August.',
            note: 'Check internal "-ten-" shift on "-ain" nouns ("maintenance", "sustenance").',
          },
        ],
        pitfallNote:
          'In key word transformations, test the finished bridge by reading contextLeadIn + your answer + contextEnding aloud as a single continuous sentence to catch missing prepositions, articles, or plural agreement.',
      },
    ],
    exerciseGroups: [
      {
        id: '64.1',
        type: 'gap_fill',
        title: 'Integrated C2 Open Cloze (1 Word Each)',
        instructions: 'Fill each blank with ONE single grammatical word that accurately completes the C2 structure.',
        items: [
          {
            id: 'c2-12-1',
            prompt:
              'The consortium drafted a revenue-sharing formula {{blank}} smaller coastal municipalities receive guaranteed minimum grants.',
            hintWord: '(1 word)',
            acceptedAnswers: ['whereby'],
            explanation:
              '"Whereby" (= by/through which) links the noun "formula" to the operational mechanism in the following clause.',
            studySectionRef: 'A',
          },
          {
            id: 'c2-12-2',
            prompt:
              'The restoration delivered a faithful, {{blank}} noticeably brighter, rendering of the sixteenth-century frescoes.',
            hintWord: '(1 word)',
            acceptedAnswers: ['albeit'],
            explanation:
              '"Albeit" introduces the reduced parenthetical adjectival phrase "noticeably brighter".',
            studySectionRef: 'A',
          },
          {
            id: 'c2-12-3',
            prompt:
              'Six senior actuaries reviewed the mortality tables, none of {{blank}} detected any methodological flaw.',
            hintWord: '(1 word)',
            acceptedAnswers: ['whom'],
            explanation:
              'In a non-defining partitive relative referring to people ("actuaries"), "none of" requires "whom".',
            studySectionRef: 'A',
          },
          {
            id: 'c2-12-4',
            prompt:
              'The regulator intervened solely {{blank}} the wake of three consecutive liquidity breaches.',
            hintWord: '(1 word)',
            acceptedAnswers: ['in'],
            explanation:
              '"In the wake of" is the fixed complex preposition denoting immediate aftermath.',
            studySectionRef: 'A',
          },
        ],
      },
      {
        id: '64.2',
        type: 'error_correction',
        title: 'Integrated Subtle Proof-Reading',
        instructions:
          'Decide whether each sentence is correct ("OK") or contains a subtle morphological, prepositional, or syntactic error. If erroneous, enter the corrected span or full corrected sentence.',
        items: [
          {
            id: 'c2-12-5',
            prompt:
              'Ambitious though the decarbonisation timetable appeared, all six signatories met the interim threshold.',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation:
              'Fronted adjective + "though" + subject + verb is accurately structured for formal concession.',
            studySectionRef: 'A',
          },
          {
            id: 'c2-12-6',
            prompt:
              'Routine maintainance of the archival vaults is scheduled during the August recess.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'maintenance',
              'Routine maintenance of the archival vaults is scheduled during the August recess.',
            ],
            explanation:
              '"Maintain" undergoes an internal vowel shift to "maintenance" (never *"maintainance"*).',
            studySectionRef: 'B',
          },
          {
            id: 'c2-12-7',
            prompt:
              'The panel examined the criteria by that rival bids had been weighted and scored.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'by which',
              'which',
              'The panel examined the criteria by which rival bids had been weighted and scored.',
            ],
            explanation:
              'Pied-piped prepositions cannot precede "that"; replace "by that" with "by which".',
            studySectionRef: 'B',
          },
          {
            id: 'c2-12-8',
            prompt:
              'The foundation endowed three fellowships with a view to foster interdisciplinary research on urban heat.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'to fostering',
              'with a view to fostering',
              'fostering',
              'The foundation endowed three fellowships with a view to fostering interdisciplinary research on urban heat.',
            ],
            explanation:
              'The prepositional "to" in "with a view to" requires the "-ing" gerund "fostering", not the bare infinitive "foster".',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '64.3',
        type: 'key_word_transformation',
        title: 'Mastery Multi-Shift Restructuring',
        instructions:
          'Complete the second sentence so that it has a similar meaning to the first sentence, using 3 to 8 words including the word given.',
        items: [
          {
            id: 'c2-12-9',
            prompt:
              'Although I sympathise with the residents’ frustration, I cannot authorise an unbudgeted subsidy.',
            contextLeadIn: 'Much ',
            contextEnding: ', I cannot authorise an unbudgeted subsidy.',
            keyWord: 'FRUSTRATION',
            minWords: 7,
            maxWords: 7,
            acceptedAnswers: ["as I sympathise with the residents' frustration"],
            partialMatchClauses: [
              ['as i sympathise'],
              ["the residents' frustration"],
            ],
            explanation:
              'Concessive "Much as" combines smoothly with the attitudinal verb "sympathise" and the preserved possessive noun phrase.',
            studySectionRef: 'A',
          },
          {
            id: 'c2-12-10',
            prompt:
              'The inquiry could not establish how far the regional director knew about the falsified ledgers.',
            contextLeadIn: 'The inquiry could not establish the ',
            contextEnding: ' knowledge of the falsified ledgers.',
            keyWord: 'WHICH',
            minWords: 7,
            maxWords: 7,
            acceptedAnswers: ['{extent|degree} to which the regional director had'],
            partialMatchClauses: [
              ['extent to which', 'degree to which'],
              ['the regional director had'],
            ],
            explanation:
              'Pairs pied-piped "extent/degree to which" with nominalisation of "knew about" into "had knowledge of".',
            studySectionRef: 'B',
          },
          {
            id: 'c2-12-11',
            prompt:
              'The museum must never lend fragile parchment codices to unaccredited venues.',
            contextLeadIn: 'On no account ',
            contextEnding: ' to unaccredited venues.',
            keyWord: 'LENT',
            minWords: 6,
            maxWords: 7,
            acceptedAnswers: [
              '{must|should} fragile parchment codices be lent',
              'are fragile parchment codices to be lent',
            ],
            partialMatchClauses: [
              ['must fragile parchment codices', 'should fragile parchment codices', 'are fragile parchment codices'],
              ['be lent', 'to be lent'],
            ],
            explanation:
              'Combines fronted negative inversion ("On no account must...") with a shift from active "lend" to passive "be lent".',
            studySectionRef: 'B',
          },
          {
            id: 'c2-12-12',
            prompt:
              'No matter how compelling the defence counsel’s closing speech was, the jury remained unconvinced.',
            contextLeadIn: 'Compelling ',
            contextEnding: ', the jury remained unconvinced.',
            keyWord: 'SPEECH',
            minWords: 7,
            maxWords: 7,
            acceptedAnswers: ["{though|as} the defence counsel's closing speech was"],
            partialMatchClauses: [
              ['though the defence', 'as the defence'],
              ['closing speech was'],
            ],
            explanation:
              'Transforms "No matter how + Adj" into fronted predicative concession ("Compelling though/as ... was").',
            studySectionRef: 'B',
          },
        ],
      },
    ],
  },
];
