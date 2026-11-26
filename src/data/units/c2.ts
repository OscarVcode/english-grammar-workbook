import type { WorkbookUnit } from '../../types/workbook';

export const C2_UNITS: WorkbookUnit[] = [
  // =========================================================================
  // UNIT 19: Subtle Modal & Aspectual Nuances
  // =========================================================================
  {
    id: 'c2-u01',
    unitNumber: 19,
    level: 'C2',
    category: 'Nuanced Modality & Aspect',
    title: 'Subtle Modal & Aspectual Nuances',
    subtitle:
      'Distinguishing typicality vs refusal, concessive probability vs resignation, frustrated past plans, and idioms of compulsion',
    estimatedMinutes: 25,
    studySections: [
      {
        id: 'A',
        title: 'Typicality, Insistence & Refusal: will and would',
        explanation: [
          'At C2 level, "will" and "would" frequently move beyond future time or hypotheticality to express characteristic behaviour, predictability, or stubborn persistence. When stressed in speech, they convey irritation or resignation at an ingrained habit ("He WILL leave the gate unlatched").',
          'In negative contexts, "won\'t" and "wouldn\'t" express active refusal—even of inanimate objects ("The drawer simply wouldn\'t open"). By contrast, "used to" covers past states and neutral habits without implying emotional exasperation or characteristic insistence, whereas "would" cannot introduce past stative verbs such as "live", "own", or "know".',
        ],
        examples: [
          {
            english: 'She will insist on checking every footnote three times before submitting.',
            note: 'Expresses predictable, slightly exasperating habitual behaviour (present typicality).',
          },
          {
            english: 'The vintage projector simply wouldn\'t focus, no matter how gently we adjusted the lens.',
            note: 'Inanimate refusal in the past; "used to" cannot replace "wouldn\'t" here.',
          },
          {
            english: 'When my grandfather lived in Seville, he used to own a tiny bookshop near the river.',
            wrong: 'When my grandfather lived in Seville, he would own a tiny bookshop near the river.',
            note: '"Would" for past habit is restricted to dynamic actions, never past states.',
          },
        ],
        comparisonTable: {
          headers: ['Modal / Aspect Form', 'Pragmatic Nuance & Restriction'],
          rows: [
            ['will + inf (unstressed)', 'General truth or predictable tendency ("Accidents will happen")'],
            ['WILL / WOULD + inf (stressed)', 'Stubborn habit, often with speaker irritation or fondness'],
            ["won't / wouldn't + inf", 'Deliberate or inanimate refusal ("The key wouldn\'t turn")'],
            ['used to + inf', 'Past states or neutral habits; no sense of wilful persistence'],
          ],
        },
        pitfallNote:
          'Never use habitual "would" with stative verbs (be, belong, resemble, own, reside). Furthermore, avoid contracting "will" or "would" when the modal carries the emphatic sense of stubborn persistence.',
      },
      {
        id: 'B',
        title: 'Concessive Likelihood vs Resignation: may well vs might (just) as well',
        explanation: [
          '"May well" and "might well" signal strong epistemic probability or concede that another speaker has a valid point ("You may well ask why the report was delayed"). "Might well" is marginally more tentative than "may well", yet both remain clearly positive predictions.',
          '"May/might (just) as well", by contrast, has nothing to do with probability. It expresses pragmatic resignation—doing something because no better alternative exists—or an ironic comparison indicating futility ("We might just as well cancel the outing given this downpour").',
        ],
        examples: [
          {
            english: 'Given the sharp rise in borrowing costs, housing demand may well cool over the winter.',
            wrong: 'Given the sharp rise in borrowing costs, housing demand might just as well cool over the winter.',
            note: '"May well" expresses high probability; "might just as well" expresses indifference or futility.',
          },
          {
            english: 'Since the final train has already departed, we might just as well walk back to the hotel.',
            note: '"Might just as well" conveys reluctant acceptance when other options are exhausted.',
          },
          {
            english: 'Reasoning with him in that mood was pointless; you might as well have talked to a brick wall.',
            note: 'Past ironic comparison ("might as well have + past participle").',
          },
        ],
        pitfallNote:
          'Do not confuse "might as well" (indifferent resignation) with "had better" (urgent advice carrying an implicit threat or negative consequence).',
      },
      {
        id: 'C',
        title: 'Unfulfilled Destiny & Frustrated Plans: was to + inf vs was to have + -ed',
        explanation: [
          'In formal narrative and journalism, "was/were to + infinitive" denotes an event arranged in advance or viewed retrospectively as destiny ("That brief encounter was to shape her entire career"). Whether it happened is either confirmed or left open by context.',
          'By contrast, "was/were to have + past participle" specifically marks an officially scheduled arrangement or expectation that did NOT take place ("The summit was to have been held in Vienna, but the eruption grounded all flights").',
        ],
        examples: [
          {
            english: 'The exhibition was to have opened on Friday, yet customs delays forced a postponement.',
            wrong: 'The exhibition was to open on Friday, yet customs delays forced a postponement.',
            note: 'While "was to open" is occasionally seen, CPE formal precision requires "was to have opened" (or passive "was to have been opened") to foreground unfulfilled plans.',
          },
          {
            english: 'Little did the junior clerk know that he was later to preside over the entire ministry.',
            note: '"Was to + infinitive" signals retrospective destiny that actually came to pass.',
          },
        ],
        comparisonTable: {
          headers: ['Past-Future Structure', 'Realisation & Register'],
          rows: [
            ['was / were to + inf', 'Retrospective destiny or neutral past arrangement (often fulfilled)'],
            ['was / were to have + -ed', 'Formal scheduled plan that was subsequently cancelled or thwarted'],
            ['was / were supposed to + inf', 'Neutral/informal duty or expectation, often unfulfilled'],
          ],
        },
        pitfallNote:
          'Watch passive voice inside frustrated-plan clauses: "was to have been signed" requires both "have" and "been" before the past participle.',
      },
      {
        id: 'D',
        title: 'Inevitable Compulsion: can\'t help -ing, can\'t help but & cannot but',
        explanation: [
          'Three related idioms express inability to resist an impulse or conclusion, ordered along a clear register cline:',
          '1. "can\'t / couldn\'t help + -ing" (neutral/conversational: "I couldn\'t help smiling"). 2. "can\'t / couldn\'t help but + bare infinitive" (emphatic, slightly more rhetorical: "One can\'t help but admire her poise"). 3. "cannot / could not but + bare infinitive" (elevated academic or literary prose: "The committee cannot but endorse the findings").',
        ],
        examples: [
          {
            english: 'Observers cannot help but notice the stark discrepancy between the two audits.',
            wrong: 'Observers cannot help but noticing the stark discrepancy between the two audits.',
            note: '"But" here introduces a bare infinitive, never an "-ing" participle.',
          },
          {
            english: 'Given such compelling forensic evidence, the jury could not but return a guilty verdict.',
            note: '"Cannot/could not but + bare infinitive" omits "help" in high formal register.',
          },
        ],
        pitfallNote:
          'Never blend the patterns into *"can\'t help but admiring"* or *"cannot help to admire"*. Keep "help + -ing" distinct from "(help) but + bare infinitive".',
      },
    ],
    exerciseGroups: [
      {
        id: '19.1',
        type: 'multiple_choice',
        title: 'Nuanced Modality in Context',
        instructions: 'Choose the option that best preserves both grammatical accuracy and pragmatic nuance.',
        items: [
          {
            id: 'c2u1-1',
            prompt:
              'If the ferry has been cancelled for the rest of the evening, we {{blank}} book a room near the harbour.',
            options: ['may well', 'might just as well', 'were to have', 'cannot but'],
            acceptedAnswers: ['might just as well'],
            explanation:
              '"Might just as well" expresses pragmatic resignation when no better alternative remains. "May well" would oddly express probability rather than choosing a fallback plan.',
            studySectionRef: 'B',
          },
          {
            id: 'c2u1-2',
            prompt:
              'Despite our repeated warnings about condensation, he {{blank}} keep the conservatory windows tightly shut all winter.',
            options: ['used to', 'will', 'may well', 'was to'],
            acceptedAnswers: ['will'],
            explanation:
              'Uncontracted "will" expresses characteristic, slightly exasperating persistence in a present habit.',
            studySectionRef: 'A',
          },
          {
            id: 'c2u1-3',
            prompt:
              'The bilateral accord {{blank}} in Geneva last month, only for last-minute tariff disputes to derail the ceremony.',
            options: [
              'was to sign',
              'was to have been signed',
              'might well have signed',
              'would be signing',
            ],
            acceptedAnswers: ['was to have been signed'],
            explanation:
              '"Was to have been + past participle" expresses a formal scheduled passive event that failed to take place.',
            studySectionRef: 'C',
          },
          {
            id: 'c2u1-4',
            prompt:
              'Reading the leaked correspondence, any impartial historian {{blank}} conclude that the minister misled Parliament.',
            options: ['cannot but', "can't help noticing", 'might as well to', 'would rather not'],
            acceptedAnswers: ['cannot but'],
            explanation:
              '"Cannot but + bare infinitive" is the elevated formal expression for inescapable intellectual compulsion.',
            studySectionRef: 'D',
          },
        ],
      },
      {
        id: '19.2',
        type: 'gap_fill',
        title: 'Precision Modal & Aspectual Gap-Fill',
        instructions: 'Complete each sentence with an appropriate modal or aspectual phrase using the cue in brackets.',
        items: [
          {
            id: 'c2u1-5',
            prompt:
              'We tried warming the rusted padlock with a cloth, yet the mechanism simply {{blank}} budge.',
            hintWord: '(refusal / past)',
            acceptedAnswers: ["wouldn't", 'would not'],
            explanation:
              '"Wouldn\'t / would not" expresses stubborn inanimate refusal in past narrative.',
            studySectionRef: 'A',
          },
          {
            id: 'c2u1-6',
            prompt:
              'With sovereign yields climbing so rapidly, the central bank {{blank}} be forced into an emergency rate hike.',
            hintWord: '(strong probability / may)',
            acceptedAnswers: ['may well', 'might well'],
            explanation:
              '"May well" (or slightly softer "might well") conveys strong epistemic likelihood.',
            studySectionRef: 'B',
          },
          {
            id: 'c2u1-7',
            prompt:
              'The keynote address {{blank}} delivered by Professor Sato, had sudden illness not prevented her from flying.',
            hintWord: '(unfulfilled plan / passive)',
            acceptedAnswers: ['was to have been'],
            explanation:
              '"Was to have been + past participle" pairs naturally with an inverted conditional ("had... not prevented") to mark a cancelled arrangement.',
            studySectionRef: 'C',
          },
          {
            id: 'c2u1-8',
            prompt:
              'Watching the solo cellist hold the auditorium in rapt silence, one {{blank}} admire her sheer control.',
            hintWord: '(cannot / help / bare inf)',
            acceptedAnswers: ["can't help but", 'cannot help but'],
            explanation:
              '"Can\'t/cannot help but + bare infinitive" expresses irresistible admiration.',
            studySectionRef: 'D',
          },
        ],
      },
      {
        id: '19.3',
        type: 'error_correction',
        title: 'Spot Subtle Modal & Aspectual Errors',
        instructions:
          'Decide whether each sentence is correct ("OK") or contains a grammatical or register error. If erroneous, enter the corrected span or full corrected sentence.',
        items: [
          {
            id: 'c2u1-9',
            prompt: 'You may well question the timing of the announcement, yet the underlying data are sound.',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation:
              'Concessive "may well" is used accurately here to acknowledge a reasonable objection before introducing a contrast.',
            studySectionRef: 'B',
          },
          {
            id: 'c2u1-10',
            prompt: 'Visitors to the gallery cannot help but marvelling at the restored frescoes.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'cannot help but marvel',
              'cannot help marvelling',
              "can't help but marvel",
              'Visitors to the gallery cannot help but marvel at the restored frescoes.',
              'Visitors to the gallery cannot help marvelling at the restored frescoes.',
            ],
            explanation:
              '"Cannot help but" requires a bare infinitive ("marvel"), whereas "cannot help" without "but" takes an "-ing" form ("marvelling").',
            studySectionRef: 'D',
          },
          {
            id: 'c2u1-11',
            prompt: 'Before the war, my aunt would reside in a Georgian terrace overlooking the square.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'used to reside',
              'resided',
              'Before the war, my aunt used to reside in a Georgian terrace overlooking the square.',
              'Before the war, my aunt resided in a Georgian terrace overlooking the square.',
            ],
            explanation:
              'Habitual "would" cannot combine with stative verbs of residence or possession such as "reside"; use "used to reside" or the past simple.',
            studySectionRef: 'A',
          },
          {
            id: 'c2u1-12',
            prompt: 'The flagship bridge was to inaugurate in June, though structural cracks delayed the ceremony until autumn.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'was to have been inaugurated',
              'The flagship bridge was to have been inaugurated in June, though structural cracks delayed the ceremony until autumn.',
            ],
            explanation:
              'An unfulfilled passive arrangement requires the perfect passive infinitive "was to have been inaugurated" (not active "to inaugurate").',
            studySectionRef: 'C',
          },
        ],
      },
      {
        id: '19.4',
        type: 'key_word_transformation',
        title: 'Key Word Transformations',
        instructions:
          'Complete the second sentence so that it has a similar meaning to the first sentence, using 3 to 8 words including the word given.',
        items: [
          {
            id: 'c2u1-13',
            prompt: 'Everyone in the audience was irresistibly impressed by the pianist’s composure.',
            contextLeadIn: 'Nobody in the audience ',
            contextEnding: ' the pianist’s composure.',
            keyWord: 'HELP',
            minWords: 3,
            maxWords: 6,
            acceptedAnswers: [
              'could help but admire',
              'could help admiring',
              'could help but be impressed by',
            ],
            partialMatchClauses: [
              ['could help', 'could help but'],
              ['admire', 'admiring', 'be impressed by'],
            ],
            explanation:
              '"Nobody... could help (but) admire" or "could help admiring" transforms irresistible compulsion into idiomatic C2 modality.',
            studySectionRef: 'D',
          },
          {
            id: 'c2u1-14',
            prompt: 'Since no replacement parts can arrive before Monday, there is no point in staying at the workshop.',
            contextLeadIn: 'Since no replacement parts can arrive before Monday, we ',
            contextEnding: ' home.',
            keyWord: 'MIGHT',
            minWords: 4,
            maxWords: 6,
            acceptedAnswers: [
              'might just as well go',
              'might as well go',
              'might just as well head',
              'might as well head',
            ],
            partialMatchClauses: [
              ['might just as well', 'might as well'],
              ['as well go', 'as well head'],
            ],
            explanation:
              '"Might (just) as well" renders the idea of having no better practical option.',
            studySectionRef: 'B',
          },
          {
            id: 'c2u1-15',
            prompt: 'It is quite probable that the archivists overlooked a crucial ledger in the basement.',
            contextLeadIn: 'A crucial ledger in the basement ',
            contextEnding: ' by the archivists.',
            keyWord: 'WELL',
            minWords: 4,
            maxWords: 6,
            acceptedAnswers: ['may well have been overlooked', 'might well have been overlooked'],
            partialMatchClauses: [
              ['may well have', 'might well have'],
              ['been overlooked'],
            ],
            explanation:
              'Shifting to passive modal perfection ("may/might well have been overlooked") captures strong past probability.',
            studySectionRef: 'B',
          },
          {
            id: 'c2u1-16',
            prompt: 'The plan was to unveil the memorial in May, before budget cuts forced its cancellation.',
            contextLeadIn: 'The memorial ',
            contextEnding: ' in May, before budget cuts forced its cancellation.',
            keyWord: 'BEEN',
            minWords: 5,
            maxWords: 6,
            acceptedAnswers: ['was to have been unveiled'],
            partialMatchClauses: [['was to have been'], ['have been unveiled']],
            explanation:
              '"Was to have been unveiled" encodes an unfulfilled formal schedule in passive voice.',
            studySectionRef: 'C',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // UNIT 20: Ellipsis, Substitution & Discourse Cohesion
  // =========================================================================
  {
    id: 'c2-u02',
    unitNumber: 20,
    level: 'C2',
    category: 'Discourse Cohesion',
    title: 'Ellipsis, Substitution & Discourse Cohesion',
    subtitle:
      'Mastering verbal and clausal pro-forms (do so, if so/not, so it appears), neither/nor inversion, and auxiliary stranding',
    estimatedMinutes: 25,
    studySections: [
      {
        id: 'A',
        title: 'Verbal Substitution: do so vs do it vs do that',
        explanation: [
          'In formal academic and administrative prose, "do so" (inflected as "does so", "did so", "doing so") substitutes for an entire dynamic verb phrase together with its objects and adverbials ("Applicants wishing to appeal must do so within fourteen days").',
          'Crucially, "do so" requires an agentive, dynamic action; it cannot substitute for stative verbs ("resemble", "possess", "understand"). Meanwhile, "do it" refers specifically to a concrete task already framed as a unit, while "do that" conveys emphatic contrast or surprise.',
        ],
        examples: [
          {
            english: 'Anyone intending to withdraw from the module should do so before Friday noon.',
            note: 'Formal anaphoric substitution for "withdraw from the module".',
          },
          {
            english: 'Clara speaks fluent Mandarin, and her younger brother does too.',
            wrong: 'Clara speaks fluent Mandarin, and her younger brother does so too.',
            note: 'Stative/competence verbs allow bare auxiliary ellipsis ("does too"), not "do so".',
          },
        ],
        comparisonTable: {
          headers: ['Pro-Form', 'Grammatical Constraint & Register'],
          rows: [
            ['do so', 'Formal; replaces dynamic/agentive VP + complements; blocked for states'],
            ['do it', 'Neutral; treats a specific concrete act as an object'],
            ['do that', 'Spoken/emphatic; contrasts one deliberate action with another'],
            ['bare auxiliary (does too)', 'Works with both dynamic and stative verbs'],
          ],
        },
        pitfallNote:
          'Never attach "so" after a bare auxiliary when replacing a stative predicate (*"She resembles her mother, and her cousin does so too"* is ungrammatical).',
      },
      {
        id: 'B',
        title: 'Clausal Pro-Forms: if so / if not, so it appears, I hope not',
        explanation: [
          '"So" and "not" substitute for whole finite "that"-clauses following verbs of cognition, belief, and reporting ("believe", "expect", "fear", "guess", "hope", "imagine", "presume", "suppose", "suspect", "seem", "appear").',
          'In negative contexts, verbs fall into two strict groups: "hope" and "fear" only allow post-verbal "not" ("I hope not", NEVER *"I don\'t hope so"*), whereas "think", "believe", "expect", and "suppose" prefer auxiliary negation with "so" ("I don\'t think so") or formal "I believe/expect not". Fronted "So" without inversion confirms a preceding claim ("So it appears", "So I gather").',
        ],
        examples: [
          {
            english: 'Has the tribunal reached a verdict? I sincerely hope not, as new evidence just surfaced.',
            wrong: 'Has the tribunal reached a verdict? I sincerely don\'t hope so, as new evidence just surfaced.',
            note: '"Hope" and "fear" forbid negative-raising into *"don\'t hope so"*.',
          },
          {
            english: 'The CFO may resign ahead of the AGM; if so, an interim appointment will be announced.',
            note: '"If so" / "if not" compress whole conditional clauses cleanly.',
          },
          {
            english: '"The archive was relocated last spring." — "So it appears, though the catalogue was never updated."',
            note: 'Fronted "so" + subject + verb ("So it appears/seems") validates reported information.',
          },
        ],
        pitfallNote:
          'Distinguish non-inverted confirmatory "So it seems" (= it seems that way) from inverted additive "So does he" (= he does too). Also note that "know" and "be sure" cannot take clausal "so" (*"Yes, I know so"* -> *"Yes, I know"*).',
      },
      {
        id: 'C',
        title: 'Negative Cohesion & Post-Auxiliary Ellipsis',
        explanation: [
          'Linking two negative clauses formally relies on "neither" or "nor" triggering subject-auxiliary inversion ("The draft satisfied neither the union, nor did it appease shareholders"). Note that "nor" functions as a coordinator joining clauses, whereas "neither" more often opens an independent sentence or response.',
          'When omitting a repeated verb phrase after a modal or "to"-infinitive, retain the minimum auxiliary elements required whenever tense, aspect, or voice shifts—and NEVER omit "be" after "used to", "ought to", or modals ("She isn\'t as patient as she used to be").',
        ],
        examples: [
          {
            english: 'The committee did not endorse the amendment, nor did it propose an alternative.',
            note: 'Coordinating "nor" triggers obligatory subject-auxiliary inversion.',
          },
          {
            english: 'He hasn\'t apologised yet, though everyone agrees he ought to have.',
            note: 'Retain "have" after "ought to" because the implied action is perfective ("ought to have apologised").',
          },
          {
            english: 'Travel between the islands is far less arduous than it used to be.',
            wrong: 'Travel between the islands is far less arduous than it used to.',
            note: 'Copular "be" must remain stranded after "used to" when replacing a predicative adjective/noun.',
          },
        ],
        comparisonTable: {
          headers: ['Ellipsis Environment', 'Required Stranded Element'],
          rows: [
            ['Aspect shift after modal', 'Retain "have" ("She didn\'t call, though she should have.")'],
            ['Copular "be" antecedent', 'Retain "be" ("He is wealthier than he used to be.")'],
            ['Passive shift', 'Retain "be" / "have been" ("It wasn\'t signed, though it ought to have been.")'],
            ['Cataphoric / stranded infinitive', 'Retain "to" ("I tried to warn them, or at least I tried to.")'],
          ],
        },
        pitfallNote:
          'When an ellipsis clause switches from active to passive or simple to perfect, dropping "be" or "have" creates a jarringly incomplete verb phrase.',
      },
    ],
    exerciseGroups: [
      {
        id: '20.1',
        type: 'gap_fill',
        title: 'Cohesive Pro-Forms & Ellipsis',
        instructions: 'Fill each blank with the exact cohesive phrase or stranded auxiliary structure prompted.',
        items: [
          {
            id: 'c2u2-1',
            prompt:
              'Delegates wishing to submit a dissenting memorandum may {{blank}} before the plenary reconvenes.',
            hintWord: '(formal verbal substitution)',
            acceptedAnswers: ['do so'],
            explanation:
              '"Do so" cleanly substitutes for the agentive verb phrase "submit a dissenting memorandum".',
            studySectionRef: 'A',
          },
          {
            id: 'c2u2-2',
            prompt:
              'Please verify whether the customs waiver has cleared; {{blank}}, we shall have to reroute the shipment.',
            hintWord: '(negative conditional pro-form)',
            acceptedAnswers: ['if not'],
            explanation:
              '"If not" compresses the negative conditional "if the customs waiver has not cleared".',
            studySectionRef: 'B',
          },
          {
            id: 'c2u2-3',
            prompt:
              '"I gather the board quietly shelved the merger talks." — "{{blank}}, although no press release was issued."',
            hintWord: '(confirmatory / appear)',
            acceptedAnswers: ['So it appears', 'so it appears', 'So it seems', 'so it seems'],
            explanation:
              '"So it appears" (non-inverted) confirms the accuracy of the preceding statement.',
            studySectionRef: 'B',
          },
          {
            id: 'c2u2-4',
            prompt:
              'Public trust in municipal institutions is scarcely as resilient today as it {{blank}}.',
            hintWord: '(past state / used)',
            acceptedAnswers: ['used to be'],
            explanation:
              'Because the antecedent predicate is copular ("is... resilient"), "be" cannot be dropped after "used to".',
            studySectionRef: 'C',
          },
        ],
      },
      {
        id: '20.2',
        type: 'multiple_choice',
        title: 'Discourse Cohesion Precision',
        instructions: 'Select the grammatically and stylistically appropriate continuation.',
        items: [
          {
            id: 'c2u2-5',
            prompt:
              '"Could the freezing weather disrupt next week\'s rail timetable?" — "{{blank}}, because half the fleet already needs repairs."',
            options: ["I don't hope so", 'I fear so', 'I know so', 'I am sure so'],
            acceptedAnswers: ['I fear so'],
            explanation:
              '"Fear" accepts clausal "so" ("I fear so"), whereas "hope" forbids *"don\'t hope so"*, and "know" / "be sure" cannot take clausal "so".',
            studySectionRef: 'B',
          },
          {
            id: 'c2u2-6',
            prompt:
              'The manuscript exhibits striking baroque syntax, and the accompanying letters {{blank}}.',
            options: ['do so as well', 'do too', 'so do', 'did it as well'],
            acceptedAnswers: ['do too'],
            explanation:
              '"Exhibit" here is stative rather than agentive, ruling out "do so"; bare auxiliary + "too" ("do too") is required.',
            studySectionRef: 'A',
          },
          {
            id: 'c2u2-7',
            prompt:
              'The toxic waste had still not been neutralised by midnight, though by statute it {{blank}}.',
            options: ['ought to', 'ought to have', 'ought to have been', 'should have had'],
            acceptedAnswers: ['ought to have been'],
            explanation:
              'Matching the past perfect passive antecedent ("had... been neutralised") requires stranding "have been" after "ought to".',
            studySectionRef: 'C',
          },
          {
            id: 'c2u2-8',
            prompt:
              'The revised statute makes no allowance for seasonal workers, {{blank}} any transitional relief.',
            options: ['nor does it offer', 'neither it offers', 'nor it does offer', 'so neither offers'],
            acceptedAnswers: ['nor does it offer'],
            explanation:
              'Coordinating "nor" links two finite clauses and demands subject-auxiliary inversion ("nor does it offer").',
            studySectionRef: 'C',
          },
        ],
      },
      {
        id: '20.3',
        type: 'error_correction',
        title: 'Diagnosing Faulty Ellipsis & Substitution',
        instructions:
          'Write "OK" if the sentence is completely accurate, or supply the corrected phrase / full sentence.',
        items: [
          {
            id: 'c2u2-9',
            prompt: 'She insisted that she had never intended to mislead the panel, nor had she any reason to.',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation:
              'Both the inverted "nor had she" clause and stranded infinitive marker "to" (for "to mislead the panel") are textbook C2 ellipsis.',
            studySectionRef: 'C',
          },
          {
            id: 'c2u2-10',
            prompt: 'Professor Vance possesses an encyclopaedic grasp of Byzantine law, and her protégé does so too.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'does too',
              'does as well',
              'Professor Vance possesses an encyclopaedic grasp of Byzantine law, and her protégé does too.',
              'Professor Vance possesses an encyclopaedic grasp of Byzantine law, and her protégé does as well.',
            ],
            explanation:
              '"Possess" is a stative verb and cannot be replaced by "do so"; omit "so" to leave bare auxiliary ellipsis ("does too").',
            studySectionRef: 'A',
          },
          {
            id: 'c2u2-11',
            prompt: 'Will the regional hospital have to close its maternity ward? I really don\'t hope so.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'I really hope not',
              'hope not',
              'Will the regional hospital have to close its maternity ward? I really hope not.',
            ],
            explanation:
              '"Hope" cannot undergo negative raising into *"don\'t hope so"*; the only idiomatic negative pro-form is "I (really) hope not".',
            studySectionRef: 'B',
          },
          {
            id: 'c2u2-12',
            prompt: 'Artisanal sourdough is nowhere near as inexpensive in the city centre as it used to.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'as it used to be',
              'used to be',
              'Artisanal sourdough is nowhere near as inexpensive in the city centre as it used to be.',
            ],
            explanation:
              'Copular "be" must be retained after "used to" when the omitted complement is an adjective ("inexpensive").',
            studySectionRef: 'C',
          },
        ],
      },
      {
        id: '20.4',
        type: 'key_word_transformation',
        title: 'Cohesion & Ellipsis Transformations',
        instructions:
          'Rewrite the second sentence using 3 to 7 words, including the exact key word.',
        items: [
          {
            id: 'c2u2-13',
            prompt: 'If you wish to contest the penalty, you are required to submit an appeal in writing within ten days.',
            contextLeadIn: 'Anyone wishing to contest the penalty ',
            contextEnding: ' within ten days.',
            keyWord: 'SO',
            minWords: 4,
            maxWords: 5,
            acceptedAnswers: ['must do so in writing', 'should do so in writing', 'is required to do so'],
            partialMatchClauses: [
              ['must do so', 'should do so', 'is required to'],
              ['in writing', 'to do so'],
            ],
            explanation:
              'Verbal pro-form "do so" replaces "submit an appeal" concisely inside the modal or passive obligation frame.',
            studySectionRef: 'A',
          },
          {
            id: 'c2u2-14',
            prompt: 'The coalition did not secure a majority, and it failed to win over undecided voters as well.',
            contextLeadIn: 'The coalition did not secure a majority, ',
            contextEnding: ' undecided voters.',
            keyWord: 'NOR',
            minWords: 5,
            maxWords: 7,
            acceptedAnswers: ['nor did it win over', 'nor could it win over'],
            partialMatchClauses: [['nor did it', 'nor could it'], ['win over']],
            explanation:
              'Negative clause coordination with "nor" triggers obligatory auxiliary inversion ("nor did it win over").',
            studySectionRef: 'C',
          },
          {
            id: 'c2u2-15',
            prompt: 'It seems from the leaked minutes that the ministry quietly withdrew the proposal.',
            contextLeadIn: 'The ministry quietly withdrew the proposal—',
            contextEnding: ' from the leaked minutes.',
            keyWord: 'APPEARS',
            minWords: 3,
            maxWords: 5,
            acceptedAnswers: ['so it appears', 'at least so it appears'],
            partialMatchClauses: [
              ['so it', 'at least so'],
              ['it appears'],
            ],
            explanation:
              'Fronted non-inverted "so it appears" validates the preceding statement without repeating the full clause.',
            studySectionRef: 'B',
          },
          {
            id: 'c2u2-16',
            prompt: 'I had no wish to embarrass my colleague, yet it seems I accidentally embarrassed her.',
            contextLeadIn: 'I had no wish to embarrass my colleague, yet I seem ',
            contextEnding: '.',
            keyWord: 'TO',
            minWords: 3,
            maxWords: 5,
            acceptedAnswers: ['to have done so', 'to have done'],
            partialMatchClauses: [['to have'], ['done so', 'have done']],
            explanation:
              '"To have done (so)" combines perfect infinitive stranding with verbal substitution to avoid repeating "embarrassed her".',
            studySectionRef: 'C',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // UNIT 21: Nominalisation & High-Register Restructuring
  // =========================================================================
  {
    id: 'c2-u03',
    unitNumber: 21,
    level: 'C2',
    category: 'Register & Nominalisation',
    title: 'Nominalisation & High-Register Restructuring',
    subtitle:
      'Compressing clauses into dense noun phrases, causal/temporal prepositional frames, and fronted negative inversion',
    estimatedMinutes: 25,
    studySections: [
      {
        id: 'A',
        title: 'Clausal-to-Nominal Packing & Deverbal Abstract Nouns',
        explanation: [
          'Academic, legal, and policy prose achieves conciseness and detachment by packing finite clauses (verb + subject + adverb) into nominalised noun phrases (determiner + adjective + abstract noun + "of"-phrase). For instance, "Because urban populations grew rapidly, infrastructure was strained" condenses into "The rapid proliferation of urban populations placed severe strain on infrastructure."',
          'Mastering nominalisation also demands precision with dependent prepositions ("reluctance to + inf", "complacency about/over", "discrepancy between", "exposure to") and light verbs ("give rise to", "trigger", "forestall", "precipitate").',
        ],
        examples: [
          {
            english: 'The board\'s reluctance to disclose the audit triggered immediate market volatility.',
            note: 'Replaces "Because the board was reluctant to disclose the audit, markets immediately became volatile."',
          },
          {
            english: 'There remains widespread complacency about the fragility of global supply chains.',
            wrong: 'There remains widespread complacency of how fragile global supply chains are.',
            note: 'Use the collocating preposition "about/over", not *"of"*, after "complacency".',
          },
        ],
        comparisonTable: {
          headers: ['Clausal Expression', 'Nominalised C2 Equivalent'],
          rows: [
            ['Because they failed to comply...', 'Owing to their failure to comply / non-compliance...'],
            ['When interest rates rose sharply...', 'Following a sharp surge in interest rates...'],
            ['Although the public was sceptical...', 'Despite widespread public scepticism...'],
            ['How quickly the glacier is retreating...', 'The accelerating pace of glacial retreat...'],
          ],
        },
        pitfallNote:
          'When transforming a transitive verb into a noun, never drop the required preposition or retain verbal syntax (*"The committee emphasised on transparency"* -> *"The committee placed emphasis on transparency"*).',
      },
      {
        id: 'B',
        title: 'Formal Causal & Consequential Prepositional Frames',
        explanation: [
          'Nominalised clauses frequently act as complements to high-register complex prepositions. Each carries a distinct semantic boundary:',
          '"By virtue of" means "by reason of an inherent quality, legal status, or mechanism" ("By virtue of her seniority, she chaired the panel"). "In the wake of" denotes immediate aftermath following a disruptive or transformative event ("In the wake of the banking crisis..."). "For want of" indicates failure or substitution caused by the absence of something needed ("For want of a better term...").',
        ],
        examples: [
          {
            english: 'By virtue of its deep-water port, the city became a vital maritime hub.',
            wrong: 'By virtue of the torrential rain, the outdoor concert was abandoned.',
            note: '"By virtue of" suits enabling attributes or entitlements, not adverse accidents (where "owing to" or "on account of" fits).',
          },
          {
            english: 'Strict new liquidity rules were enacted in the wake of the 2008 collapse.',
            note: '"In the wake of" evokes consequences trailing directly behind a major event.',
          },
          {
            english: 'The inquiry stalled for want of corroborating documentary evidence.',
            note: '"For want of" = due to a lack of.',
          },
        ],
        pitfallNote:
          'Do not confuse "in the light of" (= considering new facts) with "in the wake of" (= immediately following an impactful event).',
      },
      {
        id: 'C',
        title: 'Fronted Negative & Restrictive Inversion',
        explanation: [
          'Fronting negative or restrictive adverbials lends authoritative emphasis to high-register directives and arguments, requiring subject-auxiliary inversion: "On no account must confidential files leave the building", "Under no circumstances are interns permitted to authorise transfers."',
          'With "Only when", "Only after", "Only if", and "Not until", inversion does NOT occur inside the fronted subordinate clause—it is delayed until the main clause ("Only when the smoke had cleared did rescuers enter the tunnel").',
        ],
        examples: [
          {
            english: 'On no account should unverified figures be cited in the parliamentary briefing.',
            wrong: 'On no account unverified figures should be cited in the parliamentary briefing.',
            note: 'Obligatory inversion ("should unverified figures be") after fronted "On no account".',
          },
          {
            english: 'Only after the final audit was published did investors grasp the scale of the deficit.',
            wrong: 'Only after was the final audit published did investors grasp the scale of the deficit.',
            note: 'Never invert the subordinate time clause; invert only the main clause ("did investors grasp").',
          },
        ],
        comparisonTable: {
          headers: ['Fronted Restrictive / Negative Phrase', 'Clause Inversion Position'],
          rows: [
            ['On no account / Under no circumstances', 'Immediate inversion ("On no account must you...")'],
            ['Not for one moment / Little / Seldom', 'Immediate inversion ("Little did they suspect...")'],
            ['Only by + -ing / Only through + NP', 'Inversion in main clause ("Only by collaborating can we...")'],
            ['Only when / Not until + clause', 'Delayed inversion in main clause only'],
          ],
        },
        pitfallNote:
          'Remember that when no auxiliary exists in the affirmative main clause (simple present or past), you must insert "do/does/did" before the subject upon inversion.',
      },
    ],
    exerciseGroups: [
      {
        id: '21.1',
        type: 'word_formation',
        title: 'Nominalisation Word Formation',
        instructions: 'Transform the uppercase stem into an abstract noun that fits the high-register context.',
        items: [
          {
            id: 'c2u3-1',
            prompt:
              'The ministry\'s glaring {{blank}} to release the environmental impact study fuelled public suspicion.',
            rootWord: 'RELUCTANT',
            acceptedAnswers: ['reluctance'],
            explanation:
              'Adjective "reluctant" nominalises to "reluctance" + "to"-infinitive.',
            studySectionRef: 'A',
          },
          {
            id: 'c2u3-2',
            prompt:
              'Regulators have struggled to contain the rapid {{blank}} of unregulated digital lending platforms.',
            rootWord: 'PROLIFERATE',
            acceptedAnswers: ['proliferation'],
            explanation:
              'Verb "proliferate" nominalises to "proliferation" (= rapid multiplication/spread).',
            studySectionRef: 'A',
          },
          {
            id: 'c2u3-3',
            prompt:
              'Years of uninterrupted market dominance bred a dangerous {{blank}} among senior executives.',
            rootWord: 'COMPLACENT',
            acceptedAnswers: ['complacency'],
            explanation:
              'Adjective "complacent" forms the abstract noun "complacency".',
            studySectionRef: 'A',
          },
          {
            id: 'c2u3-4',
            prompt:
              'Full {{blank}} of potential conflicts of interest is mandatory prior to joining the advisory board.',
            rootWord: 'DISCLOSE',
            acceptedAnswers: ['disclosure'],
            explanation:
              'Verb "disclose" nominalises to "disclosure" (= formal revelation).',
            studySectionRef: 'A',
          },
        ],
      },
      {
        id: '21.2',
        type: 'gap_fill',
        title: 'Prepositional Frames & Fronted Inversion',
        instructions: 'Complete each sentence with the exact formal prepositional phrase or restrictive opener.',
        items: [
          {
            id: 'c2u3-5',
            prompt:
              '{{blank}} her diplomatic passport, the envoy was exempt from routine customs inspection.',
            hintWord: '(inherent status / virtue)',
            acceptedAnswers: ['By virtue of'],
            explanation:
              '"By virtue of" introduces an authoritative status or qualifying attribute.',
            studySectionRef: 'B',
          },
          {
            id: 'c2u3-6',
            prompt:
              'Emergency coastal barriers were commissioned {{blank}} the catastrophic 2019 storm surge.',
            hintWord: '(aftermath / wake)',
            acceptedAnswers: ['in the wake of'],
            explanation:
              '"In the wake of" describes policy or action triggered immediately after a major disruptive event.',
            studySectionRef: 'B',
          },
          {
            id: 'c2u3-7',
            prompt:
              '{{blank}} must laboratory staff disable the ventilation alarm during overnight runs.',
            hintWord: '(prohibition / account)',
            acceptedAnswers: ['On no account'],
            explanation:
              '"On no account" matches the inverted modal prohibition "must laboratory staff".',
            studySectionRef: 'C',
          },
          {
            id: 'c2u3-8',
            prompt:
              'Several promising regional lines were abandoned {{blank}} adequate capital investment.',
            hintWord: '(lack / want)',
            acceptedAnswers: ['for want of'],
            explanation:
              '"For want of" is a concise formal expression meaning "due to a lack of".',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '21.3',
        type: 'error_correction',
        title: 'Register & Inversion Error Check',
        instructions: 'Enter "OK" if the sentence is accurate, or provide the corrected phrase / sentence.',
        items: [
          {
            id: 'c2u3-9',
            prompt: 'Only by pooling regional research budgets can universities sustain particle physics facilities.',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation:
              'Fronted "Only by + -ing" properly triggers subject-modal inversion ("can universities sustain") in the main clause.',
            studySectionRef: 'C',
          },
          {
            id: 'c2u3-10',
            prompt: 'Only when did the independent tribunal convene could witnesses testify without fear of reprisal.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'Only when the independent tribunal convened',
              'when the independent tribunal convened',
              'Only when the independent tribunal convened could witnesses testify without fear of reprisal.',
            ],
            explanation:
              'With "Only when", inversion belongs exclusively to the main clause ("could witnesses testify"), not inside the subordinate clause.',
            studySectionRef: 'C',
          },
          {
            id: 'c2u3-11',
            prompt: 'On no account confidential correspondence should be transmitted over unsecured public networks.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'should confidential correspondence be transmitted',
              'On no account should confidential correspondence be transmitted over unsecured public networks.',
            ],
            explanation:
              'Fronted "On no account" requires inverting the modal "should" before the subject "confidential correspondence".',
            studySectionRef: 'C',
          },
          {
            id: 'c2u3-12',
            prompt: 'By virtue of the unexpected power outage, the symposium had to be adjourned prematurely.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'Owing to',
              'On account of',
              'Due to',
              'As a result of',
              'Owing to the unexpected power outage, the symposium had to be adjourned prematurely.',
              'On account of the unexpected power outage, the symposium had to be adjourned prematurely.',
            ],
            explanation:
              '"By virtue of" expresses an enabling power, right, or merit—never an accidental disruption like a power outage. Use "Owing to" or "On account of".',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '21.4',
        type: 'key_word_transformation',
        title: 'High-Register Restructuring',
        instructions:
          'Complete the second sentence using 3 to 8 words, including the exact key word.',
        items: [
          {
            id: 'c2u3-13',
            prompt: 'She sits on the ethics committee simply because she holds the post of Senior Fellow.',
            contextLeadIn: 'She sits on the ethics committee ',
            contextEnding: ' of Senior Fellow.',
            keyWord: 'VIRTUE',
            minWords: 4,
            maxWords: 6,
            acceptedAnswers: ['simply by virtue of her post', 'by virtue of her post'],
            partialMatchClauses: [
              ['by virtue of', 'simply by virtue'],
              ['of her post'],
            ],
            explanation:
              '"By virtue of her post" nominalises "because she holds the post" cleanly.',
            studySectionRef: 'B',
          },
          {
            id: 'c2u3-14',
            prompt: 'Immediately after the factory closed, unemployment in the valley rose sharply.',
            contextLeadIn: 'There was a sharp rise in unemployment in the valley ',
            contextEnding: ' of the factory.',
            keyWord: 'WAKE',
            minWords: 5,
            maxWords: 6,
            acceptedAnswers: ['in the wake of the closure', 'in the wake of the closing'],
            partialMatchClauses: [['in the wake of'], ['of the closure', 'of the closing']],
            explanation:
              'Combines nominalisation ("the closure") with the aftermath frame "in the wake of".',
            studySectionRef: 'B',
          },
          {
            id: 'c2u3-15',
            prompt: 'Under no circumstances must you divulge the source’s name to journalists.',
            contextLeadIn: 'On ',
            contextEnding: ' divulge the source’s name to journalists.',
            keyWord: 'ACCOUNT',
            minWords: 4,
            maxWords: 6,
            acceptedAnswers: ['no account must you', 'no account should you'],
            partialMatchClauses: [['no account'], ['must you', 'should you']],
            explanation:
              '"On no account" triggers obligatory inversion ("must you" / "should you").',
            studySectionRef: 'C',
          },
          {
            id: 'c2u3-16',
            prompt: 'Engineers could not inspect the foundations until the floodwaters receded.',
            contextLeadIn: '',
            contextEnding: ' inspect the foundations.',
            keyWord: 'ONLY',
            minWords: 6,
            maxWords: 8,
            acceptedAnswers: [
              'Only when the floodwaters receded could engineers',
              'Only after the floodwaters receded could engineers',
            ],
            partialMatchClauses: [
              ['Only when the floodwaters receded', 'Only after the floodwaters receded'],
              ['could engineers'],
            ],
            explanation:
              'Fronted "Only when/after + subordinate clause" delays subject-modal inversion ("could engineers") until the main clause.',
            studySectionRef: 'C',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // UNIT 22: Proficiency Key Word Transformations
  // =========================================================================
  {
    id: 'c2-u04',
    unitNumber: 22,
    level: 'C2',
    category: 'CPE Transformations',
    title: 'Proficiency Key Word Transformations',
    subtitle:
      'Executing multi-shift CPE Part 4 rewrites combining idioms, inversion, voice shifts, and prepositional collocations in 3–8 words',
    estimatedMinutes: 30,
    studySections: [
      {
        id: 'A',
        title: 'Multi-Shift Strategy in CPE Key Word Transformations',
        explanation: [
          'Unlike B2 or C1 transformations that typically test a single grammatical rule, C2 Proficiency Part 4 items require two or three simultaneous structural shifts within a strict 3–8 word ceiling. You may need to convert an active clause into an inverted negative structure while swapping an informal verb for a nominal idiom.',
          'Always verify Cambridge word-count rules: "can\'t" and "cannot" count as 1 word; every other contraction ("didn\'t", "hadn\'t", "it\'s") counts as 2 words; hyphenated compounds ("well-known") count as 1 word. Never inflect or alter the uppercase key word.',
        ],
        examples: [
          {
            english: 'She had no idea how fiercely the press would scrutinise her speech. -> Little did she realise how fiercely the press would scrutinise her speech.',
            note: 'Combines lexical shift ("had no idea" -> "realise") with negative inversion ("Little did she").',
          },
          {
            english: 'Under no circumstances are trainees to alter the audit log.',
            wrong: 'Under any circumstances trainees are not to alter the audit log.',
            note: 'Fronted negative polarity drives both inversion and lexical cohesion.',
          },
        ],
        comparisonTable: {
          headers: ['Prompt Trigger', 'Typical Multi-Shift C2 Target'],
          rows: [
            ['"had no idea / didn\'t suspect"', 'Little did [S] + realise / know / suspect'],
            ['"so intense was..." / "such was..."', 'Fronted adjective/noun + inverted "be"'],
            ['"people say that he stole..."', 'Passive reporting + perfect infinitive ("is alleged to have stolen")'],
            ['"didn\'t agree with / objected to"', 'Idiomatic NP + preposition ("took issue with")'],
          ],
        },
        pitfallNote:
          'Half the marks in Cambridge Part 4 come from each half of the transformation. Even if one half feels uncertain, lock in the exact dependent preposition or inverted auxiliary on the other half.',
      },
      {
        id: 'B',
        title: 'Idiomatic Verb & Noun Collocations Under Transformation',
        explanation: [
          'C2 transformations frequently hinge on high-register idiomatic collocations whose prepositions cannot be guessed from literal meaning: "take issue with" (= disagree strongly with), "be at a loss (to explain)" (= completely unable), "stand little/no chance of + -ing" (= be unlikely to), "make allowances for" (= take mitigating circumstances into account), and "pay heed to" (= listen carefully to).',
        ],
        examples: [
          {
            english: 'Several economists took issue with the treasury’s optimistic growth forecast.',
            wrong: 'Several economists took issue against the treasury’s optimistic growth forecast.',
            note: '"Take issue" always collocates with "with".',
          },
          {
            english: 'Inspectors were at a loss to account for the sudden drop in pressure.',
            note: '"At a loss to + infinitive" replaces "completely unable to".',
          },
        ],
        pitfallNote:
          'Pay close attention to whether an idiom governs an "-ing" form ("stand a chance of winning") or a "to"-infinitive ("be at a loss to explain").',
      },
      {
        id: 'C',
        title: 'Voice Shifts, Causatives & Past-Time Conditionals',
        explanation: [
          'Passive reporting verbs ("is rumoured", "is alleged", "is thought") pair with perfect infinitives ("to have been + -ed") whenever the reported event predates the reporting verb. Causative "have/get + object + past participle" shifts adverse events ("His visa was revoked" -> "He had his visa revoked") or commissioned services.',
          'Inverted third conditionals ("Had it not been for + NP") and overdue-action structures ("It is high time + subject + past simple") remain perennial CPE staples.',
        ],
        examples: [
          {
            english: 'The manuscript is rumoured to have been smuggled out of the monastery in 1912.',
            note: 'Present passive reporting ("is rumoured") + past passive infinitive ("to have been smuggled").',
          },
          {
            english: 'Had it not been for the pilot’s swift reaction, the landing would have failed.',
            wrong: 'Hadn\'t it been for the pilot’s swift reaction, the landing would have failed.',
            note: 'Formal inverted conditionals never contract "not" onto the fronted auxiliary (*"Hadn\'t it been"* is wrong; write "Had it not been").',
          },
        ],
        comparisonTable: {
          headers: ['Structural Shift', 'Exact Grammar Pattern'],
          rows: [
            ['Passive reporting (past event)', 'S + is/was [rumoured/alleged] + to have (been) + V3'],
            ['Adverse causative', 'S + had + [NP] + V3 ("had her appeal rejected")'],
            ['Inverted conditional', 'Had + S + not + been + for + NP (never "Hadn\'t + S")'],
            ['Overdue urgency', 'It is high time + S + past simple'],
          ],
        },
        pitfallNote:
          'In inverted conditionals, never contract "not" before the subject: *"Hadn\'t it been for..."* is strictly ungrammatical; always use *"Had it not been for..."*.',
      },
    ],
    exerciseGroups: [
      {
        id: '22.1',
        type: 'key_word_transformation',
        title: 'Inversion, Clefts & Negative Framing',
        instructions:
          'Complete the second sentence using 3 to 8 words, including the exact key word.',
        items: [
          {
            id: 'c2u4-1',
            prompt: 'Passengers must never open the emergency exit while the carriage is in motion.',
            contextLeadIn: 'Under ',
            contextEnding: ' open the emergency exit while the carriage is in motion.',
            keyWord: 'CIRCUMSTANCES',
            minWords: 4,
            maxWords: 6,
            acceptedAnswers: [
              'no circumstances must passengers',
              'no circumstances should passengers',
              'no circumstances are passengers to',
            ],
            partialMatchClauses: [
              ['no circumstances'],
              ['must passengers', 'should passengers', 'passengers to'],
            ],
            explanation:
              '"Under no circumstances" triggers immediate inversion ("must/should passengers" or "are passengers to").',
            studySectionRef: 'A',
          },
          {
            id: 'c2u4-2',
            prompt: 'The curator did not suspect at all that the painting was a nineteenth-century forgery.',
            contextLeadIn: '',
            contextEnding: ' that the painting was a nineteenth-century forgery.',
            keyWord: 'LITTLE',
            minWords: 4,
            maxWords: 6,
            acceptedAnswers: ['Little did the curator suspect', 'Little did the curator realise'],
            partialMatchClauses: [
              ['Little did'],
              ['curator suspect', 'curator realise'],
            ],
            explanation:
              'Fronted "Little" (= not at all) requires "did" inversion with a bare infinitive ("suspect").',
            studySectionRef: 'A',
          },
          {
            id: 'c2u4-3',
            prompt: 'The blizzard grew so fierce that mountain rescue teams had to suspend the search.',
            contextLeadIn: '',
            contextEnding: ' of the blizzard that mountain rescue teams had to suspend the search.',
            keyWord: 'SUCH',
            minWords: 4,
            maxWords: 5,
            acceptedAnswers: ['Such was the ferocity', 'Such was the intensity'],
            partialMatchClauses: [['Such was'], ['the ferocity', 'the intensity']],
            explanation:
              'Fronting "Such was + nominalised noun phrase" replaces "so fierce" while triggering inversion.',
            studySectionRef: 'A',
          },
          {
            id: 'c2u4-4',
            prompt: 'The witness refused to testify solely because she feared retaliation.',
            contextLeadIn: 'It was ',
            contextEnding: ' that the witness refused to testify.',
            keyWord: 'OUT',
            minWords: 4,
            maxWords: 6,
            acceptedAnswers: ['solely out of fear', 'only out of fear', 'purely out of fear'],
            partialMatchClauses: [
              ['solely out', 'only out', 'purely out'],
              ['of fear'],
            ],
            explanation:
              'Cleft framing ("It was solely out of fear that...") combines causal prepositional idiom "out of fear" with focus.',
            studySectionRef: 'A',
          },
        ],
      },
      {
        id: '22.2',
        type: 'key_word_transformation',
        title: 'Voice Shifts, Causatives & Conditionals',
        instructions:
          'Complete the second sentence using 3 to 8 words, including the exact key word.',
        items: [
          {
            id: 'c2u4-5',
            prompt: 'People say that the financier transferred the assets offshore months before the collapse.',
            contextLeadIn: 'The financier ',
            contextEnding: ' the assets offshore months before the collapse.',
            keyWord: 'RUMOURED',
            minWords: 5,
            maxWords: 6,
            acceptedAnswers: ['is rumoured to have transferred'],
            partialMatchClauses: [['is rumoured to'], ['have transferred']],
            explanation:
              'Present passive reporting ("is rumoured") + perfect active infinitive ("to have transferred") captures the earlier transfer.',
            studySectionRef: 'C',
          },
          {
            id: 'c2u4-6',
            prompt: 'If the coastguard had not intervened promptly, the trawler would certainly have capsized.',
            contextLeadIn: '',
            contextEnding: ' the coastguard’s prompt intervention, the trawler would certainly have capsized.',
            keyWord: 'BEEN',
            minWords: 5,
            maxWords: 5,
            acceptedAnswers: ['Had it not been for'],
            partialMatchClauses: [['Had it not'], ['not been for']],
            explanation:
              'Inverted third conditional without "if": "Had it not been for" (never "Hadn\'t it been for") + nominalised NP.',
            studySectionRef: 'C',
          },
          {
            id: 'c2u4-7',
            prompt: 'Someone broke into the journalist’s flat and stole her encrypted drive.',
            contextLeadIn: 'The journalist ',
            contextEnding: ' and her encrypted drive stolen.',
            keyWord: 'HAD',
            minWords: 4,
            maxWords: 5,
            acceptedAnswers: ['had her flat broken into'],
            partialMatchClauses: [['had her flat'], ['broken into']],
            explanation:
              'Adverse causative "had + object + past participle" retains the prepositional particle "into" ("broken into").',
            studySectionRef: 'C',
          },
          {
            id: 'c2u4-8',
            prompt: 'The municipality ought to have repaired the viaduct long ago.',
            contextLeadIn: 'It is high ',
            contextEnding: ' the viaduct.',
            keyWord: 'TIME',
            minWords: 4,
            maxWords: 5,
            acceptedAnswers: ['time the municipality repaired'],
            partialMatchClauses: [['time the municipality'], ['municipality repaired']],
            explanation:
              '"It is high time + subject + past simple" expresses overdue urgency (note "time" is the key word inside the answer).',
            studySectionRef: 'C',
          },
        ],
      },
      {
        id: '22.3',
        type: 'multiple_choice',
        title: 'Idiomatic Prepositions & Register Precision',
        instructions: 'Choose the only option that accurately completes the C2 idiomatic transformation.',
        items: [
          {
            id: 'c2u4-9',
            prompt:
              'Several senior reviewers took strong {{blank}} the methodology section of the paper.',
            options: ['issue with', 'issue against', 'exception over', 'dispute to'],
            acceptedAnswers: ['issue with'],
            explanation:
              '"Take issue with" is the fixed C2 collocation meaning "object strongly to / challenge".',
            studySectionRef: 'B',
          },
          {
            id: 'c2u4-10',
            prompt:
              'Even the chief engineer was {{blank}} account for the sudden loss of telemetry.',
            options: ['in a loss to', 'at a loss to', 'at loss for', 'on a loss of'],
            acceptedAnswers: ['at a loss to'],
            explanation:
              '"Be at a loss to + infinitive" means "be completely unable to explain/understand".',
            studySectionRef: 'B',
          },
          {
            id: 'c2u4-11',
            prompt:
              'Given her late entry into the race, analysts believe she stands very little chance {{blank}} the incumbent.',
            options: ['to unseat', 'in unseating', 'of unseating', 'for unseating'],
            acceptedAnswers: ['of unseating'],
            explanation:
              '"Stand a / little / no chance" invariably governs "of + -ing".',
            studySectionRef: 'B',
          },
          {
            id: 'c2u4-12',
            prompt:
              'Had the contractor {{blank}} the warning signs on the eastern embankment, the landslide might have been averted.',
            options: ['paid heed to', 'given heed on', 'taken heed at', 'kept heed of'],
            acceptedAnswers: ['paid heed to'],
            explanation:
              '"Pay heed to" (= pay careful attention to) is the exact idiomatic collocation.',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '22.4',
        type: 'key_word_transformation',
        title: 'Multi-Shift CPE Synthesis',
        instructions:
          'Complete the second sentence using 3 to 8 words, including the exact key word.',
        items: [
          {
            id: 'c2u4-13',
            prompt: 'Two members of the panel disagreed sharply with the chair’s interpretation of the clause.',
            contextLeadIn: 'Two members of the panel ',
            contextEnding: ' the chair’s interpretation of the clause.',
            keyWord: 'ISSUE',
            minWords: 3,
            maxWords: 5,
            acceptedAnswers: ['took sharp issue with', 'took issue with'],
            partialMatchClauses: [
              ['took sharp issue', 'took issue'],
              ['issue with'],
            ],
            explanation:
              '"Take (sharp) issue with" transforms "disagree (sharply) with" into an idiomatic C2 collocation.',
            studySectionRef: 'B',
          },
          {
            id: 'c2u4-14',
            prompt: 'Nobody in the department could explain why the archive server had crashed.',
            contextLeadIn: 'Everyone in the department was ',
            contextEnding: ' the archive server crash.',
            keyWord: 'LOSS',
            minWords: 5,
            maxWords: 6,
            acceptedAnswers: [
              'at a loss to explain',
              'at a loss to account for',
            ],
            partialMatchClauses: [
              ['at a loss to'],
              ['to explain', 'to account for'],
            ],
            explanation:
              '"At a loss to explain / account for" converts "could not explain" into the C2 idiom.',
            studySectionRef: 'B',
          },
          {
            id: 'c2u4-15',
            prompt: 'Without additional funding, it is extremely unlikely that the conservatory will survive the winter.',
            contextLeadIn: 'Without additional funding, the conservatory ',
            contextEnding: ' the winter.',
            keyWord: 'CHANCE',
            minWords: 5,
            maxWords: 7,
            acceptedAnswers: [
              'stands little chance of surviving',
              'stands very little chance of surviving',
              'stands no chance of surviving',
            ],
            partialMatchClauses: [
              ['stands little chance', 'stands very little chance', 'stands no chance'],
              ['of surviving'],
            ],
            explanation:
              '"Stands (very) little chance of surviving" pairs the noun idiom with "of + gerund".',
            studySectionRef: 'B',
          },
          {
            id: 'c2u4-16',
            prompt: 'When assessing her coursework, you must take into account the fact that she was unwell.',
            contextLeadIn: 'When assessing her coursework, you must ',
            contextEnding: ' her illness.',
            keyWord: 'ALLOWANCES',
            minWords: 3,
            maxWords: 4,
            acceptedAnswers: ['make allowances for'],
            partialMatchClauses: [['make allowances'], ['allowances for']],
            explanation:
              '"Make allowances for" + nominalised NP ("her illness") replaces "take into account the fact that...".',
            studySectionRef: 'B',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // UNIT 23: Advanced Relative Structures, Pied-Piping & Discourse Subordinators
  // =========================================================================
  {
    id: 'c2-u05',
    unitNumber: 23,
    level: 'C2',
    category: 'Complex Subordination',
    title: 'Advanced Relative Structures, Pied-Piping & Discourse Subordinators',
    subtitle:
      'Mastering preposition-fronting (the extent to which, whereby), quantifier relatives, insofar as, albeit, notwithstanding, and much as',
    estimatedMinutes: 25,
    studySections: [
      {
        id: 'A',
        title: 'Pied-Piping, Relative Determiners & Quantifier Relatives',
        explanation: [
          'Formal academic prose avoids stranding prepositions at the end of relative clauses ("the degree to which policy shapes behaviour", not "the degree policy shapes behaviour to"). Similarly, "whereby" formally introduces a process, system, or legal mechanism ("a system whereby applicants are anonymised").',
          'In non-defining quantifier relatives, always use a relative pronoun ("many of whom", "neither of which", "the majority of whom") rather than a personal pronoun ("many of them"), which would create a comma splice.',
        ],
        examples: [
          {
            english: 'The committee interviewed fourteen finalists, few of whom possessed prior judicial experience.',
            wrong: 'The committee interviewed fourteen finalists, few of them possessed prior judicial experience.',
            note: 'Joining two finite clauses with only a comma requires a relative pronoun ("few of whom").',
          },
          {
            english: 'The extent to which algorithms reinforce existing bias remains fiercely contested.',
            note: 'Pied-piped "to which" is obligatory after "extent" or "degree" in formal style.',
          },
          {
            english: 'They devised a vetting procedure whereby every grant proposal undergoes blind peer review.',
            note: '"Whereby" = by which / through which (used for mechanisms, rules, and schemes).',
          },
        ],
        comparisonTable: {
          headers: ['Relative Connector', 'Exact Semantic Role'],
          rows: [
            ['the extent / degree to which', 'Measures proportion or intensity of an effect'],
            ['the mechanism / scheme whereby', 'Explains the operational rule or means by which something works'],
            ['the conditions under which', 'Specifies governing constraints or environment'],
            ['none / most / half of whom / which', 'Partitive non-defining relative; prevents comma splice'],
          ],
        },
        pitfallNote:
          'Never write *"whereby which"* or combine "in which" with "whereby". Choose either "by which" or "whereby" alone.',
      },
      {
        id: 'B',
        title: 'Restrictive & Conditional Subordinators: insofar as & inasmuch as',
        explanation: [
          '"Insofar as" (also written "in so far as") restricts the validity of a statement to a precise degree or condition ("The reform succeeded insofar as it reduced waiting times, though costs climbed").',
          '"Inasmuch as" carries a slightly stronger causal-explanatory nuance ("because / given that / to the extent that": "The verdict is historic inasmuch as it binds private contractors").',
        ],
        examples: [
          {
            english: 'The pilot scheme proved instructive insofar as it exposed bottlenecks in regional distribution.',
            note: 'Qualifies exactly how far the claim of "instructive" applies.',
          },
          {
            english: 'Written contracts remain indispensable, inasmuch as verbal assurances rarely survive personnel changes.',
            note: '"Inasmuch as" = seeing that / to the degree that.',
          },
        ],
        pitfallNote:
          'Unlike "although", "insofar as" does not introduce a contradiction; it defines the exact boundary within which a claim holds true.',
      },
      {
        id: 'C',
        title: 'Compact & Fronted Concessives: albeit, notwithstanding & much as',
        explanation: [
          'C2 prose relies on compact concessive markers with strict complement rules:',
          '1. "Albeit" (= even though it be) introduces an adjective, adverb, prepositional phrase, or verbless/participial phrase—NEVER a finite clause with a tensed verb ("The recovery was steady, albeit uneven").',
          '2. "Notwithstanding" functions as a formal preposition meaning "in spite of" and can precede OR follow its noun phrase ("Notwithstanding minor reservations..." / "Minor reservations notwithstanding...").',
          '3. "Much as" (= even though + verb of attitude/liking/admiring) fronts a finite clause ("Much as I respect his scholarship, I dispute his conclusion"). Compare fronted predicative concession: "Compelling though the thesis appears..."',
        ],
        examples: [
          {
            english: 'The museum reopened on schedule, albeit with several galleries still under scaffolding.',
            wrong: 'The museum reopened on schedule, albeit several galleries were still under scaffolding.',
            note: '"Albeit" cannot govern a finite clause containing a tensed verb ("were").',
          },
          {
            english: 'Much as we appreciate the offer of mediation, bilateral talks remain premature.',
            note: '"Much as" pairs with verbs of attitude ("admire", "appreciate", "sympathise", "regret").',
          },
          {
            english: 'Tight fiscal constraints notwithstanding, the council preserved library funding.',
            note: 'Postposed "notwithstanding" is a hallmark of high-register legal and journalistic style.',
          },
        ],
        comparisonTable: {
          headers: ['Concessive Marker', 'Permitted Complement Structure'],
          rows: [
            ['albeit', 'Adjective, adverb, PP, NP, or participle — NEVER a finite verb'],
            ['notwithstanding', 'Noun phrase (before or after the NP)'],
            ['much as', 'Full finite clause (usually with attitudinal verb)'],
            ['adj / adv + as / though', 'Fronted predicate + "as/though" + S + V ("Hard as he tried...")'],
          ],
        },
        pitfallNote:
          'Testing whether "albeit" is grammatical is straightforward: replace it mentally with "although it is/was" and delete the subject+verb. If a finite verb remains, replace "albeit" with "although" or "even though".',
      },
    ],
    exerciseGroups: [
      {
        id: '23.1',
        type: 'multiple_choice',
        title: 'Subordination & Relative Precision',
        instructions: 'Select the option that satisfies C2 syntactic constraints.',
        items: [
          {
            id: 'c2u5-1',
            prompt:
              'The treaty establishes an arbitration panel {{blank}} signatory states can resolve maritime boundary disputes peacefully.',
            options: ['whereby', 'whereby which', 'insofar', 'to which'],
            acceptedAnswers: ['whereby'],
            explanation:
              '"Whereby" (= by means of which) properly introduces the operational mechanism of the panel without an extra preposition or "which".',
            studySectionRef: 'A',
          },
          {
            id: 'c2u5-2',
            prompt:
              'Archaeologists catalogued over three hundred bronze artefacts, barely a dozen {{blank}} bore legible inscriptions.',
            options: ['of them', 'of whom', 'of which', 'among them'],
            acceptedAnswers: ['of which'],
            explanation:
              'Non-defining quantifier relative referring to inanimate "artefacts" requires "of which" to avoid a comma splice.',
            studySectionRef: 'A',
          },
          {
            id: 'c2u5-3',
            prompt:
              'The restorative conservation succeeded, {{blank}} at considerably greater expense than initially budgeted.',
            options: ['although it', 'albeit', 'notwithstanding of', 'much as'],
            acceptedAnswers: ['albeit'],
            explanation:
              '"Albeit" neatly introduces the prepositional phrase "at considerably greater expense".',
            studySectionRef: 'C',
          },
          {
            id: 'c2u5-4',
            prompt:
              'The new curriculum is welcome {{blank}} it encourages primary-source analysis rather than rote memorisation.',
            options: ['insofar as', 'albeit that', 'whereby', 'notwithstanding'],
            acceptedAnswers: ['insofar as'],
            explanation:
              '"Insofar as" specifies the exact respect or degree to which the curriculum is welcome.',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '23.2',
        type: 'gap_fill',
        title: 'Complex Connectors & Concessives',
        instructions: 'Complete each sentence with the appropriate formal subordinator or relative phrase.',
        items: [
          {
            id: 'c2u5-5',
            prompt:
              'Economists disagree sharply on the {{blank}} monetary tightening alone can curb supply-driven inflation.',
            hintWord: '(degree / pied-piping)',
            acceptedAnswers: ['extent to which', 'degree to which'],
            explanation:
              '"The extent/degree to which" introduces an indirect measure of efficacy.',
            studySectionRef: 'A',
          },
          {
            id: 'c2u5-6',
            prompt:
              '{{blank}} the fierce opposition of local merchants, the pedestrianisation scheme went ahead on schedule.',
            hintWord: '(formal despite / 1 word)',
            acceptedAnswers: ['Notwithstanding'],
            explanation:
              '"Notwithstanding" functions as a formal one-word preposition meaning "despite", without "of".',
            studySectionRef: 'C',
          },
          {
            id: 'c2u5-7',
            prompt:
              '{{blank}} I sympathise with the strikers’ grievances, halting hospital transport puts patients at risk.',
            hintWord: '(concessive attitude)',
            acceptedAnswers: ['Much as'],
            explanation:
              '"Much as" + attitudinal verb ("sympathise") expresses nuanced concession ("Even though I greatly sympathise...").',
            studySectionRef: 'C',
          },
          {
            id: 'c2u5-8',
            prompt:
              'Sales recovered modestly in the fourth quarter, {{blank}} from a very low baseline.',
            hintWord: '(verbless concession / 1 word)',
            acceptedAnswers: ['albeit'],
            explanation:
              '"Albeit" introduces the prepositional qualifier "from a very low baseline" cleanly without a finite verb.',
            studySectionRef: 'C',
          },
        ],
      },
      {
        id: '23.3',
        type: 'error_correction',
        title: 'Debugging Subordination & Relatives',
        instructions: 'Write "OK" if the sentence is accurate, or enter the corrected span or full sentence.',
        items: [
          {
            id: 'c2u5-9',
            prompt: 'His vocal reservations notwithstanding, the senator ultimately voted with the majority.',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation:
              'Postposed "notwithstanding" after a noun phrase ("His vocal reservations notwithstanding") is completely grammatical in formal C2 style.',
            studySectionRef: 'C',
          },
          {
            id: 'c2u5-10',
            prompt: 'The revised timeline is realistic, albeit it leaves very little margin for equipment failure.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'although it leaves',
              'though it leaves',
              'albeit leaving',
              'The revised timeline is realistic, although it leaves very little margin for equipment failure.',
              'The revised timeline is realistic, though it leaves very little margin for equipment failure.',
            ],
            explanation:
              '"Albeit" cannot introduce a finite clause with a tensed verb ("it leaves"). Replace it with "although/though" or reduce to a participial/prepositional phrase.',
            studySectionRef: 'C',
          },
          {
            id: 'c2u5-11',
            prompt: 'The committee reviewed six rival proposals, none of them addressed long-term maintenance costs.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'none of which',
              'none of which addressed long-term maintenance costs',
              'The committee reviewed six rival proposals, none of which addressed long-term maintenance costs.',
            ],
            explanation:
              'Using "none of them" after a comma creates a comma splice; a non-defining relative pronoun ("none of which") is required.',
            studySectionRef: 'A',
          },
          {
            id: 'c2u5-12',
            prompt: 'They instituted a blind-grading protocol whereby which examiners cannot identify candidates.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'whereby examiners',
              'by which examiners',
              'They instituted a blind-grading protocol whereby examiners cannot identify candidates.',
              'They instituted a blind-grading protocol by which examiners cannot identify candidates.',
            ],
            explanation:
              '"Whereby" already means "by which", so adding "which" creates an ungrammatical duplication.',
            studySectionRef: 'A',
          },
        ],
      },
      {
        id: '23.4',
        type: 'key_word_transformation',
        title: 'Complex Subordination Transformations',
        instructions:
          'Complete the second sentence using 3 to 8 words, including the exact key word.',
        items: [
          {
            id: 'c2u5-13',
            prompt: 'The consortium created a system through which smallholders could sell grain directly online.',
            contextLeadIn: 'The consortium created a system ',
            contextEnding: ' grain directly online.',
            keyWord: 'WHEREBY',
            minWords: 4,
            maxWords: 6,
            acceptedAnswers: ['whereby smallholders could sell', 'whereby smallholders can sell'],
            partialMatchClauses: [['whereby smallholders'], ['could sell', 'can sell']],
            explanation:
              '"Whereby" replaces "through which" seamlessly in formal institutional contexts.',
            studySectionRef: 'A',
          },
          {
            id: 'c2u5-14',
            prompt: 'Even though I admire the director’s visual flair, the plot feels unnecessarily convoluted.',
            contextLeadIn: '',
            contextEnding: ' the director’s visual flair, the plot feels unnecessarily convoluted.',
            keyWord: 'MUCH',
            minWords: 4,
            maxWords: 5,
            acceptedAnswers: ['Much as I admire'],
            partialMatchClauses: [['Much as'], ['I admire']],
            explanation:
              '"Much as I admire" replaces "Even though I admire" with high-register concessive fronting.',
            studySectionRef: 'C',
          },
          {
            id: 'c2u5-15',
            prompt: 'No one has fully measured how much sleep deprivation impairs strategic judgement.',
            contextLeadIn: 'No one has fully measured ',
            contextEnding: ' strategic judgement.',
            keyWord: 'EXTENT',
            minWords: 6,
            maxWords: 8,
            acceptedAnswers: ['the extent to which sleep deprivation impairs'],
            partialMatchClauses: [
              ['the extent to which'],
              ['sleep deprivation impairs'],
            ],
            explanation:
              'Pied-piped "the extent to which" nominalises "how much" with zero preposition stranding.',
            studySectionRef: 'A',
          },
          {
            id: 'c2u5-16',
            prompt: 'Although the evidence seemed persuasive, the judge refused to admit the recording.',
            contextLeadIn: '',
            contextEnding: ' seemed, the judge refused to admit the recording.',
            keyWord: 'THOUGH',
            minWords: 4,
            maxWords: 5,
            acceptedAnswers: [
              'Persuasive though the evidence',
              'Convincing though the evidence',
            ],
            partialMatchClauses: [
              ['Persuasive though', 'Convincing though'],
              ['the evidence'],
            ],
            explanation:
              'Fronted predicative adjective + "though" + subject + linking verb ("Persuasive though the evidence seemed") expresses formal concession.',
            studySectionRef: 'C',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // UNIT 24: CPE Mastery Mixed Workbook Diagnostic
  // =========================================================================
  {
    id: 'c2-u06',
    unitNumber: 24,
    level: 'C2',
    category: 'Proficiency Diagnostic',
    title: 'CPE Mastery Mixed Workbook Diagnostic',
    subtitle:
      'Integrated C2 assessment across Open Cloze functional glue, multi-affix Word Formation with stem shifts, subtle Error Spotting, and Transformations',
    estimatedMinutes: 30,
    studySections: [
      {
        id: 'A',
        title: 'Open Cloze Precision: Functional Glue & Prepositional Idioms',
        explanation: [
          'CPE Use of English Part 2 (Open Cloze) tests single functional words—never open-class guesswork—embedded inside idiomatic frames: correlatives ("not so much X as Y", "no sooner... than"), prepositional phrases ("with a view to", "at odds with", "in keeping with", "short of"), and conditional exclusions ("but for").',
          'Before filling a single-word gap, scan both left and right across the entire clause for prepositional partners ("view... to + -ing", "odds... with") and correlative anchors ("so much... as").',
        ],
        examples: [
          {
            english: 'The reforms were aimed not so much at cutting costs as at eliminating duplication.',
            note: 'Correlative "not so much [PP] as [PP]" demands symmetrical prepositional phrases.',
          },
          {
            english: 'The coalition introduced emergency subsidies with a view to stabilising energy bills.',
            wrong: 'The coalition introduced emergency subsidies with a view to stabilise energy bills.',
            note: 'In "with a view to", "to" is a preposition requiring a gerund ("stabilising"), never a bare infinitive.',
          },
        ],
        comparisonTable: {
          headers: ['Functional Frame', 'Exact Single Missing Word'],
          rows: [
            ['not ___ much X as Y', 'so'],
            ['with a ___ to + -ing', 'view'],
            ['at ___ with (= in conflict with)', 'odds'],
            ['___ for (= if it weren\'t for)', 'but'],
          ],
        },
        pitfallNote:
          'Check preposition-plus-gerund traps carefully: "with a view to", "be averse to", "take exception to", and "be tantamount to" all end in prepositional "to", so an "-ing" form follows.',
      },
      {
        id: 'B',
        title: 'Multi-Affix Word Formation & Internal Stem Alternations',
        explanation: [
          'At C2, Word Formation rarely stops at a single suffix. Items routinely combine a negative prefix, an internal Latinate stem shift, and a derivational suffix or adverbial ending: "CONCEIVE" -> "inconceivable" (-ei- to -ei-, prefix in- + -able), "PERCEIVE" -> "imperceptible" (-eive -> -ept-, prefix im- before p), "EXPLAIN" -> "inexplicably" (-ain -> -an-, prefix in- + -icably), "MAINTAIN" -> "maintenance" (-ain -> -en-).',
        ],
        examples: [
          {
            english: 'The transition between movements was so seamless as to be almost imperceptible.',
            note: 'PERCEIVE -> "imperceptible" (not *"unperceivable"*).',
          },
          {
            english: 'Archive bookings fell inexplicably during what is normally the busiest research quarter.',
            wrong: 'Archive bookings fell unexplainably during what is normally the busiest research quarter.',
            note: 'EXPLAIN shifts stem internally to "inexplicably", never *"unexplainably"*.',
          },
        ],
        comparisonTable: {
          headers: ['Root Stem', 'Internal Shift + Multi-Affix C2 Form'],
          rows: [
            ['EXPLAIN', 'inexplicable / inexplicably (ain -> ic)'],
            ['PERCEIVE', 'imperceptible / imperceptibly (eive -> ept)'],
            ['CONCEIVE', 'inconceivable / inconceivably'],
            ['MAINTAIN', 'maintenance (ain -> en, no "i")'],
          ],
        },
        pitfallNote:
          'Check spelling on "-ain" stems: "maintain" drops the "i" in "maintenance", just as "retain" shifts to "retention" and "sustain" to "sustenance".',
      },
      {
        id: 'C',
        title: 'Diagnostic Error Spotting: Pleonasms, Participles & Agreement',
        explanation: [
          'C2 proof-reading targets subtle syntactic slips that survive casual reading: pleonastic prepositions ("comprise of", "despite of"), dangling participles whose implied subject clashes with the main-clause subject, and subject-verb agreement errors caused by long intervening prepositional phrases.',
        ],
        examples: [
          {
            english: 'The anthology comprises twelve essays by contemporary historians.',
            wrong: 'The anthology comprises of twelve essays by contemporary historians.',
            note: 'Active "comprise" takes a direct object without "of" (only passive "be comprised of" takes "of").',
          },
          {
            english: 'Having analysed the core samples, the geologists revised the timeline.',
            wrong: 'Having analysed the core samples, the timeline was revised by the geologists.',
            note: 'Avoid dangling participles: the timeline did not analyse the samples; "the geologists" must open the main clause.',
          },
        ],
        pitfallNote:
          'When checking verb agreement, mentally bracket out every prepositional phrase ("along with...", "as well as...", "of...") between the head noun and its finite verb.',
      },
    ],
    exerciseGroups: [
      {
        id: '24.1',
        type: 'gap_fill',
        title: 'CPE Open Cloze Diagnostic (1 Word Each)',
        instructions: 'Fill each blank with ONE single grammatical word that completes the C2 frame.',
        items: [
          {
            id: 'c2u6-1',
            prompt:
              'The restructuring was designed not {{blank}} much to trim payroll as to decentralise decision-making.',
            hintWord: '(1 word)',
            acceptedAnswers: ['so'],
            explanation:
              'Correlative "not so much [X] as [Y]" requires the single functional word "so".',
            studySectionRef: 'A',
          },
          {
            id: 'c2u6-2',
            prompt:
              'Municipal planners acquired the derelict dockyards with a {{blank}} to transforming them into tidal parkland.',
            hintWord: '(1 word)',
            acceptedAnswers: ['view'],
            explanation:
              '"With a view to + -ing" means "for the purpose of".',
            studySectionRef: 'A',
          },
          {
            id: 'c2u6-3',
            prompt:
              'The minister’s televised remarks appeared completely at {{blank}} with the official briefing circulated earlier.',
            hintWord: '(1 word)',
            acceptedAnswers: ['odds'],
            explanation:
              '"At odds with" is a fixed C2 idiom meaning "in conflict or disagreement with".',
            studySectionRef: 'A',
          },
          {
            id: 'c2u6-4',
            prompt:
              '{{blank}} for the emergency generator kicking in automatically, hours of cryogenic research would have perished.',
            hintWord: '(1 word)',
            acceptedAnswers: ['But'],
            explanation:
              '"But for + noun phrase" means "if it had not been for" in formal conditional contexts.',
            studySectionRef: 'A',
          },
        ],
      },
      {
        id: '24.2',
        type: 'word_formation',
        title: 'Multi-Affix Word Formation with Stem Shifts',
        instructions: 'Derive the exact C2 word from the uppercase stem, applying prefixes and internal stem changes.',
        items: [
          {
            id: 'c2u6-5',
            prompt:
              'Several witnesses claimed the flight recorder data had been {{blank}} erased prior to the inspection.',
            rootWord: 'EXPLAIN',
            acceptedAnswers: ['inexplicably'],
            explanation:
              '"EXPLAIN" undergoes internal Latinate stem shift + negative prefix + adverbial suffix -> "inexplicably".',
            studySectionRef: 'B',
          },
          {
            id: 'c2u6-6',
            prompt:
              'Because the hairline fracture was virtually {{blank}} to the naked eye, ultrasound scanning was essential.',
            rootWord: 'PERCEIVE',
            acceptedAnswers: ['imperceptible'],
            explanation:
              '"PERCEIVE" shifts to "-cept-", taking assimilating negative prefix "im-" before "p" -> "imperceptible".',
            studySectionRef: 'B',
          },
          {
            id: 'c2u6-7',
            prompt:
              'It seemed {{blank}} that a bridge built only five years earlier could exhibit such severe fatigue.',
            rootWord: 'CONCEIVE',
            acceptedAnswers: ['inconceivable'],
            explanation:
              '"CONCEIVE" takes negative prefix "in-" and "-able" -> "inconceivable".',
            studySectionRef: 'B',
          },
          {
            id: 'c2u6-8',
            prompt:
              'Deferred {{blank}} across the regional rail network eventually necessitated a month-long closure.',
            rootWord: 'MAINTAIN',
            acceptedAnswers: ['maintenance'],
            explanation:
              '"MAINTAIN" undergoes the vowel shift "-ain-" to "-en-" to form "maintenance".',
            studySectionRef: 'B',
          },
        ],
      },
      {
        id: '24.3',
        type: 'error_correction',
        title: 'CPE Proof-Reading & Error Spotting',
        instructions: 'Write "OK" if the sentence is spotless, or supply the corrected segment / full sentence.',
        items: [
          {
            id: 'c2u6-9',
            prompt:
              'Neither the senior curator nor her assistants were willing to authenticate the unsigned sketch.',
            isSentenceCorrect: true,
            acceptedAnswers: ['OK'],
            explanation:
              'Under proximity agreement with "neither... nor", the plural noun closest to the verb ("her assistants") governs plural "were".',
            studySectionRef: 'C',
          },
          {
            id: 'c2u6-10',
            prompt: 'The newly ratified syllabus comprises of four compulsory modules and an extended dissertation.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'comprises four',
              'consists of four',
              'is comprised of four',
              'The newly ratified syllabus comprises four compulsory modules and an extended dissertation.',
              'The newly ratified syllabus consists of four compulsory modules and an extended dissertation.',
            ],
            explanation:
              'Active "comprise" is transitive and never takes "of" ("The syllabus comprises four modules").',
            studySectionRef: 'C',
          },
          {
            id: 'c2u6-11',
            prompt: 'Having reviewed every financial disclosure, the proposed acquisition was deemed viable.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'Having reviewed every financial disclosure, the board deemed the proposed acquisition viable.',
              'Having reviewed every financial disclosure, analysts deemed the proposed acquisition viable.',
              'the board deemed the proposed acquisition viable',
              'we deemed the proposed acquisition viable',
            ],
            explanation:
              'Dangling participle: "the proposed acquisition" could not review financial disclosures. Supply a human/institutional agent as subject of the main clause.',
            studySectionRef: 'C',
          },
          {
            id: 'c2u6-12',
            prompt: 'The sheer volume of unverified submissions from external consultants have overwhelmed the secretariat.',
            isSentenceCorrect: false,
            acceptedAnswers: [
              'has overwhelmed',
              'The sheer volume of unverified submissions from external consultants has overwhelmed the secretariat.',
            ],
            explanation:
              'The head noun of the subject NP is singular "volume", not plural "submissions" or "consultants", so singular "has overwhelmed" is mandatory.',
            studySectionRef: 'C',
          },
        ],
      },
      {
        id: '24.4',
        type: 'key_word_transformation',
        title: 'Diagnostic CPE Transformations',
        instructions:
          'Complete the second sentence using 3 to 8 words, including the exact key word.',
        items: [
          {
            id: 'c2u6-13',
            prompt: 'The council widened the cycle lane because they intended to reduce commuter congestion.',
            contextLeadIn: 'The council widened the cycle lane ',
            contextEnding: ' commuter congestion.',
            keyWord: 'VIEW',
            minWords: 5,
            maxWords: 5,
            acceptedAnswers: ['with a view to reducing'],
            partialMatchClauses: [['with a view'], ['to reducing']],
            explanation:
              '"With a view to + gerund (-ing)" expresses formal intention.',
            studySectionRef: 'A',
          },
          {
            id: 'c2u6-14',
            prompt: 'Her public statements contradicted what the company’s legal team had advised privately.',
            contextLeadIn: 'Her public statements ',
            contextEnding: ' the private advice of the company’s legal team.',
            keyWord: 'ODDS',
            minWords: 4,
            maxWords: 5,
            acceptedAnswers: ['were at odds with', 'stood at odds with'],
            partialMatchClauses: [
              ['were at odds', 'stood at odds'],
              ['odds with'],
            ],
            explanation:
              '"Be/stand at odds with" expresses contradiction or conflict.',
            studySectionRef: 'A',
          },
          {
            id: 'c2u6-15',
            prompt: 'The expedition nearly failed because supplies ran out, except that an airlift arrived in time.',
            contextLeadIn: '',
            contextEnding: ' of the airlift, the expedition would have failed.',
            keyWord: 'BUT',
            minWords: 5,
            maxWords: 6,
            acceptedAnswers: ['But for the timely arrival'],
            partialMatchClauses: [['But for the'], ['timely arrival']],
            explanation:
              '"But for + nominalised noun phrase" ("the timely arrival") replaces the conditional clause "except that an airlift arrived in time".',
            studySectionRef: 'A',
          },
          {
            id: 'c2u6-16',
            prompt: 'The committee’s response was practically a refusal to investigate the complaint.',
            contextLeadIn: 'The committee’s response was ',
            contextEnding: ' to investigate the complaint.',
            keyWord: 'SHORT',
            minWords: 4,
            maxWords: 5,
            acceptedAnswers: ['little short of a refusal', 'nothing short of a refusal'],
            partialMatchClauses: [
              ['little short of', 'nothing short of'],
              ['of a refusal'],
            ],
            explanation:
              '"Nothing/little short of + NP" conveys "practically / tantamount to".',
            studySectionRef: 'A',
          },
        ],
      },
    ],
  },
];
