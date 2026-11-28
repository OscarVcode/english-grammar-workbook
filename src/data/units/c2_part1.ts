import type { WorkbookUnit } from '../../types/workbook';

export const C2_PART1_UNITS: WorkbookUnit[] = [
  // =========================================================================
  // UNIT 53: Modal Idioms: may well, might as well & can't help but
  // =========================================================================
  {
    id: 'c2-01',
    unitNumber: 53,
    level: 'C2',
    category: 'Modal Nuance & Rhetorical Syntax',
    title: 'Modal Idioms: may well, might as well & can\'t help but',
    subtitle:
      'Distinguishing concessive epistemic probability, pragmatic resignation, and inescapable compulsion',
    estimatedMinutes: 12,
    studySections: [
      {
        id: 'A',
        title: 'Epistemic Likelihood & Concession: may well and might well',
        explanation: [
          'Adding "well" after epistemic "may" or "might" shifts the meaning from mere open possibility (50/50) to strong likelihood ("it is quite probable that..."). "Might well" is marginally more tentative than "may well", yet both convey confident assessment rather than doubt.',
          'In argumentative and academic prose, "you / one / critics may well + verb of inquiry or speech" (e.g. "may well ask", "may well wonder", "may well argue") concedes the validity of an interlocutor\'s objection before advancing a counter-claim.',
        ],
        examples: [
          {
            english:
              'Given the sustained contraction in manufacturing output, interest rates may well be cut before autumn.',
            note: 'Strong epistemic probability ("it is very likely that...").',
            wrong:
              'Given the sustained contraction in manufacturing output, interest rates might as well be cut before autumn.',
          },
          {
            english:
              'Observers may well question why the audit was withheld, yet the revised figures are corroborated by external reviewers.',
            note: 'Concessive "may well" grants a reasonable point prior to a "yet"-clause.',
          },
          {
            english:
              'The manuscript might well have perished in the 1742 fire had an assistant not removed it days earlier.',
            note: 'Past epistemic counterfactual ("might well have + past participle").',
          },
        ],
        comparisonTable: {
          headers: ['Modal Form', 'Epistemic / Pragmatic Force'],
          rows: [
            ['may / might + inf', 'Open possibility; neutral uncertainty'],
            ['may well / might well + inf', 'Strong probability or valid rhetorical concession'],
            ['may well / might well have + -ed', 'Strong likelihood regarding a past event or counterfactual outcome'],
            ['you may well ask / wonder', 'Formal acknowledgement that a question or objection is justified'],
          ],
        },
        pitfallNote:
          'Do not substitute "very" for "well", and never move "well" to the end of the verb phrase: "It may happen well" alters the adverb to manner ("occur smoothly") instead of probability.',
      },
      {
        id: 'B',
        title: 'Resignation & Futility: may as well and might (just) as well',
        explanation: [
          '"May (just) as well" and "might (just) as well" do not express probability; they express pragmatic resignation—choosing a course of action simply because no preferable alternative remains, or because doing otherwise makes no practical difference.',
          'With past reference ("might as well have + past participle") or ironic comparisons, the idiom highlights complete futility ("You might just as well have addressed an empty chamber"). "Might (just) as well" is far more frequent than "may as well" in contemporary usage.',
        ],
        examples: [
          {
            english:
              'Since the overnight sleeper has been cancelled, we might just as well stay at the station hotel.',
            note: 'Reluctant acceptance of the only viable option.',
            wrong:
              'Since the overnight sleeper has been cancelled, we might just as well to stay at the station hotel.',
          },
          {
            english:
              'Drafting a third memorandum was pointless; they might as well have shouted into a gale.',
            note: 'Ironic past comparison indicating complete futility.',
          },
        ],
        pitfallNote:
          'Never confuse "might (just) as well" (indifferent fallback, no urgency) with "had better" (urgent warning carrying an implicit negative consequence). Also ensure "as well" is followed by a bare infinitive, never a "to"-infinitive.',
      },
      {
        id: 'C',
        title: 'Inescapable Compulsion: can\'t help -ing, can\'t help but & cannot but',
        explanation: [
          'Three closely related idioms express inability to resist an impulse, emotion, or logical conclusion, arranged along a clear register cline:',
          '1. "can\'t / couldn\'t help + -ing" (neutral, everyday: "I couldn\'t help noticing"). 2. "can\'t / couldn\'t help but + bare infinitive" (emphatic, slightly rhetorical: "One can\'t help but admire"). 3. "cannot / could not but + bare infinitive" (elevated academic or literary prose, omitting "help": "The court cannot but uphold the precedent").',
        ],
        examples: [
          {
            english:
              'Analysts cannot help but detect a marked divergence between the two fiscal forecasts.',
            wrong:
              'Analysts cannot help but detecting a marked divergence between the two fiscal forecasts.',
            note: '"But" introduces a bare infinitive ("detect"), never an "-ing" participle.',
          },
          {
            english:
              'Confronted with such unambiguous archival proof, the panel could not but revise its initial verdict.',
            note: 'Formal literary/legal "could not but + bare infinitive" omits "help".',
          },
        ],
        comparisonTable: {
          headers: ['Pattern', 'Complementation & Register'],
          rows: [
            ["can't / couldn't help + -ing", 'Gerund-participle (-ing); neutral register'],
            ["can't / couldn't help but + inf", 'Bare infinitive; emphatic / rhetorical'],
            ['cannot / could not but + inf', 'Bare infinitive (no "help"); high formal / academic'],
          ],
        },
        pitfallNote:
          'Never blend the patterns into *"can\'t help but admiring"* or *"cannot help to admire"*. Keep "help + -ing" strictly separate from "(help) but + bare infinitive".',
      },
    ],
    exerciseGroups: [
      {
        id: '53.1',
        type: 'multiple_choice',
        title: 'Modal Idioms in Academic & Formal Contexts',
        instructions: 'Choose the option that accurately conveys the intended pragmatic nuance and grammatical pattern.',
        items: [
          {
            id: 'c2-01-1',
            prompt:
              'With sovereign borrowing costs rising relentlessly, several regional banks {{blank}} require emergency liquidity before winter.',
            options: ['may well', 'might just as well', 'cannot but', 'had better to'],
            acceptedAnswers: ['may well'],
            explanation:
              '"May well" expresses strong epistemic probability grounded in economic evidence; "might just as well" would illogically signal indifferent resignation.',
            studySectionRef: 'A',
          },
          {
            id: 'c2-01-2',
            prompt:
              'Since every overland pass has been closed by rockfalls, the expedition {{blank}} remain at base camp until Monday.',
            options: ['may well to', 'might just as well', 'cannot help', 'could not but to'],
            acceptedAnswers: ['might just as well'],
            explanation:
              '"Might just as well + bare infinitive" conveys pragmatic resignation when no preferable alternative exists.',
            studySectionRef: 'B',
          },
          {
            id: 'c2-01-3',
            prompt:
              'Reviewing the unredacted minutes, any scrupulous jurist {{blank}} conclude that procedural safeguards were bypassed.',
            options: [
              'cannot but',
              "can't help concluding",
              'might as well to',
              'may well concluded',
            ],
            acceptedAnswers: ['cannot but'],
            explanation:
              '"Cannot but + bare infinitive" ("conclude") is the formal, elevated expression for inescapable intellectual compulsion.',
            studySectionRef: 'C',
          },
          {
            id: 'c2-01-4',
            prompt:
              'You {{blank}} why the ministry delayed publication, yet the raw census datasets remain completely intact.',
            options: ['might just as well ask', 'may well ask', 'cannot help asking', 'might well to ask'],
            acceptedAnswers: ['may well ask'],
            explanation:
              '"You may well ask..." is a fixed rhetorical concession acknowledging that a critic\'s question is entirely justified.',
            studySectionRef: 'A',
          },
        ],
      },
      {
        id: '53.2',
        type: 'error_correction',
        title: 'Diagnostic Editing: Modal Idioms',
        instructions:
          'Decide whether each sentence is grammatically accurate ("OK") or contains an error. If erroneous, enter the corrected span or the full corrected sentence.',
        items: [
          {
            id: 'c2-01-5',
            prompt:
              'Faced with overwhelming forensic evidence, the tribunal could not but dismiss the appeal.',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation:
              '"Could not but + bare infinitive (dismiss)" is an accurate, formal C2 structure expressing inescapable necessity.',
            studySectionRef: 'C',
          },
          {
            id: 'c2-01-6',
            prompt:
              'Even seasoned architectural historians cannot help but marvelling at the acoustics of the rotunda.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'cannot help but marvel',
              'cannot help marvelling',
              "can't help but marvel",
              "can't help marvelling",
              'Even seasoned architectural historians cannot help but marvel at the acoustics of the rotunda.',
              'Even seasoned architectural historians cannot help marvelling at the acoustics of the rotunda.',
            ],
            explanation:
              '"Cannot help but" governs a bare infinitive ("marvel"), whereas "cannot help" without "but" governs an "-ing" participle ("marvelling").',
            studySectionRef: 'C',
          },
          {
            id: 'c2-01-7',
            prompt:
              'With the keynote speaker stranded in Frankfurt, we might just as well to adjourn the morning session.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'might just as well adjourn',
              'might as well adjourn',
              'With the keynote speaker stranded in Frankfurt, we might just as well adjourn the morning session.',
              'With the keynote speaker stranded in Frankfurt, we might as well adjourn the morning session.',
            ],
            explanation:
              '"Might (just) as well" is followed by a bare infinitive ("adjourn"), never a "to"-infinitive.',
            studySectionRef: 'B',
          },
          {
            id: 'c2-01-8',
            prompt:
              'Given how sparsely attended the consultation was, the council might very well reconsidering its outreach strategy.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'might well reconsider',
              'may well reconsider',
              'Given how sparsely attended the consultation was, the council might well reconsider its outreach strategy.',
              'Given how sparsely attended the consultation was, the council may well reconsider its outreach strategy.',
            ],
            explanation:
              'Epistemic "might well" takes a bare infinitive ("reconsider") and does not insert "very" before "well" in this modal idiom.',
            studySectionRef: 'A',
          },
        ],
      },
      {
        id: '53.3',
        type: 'key_word_transformation',
        title: 'Key Word Transformations',
        instructions:
          'Complete the second sentence so that it has a similar meaning to the first, using 3 to 8 words including the word given.',
        items: [
          {
            id: 'c2-01-9',
            prompt:
              'It is quite likely that the regulator will tighten capital requirements before the end of the quarter.',
            contextLeadIn: 'Capital requirements ',
            contextEnding: ' by the regulator before the end of the quarter.',
            keyWord: 'WELL',
            minWords: 3,
            maxWords: 5,
            acceptedAnswers: ['may well be tightened', 'might well be tightened'],
            partialMatchClauses: [
              ['may well', 'might well'],
              ['be tightened'],
            ],
            explanation:
              'Passive epistemic "may/might well be tightened" renders strong probability in a formal passive frame.',
            studySectionRef: 'A',
          },
          {
            id: 'c2-01-10',
            prompt:
              'Since the archive closes in ten minutes, there is no point in starting a new search.',
            contextLeadIn: 'Since the archive closes in ten minutes, we ',
            contextEnding: ' for the day.',
            keyWord: 'AS',
            minWords: 4,
            maxWords: 6,
            acceptedAnswers: [
              'might (just) as well leave',
              'may (just) as well leave',
              'might (just) as well pack up',
              'may (just) as well pack up',
            ],
            partialMatchClauses: [
              ['might as well', 'might just as well', 'may as well', 'may just as well'],
              ['well leave', 'well pack up'],
            ],
            explanation:
              '"Might (just) as well" conveys reluctant acceptance when no better alternative remains.',
            studySectionRef: 'B',
          },
          {
            id: 'c2-01-11',
            prompt:
              'Anyone reading the correspondence is forced to admire the diplomat’s restraint.',
            contextLeadIn: 'Reading the correspondence, one ',
            contextEnding: ' the diplomat’s restraint.',
            keyWord: 'BUT',
            minWords: 3,
            maxWords: 5,
            acceptedAnswers: [
              "can't help but admire",
              'cannot help but admire',
              'cannot but admire',
            ],
            partialMatchClauses: [
              ["can't help but", 'cannot help but', 'cannot but'],
              ['but admire'],
            ],
            explanation:
              '"Cannot (help) but + bare infinitive" expresses irresistible intellectual or emotional compulsion.',
            studySectionRef: 'C',
          },
          {
            id: 'c2-01-12',
            prompt:
              'Trying to persuade the subcommittee was completely futile once the chair had made up her mind.',
            contextLeadIn: 'Once the chair had made up her mind, we ',
            contextEnding: ' to a brick wall.',
            keyWord: 'TALKED',
            minWords: 5,
            maxWords: 7,
            acceptedAnswers: [
              'might (just) as well have talked',
              'may (just) as well have talked',
            ],
            partialMatchClauses: [
              ['might as well', 'might just as well', 'may as well', 'may just as well'],
              ['have talked'],
            ],
            explanation:
              '"Might (just) as well have + past participle" expresses ironic futility regarding a past action.',
            studySectionRef: 'B',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // UNIT 54: Characteristic will / would & Future-in-the-Past
  // =========================================================================
  {
    id: 'c2-02',
    unitNumber: 54,
    level: 'C2',
    category: 'Modal Nuance & Rhetorical Syntax',
    title: 'Characteristic will / would & Future-in-the-Past',
    subtitle:
      'Expressing typicality, past refusal, unfulfilled arrangements, and imminent past events',
    estimatedMinutes: 13,
    studySections: [
      {
        id: 'A',
        title: 'Typicality, Stubborn Persistence & Refusal: will and would',
        explanation: [
          'Beyond future reference and hypothetical conditionals, "will" (present) and "would" (past) denote predictable, characteristic behaviour ("Boys will be boys"; "On rainy afternoons she would sketch by the skylight").',
          'When pronounced with heavy stress and left uncontracted ("He WILL leave the microscope uncovered"), they convey irritation or fondness at stubborn persistence. In negative form, "won\'t" and "wouldn\'t" express active refusal—frequently extended to inanimate objects ("The rusted bolt simply wouldn\'t turn").',
          'Unlike "used to", habitual "would" is strictly limited to dynamic repeated actions and cannot combine with past stative verbs such as "live", "own", "know", or "resemble".',
        ],
        examples: [
          {
            english:
              'He will insist on annotating archival margins in ink, despite the conservator\'s objections.',
            note: 'Uncontracted "will" marks exasperating characteristic insistence in the present.',
          },
          {
            english:
              'We warmed the glass stopper for ten minutes, yet it simply wouldn\'t budge.',
            note: 'Inanimate refusal in the past; "used to" cannot substitute for "wouldn\'t" here.',
          },
          {
            english:
              'Throughout the 1980s, the consortium used to own three shipyards along the estuary.',
            wrong:
              'Throughout the 1980s, the consortium would own three shipyards along the estuary.',
            note: '"Would" cannot introduce past states such as ownership or residence.',
          },
        ],
        comparisonTable: {
          headers: ['Modal / Aspect Form', 'Pragmatic Meaning & Constraint'],
          rows: [
            ['will / would + inf (unstressed)', 'Predictable tendency or dynamic repeated action'],
            ['WILL / WOULD + inf (stressed, uncontracted)', 'Stubborn habit, often conveying speaker exasperation'],
            ["won't / wouldn't + inf", 'Deliberate human or inanimate refusal'],
            ['used to + inf', 'Past states or neutral habits without emotional charge'],
          ],
        },
        pitfallNote:
          'Never contract "will" or "would" when conveying emphatic irritation ("He\'ll leave the gate open" sounds like a neutral prediction, whereas uncontracted "He WILL leave the gate open" expresses annoyance).',
      },
      {
        id: 'B',
        title: 'Destiny vs Frustrated Plans: was / were to + inf & was / were to have + -ed',
        explanation: [
          'In formal narrative, biography, and journalism, "was / were to + infinitive" denotes either a scheduled past arrangement or retrospective destiny ("That brief correspondence was to reshape modern linguistics").',
          'By contrast, "was / were to have + past participle" specifically encodes a scheduled plan or official expectation that was subsequently cancelled or thwarted ("The treaty was to have been signed in Lisbon, yet a diplomatic walkout intervened").',
        ],
        examples: [
          {
            english:
              'Little did the junior surveyor suspect that she was later to oversee the entire ministry.',
            note: 'Retrospective destiny that actually occurred.',
          },
          {
            english:
              'The retrospective exhibition was to have opened in April, only for customs disputes to delay the shipment.',
            wrong:
              'The retrospective exhibition was to open in April, only for customs disputes to delay the shipment.',
            note: 'Formal C2 precision uses "was to have + past participle" to signal an unfulfilled arrangement.',
          },
        ],
        pitfallNote:
          'Watch passive voice inside unfulfilled plans: "was to have been signed" requires both "have" and "been" before the past participle.',
      },
      {
        id: 'C',
        title: 'Imminence in the Past: on the verge / brink / point of & about to',
        explanation: [
          'To capture events hovering on the threshold of occurrence in the past, formal English deploys graded prepositional frames: "was / were about to + inf" (neutral imminence), "was / were on the point of + -ing" (the exact moment before action, often interrupted by "when"), "on the verge of + -ing / NP" (dramatic threshold), and "on the brink of + NP / -ing" (usually crisis, collapse, or major breakthrough).',
        ],
        examples: [
          {
            english:
              'The board was on the point of dissolving the committee when a fresh donor stepped forward.',
            wrong:
              'The board was on the point to dissolve the committee when a fresh donor stepped forward.',
            note: '"On the point of" takes a gerund (-ing), never a "to"-infinitive.',
          },
          {
            english:
              'By mid-November, the regional currency stood on the brink of systemic collapse.',
            note: '"On the brink of + noun phrase" suits high-stakes crises.',
          },
        ],
        comparisonTable: {
          headers: ['Future-in-the-Past Frame', 'Register & Collocational Profile'],
          rows: [
            ['was / were about to + inf', 'General imminent action, neutral register'],
            ['was / were on the point of + -ing', 'Exact instant prior to action, often interrupted'],
            ['was / were on the verge of + -ing / NP', 'Dramatic threshold (discovery, tears, bankruptcy)'],
            ['was / were on the brink of + NP / -ing', 'High-stakes crisis or precipice (war, extinction, collapse)'],
          ],
        },
        pitfallNote:
          'Because "verge", "brink", and "point" end with the preposition "of", they must be followed by a noun phrase or "-ing" form—never an infinitive.',
      },
    ],
    exerciseGroups: [
      {
        id: '54.1',
        type: 'gap_fill',
        title: 'Typicality, Refusal & Future-in-the-Past',
        instructions: 'Complete each sentence with the exact modal or future-in-the-past expression indicated by the prompt.',
        items: [
          {
            id: 'c2-02-1',
            prompt:
              'We oiled the jammed shutter twice, yet the mechanism simply {{blank}} slide open.',
            hintWord: '(past inanimate refusal)',
            acceptedAnswers: ["wouldn't", 'would not'],
            explanation:
              '"Wouldn\'t / would not" expresses stubborn inanimate refusal in past narrative.',
            studySectionRef: 'A',
          },
          {
            id: 'c2-02-2',
            prompt:
              'The summit communiqué {{blank}} issued on Friday morning, had last-minute border disagreements not derailed the talks.',
            hintWord: '(unfulfilled plan / passive)',
            acceptedAnswers: ['was to have been'],
            explanation:
              '"Was to have been + past participle" marks an official passive arrangement that was thwarted.',
            studySectionRef: 'B',
          },
          {
            id: 'c2-02-3',
            prompt:
              'Despite repeated memos from compliance, he {{blank}} forward unencrypted spreadsheets to external contractors.',
            hintWord: '(present stubborn habit / uncontracted)',
            acceptedAnswers: ['will'],
            explanation:
              'Uncontracted "will" before the bare infinitive "forward" expresses exasperating persistence in a present habit.',
            studySectionRef: 'A',
          },
          {
            id: 'c2-02-4',
            prompt:
              'The glaciologist was on the {{blank}} publishing her findings when satellite telemetry revealed an even larger rift.',
            hintWord: '(exact moment before action)',
            acceptedAnswers: ['point of', 'verge of'],
            explanation:
              '"On the point of + -ing" (or "on the verge of + -ing") expresses an imminent action interrupted by a "when"-clause.',
            studySectionRef: 'C',
          },
        ],
      },
      {
        id: '54.2',
        type: 'error_correction',
        title: 'Diagnostic Editing: Modality & Past Imminence',
        instructions:
          'Decide whether each sentence is correct ("OK") or contains a grammatical error. If erroneous, enter the corrected span or the full corrected sentence.',
        items: [
          {
            id: 'c2-02-5',
            prompt:
              'Little did the apprentice realise that her sketchbooks were later to inspire an entire architectural movement.',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation:
              '"Were (later) to + infinitive" accurately conveys retrospective destiny that came to pass.',
            studySectionRef: 'B',
          },
          {
            id: 'c2-02-6',
            prompt:
              'Prior to the merger, the family firm would possess four printing presses in the old quarter.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'used to possess',
              'possessed',
              'Prior to the merger, the family firm used to possess four printing presses in the old quarter.',
              'Prior to the merger, the family firm possessed four printing presses in the old quarter.',
            ],
            explanation:
              'Habitual "would" cannot combine with stative verbs of possession such as "possess"; use "used to possess" or the past simple.',
            studySectionRef: 'A',
          },
          {
            id: 'c2-02-7',
            prompt:
              'The flagship opera was to stage in Vienna, though flooding in the pit forced a cancellation.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'was to have been staged',
              'The flagship opera was to have been staged in Vienna, though flooding in the pit forced a cancellation.',
            ],
            explanation:
              'An unfulfilled passive arrangement requires the perfect passive infinitive "was to have been staged" (not active "to stage").',
            studySectionRef: 'B',
          },
          {
            id: 'c2-02-8',
            prompt:
              'By dusk, the stranded mountaineers were on the brink to abandon their ascent.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'on the brink of abandoning',
              'on the verge of abandoning',
              'on the point of abandoning',
              'about to abandon',
              'By dusk, the stranded mountaineers were on the brink of abandoning their ascent.',
              'By dusk, the stranded mountaineers were on the verge of abandoning their ascent.',
            ],
            explanation:
              '"On the brink of" requires the preposition "of" plus an "-ing" form ("abandoning"), never a "to"-infinitive.',
            studySectionRef: 'C',
          },
        ],
      },
      {
        id: '54.3',
        type: 'key_word_transformation',
        title: 'Key Word Transformations',
        instructions:
          'Complete the second sentence so that it has a similar meaning to the first, using 3 to 8 words including the word given.',
        items: [
          {
            id: 'c2-02-9',
            prompt:
              'Even after repeated servicing, the antique clock refused to chime on the hour.',
            contextLeadIn: 'Even after repeated servicing, the antique clock ',
            contextEnding: ' on the hour.',
            keyWord: 'WOULD',
            minWords: 3,
            maxWords: 5,
            acceptedAnswers: ['simply would not chime', 'just would not chime', 'would not chime'],
            partialMatchClauses: [
              ['would not', 'simply would not', 'just would not'],
              ['not chime'],
            ],
            explanation:
              'Uncontracted "would not" (required here to preserve the exact key word) conveys inanimate past refusal.',
            studySectionRef: 'A',
          },
          {
            id: 'c2-02-10',
            prompt:
              'The organisers had scheduled the symposium for October, but travel restrictions forced its cancellation.',
            contextLeadIn: 'The symposium ',
            contextEnding: ' in October, but travel restrictions forced its cancellation.',
            keyWord: 'HELD',
            minWords: 4,
            maxWords: 6,
            acceptedAnswers: ['was to have been held'],
            partialMatchClauses: [
              ['was to have'],
              ['been held'],
            ],
            explanation:
              '"Was to have been held" expresses a formally scheduled passive event that failed to occur.',
            studySectionRef: 'B',
          },
          {
            id: 'c2-02-11',
            prompt:
              'The currency was about to collapse when the central bank announced an emergency intervention.',
            contextLeadIn: 'The currency was ',
            contextEnding: ' when the central bank announced an emergency intervention.',
            keyWord: 'VERGE',
            minWords: 4,
            maxWords: 6,
            acceptedAnswers: ['on the verge of collapsing', 'on the verge of collapse'],
            partialMatchClauses: [
              ['on the verge'],
              ['of collapsing', 'of collapse'],
            ],
            explanation:
              '"On the verge of + -ing / noun" captures dramatic past imminence.',
            studySectionRef: 'C',
          },
          {
            id: 'c2-02-12',
            prompt:
              'It annoys me that my neighbour consistently leaves his recycling bins blocking the driveway.',
            contextLeadIn: 'My neighbour ',
            contextEnding: ' his recycling bins blocking the driveway.',
            keyWord: 'WILL',
            minWords: 3,
            maxWords: 5,
            acceptedAnswers: ['will insist on leaving', 'will keep leaving'],
            partialMatchClauses: [
              ['will insist', 'will keep'],
              ['on leaving', 'leaving'],
            ],
            explanation:
              'Stressed "will" combined with "insist on / keep + -ing" foregrounds exasperation at an ingrained habit.',
            studySectionRef: 'A',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // UNIT 55: Rhetorical Fronting & Such / So Inversion
  // =========================================================================
  {
    id: 'c2-03',
    unitNumber: 55,
    level: 'C2',
    category: 'Modal Nuance & Rhetorical Syntax',
    title: 'Rhetorical Fronting & Such / So Inversion',
    subtitle:
      'Elevating prose through fronted so/such result clauses, predicative adjectives, and participle fronting',
    estimatedMinutes: 13,
    studySections: [
      {
        id: 'A',
        title: 'Degree & Result Inversion: So + adj/adv ... that & Such + be ... that',
        explanation: [
          'To heighten dramatic or analytical emphasis in formal prose, a degree phrase with "so" or "such" can be fronted to clause-initial position, triggering subject–verb inversion before the "that"-result clause.',
          'With "so", the pattern is "So + adjective / adverb + auxiliary (or be) + subject (+ main verb) + that...". With "such", the pattern is "Such + be + noun phrase + that..." ("Such was the impact of the decree that...", "Such were the delays that..."). Note that "be" agrees in number with the post-verbal noun phrase.',
        ],
        examples: [
          {
            english:
              'So steep was the ascent that even seasoned alpine guides paused every twenty minutes.',
            wrong:
              'So steep the ascent was that even seasoned alpine guides paused every twenty minutes.',
            note: 'Fronted "So + adjective" requires inversion ("was the ascent").',
          },
          {
            english:
              'Such was the force of the tremor that subterranean water mains ruptured across three districts.',
            note: '"Such + be + noun phrase + that-clause" requires no indefinite article before "force" here.',
          },
          {
            english:
              'So persuasively did counsel argue the precedent that the appellate bench reserved judgement.',
            note: 'Fronted "So + adverb" triggers "did + subject + bare infinitive".',
          },
        ],
        comparisonTable: {
          headers: ['Neutral Clause', 'Fronted Inverted Pattern'],
          rows: [
            ['The glare was so intense that drivers slowed.', 'So intense was the glare that drivers slowed.'],
            ['The impact was such that markets froze.', 'Such was the impact that markets froze.'],
            ['The discrepancies were such that an audit followed.', 'Such were the discrepancies that an audit followed.'],
            ['She spoke so lucidly that dissent vanished.', 'So lucidly did she speak that dissent vanished.'],
          ],
        },
        pitfallNote:
          'Avoid inserting "a/an" in "Such was + NP" (*"Such was a shock that..."* is non-standard; use "Such was the shock that..." or "So great a shock was it that..."). Also check plural agreement: "Such were the repercussions...".',
      },
      {
        id: 'B',
        title: 'Predicative Adjective & Concessive Fronting',
        explanation: [
          'Academic and critical prose frequently fronts evaluative adjectives or comparatives followed by "be" and the subject ("Particularly noteworthy is the absence of...", "Equally compelling are the archival ledgers", "Far more troubling is the rate of attrition"). This links smoothly to the preceding sentence while placing heavy new information in end-focus.',
          'In concessive clauses, an adjective, adverb, or bare noun may also be fronted before "as" or "though" ("Implausible though it may seem", "Much as I respect her judgement", "Scientist though he is"). Unlike "so/such" fronting, concessive "as/though" fronting keeps normal subject–verb order.',
        ],
        examples: [
          {
            english:
              'Especially revealing is the correspondence between the two ministers prior to the vote.',
            note: 'Evaluative adjective fronting inverts "is" and the long noun-phrase subject.',
          },
          {
            english:
              'Improbable though it may appear, the manuscript survived three centuries in an attic trunk.',
            wrong:
              'Improbable though may it appear, the manuscript survived three centuries in an attic trunk.',
            note: 'Concessive "adjective + though/as + S + V" does NOT invert the subject and auxiliary.',
          },
        ],
        pitfallNote:
          'Keep inversion patterns strictly distinct: "So/Such..." and "Especially noteworthy is..." invert verb and subject, whereas concessive "Adj + as/though + S + V" preserves standard subject–verb word order.',
      },
      {
        id: 'C',
        title: 'Participle & Locative Fronting',
        explanation: [
          'In descriptive and institutional writing, a present or past participle phrase (or a prepositional place phrase) may be fronted for vividness or cohesion, inverting the full subject and a verb of position or movement ("Standing beside the dais was the chancellor"; "Buried beneath three metres of silt lay an intact mosaic"; "Attached to this notice are the revised terms").',
          'This inversion is blocked whenever the subject is a personal pronoun ("Beside the dais she stood", never *"Standing beside the dais was she"*).',
        ],
        examples: [
          {
            english:
              'Enclosed within the leather portfolio were seventeen uncatalogued watercolours.',
            wrong:
              'Enclosed within the leather portfolio was seventeen uncatalogued watercolours.',
            note: 'Verb agreement follows the post-verbal subject ("seventeen watercolours" -> "were").',
          },
          {
            english:
              'At the heart of the dispute lies an unresolved ambiguity in the 1994 statute.',
            note: 'Locative fronting with "lie" + indefinite singular noun phrase.',
          },
        ],
        pitfallNote:
          'Always check subject–verb agreement with the post-verbal noun phrase ("Attached to the report ARE three tables", not *"IS"*), and never invert if the subject is a personal pronoun.',
      },
    ],
    exerciseGroups: [
      {
        id: '55.1',
        type: 'multiple_choice',
        title: 'Fronting & Inversion Patterns',
        instructions: 'Select the option that completes each rhetorical structure accurately.',
        items: [
          {
            id: 'c2-03-1',
            prompt:
              '{{blank}} the velocity of the landslide that emergency crews could not reach the valley until dawn.',
            options: ['Such was', 'So was', 'Such were', 'So great was it'],
            acceptedAnswers: ['Such was'],
            explanation:
              '"Such + was + singular noun phrase (the velocity)" introduces a fronted result structure before a "that"-clause.',
            studySectionRef: 'A',
          },
          {
            id: 'c2-03-2',
            prompt:
              '{{blank}}, the interim findings highlight an urgent need for longitudinal follow-up.',
            options: [
              'Tentative though they may be',
              'Tentative though may they be',
              'As tentative may they be',
              'Though tentative they may be',
            ],
            acceptedAnswers: ['Tentative though they may be'],
            explanation:
              'Concessive fronting follows the pattern "Adjective + though/as + subject + verb" without inverting "they" and "may".',
            studySectionRef: 'B',
          },
          {
            id: 'c2-03-3',
            prompt:
              'Appended to the commissioners\' final report {{blank}} outlining alternative funding models.',
            options: [
              'are four technical annexes',
              'is four technical annexes',
              'four technical annexes are',
              'be four technical annexes',
            ],
            acceptedAnswers: ['are four technical annexes'],
            explanation:
              'Fronted past participle "Appended..." triggers verb–subject inversion, and "are" agrees with the plural post-verbal subject "four technical annexes".',
            studySectionRef: 'C',
          },
          {
            id: 'c2-03-4',
            prompt:
              'So meticulously {{blank}} the forged watermarks that even gallery curators were momentarily deceived.',
            options: [
              'had the counterfeiter replicated',
              'the counterfeiter had replicated',
              'replicated the counterfeiter',
              'did the counterfeiter replicated',
            ],
            acceptedAnswers: ['had the counterfeiter replicated'],
            explanation:
              'Fronted "So + adverb" triggers subject–auxiliary inversion ("had the counterfeiter replicated").',
            studySectionRef: 'A',
          },
        ],
      },
      {
        id: '55.2',
        type: 'gap_fill',
        title: 'Controlled Rhetorical Fronting',
        instructions: 'Complete each fronted sentence using the cue in brackets.',
        items: [
          {
            id: 'c2-03-5',
            prompt:
              'So {{blank}} the acoustics of the newly renovated hall that whispers on stage carried to the upper gallery.',
            hintWord: '(precise / be)',
            acceptedAnswers: ['precise were'],
            explanation:
              'Plural subject "the acoustics" requires plural "were": "So precise were the acoustics...".',
            studySectionRef: 'A',
          },
          {
            id: 'c2-03-6',
            prompt:
              'Particularly {{blank}} the disparity between urban and rural broadband speeds recorded in the census.',
            hintWord: '(striking / be)',
            acceptedAnswers: ['striking is'],
            explanation:
              'Fronted predicative adjective + singular "is" aligns with "the disparity".',
            studySectionRef: 'B',
          },
          {
            id: 'c2-03-7',
            prompt:
              '{{blank}} beneath layers of volcanic ash lay a remarkably preserved fresco of the harbour.',
            hintWord: '(bury)',
            acceptedAnswers: ['Buried'],
            explanation:
              'Fronted past participle "Buried" creates vivid locative inversion with "lay".',
            studySectionRef: 'C',
          },
          {
            id: 'c2-03-8',
            prompt:
              '{{blank}} the public outcry over the zoning bill that the municipality withdrew the proposal within forty-eight hours.',
            hintWord: '(such / be)',
            acceptedAnswers: ['Such was'],
            explanation:
              '"Such was + singular noun phrase (the public outcry)" introduces the fronted result clause.',
            studySectionRef: 'A',
          },
        ],
      },
      {
        id: '55.3',
        type: 'key_word_transformation',
        title: 'Key Word Transformations',
        instructions:
          'Complete the second sentence so that it has a similar meaning to the first, using 3 to 8 words including the word given.',
        items: [
          {
            id: 'c2-03-9',
            prompt:
              'The documentary had such a profound impact that lawmakers reopened the inquiry within a week.',
            contextLeadIn: 'Such ',
            contextEnding: ' that lawmakers reopened the inquiry within a week.',
            keyWord: 'IMPACT',
            minWords: 4,
            maxWords: 7,
            acceptedAnswers: [
              'was the impact of the documentary',
              "was the documentary's impact",
            ],
            partialMatchClauses: [
              ['was the impact', "was the documentary's"],
              ['of the documentary', 'impact'],
            ],
            explanation:
              '"Such was the impact of the documentary that..." fronts the nominal group with subject–verb inversion.',
            studySectionRef: 'A',
          },
          {
            id: 'c2-03-10',
            prompt:
              'The mountain pass was so treacherous that even seasoned guides turned back before noon.',
            contextLeadIn: 'So ',
            contextEnding: ' that even seasoned guides turned back before noon.',
            keyWord: 'TREACHEROUS',
            minWords: 4,
            maxWords: 6,
            acceptedAnswers: ['treacherous was the mountain pass'],
            partialMatchClauses: [
              ['treacherous was'],
              ['the mountain pass'],
            ],
            explanation:
              'Fronting "So treacherous" requires inverting "was" before "the mountain pass".',
            studySectionRef: 'A',
          },
          {
            id: 'c2-03-11',
            prompt:
              'Even though the hypothesis may appear eccentric, it accounts for every anomaly in the dataset.',
            contextLeadIn: 'Eccentric ',
            contextEnding: ', the hypothesis accounts for every anomaly in the dataset.',
            keyWord: 'THOUGH',
            minWords: 3,
            maxWords: 5,
            acceptedAnswers: [
              'though it may appear',
              'though it may seem',
              'though it appears',
            ],
            partialMatchClauses: [
              ['though it'],
              ['may appear', 'may seem', 'appears'],
            ],
            explanation:
              'Concessive adjective fronting ("Eccentric though it may appear") keeps standard subject–verb order.',
            studySectionRef: 'B',
          },
          {
            id: 'c2-03-12',
            prompt:
              'A cluster of marble pillars stood in the centre of the courtyard.',
            contextLeadIn: 'Standing in the centre of the courtyard ',
            contextEnding: ' marble pillars.',
            keyWord: 'CLUSTER',
            minWords: 3,
            maxWords: 5,
            acceptedAnswers: ['was a cluster of'],
            partialMatchClauses: [
              ['was a'],
              ['cluster of'],
            ],
            explanation:
              'Participle fronting ("Standing...") inverts singular "was" before "a cluster of marble pillars".',
            studySectionRef: 'C',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // UNIT 56: Verbal & Clausal Substitution
  // =========================================================================
  {
    id: 'c2-04',
    unitNumber: 56,
    level: 'C2',
    category: 'Cohesion & Academic Register',
    title: 'Verbal & Clausal Substitution',
    subtitle:
      'Avoiding repetition across formal discourse with do so, if so / if not, so it seems, and neither / nor',
    estimatedMinutes: 12,
    studySections: [
      {
        id: 'A',
        title: 'Verbal Substitution: do so, doing so & do it / that',
        explanation: [
          'In formal, legal, and academic writing, "do so" (together with "doing so", "done so", and "to do so") substitutes cleanly for a previously mentioned dynamic verb phrase and all its complements ("Applicants wishing to defer entry must do so in writing").',
          'By contrast, "do it" and "do that" are less formal and typically refer to a single concrete action or deliberate choice. Crucially, "do so" cannot substitute for stative verbs such as "know", "believe", "own", or "resemble": use the bare auxiliary instead ("She doubts the figures, and her colleagues do too", not *"...do so too"*).',
        ],
        examples: [
          {
            english:
              'The committee urged the agency to publish the raw data; having done so, the agency regained public trust.',
            note: '"Having done so" concisely replaces "having published the raw data".',
          },
          {
            english:
              'Dr Nair thoroughly understands the treaty\'s implications, as do her junior researchers.',
            wrong:
              'Dr Nair thoroughly understands the treaty\'s implications, as her junior researchers do so.',
            note: 'Stative verbs like "understand" cannot be replaced by "do so".',
          },
        ],
        comparisonTable: {
          headers: ['Substitute Form', 'Grammatical Scope & Register'],
          rows: [
            ['do so / doing so / done so', 'Formal substitution for dynamic action + object/adjuncts'],
            ['do it / do that', 'Neutral/informal reference to a specific bounded act'],
            ['auxiliary alone (do / did / does)', 'Required when substituting for stative or involuntary verbs'],
          ],
        },
        pitfallNote:
          'Never leave a direct object after "do so" (*"We wanted to revise the draft and did so it"* -> *"and did so"*), and never apply "do so" to stative predicates.',
      },
      {
        id: 'B',
        title: 'Clausal Substitution: if so, if not, so / not & so it seems',
        explanation: [
          '"If so" (= if that is true) and "if not" (= if that is not true / otherwise) replace an entire conditional clause without repeating the proposition. Similarly, verbs of cognition, belief, and reporting take clausal "so" or "not" ("I believe so", "It appears so", "I fear not").',
          'Watch negative polarity carefully: "think, believe, suppose, imagine, expect" commonly use transferred negation ("I don\'t think so", though "I think not" is formal), whereas "hope, fear, suspect, be afraid" NEVER allow *"don\'t ... so"*—they require affirmative verb + "not" ("I hope not", "I suspect not").',
          'Distinguish "It seems so" (confirming an earlier claim) from fronted "So it seems / So it appears / So I gather" (remarking that a fact appears to hold true based on evidence just heard).',
        ],
        examples: [
          {
            english:
              'Has the shipment cleared customs? If so, dispatch it immediately; if not, notify the broker.',
            note: '"If so" and "if not" neatly substitute for full affirmative and negative conditional clauses.',
          },
          {
            english:
              'Will the grant cover archival travel? — I fear not, given this year\'s budget ceiling.',
            wrong:
              'Will the grant cover archival travel? — I don\'t fear so, given this year\'s budget ceiling.',
            note: '"Fear" and "hope" take clausal "not", never *"don\'t ... so"*.',
          },
          {
            english:
              'The manuscript was misfiled for forty years. — So it appears, judging by the provenance stamp.',
            note: 'Fronted "So + subject + verb" expresses wry or evidence-based confirmation.',
          },
        ],
        comparisonTable: {
          headers: ['Verb Group', 'Negative Clausal Substitution'],
          rows: [
            ['think, suppose, imagine, expect', 'don\'t ... so (neutral) / ... not (formal: "I think not")'],
            ['hope, fear, suspect, be afraid', 'Affirmative verb + "not" ONLY ("I hope not", "I suspect not")'],
            ['know, doubt, be sure', 'Never takes clausal "so" (*"I know so"* -> "I know" / "I doubt it")'],
          ],
        },
        pitfallNote:
          'Never write *"I don\'t hope so"* or *"I know so"*. Use "I hope not" and "I know" (or "I believe so").',
      },
      {
        id: 'C',
        title: 'Inverted Polarity Echoes: So + aux + S & Neither / Nor + aux + S',
        explanation: [
          'To add a parallel affirmative subject without repeating the predicate, use "So + auxiliary + new subject" ("The first trial proved inconclusive, and so did the second"). For parallel negative statements, use "Neither / Nor + auxiliary + new subject" ("The minister did not concede the point, nor did the treasury spokesperson").',
          'Contrast this with non-inverted "So + same subject + auxiliary" ("You left the ledger unlocked." — "So I did!"), which expresses surprise or emphatic agreement regarding the same referent.',
        ],
        examples: [
          {
            english:
              'Neither can the regulator ignore the liquidity shortfall, nor can the board disclaim oversight.',
            wrong:
              'Neither the regulator can ignore the liquidity shortfall, nor the board can\'t disclaim oversight.',
            note: 'Both "neither" and "nor" trigger auxiliary–subject inversion and require a positive auxiliary.',
          },
          {
            english:
              '"The footnotes appear to be out of sequence." — "So they do! Let me renumber them."',
            note: 'Non-inverted "So + pronoun + auxiliary" confirms a newly noticed fact about the same subject.',
          },
        ],
        pitfallNote:
          'Never combine "neither" or "nor" with a negative verb (*"nor didn\'t he"*), and keep "So + S + aux" (same subject, confirmation) strictly distinct from "So + aux + S" (new subject, addition).',
      },
    ],
    exerciseGroups: [
      {
        id: '56.1',
        type: 'multiple_choice',
        title: 'Cohesive Substitution in Context',
        instructions: 'Choose the substitute expression that fits both grammar and register.',
        items: [
          {
            id: 'c2-04-1',
            prompt:
              'Signatories intending to withdraw from the accord must {{blank}} at least six months prior to the renewal date.',
            options: ['do so', 'do it', 'make so', 'so do'],
            acceptedAnswers: ['do so'],
            explanation:
              '"Do so" is the standard formal verbal substitute for a dynamic action ("withdraw from the accord") plus its complement.',
            studySectionRef: 'A',
          },
          {
            id: 'c2-04-2',
            prompt:
              '"Could the archaeological dig be postponed again due to heavy rains?" — "I {{blank}}; the trench walls are already unstable."',
            options: ['fear so', "don't fear not", 'know so', 'suspect it so'],
            acceptedAnswers: ['fear so'],
            explanation:
              '"I fear so" substitutes for an unwelcome affirmative clause ("that it could be postponed"). "Know" never takes clausal "so".',
            studySectionRef: 'B',
          },
          {
            id: 'c2-04-3',
            prompt:
              'The revised statute makes no provision for remote hearings; {{blank}} address the question of cross-border jurisdiction.',
            options: ['nor does it', 'nor it does', "neither doesn't it", 'so does it not'],
            acceptedAnswers: ['nor does it'],
            explanation:
              '"Nor" echoes a negative clause and triggers auxiliary–subject inversion with a positive auxiliary ("does it").',
            studySectionRef: 'C',
          },
          {
            id: 'c2-04-4',
            prompt:
              'Review whether the sample sizes meet the threshold; {{blank}}, proceed directly to regression analysis.',
            options: ['if so', 'if such', 'provided so', 'whether so'],
            acceptedAnswers: ['if so'],
            explanation:
              '"If so" concisely substitutes for "if they meet the threshold".',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '56.2',
        type: 'gap_fill',
        title: 'Precision Substitution Gap-Fill',
        instructions: 'Complete each dialogue or formal passage with the required substitute structure.',
        items: [
          {
            id: 'c2-04-5',
            prompt:
              'Those wishing to submit written testimony may {{blank}} through the parliamentary portal until Friday.',
            hintWord: '(verbal substitution)',
            acceptedAnswers: ['do so'],
            explanation:
              '"Do so" substitutes formally for "submit written testimony".',
            studySectionRef: 'A',
          },
          {
            id: 'c2-04-6',
            prompt:
              '"Do you think the appeal will overturn the original ruling?" — "I {{blank}}; the precedent is far too entrenched."',
            hintWord: '(hope / negative)',
            acceptedAnswers: ['hope not'],
            explanation:
              '"Hope" cannot take transferred negation (*"don\'t hope so"*); it requires "I hope not".',
            studySectionRef: 'B',
          },
          {
            id: 'c2-04-7',
            prompt:
              '"Look at the barometer—the pressure has plunged since noon." — "{{blank}}! We had better moor the launch at once."',
            hintWord: '(emphatic agreement / same subject)',
            acceptedAnswers: ['So it has'],
            explanation:
              'Non-inverted "So + subject pronoun (it) + auxiliary (has)" confirms a striking observation about the same referent.',
            studySectionRef: 'C',
          },
          {
            id: 'c2-04-8',
            prompt:
              'Ask the registrar whether the archive holds the 1923 ledger; {{blank}}, we shall need to consult the regional branch.',
            hintWord: '(negative conditional substitute)',
            acceptedAnswers: ['if not'],
            explanation:
              '"If not" substitutes for the negative conditional clause "if it does not hold the 1923 ledger".',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '56.3',
        type: 'error_correction',
        title: 'Diagnostic Editing: Substitution & Polarity',
        instructions:
          'Decide whether each sentence is accurate ("OK") or contains an error. If erroneous, enter the corrected span or the full corrected sentence.',
        items: [
          {
            id: 'c2-04-9',
            prompt:
              'The auditors recommended tightening internal controls, and having done so, the board restored investor confidence.',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation:
              '"Having done so" accurately substitutes for the dynamic action in the preceding clause.',
            studySectionRef: 'A',
          },
          {
            id: 'c2-04-10',
            prompt:
              'Will the austerity measures affect university research stipends? — I certainly don\'t hope so.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'certainly hope not',
              'hope not',
              'I certainly hope not.',
              'Will the austerity measures affect university research stipends? — I certainly hope not.',
            ],
            explanation:
              '"Hope" never permits transferred negation (*"don\'t hope so"*); it requires "hope not".',
            studySectionRef: 'B',
          },
          {
            id: 'c2-04-11',
            prompt:
              'Professor Lin deeply respects the classical canon, and her doctoral students do so too.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'do too',
              'do as well',
              'so do her doctoral students',
              'Professor Lin deeply respects the classical canon, and her doctoral students do too.',
              'Professor Lin deeply respects the classical canon, and so do her doctoral students.',
            ],
            explanation:
              '"Respect" is a stative verb and cannot be replaced by "do so"; use bare auxiliary "do (too)" or "so do her doctoral students".',
            studySectionRef: 'A',
          },
          {
            id: 'c2-04-12',
            prompt:
              'The preliminary draft did not resolve the boundary dispute, nor the amended protocol didn\'t clarify it.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'nor did the amended protocol',
              'nor did the amended protocol clarify it',
              'The preliminary draft did not resolve the boundary dispute, nor did the amended protocol clarify it.',
            ],
            explanation:
              '"Nor" requires auxiliary–subject inversion and a positive auxiliary ("nor did the amended protocol clarify it"), never a double negative.',
            studySectionRef: 'C',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // UNIT 57: Nominal & Verbal Ellipsis
  // =========================================================================
  {
    id: 'c2-05',
    unitNumber: 57,
    level: 'C2',
    category: 'Cohesion & Academic Register',
    title: 'Nominal & Verbal Ellipsis',
    subtitle:
      'Achieving concise elegance through auxiliary stranding, infinitival to-ellipsis, and nominal/comparative omission',
    estimatedMinutes: 13,
    studySections: [
      {
        id: 'A',
        title: 'Auxiliary Stranding & Post-Auxiliary Ellipsis',
        explanation: [
          'English avoids repeating a lexical verb phrase by deleting everything after the first finite auxiliary or modal ("Many assumed the bridge would withstand the surge, yet it didn\'t"). When multiple auxiliaries are present, you may retain either the first finite auxiliary alone or as many auxiliaries as needed to mark aspect or passive voice ("The samples haven\'t been catalogued yet, though they soon will be").',
          'A stranded affirmative finite auxiliary at the end of a clause can NEVER be contracted (*"Yes, I\'m"* or *"She thinks he\'ll"* are ungrammatical; write "Yes, I am" and "She thinks he will"). Negative contractions ("No, he won\'t"), however, are fully grammatical when stranded.',
        ],
        examples: [
          {
            english:
              'The manuscript has not been digitised yet, though it certainly ought to have been.',
            note: 'Keeping "have been" preserves both perfect aspect and passive voice under ellipsis.',
          },
          {
            english:
              'Few analysts thought the coalition would survive the vote, yet it did.',
            wrong:
              'Few analysts thought the coalition would survive the vote, yet it\'d.',
            note: 'Stranded affirmative auxiliaries must always appear in their full, uncontracted form.',
          },
        ],
        pitfallNote:
          'Whenever the clause shifts from active to passive, or from simple to perfect aspect, retain "be" or "have (been)" after the modal ("We haven\'t signed it, though it should have been").',
      },
      {
        id: 'B',
        title: 'Infinitival to-Ellipsis & Reduced Wh-Clauses',
        explanation: [
          'After verbs, adjectives, and nouns that govern a "to"-infinitive ("want, intend, expect, persuade, be compelled, be eager, have the right"), the infinitive complement is omitted while leaving "to" stranded ("I didn\'t intend to interrupt, though I felt compelled to").',
          'Where the omitted complement contains passive "be" or copular "be" after a shift in voice/predication, keep "to be" ("She isn\'t ready yet, though she hopes to be"). Likewise, full interrogative clauses reduce cleanly to a bare "wh-"word ("He promised to step down, though nobody knows precisely when").',
        ],
        examples: [
          {
            english:
              'Delegates are welcome to submit dissenting opinions if they wish to.',
            wrong:
              'Delegates are welcome to submit dissenting opinions if they wish.',
            note: 'While "if they like/wish" occasionally drops "to" in casual speech, formal C2 prose retains "to" after catenative verbs like "intend, expect, afford, prefer".',
          },
          {
            english:
              'The observatory is not fully operational yet, though engineers expect it to be by July.',
            note: 'Copular "be" cannot be dropped when the antecedent clause uses "be" as main verb.',
          },
        ],
        comparisonTable: {
          headers: ['Ellipsis Environment', 'Required Stranded Element'],
          rows: [
            ['Modal / finite auxiliary shift', 'Uncontracted auxiliary (+ "been/be" if passive/perfect)'],
            ['Catenative verb (intend, expect, be able)', 'Infinitive particle "to" ("He didn\'t go, though he intended to")'],
            ['Copular / passive infinitive complement', '"to be" ("It isn\'t finished, though it ought to be")'],
            ['Reduced embedded question (sluicing)', 'Bare wh-word ("Someone leaked it, though no one knows who")'],
          ],
        },
        pitfallNote:
          'Do not delete "to" after verbs such as "afford, intend, mean, be unable, refuse" when an infinitive is understood, and never omit "be" after "to" when a state or passive participle is implied.',
      },
      {
        id: 'C',
        title: 'Nominal, Gapping & Comparative Ellipsis',
        explanation: [
          'Head nouns are routinely omitted after numerals, ordinals, superlatives, possessives, and paired contrasts ("Of the three drafts, the second proved the sharpest"; "Both witnesses testified, yet neither convinced the jury"). After ordinary countable adjectives without a contrast pair, however, singular/plural "one(s)" is normally required ("I preferred the revised version to the original one", or "to the original" in paired contrast).',
          'In coordinated formal clauses, "gapping" deletes a repeated medial verb ("The northern grid relies on hydroelectricity; the southern, on solar arrays"), marked by a comma. In comparative ellipsis ("than / as"), retain an auxiliary whenever omitting it could make a pronoun ambiguous between subject and object ("She consults the director more often than I do").',
        ],
        examples: [
          {
            english:
              'The morning session addressed fiscal policy; the afternoon, regulatory reform.',
            note: 'Medial verb "addressed" is gapped after the semicolon and replaced by a comma.',
          },
          {
            english:
              'Our department allocates far more funding to fieldwork than yours does.',
            note: 'Comparative auxiliary stranding ("does") keeps the comparison grammatically clear.',
          },
        ],
        pitfallNote:
          'Always include the comma in gapped clauses ("The first volume covers syntax; the second, phonology") and preserve the auxiliary in "than/as" clauses when subject-vs-object ambiguity could arise.',
      },
    ],
    exerciseGroups: [
      {
        id: '57.1',
        type: 'gap_fill',
        title: 'Controlled Ellipsis in Formal Prose',
        instructions: 'Supply the concise elliptical ending required by each sentence.',
        items: [
          {
            id: 'c2-05-1',
            prompt:
              'I had no intention of disclosing the memo, and in fact I didn\'t even {{blank}}.',
            hintWord: '(mean / infinitival ellipsis)',
            acceptedAnswers: ['mean to'],
            explanation:
              'Catenative "mean" retains the stranded infinitive marker "to" ("mean to").',
            studySectionRef: 'B',
          },
          {
            id: 'c2-05-2',
            prompt:
              'The archived reels have not been restored yet, though they soon {{blank}}.',
            hintWord: '(future passive stranding)',
            acceptedAnswers: ['will be'],
            explanation:
              'Passive voice requires retaining "be" after the stranded modal ("will be").',
            studySectionRef: 'A',
          },
          {
            id: 'c2-05-3',
            prompt:
              '"Are you still considering stepping down from the senate?" — "Yes, I {{blank}}."',
            hintWord: '(present continuous stranding)',
            acceptedAnswers: ['am'],
            explanation:
              'Stranded affirmative finite auxiliaries at the end of a clause must be uncontracted ("am", never *"I\'m"*).',
            studySectionRef: 'A',
          },
          {
            id: 'c2-05-4',
            prompt:
              'The eastern wing houses the medieval manuscripts; the western, {{blank}}.',
            hintWord: '(gapping + the nineteenth-century maps)',
            acceptedAnswers: ['the nineteenth-century maps', 'the 19th-century maps'],
            explanation:
              'Gapping deletes the repeated verb "houses", leaving the comma and the parallel noun phrase.',
            studySectionRef: 'C',
          },
        ],
      },
      {
        id: '57.2',
        type: 'error_correction',
        title: 'Diagnostic Editing: Ellipsis & Stranding',
        instructions:
          'Decide whether each sentence is accurate ("OK") or contains an ellipsis error. If erroneous, enter the corrected span or the full corrected sentence.',
        items: [
          {
            id: 'c2-05-5',
            prompt:
              'The revised guidelines are not legally binding yet, though lawmakers expect them to be by autumn.',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation:
              'Retaining "to be" accurately preserves the copular complement under infinitival ellipsis.',
            studySectionRef: 'B',
          },
          {
            id: 'c2-05-6',
            prompt:
              '"Will the conservatory reopen before the winter solstice?" — "The trustees believe it\'ll."',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'it will',
              'believe it will',
              'The trustees believe it will.',
              '"Will the conservatory reopen before the winter solstice?" — "The trustees believe it will."',
            ],
            explanation:
              'A stranded affirmative auxiliary cannot be contracted at the end of a clause; use uncontracted "it will".',
            studySectionRef: 'A',
          },
          {
            id: 'c2-05-7',
            prompt:
              'He rarely cites primary sources nowadays, although earlier in his career he frequently used.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'used to',
              'frequently used to',
              'He rarely cites primary sources nowadays, although earlier in his career he frequently used to.',
            ],
            explanation:
              'Semi-modal "used to" cannot drop its particle "to" under verbal ellipsis; write "used to".',
            studySectionRef: 'B',
          },
          {
            id: 'c2-05-8',
            prompt:
              'The draft audit should have been circulated yesterday, yet nobody knows why wasn\'t it.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'why it wasn\'t',
              'why it was not',
              'why',
              'The draft audit should have been circulated yesterday, yet nobody knows why it wasn\'t.',
              'The draft audit should have been circulated yesterday, yet nobody knows why.',
            ],
            explanation:
              'Embedded wh-clauses keep subject–auxiliary order ("why it wasn\'t") or reduce fully via sluicing ("why").',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '57.3',
        type: 'key_word_transformation',
        title: 'Key Word Transformations',
        instructions:
          'Complete the second sentence so that it has a similar meaning to the first, using 3 to 8 words including the word given.',
        items: [
          {
            id: 'c2-05-9',
            prompt:
              'The archivist promised to catalogue the letters, though she has not had time to catalogue them yet.',
            contextLeadIn: 'The archivist promised to catalogue the letters, though she ',
            contextEnding: ' yet.',
            keyWord: 'TO',
            minWords: 5,
            maxWords: 6,
            acceptedAnswers: [
              'has not had time to',
              'has not been able to',
              "hasn't had time to",
              "hasn't been able to",
            ],
            partialMatchClauses: [
              ['has not', "hasn't"],
              ['time to', 'able to'],
            ],
            explanation:
              'Stranding "to" cleanly eliminates repetition of "catalogue them".',
            studySectionRef: 'B',
          },
          {
            id: 'c2-05-10',
            prompt:
              'The manuscripts have not been restored yet, though the museum expects them to be restored soon.',
            contextLeadIn: 'The manuscripts have not been restored yet, though they ',
            contextEnding: ' soon.',
            keyWord: 'EXPECTED',
            minWords: 3,
            maxWords: 5,
            acceptedAnswers: ['are expected to be'],
            partialMatchClauses: [
              ['are expected'],
              ['to be'],
            ],
            explanation:
              'Passive infinitival ellipsis retains "to be" after "are expected".',
            studySectionRef: 'B',
          },
          {
            id: 'c2-05-11',
            prompt:
              'None of the junior fellows wanted to challenge the chair, even though they were entitled to challenge her.',
            contextLeadIn: 'None of the junior fellows wanted to challenge the chair, even though ',
            contextEnding: '.',
            keyWord: 'ENTITLED',
            minWords: 3,
            maxWords: 5,
            acceptedAnswers: ['they were entitled to'],
            partialMatchClauses: [
              ['they were'],
              ['entitled to'],
            ],
            explanation:
              'Adjectival predicate "entitled to" allows post-infinitival omission while stranding "to".',
            studySectionRef: 'B',
          },
          {
            id: 'c2-05-12',
            prompt:
              'Nobody expected the envoy to have read the entire annex, though she had read it.',
            contextLeadIn: 'Nobody expected the envoy to have read the entire annex, ',
            contextEnding: '.',
            keyWord: 'HAD',
            minWords: 3,
            maxWords: 4,
            acceptedAnswers: ['though she had', 'although she had', 'yet she had'],
            partialMatchClauses: [
              ['though she', 'although she', 'yet she'],
              ['she had'],
            ],
            explanation:
              'Stranding the past perfect auxiliary "had" succinctly echoes "to have read the entire annex".',
            studySectionRef: 'A',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // UNIT 58: Nominalisation & Dense Noun Phrases
  // =========================================================================
  {
    id: 'c2-06',
    unitNumber: 58,
    level: 'C2',
    category: 'Cohesion & Academic Register',
    title: 'Nominalisation & Dense Noun Phrases',
    subtitle:
      'Condensing clausal chains into formal nominal groups, prepositional frames, and delexical verb constructions',
    estimatedMinutes: 14,
    studySections: [
      {
        id: 'A',
        title: 'Condensing Clauses into Abstract Nominal Groups',
        explanation: [
          'Academic, legal, and institutional C2 writing achieves concision and objectivity by transforming dynamic verb or adjective clauses into abstract noun phrases (nominalisations). An entire subordinate clause becomes a single grammatical subject or object linked by logical verbs such as "precipitate", "necessitate", "underscore", "preclude", or "hinder".',
          'For example, "Because the river rose rapidly, outlying villages had to be evacuated" condenses to "The rapid rise of the river necessitated the evacuation of outlying villages". Notice how adverbs ("rapidly") become pre-modifying adjectives ("rapid"), and verb objects become "of"-phrases.',
        ],
        examples: [
          {
            english:
              'The ministry\'s prolonged reluctance to release the audit fuelled suspicion among backbenchers.',
            wrong:
              'The ministry\'s prolonged reluctant to release the audit fuelled suspicion among backbenchers.',
            note: 'Adjective "reluctant" nominalises to "reluctance" + "to"-infinitive.',
          },
          {
            english:
              'Strict adherence to sterilisation protocols precludes cross-contamination across wards.',
            note: 'Nominalised subject + prepositional complement ("adherence to") enables a crisp causal verb ("precludes").',
          },
        ],
        comparisonTable: {
          headers: ['Clausal Expression', 'Condensed Nominal Group'],
          rows: [
            ['Because housing costs rose sharply...', 'The sharp escalation in housing costs...'],
            ['Although the delegates hesitated...', 'Notwithstanding the delegates\' hesitation...'],
            ['When unregulated platforms multiplied...', 'The rapid proliferation of unregulated platforms...'],
            ['Because the parties failed to comply...', 'The parties\' non-compliance with...'],
          ],
        },
        pitfallNote:
          'Pay close attention to prepositional government after abstract nouns: "adherence TO", "compliance WITH", "reluctance TO + inf", "prohibition ON/AGAINST", and "discrepancy BETWEEN".',
      },
      {
        id: 'B',
        title: 'Delexical Verb Frames & Academic Prepositional Openers',
        explanation: [
          'Formal prose frequently pairs light (delexical) verbs with abstract noun phrases instead of single lexical verbs, allowing adjectival modification inside the noun group: "conduct a thorough inquiry" (vs "investigate thoroughly"), "lodge a formal objection", "exert undue influence", "effect a smooth transition", "mount a legal challenge".',
          'Similarly, dense prepositional openers compress entire adverbial clauses into nominal frames: "in the wake of" (= immediately after), "on the grounds of" (= because of), "prior to", "pending" (= while awaiting), "notwithstanding" (= despite), and "with a view to + -ing / NP" (= in order to).',
        ],
        examples: [
          {
            english:
              'Several municipal councils lodged formal objections to the revised coastal zoning plan.',
            wrong:
              'Several municipal councils made formal objections against the revised coastal zoning plan.',
            note: '"Lodge an objection to" is the idiomatic high-register collocation.',
          },
          {
            english:
              'The panel convened an emergency session with a view to harmonising safety standards.',
            wrong:
              'The panel convened an emergency session with a view to harmonise safety standards.',
            note: '"With a view to" ends in a preposition and therefore takes a gerund (-ing) or noun phrase.',
          },
        ],
        comparisonTable: {
          headers: ['Everyday Clausal Verb', 'C2 Delexical / Prepositional Frame'],
          rows: [
            ['investigate thoroughly', 'conduct / carry out a thorough inquiry into'],
            ['object formally', 'lodge / raise a formal objection to'],
            ['change smoothly', 'effect a smooth transition (to / from)'],
            ['in order to reduce', 'with a view to reducing'],
          ],
        },
        pitfallNote:
          'Never pair delexical nouns with generic verbs (*"do an inquiry"*, *"make an objection"* when formal *"conduct"* or *"lodge"* is expected), and remember that "with a view to" always governs "-ing" or a noun phrase.',
      },
    ],
    exerciseGroups: [
      {
        id: '58.1',
        type: 'word_formation',
        title: 'Nominalisation Word Formation',
        instructions: 'Transform the uppercase root word into an abstract noun that fits the formal context.',
        items: [
          {
            id: 'c2-06-1',
            prompt:
              'Regulators struggled to curb the unchecked {{blank}} of unverified algorithmic trading tools.',
            rootWord: 'PROLIFERATE',
            acceptedAnswers: ['proliferation'],
            explanation:
              'Verb "proliferate" nominalises to "proliferation" (= rapid multiplication or spread).',
            studySectionRef: 'A',
          },
          {
            id: 'c2-06-2',
            prompt:
              'Years of unchallenged market dominance bred an institutional {{blank}} that blinded executives to emerging rivals.',
            rootWord: 'COMPLACENT',
            acceptedAnswers: ['complacency'],
            explanation:
              'Adjective "complacent" forms the abstract noun "complacency" (= uncritical self-satisfaction).',
            studySectionRef: 'A',
          },
          {
            id: 'c2-06-3',
            prompt:
              'Full {{blank}} of potential financial conflicts is mandatory prior to joining the ethics board.',
            rootWord: 'DISCLOSE',
            acceptedAnswers: ['disclosure'],
            explanation:
              'Verb "disclose" nominalises to "disclosure" (= formal revelation of confidential facts).',
            studySectionRef: 'A',
          },
          {
            id: 'c2-06-4',
            prompt:
              'The tribunal cited the contractor\'s persistent {{blank}} with safety directives as grounds for termination.',
            rootWord: 'COMPLY',
            acceptedAnswers: ['non-compliance', 'noncompliance', 'incompliance'],
            explanation:
              'Context ("grounds for termination") requires the negative nominalisation "non-compliance" (= failure to obey regulations), governing "with".',
            studySectionRef: 'A',
          },
        ],
      },
      {
        id: '58.2',
        type: 'gap_fill',
        title: 'Delexical Verbs & Prepositional Nominal Frames',
        instructions: 'Complete each sentence with the exact formal collocation or prepositional opener.',
        items: [
          {
            id: 'c2-06-5',
            prompt:
              'The commission convened a working group with a view to {{blank}} fragmented data-protection statutes.',
            hintWord: '(harmonise)',
            acceptedAnswers: ['harmonising', 'harmonizing'],
            explanation:
              '"With a view to" ends in the preposition "to" and requires the gerund "harmonising / harmonizing".',
            studySectionRef: 'B',
          },
          {
            id: 'c2-06-6',
            prompt:
              'In the {{blank}} of the sovereign debt restructuring, municipal bond yields stabilised markedly.',
            hintWord: '(immediately following)',
            acceptedAnswers: ['wake'],
            explanation:
              '"In the wake of + noun phrase" formally condenses "immediately after / as a consequence of".',
            studySectionRef: 'B',
          },
          {
            id: 'c2-06-7',
            prompt:
              'Opposition members feared that lobbyists might {{blank}} undue influence over the drafting committee.',
            hintWord: '(delexical verb)',
            acceptedAnswers: ['exert', 'exercise'],
            explanation:
              '"Exert (or exercise) undue influence over" is the standard C2 delexical collocation.',
            studySectionRef: 'B',
          },
          {
            id: 'c2-06-8',
            prompt:
              '{{blank}} the outcome of the judicial review, all demolition work on the historic depot remains suspended.',
            hintWord: '(while awaiting)',
            acceptedAnswers: ['Pending'],
            explanation:
              'Preposition "Pending + noun phrase" concisely replaces "while the outcome ... is awaited".',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '58.3',
        type: 'key_word_transformation',
        title: 'Key Word Transformations',
        instructions:
          'Complete the second sentence so that it has a similar meaning to the first, using 3 to 8 words including the word given.',
        items: [
          {
            id: 'c2-06-9',
            prompt:
              'Because the coalition collapsed unexpectedly, emergency talks were triggered at once.',
            contextLeadIn: 'The ',
            contextEnding: ' emergency talks at once.',
            keyWord: 'COLLAPSE',
            minWords: 5,
            maxWords: 7,
            acceptedAnswers: ['unexpected collapse of the coalition triggered'],
            partialMatchClauses: [
              ['unexpected collapse of'],
              ['coalition triggered'],
            ],
            explanation:
              'Turning "collapsed unexpectedly" into the nominal subject "The unexpected collapse of the coalition" lets "triggered" take direct causal force.',
            studySectionRef: 'A',
          },
          {
            id: 'c2-06-10',
            prompt:
              'The ombudsman will investigate the procurement irregularities thoroughly next month.',
            contextLeadIn: 'The ombudsman will ',
            contextEnding: ' the procurement irregularities next month.',
            keyWord: 'INQUIRY',
            minWords: 5,
            maxWords: 7,
            acceptedAnswers: [
              'conduct a thorough inquiry into',
              'carry out a thorough inquiry into',
            ],
            partialMatchClauses: [
              ['conduct a thorough', 'carry out a thorough'],
              ['inquiry into'],
            ],
            explanation:
              'Delexical "conduct / carry out a thorough inquiry into" converts the verb+adverb phrase into a dense noun group.',
            studySectionRef: 'B',
          },
          {
            id: 'c2-06-11',
            prompt:
              'Several coastal boroughs objected formally to the revised dredging permit.',
            contextLeadIn: 'Several coastal boroughs ',
            contextEnding: ' the revised dredging permit.',
            keyWord: 'OBJECTION',
            minWords: 4,
            maxWords: 6,
            acceptedAnswers: [
              'lodged a formal objection to',
              'raised a formal objection to',
            ],
            partialMatchClauses: [
              ['lodged a formal', 'raised a formal'],
              ['objection to'],
            ],
            explanation:
              '"Lodge / raise a formal objection to" transforms "objected formally" into a formal delexical frame.',
            studySectionRef: 'B',
          },
          {
            id: 'c2-06-12',
            prompt:
              'Although the auditors raised serious reservations, the board ratified the merger.',
            contextLeadIn: 'Notwithstanding the ',
            contextEnding: ', the board ratified the merger.',
            keyWord: 'RESERVATIONS',
            minWords: 3,
            maxWords: 6,
            acceptedAnswers: [
              "auditors' serious reservations",
              'serious reservations of the auditors',
              'serious reservations raised by the auditors',
            ],
            partialMatchClauses: [
              ["auditors' serious", 'serious reservations'],
              ['reservations', 'by the auditors', 'of the auditors'],
            ],
            explanation:
              '"Notwithstanding + nominalised noun phrase" condenses a full concessive "although"-clause into formal prepositional syntax.',
            studySectionRef: 'B',
          },
        ],
      },
    ],
  },
];
