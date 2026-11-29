import type { VocabularyEntry } from '../../types/workbook';

export const C2_VOCABULARY: VocabularyEntry[] = [
  // =========================================================================
  // 1. Rhetoric, Argument & Nuance (voc-c2-01 .. voc-c2-10)
  // =========================================================================
  {
    id: 'voc-c2-01',
    headword: 'equivocal',
    partOfSpeech: 'adjective',
    level: 'C2',
    topic: 'Rhetoric, Argument & Nuance',
    category: 'word_family',
    definition:
      'Deliberately or frustratingly ambiguous; open to two or more conflicting interpretations.',
    collocations: [
      'an equivocal response',
      'equivocal stance',
      'remain curiously equivocal',
    ],
    wordFamily: ['equivocate', 'equivocation', 'unequivocal', 'unequivocally'],
    example:
      'The minister gave an equivocal answer on pension reform, leaving both unions and employers guessing.',
    registerNote: 'formal',
    quizPrompt:
      'Pressed by reporters to clarify whether taxes would rise, the spokesperson offered only an {{blank}} reply.',
    acceptedQuizAnswers: ['equivocal'],
  },
  {
    id: 'voc-c2-02',
    headword: 'specious',
    partOfSpeech: 'adjective',
    level: 'C2',
    topic: 'Rhetoric, Argument & Nuance',
    category: 'topic_lexis',
    definition:
      'Superficially plausible or persuasive in appearance, yet fundamentally false or logically flawed.',
    collocations: [
      'a specious argument',
      'specious reasoning',
      'dismiss a specious comparison',
    ],
    wordFamily: ['speciously', 'speciousness'],
    example:
      'The essay exposes the specious claim that correlation between two rising curves proves one caused the other.',
    registerNote: 'academic',
    quizPrompt:
      'At first glance the analogy sounded clever, but closer scrutiny revealed it to be {{blank}} reasoning.',
    acceptedQuizAnswers: ['specious'],
  },
  {
    id: 'voc-c2-03',
    headword: 'tenuous',
    partOfSpeech: 'adjective',
    level: 'C2',
    topic: 'Rhetoric, Argument & Nuance',
    category: 'topic_lexis',
    definition:
      'Very weak, slight, or poorly supported; lacking solid connection or substance.',
    collocations: [
      'a tenuous link',
      'tenuous grasp of facts',
      'rest on a tenuous premise',
    ],
    wordFamily: ['tenuously', 'tenuousness'],
    example:
      'Critics noted only a tenuous connection between the tax rebate and the subsequent hiring uptick.',
    registerNote: 'formal',
    quizPrompt:
      'Prosecutors dropped the secondary charge because the forensic link to the suspect was too {{blank}}.',
    acceptedQuizAnswers: ['tenuous'],
  },
  {
    id: 'voc-c2-04',
    headword: 'cogent',
    partOfSpeech: 'adjective',
    level: 'C2',
    topic: 'Rhetoric, Argument & Nuance',
    category: 'word_family',
    definition:
      'Clear, logical, and compellingly persuasive because every step of the reasoning holds together.',
    collocations: [
      'a cogent argument',
      'cogent critique',
      'present a cogent case',
    ],
    wordFamily: ['cogently', 'cogency'],
    example:
      'Even opponents acknowledged that the dissenting judge had penned a remarkably cogent opinion.',
    registerNote: 'formal',
    quizPrompt:
      'Rather than relying on emotional appeals, her submission set out a {{blank}} case backed by costings.',
    acceptedQuizAnswers: ['cogent'],
  },
  {
    id: 'voc-c2-05',
    headword: 'polemical',
    partOfSpeech: 'adjective',
    level: 'C2',
    topic: 'Rhetoric, Argument & Nuance',
    category: 'word_family',
    definition:
      'Strongly critical, combative, and partisan in tone, aimed at attacking an opposing view.',
    collocations: [
      'polemical tone',
      'a fiercely polemical tract',
      'polemical style',
    ],
    wordFamily: ['polemic', 'polemicist', 'polemically'],
    example:
      'The book shifts away from dispassionate history into an overtly polemical indictment of urban planning.',
    registerNote: 'literary',
    quizPrompt:
      'Readers expecting neutral reportage were surprised by the columnist’s sharply {{blank}} tone.',
    acceptedQuizAnswers: ['polemical'],
  },
  {
    id: 'voc-c2-06',
    headword: 'tautology',
    partOfSpeech: 'noun',
    level: 'C2',
    topic: 'Rhetoric, Argument & Nuance',
    category: 'topic_lexis',
    definition:
      'The needless repetition of the same idea in different words, or a statement that is trivially true by definition.',
    collocations: [
      'a redundant tautology',
      'verge on tautology',
      'logical tautology',
    ],
    wordFamily: ['tautological', 'tautologous'],
    example:
      'Saying that an unforeseen crisis arrived unexpectedly is a classic tautology that adds no meaning.',
    registerNote: 'academic',
    quizPrompt:
      'The editor trimmed “free gift” and “past history” from the draft, noting each was a clumsy {{blank}}.',
    acceptedQuizAnswers: ['tautology'],
  },
  {
    id: 'voc-c2-07',
    headword: 'prevaricate',
    partOfSpeech: 'verb',
    level: 'C2',
    topic: 'Rhetoric, Argument & Nuance',
    category: 'word_family',
    definition:
      'To speak or act evasively in order to avoid giving a direct answer or telling the whole truth.',
    collocations: [
      'prevaricate over a question',
      'accused of prevaricating',
      'stop prevaricating',
    ],
    wordFamily: ['prevarication', 'prevaricator'],
    example:
      'When asked who had signed off on the overtime budget, the director began to prevaricate.',
    registerNote: 'formal',
    quizPrompt:
      'Committee members grew impatient as the witness continued to {{blank}} rather than give a yes-or-no reply.',
    acceptedQuizAnswers: ['prevaricate'],
  },
  {
    id: 'voc-c2-08',
    headword: 'beg the question',
    partOfSpeech: 'idiom / phrase',
    level: 'C2',
    topic: 'Rhetoric, Argument & Nuance',
    category: 'collocation_idiom',
    definition:
      'In strict logic, to assume the very point that needs proving; in wider usage, to raise an obvious follow-up question.',
    collocations: [
      'beg the question of whether',
      'inevitably beg the question',
      'the claim begs the question',
    ],
    example:
      'Declaring the curriculum successful because graduates pass internal tests begs the question of what those tests measure.',
    registerNote: 'academic',
    quizPrompt:
      'Praising the treaty as self-enforcing seems to {{blank}} of why previous agreements collapsed.',
    acceptedQuizAnswers: ['beg the question'],
  },
  {
    id: 'voc-c2-09',
    headword: 'skate over',
    partOfSpeech: 'phrasal verb',
    level: 'C2',
    topic: 'Rhetoric, Argument & Nuance',
    category: 'phrasal_verb',
    definition:
      'To deal quickly and superficially with a thorny issue or objection in order to avoid deeper scrutiny.',
    collocations: [
      'skate over objections',
      'skate over legal complexities',
      'cannot skate over',
    ],
    example:
      'The keynote address skated over the transition costs that small suppliers would have to shoulder.',
    registerNote: 'idiomatic',
    quizPrompt:
      'A credible feasibility study cannot simply {{blank}} the maintenance liabilities of older rolling stock.',
    acceptedQuizAnswers: ['skate over'],
  },
  {
    id: 'voc-c2-10',
    headword: 'repudiate',
    partOfSpeech: 'verb',
    level: 'C2',
    topic: 'Rhetoric, Argument & Nuance',
    category: 'word_family',
    definition:
      'To reject a claim, doctrine, or authority decisively as untrue, invalid, or unacceptable.',
    collocations: [
      'repudiate an allegation',
      'publicly repudiate',
      'repudiate an earlier doctrine',
    ],
    wordFamily: ['repudiation'],
    example:
      'In her later lectures, the economist formally repudiated the deregulation model she had once championed.',
    registerNote: 'formal',
    quizPrompt:
      'The federation issued an immediate statement to {{blank}} rumours of a secret pricing pact.',
    acceptedQuizAnswers: ['repudiate'],
  },

  // =========================================================================
  // 2. Socio-Political & Abstract Concepts (voc-c2-11 .. voc-c2-20)
  // =========================================================================
  {
    id: 'voc-c2-11',
    headword: 'hegemony',
    partOfSpeech: 'noun',
    level: 'C2',
    topic: 'Socio-Political & Abstract Concepts',
    category: 'word_family',
    definition:
      'Predominant political, cultural, or intellectual leadership and influence exercised by one state or group over others.',
    collocations: [
      'cultural hegemony',
      'challenge the hegemony of',
      'maintain regional hegemony',
    ],
    wordFamily: ['hegemonic', 'hegemon'],
    example:
      'Independent streaming cooperatives sought to challenge the commercial hegemony of three legacy studios.',
    registerNote: 'academic',
    quizPrompt:
      'Historians traced how maritime trade networks gradually cemented the republic’s economic {{blank}}.',
    acceptedQuizAnswers: ['hegemony'],
  },
  {
    id: 'voc-c2-12',
    headword: 'ubiquitous',
    partOfSpeech: 'adjective',
    level: 'C2',
    topic: 'Socio-Political & Abstract Concepts',
    category: 'word_family',
    definition:
      'Seeming to be present everywhere simultaneously; pervasive in modern or daily life.',
    collocations: [
      'become ubiquitous',
      'ubiquitous surveillance',
      'ubiquitous presence',
    ],
    wordFamily: ['ubiquity', 'ubiquitously'],
    example:
      'Contactless payment terminals have become so ubiquitous that many commuter kiosks no longer handle cash.',
    registerNote: 'formal',
    quizPrompt:
      'Once regarded as luxury tools, algorithmic recommendation feeds are now {{blank}} across media platforms.',
    acceptedQuizAnswers: ['ubiquitous'],
  },
  {
    id: 'voc-c2-13',
    headword: 'ostensible',
    partOfSpeech: 'adjective',
    level: 'C2',
    topic: 'Socio-Political & Abstract Concepts',
    category: 'word_family',
    definition:
      'Stated or appearing to be true on the surface, though often masking a different underlying motive.',
    collocations: [
      'ostensible purpose',
      'ostensible reason',
      'for the ostensible benefit of',
    ],
    wordFamily: ['ostensibly'],
    example:
      'The ostensible aim of the zoning change was safety, yet critics saw it as a shield for luxury redevelopment.',
    registerNote: 'formal',
    quizPrompt:
      'While the {{blank}} reason for cancelling the route was low ridership, union leaders suspected cost-cutting.',
    acceptedQuizAnswers: ['ostensible'],
  },
  {
    id: 'voc-c2-14',
    headword: 'disenfranchise',
    partOfSpeech: 'verb',
    level: 'C2',
    topic: 'Socio-Political & Abstract Concepts',
    category: 'word_family',
    definition:
      'To deprive people of voting rights, civic representation, or meaningful participation in public life.',
    collocations: [
      'disenfranchise rural voters',
      'feel politically disenfranchised',
      'risk disenfranchising minorities',
    ],
    wordFamily: ['disenfranchisement', 'enfranchise', 'enfranchisement'],
    example:
      'Complex registration deadlines can inadvertently disenfranchise seasonal workers and students.',
    registerNote: 'formal',
    quizPrompt:
      'Civic monitors warned that closing polling stations at short notice would {{blank}} elderly residents.',
    acceptedQuizAnswers: ['disenfranchise'],
  },
  {
    id: 'voc-c2-15',
    headword: 'entrench',
    partOfSpeech: 'verb',
    level: 'C2',
    topic: 'Socio-Political & Abstract Concepts',
    category: 'word_family',
    definition:
      'To establish an attitude, inequality, or practice so firmly that it becomes extremely hard to change.',
    collocations: [
      'entrench inequality',
      'deeply entrenched attitudes',
      'entrench vested interests',
    ],
    wordFamily: ['entrenched', 'entrenchment'],
    example:
      'Opaque licensing rules often entrench incumbent monopolies at the expense of newer entrants.',
    registerNote: 'academic',
    quizPrompt:
      'Without targeted scholarships, unpaid internships risk {{blank}} privilege across selective professions.',
    acceptedQuizAnswers: ['entrenching'],
  },
  {
    id: 'voc-c2-16',
    headword: 'anachronism',
    partOfSpeech: 'noun',
    level: 'C2',
    topic: 'Socio-Political & Abstract Concepts',
    category: 'word_family',
    definition:
      'A custom, institution, or detail that belongs to an earlier period and seems out of place in the present.',
    collocations: [
      'an institutional anachronism',
      'seem like an anachronism',
      'historical anachronism',
    ],
    wordFamily: ['anachronistic', 'anachronistically'],
    example:
      'In an era of instant digital filings, mandatory wax-stamped paper deeds looked like a quaint anachronism.',
    registerNote: 'formal',
    quizPrompt:
      'Critics dismissed the hereditary upper chamber as an expensive {{blank}} ill-suited to modern governance.',
    acceptedQuizAnswers: ['anachronism'],
  },
  {
    id: 'voc-c2-17',
    headword: 'zeitgeist',
    partOfSpeech: 'noun',
    level: 'C2',
    topic: 'Socio-Political & Abstract Concepts',
    category: 'topic_lexis',
    definition:
      'The defining intellectual, cultural, and moral mood of a particular historical era.',
    collocations: [
      'capture the zeitgeist',
      'reflect the prevailing zeitgeist',
      'tap into the zeitgeist',
    ],
    example:
      'With its sceptical look at techno-optimism, the documentary neatly captured the post-boom zeitgeist.',
    registerNote: 'journalistic',
    quizPrompt:
      'Few debut satires manage to capture the anxieties of the cultural {{blank}} quite so accurately.',
    acceptedQuizAnswers: ['zeitgeist'],
  },
  {
    id: 'voc-c2-18',
    headword: 'polarisation',
    partOfSpeech: 'noun',
    level: 'C2',
    topic: 'Socio-Political & Abstract Concepts',
    category: 'word_family',
    definition:
      'The division of opinions, groups, or society into two sharply opposed extremes with little common ground.',
    collocations: [
      'political polarisation',
      'deepen social polarisation',
      'counteract polarisation',
    ],
    wordFamily: ['polarise', 'polarize', 'polarised', 'polarising'],
    example:
      'Algorithmic outrage rewards extreme commentary, accelerating partisan polarisation online.',
    registerNote: 'academic',
    quizPrompt:
      'Citizens’ assemblies are increasingly used to bridge {{blank}} on contentious environmental policies.',
    acceptedQuizAnswers: ['polarisation', 'polarization'],
  },
  {
    id: 'voc-c2-19',
    headword: 'hold sway',
    partOfSpeech: 'collocation / phrase',
    level: 'C2',
    topic: 'Socio-Political & Abstract Concepts',
    category: 'collocation_idiom',
    definition:
      'To exercise dominant power, influence, or authority over a domain or community.',
    collocations: [
      'continue to hold sway',
      'hold sway over policy',
      'doctrines that hold sway',
    ],
    example:
      'For three decades, rigid monetarist orthodoxy held sway over treasury departments across the continent.',
    registerNote: 'literary',
    quizPrompt:
      'Even after newer theories emerged, traditional hierarchies continued to {{blank}} in the faculty senate.',
    acceptedQuizAnswers: ['hold sway'],
  },
  {
    id: 'voc-c2-20',
    headword: 'ride roughshod over',
    partOfSpeech: 'idiom / phrase',
    level: 'C2',
    topic: 'Socio-Political & Abstract Concepts',
    category: 'collocation_idiom',
    definition:
      'To push ahead ruthlessly without regard for people’s rights, wishes, or established rules.',
    collocations: [
      'ride roughshod over objections',
      'ride roughshod over local rights',
      'accused of riding roughshod over',
    ],
    example:
      'Residents accused the fast-track planning board of riding roughshod over heritage protections.',
    registerNote: 'idiomatic',
    quizPrompt:
      'Bypassing public consultation gave the impression that officials were willing to {{blank}} community concerns.',
    acceptedQuizAnswers: ['ride roughshod over'],
  },

  // =========================================================================
  // 3. Literary & Evaluative Description (voc-c2-21 .. voc-c2-30)
  // =========================================================================
  {
    id: 'voc-c2-21',
    headword: 'visceral',
    partOfSpeech: 'adjective',
    level: 'C2',
    topic: 'Literary & Evaluative Description',
    category: 'topic_lexis',
    definition:
      'Relating to deep, instinctive physical or emotional reactions rather than detached intellectual analysis.',
    collocations: [
      'visceral reaction',
      'visceral prose',
      'provoke a visceral response',
    ],
    wordFamily: ['viscerally'],
    example:
      'The opening battle sequence delivers a visceral sense of confusion that lingers long after the credits.',
    registerNote: 'literary',
    quizPrompt:
      'Audiences had an immediate, {{blank}} reaction to the play’s claustrophobic staging.',
    acceptedQuizAnswers: ['visceral'],
  },
  {
    id: 'voc-c2-22',
    headword: 'labyrinthine',
    partOfSpeech: 'adjective',
    level: 'C2',
    topic: 'Literary & Evaluative Description',
    category: 'topic_lexis',
    definition:
      'Intricately tangled, winding, and difficult to navigate, whether physically or structurally.',
    collocations: [
      'labyrinthine bureaucracy',
      'labyrinthine plot',
      'labyrinthine corridors',
    ],
    wordFamily: ['labyrinth'],
    example:
      'Applicants had to navigate a labyrinthine appeals process spanning four separate ministries.',
    registerNote: 'literary',
    quizPrompt:
      'The detective novel’s {{blank}} subplot rewards attentive readers who track every minor alibi.',
    acceptedQuizAnswers: ['labyrinthine'],
  },
  {
    id: 'voc-c2-23',
    headword: 'limpid',
    partOfSpeech: 'adjective',
    level: 'C2',
    topic: 'Literary & Evaluative Description',
    category: 'topic_lexis',
    definition:
      'Remarkably clear, lucid, and unclouded in style, expression, or physical transparency.',
    collocations: [
      'limpid prose',
      'limpid clarity',
      'limpid mountain stream',
    ],
    wordFamily: ['limpidly', 'limpidity'],
    example:
      'Her translation preserves the limpid simplicity of the original Greek lyric without sounding archaic.',
    registerNote: 'literary',
    quizPrompt:
      'Even when tackling dense philosophy, the essayist writes in {{blank}}, effortless sentences.',
    acceptedQuizAnswers: ['limpid'],
  },
  {
    id: 'voc-c2-24',
    headword: 'melancholic',
    partOfSpeech: 'adjective',
    level: 'C2',
    topic: 'Literary & Evaluative Description',
    category: 'word_family',
    definition:
      'Marked by quiet, lingering sadness and reflective sorrow.',
    collocations: [
      'melancholic undertone',
      'melancholic cadence',
      'deeply melancholic portrait',
    ],
    wordFamily: ['melancholy', 'melancholia'],
    example:
      'Muted brass chords lend a melancholic dignity to the final movement of the symphony.',
    registerNote: 'literary',
    quizPrompt:
      'Behind its dry wit, the memoir carries a distinctly {{blank}} reflection on lost friendships.',
    acceptedQuizAnswers: ['melancholic'],
  },
  {
    id: 'voc-c2-25',
    headword: 'incendiary',
    partOfSpeech: 'adjective',
    level: 'C2',
    topic: 'Literary & Evaluative Description',
    category: 'topic_lexis',
    definition:
      'Designed or likely to provoke fierce anger, conflict, or controversy; literally capable of starting fires.',
    collocations: [
      'incendiary rhetoric',
      'incendiary pamphlet',
      'make incendiary remarks',
    ],
    example:
      'Editorial boards condemned the speaker’s incendiary language as reckless during a tense strike.',
    registerNote: 'journalistic',
    quizPrompt:
      'Rather than calming the dispute, the pamphlet’s {{blank}} tone inflamed divisions on both sides.',
    acceptedQuizAnswers: ['incendiary'],
  },
  {
    id: 'voc-c2-26',
    headword: 'redolent',
    partOfSpeech: 'adjective',
    level: 'C2',
    topic: 'Literary & Evaluative Description',
    category: 'topic_lexis',
    definition:
      'Strongly suggestive or reminiscent of something else, or fragrant with a lingering scent.',
    collocations: [
      'redolent of a bygone era',
      'redolent with cedar and rain',
      'redolent of nineteenth-century satire',
    ],
    wordFamily: ['redolence'],
    example:
      'With its oak panelling and brass lamps, the reading room was redolent of an older scholarly world.',
    registerNote: 'literary',
    quizPrompt:
      'The courtyard was {{blank}} of citrus blossom and damp limestone after the afternoon shower.',
    acceptedQuizAnswers: ['redolent'],
  },
  {
    id: 'voc-c2-27',
    headword: 'trenchant',
    partOfSpeech: 'adjective',
    level: 'C2',
    topic: 'Literary & Evaluative Description',
    category: 'topic_lexis',
    definition:
      'Incisive, vigorous, and penetrating in expression or analysis, cutting straight to the core issue.',
    collocations: [
      'trenchant critique',
      'trenchant observation',
      'trenchant wit',
    ],
    wordFamily: ['trenchantly', 'trenchancy'],
    example:
      'In a trenchant three-page preface, she dismantled decades of complacent literary biography.',
    registerNote: 'literary',
    quizPrompt:
      'The reviewer offered a {{blank}} critique of the museum’s reliance on corporate sponsorship.',
    acceptedQuizAnswers: ['trenchant'],
  },
  {
    id: 'voc-c2-28',
    headword: 'ineffable',
    partOfSpeech: 'adjective',
    level: 'C2',
    topic: 'Literary & Evaluative Description',
    category: 'topic_lexis',
    definition:
      'Too profound, sacred, or overwhelming to be adequately captured in words.',
    collocations: [
      'ineffable beauty',
      'ineffable sense of relief',
      'capture the ineffable',
    ],
    wordFamily: ['ineffably', 'ineffability'],
    example:
      'Poetry often succeeds where prose falters, gesturing toward an ineffable stillness at dusk.',
    registerNote: 'literary',
    quizPrompt:
      'Mountaineers often struggle to describe the {{blank}} silence that greets them above the cloud line.',
    acceptedQuizAnswers: ['ineffable'],
  },
  {
    id: 'voc-c2-29',
    headword: 'conjure up',
    partOfSpeech: 'phrasal verb',
    level: 'C2',
    topic: 'Literary & Evaluative Description',
    category: 'phrasal_verb',
    definition:
      'To summon a vivid mental image, memory, or atmosphere through language, sound, or detail.',
    collocations: [
      'conjure up vivid imagery',
      'conjure up memories of',
      'conjure up a vanished world',
    ],
    example:
      'A single bar of accordion music sufficed to conjure up winter evenings along the canal.',
    registerNote: 'literary',
    quizPrompt:
      'Through sparing dialogue and weather details, the playwright managed to {{blank}} an entire coastal town.',
    acceptedQuizAnswers: ['conjure up'],
  },
  {
    id: 'voc-c2-30',
    headword: 'ring hollow',
    partOfSpeech: 'collocation / phrase',
    level: 'C2',
    topic: 'Literary & Evaluative Description',
    category: 'collocation_idiom',
    definition:
      'To sound insincere, unconvincing, or empty because words are contradicted by reality.',
    collocations: [
      'promises ring hollow',
      'apologies rang hollow',
      'pledges ring increasingly hollow',
    ],
    example:
      'Assurances of zero layoffs rang hollow once internal restructuring memos leaked to the press.',
    registerNote: 'idiomatic',
    quizPrompt:
      'After three missed safety deadlines, the contractor’s latest pledges of reliability {{blank}}.',
    acceptedQuizAnswers: ['ring hollow', 'rang hollow'],
  },

  // =========================================================================
  // 4. Fine Connotation & Precision Verbs (voc-c2-31 .. voc-c2-40)
  // =========================================================================
  {
    id: 'voc-c2-31',
    headword: 'exacerbate',
    partOfSpeech: 'verb',
    level: 'C2',
    topic: 'Fine Connotation & Precision Verbs',
    category: 'word_family',
    definition:
      'To make an existing problem, bad situation, or negative feeling markedly worse.',
    collocations: [
      'exacerbate tensions',
      'exacerbate existing inequalities',
      'further exacerbated by',
    ],
    wordFamily: ['exacerbation'],
    example:
      'Unplanned roadworks along the ring road exacerbated morning gridlock throughout autumn.',
    registerNote: 'formal',
    quizPrompt:
      'Panic buying only served to {{blank}} temporary shortages at regional supermarkets.',
    acceptedQuizAnswers: ['exacerbate'],
  },
  {
    id: 'voc-c2-32',
    headword: 'ameliorate',
    partOfSpeech: 'verb',
    level: 'C2',
    topic: 'Fine Connotation & Precision Verbs',
    category: 'word_family',
    definition:
      'To improve or make an unsatisfactory, harsh, or painful situation more tolerable.',
    collocations: [
      'ameliorate working conditions',
      'ameliorate poverty',
      'efforts to ameliorate',
    ],
    wordFamily: ['amelioration', 'ameliorative'],
    example:
      'Shaded walkways and urban tree canopies help ameliorate summer heat-island effects in dense districts.',
    registerNote: 'formal',
    quizPrompt:
      'Emergency rent subsidies were introduced to {{blank}} hardship among displaced tenants.',
    acceptedQuizAnswers: ['ameliorate'],
  },
  {
    id: 'voc-c2-33',
    headword: 'obfuscate',
    partOfSpeech: 'verb',
    level: 'C2',
    topic: 'Fine Connotation & Precision Verbs',
    category: 'word_family',
    definition:
      'To deliberately make a matter unclear, confusing, or hard to understand, often by using dense jargon.',
    collocations: [
      'obfuscate the truth',
      'obfuscate responsibility',
      'deliberate obfuscation',
    ],
    wordFamily: ['obfuscation'],
    example:
      'Layered footnotes seemed designed less to inform shareholders than to obfuscate true debt exposure.',
    registerNote: 'formal',
    quizPrompt:
      'Plain-language rules were adopted so contracts could no longer {{blank}} cancellation fees.',
    acceptedQuizAnswers: ['obfuscate'],
  },
  {
    id: 'voc-c2-34',
    headword: 'circumvent',
    partOfSpeech: 'verb',
    level: 'C2',
    topic: 'Fine Connotation & Precision Verbs',
    category: 'word_family',
    definition:
      'To find a clever or indirect way around a rule, obstacle, or safeguard without directly confronting it.',
    collocations: [
      'circumvent regulations',
      'circumvent security controls',
      'attempt to circumvent',
    ],
    wordFamily: ['circumvention'],
    example:
      'Routing shipments through third countries allowed traders to circumvent the new import quota.',
    registerNote: 'formal',
    quizPrompt:
      'Updated audit trails make it much harder for subsidiaries to {{blank}} spending caps.',
    acceptedQuizAnswers: ['circumvent'],
  },
  {
    id: 'voc-c2-35',
    headword: 'placate',
    partOfSpeech: 'verb',
    level: 'C2',
    topic: 'Fine Connotation & Precision Verbs',
    category: 'word_family',
    definition:
      'To calm someone’s anger or dissatisfaction, often by offering concessions or reassuring gestures.',
    collocations: [
      'placate angry commuters',
      'fail to placate critics',
      'a placatory gesture',
    ],
    wordFamily: ['placatory', 'placation', 'implacable'],
    example:
      'Offering partial fare refunds failed to placate commuters stranded by repeated signalling faults.',
    registerNote: 'formal',
    quizPrompt:
      'Management offered an extra personal-leave day in an effort to {{blank}} dissatisfied engineering staff.',
    acceptedQuizAnswers: ['placate'],
  },
  {
    id: 'voc-c2-36',
    headword: 'disseminate',
    partOfSpeech: 'verb',
    level: 'C2',
    topic: 'Fine Connotation & Precision Verbs',
    category: 'word_family',
    definition:
      'To spread information, ideas, or research widely across a population or community.',
    collocations: [
      'disseminate research findings',
      'widely disseminated',
      'disseminate misinformation',
    ],
    wordFamily: ['dissemination'],
    example:
      'Open-access repositories allow clinicians in under-resourced hospitals to disseminate trial results rapidly.',
    registerNote: 'academic',
    quizPrompt:
      'Extension officers work directly with cooperatives to {{blank}} drought-resistant planting techniques.',
    acceptedQuizAnswers: ['disseminate'],
  },
  {
    id: 'voc-c2-37',
    headword: 'supplant',
    partOfSpeech: 'verb',
    level: 'C2',
    topic: 'Fine Connotation & Precision Verbs',
    category: 'topic_lexis',
    definition:
      'To take the place of someone or something older, especially by force, innovation, or superior appeal.',
    collocations: [
      'supplant traditional methods',
      'gradually supplanted by',
      'seek to supplant',
    ],
    wordFamily: ['supplantation'],
    example:
      'Solid-state drives have largely supplanted spinning magnetic disks in consumer laptops.',
    registerNote: 'formal',
    quizPrompt:
      'Digital archives are unlikely to {{blank}} physical rare-book rooms altogether, though they widen access.',
    acceptedQuizAnswers: ['supplant'],
  },
  {
    id: 'voc-c2-38',
    headword: 'belie',
    partOfSpeech: 'verb',
    level: 'C2',
    topic: 'Fine Connotation & Precision Verbs',
    category: 'topic_lexis',
    definition:
      'To give a false impression of something, or to contradict what surface appearances suggest.',
    collocations: [
      'belie its modest size',
      'belie outward calm',
      'statistics that belie the claim',
    ],
    example:
      'The violin’s understated exterior belied its extraordinary projection in a packed concert hall.',
    registerNote: 'literary',
    quizPrompt:
      'His relaxed posture at the podium {{blank}} the intense pressure of the negotiations.',
    acceptedQuizAnswers: ['belied', 'belies'],
  },
  {
    id: 'voc-c2-39',
    headword: 'forestall',
    partOfSpeech: 'verb',
    level: 'C2',
    topic: 'Fine Connotation & Precision Verbs',
    category: 'topic_lexis',
    definition:
      'To prevent or delay an unwanted event or action by taking pre-emptive steps beforehand.',
    collocations: [
      'forestall a crisis',
      'forestall criticism',
      'act early to forestall',
    ],
    example:
      'Publishing the full inspection dossier early helped forestall rumours of a cover-up.',
    registerNote: 'formal',
    quizPrompt:
      'The central bank intervened in currency markets to {{blank}} a sharper drop in confidence.',
    acceptedQuizAnswers: ['forestall'],
  },
  {
    id: 'voc-c2-40',
    headword: 'ferret out',
    partOfSpeech: 'phrasal verb',
    level: 'C2',
    topic: 'Fine Connotation & Precision Verbs',
    category: 'phrasal_verb',
    definition:
      'To discover hidden facts, errors, or people through patient, persistent searching.',
    collocations: [
      'ferret out discrepancies',
      'ferret out the truth',
      'ferret out concealed assets',
    ],
    example:
      'Investigative reporters spent months reading municipal tenders to ferret out conflicts of interest.',
    registerNote: 'idiomatic',
    quizPrompt:
      'Forensic accountants were hired to {{blank}} duplicate invoices buried inside legacy ledgers.',
    acceptedQuizAnswers: ['ferret out'],
  },

  // =========================================================================
  // 5. Systemic Analysis & Academia (voc-c2-41 .. voc-c2-50)
  // =========================================================================
  {
    id: 'voc-c2-41',
    headword: 'paradigm',
    partOfSpeech: 'noun',
    level: 'C2',
    topic: 'Systemic Analysis & Academia',
    category: 'word_family',
    definition:
      'A foundational framework of concepts, assumptions, and practices that defines how a discipline operates.',
    collocations: [
      'dominant paradigm',
      'paradigm shift',
      'challenge an established paradigm',
    ],
    wordFamily: ['paradigmatic'],
    example:
      'Preventive community medicine marked a paradigm shift away from purely hospital-centred care.',
    registerNote: 'academic',
    quizPrompt:
      'Plate tectonics triggered a fundamental {{blank}} shift in twentieth-century earth sciences.',
    acceptedQuizAnswers: ['paradigm'],
  },
  {
    id: 'voc-c2-42',
    headword: 'dichotomy',
    partOfSpeech: 'noun',
    level: 'C2',
    topic: 'Systemic Analysis & Academia',
    category: 'word_family',
    definition:
      'A sharp division or contrast between two concepts or groups presented as mutually exclusive.',
    collocations: [
      'a false dichotomy',
      'sharp dichotomy between',
      'bridge the dichotomy',
    ],
    wordFamily: ['dichotomous'],
    example:
      'Educators argued that pitting vocational skills against academic rigour sets up a false dichotomy.',
    registerNote: 'academic',
    quizPrompt:
      'Urban planners rejected the {{blank}} between heritage preservation and affordable housing, insisting both were achievable.',
    acceptedQuizAnswers: ['dichotomy'],
  },
  {
    id: 'voc-c2-43',
    headword: 'axiomatic',
    partOfSpeech: 'adjective',
    level: 'C2',
    topic: 'Systemic Analysis & Academia',
    category: 'word_family',
    definition:
      'Self-evidently true or accepted as an unquestioned starting principle within a system.',
    collocations: [
      'taken as axiomatic',
      'axiomatic principle',
      'an axiomatic truth',
    ],
    wordFamily: ['axiom', 'axiomatically'],
    example:
      'In experimental physics, reproducibility has long been treated as axiomatic.',
    registerNote: 'academic',
    quizPrompt:
      'Among civil-aviation regulators, it is {{blank}} that no commercial schedule justifies skipping a checklist.',
    acceptedQuizAnswers: ['axiomatic'],
  },
  {
    id: 'voc-c2-44',
    headword: 'epistemology',
    partOfSpeech: 'noun',
    level: 'C2',
    topic: 'Systemic Analysis & Academia',
    category: 'word_family',
    definition:
      'The branch of philosophy concerned with the nature, sources, and limits of valid knowledge.',
    collocations: [
      'scientific epistemology',
      'questions of epistemology',
      'shift in epistemology',
    ],
    wordFamily: ['epistemological', 'epistemic'],
    example:
      'Machine-learning debates increasingly touch on epistemology: what counts as explanation versus pattern matching.',
    registerNote: 'academic',
    quizPrompt:
      'The seminar opened with {{blank}}, asking how historians verify testimony when written archives conflict.',
    acceptedQuizAnswers: ['epistemology'],
  },
  {
    id: 'voc-c2-45',
    headword: 'hermetic',
    partOfSpeech: 'adjective',
    level: 'C2',
    topic: 'Systemic Analysis & Academia',
    category: 'topic_lexis',
    definition:
      'Airtightly sealed, or so self-contained and obscure in jargon that outsiders cannot penetrate it.',
    collocations: [
      'hermetic jargon',
      'hermetically sealed',
      'hermetic academic subculture',
    ],
    wordFamily: ['hermetically'],
    example:
      'Overly hermetic theory risks isolating humanities departments from broader civic debate.',
    registerNote: 'academic',
    quizPrompt:
      'Readers praised the monograph for avoiding {{blank}} jargon and explaining concepts in plain English.',
    acceptedQuizAnswers: ['hermetic'],
  },
  {
    id: 'voc-c2-46',
    headword: 'parsimonious',
    partOfSpeech: 'adjective',
    level: 'C2',
    topic: 'Systemic Analysis & Academia',
    category: 'word_family',
    definition:
      'In science, favouring the simplest explanation with the fewest assumptions; in general use, excessively frugal.',
    collocations: [
      'a parsimonious model',
      'parsimonious explanation',
      'parsimonious with funding',
    ],
    wordFamily: ['parsimony', 'parsimoniously'],
    example:
      'Statisticians prefer a parsimonious regression model unless extra variables markedly improve out-of-sample fit.',
    registerNote: 'academic',
    quizPrompt:
      'Between two competing theories of equal accuracy, researchers usually favour the more {{blank}} account.',
    acceptedQuizAnswers: ['parsimonious'],
  },
  {
    id: 'voc-c2-47',
    headword: 'conflate',
    partOfSpeech: 'verb',
    level: 'C2',
    topic: 'Systemic Analysis & Academia',
    category: 'word_family',
    definition:
      'To combine two distinct ideas, phenomena, or categories into one as though they were identical.',
    collocations: [
      'conflate correlation with causation',
      'conflate two separate issues',
      'dangerously conflated',
    ],
    wordFamily: ['conflation'],
    example:
      'Policy papers sometimes conflate temporary skill mismatches with permanent structural unemployment.',
    registerNote: 'academic',
    quizPrompt:
      'Methodologists warned students not to {{blank}} statistical significance with practical importance.',
    acceptedQuizAnswers: ['conflate'],
  },
  {
    id: 'voc-c2-48',
    headword: 'delineate',
    partOfSpeech: 'verb',
    level: 'C2',
    topic: 'Systemic Analysis & Academia',
    category: 'word_family',
    definition:
      'To describe, map out, or mark the exact boundaries and features of a concept or system.',
    collocations: [
      'clearly delineate boundaries',
      'delineate responsibilities',
      'delineate stages of development',
    ],
    wordFamily: ['delineation'],
    example:
      'The charter carefully delineates where municipal policing powers end and federal jurisdiction begins.',
    registerNote: 'formal',
    quizPrompt:
      'Section two will {{blank}} the exact scope of the survey before turning to regional breakdowns.',
    acceptedQuizAnswers: ['delineate'],
  },
  {
    id: 'voc-c2-49',
    headword: 'tease out',
    partOfSpeech: 'phrasal verb',
    level: 'C2',
    topic: 'Systemic Analysis & Academia',
    category: 'phrasal_verb',
    definition:
      'To carefully separate and extract subtle information, distinctions, or causal threads from a complex whole.',
    collocations: [
      'tease out subtle distinctions',
      'tease out causal factors',
      'tease out the implications',
    ],
    example:
      'Controlled experiments helped researchers tease out the separate effects of sleep duration and light exposure.',
    registerNote: 'academic',
    quizPrompt:
      'Econometricians used panel data to {{blank}} the impact of training subsidies from broader wage growth.',
    acceptedQuizAnswers: ['tease out'],
  },
  {
    id: 'voc-c2-50',
    headword: 'iron out',
    partOfSpeech: 'phrasal verb',
    level: 'C2',
    topic: 'Systemic Analysis & Academia',
    category: 'phrasal_verb',
    definition:
      'To resolve minor flaws, inconsistencies, or practical difficulties in a system or agreement.',
    collocations: [
      'iron out inconsistencies',
      'iron out technical glitches',
      'iron out remaining differences',
    ],
    example:
      'Pilot testing in two clinics allowed engineers to iron out interface bugs before nationwide deployment.',
    registerNote: 'idiomatic',
    quizPrompt:
      'Co-authors spent the final week before submission trying to {{blank}} minor discrepancies in the bibliography.',
    acceptedQuizAnswers: ['iron out'],
  },

  // =========================================================================
  // 6. Idiomatic Binomials & Fixed Expressions (voc-c2-51 .. voc-c2-60)
  // =========================================================================
  {
    id: 'voc-c2-51',
    headword: 'part and parcel',
    partOfSpeech: 'binomial phrase',
    level: 'C2',
    topic: 'Idiomatic Binomials & Fixed Expressions',
    category: 'collocation_idiom',
    definition:
      'An essential, inseparable element of a wider situation or role that cannot be avoided.',
    collocations: [
      'part and parcel of the job',
      'part and parcel of urban life',
      'become part and parcel of',
    ],
    example:
      'Public scrutiny and parliamentary questioning are part and parcel of holding senior ministerial office.',
    registerNote: 'idiomatic',
    quizPrompt:
      'Occasional bad reviews are {{blank}} of publishing serious literary criticism.',
    acceptedQuizAnswers: ['part and parcel'],
  },
  {
    id: 'voc-c2-52',
    headword: 'by and large',
    partOfSpeech: 'binomial phrase',
    level: 'C2',
    topic: 'Idiomatic Binomials & Fixed Expressions',
    category: 'collocation_idiom',
    definition:
      'On the whole; considering most cases or aspects generally, despite minor exceptions.',
    collocations: [
      'by and large, the scheme worked',
      'remain accurate by and large',
    ],
    example:
      'By and large, the new congestion charge reduced delivery delays, though side streets saw brief spillovers.',
    registerNote: 'idiomatic',
    quizPrompt:
      'Despite isolated complaints about seating, delegates were, {{blank}}, impressed by the conference venue.',
    acceptedQuizAnswers: ['by and large'],
  },
  {
    id: 'voc-c2-53',
    headword: 'cut and dried',
    partOfSpeech: 'binomial phrase',
    level: 'C2',
    topic: 'Idiomatic Binomials & Fixed Expressions',
    category: 'collocation_idiom',
    definition:
      'Completely settled, straightforward, and clear-cut, leaving little room for debate.',
    collocations: [
      'far from cut and dried',
      'a cut-and-dried case',
      'never quite as cut and dried',
    ],
    example:
      'Ethical questions surrounding archival ownership are rarely as cut and dried as legal briefs suggest.',
    registerNote: 'idiomatic',
    quizPrompt:
      'At first the boundary dispute looked {{blank}}, until nineteenth-century survey maps surfaced.',
    acceptedQuizAnswers: ['cut and dried'],
  },
  {
    id: 'voc-c2-54',
    headword: 'wear and tear',
    partOfSpeech: 'binomial phrase',
    level: 'C2',
    topic: 'Idiomatic Binomials & Fixed Expressions',
    category: 'collocation_idiom',
    definition:
      'Gradual deterioration or damage resulting naturally from normal everyday use over time.',
    collocations: [
      'normal wear and tear',
      'withstand heavy wear and tear',
      'ordinary wear and tear',
    ],
    example:
      'Standard tenancy agreements distinguish between accidental damage and ordinary wear and tear.',
    registerNote: 'idiomatic',
    quizPrompt:
      'The warranty covers manufacturing defects in the frame, but not cosmetic {{blank}}.',
    acceptedQuizAnswers: ['wear and tear'],
  },
  {
    id: 'voc-c2-55',
    headword: 'checks and balances',
    partOfSpeech: 'binomial phrase',
    level: 'C2',
    topic: 'Idiomatic Binomials & Fixed Expressions',
    category: 'collocation_idiom',
    definition:
      'Institutional mechanisms that distribute power across separate branches so no single authority goes unchecked.',
    collocations: [
      'constitutional checks and balances',
      'system of checks and balances',
      'erode checks and balances',
    ],
    example:
      'Independent courts and parliamentary audit committees form vital checks and balances in any democracy.',
    registerNote: 'formal',
    quizPrompt:
      'Legal scholars warned that bypassing legislative oversight weakens essential {{blank}}.',
    acceptedQuizAnswers: ['checks and balances'],
  },
  {
    id: 'voc-c2-56',
    headword: 'trial and error',
    partOfSpeech: 'binomial phrase',
    level: 'C2',
    topic: 'Idiomatic Binomials & Fixed Expressions',
    category: 'collocation_idiom',
    definition:
      'The process of discovering an effective method by testing different approaches and learning from failures.',
    collocations: [
      'learn through trial and error',
      'months of trial and error',
      'painstaking trial and error',
    ],
    example:
      'Early ceramicists perfected high-temperature glazes through generations of patient trial and error.',
    registerNote: 'idiomatic',
    quizPrompt:
      'Even with computer simulations, calibrating acoustic panels in a historic hall involves considerable {{blank}}.',
    acceptedQuizAnswers: ['trial and error'],
  },
  {
    id: 'voc-c2-57',
    headword: 'high and dry',
    partOfSpeech: 'binomial phrase',
    level: 'C2',
    topic: 'Idiomatic Binomials & Fixed Expressions',
    category: 'collocation_idiom',
    definition:
      'Abandoned in a helpless or difficult position without support, resources, or an alternative.',
    collocations: [
      'leave someone high and dry',
      'stranded high and dry',
    ],
    example:
      'When the regional airline folded overnight, thousands of holidaymakers were left high and dry.',
    registerNote: 'idiomatic',
    quizPrompt:
      'Sudden cancellation of the grant left several field researchers {{blank}} halfway through data collection.',
    acceptedQuizAnswers: ['high and dry'],
  },
  {
    id: 'voc-c2-58',
    headword: 'null and void',
    partOfSpeech: 'binomial phrase',
    level: 'C2',
    topic: 'Idiomatic Binomials & Fixed Expressions',
    category: 'collocation_idiom',
    definition:
      'Having no legal force or binding validity; officially cancelled as though never in effect.',
    collocations: [
      'declare a contract null and void',
      'render an agreement null and void',
    ],
    example:
      'Because the signature had not been properly witnessed, the court declared the deed null and void.',
    registerNote: 'formal',
    quizPrompt:
      'Failing to disclose prior structural defects renders the insurance policy {{blank}}.',
    acceptedQuizAnswers: ['null and void'],
  },
  {
    id: 'voc-c2-59',
    headword: 'to all intents and purposes',
    partOfSpeech: 'fixed expression',
    level: 'C2',
    topic: 'Idiomatic Binomials & Fixed Expressions',
    category: 'collocation_idiom',
    definition:
      'In every practical respect or effect, even if not technically or officially stated.',
    collocations: [
      'to all intents and purposes, the project was finished',
      'effectively defunct to all intents and purposes',
    ],
    example:
      'Though the branch stayed listed in directories, it was to all intents and purposes closed.',
    registerNote: 'formal',
    quizPrompt:
      'Once the ferry lost its mooring licence, the island’s winter supply line was, {{blank}}, severed.',
    acceptedQuizAnswers: ['to all intents and purposes'],
  },
  {
    id: 'voc-c2-60',
    headword: 'for good measure',
    partOfSpeech: 'fixed expression',
    level: 'C2',
    topic: 'Idiomatic Binomials & Fixed Expressions',
    category: 'collocation_idiom',
    definition:
      'Added as an extra, generous, or precautionary item beyond what was strictly required.',
    collocations: [
      'throw in a bonus for good measure',
      'add a final clause for good measure',
    ],
    example:
      'The conductor programmed a lively encore—and added a second waltz for good measure.',
    registerNote: 'idiomatic',
    quizPrompt:
      'After verifying the figures twice, the accountant ran a third cross-check {{blank}}.',
    acceptedQuizAnswers: ['for good measure'],
  },
];
