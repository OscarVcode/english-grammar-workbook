import type { WorkbookUnit } from '../../types/workbook';

export const B1_PART2_UNITS: WorkbookUnit[] = [
  {
    id: 'b1-12',
    unitNumber: 12,
    level: 'B1',
    category: 'Modals, Conditionals & Passive',
    title: 'Modals of Ability, Permission & Present Possibility',
    subtitle: 'Using can, could, and be able to for ability/permission, and may, might, could, must, and can\'t for present deduction',
    estimatedMinutes: 11,
    studySections: [
      {
        id: 'A',
        title: 'Ability & Permission: can, could, and be able to',
        explanation: [
          'Use can / can\'t + base verb for present ability and asking or giving permission, and could / couldn\'t for general ability in the past and polite requests.',
          'For a single, specific success in the past (when someone managed to do something), use was/were able to instead of could. In the negative, couldn\'t works for both general and specific past situations. Because can has no future or perfect form, use will be able to or have/has been able to.',
        ],
        examples: [
          {
            english: 'The door was stuck, but after a few tries we were able to open it.',
            note: 'Single specific achievement in the past → was/were able to.',
            wrong: 'The door was stuck, but after a few tries we could open it.',
          },
          {
            english: 'After a few more driving lessons, you will be able to take the test.',
            note: 'Future ability requires will be able to.',
            wrong: 'After a few more driving lessons, you will can take the test.',
          },
          {
            english: 'Could you please pass me the salt?',
            note: 'Polite request in the present.',
          },
        ],
        comparisonTable: {
          headers: ['Time / Meaning', 'Structure'],
          rows: [
            ['Present ability & permission', 'can / can\'t + base verb'],
            ['General past ability', 'could / couldn\'t + base verb'],
            ['Specific past success', 'was / were able to + base verb'],
            ['Future or perfect ability', 'will be able to / have been able to'],
          ],
        },
        pitfallNote:
          'Never put "to" after modal verbs ("can to drive" is wrong), and never combine "will" with "can" ("will can"). Use "will be able to" for future ability.',
      },
      {
        id: 'B',
        title: 'Present Possibility: may, might, and could',
        explanation: [
          'When you think something is possibly true right now or in the near future (you are not sure), use may, might, or could + base verb.',
          'To express negative possibility ("perhaps not"), use may not or might not—never couldn\'t, because couldn\'t means something is impossible.',
        ],
        examples: [
          {
            english: 'Sofia isn\'t at her desk—she might be in the meeting room.',
            note: 'Uncertain present possibility → might / may / could + base verb.',
            wrong: 'Sofia isn\'t at her desk—she can be in the meeting room.',
          },
          {
            english: 'Keep that receipt because you may need it later.',
            note: 'Possible future need → may / might / could.',
          },
          {
            english: 'I\'m busy until six, so I might not join you for dinner.',
            note: 'Negative possibility ("perhaps not") → might not / may not.',
            wrong: 'I\'m busy until six, so I couldn\'t join you for dinner.',
          },
        ],
        pitfallNote:
          'Do not use "can" to talk about a specific present uncertainty ("Where is Leo? He may/might/could be outside," NOT "He can be outside").',
      },
      {
        id: 'C',
        title: 'Present Deduction: must and can\'t',
        explanation: [
          'When you have strong evidence and feel almost 100% certain that something is true right now, use must + base verb.',
          'When you feel almost 100% certain that something is impossible right now, use can\'t + base verb—never mustn\'t.',
        ],
        examples: [
          {
            english: 'All the lights are on in their flat—they must be at home.',
            note: 'Strong logical deduction based on present evidence → must.',
          },
          {
            english: 'That can\'t be the new manager; he looks far too young.',
            note: 'Logical impossibility → can\'t.',
            wrong: 'That mustn\'t be the new manager; he looks far too young.',
          },
        ],
        comparisonTable: {
          headers: ['Degree of Certainty', 'Modal Form'],
          rows: [
            ['95–100% sure it IS true', 'must + base verb'],
            ['30–60% possible it is true', 'may / might / could + base verb'],
            ['30–60% possible it is NOT true', 'may not / might not + base verb'],
            ['95–100% sure it is IMPOSSIBLE', 'can\'t + base verb'],
          ],
        },
        pitfallNote:
          'The opposite of "must" for logical deduction is "can\'t", not "mustn\'t" ("mustn\'t" expresses prohibition, not impossibility).',
      },
    ],
    exerciseGroups: [
      {
        id: '12.1',
        type: 'gap_fill',
        title: 'Complete with the right modal or be able to',
        instructions: 'Complete each sentence using the word(s) in brackets.',
        items: [
          {
            id: 'b1-12-1',
            prompt: 'The front door was jammed, but after five minutes we {{blank}} open it.',
            hintWord: '(able)',
            acceptedAnswers: ['were able to'],
            explanation: 'Use "were able to" for a single, specific past achievement.',
            studySectionRef: 'A',
          },
          {
            id: 'b1-12-2',
            prompt: 'Once I pass my driving test next month, I {{blank}} drive to work.',
            hintWord: '(able)',
            acceptedAnswers: ['will be able to', "'ll be able to"],
            explanation: '"Can" has no future form, so use "will be able to" for future ability.',
            studySectionRef: 'A',
          },
          {
            id: 'b1-12-3',
            prompt: 'Look at all the lights on in their flat—they {{blank}} at home right now.',
            hintWord: '(must / be)',
            acceptedAnswers: ['must be'],
            explanation: 'Strong present evidence ("all the lights on") calls for the deduction "must be".',
            studySectionRef: 'C',
          },
          {
            id: 'b1-12-4',
            prompt: 'Leo {{blank}} still be in Madrid; I just saw him buying coffee across the street.',
            hintWord: '(can\'t)',
            acceptedAnswers: ["can't", 'cannot'],
            explanation: 'Use "can\'t" when present evidence makes something logically impossible.',
            studySectionRef: 'C',
          },
        ],
      },
      {
        id: '12.2',
        type: 'multiple_choice',
        title: 'Choose the accurate modal',
        instructions: 'Select the option that best completes each sentence.',
        items: [
          {
            id: 'b1-12-5',
            prompt: 'Where is Sofia? Her desk is clear, so she {{blank}} in the meeting room.',
            options: ['might be', 'can be', "mustn't be", 'able to be'],
            acceptedAnswers: ['might be'],
            explanation: 'Use "might" (or "may" / "could") for an uncertain present possibility.',
            studySectionRef: 'B',
          },
          {
            id: 'b1-12-6',
            prompt: "I'm not sure if I'll join you tonight—I {{blank}} finish this report in time.",
            options: ['may not', "can't", 'must not', 'was not able to'],
            acceptedAnswers: ['may not'],
            explanation: 'Use "may not" (or "might not") to express negative possibility ("perhaps not").',
            studySectionRef: 'B',
          },
          {
            id: 'b1-12-7',
            prompt: "{{blank}} you please turn down the radio while I'm on the phone?",
            options: ['Could', 'May', 'Must', 'Able'],
            acceptedAnswers: ['Could'],
            explanation: 'Use "Could you...?" for polite requests.',
            studySectionRef: 'A',
          },
          {
            id: 'b1-12-8',
            prompt: 'That {{blank}} be the new director—she looks far too young to have twenty years of experience.',
            options: ["can't", "mustn't", "mayn't", 'is able to'],
            acceptedAnswers: ["can't"],
            explanation: 'Use "can\'t" for logical impossibility in the present, never "mustn\'t".',
            studySectionRef: 'C',
          },
        ],
      },
      {
        id: '12.3',
        type: 'error_correction',
        title: 'Spot and fix the modal error',
        instructions:
          'Write OK if the sentence is grammatically correct. Otherwise, type the corrected word/phrase or the full corrected sentence.',
        items: [
          {
            id: 'b1-12-9',
            prompt: "You must be very proud of your daughter's exam results.",
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation: 'Correct: "must be" expresses a natural present deduction.',
            studySectionRef: 'C',
          },
          {
            id: 'b1-12-10',
            prompt: "She mustn't be at the station yet because her train doesn't arrive for an hour.",
            acceptedAnswers: [
              "can't",
              'cannot',
              "She can't be at the station yet because her train doesn't arrive for an hour.",
              "She cannot be at the station yet because her train doesn't arrive for an hour.",
            ],
            explanation: 'For present logical impossibility, use "can\'t" instead of "mustn\'t".',
            studySectionRef: 'C',
          },
          {
            id: 'b1-12-11',
            prompt: 'After a few more lessons, you will can speak Italian much more confidently.',
            acceptedAnswers: [
              'will be able to',
              "'ll be able to",
              'After a few more lessons, you will be able to speak Italian much more confidently.',
              "After a few more lessons, you'll be able to speak Italian much more confidently.",
            ],
            explanation: 'Never use "will can"; use "will be able to" for future ability.',
            studySectionRef: 'A',
          },
          {
            id: 'b1-12-12',
            prompt: "Don't throw away that receipt—you can need it if you return the jacket.",
            acceptedAnswers: [
              '{may|might|could}',
              '{may|might|could} need',
              "Don't throw away that receipt—you {may|might|could} need it if you return the jacket.",
            ],
            explanation: 'Use "may", "might", or "could" (not "can") for a specific future/present possibility.',
            studySectionRef: 'B',
          },
        ],
      },
    ],
  },

  {
    id: 'b1-13',
    unitNumber: 13,
    level: 'B1',
    category: 'Modals, Conditionals & Passive',
    title: 'Zero & First Conditionals',
    subtitle: 'Using if and unless with the Present Simple for general truths and real future possibilities',
    estimatedMinutes: 10,
    studySections: [
      {
        id: 'A',
        title: 'Zero Conditional: General Truths & Habits',
        explanation: [
          'Use the Zero Conditional (If / When + Present Simple, Present Simple) for scientific facts, automatic results, and personal habits that are always true.',
          'In Zero Conditional sentences, "when" often has the same meaning as "if" because the result happens every time.',
        ],
        examples: [
          {
            english: 'If you heat water to 100°C, it boils.',
            note: 'Scientific fact → Present Simple in both clauses.',
          },
          {
            english: 'If I drink coffee after 6 p.m., I don\'t sleep well.',
            note: 'Regular personal habit → Present Simple in both clauses.',
            wrong: 'If I will drink coffee after 6 p.m., I don\'t sleep well.',
          },
          {
            english: 'Plants die quickly if they don\'t get enough sunlight.',
            note: 'General truth; no comma is needed when the main clause comes first.',
          },
        ],
        comparisonTable: {
          headers: ['Zero Conditional (Always True)', 'First Conditional (Real Future Possibility)'],
          rows: [
            ['If + Present Simple, Present Simple', 'If + Present Simple, will / can / might + verb'],
            ['Describes facts, rules, and habits', 'Describes a specific real situation in the future'],
            ['If you press this button, the screen lights up.', 'If you press this button, the machine will start.'],
          ],
        },
        pitfallNote:
          'Never use "will" inside the "if"-clause of a Zero or First Conditional ("If it will rain..." is always wrong).',
      },
      {
        id: 'B',
        title: 'First Conditional: Real Future Possibilities & unless',
        explanation: [
          'Use the First Conditional (If + Present Simple, will / won\'t / can / might / imperative) for real, likely situations in the present or future and their probable results.',
          'You can use "unless" to mean "if ... not". Because "unless" is already negative, always follow it with an affirmative verb ("Unless we hurry" = "If we don\'t hurry").',
        ],
        examples: [
          {
            english: 'If the weather stays warm, we\'ll eat on the terrace.',
            note: 'Present Simple in the if-clause, will in the result clause.',
            wrong: 'If the weather will stay warm, we\'ll eat on the terrace.',
          },
          {
            english: 'Unless you book today, the cheaper seats will sell out.',
            note: '"Unless you book" = "If you don\'t book".',
            wrong: 'Unless you don\'t book today, the cheaper seats will sell out.',
          },
          {
            english: 'Take an umbrella if it looks cloudy.',
            note: 'The result clause can use an imperative instead of "will".',
          },
        ],
        pitfallNote:
          'Never use a negative verb right after "unless" ("Unless you don\'t study" is wrong; say "Unless you study" or "If you don\'t study").',
      },
    ],
    exerciseGroups: [
      {
        id: '13.1',
        type: 'gap_fill',
        title: 'Complete the conditional sentences',
        instructions: 'Complete each sentence using the correct form of the verb in brackets.',
        items: [
          {
            id: 'b1-13-1',
            prompt: 'If you mix blue and yellow paint, you {{blank}} green.',
            hintWord: '(get)',
            acceptedAnswers: ['get'],
            explanation: 'Zero Conditional for a general fact: Present Simple in both clauses ("get").',
            studySectionRef: 'A',
          },
          {
            id: 'b1-13-2',
            prompt: "We'll eat on the terrace if the weather {{blank}} warm enough.",
            hintWord: '(stay)',
            acceptedAnswers: ['stays'],
            explanation: 'In a First Conditional if-clause, use the Present Simple ("stays"), not "will stay".',
            studySectionRef: 'B',
          },
          {
            id: 'b1-13-3',
            prompt: "If Emma doesn't leave home in five minutes, she {{blank}} the bus.",
            hintWord: '(miss)',
            acceptedAnswers: ['will miss', "'ll miss"],
            explanation: 'First Conditional result clause for a real future consequence: "will miss".',
            studySectionRef: 'B',
          },
          {
            id: 'b1-13-4',
            prompt: 'Plants die quickly if they {{blank}} enough sunlight.',
            hintWord: '(not / get)',
            acceptedAnswers: ["don't get", 'do not get'],
            explanation: 'Zero Conditional negative for a general fact: Present Simple ("don\'t get").',
            studySectionRef: 'A',
          },
        ],
      },
      {
        id: '13.2',
        type: 'multiple_choice',
        title: 'Choose the right conditional form or link',
        instructions: 'Choose the option that best completes each sentence.',
        items: [
          {
            id: 'b1-13-5',
            prompt: '{{blank}} you book the tickets today, the cheaper seats will sell out.',
            options: ['Unless', 'If', 'When', 'Until'],
            acceptedAnswers: ['Unless'],
            explanation: '"Unless" means "if you do not", which matches the negative consequence.',
            studySectionRef: 'B',
          },
          {
            id: 'b1-13-6',
            prompt: "I'll call you if the flight {{blank}} on time.",
            options: ['arrives', 'will arrive', 'arrived', 'is going to arrive'],
            acceptedAnswers: ['arrives'],
            explanation: 'Always use the Present Simple ("arrives") in a First Conditional if-clause.',
            studySectionRef: 'B',
          },
          {
            id: 'b1-13-7',
            prompt: 'If you {{blank}} water to 100°C, it boils.',
            options: ['heat', 'will heat', 'heated', 'are heating'],
            acceptedAnswers: ['heat'],
            explanation: 'Zero Conditional uses the Present Simple ("heat") for scientific facts.',
            studySectionRef: 'A',
          },
          {
            id: 'b1-13-8',
            prompt: 'Take a waterproof jacket with you {{blank}} the weather changes this afternoon.',
            options: ['if', 'unless', 'will', 'whether'],
            acceptedAnswers: ['if'],
            explanation: '"If" introduces the possible condition; "unless" would reverse the meaning.',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '13.3',
        type: 'error_correction',
        title: 'Spot and fix the conditional error',
        instructions:
          'Write OK if the sentence is grammatically correct. Otherwise, type the corrected word/phrase or the full corrected sentence.',
        items: [
          {
            id: 'b1-13-9',
            prompt: "We won't finish the project on time unless everyone helps.",
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation: 'Correct: "unless" is followed by an affirmative Present Simple verb ("helps").',
            studySectionRef: 'B',
          },
          {
            id: 'b1-13-10',
            prompt: "If it will rain tomorrow morning, we'll hold the picnic indoors.",
            acceptedAnswers: [
              'rains',
              "If it rains tomorrow morning, we'll hold the picnic indoors.",
              'If it rains tomorrow morning, we will hold the picnic indoors.',
            ],
            explanation: 'Do not use "will" in the if-clause; use the Present Simple ("rains").',
            studySectionRef: 'B',
          },
          {
            id: 'b1-13-11',
            prompt: "Unless you don't water the herbs, they will dry out in this heat.",
            acceptedAnswers: [
              'water',
              "If you don't water",
              'Unless you water the herbs, they will dry out in this heat.',
              "If you don't water the herbs, they will dry out in this heat.",
              'If you do not water the herbs, they will dry out in this heat.',
            ],
            explanation: '"Unless" already means "if ... not", so use an affirmative verb ("water") or replace "Unless" with "If you don\'t".',
            studySectionRef: 'B',
          },
          {
            id: 'b1-13-12',
            prompt: "If a customer will lose their receipt, the shop doesn't give a cash refund.",
            acceptedAnswers: [
              'loses',
              "If a customer loses their receipt, the shop doesn't give a cash refund.",
              'If a customer loses their receipt, the shop does not give a cash refund.',
            ],
            explanation: 'General rules take the Zero Conditional with Present Simple ("loses") in the if-clause.',
            studySectionRef: 'A',
          },
        ],
      },
    ],
  },

  {
    id: 'b1-14',
    unitNumber: 14,
    level: 'B1',
    category: 'Modals, Conditionals & Passive',
    title: 'Second Conditional',
    subtitle: 'Talking about imaginary or unlikely present and future situations with if + Past Simple, would / could, and If I were you',
    estimatedMinutes: 10,
    studySections: [
      {
        id: 'A',
        title: 'Form & Meaning: if + Past Simple, would / could + infinitive',
        explanation: [
          'Use the Second Conditional (If + Past Simple, would / could + base verb) to talk about imaginary, unreal, or unlikely situations in the present or future.',
          'Although the if-clause uses the Past Simple form, the time is NOW or the FUTURE—not the past. Use would (\'d / wouldn\'t) for the imagined result, and could for imagined ability or possibility ("would be able to").',
        ],
        examples: [
          {
            english: 'If I had a bigger balcony, I would grow tomatoes.',
            note: 'Imaginary present situation (I do not have a bigger balcony now).',
            wrong: 'If I would have a bigger balcony, I would grow tomatoes.',
          },
          {
            english: 'If we lived closer to the sea, we could swim every morning.',
            note: 'Use "could" to mean "would be able to".',
          },
          {
            english: 'What would you do if you found a wallet on the pavement?',
            note: 'Unlikely future event → Past Simple in the if-clause.',
          },
        ],
        comparisonTable: {
          headers: ['First Conditional (Real / Likely)', 'Second Conditional (Unreal / Imaginary)'],
          rows: [
            ['If + Present Simple, will + verb', 'If + Past Simple, would / could + verb'],
            ['If I have time tonight, I\'ll call you.', 'If I had more time, I would learn the cello.'],
            ['The speaker sees it as a real possibility.', 'The speaker imagines a situation that is not true now.'],
          ],
        },
        pitfallNote:
          'Never put "would" inside the "if"-clause ("If I would know..." is wrong—always say "If I knew...").',
      },
      {
        id: 'B',
        title: 'If I were you & Giving Advice',
        explanation: [
          'With the verb "be" in the if-clause of a Second Conditional, you can use either "were" or "was" after I / he / she / it, though "were" is more formal and standard.',
          'To give polite advice, use the fixed expression "If I were you, I would / wouldn\'t..." (or "I\'d...").',
        ],
        examples: [
          {
            english: 'If I were you, I\'d check the train times before leaving.',
            note: 'Standard Second Conditional structure for giving advice.',
            wrong: 'If I am you, I\'d check the train times before leaving.',
          },
          {
            english: 'If the flat weren\'t so noisy, I wouldn\'t feel so tired.',
            note: 'Imaginary contrast with reality (the flat IS noisy).',
          },
        ],
        pitfallNote:
          'Use "If I were you, I would..." for advice—never "If I am you" or "If I would be you".',
      },
    ],
    exerciseGroups: [
      {
        id: '14.1',
        type: 'gap_fill',
        title: 'Complete the Second Conditional sentences',
        instructions: 'Complete each sentence with the correct form of the verb in brackets.',
        items: [
          {
            id: 'b1-14-1',
            prompt: 'If I {{blank}} more free time, I would learn to play the cello.',
            hintWord: '(have)',
            acceptedAnswers: ['had'],
            explanation: 'Use the Past Simple ("had") in the Second Conditional if-clause.',
            studySectionRef: 'A',
          },
          {
            id: 'b1-14-2',
            prompt: 'Where {{blank}} if you could choose any city in the world?',
            hintWord: '(you / live)',
            acceptedAnswers: ['would you live'],
            explanation: 'In a Second Conditional question, invert "would" and the subject ("would you live").',
            studySectionRef: 'A',
          },
          {
            id: 'b1-14-3',
            prompt: "If the flat weren't so noisy, I {{blank}} so tired in the mornings.",
            hintWord: '(not / feel)',
            acceptedAnswers: ["wouldn't feel", 'would not feel'],
            explanation: 'Use "wouldn\'t" + base verb ("wouldn\'t feel") in the main clause.',
            studySectionRef: 'A',
          },
          {
            id: 'b1-14-4',
            prompt: "If I {{blank}} you, I'd check the train times before leaving.",
            hintWord: '(be)',
            acceptedAnswers: ['were', 'was'],
            explanation: '"If I were you" is the standard Second Conditional expression for giving advice.',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '14.2',
        type: 'multiple_choice',
        title: 'Choose the accurate Second Conditional option',
        instructions: 'Select the option that best completes each sentence.',
        items: [
          {
            id: 'b1-14-5',
            prompt: "If we {{blank}} a car, we wouldn't have to carry all these heavy bags on the bus.",
            options: ['owned', 'own', 'would own', 'had owned'],
            acceptedAnswers: ['owned'],
            explanation: 'The main clause has "wouldn\'t", so the if-clause needs the Past Simple ("owned").',
            studySectionRef: 'A',
          },
          {
            id: 'b1-14-6',
            prompt: "I {{blank}} lend you my bike tomorrow if the chain wasn't broken.",
            options: ['could', 'can', 'will', 'did'],
            acceptedAnswers: ['could'],
            explanation: 'Use "could" ("would be able to") in the result clause of a Second Conditional.',
            studySectionRef: 'A',
          },
          {
            id: 'b1-14-7',
            prompt: 'If I were you, I {{blank}} for a refund right away.',
            options: ['would ask', 'will ask', 'asked', 'ask'],
            acceptedAnswers: ['would ask'],
            explanation: 'After "If I were you", use "would + base verb" ("would ask").',
            studySectionRef: 'B',
          },
          {
            id: 'b1-14-8',
            prompt: 'What would you do if you {{blank}} a wallet with no ID on the pavement?',
            options: ['found', 'find', 'would find', 'had found'],
            acceptedAnswers: ['found'],
            explanation: 'An unlikely imaginary event uses the Past Simple ("found") after "if".',
            studySectionRef: 'A',
          },
        ],
      },
      {
        id: '14.3',
        type: 'error_correction',
        title: 'Spot and fix the Second Conditional error',
        instructions:
          'Write OK if the sentence is grammatically correct. Otherwise, type the corrected word/phrase or the full corrected sentence.',
        items: [
          {
            id: 'b1-14-9',
            prompt: 'She would travel around South America if she could take three months off work.',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation: 'Correct: "would travel" + "if she could take" is an accurate Second Conditional.',
            studySectionRef: 'A',
          },
          {
            id: 'b1-14-10',
            prompt: 'If I would know his email address, I would send him the photos tonight.',
            acceptedAnswers: [
              'knew',
              'If I knew his email address, I would send him the photos tonight.',
              "If I knew his email address, I'd send him the photos tonight.",
            ],
            explanation: 'Never put "would" in the if-clause; use the Past Simple ("knew").',
            studySectionRef: 'A',
          },
          {
            id: 'b1-14-11',
            prompt: 'If Marco speaks better French, he would move to Lyon.',
            acceptedAnswers: [
              'spoke',
              'If Marco spoke better French, he would move to Lyon.',
            ],
            explanation: 'Because the main clause uses "would move", the if-clause requires the Past Simple ("spoke").',
            studySectionRef: 'A',
          },
          {
            id: 'b1-14-12',
            prompt: "If I am you, I wouldn't buy such an expensive phone without a warranty.",
            acceptedAnswers: [
              'were',
              'was',
              "If I were you, I wouldn't buy such an expensive phone without a warranty.",
              "If I were you, I would not buy such an expensive phone without a warranty.",
              "If I was you, I wouldn't buy such an expensive phone without a warranty.",
              "If I was you, I would not buy such an expensive phone without a warranty.",
            ],
            explanation: 'Use "If I were you" (not "If I am you") for giving hypothetical advice.',
            studySectionRef: 'B',
          },
        ],
      },
    ],
  },

  {
    id: 'b1-15',
    unitNumber: 15,
    level: 'B1',
    category: 'Modals, Conditionals & Passive',
    title: 'Core Passive Voice',
    subtitle: 'Forming Present Simple and Past Simple passive sentences and knowing when to use by',
    estimatedMinutes: 11,
    studySections: [
      {
        id: 'A',
        title: 'Present Simple & Past Simple Passive',
        explanation: [
          'Use the passive voice when the focus is on the action or the person/thing receiving the action, rather than on who does it.',
          'Form the Present Simple Passive with am / is / are + past participle, and the Past Simple Passive with was / were + past participle.',
        ],
        examples: [
          {
            english: 'Thousands of parcels are delivered every day.',
            note: 'Present Simple Passive (plural subject → are + past participle).',
            wrong: 'Thousands of parcels deliver every day.',
          },
          {
            english: 'The museum was built in 1892.',
            note: 'Past Simple Passive (singular subject → was + past participle).',
          },
          {
            english: 'These letters were written more than a hundred years ago.',
            note: 'Always use the past participle (written), not the Past Simple (wrote).',
            wrong: 'These letters were wrote more than a hundred years ago.',
          },
        ],
        comparisonTable: {
          headers: ['Active Voice (Focus on Doer)', 'Passive Voice (Focus on Action / Receiver)'],
          rows: [
            ['People speak Portuguese in Brazil.', 'Portuguese is spoken in Brazil.'],
            ['They sell tickets online.', 'Tickets are sold online.'],
            ['Fleming discovered penicillin in 1928.', 'Penicillin was discovered by Fleming in 1928.'],
            ['Someone broke the window last night.', 'The window was broken last night.'],
          ],
        },
        pitfallNote:
          'Check both the tense/agreement of "be" (is/are vs was/were) and the irregular past participle form (e.g., "spoken", "written", "stolen", "built").',
      },
      {
        id: 'B',
        title: 'Using by + Agent (and When to Omit It)',
        explanation: [
          'Leave out "by + agent" when the doer is unknown, obvious from the context ("The thief was arrested" — obviously by the police), or unimportant ("Coffee is grown in Colombia").',
          'Use "by + agent" only when naming the specific person or thing that did the action adds useful or important information.',
        ],
        examples: [
          {
            english: 'The novel was written by a sixteen-year-old student.',
            note: 'The agent is surprising and important → include "by ...".',
            wrong: 'The novel was written from a sixteen-year-old student.',
          },
          {
            english: 'All the bread is baked fresh every morning.',
            note: 'The doer (bakers) is obvious → omit "by bakers".',
          },
        ],
        pitfallNote:
          'Always use "by" (not "from" or "for") before the agent who performed the action, and omit vague agents such as "by someone" or "by people".',
      },
    ],
    exerciseGroups: [
      {
        id: '15.1',
        type: 'gap_fill',
        title: 'Form the Present or Past Simple Passive',
        instructions: 'Complete each sentence using the Present Simple or Past Simple passive of the verb in brackets.',
        items: [
          {
            id: 'b1-15-1',
            prompt: 'These leather bags {{blank}} by hand in a small family workshop.',
            hintWord: '(make)',
            acceptedAnswers: ['are made'],
            explanation: 'General present fact with a plural subject ("bags") → "are made".',
            studySectionRef: 'A',
          },
          {
            id: 'b1-15-2',
            prompt: 'The old cinema on King Street {{blank}} down last autumn.',
            hintWord: '(knock)',
            acceptedAnswers: ['was knocked'],
            explanation: 'Finished past event ("last autumn") with a singular subject → "was knocked".',
            studySectionRef: 'A',
          },
          {
            id: 'b1-15-3',
            prompt: 'English and French {{blank}} in many Canadian schools.',
            hintWord: '(teach)',
            acceptedAnswers: ['are taught'],
            explanation: 'Present Simple passive with two subjects ("English and French") → "are taught".',
            studySectionRef: 'A',
          },
          {
            id: 'b1-15-4',
            prompt: 'All the concert tickets {{blank}} in less than twenty minutes yesterday.',
            hintWord: '(sell)',
            acceptedAnswers: ['were sold'],
            explanation: 'Past Simple passive with a plural subject ("tickets") → "were sold".',
            studySectionRef: 'A',
          },
        ],
      },
      {
        id: '15.2',
        type: 'error_correction',
        title: 'Spot and fix the passive error',
        instructions:
          'Write OK if the sentence is grammatically correct. Otherwise, type the corrected word/phrase or the full corrected sentence.',
        items: [
          {
            id: 'b1-15-5',
            prompt: 'This cathedral was damaged by a fire in the seventeenth century.',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation: 'Correct: Past Simple passive ("was damaged") with "by a fire".',
            studySectionRef: 'B',
          },
          {
            id: 'b1-15-6',
            prompt: 'More than two hundred cars produce in this factory every week.',
            acceptedAnswers: [
              'are produced',
              'More than two hundred cars are produced in this factory every week.',
            ],
            explanation: 'Cars do not produce themselves; use the Present Simple passive ("are produced").',
            studySectionRef: 'A',
          },
          {
            id: 'b1-15-7',
            prompt: 'The winning goal was scored from a young player in the final minute.',
            acceptedAnswers: [
              'by',
              'scored by',
              'The winning goal was scored by a young player in the final minute.',
            ],
            explanation: 'Use "by" (not "from") to introduce the agent in a passive sentence.',
            studySectionRef: 'B',
          },
          {
            id: 'b1-15-8',
            prompt: 'These letters were wrote more than a hundred years ago.',
            acceptedAnswers: [
              'written',
              'were written',
              'These letters were written more than a hundred years ago.',
            ],
            explanation: 'Passive verbs always require the past participle ("written"), not the Past Simple ("wrote").',
            studySectionRef: 'A',
          },
        ],
      },
      {
        id: '15.3',
        type: 'key_word_transformation',
        title: 'Active to Passive Transformation',
        instructions:
          'Complete the second sentence so that it has a similar meaning to the first sentence, using between 2 and 5 words including the word given. Do not change the word given.',
        items: [
          {
            id: 'b1-15-9',
            prompt: 'Local farmers grow delicious strawberries in this valley.',
            contextLeadIn: 'Delicious strawberries ',
            contextEnding: ' local farmers in this valley.',
            keyWord: 'GROWN',
            minWords: 2,
            maxWords: 4,
            acceptedAnswers: ['are grown by'],
            partialMatchClauses: [['are grown'], ['grown by']],
            explanation: 'Present Simple active becomes "are grown" + "by" before the specific agent.',
            studySectionRef: 'A',
          },
          {
            id: 'b1-15-10',
            prompt: "Someone stole my sister's backpack on the underground.",
            contextLeadIn: "My sister's backpack ",
            contextEnding: ' on the underground.',
            keyWord: 'STOLEN',
            minWords: 2,
            maxWords: 3,
            acceptedAnswers: ['was stolen'],
            partialMatchClauses: [['was'], ['stolen']],
            explanation: 'Past Simple passive for a singular subject ("backpack") is "was stolen"; omit "by someone".',
            studySectionRef: 'B',
          },
          {
            id: 'b1-15-11',
            prompt: 'A famous Italian chef opened this restaurant in 2010.',
            contextLeadIn: 'This restaurant ',
            contextEnding: ' famous Italian chef in 2010.',
            keyWord: 'OPENED',
            minWords: 3,
            maxWords: 5,
            acceptedAnswers: ['was opened by a'],
            partialMatchClauses: [['was opened'], ['opened by a']],
            explanation: 'Past Simple passive ("was opened") followed by "by a" to introduce the chef.',
            studySectionRef: 'B',
          },
          {
            id: 'b1-15-12',
            prompt: "They serve breakfast in the hotel dining room until ten o'clock.",
            contextLeadIn: 'Breakfast ',
            contextEnding: " the hotel dining room until ten o'clock.",
            keyWord: 'SERVED',
            minWords: 2,
            maxWords: 4,
            acceptedAnswers: ['is served in'],
            partialMatchClauses: [['is served'], ['served in']],
            explanation: 'Present Simple passive ("is served") with uncountable "breakfast"; omit "by them".',
            studySectionRef: 'A',
          },
        ],
      },
    ],
  },

  {
    id: 'b1-16',
    unitNumber: 16,
    level: 'B1',
    category: 'Nouns, Adjectives & Clauses',
    title: 'Comparatives, Superlatives & (not) as...as',
    subtitle: 'Comparing people and things with -er / more, irregular forms, modifiers like much / a bit, and equality structures',
    estimatedMinutes: 11,
    studySections: [
      {
        id: 'A',
        title: 'Comparatives & Superlatives: Regular & Irregular Forms',
        explanation: [
          'Short adjectives (one syllable, plus two-syllable adjectives ending in -y) take -er + than for comparatives and the + -est for superlatives (fast → faster → the fastest; easy → easier → the easiest; hot → hotter → the hottest).',
          'Longer adjectives (two or more syllables not ending in -y) take more ... than and the most ... (useful → more useful → the most useful). Irregular adjectives have unique forms: good → better → the best; bad → worse → the worst; far → farther/further → the farthest/furthest.',
        ],
        examples: [
          {
            english: 'This suitcase is lighter than my old one.',
            note: 'One-syllable adjective → -er + than.',
            wrong: 'This suitcase is more lighter than my old one.',
          },
          {
            english: 'That bakery makes the best croissants in the neighbourhood.',
            note: 'Irregular superlative ("the best") + "in" before a place or group.',
            wrong: 'That bakery makes the best croissants of the neighbourhood.',
          },
        ],
        comparisonTable: {
          headers: ['Adjective Type', 'Comparative & Superlative'],
          rows: [
            ['Short (light, hot)', 'lighter than / the lightest; hotter than / the hottest'],
            ['Ending in -y (busy, funny)', 'busier than / the busiest; funnier than / the funniest'],
            ['Long (expensive, convenient)', 'more expensive than / the most expensive'],
            ['Irregular (good, bad, far)', 'better / the best; worse / the worst; further / the furthest'],
          ],
        },
        pitfallNote:
          'Never combine "more" with "-er" ("more cheaper"), always include "the" in superlatives ("the longest river"), and use "in" (not "of") with places and groups ("the tallest building in Europe").',
      },
      {
        id: 'B',
        title: 'Modifying Comparatives: much, a lot, far, a bit, slightly',
        explanation: [
          'To show a big difference between two things, put much, a lot, or far before a comparative ("much cheaper", "a lot more convenient").',
          'To show a small difference, put a bit, a little, or slightly before a comparative ("slightly warmer", "a bit noisier").',
        ],
        examples: [
          {
            english: 'Travelling by train is a lot more relaxing than driving.',
            note: 'Big difference → a lot / much / far + comparative.',
            wrong: 'Travelling by train is very more relaxing than driving.',
          },
          {
            english: 'The second route is slightly longer, but the scenery is lovely.',
            note: 'Small difference → slightly / a bit / a little + comparative.',
          },
        ],
        pitfallNote:
          'Never use "very" before a comparative adjective ("very better" and "very cheaper" are incorrect—use "much", "a lot", or "far").',
      },
      {
        id: 'C',
        title: 'Comparing Equality: (not) as ... as',
        explanation: [
          'Use as + base adjective/adverb + as to say two things are equal ("Daniel\'s suitcase is as heavy as mine").',
          'Use not as + base adjective/adverb + as to say one thing has less of a quality than another ("The bus isn\'t as fast as the underground" = the bus is slower).',
        ],
        examples: [
          {
            english: 'My flat isn\'t as big as yours, but it has a sunny balcony.',
            note: 'Use the base adjective ("big") between "as ... as".',
            wrong: 'My flat isn\'t as bigger as yours, but it has a sunny balcony.',
          },
          {
            english: 'This exercise is just as easy as the first one.',
            note: '"Just as ... as" emphasises exact equality.',
          },
        ],
        pitfallNote:
          'Never use a comparative form inside "as ... as" ("as big as", NOT "as bigger as"), and never end the structure with "than" ("as heavy as", NOT "as heavy than").',
      },
    ],
    exerciseGroups: [
      {
        id: '16.1',
        type: 'gap_fill',
        title: 'Complete with comparatives, superlatives, and modifiers',
        instructions: 'Complete each sentence using the word(s) in brackets.',
        items: [
          {
            id: 'b1-16-1',
            prompt: "This suitcase is {{blank}} than my old one, so it's easier to carry.",
            hintWord: '(light)',
            acceptedAnswers: ['lighter'],
            explanation: 'One-syllable adjective "light" takes "-er" before "than" ("lighter").',
            studySectionRef: 'A',
          },
          {
            id: 'b1-16-2',
            prompt: 'The traffic today is {{blank}} than it was yesterday morning.',
            hintWord: '(bad)',
            acceptedAnswers: ['worse'],
            explanation: 'The irregular comparative of "bad" is "worse".',
            studySectionRef: 'A',
          },
          {
            id: 'b1-16-3',
            prompt: 'That bakery makes {{blank}} croissants in the whole neighbourhood.',
            hintWord: '(good)',
            acceptedAnswers: ['the best'],
            explanation: 'The irregular superlative of "good" is "the best".',
            studySectionRef: 'A',
          },
          {
            id: 'b1-16-4',
            prompt: 'The hotel near the beach is {{blank}} than the hostel in town.',
            hintWord: '(much / expensive)',
            acceptedAnswers: ['much more expensive'],
            explanation: 'Use "much" to show a big difference before the long comparative "more expensive".',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '16.2',
        type: 'error_correction',
        title: 'Spot and fix the comparison error',
        instructions:
          'Write OK if the sentence is grammatically correct. Otherwise, type the corrected word/phrase or the full corrected sentence.',
        items: [
          {
            id: 'b1-16-5',
            prompt: 'This new timetable is a lot more convenient for evening students.',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation: 'Correct: "a lot" properly modifies the comparative "more convenient".',
            studySectionRef: 'B',
          },
          {
            id: 'b1-16-6',
            prompt: 'The red jacket is very cheaper than the leather one in the window.',
            acceptedAnswers: [
              'much cheaper',
              'a lot cheaper',
              'far cheaper',
              'The red jacket is {much|a lot|far} cheaper than the leather one in the window.',
            ],
            explanation: 'Use "much", "a lot", or "far" (never "very") before a comparative adjective.',
            studySectionRef: 'B',
          },
          {
            id: 'b1-16-7',
            prompt: "My flat isn't as bigger as yours, but it has a lovely balcony.",
            acceptedAnswers: [
              'big',
              'as big as',
              "My flat isn't as big as yours, but it has a lovely balcony.",
              'My flat is not as big as yours, but it has a lovely balcony.',
            ],
            explanation: 'Use the base adjective ("big"), not the comparative ("bigger"), inside "as ... as".',
            studySectionRef: 'C',
          },
          {
            id: 'b1-16-8',
            prompt: 'Which is the longest river of Europe?',
            acceptedAnswers: [
              'in',
              'in Europe',
              'Which is the longest river in Europe?',
            ],
            explanation: 'Use "in" (not "of") after a superlative when naming a place or geographical area.',
            studySectionRef: 'A',
          },
        ],
      },
      {
        id: '16.3',
        type: 'key_word_transformation',
        title: 'Comparison Transformation',
        instructions:
          'Complete the second sentence so that it has a similar meaning to the first sentence, using between 2 and 5 words including the word given. Do not change the word given.',
        items: [
          {
            id: 'b1-16-9',
            prompt: 'The bus is slower than the underground.',
            contextLeadIn: 'The bus ',
            contextEnding: ' the underground.',
            keyWord: 'AS',
            minWords: 5,
            maxWords: 5,
            acceptedAnswers: ["isn't as fast as", 'is not as fast as', "isn't as quick as", 'is not as quick as'],
            partialMatchClauses: [["isn't as", 'is not as'], ['fast as', 'quick as']],
            explanation: '"Slower than" is equivalent to "isn\'t / is not as fast as" (or "as quick as").',
            studySectionRef: 'C',
          },
          {
            id: 'b1-16-10',
            prompt: "Daniel's suitcase and my suitcase weigh the same.",
            contextLeadIn: "Daniel's suitcase is ",
            contextEnding: ' mine.',
            keyWord: 'HEAVY',
            minWords: 3,
            maxWords: 3,
            acceptedAnswers: ['as heavy as'],
            partialMatchClauses: [['as heavy'], ['heavy as']],
            explanation: 'Use "as + base adjective + as" ("as heavy as") to express equal weight.',
            studySectionRef: 'C',
          },
          {
            id: 'b1-16-11',
            prompt: 'I have never seen a funnier comedy than this one.',
            contextLeadIn: 'This is ',
            contextEnding: ' I have ever seen.',
            keyWord: 'FUNNIEST',
            minWords: 3,
            maxWords: 3,
            acceptedAnswers: ['the funniest comedy'],
            partialMatchClauses: [['the funniest'], ['funniest comedy']],
            explanation: '"Never ... a funnier X than this" transforms into the superlative "the funniest comedy".',
            studySectionRef: 'A',
          },
          {
            id: 'b1-16-12',
            prompt: 'The café on the corner is a little noisier than the library.',
            contextLeadIn: 'The library is ',
            contextEnding: ' the café on the corner.',
            keyWord: 'QUIETER',
            minWords: 3,
            maxWords: 4,
            acceptedAnswers: ['{a bit|a little|slightly} quieter than'],
            partialMatchClauses: [['a bit quieter', 'a little quieter', 'slightly quieter'], ['quieter than']],
            explanation: 'Reverse the comparison with "a little / a bit / slightly quieter than".',
            studySectionRef: 'B',
          },
        ],
      },
    ],
  },

  {
    id: 'b1-17',
    unitNumber: 17,
    level: 'B1',
    category: 'Nouns, Adjectives & Clauses',
    title: 'Degree Modifiers: so, such, too & enough',
    subtitle: 'Expressing degree and result with so / such, excess or sufficiency with too / enough, and -ed vs -ing adjectives',
    estimatedMinutes: 11,
    studySections: [
      {
        id: 'A',
        title: 'so vs such (a/an)',
        explanation: [
          'Use so + adjective or adverb (+ that) to emphasise degree and show a result ("The film was so funny that everyone laughed"). Also use so much / so many before nouns ("so much traffic", "so many people").',
          'Use such + (a/an) + adjective + noun (+ that) when a noun follows the adjective ("It was such a funny film that everyone laughed"; "They are such helpful neighbours").',
        ],
        examples: [
          {
            english: 'The instructions were so clear that nobody asked a question.',
            note: 'Adjective alone (no noun after it) → so + adjective.',
          },
          {
            english: 'It was such a windy day that several trees blew down.',
            note: 'Singular countable noun ("day") → such a + adjective + noun.',
            wrong: 'It was so a windy day that several trees blew down.',
          },
        ],
        comparisonTable: {
          headers: ['Use so', 'Use such'],
          rows: [
            ['so + adjective / adverb (so cold, so quickly)', 'such a/an + adj + singular noun (such a cold day)'],
            ['so much + uncountable noun (so much noise)', 'such + adj + plural noun (such nice people)'],
            ['so many + plural noun (so many cars)', 'such + adj + uncountable noun (such terrible weather)'],
          ],
        },
        pitfallNote:
          'Never put "a/an" after "so" ("so a good book" is wrong), and never omit "a/an" after "such" before a singular countable noun ("such good book" is wrong—say "such a good book").',
      },
      {
        id: 'B',
        title: 'too vs enough',
        explanation: [
          'Use too + adjective/adverb (+ to-infinitive) to mean "more than is good or possible" ("This soup is too hot to eat"). Never use "too much" directly before an adjective.',
          'Use adjective/adverb + enough (+ to-infinitive) to mean "as much as needed" ("He isn\'t old enough to drive"). Notice that enough goes AFTER an adjective or adverb, but BEFORE a noun ("enough chairs", "enough time").',
        ],
        examples: [
          {
            english: 'The water wasn\'t warm enough for the children to swim in.',
            note: 'Adjective + enough.',
            wrong: 'The water wasn\'t enough warm for the children to swim in.',
          },
          {
            english: 'We don\'t have enough chairs for all the guests.',
            note: 'Enough + noun.',
          },
          {
            english: 'The festival tickets were too expensive, so we stayed home.',
            note: 'Too + adjective (never "too much + adjective").',
            wrong: 'The festival tickets were too much expensive, so we stayed home.',
          },
        ],
        pitfallNote:
          'Remember word order: adjective + enough ("tall enough"), but enough + noun ("enough money"). Also avoid "too much" before an adjective—say "too expensive" or "much too expensive".',
      },
      {
        id: 'C',
        title: '-ed vs -ing Adjectives',
        explanation: [
          'Adjectives ending in -ed describe how a person feels (bored, tired, excited, surprised, interested).',
          'Adjectives ending in -ing describe the person, thing, or situation that causes that feeling (boring, tiring, exciting, surprising, interesting).',
        ],
        examples: [
          {
            english: 'The long hike was exhausting, so we felt exhausted at the end.',
            note: 'The hike causes the feeling (-ing); we experience the feeling (-ed).',
            wrong: 'The long hike was exhausting, so we felt exhausting at the end.',
          },
          {
            english: 'My little brother was very excited about riding on a train.',
            note: 'Describes how the boy felt → -ed.',
          },
        ],
        pitfallNote:
          'Saying "I am boring" means other people find you dull; to talk about your own feeling, always use "-ed" ("I am bored").',
      },
    ],
    exerciseGroups: [
      {
        id: '17.1',
        type: 'gap_fill',
        title: 'Complete with so, such, enough, or an -ed/-ing adjective',
        instructions: 'Complete each sentence using the clue in brackets.',
        items: [
          {
            id: 'b1-17-1',
            prompt: 'It was {{blank}} windy day that several trees blew down in the park.',
            hintWord: '(such)',
            acceptedAnswers: ['such a'],
            explanation: 'Use "such a" before an adjective + singular countable noun ("windy day").',
            studySectionRef: 'A',
          },
          {
            id: 'b1-17-2',
            prompt: "The suitcase wasn't {{blank}} to lift onto the luggage rack.",
            hintWord: '(light / enough)',
            acceptedAnswers: ['light enough'],
            explanation: '"Enough" always goes after the adjective ("light enough").',
            studySectionRef: 'B',
          },
          {
            id: 'b1-17-3',
            prompt: 'The museum guide gave {{blank}} an interesting talk that nobody looked at their phone.',
            hintWord: '(so / such)',
            acceptedAnswers: ['such'],
            explanation: 'Because "an interesting talk" is a noun phrase, use "such" before "an".',
            studySectionRef: 'A',
          },
          {
            id: 'b1-17-4',
            prompt: 'After walking ten kilometres up the mountain, the hikers felt completely {{blank}}.',
            hintWord: '(exhaust)',
            acceptedAnswers: ['exhausted'],
            explanation: 'Describes how the hikers felt → "-ed" adjective ("exhausted").',
            studySectionRef: 'C',
          },
        ],
      },
      {
        id: '17.2',
        type: 'multiple_choice',
        title: 'Choose the accurate degree modifier or adjective',
        instructions: 'Select the option that best completes each sentence.',
        items: [
          {
            id: 'b1-17-5',
            prompt: 'We missed the start of the play because there was {{blank}} traffic on the ring road.',
            options: ['so much', 'so many', 'such a', 'too many'],
            acceptedAnswers: ['so much'],
            explanation: '"Traffic" is an uncountable noun, so use "so much" (not "so many" or "such a").',
            studySectionRef: 'A',
          },
          {
            id: 'b1-17-6',
            prompt: "I don't think we have {{blank}} for everyone at the table.",
            options: ['enough chairs', 'chairs enough', 'too chairs', 'so chairs'],
            acceptedAnswers: ['enough chairs'],
            explanation: '"Enough" goes before a noun ("enough chairs").',
            studySectionRef: 'B',
          },
          {
            id: 'b1-17-7',
            prompt: "The documentary about deep-sea life was really {{blank}}; I couldn't stop watching.",
            options: ['fascinating', 'fascinated', 'fascinate', 'fascinates'],
            acceptedAnswers: ['fascinating'],
            explanation: 'The documentary causes the feeling of interest → "-ing" adjective ("fascinating").',
            studySectionRef: 'C',
          },
          {
            id: 'b1-17-8',
            prompt: 'This coffee is {{blank}} sweet for me—did you put three spoons of sugar in it?',
            options: ['too', 'enough', 'such', 'many'],
            acceptedAnswers: ['too'],
            explanation: 'Use "too" before an adjective ("too sweet") to mean more than is good or wanted.',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '17.3',
        type: 'error_correction',
        title: 'Spot and fix the modifier or adjective error',
        instructions:
          'Write OK if the sentence is grammatically correct. Otherwise, type the corrected word/phrase or the full corrected sentence.',
        items: [
          {
            id: 'b1-17-9',
            prompt: "The water wasn't warm enough for the children to swim in.",
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation: 'Correct: "enough" follows the adjective "warm".',
            studySectionRef: 'B',
          },
          {
            id: 'b1-17-10',
            prompt: 'She is so a patient teacher that all her students feel confident.',
            acceptedAnswers: [
              'such',
              'such a patient teacher',
              'She is such a patient teacher that all her students feel confident.',
            ],
            explanation: 'With "a + adjective + singular noun" ("a patient teacher"), use "such", not "so".',
            studySectionRef: 'A',
          },
          {
            id: 'b1-17-11',
            prompt: 'The tickets for the festival were too much expensive, so we stayed at home.',
            acceptedAnswers: [
              'too expensive',
              'much too expensive',
              'The tickets for the festival were {too|much too} expensive, so we stayed at home.',
            ],
            explanation: 'Never put "too much" before an adjective; say "too expensive" or "much too expensive".',
            studySectionRef: 'B',
          },
          {
            id: 'b1-17-12',
            prompt: 'My little brother was very exciting about riding on a train for the first time.',
            acceptedAnswers: [
              'excited',
              'My little brother was very excited about riding on a train for the first time.',
            ],
            explanation: 'Use "-ed" ("excited") to describe how a person feels.',
            studySectionRef: 'C',
          },
        ],
      },
    ],
  },

  {
    id: 'b1-18',
    unitNumber: 18,
    level: 'B1',
    category: 'Nouns, Adjectives & Clauses',
    title: 'Quantifiers & Articles',
    subtitle: 'Choosing between some/any/no, much/many/a lot of, (a) few/(a) little, and a/an, the, or zero article',
    estimatedMinutes: 11,
    studySections: [
      {
        id: 'A',
        title: 'some / any / no & much / many / a lot of',
        explanation: [
          'Use "some" in affirmative sentences and in polite offers or requests ("Would you like some water?"). Use "any" in negative sentences and most questions ("There isn\'t any milk"), and use "no" with an affirmative verb ("There is no milk").',
          'Use "many" with plural countable nouns and "much" with uncountable nouns (especially in questions and negatives). In affirmative sentences, "a lot of / lots of" is natural with both.',
        ],
        examples: [
          {
            english: 'Could you give me some advice before my interview?',
            note: '"Advice" is uncountable (no "-s") and "some" is used in polite requests.',
            wrong: 'Could you give me an advice before my interview?',
          },
          {
            english: 'There isn\'t much room in the boot for another suitcase.',
            note: '"Room" (meaning space) is uncountable → much.',
            wrong: 'There aren\'t many room in the boot for another suitcase.',
          },
        ],
        comparisonTable: {
          headers: ['Plural Countable Nouns (chairs, ideas)', 'Uncountable Nouns (advice, sugar, traffic)'],
          rows: [
            ['many / a few / few', 'much / a little / little'],
            ['a lot of / lots of / some / any / no', 'a lot of / lots of / some / any / no'],
            ['Take plural verbs (are, were)', 'Always take singular verbs (is, was)'],
          ],
        },
        pitfallNote:
          'Common uncountable nouns such as information, advice, news, furniture, luggage, and homework never take "-s" and cannot be used with "a/an" or "many".',
      },
      {
        id: 'B',
        title: '(a) few vs (a) little',
        explanation: [
          'Use "a few" (+ plural countable noun) and "a little" (+ uncountable noun) with a positive meaning: "some, enough to be helpful".',
          'Use "few" and "little" (without "a") with a negative meaning: "almost none, not enough".',
        ],
        examples: [
          {
            english: 'We only have a little sugar left, but it\'s enough for two cups of tea.',
            note: '"A little" + uncountable noun (positive/sufficient).',
            wrong: 'We only have a few sugar left.',
          },
          {
            english: 'Very few people enjoy working late on Friday evenings.',
            note: '"Few" (without "a") + plural noun = hardly any.',
          },
        ],
        pitfallNote:
          'Leaving out "a" makes the meaning negative ("few seats" = almost none), while keeping "a" makes it positive ("a few seats" = several).',
      },
      {
        id: 'C',
        title: 'Articles: a/an, the & Zero Article',
        explanation: [
          'Use "a/an" for a singular countable noun when it is one of many, mentioned for the first time, or a job ("She\'s an engineer"). Choose "a" or "an" by the starting sound ("an hour", "a university").',
          'Use "the" when both speaker and listener know which specific person or thing is meant, or when there is only one ("the manager", "the moon"). Use NO article (zero article) with plural or uncountable nouns when speaking in general ("Housing is expensive", "Dogs are loyal"), and before most cities, countries, and meals.',
        ],
        examples: [
          {
            english: 'The manager will be with you in half an hour.',
            note: '"The" for a specific known person; "an" before silent "h" in "hour".',
            wrong: 'The manager will be with you in half a hour.',
          },
          {
            english: 'Music plays an important role in almost every culture.',
            note: 'General uncountable noun → zero article.',
            wrong: 'The music plays an important role in almost every culture.',
          },
        ],
        pitfallNote:
          'Do not put "the" before plural or uncountable nouns when making general statements ("Children love ice cream," NOT "The children love ice cream").',
      },
    ],
    exerciseGroups: [
      {
        id: '18.1',
        type: 'gap_fill',
        title: 'Complete with the right quantifier or article',
        instructions: 'Complete each sentence using the options in brackets as a guide.',
        items: [
          {
            id: 'b1-18-1',
            prompt: 'Could you give me {{blank}} advice before my job interview tomorrow?',
            hintWord: '(some / an)',
            acceptedAnswers: ['some'],
            explanation: '"Advice" is uncountable (never "an advice"), and "some" fits polite requests.',
            studySectionRef: 'A',
          },
          {
            id: 'b1-18-2',
            prompt: 'We only have {{blank}} sugar left, so I can just make two cups of tea.',
            hintWord: '(a little / a few)',
            acceptedAnswers: ['a little'],
            explanation: '"Sugar" is uncountable, so use "a little" (not "a few").',
            studySectionRef: 'B',
          },
          {
            id: 'b1-18-3',
            prompt: 'My cousin is studying to become {{blank}} engineer in Glasgow.',
            hintWord: '(a / an / the)',
            acceptedAnswers: ['an'],
            explanation: 'Use "an" before a singular job noun starting with a vowel sound ("engineer").',
            studySectionRef: 'C',
          },
          {
            id: 'b1-18-4',
            prompt: 'Fortunately, there were {{blank}} delays on the motorway, so we arrived early.',
            hintWord: '(no / any)',
            acceptedAnswers: ['no'],
            explanation: 'Use "no" (not "any") with an affirmative verb ("there were no delays").',
            studySectionRef: 'A',
          },
        ],
      },
      {
        id: '18.2',
        type: 'multiple_choice',
        title: 'Select the accurate quantifier or noun form',
        instructions: 'Choose the option that best completes each sentence.',
        items: [
          {
            id: 'b1-18-5',
            prompt: '{{blank}} people enjoy working late on Friday evenings.',
            options: ['Very few', 'Very little', 'A little', 'Much'],
            acceptedAnswers: ['Very few'],
            explanation: '"People" is plural countable and the meaning is "hardly any", so use "Very few".',
            studySectionRef: 'B',
          },
          {
            id: 'b1-18-6',
            prompt: "I'm afraid there isn't {{blank}} room in the boot for another suitcase.",
            options: ['much', 'many', 'few', 'a few'],
            acceptedAnswers: ['much'],
            explanation: '"Room" (meaning space) is uncountable and the verb is negative, so use "much".',
            studySectionRef: 'A',
          },
          {
            id: 'b1-18-7',
            prompt: '{{blank}} usually costs more in the city centre than in the suburbs.',
            options: ['Housing', 'The housing', 'A housing', 'Housings'],
            acceptedAnswers: ['Housing'],
            explanation: 'Uncountable nouns used in a general sense take zero article ("Housing").',
            studySectionRef: 'C',
          },
          {
            id: 'b1-18-8',
            prompt: 'Would you like {{blank}} sparkling water with your meal?',
            options: ['some', 'any', 'many', 'few'],
            acceptedAnswers: ['some'],
            explanation: 'Use "some" in polite offers ("Would you like some...?").',
            studySectionRef: 'A',
          },
        ],
      },
      {
        id: '18.3',
        type: 'error_correction',
        title: 'Spot and fix the quantifier or article error',
        instructions:
          'Write OK if the sentence is grammatically correct. Otherwise, type the corrected word/phrase or the full corrected sentence.',
        items: [
          {
            id: 'b1-18-9',
            prompt: 'Wait here for a moment—the manager will be with you in half an hour.',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation: 'Correct: "the manager" (specific) and "an hour" (silent h → vowel sound).',
            studySectionRef: 'C',
          },
          {
            id: 'b1-18-10',
            prompt: 'She gave me a very useful information about local train passes.',
            acceptedAnswers: [
              'some very useful information',
              'very useful information',
              'a piece of very useful information',
              'She gave me {some|a piece of} very useful information about local train passes.',
              'She gave me very useful information about local train passes.',
            ],
            explanation: '"Information" is uncountable and cannot follow "a"; use "some", "a piece of", or zero article.',
            studySectionRef: 'A',
          },
          {
            id: 'b1-18-11',
            prompt: 'The music plays an important role in almost every culture.',
            acceptedAnswers: [
              'Music',
              'Music plays an important role in almost every culture.',
            ],
            explanation: 'Speaking about music in general requires the zero article ("Music", not "The music").',
            studySectionRef: 'C',
          },
          {
            id: 'b1-18-12',
            prompt: 'There are only a little seats left on the evening train to York.',
            acceptedAnswers: [
              'a few',
              'There are only a few seats left on the evening train to York.',
            ],
            explanation: '"Seats" is a plural countable noun, so use "a few" instead of "a little".',
            studySectionRef: 'B',
          },
        ],
      },
    ],
  },

  {
    id: 'b1-19',
    unitNumber: 19,
    level: 'B1',
    category: 'Nouns, Adjectives & Clauses',
    title: 'Defining Relative Clauses',
    subtitle: 'Identifying nouns with who, which, that, where, and whose, and knowing when the pronoun can be omitted',
    estimatedMinutes: 10,
    studySections: [
      {
        id: 'A',
        title: 'Relative Pronouns: who, which, that, where & whose',
        explanation: [
          'A defining relative clause gives essential information that tells us exactly which person, thing, or place we mean. Do not put commas around a defining relative clause.',
          'Use who or that for people, which or that for things, where for places ("in/at which" an action happens), and whose to show possession ("his / her / their / its").',
        ],
        examples: [
          {
            english: 'The mechanic who repaired our car explained the problem clearly.',
            note: 'Person → who (or that).',
          },
          {
            english: 'That\'s the restaurant where we celebrated my grandmother\'s birthday.',
            note: 'Something happened IN that place → where.',
            wrong: 'That\'s the restaurant which we celebrated my grandmother\'s birthday.',
          },
          {
            english: 'She\'s the colleague whose laptop was stolen on the train.',
            note: 'Possession ("her laptop") → whose.',
            wrong: 'She\'s the colleague who her laptop was stolen on the train.',
          },
        ],
        comparisonTable: {
          headers: ['Relative Pronoun', 'Refers to'],
          rows: [
            ['who / that', 'People'],
            ['which / that', 'Things and animals (or places as subject/object)'],
            ['where', 'Places where an action takes place'],
            ['whose', 'Possession (followed directly by a noun)'],
          ],
        },
        pitfallNote:
          'Never repeat a pronoun inside the relative clause ("Here is the book that you lent it to me" is wrong—remove "it"). Also use "which/that" (not "where") when a place is the subject of the clause ("the museum that opens late").',
      },
      {
        id: 'B',
        title: 'When the Relative Pronoun Can Be Omitted',
        explanation: [
          'When who, which, or that is the OBJECT of the relative clause—meaning another subject + verb follows it immediately—you can leave the pronoun out ("The shoes [that] I bought are comfortable").',
          'When who, which, or that is the SUBJECT of the relative clause—meaning a verb follows it immediately—you MUST keep the pronoun ("The woman who lives next door..."). You can never omit "whose".',
        ],
        examples: [
          {
            english: 'The hotel we booked for next weekend is beside the harbour.',
            note: '"We" is the subject of "booked", so "that/which" can be omitted.',
          },
          {
            english: 'The jacket which is hanging behind the door belongs to Sam.',
            note: '"Which" is the subject of "is hanging", so it cannot be omitted.',
            wrong: 'The jacket is hanging behind the door belongs to Sam.',
          },
        ],
        pitfallNote:
          'Look at the word right after the noun: if a verb comes next ("The woman ___ lives next door"), the pronoun is the subject and MUST stay ("who/that").',
      },
    ],
    exerciseGroups: [
      {
        id: '19.1',
        type: 'gap_fill',
        title: 'Complete with the accurate relative pronoun',
        instructions: 'Complete each sentence with who, which, that, where, or whose.',
        items: [
          {
            id: 'b1-19-1',
            prompt: 'Have you seen the photo {{blank}} I sent you earlier?',
            hintWord: '(which / that)',
            acceptedAnswers: ['which', 'that'],
            explanation: 'Refers to a thing ("the photo"), so use "which" or "that".',
            studySectionRef: 'A',
          },
          {
            id: 'b1-19-2',
            prompt: 'We stayed in a small village {{blank}} there was no mobile signal at all.',
            hintWord: '(where / which)',
            acceptedAnswers: ['where'],
            explanation: 'Refers to what happened in that place ("in the village"), so use "where".',
            studySectionRef: 'A',
          },
          {
            id: 'b1-19-3',
            prompt: "She's the colleague {{blank}} laptop was stolen on the train.",
            hintWord: '(whose / who)',
            acceptedAnswers: ['whose'],
            explanation: 'Shows possession ("her laptop"), so use "whose".',
            studySectionRef: 'A',
          },
          {
            id: 'b1-19-4',
            prompt: 'The mechanic {{blank}} repaired our car explained the problem clearly.',
            hintWord: '(who / that)',
            acceptedAnswers: ['who', 'that'],
            explanation: 'Refers to a person as subject ("The mechanic"), so use "who" or "that".',
            studySectionRef: 'A',
          },
        ],
      },
      {
        id: '19.2',
        type: 'multiple_choice',
        title: 'Choose the right relative structure',
        instructions: 'Select the option that best completes each sentence.',
        items: [
          {
            id: 'b1-19-5',
            prompt: "Is this the museum {{blank}} opens until nine o'clock on Thursdays?",
            options: ['that', 'where', 'whose', 'who'],
            acceptedAnswers: ['that'],
            explanation: 'Here "the museum" is the subject of the verb "opens", so use "that" (or "which"), not "where".',
            studySectionRef: 'A',
          },
          {
            id: 'b1-19-6',
            prompt: 'The jacket {{blank}} is hanging behind the door belongs to Sam.',
            options: ['which', '— (no pronoun needed)', 'where', 'whose'],
            acceptedAnswers: ['which'],
            explanation: 'Because the pronoun is the subject before "is hanging", it cannot be omitted.',
            studySectionRef: 'B',
          },
          {
            id: 'b1-19-7',
            prompt: 'Look at the couple {{blank}} dog keeps digging up our flowerbed!',
            options: ['whose', 'who', 'which', 'where'],
            acceptedAnswers: ['whose'],
            explanation: '"Whose dog" expresses possession ("the couple\'s dog").',
            studySectionRef: 'A',
          },
          {
            id: 'b1-19-8',
            prompt: 'The hotel {{blank}} booked for next weekend is right beside the harbour.',
            options: ['we', 'which we it', 'where we', 'whose we'],
            acceptedAnswers: ['we'],
            explanation: 'When the object pronoun ("that/which") is omitted, the subject ("we") follows directly.',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '19.3',
        type: 'error_correction',
        title: 'Spot and fix the relative clause error',
        instructions:
          'Write OK if the sentence is grammatically correct. Otherwise, type the corrected word/phrase or the full corrected sentence.',
        items: [
          {
            id: 'b1-19-9',
            prompt: 'The shoes I bought in the sales are surprisingly comfortable.',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation: 'Correct: "that/which" is the object of "bought" and can be omitted.',
            studySectionRef: 'B',
          },
          {
            id: 'b1-19-10',
            prompt: 'The woman lives next door works as a translator at the hospital.',
            acceptedAnswers: [
              'who lives',
              'that lives',
              'who',
              'that',
              'The woman {who|that} lives next door works as a translator at the hospital.',
            ],
            explanation: 'The relative pronoun is the subject of "lives", so "who" or "that" is required.',
            studySectionRef: 'B',
          },
          {
            id: 'b1-19-11',
            prompt: "That's the restaurant which we celebrated my grandmother's eightieth birthday.",
            acceptedAnswers: [
              'where',
              'in which',
              "That's the restaurant {where|in which} we celebrated my grandmother's eightieth birthday.",
            ],
            explanation: 'Use "where" (or "in which") because the celebration took place inside the restaurant.',
            studySectionRef: 'A',
          },
          {
            id: 'b1-19-12',
            prompt: 'Here is the book that you lent it to me last month.',
            acceptedAnswers: [
              'lent',
              'that you lent',
              'Here is the book that you lent to me last month.',
              'Here is the book which you lent to me last month.',
              'Here is the book you lent to me last month.',
            ],
            explanation: 'Remove the extra object pronoun "it", because "that" already represents "the book".',
            studySectionRef: 'A',
          },
        ],
      },
    ],
  },

  {
    id: 'b1-20',
    unitNumber: 20,
    level: 'B1',
    category: 'Nouns, Adjectives & Clauses',
    title: 'Core Verb Patterns: -ing vs to Infinitive',
    subtitle: 'Verb + -ing (enjoy, finish, mind, suggest) vs verb + to infinitive (want, decide, hope, promise) and basic meaning contrasts',
    estimatedMinutes: 11,
    studySections: [
      {
        id: 'A',
        title: 'Verbs & Prepositions Followed by -ing',
        explanation: [
          'Use the -ing form (gerund) after common verbs such as enjoy, finish, mind, suggest, avoid, keep, practise, miss, and imagine.',
          'Always use the -ing form after prepositions (interested in learning, thank you for helping, look forward to seeing) and when a verb acts as the subject of a sentence.',
        ],
        examples: [
          {
            english: 'Would you mind moving your bike a little?',
            note: 'mind + -ing.',
            wrong: 'Would you mind to move your bike a little?',
          },
          {
            english: 'Tom suggested taking the coastal road.',
            note: 'suggest + -ing (or suggest that + subject + verb).',
            wrong: 'Tom suggested us to take the coastal road.',
          },
          {
            english: 'I\'m really looking forward to visiting my grandparents.',
            note: 'Here "to" is a preposition → -ing.',
            wrong: 'I\'m really looking forward to visit my grandparents.',
          },
        ],
        comparisonTable: {
          headers: ['Verb + -ing', 'Verb + to Infinitive'],
          rows: [
            ['enjoy, finish, mind, suggest', 'want, decide, hope, promise'],
            ['avoid, keep, practise, miss', 'plan, offer, refuse, manage, learn'],
            ['All prepositions (for, in, at, look forward to)', 'would like, would love, would prefer'],
          ],
        },
        pitfallNote:
          'Never use "suggest + someone + to infinitive" ("He suggested me to go" is wrong—say "He suggested going" or "He suggested that we go"). Also remember "-ing" after "look forward to".',
      },
      {
        id: 'B',
        title: 'Verbs Followed by to + Infinitive',
        explanation: [
          'Use to + infinitive after verbs such as want, decide, hope, promise, plan, agree, offer, refuse, manage, expect, and learn.',
          'To make an infinitive negative, put "not" directly before "to" (not to tell, not to be late).',
        ],
        examples: [
          {
            english: 'She hopes to find a flat closer to the university.',
            note: 'hope + to infinitive.',
            wrong: 'She hopes finding a flat closer to the university.',
          },
          {
            english: 'Nadia promised not to tell anyone about the party.',
            note: 'Negative infinitive: not + to + verb.',
          },
        ],
        pitfallNote:
          'In negative infinitives, place "not" before "to" ("promised not to tell", NOT "promised to not tell").',
      },
      {
        id: 'C',
        title: 'Basic Meaning Contrasts: would like, stop & remember',
        explanation: [
          'Like, love, and hate can take -ing (general enjoyment) or to, while would like, would love, and would prefer ALWAYS take to + infinitive.',
          'Remember + -ing refers to a memory of a past action, while remember + to means not forgetting a duty. Stop + -ing means quitting an activity, while stop + to means pausing in order to do something else.',
        ],
        examples: [
          {
            english: 'I\'d love to come to the concert with you.',
            note: 'would like / would love + to infinitive.',
            wrong: 'I\'d love coming to the concert with you.',
          },
          {
            english: 'We\'ve been driving for three hours—let\'s stop to have a coffee.',
            note: 'Pause driving in order to drink coffee → stop + to.',
          },
          {
            english: 'Please remember to turn the lights off before you leave.',
            note: 'Do not forget a future task → remember + to.',
          },
        ],
        pitfallNote:
          'Check the meaning of "stop": "stop + -ing" means give up an activity ("He stopped smoking"), whereas "stop + to" means pause what you are doing in order to do another action.',
      },
    ],
    exerciseGroups: [
      {
        id: '20.1',
        type: 'gap_fill',
        title: 'Complete with -ing or to + infinitive',
        instructions: 'Complete each sentence with the correct form of the verb in brackets.',
        items: [
          {
            id: 'b1-20-1',
            prompt: "Have you finished {{blank}} the report for tomorrow's meeting?",
            hintWord: '(write)',
            acceptedAnswers: ['writing'],
            explanation: 'The verb "finish" is always followed by the -ing form ("writing").',
            studySectionRef: 'A',
          },
          {
            id: 'b1-20-2',
            prompt: 'Nadia promised {{blank}} anyone about the surprise party.',
            hintWord: '(not / tell)',
            acceptedAnswers: ['not to tell'],
            explanation: 'The verb "promise" takes a to-infinitive; put "not" before "to" ("not to tell").',
            studySectionRef: 'B',
          },
          {
            id: 'b1-20-3',
            prompt: "I'm really looking forward to {{blank}} my grandparents next weekend.",
            hintWord: '(visit)',
            acceptedAnswers: ['visiting'],
            explanation: 'In "look forward to", "to" is a preposition, so it takes the -ing form ("visiting").',
            studySectionRef: 'A',
          },
          {
            id: 'b1-20-4',
            prompt: "We've been driving for three hours—let's stop {{blank}} a cup of coffee.",
            hintWord: '(have)',
            acceptedAnswers: ['to have'],
            explanation: 'Use "stop + to infinitive" ("to have") to mean pause in order to do something.',
            studySectionRef: 'C',
          },
        ],
      },
      {
        id: '20.2',
        type: 'multiple_choice',
        title: 'Choose the right verb pattern',
        instructions: 'Select the option that best completes each sentence.',
        items: [
          {
            id: 'b1-20-5',
            prompt: 'Would you mind {{blank}} your bike a little so I can get past?',
            options: ['moving', 'to move', 'move', 'moved'],
            acceptedAnswers: ['moving'],
            explanation: 'The verb "mind" is followed by the -ing form ("moving").',
            studySectionRef: 'A',
          },
          {
            id: 'b1-20-6',
            prompt: "I'd love {{blank}} to the concert with you, but I'm working late.",
            options: ['to come', 'coming', 'come', 'came'],
            acceptedAnswers: ['to come'],
            explanation: '"Would love" (and "would like") always takes to + infinitive ("to come").',
            studySectionRef: 'C',
          },
          {
            id: 'b1-20-7',
            prompt: 'The manager offered {{blank}} us a full refund for the broken kettle.',
            options: ['to give', 'giving', 'give', 'that she gives'],
            acceptedAnswers: ['to give'],
            explanation: 'The verb "offer" is followed by to + infinitive ("to give").',
            studySectionRef: 'B',
          },
          {
            id: 'b1-20-8',
            prompt: 'Please remember {{blank}} the lights off before you leave the office.',
            options: ['to turn', 'turning', 'turn', 'turned'],
            acceptedAnswers: ['to turn'],
            explanation: 'Use "remember + to infinitive" ("to turn") when reminding someone not to forget a task.',
            studySectionRef: 'C',
          },
        ],
      },
      {
        id: '20.3',
        type: 'error_correction',
        title: 'Spot and fix the verb pattern error',
        instructions:
          'Write OK if the sentence is grammatically correct. Otherwise, type the corrected word/phrase or the full corrected sentence.',
        items: [
          {
            id: 'b1-20-9',
            prompt: 'My flatmate avoids cooking whenever she can and usually orders takeaway.',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation: 'Correct: "avoid" is followed by the -ing form ("cooking").',
            studySectionRef: 'A',
          },
          {
            id: 'b1-20-10',
            prompt: 'Tom suggested us to take the coastal road instead of the motorway.',
            acceptedAnswers: [
              'taking',
              'that we take',
              'that we should take',
              'Tom suggested taking the coastal road instead of the motorway.',
              'Tom suggested that we take the coastal road instead of the motorway.',
              'Tom suggested that we should take the coastal road instead of the motorway.',
            ],
            explanation: 'Do not use "suggest + person + to"; use "suggest + -ing" or "suggest that we take".',
            studySectionRef: 'A',
          },
          {
            id: 'b1-20-11',
            prompt: 'She hopes finding a flat closer to the university before September.',
            acceptedAnswers: [
              'to find',
              'She hopes to find a flat closer to the university before September.',
            ],
            explanation: 'The verb "hope" is followed by to + infinitive ("to find"), not -ing.',
            studySectionRef: 'B',
          },
          {
            id: 'b1-20-12',
            prompt: 'Thank you for help me carry those heavy boxes up the stairs.',
            acceptedAnswers: [
              'helping',
              'for helping',
              'Thank you for helping me carry those heavy boxes up the stairs.',
            ],
            explanation: 'After a preposition ("for"), always use the -ing form ("helping").',
            studySectionRef: 'A',
          },
        ],
      },
    ],
  },

  {
    id: 'b1-21',
    unitNumber: 21,
    level: 'B1',
    category: 'Nouns, Adjectives & Clauses',
    title: 'Indirect Questions & Question Tags',
    subtitle: 'Polite embedded questions with statement word order (Could you tell me...?, Do you know if...?) and checking information with question tags',
    estimatedMinutes: 11,
    studySections: [
      {
        id: 'A',
        title: 'Indirect Questions: Statement Word Order & if / whether',
        explanation: [
          'Polite indirect questions begin with phrases such as "Could you tell me...?", "Do you know...?", "Can you tell me...?", or "I\'d like to know...".',
          'In the second part of an indirect question, use statement word order (subject before verb) and drop the auxiliaries do, does, or did. For yes/no questions, connect the two parts with if or whether.',
        ],
        examples: [
          {
            english: 'Could you tell me where the nearest post office is?',
            note: 'Statement word order: subject ("the nearest post office") before verb ("is").',
            wrong: 'Could you tell me where is the nearest post office?',
          },
          {
            english: 'Do you know what time the chemist closes?',
            note: 'Drop "does" and put the -s ending on the verb ("closes").',
            wrong: 'Do you know what time does the chemist close?',
          },
          {
            english: 'Could you tell me if there is a pharmacy near the hotel?',
            note: 'Yes/no question → use "if" or "whether" + statement word order.',
          },
        ],
        comparisonTable: {
          headers: ['Direct Question', 'Indirect Question'],
          rows: [
            ['Where is the station?', 'Could you tell me where the station is?'],
            ['What time does the train leave?', 'Do you know what time the train leaves?'],
            ['Where did Anna buy that coat?', 'Do you know where Anna bought that coat?'],
            ['Is the museum open today?', 'Do you know if the museum is open today?'],
          ],
        },
        pitfallNote:
          'Never invert the subject and verb after "where/what/if" in an indirect question, and never leave "do/does/did" in the embedded clause.',
      },
      {
        id: 'B',
        title: 'Question Tags: Checking & Confirming',
        explanation: [
          'A question tag is a short question at the end of a statement. Positive statement → negative tag ("It\'s warm, isn\'t it?"); negative statement → positive tag ("You don\'t mind, do you?").',
          'Match the auxiliary or modal verb from the main sentence, and always use a pronoun (he, she, it, they, there). For Present Simple or Past Simple statements with no auxiliary, use don\'t / doesn\'t / didn\'t. Note the irregular tag for I am: "I\'m right, aren\'t I?".',
        ],
        examples: [
          {
            english: 'Your brother moved to Berlin last year, didn\'t he?',
            note: 'Positive Past Simple → negative tag "didn\'t he?".',
            wrong: 'Your brother moved to Berlin last year, isn\'t it?',
          },
          {
            english: 'They haven\'t received the parcel yet, have they?',
            note: 'Negative statement ("haven\'t") → positive tag ("have they?").',
          },
          {
            english: 'I\'m on the list for the workshop, aren\'t I?',
            note: '"I\'m" takes the irregular negative tag "aren\'t I?".',
          },
        ],
        pitfallNote:
          'Never use "isn\'t it?" as a general tag for every sentence—always match the verb tense and subject pronoun ("You like jazz, don\'t you?").',
      },
    ],
    exerciseGroups: [
      {
        id: '21.1',
        type: 'multiple_choice',
        title: 'Choose the right indirect question or tag',
        instructions: 'Select the option that best completes each sentence.',
        items: [
          {
            id: 'b1-21-1',
            prompt: 'Excuse me, could you tell me {{blank}}?',
            options: [
              'what platform the Oxford train leaves from',
              'what platform does the Oxford train leave from',
              'leaves the Oxford train from what platform',
              'does the Oxford train leave from what platform',
            ],
            acceptedAnswers: ['what platform the Oxford train leaves from'],
            explanation: 'Indirect questions use statement word order (subject + verb) without "does".',
            studySectionRef: 'A',
          },
          {
            id: 'b1-21-2',
            prompt: 'Do you know {{blank}} the museum is open on bank holidays?',
            options: ['if', 'that', 'what', 'did'],
            acceptedAnswers: ['if'],
            explanation: 'Use "if" (or "whether") to introduce an indirect yes/no question.',
            studySectionRef: 'A',
          },
          {
            id: 'b1-21-3',
            prompt: 'Your brother moved to Berlin last year, {{blank}}?',
            options: ["didn't he", "wasn't he", "doesn't he", "isn't it"],
            acceptedAnswers: ["didn't he"],
            explanation: 'Past Simple affirmative ("moved") takes the negative tag "didn\'t he?".',
            studySectionRef: 'B',
          },
          {
            id: 'b1-21-4',
            prompt: "I'm on the list for the workshop, {{blank}}?",
            options: ["aren't I", 'am not I', "isn't it", "don't I"],
            acceptedAnswers: ["aren't I"],
            explanation: 'Statements starting with "I\'m" take the irregular tag "aren\'t I?".',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '21.2',
        type: 'error_correction',
        title: 'Spot and fix the question error',
        instructions:
          'Write OK if the sentence is grammatically correct. Otherwise, type the corrected word/phrase or the full corrected sentence.',
        items: [
          {
            id: 'b1-21-5',
            prompt: 'Can you tell me how much a return ticket to Brighton costs?',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation: 'Correct: statement word order ("a return ticket ... costs") without "does".',
            studySectionRef: 'A',
          },
          {
            id: 'b1-21-6',
            prompt: 'Could you tell me where is the nearest post office?',
            acceptedAnswers: [
              'the nearest post office is',
              'where the nearest post office is',
              'Could you tell me where the nearest post office is?',
            ],
            explanation: 'Put the subject before "is" in an indirect question ("where the nearest post office is").',
            studySectionRef: 'A',
          },
          {
            id: 'b1-21-7',
            prompt: "You don't mind waiting five minutes, isn't it?",
            acceptedAnswers: [
              'do you',
              "You don't mind waiting five minutes, do you?",
            ],
            explanation: 'Match the negative Present Simple auxiliary and subject ("don\'t" / "you") → "do you?".',
            studySectionRef: 'B',
          },
          {
            id: 'b1-21-8',
            prompt: "They haven't received the parcel yet, haven't they?",
            acceptedAnswers: [
              'have they',
              "They haven't received the parcel yet, have they?",
            ],
            explanation: 'A negative statement ("haven\'t") requires a positive question tag ("have they?").',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '21.3',
        type: 'key_word_transformation',
        title: 'Direct to Indirect Question Transformation',
        instructions:
          'Complete the second sentence so that it has a similar meaning to the first sentence, using between 2 and 5 words including the word given. Do not change the word given.',
        items: [
          {
            id: 'b1-21-9',
            prompt: 'Where did Anna buy that winter coat?',
            contextLeadIn: 'Do you ',
            contextEnding: ' that winter coat?',
            keyWord: 'KNOW',
            minWords: 4,
            maxWords: 4,
            acceptedAnswers: ['know where Anna bought'],
            partialMatchClauses: [['know where'], ['anna bought']],
            explanation: 'Drop "did" and change "buy" to Past Simple "bought" in statement word order.',
            studySectionRef: 'A',
          },
          {
            id: 'b1-21-10',
            prompt: 'Is there a pharmacy near the hotel?',
            contextLeadIn: 'Could you ',
            contextEnding: ' a pharmacy near the hotel?',
            keyWord: 'TELL',
            minWords: 5,
            maxWords: 5,
            acceptedAnswers: ['tell me {if|whether} there is'],
            partialMatchClauses: [['tell me'], ['there is']],
            explanation: 'Use "tell me if/whether" followed by statement order ("there is").',
            studySectionRef: 'A',
          },
          {
            id: 'b1-21-11',
            prompt: 'What time does the chemist close?',
            contextLeadIn: 'Can you tell ',
            contextEnding: ' closes?',
            keyWord: 'ME',
            minWords: 5,
            maxWords: 5,
            acceptedAnswers: ['me what time the chemist'],
            partialMatchClauses: [['me what time'], ['the chemist']],
            explanation: 'After "Can you tell me", keep "what time" and put the subject ("the chemist") before "closes".',
            studySectionRef: 'A',
          },
          {
            id: 'b1-21-12',
            prompt: 'Has the parcel arrived yet?',
            contextLeadIn: "I'd like ",
            contextEnding: ' the parcel has arrived yet.',
            keyWord: 'IF',
            minWords: 3,
            maxWords: 3,
            acceptedAnswers: ['to know if'],
            partialMatchClauses: [['to know'], ['know if']],
            explanation: 'Use "to know if" to link "I\'d like" with the embedded yes/no question.',
            studySectionRef: 'A',
          },
        ],
      },
    ],
  },

  {
    id: 'b1-22',
    unitNumber: 22,
    level: 'B1',
    category: 'Nouns, Adjectives & Clauses',
    title: 'Basic Reported Speech',
    subtitle: 'Reporting statements with say and tell, shifting tenses back, and reporting wh- and if questions',
    estimatedMinutes: 12,
    studySections: [
      {
        id: 'A',
        title: 'say vs tell & Tense Backshift in Statements',
        explanation: [
          'Use tell + person (+ that) when you mention the listener ("She told me that she was busy"). Use say (+ that) without a listener, or say to + person ("She said [that] she was busy").',
          'When the reporting verb is in the past (said, told), verbs in the reported clause normally shift one tense back: Present Simple → Past Simple, Present Continuous → Past Continuous, Past Simple / Present Perfect → Past Perfect, will → would, and can → could. Pronouns and time words also change when needed (today → that day, tonight → that night).',
        ],
        examples: [
          {
            english: 'Elena told me she was feeling much better that day.',
            note: 'tell + person ("told me") and Present Continuous → Past Continuous.',
            wrong: 'Elena said me she was feeling much better that day.',
          },
          {
            english: 'Mark said he would send me the link that night.',
            note: 'say + clause (no personal object) and will → would.',
            wrong: 'Mark told that he would send me the link that night.',
          },
        ],
        comparisonTable: {
          headers: ['Direct Speech', 'Reported Speech (after said / told me)'],
          rows: [
            ['"I work in a bank."', 'He said (that) he worked in a bank.'],
            ['"I\'m waiting for my sister."', 'Maya said (that) she was waiting for her sister.'],
            ['"I can help you."', 'Tom told me (that) he could help me.'],
            ['"I\'ll send the link tonight."', 'Mark said (that) he would send the link that night.'],
          ],
        },
        pitfallNote:
          'Never write "said me" or "told that". Always put a person directly after "told" ("told us"), and never put a person directly after "said".',
      },
      {
        id: 'B',
        title: 'Reporting Wh- Questions',
        explanation: [
          'To report a wh- question (where, what, when, how), use asked (+ person) + question word + subject + verb with tense backshift.',
          'Use statement word order (subject before verb), drop do / does / did, and finish with a full stop—never a question mark.',
        ],
        examples: [
          {
            english: 'She asked me where I bought my winter boots.',
            note: 'Drop "did" and keep statement word order (subject "I" before verb "bought").',
            wrong: 'She asked me where did I buy my winter boots.',
          },
          {
            english: 'Paul asked when the museum opened.',
            note: 'Drop "does" and shift Present Simple → Past Simple ("opened").',
          },
        ],
        pitfallNote:
          'Reported questions do NOT invert the verb or use "do/does/did", and they end with a full stop rather than a question mark.',
      },
      {
        id: 'C',
        title: 'Reporting Yes/No Questions',
        explanation: [
          'To report a yes/no question, use asked (+ person) + if / whether + subject + verb with tense backshift and statement word order.',
        ],
        examples: [
          {
            english: 'The interviewer asked me if I spoke Spanish.',
            note: 'Drop "do", add "if", and shift Present Simple → Past Simple ("spoke").',
            wrong: 'The interviewer asked me did I speak Spanish.',
          },
          {
            english: 'The waiter asked us if we were ready to order.',
            note: 'Use "if" + subject + verb ("if we were").',
            wrong: 'The waiter asked us were we ready to order.',
          },
        ],
        pitfallNote:
          'Always include "if" or "whether" when reporting a yes/no question, and keep the subject before the verb ("asked us if we were ready", NOT "asked us were we ready").',
      },
    ],
    exerciseGroups: [
      {
        id: '22.1',
        type: 'gap_fill',
        title: 'Complete the reported sentences',
        instructions: 'Complete each reported sentence using the clue in brackets.',
        items: [
          {
            id: 'b1-22-1',
            prompt: '"I\'m feeling much better today." → Elena {{blank}} me she was feeling much better that day.',
            hintWord: '(say / tell)',
            acceptedAnswers: ['told'],
            explanation: 'Because the listener ("me") follows immediately, use "told" (not "said").',
            studySectionRef: 'A',
          },
          {
            id: 'b1-22-2',
            prompt: '"I will send you the link tonight." → Mark said he {{blank}} me the link that night.',
            hintWord: '(send)',
            acceptedAnswers: ['would send', "'d send"],
            explanation: 'In reported speech after "said", "will send" shifts back to "would send".',
            studySectionRef: 'A',
          },
          {
            id: 'b1-22-3',
            prompt: '"Have you booked the hotel?" → Mia asked me {{blank}} I had booked the hotel.',
            hintWord: '(if / whether)',
            acceptedAnswers: ['if', 'whether'],
            explanation: 'Use "if" or "whether" to introduce a reported yes/no question.',
            studySectionRef: 'C',
          },
          {
            id: 'b1-22-4',
            prompt: '"Where is the nearest metro station?" → The tourist asked where the nearest metro station {{blank}}.',
            hintWord: '(be)',
            acceptedAnswers: ['was'],
            explanation: 'Use statement word order with the verb at the end, shifted back to "was".',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '22.2',
        type: 'error_correction',
        title: 'Spot and fix the reported speech error',
        instructions:
          'Write OK if the sentence is grammatically correct. Otherwise, type the corrected word/phrase or the full corrected sentence.',
        items: [
          {
            id: 'b1-22-5',
            prompt: 'The receptionist told us that our room was ready.',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation: 'Correct: "told us" with Past Simple backshift ("was ready").',
            studySectionRef: 'A',
          },
          {
            id: 'b1-22-6',
            prompt: "David said me that he couldn't stay for dinner.",
            acceptedAnswers: [
              'told me',
              'said',
              'said to me',
              "David told me that he couldn't stay for dinner.",
              "David said that he couldn't stay for dinner.",
              "David said to me that he couldn't stay for dinner.",
            ],
            explanation: 'Never use "said me"; use "told me", "said", or "said to me".',
            studySectionRef: 'A',
          },
          {
            id: 'b1-22-7',
            prompt: 'She asked me where did I buy my winter boots.',
            acceptedAnswers: [
              'I bought',
              'where I bought',
              'I had bought',
              'where I had bought',
              'She asked me where I {bought|had bought} my winter boots.',
            ],
            explanation: 'In a reported wh- question, drop "did" and use statement word order ("where I bought").',
            studySectionRef: 'B',
          },
          {
            id: 'b1-22-8',
            prompt: 'The waiter asked us were we ready to order our main course.',
            acceptedAnswers: [
              'if we were',
              'whether we were',
              'The waiter asked us {if|whether} we were ready to order our main course.',
            ],
            explanation: 'Use "if" or "whether" and statement word order ("if we were") in reported yes/no questions.',
            studySectionRef: 'C',
          },
        ],
      },
      {
        id: '22.3',
        type: 'key_word_transformation',
        title: 'Direct to Reported Speech Transformation',
        instructions:
          'Complete the second sentence so that it has a similar meaning to the first sentence, using between 2 and 5 words including the word given. Do not change the word given.',
        items: [
          {
            id: 'b1-22-9',
            prompt: '"I can help you move the sofa," said Tom.',
            contextLeadIn: 'Tom ',
            contextEnding: ' help me move the sofa.',
            keyWord: 'TOLD',
            minWords: 4,
            maxWords: 5,
            acceptedAnswers: ['told me (that) he could'],
            partialMatchClauses: [['told me'], ['he could']],
            explanation: 'Use "told me (that)" and shift "I can" to "he could".',
            studySectionRef: 'A',
          },
          {
            id: 'b1-22-10',
            prompt: '"I am waiting for my sister," Maya said.',
            contextLeadIn: 'Maya said ',
            contextEnding: ' for her sister.',
            keyWord: 'WAS',
            minWords: 3,
            maxWords: 4,
            acceptedAnswers: ['(that) she was waiting'],
            partialMatchClauses: [['she was', 'that she was'], ['was waiting']],
            explanation: 'Shift "I am waiting" to "(that) she was waiting".',
            studySectionRef: 'A',
          },
          {
            id: 'b1-22-11',
            prompt: '"Do you speak Spanish?" the interviewer asked me.',
            contextLeadIn: 'The interviewer asked me ',
            contextEnding: ' Spanish.',
            keyWord: 'IF',
            minWords: 3,
            maxWords: 3,
            acceptedAnswers: ['if I spoke'],
            partialMatchClauses: [['if i'], ['i spoke']],
            explanation: 'Report the yes/no question with "if" + statement order + Past Simple ("if I spoke").',
            studySectionRef: 'C',
          },
          {
            id: 'b1-22-12',
            prompt: '"When does the museum open?" asked Paul.',
            contextLeadIn: 'Paul asked ',
            contextEnding: ' opened.',
            keyWord: 'WHEN',
            minWords: 3,
            maxWords: 3,
            acceptedAnswers: ['when the museum'],
            partialMatchClauses: [['when the'], ['the museum']],
            explanation: 'Drop "does" and keep statement word order ("when the museum opened").',
            studySectionRef: 'B',
          },
        ],
      },
    ],
  },
];
