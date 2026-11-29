import type { VocabularyEntry } from '../../types/workbook';

export const C1_VOCABULARY: VocabularyEntry[] = [
  // =========================================================================
  // 1. Academic & Research Discourse (voc-c1-01 .. voc-c1-10)
  // =========================================================================
  {
    id: 'voc-c1-01',
    headword: 'corroborate',
    partOfSpeech: 'verb',
    level: 'C1',
    topic: 'Academic & Research Discourse',
    category: 'topic_lexis',
    definition:
      'To confirm or give independent support to a statement, theory, or finding with new evidence.',
    collocations: [
      'corroborate a hypothesis',
      'corroborate eyewitness accounts',
      'independently corroborated findings',
    ],
    wordFamily: ['corroboration', 'corroborative', 'uncorroborated'],
    example:
      'Ice-core samples from Antarctica corroborate satellite records of rapid atmospheric warming.',
    registerNote: 'academic',
    quizPrompt:
      'Archival letters discovered last year {{blank}} the historian’s claim that the treaty was drafted in secret.',
    acceptedQuizAnswers: ['corroborate', 'corroborated'],
  },
  {
    id: 'voc-c1-02',
    headword: 'substantiate',
    partOfSpeech: 'verb',
    level: 'C1',
    topic: 'Academic & Research Discourse',
    category: 'word_family',
    definition:
      'To provide concrete proof or solid evidence showing that an allegation or argument is true.',
    collocations: [
      'substantiate a claim',
      'fail to substantiate',
      'unsubstantiated allegations',
    ],
    wordFamily: ['substantiation', 'substantiated', 'unsubstantiated', 'substantial'],
    example:
      'The review panel dismissed the complaint because the author could not substantiate the figures.',
    registerNote: 'formal',
    quizPrompt:
      'Without longitudinal clinical data, the research team could not {{blank}} their bold claim about recovery rates.',
    acceptedQuizAnswers: ['substantiate'],
  },
  {
    id: 'voc-c1-03',
    headword: 'empirical',
    partOfSpeech: 'adjective',
    level: 'C1',
    topic: 'Academic & Research Discourse',
    category: 'topic_lexis',
    definition:
      'Based on observation, measurement, or experiment rather than pure theory or intuition.',
    collocations: [
      'empirical evidence',
      'empirical study',
      'lack empirical backing',
    ],
    wordFamily: ['empirically', 'empiricism', 'empiricist'],
    example:
      'While the model is mathematically elegant, it still lacks empirical validation in real-world classrooms.',
    registerNote: 'academic',
    quizPrompt:
      'The report distinguishes between speculative commentary and conclusions grounded in {{blank}} observation.',
    acceptedQuizAnswers: ['empirical'],
  },
  {
    id: 'voc-c1-04',
    headword: 'extrapolate',
    partOfSpeech: 'verb',
    level: 'C1',
    topic: 'Academic & Research Discourse',
    category: 'word_family',
    definition:
      'To estimate or infer an unknown trend or conclusion by extending known data beyond the observed range.',
    collocations: [
      'extrapolate from a sample',
      'extrapolate future trends',
      'danger of over-extrapolating',
    ],
    wordFamily: ['extrapolation', 'extrapolative'],
    example:
      'Demographers caution against extrapolating long-term population trends from a single unusual decade.',
    registerNote: 'academic',
    quizPrompt:
      'Analysts should be wary of trying to {{blank}} nationwide voting habits from a small urban survey.',
    acceptedQuizAnswers: ['extrapolate'],
  },
  {
    id: 'voc-c1-05',
    headword: 'discrepancy',
    partOfSpeech: 'noun',
    level: 'C1',
    topic: 'Academic & Research Discourse',
    category: 'topic_lexis',
    definition:
      'An unexpected difference between two figures, accounts, or sets of facts that ought to match.',
    collocations: [
      'a glaring discrepancy',
      'account for a discrepancy',
      'discrepancy between datasets',
    ],
    wordFamily: ['discrepant'],
    example:
      'Auditors noticed a sharp discrepancy between the regional sales logs and the central warehouse ledger.',
    registerNote: 'formal',
    quizPrompt:
      'The lab repeated the assay three times to explain the {{blank}} between the morning and afternoon readings.',
    acceptedQuizAnswers: ['discrepancy'],
  },
  {
    id: 'voc-c1-06',
    headword: 'premise',
    partOfSpeech: 'noun',
    level: 'C1',
    topic: 'Academic & Research Discourse',
    category: 'topic_lexis',
    definition:
      'A foundational assumption or proposition from which an argument or line of reasoning is developed.',
    collocations: [
      'a flawed premise',
      'proceed from the premise that',
      'underlying premise',
    ],
    wordFamily: ['premised'],
    example:
      'His entire critique rests on the questionable premise that productivity automatically rises with longer hours.',
    registerNote: 'academic',
    quizPrompt:
      'The paper challenges the widespread {{blank}} that early specialisation always produces superior expertise.',
    acceptedQuizAnswers: ['premise'],
  },
  {
    id: 'voc-c1-07',
    headword: 'caveat',
    partOfSpeech: 'noun',
    level: 'C1',
    topic: 'Academic & Research Discourse',
    category: 'topic_lexis',
    definition:
      'A warning or qualifying condition attached to a statement so that it is not misunderstood or overgeneralised.',
    collocations: [
      'an important caveat',
      'with the caveat that',
      'add a caveat',
    ],
    example:
      'The authors endorse the policy, with the crucial caveat that rural clinics will need transitional funding.',
    registerNote: 'formal',
    quizPrompt:
      'The projections look encouraging, though we must add one important {{blank}}: they assume energy prices stay stable.',
    acceptedQuizAnswers: ['caveat'],
  },
  {
    id: 'voc-c1-08',
    headword: 'delve into',
    partOfSpeech: 'phrasal verb',
    level: 'C1',
    topic: 'Academic & Research Discourse',
    category: 'phrasal_verb',
    definition:
      'To investigate a subject, archive, or problem thoroughly in order to uncover detailed information.',
    collocations: [
      'delve into the archives',
      'delve deeper into the causes',
      'delve into technical details',
    ],
    example:
      'In the third chapter, the biographer delves into previously classified correspondence from the 1950s.',
    registerNote: 'formal',
    quizPrompt:
      'Rather than offering a surface summary, the documentary will {{blank}} the financial records behind the merger.',
    acceptedQuizAnswers: ['delve into'],
  },
  {
    id: 'voc-c1-09',
    headword: 'boil down to',
    partOfSpeech: 'phrasal verb',
    level: 'C1',
    topic: 'Academic & Research Discourse',
    category: 'phrasal_verb',
    definition:
      'To have a particular issue or principle as the essential, simplified core after complexities are stripped away.',
    collocations: [
      'boil down to a single choice',
      'essentially boil down to',
      'boil down to cost and reliability',
    ],
    example:
      'For all its technical jargon, the debate over grid storage boils down to cost and seasonal reliability.',
    registerNote: 'idiomatic',
    quizPrompt:
      'Most disagreements in the committee ultimately {{blank}} how much autonomy local directors should retain.',
    acceptedQuizAnswers: ['boil down to'],
  },
  {
    id: 'voc-c1-10',
    headword: 'bear out',
    partOfSpeech: 'phrasal verb',
    level: 'C1',
    topic: 'Academic & Research Discourse',
    category: 'phrasal_verb',
    definition:
      'To confirm or support the truth of a prediction, theory, or earlier statement.',
    collocations: [
      'bear out a prediction',
      'be borne out by evidence',
      'subsequent events bore out',
    ],
    example:
      'Early doubts about the vaccine’s durability were not borne out by the five-year follow-up trials.',
    registerNote: 'formal',
    quizPrompt:
      'Field observations over the next decade have largely {{blank}} the ecologist’s original warning.',
    acceptedQuizAnswers: ['borne out', 'born out'],
  },

  // =========================================================================
  // 2. Governance, Policy & Ethics (voc-c1-11 .. voc-c1-20)
  // =========================================================================
  {
    id: 'voc-c1-11',
    headword: 'accountability',
    partOfSpeech: 'noun',
    level: 'C1',
    topic: 'Governance, Policy & Ethics',
    category: 'word_family',
    definition:
      'The obligation of institutions or decision-makers to explain their actions and accept responsibility for outcomes.',
    collocations: [
      'democratic accountability',
      'mechanisms of accountability',
      'demand greater accountability',
    ],
    wordFamily: ['accountable', 'unaccountable', 'accountably'],
    example:
      'Campaigners argued that outsourcing detention centres blurred lines of public accountability.',
    registerNote: 'formal',
    quizPrompt:
      'Independent oversight boards are essential to ensure genuine {{blank}} when public funds are spent.',
    acceptedQuizAnswers: ['accountability'],
  },
  {
    id: 'voc-c1-12',
    headword: 'stringent',
    partOfSpeech: 'adjective',
    level: 'C1',
    topic: 'Governance, Policy & Ethics',
    category: 'topic_lexis',
    definition:
      'Strict, precise, and rigorously enforced, leaving little room for exceptions or lax interpretation.',
    collocations: [
      'stringent regulations',
      'stringent safety standards',
      'meet stringent criteria',
    ],
    wordFamily: ['stringently', 'stringency'],
    example:
      'Pharmaceutical manufacturers must satisfy stringent purity tests before a batch reaches hospital pharmacies.',
    registerNote: 'formal',
    quizPrompt:
      'Following the bridge collapse, the ministry introduced {{blank}} inspection rules for all ageing infrastructure.',
    acceptedQuizAnswers: ['stringent'],
  },
  {
    id: 'voc-c1-13',
    headword: 'infringe',
    partOfSpeech: 'verb',
    level: 'C1',
    topic: 'Governance, Policy & Ethics',
    category: 'word_family',
    definition:
      'To violate or encroach upon someone’s legal rights, freedom, or established rules.',
    collocations: [
      'infringe civil liberties',
      'infringe on privacy',
      'infringe copyright law',
    ],
    wordFamily: ['infringement', 'infringing'],
    example:
      'The high court ruled that warrantless phone tracking would infringe on citizens’ constitutional privacy.',
    registerNote: 'formal',
    quizPrompt:
      'Critics warned that the emergency surveillance bill could {{blank}} on journalists’ right to protect sources.',
    acceptedQuizAnswers: ['infringe'],
  },
  {
    id: 'voc-c1-14',
    headword: 'redress',
    partOfSpeech: 'verb',
    level: 'C1',
    topic: 'Governance, Policy & Ethics',
    category: 'topic_lexis',
    definition:
      'To correct an unfair situation, imbalance, or past wrong by offering remedy or compensation.',
    collocations: [
      'redress an imbalance',
      'redress past grievances',
      'seek legal redress',
    ],
    wordFamily: ['redressable', 'unredressed'],
    example:
      'Regional grants were designed to redress decades of uneven investment between coastal and inland towns.',
    registerNote: 'formal',
    quizPrompt:
      'The ombudsman’s new powers are intended to {{blank}} systemic inequities in housing allocation.',
    acceptedQuizAnswers: ['redress'],
  },
  {
    id: 'voc-c1-15',
    headword: 'discretion',
    partOfSpeech: 'noun',
    level: 'C1',
    topic: 'Governance, Policy & Ethics',
    category: 'topic_lexis',
    definition:
      'The freedom and judgement to decide how to act in a particular situation within broad rules.',
    collocations: [
      'at the discretion of',
      'exercise judicial discretion',
      'wide margin of discretion',
    ],
    wordFamily: ['discretionary', 'discreet', 'discreetly'],
    example:
      'Sentencing guidelines leave judges considerable discretion when mitigating circumstances are proven.',
    registerNote: 'formal',
    quizPrompt:
      'Fee waivers are not automatic; they are granted at the {{blank}} of the admissions committee.',
    acceptedQuizAnswers: ['discretion'],
  },
  {
    id: 'voc-c1-16',
    headword: 'consensus',
    partOfSpeech: 'noun',
    level: 'C1',
    topic: 'Governance, Policy & Ethics',
    category: 'topic_lexis',
    definition:
      'General agreement reached among members of a group or body of experts.',
    collocations: [
      'reach a consensus',
      'broad scientific consensus',
      'bipartisan consensus',
    ],
    wordFamily: ['consensual'],
    example:
      'After six months of hearings, the cross-party committee finally reached a consensus on water pricing.',
    registerNote: 'formal',
    quizPrompt:
      'Although minor clauses remained contested, delegates achieved a broad {{blank}} on the emissions target.',
    acceptedQuizAnswers: ['consensus'],
  },
  {
    id: 'voc-c1-17',
    headword: 'clamp down on',
    partOfSpeech: 'phrasal verb',
    level: 'C1',
    topic: 'Governance, Policy & Ethics',
    category: 'phrasal_verb',
    definition:
      'To take firm, decisive official action to stop or restrict illegal, harmful, or disorderly activity.',
    collocations: [
      'clamp down on tax evasion',
      'clamp down on illegal logging',
      'promise to clamp down on',
    ],
    wordFamily: ['clampdown'],
    example:
      'Regulators pledged to clamp down on shell companies used to conceal beneficial ownership.',
    registerNote: 'journalistic',
    quizPrompt:
      'The revenue authority launched a task force to {{blank}} offshore invoicing schemes.',
    acceptedQuizAnswers: ['clamp down on'],
  },
  {
    id: 'voc-c1-18',
    headword: 'set a precedent',
    partOfSpeech: 'collocation / phrase',
    level: 'C1',
    topic: 'Governance, Policy & Ethics',
    category: 'collocation_idiom',
    definition:
      'To establish an earlier decision or example that guides or justifies how similar cases are treated later.',
    collocations: [
      'set a dangerous precedent',
      'set a legal precedent',
      'follow an established precedent',
    ],
    example:
      'Legal scholars noted that granting immunity in this case would set a troubling precedent for future audits.',
    registerNote: 'formal',
    quizPrompt:
      'The tribunal’s decision on algorithmic hiring could {{blank}} for employment disputes across the sector.',
    acceptedQuizAnswers: ['set a precedent'],
  },
  {
    id: 'voc-c1-19',
    headword: 'unilateral',
    partOfSpeech: 'adjective',
    level: 'C1',
    topic: 'Governance, Policy & Ethics',
    category: 'word_family',
    definition:
      'Undertaken by one side or state alone without the agreement or participation of other parties.',
    collocations: [
      'unilateral action',
      'unilateral sanctions',
      'declare a unilateral ceasefire',
    ],
    wordFamily: ['unilaterally', 'unilateralism', 'bilateral', 'multilateral'],
    example:
      'Neighbouring states condemned the unilateral border closure, calling instead for joint customs talks.',
    registerNote: 'formal',
    quizPrompt:
      'Diplomats warned that {{blank}} tariffs would undermine ongoing multilateral trade negotiations.',
    acceptedQuizAnswers: ['unilateral'],
  },
  {
    id: 'voc-c1-20',
    headword: 'complicit',
    partOfSpeech: 'adjective',
    level: 'C1',
    topic: 'Governance, Policy & Ethics',
    category: 'topic_lexis',
    definition:
      'Involved with others in an unlawful, unethical, or morally questionable act, often by tolerating or concealing it.',
    collocations: [
      'complicit in a cover-up',
      'become complicit through silence',
      'morally complicit',
    ],
    wordFamily: ['complicity'],
    example:
      'The inquiry concluded that senior managers were complicit in suppressing safety complaints.',
    registerNote: 'formal',
    quizPrompt:
      'Whistleblowers alleged that external auditors had been {{blank}} in disguising the company’s debt.',
    acceptedQuizAnswers: ['complicit'],
  },

  // =========================================================================
  // 3. Economics & Globalisation (voc-c1-21 .. voc-c1-30)
  // =========================================================================
  {
    id: 'voc-c1-21',
    headword: 'disparity',
    partOfSpeech: 'noun',
    level: 'C1',
    topic: 'Economics & Globalisation',
    category: 'topic_lexis',
    definition:
      'A marked and often unfair difference between two levels, conditions, or groups.',
    collocations: [
      'widening income disparity',
      'regional disparity',
      'narrow the disparity',
    ],
    wordFamily: ['disparate'],
    example:
      'High-speed broadband rollout has exposed a persistent disparity between metropolitan hubs and remote villages.',
    registerNote: 'formal',
    quizPrompt:
      'Economists linked rising social frustration to the growing {{blank}} between executive pay and median wages.',
    acceptedQuizAnswers: ['disparity'],
  },
  {
    id: 'voc-c1-22',
    headword: 'stagnation',
    partOfSpeech: 'noun',
    level: 'C1',
    topic: 'Economics & Globalisation',
    category: 'word_family',
    definition:
      'A prolonged period in which an economy, market, or sector shows little or no growth or progress.',
    collocations: [
      'economic stagnation',
      'wage stagnation',
      'break out of stagnation',
    ],
    wordFamily: ['stagnate', 'stagnant'],
    example:
      'Years of demographic ageing and weak investment pushed the manufacturing belt into prolonged stagnation.',
    registerNote: 'academic',
    quizPrompt:
      'Low productivity and sluggish consumer demand left the country facing a decade of {{blank}}.',
    acceptedQuizAnswers: ['stagnation'],
  },
  {
    id: 'voc-c1-23',
    headword: 'volatile',
    partOfSpeech: 'adjective',
    level: 'C1',
    topic: 'Economics & Globalisation',
    category: 'word_family',
    definition:
      'Liable to change rapidly and unpredictably, especially for the worse, in prices, politics, or mood.',
    collocations: [
      'volatile commodity markets',
      'volatile exchange rate',
      'remain highly volatile',
    ],
    wordFamily: ['volatility'],
    example:
      'Airlines hedge fuel purchases months ahead to protect margins against volatile crude oil prices.',
    registerNote: 'journalistic',
    quizPrompt:
      'Small exporters struggle to plan capital expenditure when foreign exchange rates remain this {{blank}}.',
    acceptedQuizAnswers: ['volatile'],
  },
  {
    id: 'voc-c1-24',
    headword: 'subsidise',
    partOfSpeech: 'verb',
    level: 'C1',
    topic: 'Economics & Globalisation',
    category: 'topic_lexis',
    definition:
      'To pay part of the cost of producing a good or providing a service, usually via public funds, to keep prices affordable or encourage adoption.',
    collocations: [
      'subsidise public transport',
      'heavily subsidised agriculture',
      'subsidise green technology',
    ],
    wordFamily: ['subsidy', 'subsidised', 'subsidisation'],
    example:
      'Several municipalities subsidise commuter rail passes to curb peak-hour road congestion.',
    registerNote: 'formal',
    quizPrompt:
      'Lawmakers agreed to {{blank}} domestic heat-pump installations so lower-income households could afford the transition.',
    acceptedQuizAnswers: ['subsidise', 'subsidize'],
  },
  {
    id: 'voc-c1-25',
    headword: 'lucrative',
    partOfSpeech: 'adjective',
    level: 'C1',
    topic: 'Economics & Globalisation',
    category: 'topic_lexis',
    definition:
      'Producing a large amount of profit or financial reward.',
    collocations: [
      'a lucrative contract',
      'lucrative export market',
      'prove highly lucrative',
    ],
    wordFamily: ['lucratively', 'lucrativeness'],
    example:
      'Licensing proprietary battery chemistry proved far more lucrative than assembling finished vehicles.',
    registerNote: 'journalistic',
    quizPrompt:
      'The logistics firm beat three rivals to secure a {{blank}} ten-year port management concession.',
    acceptedQuizAnswers: ['lucrative'],
  },
  {
    id: 'voc-c1-26',
    headword: 'austerity',
    partOfSpeech: 'noun',
    level: 'C1',
    topic: 'Economics & Globalisation',
    category: 'topic_lexis',
    definition:
      'Strict government economic policies that reduce public spending and raise taxes to cut budget deficits.',
    collocations: [
      'austerity measures',
      'era of fiscal austerity',
      'impose austerity',
    ],
    wordFamily: ['austere'],
    example:
      'Municipal libraries were among the first services cut during the post-crisis austerity drive.',
    registerNote: 'journalistic',
    quizPrompt:
      'Protesters marched against the proposed {{blank}} measures, arguing that spending cuts would deepen the recession.',
    acceptedQuizAnswers: ['austerity'],
  },
  {
    id: 'voc-c1-27',
    headword: 'offset',
    partOfSpeech: 'verb',
    level: 'C1',
    topic: 'Economics & Globalisation',
    category: 'topic_lexis',
    definition:
      'To counterbalance or compensate for an undesirable cost, effect, or loss with an equivalent positive measure.',
    collocations: [
      'offset rising costs',
      'offset carbon emissions',
      'more than offset the decline',
    ],
    example:
      'Efficiency gains in packaging helped offset higher freight charges across Europe.',
    registerNote: 'formal',
    quizPrompt:
      'Stronger tourism revenues helped {{blank}} the seasonal downturn in agricultural exports.',
    acceptedQuizAnswers: ['offset'],
  },
  {
    id: 'voc-c1-28',
    headword: 'drive up',
    partOfSpeech: 'phrasal verb',
    level: 'C1',
    topic: 'Economics & Globalisation',
    category: 'phrasal_verb',
    definition:
      'To cause prices, costs, wages, or demand to rise sharply.',
    collocations: [
      'drive up inflation',
      'drive up housing costs',
      'drive up borrowing rates',
    ],
    example:
      'Bottlenecks at major container ports threatened to drive up retail prices ahead of winter.',
    registerNote: 'journalistic',
    quizPrompt:
      'Speculative buying and limited land supply continue to {{blank}} urban apartment rents.',
    acceptedQuizAnswers: ['drive up'],
  },
  {
    id: 'voc-c1-29',
    headword: 'bail out',
    partOfSpeech: 'phrasal verb',
    level: 'C1',
    topic: 'Economics & Globalisation',
    category: 'phrasal_verb',
    definition:
      'To rescue a failing company, bank, or economy from financial collapse by injecting emergency funds.',
    collocations: [
      'bail out a struggling bank',
      'refuse to bail out',
      'taxpayer-funded bailout',
    ],
    wordFamily: ['bailout'],
    example:
      'Voters grew resentful when the treasury stepped in to bail out mismanaged commercial lenders.',
    registerNote: 'journalistic',
    quizPrompt:
      'Parliament debated whether the central bank should {{blank}} the insolvent utility or allow creditors to absorb the loss.',
    acceptedQuizAnswers: ['bail out'],
  },
  {
    id: 'voc-c1-30',
    headword: 'take its toll',
    partOfSpeech: 'collocation / phrase',
    level: 'C1',
    topic: 'Economics & Globalisation',
    category: 'collocation_idiom',
    definition:
      'To cause gradual but serious damage, hardship, or exhaustion over time.',
    collocations: [
      'take its toll on household budgets',
      'take a heavy toll',
      'begin to take its toll',
    ],
    example:
      'Persistent supply disruptions began to take their toll on small component manufacturers.',
    registerNote: 'idiomatic',
    quizPrompt:
      'Two years of elevated interest rates have started to {{blank}} on commercial property developers.',
    acceptedQuizAnswers: ['take their toll', 'take its toll'],
  },

  // =========================================================================
  // 4. Culture, Arts & Critique (voc-c1-31 .. voc-c1-40)
  // =========================================================================
  {
    id: 'voc-c1-31',
    headword: 'evocative',
    partOfSpeech: 'adjective',
    level: 'C1',
    topic: 'Culture, Arts & Critique',
    category: 'word_family',
    definition:
      'Bringing strong images, memories, or emotions vividly to mind.',
    collocations: [
      'evocative prose',
      'deeply evocative score',
      'evocative of childhood',
    ],
    wordFamily: ['evoke', 'evocation', 'evocatively'],
    example:
      'The exhibition pairs monochrome street photography with an evocative soundscape of harbour bells.',
    registerNote: 'literary',
    quizPrompt:
      'Reviewers praised the novel’s {{blank}} descriptions of post-war dockland life.',
    acceptedQuizAnswers: ['evocative'],
  },
  {
    id: 'voc-c1-32',
    headword: 'nuanced',
    partOfSpeech: 'adjective',
    level: 'C1',
    topic: 'Culture, Arts & Critique',
    category: 'topic_lexis',
    definition:
      'Characterised by subtle shades of meaning, complexity, and sensitivity rather than crude oversimplification.',
    collocations: [
      'a nuanced portrayal',
      'nuanced understanding',
      'a more nuanced critique',
    ],
    wordFamily: ['nuance'],
    example:
      'Unlike earlier biopics, the film offers a nuanced portrait of the composer’s political compromises.',
    registerNote: 'formal',
    quizPrompt:
      'Rather than dividing characters into heroes and villains, the playwright offers a {{blank}} study of ambition.',
    acceptedQuizAnswers: ['nuanced'],
  },
  {
    id: 'voc-c1-33',
    headword: 'derivative',
    partOfSpeech: 'adjective',
    level: 'C1',
    topic: 'Culture, Arts & Critique',
    category: 'word_family',
    definition:
      'Unoriginal and overly dependent on earlier works or familiar conventions.',
    collocations: [
      'derivative plot',
      'dismissed as derivative',
      'stylistically derivative',
    ],
    wordFamily: ['derive', 'derivation', 'derivatively'],
    example:
      'Though technically polished, the sequel feels derivative of far bolder sci-fi thrillers from the 1990s.',
    registerNote: 'formal',
    quizPrompt:
      'Critics felt the debut album was overly {{blank}}, borrowing riffs wholesale from better-known indie bands.',
    acceptedQuizAnswers: ['derivative'],
  },
  {
    id: 'voc-c1-34',
    headword: 'poignant',
    partOfSpeech: 'adjective',
    level: 'C1',
    topic: 'Culture, Arts & Critique',
    category: 'topic_lexis',
    definition:
      'Evoking a keen sense of sadness, regret, or tender nostalgia.',
    collocations: [
      'a poignant reminder',
      'poignant final scene',
      'deeply poignant',
    ],
    wordFamily: ['poignancy', 'poignantly'],
    example:
      'The museum’s closing gallery displays handwritten postcards as a poignant reminder of ordinary lives disrupted by war.',
    registerNote: 'literary',
    quizPrompt:
      'The cello solo provides a {{blank}} conclusion to an otherwise brisk and satirical stage play.',
    acceptedQuizAnswers: ['poignant'],
  },
  {
    id: 'voc-c1-35',
    headword: 'aesthetic',
    partOfSpeech: 'adjective',
    level: 'C1',
    topic: 'Culture, Arts & Critique',
    category: 'topic_lexis',
    definition:
      'Concerned with beauty, artistic taste, and visual or sensory appreciation.',
    collocations: [
      'aesthetic appeal',
      'purely aesthetic grounds',
      'distinctive aesthetic vision',
    ],
    wordFamily: ['aesthetics', 'aesthetically', 'aesthete'],
    example:
      'The architect balanced strict thermal efficiency with a clean, understated aesthetic sensibility.',
    registerNote: 'academic',
    quizPrompt:
      'Conservators debated whether to restore the façade on structural or purely {{blank}} grounds.',
    acceptedQuizAnswers: ['aesthetic'],
  },
  {
    id: 'voc-c1-36',
    headword: 'ephemeral',
    partOfSpeech: 'adjective',
    level: 'C1',
    topic: 'Culture, Arts & Critique',
    category: 'topic_lexis',
    definition:
      'Lasting for only a brief time; fleeting and transitory.',
    collocations: [
      'ephemeral fame',
      'ephemeral art installation',
      'ephemeral digital trends',
    ],
    wordFamily: ['ephemerality', 'ephemera'],
    example:
      'Ice sculptures and chalk murals celebrate the ephemeral nature of public performance.',
    registerNote: 'literary',
    quizPrompt:
      'Online celebrity can be strikingly {{blank}}, fading as rapidly as the viral clip that sparked it.',
    acceptedQuizAnswers: ['ephemeral'],
  },
  {
    id: 'voc-c1-37',
    headword: 'juxtapose',
    partOfSpeech: 'verb',
    level: 'C1',
    topic: 'Culture, Arts & Critique',
    category: 'word_family',
    definition:
      'To place two contrasting images, ideas, or scenes side by side to highlight their differences or create irony.',
    collocations: [
      'juxtapose contrasting images',
      'sharply juxtaposed',
      'juxtapose past and present',
    ],
    wordFamily: ['juxtaposition'],
    example:
      'The curator chose to juxtapose gilded court portraits with stark industrial sketches from the same year.',
    registerNote: 'academic',
    quizPrompt:
      'In the opening montage, the director chose to {{blank}} banquet scenes with footage of empty soup kitchens.',
    acceptedQuizAnswers: ['juxtapose'],
  },
  {
    id: 'voc-c1-38',
    headword: 'stand the test of time',
    partOfSpeech: 'idiom / phrase',
    level: 'C1',
    topic: 'Culture, Arts & Critique',
    category: 'collocation_idiom',
    definition:
      'To remain respected, relevant, and valued over many decades or generations.',
    collocations: [
      'built to stand the test of time',
      'rarely stand the test of time',
      'prove able to stand the test of time',
    ],
    example:
      'While many topical satires date quickly, her sharpest essays have stood the test of time.',
    registerNote: 'idiomatic',
    quizPrompt:
      'Only a handful of experimental novels from that decade have managed to {{blank}}.',
    acceptedQuizAnswers: ['stand the test of time'],
  },
  {
    id: 'voc-c1-39',
    headword: 'resonate with',
    partOfSpeech: 'phrasal verb',
    level: 'C1',
    topic: 'Culture, Arts & Critique',
    category: 'phrasal_verb',
    definition:
      'To strike a deep emotional or intellectual chord with an audience because it reflects their own experience.',
    collocations: [
      'resonate with younger audiences',
      'deeply resonate with readers',
      'continue to resonate with',
    ],
    wordFamily: ['resonance', 'resonant'],
    example:
      'Themes of displacement and belonging in the memoir continue to resonate with international readers.',
    registerNote: 'journalistic',
    quizPrompt:
      'The playwright’s quiet humour seemed to {{blank}} audiences far beyond her home city.',
    acceptedQuizAnswers: ['resonate with'],
  },
  {
    id: 'voc-c1-40',
    headword: 'acclaim',
    partOfSpeech: 'noun',
    level: 'C1',
    topic: 'Culture, Arts & Critique',
    category: 'collocation_idiom',
    definition:
      'Enthusiastic public praise and critical approval for an artistic, scholarly, or civic achievement.',
    collocations: [
      'critical acclaim',
      'earn widespread acclaim',
      'greeted with universal acclaim',
    ],
    wordFamily: ['acclaimed'],
    example:
      'After years of modest print runs, her fourth collection of short stories drew widespread critical acclaim.',
    registerNote: 'journalistic',
    quizPrompt:
      'The chamber orchestra’s recording of lesser-known baroque concertos won international critical {{blank}}.',
    acceptedQuizAnswers: ['acclaim'],
  },

  // =========================================================================
  // 5. Cognition, Change & Risk (voc-c1-41 .. voc-c1-50)
  // =========================================================================
  {
    id: 'voc-c1-41',
    headword: 'complacent',
    partOfSpeech: 'adjective',
    level: 'C1',
    topic: 'Cognition, Change & Risk',
    category: 'word_family',
    definition:
      'Unwisely satisfied with current success or safety, and therefore failing to notice emerging risks.',
    collocations: [
      'grow complacent',
      'complacent attitude toward security',
      'cannot afford to be complacent',
    ],
    wordFamily: ['complacency', 'complacently'],
    example:
      'Having dominated the market for a decade, the software vendor grew complacent about mobile rivals.',
    registerNote: 'formal',
    quizPrompt:
      'Emergency planners warned residents not to become {{blank}} simply because recent storms had spared the coast.',
    acceptedQuizAnswers: ['complacent'],
  },
  {
    id: 'voc-c1-42',
    headword: 'preconception',
    partOfSpeech: 'noun',
    level: 'C1',
    topic: 'Cognition, Change & Risk',
    category: 'word_family',
    definition:
      'An idea or opinion formed in advance before having full knowledge or direct evidence.',
    collocations: [
      'challenge preconceptions',
      'set aside preconceptions',
      'deep-rooted preconception',
    ],
    wordFamily: ['preconceived'],
    example:
      'Working alongside apprentices quickly overturned his preconceptions about vocational training.',
    registerNote: 'formal',
    quizPrompt:
      'Fieldwork requires researchers to set aside every {{blank}} and listen to what participants actually say.',
    acceptedQuizAnswers: ['preconception'],
  },
  {
    id: 'voc-c1-43',
    headword: 'inadvertently',
    partOfSpeech: 'adverb',
    level: 'C1',
    topic: 'Cognition, Change & Risk',
    category: 'word_family',
    definition:
      'Accidentally and without intending to, often through oversight or distraction.',
    collocations: [
      'inadvertently reveal',
      'inadvertently trigger a delay',
      'inadvertently reinforce bias',
    ],
    wordFamily: ['inadvertent', 'inadvertence'],
    example:
      'By attaching the unredacted spreadsheet, the clerk inadvertently disclosed confidential salary bands.',
    registerNote: 'formal',
    quizPrompt:
      'A poorly worded software prompt may {{blank}} steer users toward selecting the costlier option.',
    acceptedQuizAnswers: ['inadvertently'],
  },
  {
    id: 'voc-c1-44',
    headword: 'mitigate',
    partOfSpeech: 'verb',
    level: 'C1',
    topic: 'Cognition, Change & Risk',
    category: 'word_family',
    definition:
      'To make something harmful, severe, or painful less intense or damaging.',
    collocations: [
      'mitigate risk',
      'mitigate the impact of',
      'mitigating circumstances',
    ],
    wordFamily: ['mitigation', 'mitigating', 'unmitigated'],
    example:
      'Restoring coastal wetlands helps mitigate storm surges before they reach low-lying suburbs.',
    registerNote: 'formal',
    quizPrompt:
      'Backup generators and dual fibre links were installed to {{blank}} the risk of a regional outage.',
    acceptedQuizAnswers: ['mitigate'],
  },
  {
    id: 'voc-c1-45',
    headword: 'catalyst',
    partOfSpeech: 'noun',
    level: 'C1',
    topic: 'Cognition, Change & Risk',
    category: 'topic_lexis',
    definition:
      'An event, person, or factor that precipitates or accelerates significant change.',
    collocations: [
      'act as a catalyst for reform',
      'catalyst for innovation',
      'provide the catalyst',
    ],
    wordFamily: ['catalyse', 'catalyze', 'catalytic'],
    example:
      'The water-quality scandal proved to be the catalyst for overhauling municipal inspection laws.',
    registerNote: 'formal',
    quizPrompt:
      'Hosting the international summit acted as a {{blank}} for upgrading the city’s ageing rail network.',
    acceptedQuizAnswers: ['catalyst'],
  },
  {
    id: 'voc-c1-46',
    headword: 'repercussion',
    partOfSpeech: 'noun',
    level: 'C1',
    topic: 'Cognition, Change & Risk',
    category: 'topic_lexis',
    definition:
      'An indirect, unwelcome consequence of an action or event that unfolds some time afterwards.',
    collocations: [
      'far-reaching repercussions',
      'unintended repercussions',
      'face serious repercussions',
    ],
    example:
      'Delaying bridge repairs in one county had serious economic repercussions for freight routes three regions away.',
    registerNote: 'formal',
    quizPrompt:
      'Closing the regional hospital would have severe {{blank}} for emergency response times across the valley.',
    acceptedQuizAnswers: ['repercussions'],
  },
  {
    id: 'voc-c1-47',
    headword: 'susceptible',
    partOfSpeech: 'adjective',
    level: 'C1',
    topic: 'Cognition, Change & Risk',
    category: 'topic_lexis',
    definition:
      'Likely to be influenced, harmed, or affected by a particular condition, argument, or agent.',
    collocations: [
      'susceptible to bias',
      'highly susceptible to',
      'leave systems susceptible',
    ],
    wordFamily: ['susceptibility'],
    example:
      'Rapidly scanned headlines leave busy readers especially susceptible to confirmation bias.',
    registerNote: 'academic',
    quizPrompt:
      'Older fruit trees are particularly {{blank}} to fungal blight after an unusually wet spring.',
    acceptedQuizAnswers: ['susceptible'],
  },
  {
    id: 'voc-c1-48',
    headword: 'unforeseen',
    partOfSpeech: 'adjective',
    level: 'C1',
    topic: 'Cognition, Change & Risk',
    category: 'topic_lexis',
    definition:
      'Not predicted or anticipated before occurring.',
    collocations: [
      'unforeseen circumstances',
      'unforeseen consequences',
      'buffer against unforeseen delays',
    ],
    wordFamily: ['foresee', 'foreseeable', 'foresight'],
    example:
      'Every infrastructure budget includes a contingency reserve to cover unforeseen geological obstacles.',
    registerNote: 'formal',
    quizPrompt:
      'Due to {{blank}} delays at customs, the exhibition opening had to be postponed by ten days.',
    acceptedQuizAnswers: ['unforeseen'],
  },
  {
    id: 'voc-c1-49',
    headword: 'hinge on',
    partOfSpeech: 'phrasal verb',
    level: 'C1',
    topic: 'Cognition, Change & Risk',
    category: 'phrasal_verb',
    definition:
      'To depend entirely or critically on a single condition, decision, or event.',
    collocations: [
      'hinge on public trust',
      'the outcome hinges on',
      'hinge on a single clause',
    ],
    example:
      'Whether the merger wins approval will hinge on the competition authority’s view of regional pricing.',
    registerNote: 'formal',
    quizPrompt:
      'The entire rescue timeline will {{blank}} whether weather clears before dusk.',
    acceptedQuizAnswers: ['hinge on'],
  },
  {
    id: 'voc-c1-50',
    headword: 'err on the side of caution',
    partOfSpeech: 'idiom / phrase',
    level: 'C1',
    topic: 'Cognition, Change & Risk',
    category: 'collocation_idiom',
    definition:
      'To choose the safer, more conservative option when faced with uncertainty rather than risk a serious mistake.',
    collocations: [
      'decide to err on the side of caution',
      'prefer to err on the side of caution',
    ],
    example:
      'Given conflicting structural readings, the chief engineer chose to err on the side of caution and close the tunnel.',
    registerNote: 'idiomatic',
    quizPrompt:
      'With diagnostic results still inconclusive, the clinic decided to {{blank}} and schedule a follow-up scan.',
    acceptedQuizAnswers: ['err on the side of caution'],
  },

  // =========================================================================
  // 6. Advanced Phrasal Verbs & Idiomatic Stance (voc-c1-51 .. voc-c1-60)
  // =========================================================================
  {
    id: 'voc-c1-51',
    headword: 'gloss over',
    partOfSpeech: 'phrasal verb',
    level: 'C1',
    topic: 'Advanced Phrasal Verbs & Idiomatic Stance',
    category: 'phrasal_verb',
    definition:
      'To treat a flaw, difficulty, or awkward fact superficially or omit it so as to make a situation look better.',
    collocations: [
      'gloss over weaknesses',
      'gloss over key details',
      'refuse to gloss over',
    ],
    example:
      'The glossy annual brochure glossed over high staff turnover in the customer-support division.',
    registerNote: 'idiomatic',
    quizPrompt:
      'An honest post-project review must examine scheduling failures rather than {{blank}} them.',
    acceptedQuizAnswers: ['gloss over', 'glossing over'],
  },
  {
    id: 'voc-c1-52',
    headword: 'ward off',
    partOfSpeech: 'phrasal verb',
    level: 'C1',
    topic: 'Advanced Phrasal Verbs & Idiomatic Stance',
    category: 'phrasal_verb',
    definition:
      'To prevent an unwanted attack, danger, criticism, or illness from harming you.',
    collocations: [
      'ward off criticism',
      'ward off a takeover bid',
      'ward off infection',
    ],
    example:
      'The board announced an immediate dividend hike partly to ward off pressure from activist investors.',
    registerNote: 'journalistic',
    quizPrompt:
      'Early compliance disclosures helped the pharmaceutical group {{blank}} a costly regulatory investigation.',
    acceptedQuizAnswers: ['ward off'],
  },
  {
    id: 'voc-c1-53',
    headword: 'single out',
    partOfSpeech: 'phrasal verb',
    level: 'C1',
    topic: 'Advanced Phrasal Verbs & Idiomatic Stance',
    category: 'phrasal_verb',
    definition:
      'To choose one person, group, or item from many for special attention, praise, or criticism.',
    collocations: [
      'single out for praise',
      'single out for criticism',
      'unfairly singled out',
    ],
    example:
      'The external examiner singled out the third-year lab portfolio for its clarity and experimental rigour.',
    registerNote: 'formal',
    quizPrompt:
      'Small rural schools felt unfairly {{blank}} by the standardised funding formula.',
    acceptedQuizAnswers: ['singled out'],
  },
  {
    id: 'voc-c1-54',
    headword: 'play down',
    partOfSpeech: 'phrasal verb',
    level: 'C1',
    topic: 'Advanced Phrasal Verbs & Idiomatic Stance',
    category: 'phrasal_verb',
    definition:
      'To make a problem, risk, or achievement appear smaller or less important than it really is.',
    collocations: [
      'play down the significance',
      'play down fears of',
      'attempt to play down',
    ],
    example:
      'Company spokespeople tried to play down the data breach, describing it as a minor configuration error.',
    registerNote: 'journalistic',
    quizPrompt:
      'Despite upbeat press briefings, the minister could not {{blank}} the scale of the rail backlog.',
    acceptedQuizAnswers: ['play down'],
  },
  {
    id: 'voc-c1-55',
    headword: 'come to terms with',
    partOfSpeech: 'collocation / phrase',
    level: 'C1',
    topic: 'Advanced Phrasal Verbs & Idiomatic Stance',
    category: 'collocation_idiom',
    definition:
      'To gradually accept and adapt emotionally or practically to a difficult reality or loss.',
    collocations: [
      'come to terms with change',
      'struggle to come to terms with',
      'finally come to terms with',
    ],
    example:
      'Traditional print dailies have had to come to terms with steep declines in classified advertising.',
    registerNote: 'idiomatic',
    quizPrompt:
      'It took the coastal community several years to {{blank}} the closure of its historic shipyard.',
    acceptedQuizAnswers: ['come to terms with'],
  },
  {
    id: 'voc-c1-56',
    headword: 'on the brink of',
    partOfSpeech: 'collocation / phrase',
    level: 'C1',
    topic: 'Advanced Phrasal Verbs & Idiomatic Stance',
    category: 'collocation_idiom',
    definition:
      'Very close to experiencing a dramatic, often critical turning point or collapse.',
    collocations: [
      'on the brink of collapse',
      'on the brink of a breakthrough',
      'teeter on the brink of',
    ],
    example:
      'After three consecutive droughts, smallholders found themselves on the brink of insolvency.',
    registerNote: 'journalistic',
    quizPrompt:
      'Biochemists say the team may be {{blank}} a major breakthrough in heat-stable vaccines.',
    acceptedQuizAnswers: ['on the brink of'],
  },
  {
    id: 'voc-c1-57',
    headword: 'at the expense of',
    partOfSpeech: 'collocation / phrase',
    level: 'C1',
    topic: 'Advanced Phrasal Verbs & Idiomatic Stance',
    category: 'collocation_idiom',
    definition:
      'Achieved in a way that causes harm, loss, or neglect to something else.',
    collocations: [
      'growth at the expense of quality',
      'speed at the expense of accuracy',
      'succeed at the expense of',
    ],
    example:
      'Cutting customer-service headcount boosted short-term margins at the expense of brand loyalty.',
    registerNote: 'formal',
    quizPrompt:
      'Rushing the software release to meet the trade-fair deadline came {{blank}} thorough security testing.',
    acceptedQuizAnswers: ['at the expense of'],
  },
  {
    id: 'voc-c1-58',
    headword: 'speak volumes',
    partOfSpeech: 'idiom / phrase',
    level: 'C1',
    topic: 'Advanced Phrasal Verbs & Idiomatic Stance',
    category: 'collocation_idiom',
    definition:
      'To reveal a great deal about a person’s feelings, motives, or situation without needing explicit words.',
    collocations: [
      'speak volumes about',
      'silence speaks volumes',
      'body language spoke volumes',
    ],
    example:
      'The fact that none of the senior partners attended the farewell dinner spoke volumes about internal tensions.',
    registerNote: 'idiomatic',
    quizPrompt:
      'Her refusal to endorse the revised manifesto {{blank}} about divisions inside the coalition.',
    acceptedQuizAnswers: ['spoke volumes', 'speaks volumes'],
  },
  {
    id: 'voc-c1-59',
    headword: 'fall short of',
    partOfSpeech: 'phrasal verb',
    level: 'C1',
    topic: 'Advanced Phrasal Verbs & Idiomatic Stance',
    category: 'phrasal_verb',
    definition:
      'To fail to reach a required standard, target, or expectation.',
    collocations: [
      'fall short of expectations',
      'fall short of the target',
      'fall woefully short of',
    ],
    example:
      'Pledged climate contributions still fall short of what scientists say is required to limit warming.',
    registerNote: 'formal',
    quizPrompt:
      'Although the refurbishment improved lighting, sound insulation continued to {{blank}} concert-hall standards.',
    acceptedQuizAnswers: ['fall short of'],
  },
  {
    id: 'voc-c1-60',
    headword: 'draw the line at',
    partOfSpeech: 'idiom / phrase',
    level: 'C1',
    topic: 'Advanced Phrasal Verbs & Idiomatic Stance',
    category: 'collocation_idiom',
    definition:
      'To set a firm boundary beyond which one refuses to go or accept behaviour.',
    collocations: [
      'draw the line at personal attacks',
      'draw the line at deception',
      'know where to draw the line',
    ],
    example:
      'She welcomed robust debate on methodology, yet drew the line at unverified personal accusations.',
    registerNote: 'idiomatic',
    quizPrompt:
      'Most editors tolerate sharp satire, but they {{blank}} publishing fabricated quotes.',
    acceptedQuizAnswers: ['draw the line at'],
  },
];
