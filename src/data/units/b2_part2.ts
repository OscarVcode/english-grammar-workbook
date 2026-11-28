import type { WorkbookUnit } from '../../types/workbook';

export const B2_PART2_UNITS: WorkbookUnit[] = [
  // ============================================================================
  // UNIT 31 (b2-09): Past Criticism & Absence of Necessity
  // ============================================================================
  {
    id: 'b2-09',
    unitNumber: 31,
    level: 'B2',
    category: 'Hypotheticals & Past Modals',
    title: 'Past Criticism & Absence of Necessity',
    subtitle: "should(n't) have done, ought(n't) to have done, and needn't have done vs didn't need to do",
    estimatedMinutes: 13,
    studySections: [
      {
        id: 'A',
        title: "Past Criticism & Regret: should(n't) have & ought(n't) to have",
        explanation: [
          'Use "should have + past participle" or "ought to have + past participle" to say that someone did not do the right thing in the past, expressing regret, criticism, or unfulfilled duty.',
          'Use "shouldn\'t have + past participle" (or, more formally, "oughtn\'t to have / ought not to have + past participle") to criticise an action that actually happened and turned out to be a mistake.',
          'In continuous situations, use "should(n\'t) have been + -ing" to refer to an ongoing action that was neglected or inappropriate at a particular moment in the past.',
        ],
        examples: [
          {
            english: 'The organisers should have checked the weather forecast before setting up the outdoor stage.',
            note: 'Criticism of a missed precaution in the past.',
            wrong: 'The organisers should checked the weather forecast before setting up the outdoor stage.',
          },
          {
            english: 'You ought not to have disclosed the client’s figures during an informal call.',
            note: 'Formal equivalent of "shouldn\'t have disclosed".',
          },
          {
            english: 'I shouldn\'t have been checking work emails while driving through heavy rain.',
            note: 'Past continuous criticism for an action in progress.',
          },
        ],
        comparisonTable: {
          headers: ['Structure', 'Meaning & Register'],
          rows: [
            ['should have + past participle', 'Unfulfilled expectation or regret (neutral)'],
            ["shouldn't have + past participle", 'Criticism of a past mistake (neutral)'],
            ['ought (not) to have + past participle', 'Same meaning as should(n’t) have, slightly more formal'],
            ['should(n’t) have been + -ing', 'Action wrongly in progress or neglected at a past moment'],
          ],
        },
        pitfallNote:
          'Never write "should of" or "shouldn\'t of" — the auxiliary is always "have" (even when "/əv/" sounds weak in speech). Also remember to keep "to" in "ought to have + past participle".',
      },
      {
        id: 'B',
        title: "Absence of Necessity: needn't have done vs didn't need to do",
        explanation: [
          'Both "needn\'t have + past participle" and "didn\'t need to / didn\'t have to + bare infinitive" show that an action was unnecessary in the past, but they differ crucially on whether the action actually took place.',
          'Use "needn\'t have + past participle" when someone DID perform the action, and we later realise it was a waste of time, money, or effort.',
          'Use "didn\'t need to + infinitive" (or "didn\'t have to + infinitive") when an action was unnecessary and the person usually DID NOT do it because they already knew it was not required.',
        ],
        examples: [
          {
            english: 'We needn\'t have printed fifty copies of the report — everyone read it on their tablets.',
            note: 'We printed fifty copies, which turned out to be unnecessary.',
            wrong: 'We needn\'t to have printed fifty copies of the report.',
          },
          {
            english: 'Because the hotel provided towels, we didn\'t need to pack our own.',
            note: 'Packing towels was unnecessary, so we left them at home.',
            wrong: 'Because the hotel provided towels, we didn\'t need to packed our own.',
          },
        ],
        comparisonTable: {
          headers: ['Form', 'Did the Action Happen?'],
          rows: [
            ["needn't have + past participle", 'Yes — done, then discovered to be unnecessary'],
            ["didn't need to + bare infinitive", 'Usually no — known in advance to be unnecessary'],
            ["didn't have to + bare infinitive", 'General absence of past obligation (usually not done)'],
          ],
        },
        pitfallNote:
          'Do not insert "to" after "needn\'t" ("needn\'t have brought", NOT "needn\'t to have brought"), and always follow "didn\'t need to" with a bare infinitive rather than a past participle.',
      },
    ],
    exerciseGroups: [
      {
        id: '31.1',
        type: 'multiple_choice',
        title: 'Choosing the Right Past Modal',
        instructions: 'Select the option that accurately matches the past meaning of each sentence.',
        items: [
          {
            id: 'b2-09-1',
            prompt: 'You {{blank}} a taxi from the station; I was waiting outside in my car the whole time.',
            options: [
              "needn't have taken",
              "didn't need to take",
              'should have taken',
              'ought to have taken',
            ],
            acceptedAnswers: ["needn't have taken"],
            explanation: 'The speaker was waiting outside, implying the listener actually took a taxi unnecessarily: "needn\'t have taken".',
            studySectionRef: 'B',
          },
          {
            id: 'b2-09-2',
            prompt: 'Since entry to the exhibition was free for students, Nadia {{blank}} at the ticket desk.',
            options: [
              "didn't need to pay",
              "needn't have paid",
              "shouldn't have paid",
              'ought not to pay',
            ],
            acceptedAnswers: ["didn't need to pay"],
            explanation: 'Free student entry was known beforehand, so she did not pay: "didn\'t need to pay".',
            studySectionRef: 'B',
          },
          {
            id: 'b2-09-3',
            prompt: 'The laboratory staff {{blank}} the backup generator before the winter storm arrived.',
            options: [
              'should have tested',
              "needn't have tested",
              "didn't need to test",
              'ought to testing',
            ],
            acceptedAnswers: ['should have tested'],
            explanation: 'Expresses past criticism of an unfulfilled safety check: "should have tested".',
            studySectionRef: 'A',
          },
          {
            id: 'b2-09-4',
            prompt: 'I {{blank}} so rudely to the receptionist when my room was not ready; it was not her fault.',
            options: [
              "shouldn't have spoken",
              "didn't need to speak",
              "needn't have spoken",
              'should have spoken',
            ],
            acceptedAnswers: ["shouldn't have spoken"],
            explanation: 'Expresses regret and self-criticism for an action that happened: "shouldn\'t have spoken".',
            studySectionRef: 'A',
          },
        ],
      },
      {
        id: '31.2',
        type: 'error_correction',
        title: 'Spot & Correct the Error',
        instructions: 'Identify the grammatical error and type the corrected phrase (or the full corrected sentence). If the sentence is already correct, type OK.',
        items: [
          {
            id: 'b2-09-5',
            prompt: 'The contractor should of inspected the wiring before sealing the kitchen wall.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'should have inspected',
              'The contractor should have inspected the wiring before sealing the kitchen wall',
            ],
            explanation: '"Should of" is a spelling error caused by weak pronunciation; the modal perfect requires "should have inspected".',
            studySectionRef: 'A',
          },
          {
            id: 'b2-09-6',
            prompt: 'We needn’t to have rushed to the platform because the evening train was delayed by forty minutes.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              "{needn't|need not} have rushed",
              "We {needn't|need not} have rushed to the platform because the evening train was delayed by forty minutes",
            ],
            explanation: 'The modal negative "needn\'t" never takes "to" before "have": write "needn\'t have rushed".',
            studySectionRef: 'B',
          },
          {
            id: 'b2-09-7',
            prompt: 'Visitors ought to have been informed about the museum closure at least two days in advance.',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation: 'Correct: "ought to have been + past participle" is a well-formed passive past criticism.',
            studySectionRef: 'A',
          },
          {
            id: 'b2-09-8',
            prompt: 'As the seminar room already had a projector, the speaker didn’t need to brought his own equipment.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              "{didn't|did not} need to bring",
              "As the seminar room already had a projector, the speaker {didn't|did not} need to bring his own equipment",
            ],
            explanation: 'After "didn\'t need to", use the bare infinitive "bring", not the past form "brought".',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '31.3',
        type: 'key_word_transformation',
        title: 'Key Word Transformation',
        instructions: 'Complete the second sentence using 2 to 5 words, including the key word in capitals.',
        items: [
          {
            id: 'b2-09-9',
            prompt: 'It was a mistake for us not to back up the presentation slides before the update.',
            contextLeadIn: 'We ',
            contextEnding: ' the presentation slides before the update.',
            keyWord: 'SHOULD',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ['should have backed up'],
            partialMatchClauses: [['should have'], ['backed up']],
            explanation: 'Past criticism of a missed precaution uses "should have + past participle".',
            studySectionRef: 'A',
          },
          {
            id: 'b2-09-10',
            prompt: 'You bought extra batteries, even though the remote control already came with a pair.',
            contextLeadIn: 'You ',
            contextEnding: ' extra batteries, as the remote control already came with a pair.',
            keyWord: 'HAVE',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ["{needn't|need not} have bought"],
            partialMatchClauses: [["needn't", 'need not'], ['have bought']],
            explanation: 'Because the batteries were actually bought unnecessarily, use "needn\'t / need not have bought".',
            studySectionRef: 'B',
          },
          {
            id: 'b2-09-11',
            prompt: 'The council failed to warn residents before cutting off the water supply.',
            contextLeadIn: 'The council ',
            contextEnding: ' residents before cutting off the water supply.',
            keyWord: 'OUGHT',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ['ought to have warned'],
            partialMatchClauses: [['ought to'], ['have warned']],
            explanation: 'Unfulfilled past duty can be expressed formally with "ought to have + past participle".',
            studySectionRef: 'A',
          },
          {
            id: 'b2-09-12',
            prompt: 'Because the entry fee was waived, none of the volunteers paid to attend the workshop.',
            contextLeadIn: 'Because the entry fee was waived, the volunteers ',
            contextEnding: ' to attend the workshop.',
            keyWord: 'NEED',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ["{didn't|did not} need to pay"],
            partialMatchClauses: [["didn't need", 'did not need'], ['to pay']],
            explanation: 'Since nobody paid because it was known to be free, use "didn\'t / did not need to pay".',
            studySectionRef: 'B',
          },
        ],
      },
    ],
  },

  // ============================================================================
  // UNIT 32 (b2-10): Advanced Passive & Impersonal Reporting
  // ============================================================================
  {
    id: 'b2-10',
    unitNumber: 32,
    level: 'B2',
    category: 'Voice, Verb Patterns & Discourse',
    title: 'Advanced Passive & Impersonal Reporting',
    subtitle: 'Complex passive forms, prepositional passives, and distancing structures',
    estimatedMinutes: 14,
    studySections: [
      {
        id: 'A',
        title: 'Complex Passive Forms, Two-Object Verbs & Prepositions',
        explanation: [
          'Passive forms extend beyond simple tenses to passive infinitives ("to be + pp" / "to have been + pp") and passive gerunds ("being + pp" / "having been + pp").',
          'Verbs taking two objects (give, offer, award, send, show) usually place the person first as the passive subject ("She was awarded a grant"), though the thing can also become the subject with "to" or "for".',
          'When a phrasal or prepositional verb is made passive, the preposition stays attached right after the past participle ("The incident is being looked into").',
        ],
        examples: [
          {
            english: 'Most applicants dislike being asked personal questions during a technical interview.',
            note: 'Passive gerund after "dislike".',
            wrong: 'Most applicants dislike asking personal questions during a technical interview.',
          },
          {
            english: 'The missing archive boxes must have been moved to the basement.',
            note: 'Modal perfect passive for deduction.',
          },
          {
            english: 'Every safety complaint has been thoroughly looked into by the committee.',
            wrong: 'Every safety complaint has been thoroughly looked by the committee.',
          },
        ],
        pitfallNote:
          'Never drop the preposition or particle at the end of a prepositional passive clause ("accounted for", "dealt with", "looked after").',
      },
      {
        id: 'B',
        title: 'Impersonal Passive Reporting: It is said that... & Subject + is said to...',
        explanation: [
          'In news, academic writing, and formal reports, reporting verbs such as "say, believe, think, expect, report, rumour, estimate, claim" create distance from unverified claims.',
          'Impersonal pattern: "It + passive reporting verb + that-clause" ("It is believed that the bridge dates from 1780").',
          'Personal pattern: "Subject + passive reporting verb + to-infinitive". Match the infinitive to the time of the reported event: "to + verb" for present/general states, "to be + -ing" for actions in progress, and "to have + past participle" (or "to have been + pp") for events earlier than the reporting verb.',
        ],
        examples: [
          {
            english: 'It is estimated that over four thousand cyclists cross the viaduct every morning.',
            note: 'Impersonal "It is + past participle + that..." structure.',
          },
          {
            english: 'The manuscript is believed to have been written in the early fourteenth century.',
            note: 'Passive perfect infinitive ("to have been written") because the writing happened centuries before the belief.',
            wrong: 'The manuscript is believed to be written in the early fourteenth century.',
          },
          {
            english: 'The minister is expected to announce the revised rail budget tomorrow.',
            note: 'Future/scheduled event uses simple "to + infinitive".',
          },
        ],
        comparisonTable: {
          headers: ['Time Reference of Reported Event', 'Personal Passive Infinitive'],
          rows: [
            ['Present state / future expectation', 'is said / expected + to + infinitive (e.g. to live)'],
            ['Action in progress right now', 'is thought / reported + to be + -ing (e.g. to be planning)'],
            ['Earlier finished event (active)', 'is believed / claimed + to have + pp (e.g. to have left)'],
            ['Earlier finished event (passive)', 'is known / thought + to have been + pp (e.g. to have been stolen)'],
          ],
        },
        pitfallNote:
          'Never mix the impersonal and personal patterns by writing *"He is said that he lives..."*. Either say "It is said that he lives..." or "He is said to live...".',
      },
    ],
    exerciseGroups: [
      {
        id: '32.1',
        type: 'gap_fill',
        title: 'Complex Passive Structures',
        instructions: 'Complete each sentence with the correct passive form using the bracketed prompt.',
        items: [
          {
            id: 'b2-10-1',
            prompt: 'The junior researcher objected to {{blank}} from the final project briefing.',
            hintWord: '(exclude)',
            acceptedAnswers: ['being excluded'],
            explanation: 'After the preposition "to" in "object to", use a passive gerund: "being excluded".',
            studySectionRef: 'A',
          },
          {
            id: 'b2-10-2',
            prompt: 'The regional gallery {{blank}} a major restoration grant last month.',
            hintWord: '(award)',
            acceptedAnswers: ['was awarded'],
            explanation: 'Simple past passive with the recipient as subject: "was awarded".',
            studySectionRef: 'A',
          },
          {
            id: 'b2-10-3',
            prompt: 'Three medieval coins are thought {{blank}} beneath the courtyard last autumn.',
            hintWord: '(discover)',
            acceptedAnswers: ['to have been discovered'],
            explanation: 'Earlier passive event reported in the present requires the passive perfect infinitive: "to have been discovered".',
            studySectionRef: 'B',
          },
          {
            id: 'b2-10-4',
            prompt: 'The software team is reported {{blank}} a faster encryption tool at the moment.',
            hintWord: '(develop)',
            acceptedAnswers: ['to be developing'],
            explanation: 'Ongoing present activity ("at the moment") takes the continuous infinitive: "to be developing".',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '32.2',
        type: 'error_correction',
        title: 'Spot & Correct the Error',
        instructions: 'Identify the grammatical error and type the corrected phrase (or the full corrected sentence). If the sentence is already correct, type OK.',
        items: [
          {
            id: 'b2-10-5',
            prompt: 'The former director is rumoured that he resigned over a budget dispute.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'to have resigned',
              'The former director is rumoured to have resigned over a budget dispute',
            ],
            explanation: 'A personal subject ("The former director is rumoured") cannot be followed by a "that"-clause; use the perfect infinitive "to have resigned".',
            studySectionRef: 'B',
          },
          {
            id: 'b2-10-6',
            prompt: 'Every discrepancy in the quarterly invoice has already been accounted by the finance office.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'accounted for',
              'Every discrepancy in the quarterly invoice has already been accounted for by the finance office',
            ],
            explanation: 'The prepositional verb is "account for", so the preposition "for" must remain after "accounted".',
            studySectionRef: 'A',
          },
          {
            id: 'b2-10-7',
            prompt: 'It is widely believed that tidal energy will play a larger role in coastal towns.',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation: 'Correct: impersonal passive reporting ("It is widely believed that...") is accurately formed.',
            studySectionRef: 'B',
          },
          {
            id: 'b2-10-8',
            prompt: 'Nobody enjoys to be interrupted before they have finished explaining an argument.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'being interrupted',
              'Nobody enjoys being interrupted before they have finished explaining an argument',
            ],
            explanation: 'The verb "enjoy" is followed by a gerund, not an infinitive: use the passive gerund "being interrupted".',
            studySectionRef: 'A',
          },
        ],
      },
      {
        id: '32.3',
        type: 'key_word_transformation',
        title: 'Key Word Transformation',
        instructions: 'Complete the second sentence using 2 to 5 words, including the key word in capitals.',
        items: [
          {
            id: 'b2-10-9',
            prompt: 'Journalists believe that the negotiations collapsed late on Thursday night.',
            contextLeadIn: 'The negotiations ',
            contextEnding: ' late on Thursday night.',
            keyWord: 'BELIEVED',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ['are believed to have collapsed'],
            partialMatchClauses: [['are believed'], ['to have collapsed']],
            explanation: 'Because the collapse occurred earlier ("late on Thursday night"), use "are believed to have collapsed".',
            studySectionRef: 'B',
          },
          {
            id: 'b2-10-10',
            prompt: 'People say that this coastal village inspires dozens of landscape painters.',
            contextLeadIn: 'This coastal village ',
            contextEnding: ' dozens of landscape painters.',
            keyWord: 'SAID',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ['is said to inspire'],
            partialMatchClauses: [['is said'], ['to inspire']],
            explanation: 'A general present truth takes "is said + to + bare infinitive".',
            studySectionRef: 'B',
          },
          {
            id: 'b2-10-11',
            prompt: 'They are reporting that the ferry is sailing two hours behind schedule.',
            contextLeadIn: 'The ferry ',
            contextEnding: ' two hours behind schedule.',
            keyWord: 'REPORTED',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ['is reported to be sailing'],
            partialMatchClauses: [['is reported'], ['to be sailing']],
            explanation: 'An action currently in progress takes the continuous infinitive: "is reported to be sailing".',
            studySectionRef: 'B',
          },
          {
            id: 'b2-10-12',
            prompt: 'Historians think that Roman engineers built the aqueduct around 120 CE.',
            contextLeadIn: 'The aqueduct is ',
            contextEnding: ' by Roman engineers around 120 CE.',
            keyWord: 'THOUGHT',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ['thought to have been built'],
            partialMatchClauses: [['thought to'], ['have been built']],
            explanation: 'Because "by Roman engineers" requires a passive reporting infinitive for a past event, use "is thought to have been built".',
            studySectionRef: 'B',
          },
        ],
      },
    ],
  },

  // ============================================================================
  // UNIT 33 (b2-11): Causative Structures
  // ============================================================================
  {
    id: 'b2-11',
    unitNumber: 33,
    level: 'B2',
    category: 'Voice, Verb Patterns & Discourse',
    title: 'Causative Structures',
    subtitle: 'have / get something done, have someone do, get someone to do, and need + -ing',
    estimatedMinutes: 13,
    studySections: [
      {
        id: 'A',
        title: 'have / get + object + past participle',
        explanation: [
          'Use "have + object + past participle" when you arrange for a professional or another person to perform a service for you instead of doing it yourself.',
          'In everyday speech, "get + object + past participle" is a slightly more informal alternative and often highlights effort or difficulty in getting something completed.',
          'The same structure can describe an unpleasant, unexpected event that happens to someone ("She had her bike stolen outside the library"), where "have" is more usual than "get".',
        ],
        examples: [
          {
            english: 'We are having the solar panels inspected before the autumn rains begin.',
            note: 'Arranged service in the present continuous.',
            wrong: 'We are having inspected the solar panels before the autumn rains begin.',
          },
          {
            english: 'Did you manage to get your visa renewed before the conference?',
            note: '"Get + object + past participle" emphasizes achieving the result.',
          },
          {
            english: 'Two commuters had their luggage taken by mistake at the central terminal.',
            note: 'Unwanted experience affecting the subject.',
          },
        ],
        comparisonTable: {
          headers: ['Pattern', 'Primary Use'],
          rows: [
            ['have + object + past participle', 'Arranged service OR unfortunate event'],
            ['get + object + past participle', 'Informal arranged service / overcoming difficulty'],
          ],
        },
        pitfallNote:
          'Always place the object BETWEEN "have/get" and the past participle ("have the roof repaired", NOT *"have repaired the roof"*).',
      },
      {
        id: 'B',
        title: 'have someone do, get someone to do & need + -ing',
        explanation: [
          'When you name the person who performs the task, the infinitive changes according to the causative verb: "have + person + bare infinitive" (routine instruction or delegation) vs "get + person + to-infinitive" (persuading or convincing someone).',
          'To express that something requires maintenance or attention without naming the agent, use "need + -ing" (active form with passive meaning) or "need + to be + past participle".',
        ],
        examples: [
          {
            english: 'The editor had the photographer retake the portrait in natural daylight.',
            note: '"Have + person + bare infinitive" (no "to").',
            wrong: 'The editor had the photographer to retake the portrait in natural daylight.',
          },
          {
            english: 'We eventually got an electrician to trace the fault in the cellar.',
            note: '"Get + person + to-infinitive" (includes "to").',
            wrong: 'We eventually got an electrician trace the fault in the cellar.',
          },
          {
            english: 'The courtyard fountain needs cleaning before the summer festival.',
            note: '"Needs cleaning" equals "needs to be cleaned".',
          },
        ],
        comparisonTable: {
          headers: ['Structure', 'Example & Meaning'],
          rows: [
            ['have + person + bare infinitive', 'I had my assistant book the train (instructed/delegated)'],
            ['get + person + to-infinitive', 'I got my brother to help me move (persuaded/arranged)'],
            ['thing + need + -ing / to be + pp', 'The brakes need checking / to be checked (passive need)'],
          ],
        },
        pitfallNote:
          'Remember the contrast: "have someone DO" (no "to") versus "get someone TO DO" (requires "to"). Never combine "needs" with a bare past participle (*"The car needs washed"* is non-standard).',
      },
    ],
    exerciseGroups: [
      {
        id: '33.1',
        type: 'multiple_choice',
        title: 'Causative Patterns in Context',
        instructions: 'Choose the grammatically accurate option to complete each sentence.',
        items: [
          {
            id: 'b2-11-1',
            prompt: 'Before listing the flat for rent, the landlord {{blank}} throughout the hallway.',
            options: [
              'had new carpets fitted',
              'had fitted new carpets',
              'got new carpets fit',
              'had new carpets to fit',
            ],
            acceptedAnswers: ['had new carpets fitted'],
            explanation: 'Causative passive places the object between "had" and the past participle: "had new carpets fitted".',
            studySectionRef: 'A',
          },
          {
            id: 'b2-11-2',
            prompt: 'After three calls, we finally got a technician {{blank}} the server outage.',
            options: [
              'to diagnose',
              'diagnose',
              'diagnosed',
              'diagnosing',
            ],
            acceptedAnswers: ['to diagnose'],
            explanation: 'When the agent is named after "get", use a "to"-infinitive: "got a technician to diagnose".',
            studySectionRef: 'B',
          },
          {
            id: 'b2-11-3',
            prompt: 'The clinic director had the receptionist {{blank}} every patient before noon.',
            options: [
              'confirm',
              'to confirm',
              'confirmed',
              'confirming',
            ],
            acceptedAnswers: ['confirm'],
            explanation: 'When the agent is named after "have", use a bare infinitive: "had the receptionist confirm".',
            studySectionRef: 'B',
          },
          {
            id: 'b2-11-4',
            prompt: 'Several floorboards in the dance studio {{blank}} before next term starts.',
            options: [
              'need replacing',
              'need replace',
              'need to replace',
              'are needing replaced',
            ],
            acceptedAnswers: ['need replacing'],
            explanation: 'With an inanimate subject ("floorboards"), "need + -ing" carries passive meaning ("need to be replaced").',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '33.2',
        type: 'gap_fill',
        title: 'Forming Causative Clauses',
        instructions: 'Complete each sentence using the bracketed words in the correct causative or passive-need form.',
        items: [
          {
            id: 'b2-11-5',
            prompt: 'Marta {{blank}} while she was photographing the square in Prague.',
            hintWord: '(have / her camera / steal)',
            acceptedAnswers: ['had her camera stolen'],
            explanation: 'An unfortunate past incident uses "had + object + past participle": "had her camera stolen".',
            studySectionRef: 'A',
          },
          {
            id: 'b2-11-6',
            prompt: 'You should {{blank}} the agreement before signing the commercial lease.',
            hintWord: '(get / a lawyer / review)',
            acceptedAnswers: ['get a lawyer to review'],
            explanation: 'After "get + person", use a "to"-infinitive: "get a lawyer to review".',
            studySectionRef: 'B',
          },
          {
            id: 'b2-11-7',
            prompt: 'Does the kitchen extractor fan {{blank}} again, or is it just noisy?',
            hintWord: '(need / clean)',
            acceptedAnswers: ['need cleaning', 'need to be cleaned'],
            explanation: 'Both "need cleaning" and "need to be cleaned" express passive necessity.',
            studySectionRef: 'B',
          },
          {
            id: 'b2-11-8',
            prompt: 'We are {{blank}} by a local carpenter next Tuesday.',
            hintWord: '(have / the bookshelves / install)',
            acceptedAnswers: ['having the bookshelves installed'],
            explanation: 'Present continuous causative: "are having the bookshelves installed".',
            studySectionRef: 'A',
          },
        ],
      },
      {
        id: '33.3',
        type: 'key_word_transformation',
        title: 'Key Word Transformation',
        instructions: 'Complete the second sentence using 2 to 5 words, including the key word in capitals.',
        items: [
          {
            id: 'b2-11-9',
            prompt: 'A specialist tuned our upright piano yesterday afternoon.',
            contextLeadIn: 'We ',
            contextEnding: ' by a specialist yesterday afternoon.',
            keyWord: 'HAD',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ['had our upright piano tuned', 'had our piano tuned'],
            partialMatchClauses: [['had our'], ['piano tuned', 'upright piano tuned']],
            explanation: 'Causative "had + object + past participle" expresses an arranged service.',
            studySectionRef: 'A',
          },
          {
            id: 'b2-11-10',
            prompt: 'I persuaded my cousin to translate the legal contract for me.',
            contextLeadIn: 'I ',
            contextEnding: ' the legal contract for me.',
            keyWord: 'GOT',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ['got my cousin to translate'],
            partialMatchClauses: [['got my cousin'], ['to translate']],
            explanation: '"Persuaded someone to do something" transforms into "got + person + to-infinitive".',
            studySectionRef: 'B',
          },
          {
            id: 'b2-11-11',
            prompt: 'Someone ought to service the office coffee machine soon.',
            contextLeadIn: 'The office coffee machine ',
            contextEnding: ' soon.',
            keyWord: 'NEEDS',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ['needs servicing', 'needs to be serviced'],
            partialMatchClauses: [['needs'], ['servicing', 'to be serviced']],
            explanation: 'Passive need is expressed with "needs servicing" or "needs to be serviced".',
            studySectionRef: 'B',
          },
          {
            id: 'b2-11-12',
            prompt: 'The manager asked the couriers to deliver the parcels before five o’clock.',
            contextLeadIn: 'The manager ',
            contextEnding: ' the parcels before five o’clock.',
            keyWord: 'HAD',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ['had the couriers deliver'],
            partialMatchClauses: [['had the couriers'], ['deliver']],
            explanation: 'Delegating an action to a named agent takes "had + person + bare infinitive".',
            studySectionRef: 'B',
          },
        ],
      },
    ],
  },

  // ============================================================================
  // UNIT 34 (b2-12): Gerunds & Infinitives with Meaning Shifts
  // ============================================================================
  {
    id: 'b2-12',
    unitNumber: 34,
    level: 'B2',
    category: 'Voice, Verb Patterns & Discourse',
    title: 'Gerunds & Infinitives with Meaning Shifts',
    subtitle: 'Verbs that change meaning between -ing and to-infinitive (remember, forget, regret, stop, try, mean, go on)',
    estimatedMinutes: 14,
    studySections: [
      {
        id: 'A',
        title: 'Memory & Regret: remember, forget, regret',
        explanation: [
          'With "remember", "forget", and "regret", the "-ing" form looks BACKWARD at an earlier event or memory, whereas the "to"-infinitive looks FORWARD to an obligation or an announcement about to be made.',
          '"Remember / forget + -ing" refers to having (or losing) a memory of something you already did. "Remember / forget + to-infinitive" refers to keeping (or failing) a duty or task.',
          '"Regret + -ing" expresses sorrow about a past choice. "Regret + to-infinitive" (with verbs like inform, tell, announce, say) introduces formal bad news right now.',
        ],
        examples: [
          {
            english: 'I distinctly remember locking the studio door before walking to the bus stop.',
            note: 'Memory of a completed past action.',
            wrong: 'I distinctly remember to lock the studio door before walking to the bus stop.',
          },
          {
            english: 'Please remember to attach the signed consent form before submitting your application.',
            note: 'Task you must not forget to carry out.',
          },
          {
            english: 'We regret to inform passengers that the 18:15 ferry has been cancelled due to gale warnings.',
            note: 'Formal announcement of bad news ("regret + to inform").',
            wrong: 'We regret informing passengers that the 18:15 ferry has been cancelled.',
          },
        ],
        comparisonTable: {
          headers: ['Verb', '-ing (Backward / Experience) vs to-infinitive (Forward / Task)'],
          rows: [
            ['remember', '-ing = recall a past event | to = not forget a duty'],
            ['forget', '-ing = have no memory of past | to = fail to do a task'],
            ['regret', '-ing = feel sorry about past action | to = formally announce bad news'],
          ],
        },
        pitfallNote:
          '"Forget + -ing" is most natural in negatives or questions ("I\'ll never forget seeing the northern lights"), while "forget + to-infinitive" is standard for neglected tasks ("He forgot to reply").',
      },
      {
        id: 'B',
        title: 'Action Shifts, Effort & Intention: stop, try, mean, go on',
        explanation: [
          '"Stop + -ing" means quitting an activity altogether; "stop + to-infinitive" means pausing one activity in order to do something else (infinitive of purpose).',
          '"Try + -ing" means experimenting with a possible solution to see if it works; "try + to-infinitive" means making an effort at something difficult.',
          '"Mean + -ing" means involving or leading to a consequence; "mean + to-infinitive" means intending or planning to do something. "Go on + -ing" means continuing the same activity, whereas "go on + to-infinitive" means moving on to the next stage or topic.',
        ],
        examples: [
          {
            english: 'Halfway up the mountain pass, we stopped to check the map.',
            note: 'Paused walking in order to check the map (purpose).',
            wrong: 'Halfway up the mountain pass, we stopped checking the map.',
          },
          {
            english: 'If the radiator still clicks, try bleeding the valve with a radiator key.',
            note: 'Experiment with a method to solve a problem.',
          },
          {
            english: 'Accepting the promotion will mean relocating to Brussels for two years.',
            note: '"Mean + -ing" = entail / involve as a consequence.',
          },
          {
            english: 'After summarising the survey data, the presenter went on to outline three proposals.',
            note: 'Moved from one stage to the next.',
          },
        ],
        comparisonTable: {
          headers: ['Verb', '-ing vs to-infinitive'],
          rows: [
            ['stop', '-ing = quit an activity | to = pause in order to do another'],
            ['try', '-ing = test as an experiment | to = attempt something difficult'],
            ['mean', '-ing = involve as a result | to = intend / plan'],
            ['go on', '-ing = continue the same action | to = move on to the next stage'],
          ],
        },
        pitfallNote:
          'When "stop" means "give up a habit", never use a "to"-infinitive: say "She stopped eating refined sugar", not *"She stopped to eat refined sugar"* (which means she paused in order to eat it!).',
      },
    ],
    exerciseGroups: [
      {
        id: '34.1',
        type: 'multiple_choice',
        title: 'Choosing Between -ing and to-infinitive',
        instructions: 'Select the form that fits the intended meaning of each sentence.',
        items: [
          {
            id: 'b2-12-1',
            prompt: 'We regret {{blank}} you that your research proposal was not selected for this year’s funding round.',
            options: ['to inform', 'informing', 'having informed', 'inform'],
            acceptedAnswers: ['to inform'],
            explanation: 'Formal bad-news announcements take "regret + to-infinitive" ("regret to inform").',
            studySectionRef: 'A',
          },
          {
            id: 'b2-12-2',
            prompt: 'On her way to the airport, Clara stopped {{blank}} a spare phone charger at a kiosk.',
            options: ['to buy', 'buying', 'buy', 'having bought'],
            acceptedAnswers: ['to buy'],
            explanation: 'She paused her journey in order to buy a charger (infinitive of purpose): "stopped to buy".',
            studySectionRef: 'B',
          },
          {
            id: 'b2-12-3',
            prompt: 'If the dough feels too sticky, try {{blank}} a tablespoon of flour before kneading it again.',
            options: ['adding', 'to add', 'add', 'to have added'],
            acceptedAnswers: ['adding'],
            explanation: '"Try + -ing" means testing an adjustment as an experiment to see if it fixes the issue.',
            studySectionRef: 'B',
          },
          {
            id: 'b2-12-4',
            prompt: 'Taking the early train every morning will mean {{blank}} up before six o’clock.',
            options: ['getting', 'to get', 'get', 'having got'],
            acceptedAnswers: ['getting'],
            explanation: '"Mean + -ing" expresses an inevitable consequence ("will involve getting up").',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '34.2',
        type: 'gap_fill',
        title: 'Meaning Shifts in Context',
        instructions: 'Complete each sentence with either the -ing form or the to-infinitive of the bracketed verb.',
        items: [
          {
            id: 'b2-12-5',
            prompt: 'I will never forget {{blank}} the aurora borealis shimmer above the fjord.',
            hintWord: '(watch)',
            acceptedAnswers: ['watching'],
            explanation: 'A vivid memory of a past experience takes "forget + -ing": "watching".',
            studySectionRef: 'A',
          },
          {
            id: 'b2-12-6',
            prompt: 'Did you remember {{blank}} the greenhouse windows before the hailstorm started?',
            hintWord: '(shut)',
            acceptedAnswers: ['to shut'],
            explanation: 'Checking whether a duty or precaution was carried out takes "remember + to-infinitive": "to shut".',
            studySectionRef: 'A',
          },
          {
            id: 'b2-12-7',
            prompt: 'After founding two small local bookshops, Maya went on {{blank}} a national publishing house.',
            hintWord: '(launch)',
            acceptedAnswers: ['to launch'],
            explanation: 'Moving on to a new stage in a career or narrative takes "go on + to-infinitive": "to launch".',
            studySectionRef: 'B',
          },
          {
            id: 'b2-12-8',
            prompt: 'He tried {{blank}} the jammed drawer with both hands, but the wood had swollen completely.',
            hintWord: '(open)',
            acceptedAnswers: ['to open'],
            explanation: 'Making a physical effort against difficulty uses "try + to-infinitive": "to open".',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '34.3',
        type: 'error_correction',
        title: 'Spot & Correct the Error',
        instructions: 'Identify the grammatical error and type the corrected phrase (or the full corrected sentence). If the sentence is already correct, type OK.',
        items: [
          {
            id: 'b2-12-9',
            prompt: 'I deeply regret to turn down that internship in Lyon; it would have taught me so much.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'turning down',
              'I deeply regret turning down that internship in Lyon; it would have taught me so much',
            ],
            explanation: 'Sorrow about a past decision takes "regret + -ing": write "turning down" (or "having turned down").',
            studySectionRef: 'A',
          },
          {
            id: 'b2-12-10',
            prompt: 'Please stop to tap your pen against the desk while everyone else is taking the listening test.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'tapping',
              'Please stop tapping your pen against the desk while everyone else is taking the listening test',
            ],
            explanation: 'Asking someone to quit an ongoing habit requires "stop + -ing": "stop tapping".',
            studySectionRef: 'B',
          },
          {
            id: 'b2-12-11',
            prompt: 'I genuinely meant to call you after the meeting, but my battery died on the train.',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation: 'Correct: "mean + to-infinitive" accurately expresses a past intention.',
            studySectionRef: 'B',
          },
          {
            id: 'b2-12-12',
            prompt: 'She forgot locking the side gate last night, so the delivery driver left the parcel inside.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'to lock',
              'She forgot to lock the side gate last night, so the delivery driver left the parcel inside',
            ],
            explanation: 'Failing to perform a task ("so the driver left it inside") requires "forgot to lock".',
            studySectionRef: 'A',
          },
        ],
      },
    ],
  },

  // ============================================================================
  // UNIT 35 (b2-13): Reporting Verbs & Structures
  // ============================================================================
  {
    id: 'b2-13',
    unitNumber: 35,
    level: 'B2',
    category: 'Voice, Verb Patterns & Discourse',
    title: 'Reporting Verbs & Structures',
    subtitle: 'Pattern precision with accuse, deny, insist, suggest, warn, advise, apologise, and refuse',
    estimatedMinutes: 14,
    studySections: [
      {
        id: 'A',
        title: 'Infinitive Patterns: verb + (object) + (not) to-infinitive',
        explanation: [
          'Some reporting verbs take a direct "to"-infinitive without an object: "agree, offer, promise, refuse, threaten" ("He refused to sign the waiver").',
          'Others require an object before the "to"-infinitive: "advise, ask, encourage, invite, order, persuade, remind, tell, urge, warn" ("She warned us not to cross the flooded road").',
          'For negative reported commands or advice, always place "not" BEFORE "to": "warned him not to touch" (never *"warned him to not touch"* in formal style).',
        ],
        examples: [
          {
            english: 'The technician advised us not to restart the router during the firmware update.',
            note: 'Verb + object + not + to-infinitive.',
            wrong: 'The technician advised not to restart the router during the firmware update.',
          },
          {
            english: 'The supplier refused to honour the expired discount voucher.',
            note: 'No object before "to"-infinitive after "refuse".',
          },
        ],
        comparisonTable: {
          headers: ['Pattern', 'Key Reporting Verbs'],
          rows: [
            ['verb + (not) to-infinitive', 'agree, claim, offer, promise, refuse, threaten'],
            ['verb + object + (not) to-infinitive', 'advise, encourage, invite, persuade, remind, warn'],
          ],
        },
        pitfallNote:
          'Never use *"suggest someone to do something"* or *"recommend someone to do something"*. Use "suggest + -ing" or "suggest (that) + subject + (should) + bare infinitive".',
      },
      {
        id: 'B',
        title: 'Gerund & Prepositional Reporting Patterns',
        explanation: [
          'Verbs that take a gerund ("-ing") directly include "admit, deny, recommend, suggest" ("He denied deleting the shared folder").',
          'Several high-frequency B2 reporting verbs require a specific preposition before the gerund: "apologise (to someone) for + -ing", "insist on + -ing", "boast about + -ing", "complain about + -ing".',
          'Transitive prepositional verbs place the person between the verb and preposition: "accuse someone of + -ing", "blame someone for + -ing", "congratulate someone on + -ing".',
        ],
        examples: [
          {
            english: 'The auditor accused the manager of falsifying two travel receipts.',
            note: '"Accuse + object + of + -ing".',
            wrong: 'The auditor accused the manager for falsifying two travel receipts.',
          },
          {
            english: 'The coach insisted on reviewing the match footage before training.',
            note: '"Insist on + -ing" (no object needed).',
          },
          {
            english: 'The airline apologised for delaying the evening departure.',
            wrong: 'The airline apologised to delay the evening departure.',
          },
        ],
        comparisonTable: {
          headers: ['Pattern', 'Key Reporting Verbs & Prepositions'],
          rows: [
            ['verb + -ing', 'admit, deny, recommend, suggest'],
            ['verb + preposition + -ing', 'apologise for, insist on, boast about, complain about'],
            ['verb + object + preposition + -ing', 'accuse ... of, blame ... for, congratulate ... on'],
          ],
        },
        pitfallNote:
          'Watch the preposition pairs carefully: "accuse someone OF" (not "for"), "blame someone FOR", "apologise FOR", and "insist ON".',
      },
    ],
    exerciseGroups: [
      {
        id: '35.1',
        type: 'gap_fill',
        title: 'Prepositions & Verb Patterns',
        instructions: 'Complete each reported sentence with the correct preposition and/or verb form using the bracketed prompt.',
        items: [
          {
            id: 'b2-13-1',
            prompt: 'The journalist accused the spokesperson {{blank}} the survey figures.',
            hintWord: '(distort)',
            acceptedAnswers: ['of distorting'],
            explanation: '"Accuse someone" is followed by "of + -ing": "of distorting".',
            studySectionRef: 'B',
          },
          {
            id: 'b2-13-2',
            prompt: 'The catering company apologised {{blank}} the hot lunch by forty minutes.',
            hintWord: '(delay)',
            acceptedAnswers: ['for delaying'],
            explanation: '"Apologise" takes "for + -ing": "for delaying".',
            studySectionRef: 'B',
          },
          {
            id: 'b2-13-3',
            prompt: 'Our tour leader insisted {{blank}} every backpack before we crossed the suspension bridge.',
            hintWord: '(weigh)',
            acceptedAnswers: ['on weighing'],
            explanation: '"Insist" takes the preposition "on + -ing": "on weighing".',
            studySectionRef: 'B',
          },
          {
            id: 'b2-13-4',
            prompt: 'The consultant suggested {{blank}} a two-week trial before purchasing the licence.',
            hintWord: '(run)',
            acceptedAnswers: ['running'],
            explanation: '"Suggest" without a "that"-clause takes a direct gerund: "running".',
            studySectionRef: 'A',
          },
        ],
      },
      {
        id: '35.2',
        type: 'error_correction',
        title: 'Spot & Correct the Error',
        instructions: 'Identify the grammatical error and type the corrected phrase (or the full corrected sentence). If the sentence is already correct, type OK.',
        items: [
          {
            id: 'b2-13-5',
            prompt: 'My career adviser suggested me to apply for the graduate scheme in Edinburgh.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'that I apply / that I should apply / applying',
              'My career adviser suggested {that I apply|that I should apply|applying} for the graduate scheme in Edinburgh',
            ],
            explanation: '"Suggest" cannot take "object + to-infinitive"; use "suggested that I (should) apply" or "suggested applying".',
            studySectionRef: 'A',
          },
          {
            id: 'b2-13-6',
            prompt: 'The receptionist denied to have seen anyone enter the back corridor after seven.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'having seen / seeing',
              'The receptionist denied {having seen|seeing} anyone enter the back corridor after seven',
            ],
            explanation: '"Deny" is followed by a gerund ("seeing" / "having seen"), never a "to"-infinitive.',
            studySectionRef: 'B',
          },
          {
            id: 'b2-13-7',
            prompt: 'The ranger warned hikers not to leave the marked trail after dusk.',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation: 'Correct: "warn + object + not to + infinitive" is accurately structured.',
            studySectionRef: 'A',
          },
          {
            id: 'b2-13-8',
            prompt: 'Several commuters blamed the station staff of failing to announce the platform change.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'for failing',
              'Several commuters blamed the station staff for failing to announce the platform change',
            ],
            explanation: '"Blame someone" takes "for + -ing" (whereas "accuse someone" takes "of + -ing").',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '35.3',
        type: 'key_word_transformation',
        title: 'Key Word Transformation',
        instructions: 'Complete the second sentence using 2 to 5 words, including the key word in capitals.',
        items: [
          {
            id: 'b2-13-9',
            prompt: '"You copied our logo without permission," the designer told the start-up.',
            contextLeadIn: 'The designer ',
            contextEnding: ' their logo without permission.',
            keyWord: 'ACCUSED',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ['accused the start-up of copying'],
            partialMatchClauses: [['accused the start-up'], ['of copying']],
            explanation: 'Direct accusation transforms into "accused + object + of + -ing".',
            studySectionRef: 'B',
          },
          {
            id: 'b2-13-10',
            prompt: '"I did not leak the confidential draft to the press," said the intern.',
            contextLeadIn: 'The intern ',
            contextEnding: ' the confidential draft to the press.',
            keyWord: 'DENIED',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ['denied leaking', 'denied having leaked'],
            partialMatchClauses: [['denied'], ['leaking', 'having leaked']],
            explanation: '"Deny" takes a gerund ("denied leaking") or perfect gerund ("denied having leaked").',
            studySectionRef: 'B',
          },
          {
            id: 'b2-13-11',
            prompt: '"I\'m sorry I interrupted your presentation earlier," Owen said to Priya.',
            contextLeadIn: 'Owen ',
            contextEnding: ' presentation earlier.',
            keyWord: 'APOLOGISED',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ['apologised for interrupting her', "apologised for interrupting Priya's"],
            partialMatchClauses: [['apologised for'], ['interrupting her', "interrupting Priya's"]],
            explanation: 'Use "apologised for + -ing" and shift the possessive pronoun to "her" (or "Priya\'s").',
            studySectionRef: 'B',
          },
          {
            id: 'b2-13-12',
            prompt: '"Don\'t swim beyond the red buoys," the lifeguard told us.',
            contextLeadIn: 'The lifeguard ',
            contextEnding: ' beyond the red buoys.',
            keyWord: 'WARNED',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ['warned us not to swim'],
            partialMatchClauses: [['warned us'], ['not to swim']],
            explanation: 'Negative warning takes "warned + object + not to + bare infinitive".',
            studySectionRef: 'A',
          },
        ],
      },
    ],
  },

  // ============================================================================
  // UNIT 36 (b2-14): Non-Defining & Prepositional Relative Clauses
  // ============================================================================
  {
    id: 'b2-14',
    unitNumber: 36,
    level: 'B2',
    category: 'Voice, Verb Patterns & Discourse',
    title: 'Non-Defining & Prepositional Relative Clauses',
    subtitle: 'Comma punctuation, whose, whom, and sentential which clauses',
    estimatedMinutes: 13,
    studySections: [
      {
        id: 'A',
        title: 'Defining vs Non-Defining Relative Clauses & Whose',
        explanation: [
          'A non-defining relative clause adds extra, non-essential information about an already identified noun and MUST be set off with commas.',
          'In non-defining clauses, NEVER use "that" instead of "who" or "which", and NEVER omit the relative pronoun even when it is the object of the verb.',
          'Use "whose" to show possession or close association for both people and things ("the gallery, whose glass roof was restored last year").',
        ],
        examples: [
          {
            english: 'Dr Alvarez, who led the marine expedition, presented her findings in Lisbon.',
            note: 'Commas separate the non-defining clause; "that" is impossible here.',
            wrong: 'Dr Alvarez, that led the marine expedition, presented her findings in Lisbon.',
          },
          {
            english: 'The documentary, which we watched in two sittings, examined urban noise.',
            note: 'Object pronoun "which" cannot be omitted in a non-defining clause.',
            wrong: 'The documentary, we watched in two sittings, examined urban noise.',
          },
          {
            english: 'The timber bridge, whose central arch dates from 1840, carries only pedestrians now.',
            note: '"Whose" works for inanimate nouns as well as people.',
          },
        ],
        comparisonTable: {
          headers: ['Feature', 'Defining vs Non-Defining'],
          rows: [
            ['Commas', 'Defining: no commas | Non-defining: commas required'],
            ['Use of "that"', 'Defining: allowed for who/which | Non-defining: NEVER allowed'],
            ['Omitting object pronoun', 'Defining: allowed | Non-defining: NEVER allowed'],
          ],
        },
        pitfallNote:
          'Do not confuse "whose" (possessive determiner + noun) with "who\'s" (= who is / who has).',
      },
      {
        id: 'B',
        title: 'Prepositional Relatives (whom / which) & Sentential ", which"',
        explanation: [
          'In formal style, place a preposition directly before the relative pronoun: "in which", "on which", "by which", "to whom", "for whom". Never use "that" or "who" immediately after a preposition — use "whom" for people and "which" for things.',
          'Quantifiers and partitives also precede "of whom" / "of which" in non-defining clauses ("thirty volunteers, most of whom were students").',
          'To comment on a whole preceding clause rather than a single noun, use a comma followed by "which" — never "what" ("The bus broke down twice, which delayed the entire tour").',
        ],
        examples: [
          {
            english: 'The committee to whom the proposal was submitted requested clearer costings.',
            note: 'Formal preposition + "whom" (never *"to who"* or *"to that"*).',
            wrong: 'The committee to who the proposal was submitted requested clearer costings.',
          },
          {
            english: 'Twelve engineers attended the workshop, half of whom had travelled from abroad.',
            note: 'Quantifier + "of whom" after a comma.',
          },
          {
            english: 'The hotel upgraded our room free of charge, which made up for the noisy radiator.',
            note: 'Sentential ", which" refers to the entire previous clause.',
            wrong: 'The hotel upgraded our room free of charge, what made up for the noisy radiator.',
          },
        ],
        pitfallNote:
          'When commenting on an entire situation after a comma, always choose ", which" — never ", what" and never ", that".',
      },
    ],
    exerciseGroups: [
      {
        id: '36.1',
        type: 'multiple_choice',
        title: 'Relative Pronouns & Prepositional Clauses',
        instructions: 'Choose the best option to complete each sentence.',
        items: [
          {
            id: 'b2-14-1',
            prompt: 'The train arrived forty minutes early, {{blank}} gave us time for breakfast near the station.',
            options: ['which', 'what', 'that', 'whom'],
            acceptedAnswers: ['which'],
            explanation: 'A sentential relative clause commenting on the whole preceding clause requires ", which".',
            studySectionRef: 'B',
          },
          {
            id: 'b2-14-2',
            prompt: 'The former curator, {{blank}} personal notebooks were donated to the city archive, worked here for thirty years.',
            options: ['whose', "who's", 'whom', 'which'],
            acceptedAnswers: ['whose'],
            explanation: 'Possessive relationship before a noun ("personal notebooks") requires "whose".',
            studySectionRef: 'A',
          },
          {
            id: 'b2-14-3',
            prompt: 'The consultant {{blank}} we discussed the zoning rules recommended a second survey.',
            options: ['with whom', 'with who', 'with that', 'whom with'],
            acceptedAnswers: ['with whom'],
            explanation: 'When a preposition precedes the relative pronoun for a person, formal English requires "whom": "with whom".',
            studySectionRef: 'B',
          },
          {
            id: 'b2-14-4',
            prompt: 'Our neighbours, {{blank}} returned from Kyoto last night, brought us green tea.',
            options: ['who', 'that', 'whom', 'which'],
            acceptedAnswers: ['who'],
            explanation: 'Subject pronoun for people in a non-defining clause (between commas) must be "who", never "that".',
            studySectionRef: 'A',
          },
        ],
      },
      {
        id: '36.2',
        type: 'error_correction',
        title: 'Spot & Correct the Error',
        instructions: 'Identify the grammatical error and type the corrected phrase (or the full corrected sentence). If the sentence is already correct, type OK.',
        items: [
          {
            id: 'b2-14-5',
            prompt: 'The botanical garden, that was founded in 1892, closes at sunset during the winter months.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'which',
              'The botanical garden, which was founded in 1892, closes at sunset during the winter months',
            ],
            explanation: '"That" cannot introduce a non-defining relative clause after a comma; use "which".',
            studySectionRef: 'A',
          },
          {
            id: 'b2-14-6',
            prompt: 'The guest speaker cancelled at the last minute, what forced us to reschedule the panel.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'which',
              'The guest speaker cancelled at the last minute, which forced us to reschedule the panel',
            ],
            explanation: 'Use ", which" (not ", what") to refer back to an entire preceding clause.',
            studySectionRef: 'B',
          },
          {
            id: 'b2-14-7',
            prompt: 'The report contained twenty case studies, only four of which were relevant to rural clinics.',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation: 'Correct: quantifier + "of which" in a non-defining clause is grammatically sound.',
            studySectionRef: 'B',
          },
          {
            id: 'b2-14-8',
            prompt: 'The supervisor to who I sent the revised timetable has not replied yet.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'to whom',
              'The supervisor to whom I sent the revised timetable has not replied yet',
            ],
            explanation: 'Immediately after a preposition ("to"), use the object form "whom", not "who".',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '36.3',
        type: 'key_word_transformation',
        title: 'Key Word Transformation',
        instructions: 'Complete the second sentence using 2 to 5 words, including the key word in capitals.',
        items: [
          {
            id: 'b2-14-9',
            prompt: 'All flights were grounded by fog, and that meant we missed the opening dinner.',
            contextLeadIn: 'All flights were grounded by fog, ',
            contextEnding: ' we missed the opening dinner.',
            keyWord: 'WHICH',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ['which meant (that)'],
            partialMatchClauses: [['which'], ['meant', 'meant that']],
            explanation: 'Sentential ", which meant (that)" links the cause to its consequence.',
            studySectionRef: 'B',
          },
          {
            id: 'b2-14-10',
            prompt: 'The violinist’s instrument dates back to 1715, and she is performing tonight.',
            contextLeadIn: 'The violinist, ',
            contextEnding: ' to 1715, is performing tonight.',
            keyWord: 'WHOSE',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ['whose instrument dates back'],
            partialMatchClauses: [['whose instrument'], ['dates back']],
            explanation: 'Possessive "whose" joins the noun phrase into a non-defining relative clause.',
            studySectionRef: 'A',
          },
          {
            id: 'b2-14-11',
            prompt: 'I borrowed this field guide from an ornithologist, and she lives in Cork.',
            contextLeadIn: 'The ornithologist ',
            contextEnding: ' this field guide lives in Cork.',
            keyWord: 'WHOM',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ['from whom I borrowed'],
            partialMatchClauses: [['from whom'], ['I borrowed']],
            explanation: 'Fronting the preposition gives "from whom I borrowed".',
            studySectionRef: 'B',
          },
          {
            id: 'b2-14-12',
            prompt: 'Ten apprentices applied for the grant, and none of them had prior workshop experience.',
            contextLeadIn: 'Ten apprentices applied for the grant, ',
            contextEnding: ' had prior workshop experience.',
            keyWord: 'NONE',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ['none of whom'],
            partialMatchClauses: [['none of'], ['whom']],
            explanation: 'Partitive quantifier + "of whom" joins the second clause cleanly after a comma.',
            studySectionRef: 'B',
          },
        ],
      },
    ],
  },

  // ============================================================================
  // UNIT 37 (b2-15): Clauses of Concession, Purpose & Result
  // ============================================================================
  {
    id: 'b2-15',
    unitNumber: 37,
    level: 'B2',
    category: 'Voice, Verb Patterns & Discourse',
    title: 'Clauses of Concession, Purpose & Result',
    subtitle: 'although / even though vs despite / in spite of, so that / in order to, and so / such ... that',
    estimatedMinutes: 13,
    studySections: [
      {
        id: 'A',
        title: 'Concession: although / even though vs despite / in spite of',
        explanation: [
          '"Although", "though", and "even though" (stronger emphasis) are conjunctions: they MUST introduce a full clause containing a subject and a finite verb.',
          '"Despite" and "in spite of" are prepositions: they are followed by a noun phrase, an "-ing" form (when the subjects match or with a possessive/object subject), or "the fact that + clause".',
        ],
        examples: [
          {
            english: 'Even though the ferry crossing was rough, none of the passengers felt unwell.',
            note: '"Even though" + subject ("the ferry crossing") + verb ("was").',
            wrong: 'Even though the rough ferry crossing, none of the passengers felt unwell.',
          },
          {
            english: 'Despite working twelve-hour shifts, the rescue team remained focused.',
            note: '"Despite + -ing" (same subject: the rescue team).',
            wrong: 'Despite of working twelve-hour shifts, the rescue team remained focused.',
          },
          {
            english: 'In spite of the fact that the hall was unheated, the audience stayed until the encore.',
            note: '"In spite of the fact that" introduces a full clause.',
          },
        ],
        comparisonTable: {
          headers: ['Linker', 'Required Complement'],
          rows: [
            ['although / though / even though', 'Subject + finite verb (full clause)'],
            ['despite / in spite of', 'Noun phrase / -ing form / the fact that + clause'],
          ],
        },
        pitfallNote:
          'Never write *"despite of"* ("despite" has no "of", while "in spite of" always requires "of"). Also never place "despite" directly before a finite clause without "the fact that".',
      },
      {
        id: 'B',
        title: 'Purpose (in order to, so that) & Result (so / such ... that)',
        explanation: [
          'For purpose with the same subject, use "to", "in order (not) to", or "so as (not) to" + bare infinitive. In negative purpose ("to avoid X"), "in order not to" and "so as not to" are far clearer than bare "not to".',
          'When the subject of the purpose clause is different (or when a modal such as "can / could / would" is included), use "so that + subject + modal".',
          'For result, use "so + adjective / adverb + that" (and "so many / much / few / little + noun + that"), versus "such + (a/an) + adjective + noun + that". Omit "a/an" before plural or uncountable nouns after "such".',
        ],
        examples: [
          {
            english: 'We labelled every cable clearly so as not to confuse the sound engineers.',
            note: 'Negative purpose with same subject.',
            wrong: 'We labelled every cable clearly so as to not confuse the sound engineers.',
          },
          {
            english: 'The tutor recorded the lecture so that absent students could review the diagrams.',
            note: 'Different subject ("absent students") requires "so that + subject + could".',
          },
          {
            english: 'The museum curated such fascinating exhibitions that visitor numbers doubled.',
            note: 'Plural noun ("exhibitions") takes "such + adjective + noun" without "a/an".',
            wrong: 'The museum curated so fascinating exhibitions that visitor numbers doubled.',
          },
        ],
        comparisonTable: {
          headers: ['Structure', 'Example Pattern'],
          rows: [
            ['in order (not) to / so as (not) to', 'Same-subject purpose + bare infinitive'],
            ['so that + subject + can/could/will/would', 'Purpose with modal or different subject'],
            ['so + adj / adv + that', 'so steep that / so quietly that'],
            ['such + (a/an) + adj + noun + that', 'such a sharp bend / such clear data (no "a")'],
          ],
        },
        pitfallNote:
          'Never use "so" directly before "adjective + noun" (*"so good weather"* is wrong — use "such good weather"). Remember "weather, advice, information, equipment, traffic" are uncountable and take NO "a/an" after "such".',
      },
    ],
    exerciseGroups: [
      {
        id: '37.1',
        type: 'multiple_choice',
        title: 'Concession, Purpose & Result Linkers',
        instructions: 'Choose the option that completes each sentence accurately.',
        items: [
          {
            id: 'b2-15-1',
            prompt: '{{blank}} the steep climb up the limestone ridge, the hikers reached the hut before midday.',
            options: ['Despite', 'Although', 'Even though', 'In spite'],
            acceptedAnswers: ['Despite'],
            explanation: '"The steep climb up the limestone ridge" is a noun phrase, so it requires the preposition "Despite" (or "In spite of").',
            studySectionRef: 'A',
          },
          {
            id: 'b2-15-2',
            prompt: 'The surgeon spoke calmly {{blank}} alarm the patient’s family.',
            options: ['so as not to', 'in order to not', 'for not to', 'so that not'],
            acceptedAnswers: ['so as not to'],
            explanation: 'Negative purpose with the same subject uses "so as not to + bare infinitive" (or "in order not to").',
            studySectionRef: 'B',
          },
          {
            id: 'b2-15-3',
            prompt: 'It was {{blank}} dense fog that the harbour authorities suspended all ferries.',
            options: ['such', 'so', 'such a', 'so much'],
            acceptedAnswers: ['such'],
            explanation: '"Fog" is uncountable here, so "such + adjective + uncountable noun + that" (without "a") is required.',
            studySectionRef: 'B',
          },
          {
            id: 'b2-15-4',
            prompt: 'Please leave the spare key under the planter {{blank}} the plumber can get in tomorrow morning.',
            options: ['so that', 'in order to', 'so as to', 'despite'],
            acceptedAnswers: ['so that'],
            explanation: 'A different subject ("the plumber") + modal ("can") requires a "so that" purpose clause.',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '37.2',
        type: 'error_correction',
        title: 'Spot & Correct the Error',
        instructions: 'Identify the grammatical error and type the corrected phrase (or the full corrected sentence). If the sentence is already correct, type OK.',
        items: [
          {
            id: 'b2-15-5',
            prompt: 'Despite of the tight deadline, the translators delivered a polished manuscript on Friday.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'Despite / In spite of',
              '{Despite|In spite of} the tight deadline, the translators delivered a polished manuscript on Friday',
            ],
            explanation: '"Despite" is never followed by "of"; use either "Despite" or "In spite of".',
            studySectionRef: 'A',
          },
          {
            id: 'b2-15-6',
            prompt: 'The speaker used a microphone so that everyone in the back row could hear clearly.',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation: 'Correct: "so that + subject + modal" accurately expresses purpose with a different subject.',
            studySectionRef: 'B',
          },
          {
            id: 'b2-15-7',
            prompt: 'Although the prolonged drought, the vineyard produced a surprisingly balanced harvest.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'Despite / In spite of',
              '{Despite|In spite of} the prolonged drought, the vineyard produced a surprisingly balanced harvest',
            ],
            explanation: '"Although" requires a full clause with a verb; before the noun phrase "the prolonged drought", use "Despite" or "In spite of".',
            studySectionRef: 'A',
          },
          {
            id: 'b2-15-8',
            prompt: 'The guide gave us so helpful information that we planned the whole itinerary in ten minutes.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'such helpful information',
              'The guide gave us such helpful information that we planned the whole itinerary in ten minutes',
            ],
            explanation: 'Before "adjective + noun" ("helpful information"), use "such" rather than "so", and omit "a/an" with uncountable "information".',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '37.3',
        type: 'key_word_transformation',
        title: 'Key Word Transformation',
        instructions: 'Complete the second sentence using 2 to 5 words, including the key word in capitals.',
        items: [
          {
            id: 'b2-15-9',
            prompt: 'Even though the acoustics were poor, the quartet played wonderfully.',
            contextLeadIn: 'Despite ',
            contextEnding: ', the quartet played wonderfully.',
            keyWord: 'POOR',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ['the poor acoustics'],
            partialMatchClauses: [['the poor'], ['acoustics']],
            explanation: '"Despite" takes a noun phrase ("the poor acoustics") in place of an "even though" clause.',
            studySectionRef: 'A',
          },
          {
            id: 'b2-15-10',
            prompt: 'Although she had a sprained wrist, Elena completed the cello recital.',
            contextLeadIn: 'In ',
            contextEnding: ' sprained wrist, Elena completed the cello recital.',
            keyWord: 'SPITE',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ['spite of her'],
            partialMatchClauses: [['spite'], ['of her']],
            explanation: '"In spite of + noun phrase" ("In spite of her sprained wrist") replaces "Although + clause".',
            studySectionRef: 'A',
          },
          {
            id: 'b2-15-11',
            prompt: 'The mountain trail was so icy that the rangers closed the upper ridge.',
            contextLeadIn: 'It was ',
            contextEnding: ' that the rangers closed the upper ridge.',
            keyWord: 'SUCH',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ['such an icy mountain trail', 'such an icy trail'],
            partialMatchClauses: [['such an'], ['icy trail', 'icy mountain trail']],
            explanation: 'Singular countable noun ("trail") uses "such + a/an + adjective + noun".',
            studySectionRef: 'B',
          },
          {
            id: 'b2-15-12',
            prompt: 'We set off at dawn because we did not want to get stuck in holiday traffic.',
            contextLeadIn: 'We set off at dawn ',
            contextEnding: ' stuck in holiday traffic.',
            keyWord: 'ORDER',
            minWords: 2,
            maxWords: 5,
            acceptedAnswers: ['in order not to get'],
            partialMatchClauses: [['in order'], ['not to get']],
            explanation: 'Negative purpose with the same subject is formed with "in order not to + bare infinitive".',
            studySectionRef: 'B',
          },
        ],
      },
    ],
  },

  // ============================================================================
  // UNIT 38 (b2-16): Word Formation: Prefixes & Derivational Suffixes
  // ============================================================================
  {
    id: 'b2-16',
    unitNumber: 38,
    level: 'B2',
    category: 'Voice, Verb Patterns & Discourse',
    title: 'Word Formation: Prefixes & Derivational Suffixes',
    subtitle: 'Negative prefixes (un-, in-, im-, il-, ir-, dis-, mis-) and noun, adjective, and adverb suffixes',
    estimatedMinutes: 13,
    studySections: [
      {
        id: 'A',
        title: 'Negative & Reversal Prefixes: un-, in-/im-/il-/ir-, dis-, mis-',
        explanation: [
          'The prefix "un-" is the most productive negative prefix for adjectives and participles ("unreliable, unaware, unexpected").',
          'The Latinate prefix "in-" changes spelling according to the initial consonant of the root: "im-" before b, m, p ("impatient, immobile"); "il-" before l ("illogical, illegal"); "ir-" before r ("irrelevant, irresponsible").',
          '"dis-" often indicates reversal or lack of approval/satisfaction ("disagree, dishonest, dissatisfied"), while "mis-" means "wrongly or badly" ("misunderstand, miscalculate, mislead").',
        ],
        examples: [
          {
            english: 'Leaving confidential files on an unlocked screen is completely irresponsible.',
            note: 'Root starting with "r-" takes "ir-".',
            wrong: 'Leaving confidential files on an unlocked screen is completely inresponsible.',
          },
          {
            english: 'The new software update proved impractical for older tablets.',
            note: 'Root starting with "p-" takes "im-".',
          },
          {
            english: 'Because the instructions were ambiguous, two trainees misinterpreted the chart.',
            note: '"mis-" adds the meaning "incorrectly / wrongly".',
          },
        ],
        comparisonTable: {
          headers: ['Prefix', 'Rule & B2 Examples'],
          rows: [
            ['un-', 'Most general adjectives/participles: uncertain, unavoidable, uncomfortable'],
            ['in- / im- / il- / ir-', 'inaccurate; im- (b/m/p): impatient; il- (l): illegible; ir- (r): irregular'],
            ['dis-', 'Opposite / reversal: disadvantage, dishonest, dissatisfaction'],
            ['mis-', 'Done wrongly: misbehave, misjudge, misunderstanding'],
          ],
        },
        pitfallNote:
          'Do not over-apply "un-" to Latinate roots or forget consonant assimilation: write "illogical", "impolite", and "irregular", NOT *"unlogical"*, *"inpolite"*, or *"inregular"*.',
      },
      {
        id: 'B',
        title: 'Derivational Suffixes: Nouns, Adjectives & Adverbs',
        explanation: [
          'First identify the syntactic slot in the sentence (noun, verb, adjective, or adverb), then check whether context requires a singular/plural noun or a negative prefix.',
          'Common B2 noun suffixes: "-tion/-sion" (decision), "-ment" (investment), "-ness" (awareness), "-ity" (reliability, accessibility), "-ance/-ence" (patience, significance).',
          'Common B2 adjective suffixes: "-able/-ible" (accessible, predictable), "-ive" (decisive, supportive), "-ous" (ambitious, cautious), "-ful/-less" (careful, effortless). Adverbs add "-ly" (or "-ally" after "-ic", e.g., "economically").',
        ],
        examples: [
          {
            english: 'The charity improved wheelchair accessibility across all three exhibition halls.',
            note: 'Verb/adj "access" -> noun "accessibility".',
            wrong: 'The charity improved wheelchair accessible across all three exhibition halls.',
          },
          {
            english: 'Historically, the port relied heavily on maritime trade.',
            note: 'Adjective ending in "-ic" adds "-ally" to form an adverb.',
          },
          {
            english: 'Customer dissatisfaction rose sharply after the third price increase.',
            note: 'Double affixation: prefix "dis-" + suffix "-faction" from "SATISFY".',
          },
        ],
        comparisonTable: {
          headers: ['Target Class', 'Frequent Suffixes & Examples'],
          rows: [
            ['Nouns', '-tion/-sion (decision), -ment (achievement), -ity (reliability), -ance/-ence (confidence)'],
            ['Adjectives', '-able/-ible (unavoidable, inaccessible), -ive (indecisive), -ous (cautious)'],
            ['Adverbs', '-ly (unfortunately), -ally (dramatically, specifically)'],
          ],
        },
        pitfallNote:
          'Always re-read the whole sentence after transforming the stem to verify whether a negative meaning ("in-", "un-", "dis-") or plural ending ("-s") is needed.',
      },
    ],
    exerciseGroups: [
      {
        id: '38.1',
        type: 'word_formation',
        title: 'Negative Prefixes in Context',
        instructions: 'Use the root word in capitals to form a word (including an appropriate prefix) that fits the gap.',
        items: [
          {
            id: 'b2-16-1',
            prompt: 'The handwritten prescription was almost {{blank}}, so the pharmacist phoned the clinic to check.',
            rootWord: 'LEGIBLE',
            acceptedAnswers: ['illegible'],
            explanation: 'Adjectives starting with "l" take the negative prefix "il-": "illegible".',
            studySectionRef: 'A',
          },
          {
            id: 'b2-16-2',
            prompt: 'Without a clear timetable, the committee’s decision seemed completely {{blank}} to staff.',
            rootWord: 'LOGIC',
            acceptedAnswers: ['illogical'],
            explanation: 'Noun "LOGIC" -> negative adjective "illogical" ("il-" before "l" + "-ical").',
            studySectionRef: 'A',
          },
          {
            id: 'b2-16-3',
            prompt: 'A slight {{blank}} of the budget figures left the team short of funds in December.',
            rootWord: 'CALCULATE',
            acceptedAnswers: ['miscalculation'],
            explanation: 'Context ("left the team short of funds") calls for the noun with "mis-" ("wrongly"): "miscalculation".',
            studySectionRef: 'A',
          },
          {
            id: 'b2-16-4',
            prompt: 'Wait times at the border were {{blank}} long because two passport scanners were offline.',
            rootWord: 'USUAL',
            acceptedAnswers: ['unusually'],
            explanation: 'Modifying the adjective "long" requires a negative adverb: "unusually".',
            studySectionRef: 'A',
          },
        ],
      },
      {
        id: '38.2',
        type: 'word_formation',
        title: 'Derivational Suffixes & Double Affixation',
        instructions: 'Transform the root word in capitals to fit the grammatical slot and meaning of each sentence.',
        items: [
          {
            id: 'b2-16-5',
            prompt: 'Several alpine villages remained {{blank}} for days after the heavy snowfall.',
            rootWord: 'ACCESS',
            acceptedAnswers: ['inaccessible'],
            explanation: 'After "remained", a negative adjective is needed ("after the heavy snowfall"): "inaccessible".',
            studySectionRef: 'B',
          },
          {
            id: 'b2-16-6',
            prompt: 'Growing {{blank}} among commuters prompted the city to add three express buses.',
            rootWord: 'SATISFY',
            acceptedAnswers: ['dissatisfaction'],
            explanation: 'Context ("add three express buses") calls for the negative noun "dissatisfaction".',
            studySectionRef: 'B',
          },
          {
            id: 'b2-16-7',
            prompt: 'Engineers tested the {{blank}} of the backup batteries under sub-zero temperatures.',
            rootWord: 'RELY',
            acceptedAnswers: ['reliability'],
            explanation: 'Following "the", a singular abstract noun is required: "reliability".',
            studySectionRef: 'B',
          },
          {
            id: 'b2-16-8',
            prompt: '{{blank}}, the solar farm now supplies nearly half of the island’s electricity.',
            rootWord: 'REMARK',
            acceptedAnswers: ['Remarkably'],
            explanation: 'Sentence-initial adverb modifying the whole clause: "Remarkably".',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '38.3',
        type: 'error_correction',
        title: 'Spot & Correct the Error',
        instructions: 'Identify the word-formation error and type the corrected word (or the full corrected sentence). If the sentence is already correct, type OK.',
        items: [
          {
            id: 'b2-16-9',
            prompt: 'Interrupting the presenter before she has finished her point would be rather unpolite.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'impolite',
              'Interrupting the presenter before she has finished her point would be rather impolite',
            ],
            explanation: 'Words beginning with "p" take "im-" rather than "un-": write "impolite".',
            studySectionRef: 'A',
          },
          {
            id: 'b2-16-10',
            prompt: 'The revised timetable caused considerable inconvenience for passengers travelling from rural towns.',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation: 'Correct: "inconvenience" uses the right negative prefix "in-" and noun suffix "-ence".',
            studySectionRef: 'B',
          },
          {
            id: 'b2-16-11',
            prompt: 'Because of inregular ferry departures in winter, residents keep extra supplies on the island.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'irregular',
              'Because of irregular ferry departures in winter, residents keep extra supplies on the island',
            ],
            explanation: 'Before "r-", the negative prefix assimilates to "ir-": "irregular".',
            studySectionRef: 'A',
          },
          {
            id: 'b2-16-12',
            prompt: 'Economicly, the region depends heavily on sustainable forestry and seasonal tourism.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'Economically',
              'Economically, the region depends heavily on sustainable forestry and seasonal tourism',
            ],
            explanation: 'Adjectives ending in "-ic" form their adverb with "-ally": "Economically".',
            studySectionRef: 'B',
          },
        ],
      },
    ],
  },
];
