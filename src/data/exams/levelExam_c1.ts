import type { LevelMockExam } from '../../types/workbook';

export const C1_LEVEL_EXAM: LevelMockExam = {
  id: 'level-exam-c1',
  kind: 'level',
  level: 'C1',
  title: 'C1 Advanced Official Mock Examination',
  subtitle:
    'Complete Reading, Use of English, Written Mediation & Writing Papers calibrated to CEFR C1',
  recommendedMinutes: 150,
  passThresholdPercent: 65,

  // =========================================================================
  // PAPER 1: READING COMPREHENSION
  // =========================================================================
  readingPassages: [
    {
      id: 'lvl-c1-r1',
      title: 'The Tyranny of Frictionless Living',
      genre: 'Cultural Criticism Essay',
      paragraphs: [
        'Few commercial promises carry as much quiet authority today as the pledge to eliminate friction. From one-click checkouts and predictive reply prompts to groceries summoned within twelve minutes, contemporary interface design treats every pause, uncertainty, or physical errand as a design flaw awaiting eradication. On the surface, this campaign appears unambiguously liberating: who would mourn hours squandered in municipal queues or deciphering labyrinthine tax forms? Yet a curious malaise accompanies our newly smoothed existence. Having outsourced dozens of minor deliberations to automated defaults, many citizens report feeling oddly less capable rather than more serene, as though removing ordinary resistance had also drained everyday life of traction and quiet satisfaction.',
        'To understand that paradox, it helps to recall what physical and cognitive drag used to accomplish. Navigating an unfamiliar district with a creased paper map demanded sustained spatial attention and an eye for landmarks; repairing a jammed bicycle derailleur or negotiating a delayed train connection forced one to read context, improvise, and absorb minor frustration without catastrophising. Anthropologists of craft observe that practical competence rarely grows in sterile, pre-calibrated environments. Rather, it crystallises through micro-encounters with stubborn materials and imperfect systems. When software abstracts away the mechanics of a task, it delivers immediate results while quietly forfeiting the tacit knowledge that once anchored durable self-reliance.',
        'The erosion extends well beyond individual resourcefulness into the civic sphere. Urban life has always depended on low-stakes negotiations with strangers—asking a shopkeeper for change, sharing a crowded bench, or clarifying an honest misunderstanding at a neighbourhood counter. Algorithmic mediation, by contrast, pre-empts social ambiguity before it can occur. Ride-hailing apps replace spontaneous conversation with silent star ratings; contactless parcel lockers obviate small talk; curated feeds insulate readers from uninvited viewpoints. Convenience is achieved, undeniably, yet at the cost of atrophying our tolerance for everyday awkwardness—precisely the social muscle required if pluralistic communities are to weather genuine political or cultural disagreement.',
        'To make this argument is not to indulge in romantic nostalgia for administrative inefficiency or physical hardship. For people managing chronic fatigue, mobility impairments, or precarious double shifts, automated renewals, step-free transit routing, and doorstep deliveries represent tangible gains in daily autonomy. Any serious critique must distinguish carefully between exclusionary barriers—obstacles that arbitrarily shut vulnerable people out—and formative friction, the benign resistance that invites judgement, patience, and presence. The trouble arises when commercial platforms deliberately conflate the two, pathologising every moment of human effort simply because hesitation slows down transaction volume and dampens compulsive consumption.',
        'Reclaiming agency therefore does not require abandoning modern infrastructure; it calls for deliberate selectivity. Choosing to cook an unhurried meal from raw ingredients, reading an exacting essay without checking notifications, or resolving a sensitive dispute face to face instead of dispatching a terse message introduces intentional drag into an accelerated schedule. Such modest practices function as cognitive ballast, reminding us that efficiency is an admirable servant in logistics yet an impoverished philosophy for human flourishing. What feels effortlessly streamlined in the short term can, over decades, leave us strangely weightless and disconnected from our own judgement.',
      ],
      tasks: [
        {
          id: 'lvl-c1-r1-t1',
          title: 'Reading Part 1: Inference, Tone & Argument Analysis',
          instructions:
            'Read the essay carefully and choose the best answer for each question.',
          type: 'multiple_choice',
          items: [
            {
              id: 'lvl-c1-r1-01',
              prompt:
                'In the opening paragraph, the writer highlights a central irony of frictionless design: removing minor everyday obstacles often leaves people {{blank}}.',
              options: [
                'resentful of having to pay premium fees for rapid delivery services',
                'diminished in personal agency despite enjoying greater apparent ease',
                'nostalgic for the bureaucratic paperwork of earlier decades',
                'distrustful of software engineers who design predictive interfaces',
              ],
              acceptedAnswers: [
                'diminished in personal agency despite enjoying greater apparent ease',
              ],
              explanation:
                'Paragraph 1 notes that despite eliminating minor inconveniences, people report feeling "oddly less capable rather than more serene", as if removing resistance "drained everyday life of traction".',
            },
            {
              id: 'lvl-c1-r1-02',
              prompt:
                'The examples of paper maps and bicycle repairs in Paragraph 2 primarily serve to illustrate how {{blank}}.',
              options: [
                'practical skill and adaptability develop through engaging with resistance',
                'older technologies were inherently more durable than digital tools',
                'spatial memory declines rapidly when residents move to large cities',
                'craftsmen deliberately resist automation in order to preserve status',
              ],
              acceptedAnswers: [
                'practical skill and adaptability develop through engaging with resistance',
              ],
              explanation:
                'Paragraph 2 argues that "competence rarely grows in sterile environments" and that grappling with imperfect systems builds "tacit knowledge" and self-reliance.',
            },
            {
              id: 'lvl-c1-r1-03',
              prompt:
                'According to Paragraph 3, the widespread adoption of contactless and app-mediated services weakens civic life by {{blank}}.',
              options: [
                'encouraging local retailers to abandon neighbourhood high streets',
                'reducing opportunities to practise patience during minor social friction',
                'forcing older residents out of urban public spaces altogether',
                'exposing consumers to harsher public criticism through rating systems',
              ],
              acceptedAnswers: [
                'reducing opportunities to practise patience during minor social friction',
              ],
              explanation:
                'Paragraph 3 warns that bypassing awkward everyday encounters "atroph[ies] our tolerance for awkwardness—precisely the muscle required if pluralistic communities are to weather genuine disagreement."',
            },
            {
              id: 'lvl-c1-r1-04',
              prompt:
                'In Paragraph 4, the writer qualifies the main thesis by acknowledging that {{blank}}.',
              options: [
                'automated commerce has lowered living costs for all urban households',
                'reducing friction genuinely expands independence for disadvantaged groups',
                'municipal governments should regulate platform transaction speeds',
                'most consumers knowingly prefer speed over meaningful social contact',
              ],
              acceptedAnswers: [
                'reducing friction genuinely expands independence for disadvantaged groups',
              ],
              explanation:
                'Paragraph 4 explicitly concedes that automated services and deliveries "represent tangible gains in autonomy" for people with mobility impairments, chronic fatigue, or double shifts.',
            },
            {
              id: 'lvl-c1-r1-05',
              prompt:
                'By describing intentional practices as "cognitive ballast" in the final paragraph, the writer implies that they {{blank}}.',
              options: [
                'slow down economic productivity in knowledge-based industries',
                'stabilise attention and judgement amid constant digital acceleration',
                'compensate for declining literacy standards in secondary schools',
                'prevent individuals from adopting useful workplace technologies',
              ],
              acceptedAnswers: [
                'stabilise attention and judgement amid constant digital acceleration',
              ],
              explanation:
                'Ballast provides stability and weight; the final sentence contrasts this with feeling "strangely weightless" when everything becomes effortless.',
            },
            {
              id: 'lvl-c1-r1-06',
              prompt:
                'Which phrase best characterises the writer’s overall stance throughout the essay? {{blank}}',
              options: [
                'categorical rejection of contemporary digital convenience',
                'playful satire of consumer habits in wealthy metropolises',
                'measured critique advocating mindful boundaries around automation',
                'detached sociological reporting free of normative judgement',
              ],
              acceptedAnswers: [
                'measured critique advocating mindful boundaries around automation',
              ],
              explanation:
                'The essay balances pointed critique of commercial "frictionlessness" with explicit recognition of accessibility benefits, concluding with a call for "deliberate selectivity".',
            },
          ],
        },
      ],
    },
    {
      id: 'lvl-c1-r2',
      title: 'Rewilding the Acoustic Ocean',
      genre: 'Environmental Science Feature (Gapped Text)',
      paragraphs: [
        'For most of human history, the ocean was popularly imagined as a silent realm, muffled beneath leagues of turquoise water. Yet to marine biologists lowering hydrophones from research vessels, the reality is startlingly loud. Sound travels roughly four times faster in seawater than in air, turning ocean basins into vast acoustic chambers where snapping shrimp, shifting sea ice, and whale choruses overlap across hundreds of kilometres.',
        '[1]',
        'Over the past century, however, industrial maritime traffic has transformed that natural soundscape into a chronic low-frequency roar. Container vessels, seismic airgun surveys, and coastal dredging emit continuous acoustic energy precisely within the frequency bands that baleen whales rely on to locate mates, coordinate migrations, and warn calves of predators.',
        '[2]',
        'Crucially, the disruption is not confined to charismatic megafauna. Laboratory and reef-field experiments now demonstrate that juvenile fish and coral larvae also navigate by listening to the crackle of healthy reefs from kilometres offshore. When vessel noise drowns out those delicate biological beacons, drifting larvae fail to settle on suitable substrates, subtly undermining reef recovery long before any visible bleaching occurs.',
        '[3]',
        'Unlike chemical spills or plastic gyres, acoustic pollution leaves no lingering residue once a source ceases—a physical property that makes the problem unusually tractable. In theory, quieter seas do not require waiting decades for toxins to degrade; they begin the moment propellers turn more slowly or hulls are redesigned.',
        '[4]',
        'Engineers have already validated practical modifications that pay dividends for both ecology and fuel efficiency. Re-contouring propeller blades reduces cavitation—the explosive collapse of microscopic vapour bubbles that generates most ship noise—while bulbous bow refinements and regular hull cleaning trim hydrodynamic drag.',
        '[5]',
        'Encouragingly, recent voluntary slow-steaming corridors along the Pacific coast have yielded measurable acoustic dividends within a single season. When commercial carriers reduced speeds by just ten percent through key whale-feeding straits, ambient low-frequency noise dropped sharply while bunker fuel consumption fell alongside it.',
        '[6]',
        'Taken together, these initiatives suggest that marine conservation need not always hinge on protracted prohibitions. By treating sound as a manageable habitat variable rather than an unavoidable by-product of trade, maritime nations can restore vital sensory pathways beneath the waves remarkably swiftly.',
      ],
      tasks: [
        {
          id: 'lvl-c1-r2-t1',
          title: 'Reading Part 2: Gapped Paragraphs (6 Gaps + 1 Distractor)',
          instructions:
            'Choose the paragraph (A–G) that best fits each gap [1]–[6]. There is one extra paragraph you do not need to use.',
          type: 'multiple_choice',
          optionBank: [
            'A. Yet economic objections still stall widespread adoption across older merchant fleets. Retrofitting a vessel in dry dock incurs steep upfront capital costs, and charter schedules penalise any delay at congested ports unless every competing shipping line faces identical speed mandates.',
            'B. Fisheries regulators in the North Atlantic have long relied on acoustic echo-sounders to estimate herring biomass before setting annual catch quotas, though harsh winter swells routinely complicate vessel deployment.',
            'C. This physical efficiency made evolution favour hearing over sight in the deep sea. Even in sunlit surface waters, turbidity limits vision to a few dozen metres, whereas acoustic signals carry dependable social and navigational cues across entire basins.',
            'D. Such broad ecological sensitivity forces conservationists to rethink how marine protected areas are drawn. Safeguarding a breeding sanctuary on paper accomplishes little if busy shipping lanes skirt its boundary and flood the interior with unremitting engine vibration.',
            'E. Researchers term this compression of communication range "acoustic masking." Where a blue whale might once have hailed a companion across an entire oceanic trench, background shipping din can shrink its effective calling radius by up to eighty percent.',
            'F. Indeed, policymakers are beginning to link noise abatement directly to climate targets. Because slower transit speeds simultaneously cut underwater decibels and carbon emissions, port authorities can offer reduced harbour dues to operators who meet verified quiet-ship benchmarks.',
            'G. Nevertheless, shipping lobbies warn that strict acoustic thresholds could remain dead letters without harmonised global telemetry. Real-time hydrophone buoys capable of feeding live whale alerts to bridge officers are proving essential to bridging that compliance gap.',
          ],
          items: [
            {
              id: 'lvl-c1-r2-01',
              prompt: 'Gap [1]: {{blank}}',
              options: ['A', 'B', 'C', 'D', 'E', 'F', 'G'],
              acceptedAnswers: ['C'],
              explanation:
                '"This physical efficiency" in C refers directly back to Paragraph 1’s statement that sound travels four times faster in seawater than in air, explaining why marine life relies on hearing over sight.',
            },
            {
              id: 'lvl-c1-r2-02',
              prompt: 'Gap [2]: {{blank}}',
              options: ['A', 'B', 'C', 'D', 'E', 'F', 'G'],
              acceptedAnswers: ['E'],
              explanation:
                'E introduces "acoustic masking" immediately after Paragraph 2 explains how shipping noise overlaps the exact frequencies baleen whales use to communicate.',
            },
            {
              id: 'lvl-c1-r2-03',
              prompt: 'Gap [3]: {{blank}}',
              options: ['A', 'B', 'C', 'D', 'E', 'F', 'G'],
              acceptedAnswers: ['D'],
              explanation:
                '"Such broad ecological sensitivity" in D synthesises the previous two paragraphs (whales + coral larvae/juvenile fish) and transitions to spatial marine protection.',
            },
            {
              id: 'lvl-c1-r2-04',
              prompt: 'Gap [4]: {{blank}}',
              options: ['A', 'B', 'C', 'D', 'E', 'F', 'G'],
              acceptedAnswers: ['A'],
              explanation:
                'Paragraph 4 notes that "in theory" quieter seas begin immediately; A pivots with "Yet economic objections still stall widespread adoption" before Paragraph 5 presents engineering solutions.',
            },
            {
              id: 'lvl-c1-r2-05',
              prompt: 'Gap [5]: {{blank}}',
              options: ['A', 'B', 'C', 'D', 'E', 'F', 'G'],
              acceptedAnswers: ['G'],
              explanation:
                'G connects engineering standards in Paragraph 5 to operational compliance via real-time hydrophone alerts before Paragraph 6 reports the success of slow-steaming corridors.',
            },
            {
              id: 'lvl-c1-r2-06',
              prompt: 'Gap [6]: {{blank}}',
              options: ['A', 'B', 'C', 'D', 'E', 'F', 'G'],
              acceptedAnswers: ['F'],
              explanation:
                'F builds directly on Paragraph 6’s twin finding (lower decibels + lower bunker fuel consumption) by showing how ports link noise abatement to climate incentives.',
            },
          ],
        },
      ],
    },
  ],

  // =========================================================================
  // PAPER 2: USE OF ENGLISH (4 GROUPS x 6 ITEMS = 24 ITEMS)
  // =========================================================================
  useOfEnglishGroups: [
    {
      id: 'lvl-c1-uoe-g1',
      type: 'multiple_choice',
      title: 'Part 1: Lexical Collocation & Register Cloze',
      instructions:
        'Choose the word (A–D) that best completes each sentence in terms of collocation, precision, and register.',
      items: [
        {
          id: 'lvl-c1-uoe-01',
          prompt:
            'Low-lying coastal districts bore the {{blank}} of the autumn storm surge while inland suburbs escaped largely unscathed.',
          options: ['brunt', 'burden', 'strain', 'weight'],
          acceptedAnswers: ['brunt'],
          sourceUnitId: 'c1-13',
          explanation:
            '"Bear the brunt of" is an idiomatic C1 collocation meaning to suffer the worst impact of an unpleasant event.',
        },
        {
          id: 'lvl-c1-uoe-02',
          prompt:
            'Fresh stratigraphic data from the glacier core {{blank}} serious doubt on earlier assumptions about regional cooling.',
          options: ['cast', 'pitched', 'flung', 'rendered'],
          acceptedAnswers: ['cast'],
          sourceUnitId: 'c1-11',
          explanation:
            '"Cast doubt on" is the standard formal collocation for raising scepticism about a claim or hypothesis.',
        },
        {
          id: 'lvl-c1-uoe-03',
          prompt:
            'Independent quarterly audits proved {{blank}} in restoring public confidence after the procurement scandal.',
          options: ['instrumental', 'conducive', 'imperative', 'requisite'],
          acceptedAnswers: ['instrumental'],
          sourceUnitId: 'c1-13',
          explanation:
            '"Prove instrumental in + -ing" means to play a decisive role in achieving an outcome ("conducive" takes "to", not "in").',
        },
        {
          id: 'lvl-c1-uoe-04',
          prompt:
            'All visiting archivists are required to {{blank}} strictly by the conservation lab’s humidity and handling regulations.',
          options: ['abide', 'adhere', 'comply', 'conform'],
          acceptedAnswers: ['abide'],
          sourceUnitId: 'c1-13',
          explanation:
            'Only "abide" collocates with the preposition "by" ("adhere to", "comply with", "conform to").',
        },
        {
          id: 'lvl-c1-uoe-05',
          prompt:
            'After four decades in damp basement storage, the handwritten parish ledger had become {{blank}} illegible.',
          options: ['virtually', 'scarcely', 'merely', 'utterly'],
          acceptedAnswers: ['virtually'],
          sourceUnitId: 'c1-12',
          explanation:
            '"Virtually illegible" means almost completely impossible to read, matching the qualifying tone of academic description.',
        },
        {
          id: 'lvl-c1-uoe-06',
          prompt:
            'Over a ten-year horizon, reduced maintenance overheads more than {{blank}} the initial capital expenditure on heat pumps.',
          options: ['offset', 'curtail', 'subdue', 'dispel'],
          acceptedAnswers: ['offset'],
          sourceUnitId: 'c1-14',
          explanation:
            '"Offset" means to counterbalance or compensate for a cost or disadvantage.',
        },
      ],
    },
    {
      id: 'lvl-c1-uoe-g2',
      type: 'gap_fill',
      title: 'Part 2: Structural Open Cloze',
      instructions:
        'Complete each sentence with ONE grammatical word that fits the syntax and register accurately.',
      items: [
        {
          id: 'lvl-c1-uoe-07',
          prompt:
            '{{blank}} the board to reject the compromise now, delicate labour negotiations would stall indefinitely.',
          acceptedAnswers: ['Were'],
          sourceUnitId: 'c1-07',
          explanation:
            'Formal inverted second conditional ("Were + subject + to-infinitive") expresses an unlikely future hypothesis.',
        },
        {
          id: 'lvl-c1-uoe-08',
          prompt:
            'Not once {{blank}} the keynote speaker acknowledge the methodological flaws cited by three independent reviewers.',
          acceptedAnswers: ['did'],
          sourceUnitId: 'c1-01',
          explanation:
            'Fronting the negative frequency phrase "Not once" triggers past simple subject–auxiliary inversion with "did".',
        },
        {
          id: 'lvl-c1-uoe-09',
          prompt:
            'Much {{blank}} I admire the architect’s bold aesthetic vision, the acoustic design of the atrium remains deeply flawed.',
          acceptedAnswers: ['as'],
          sourceUnitId: 'c1-14',
          explanation:
            '"Much as + clause" is a formal concessive structure meaning "although".',
        },
        {
          id: 'lvl-c1-uoe-10',
          prompt:
            'The diplomatic treaty, the full text of {{blank}} was only declassified last spring, altered regional trade corridors.',
          acceptedAnswers: ['which'],
          sourceUnitId: 'c1-13',
          explanation:
            'Non-defining partitive relative clause ("the full text of which") refers back to the inanimate noun "treaty".',
        },
        {
          id: 'lvl-c1-uoe-11',
          prompt:
            '{{blank}} for the swift intervention of the harbour pilot, the cargo vessel would have grounded on the shoal.',
          acceptedAnswers: ['But'],
          sourceUnitId: 'c1-08',
          explanation:
            '"But for + noun phrase" means "if it had not been for" in formal counterfactual conditionals.',
        },
        {
          id: 'lvl-c1-uoe-12',
          prompt:
            'A great {{blank}} of empirical scrutiny has been directed toward the cognitive toll of chronic sleep fragmentation.',
          acceptedAnswers: ['deal'],
          sourceUnitId: 'c1-12',
          explanation:
            '"A great deal of" is the standard quantifier pairing with uncountable abstract nouns such as "scrutiny".',
        },
      ],
    },
    {
      id: 'lvl-c1-uoe-g3',
      type: 'word_formation',
      title: 'Part 3: Complex Word Formation',
      instructions:
        'Use the root word in capitals to form a single word that fits grammatically and semantically in the gap.',
      items: [
        {
          id: 'lvl-c1-uoe-13',
          prompt:
            'The committee concluded that the dispute stemmed from an {{blank}} tension between transparency and patient privacy.',
          rootWord: 'REDUCE',
          acceptedAnswers: ['irreducible'],
          sourceUnitId: 'c1-11',
          explanation:
            'Negative assimilated prefix "ir-" + "reduce" + "-ible" yields the adjective "irreducible" (impossible to simplify further).',
        },
        {
          id: 'lvl-c1-uoe-14',
          prompt:
            'Oceanographic buoys recorded an {{blank}} rise in autumn surface temperatures across the bay.',
          rootWord: 'PRECEDE',
          acceptedAnswers: ['unprecedented'],
          sourceUnitId: 'c1-11',
          explanation:
            '"Un-" + "precede" + "-ed" forms "unprecedented" (never previously observed).',
        },
        {
          id: 'lvl-c1-uoe-15',
          prompt:
            'The newly restored fifteenth-century tapestries are {{blank}} the centrepiece of the municipal collection.',
          rootWord: 'DISPUTE',
          acceptedAnswers: ['indisputably'],
          sourceUnitId: 'c1-11',
          explanation:
            '"In-" + "dispute" + "-ably" produces the stance adverb "indisputably" (beyond reasonable doubt).',
        },
        {
          id: 'lvl-c1-uoe-16',
          prompt:
            'Editorial guidelines forbid reporters from broadcasting {{blank}} claims prior to independent verification.',
          rootWord: 'SUBSTANCE',
          acceptedAnswers: ['unsubstantiated'],
          sourceUnitId: 'c1-11',
          explanation:
            '"Un-" + "substantiate" + "-ed" produces "unsubstantiated" (lacking supporting evidence).',
        },
        {
          id: 'lvl-c1-uoe-17',
          prompt:
            'Over five decades, the chalk headland receded almost {{blank}} until winter gales undercut the coastal path.',
          rootWord: 'PERCEIVE',
          acceptedAnswers: ['imperceptibly'],
          sourceUnitId: 'c1-11',
          explanation:
            'Labial prefix assimilation ("im-") + "percept" + "-ibly" forms "imperceptibly" (too gradually to notice).',
        },
        {
          id: 'lvl-c1-uoe-18',
          prompt:
            'The regulatory tribunal fined the energy supplier for its systematic {{blank}} of peak-hour tariff charges.',
          rootWord: 'REPRESENT',
          acceptedAnswers: ['misrepresentation'],
          sourceUnitId: 'c1-13',
          explanation:
            '"Mis-" + "represent" + "-ation" forms the abstract noun "misrepresentation" (false or misleading account).',
        },
      ],
    },
    {
      id: 'lvl-c1-uoe-g4',
      type: 'key_word_transformation',
      title: 'Part 4: Key Word Transformation',
      instructions:
        'Complete the second sentence so that it has a similar meaning to the first sentence, using the word given. Do not change the word given, and respect the word limit.',
      items: [
        {
          id: 'lvl-c1-uoe-19',
          prompt:
            'The moment the orchestra began, the auditorium fell completely silent.',
          contextLeadIn: 'No',
          contextEnding: 'the auditorium fell completely silent.',
          keyWord: 'SOONER',
          minWords: 4,
          maxWords: 6,
          acceptedAnswers: ['sooner had the orchestra begun than'],
          partialMatchClauses: [
            ['sooner had the orchestra'],
            ['begun than'],
          ],
          sourceUnitId: 'c1-02',
          explanation:
            'Immediate sequence uses inverted "No sooner had + subject + past participle ... than + past simple".',
        },
        {
          id: 'lvl-c1-uoe-20',
          prompt:
            'If the volunteer medics had not arrived promptly, the outcome would have been far worse.',
          contextLeadIn: 'Had',
          contextEnding:
            'prompt arrival of the volunteer medics, the outcome would have been far worse.',
          keyWord: 'BEEN',
          minWords: 4,
          maxWords: 6,
          acceptedAnswers: ['it not been for the'],
          partialMatchClauses: [['it not been'], ['for the']],
          sourceUnitId: 'c1-08',
          explanation:
            'Inverted counterfactual conditional drops "if": "Had it not been for + noun phrase".',
        },
        {
          id: 'lvl-c1-uoe-21',
          prompt:
            'Clinical staff must never circulate patient files outside the encrypted hospital network.',
          contextLeadIn: 'On no',
          contextEnding:
            'patient files outside the encrypted hospital network.',
          keyWord: 'ACCOUNT',
          minWords: 4,
          maxWords: 6,
          acceptedAnswers: ['account {must|should} clinical staff circulate'],
          partialMatchClauses: [
            ['account must clinical', 'account should clinical'],
            ['staff circulate'],
          ],
          sourceUnitId: 'c1-01',
          explanation:
            'Prohibitive fronting "On no account" requires modal-subject inversion without "not".',
        },
        {
          id: 'lvl-c1-uoe-22',
          prompt:
            'Because the auditors had detected several discrepancies, they declined to certify the annual accounts.',
          contextLeadIn: 'The auditors,',
          contextEnding: 'declined to certify the annual accounts.',
          keyWord: 'HAVING',
          minWords: 3,
          maxWords: 6,
          acceptedAnswers: ['having detected several discrepancies(,)'],
          partialMatchClauses: [['having detected'], ['several discrepancies']],
          sourceUnitId: 'c1-06',
          explanation:
            'A perfect participle clause ("having + past participle") expresses a prior completed cause with an aligned subject.',
        },
        {
          id: 'lvl-c1-uoe-23',
          prompt:
            'The relentless rumble of freight lorries annoyed the neighbourhood residents most.',
          contextLeadIn: '',
          contextEnding: 'the relentless rumble of freight lorries.',
          keyWord: 'WHAT',
          minWords: 5,
          maxWords: 7,
          acceptedAnswers: ['What annoyed the neighbourhood residents most was'],
          partialMatchClauses: [
            ['what annoyed the'],
            ['residents most was'],
          ],
          sourceUnitId: 'c1-04',
          explanation:
            'A nominal Wh-cleft ("What ... was ...") places emphatic end-focus on the causal noun phrase.',
        },
        {
          id: 'lvl-c1-uoe-24',
          prompt:
            'The board demanded that the contractor submit an itemised environmental audit before Friday.',
          contextLeadIn: 'The board',
          contextEnding: 'an itemised environmental audit before Friday.',
          keyWord: 'INSISTED',
          minWords: 4,
          maxWords: 6,
          acceptedAnswers: ['insisted (that) the contractor submit'],
          partialMatchClauses: [
            ['insisted that the', 'insisted the'],
            ['contractor submit'],
          ],
          sourceUnitId: 'c1-09',
          explanation:
            '"Insist that + subject + bare infinitive" preserves the formal mandative subjunctive.',
        },
      ],
    },
  ],

  // =========================================================================
  // PAPER 3: WRITTEN MEDIATION (MEDIACIÓN ESCRITA)
  // =========================================================================
  mediationTask: {
    id: 'lvl-c1-med',
    title: 'Briefing Memo: Municipal Urban Heat & Canopy Equity',
    scenario:
      'You sit on a municipal sustainability advisory panel. Ahead of tomorrow’s City Council budget vote, synthesise the attached research infographic into a concise, formal briefing note for the Chair of the Urban Planning Committee, highlighting inequities, pilot gains, and operational constraints.',
    sourceTitle:
      'Civic Climate Lab Infographic: Urban Heat Islands & Shade Corridors (2025)',
    sourceType: 'infographic',
    sourceItems: [
      {
        heading: 'District Heat & Tree Canopy Disparities',
        bullets: [
          'Southern industrial-adjacent wards: 11% average tree canopy; peak July surface temperatures reach 4.6 °C above the municipal baseline.',
          'Northern hillside wards: 34% average tree canopy; emergency heat-related ambulance callouts are 58% lower per capita.',
        ],
      },
      {
        heading: 'Cool-Corridor Pilot Results (18-Month Trial)',
        bullets: [
          'Planting 420 drought-tolerant native planes plus permeable light-stone paving cut pedestrian-level afternoon heat by 2.3 °C.',
          'Local footfall at shaded transit stops rose 27% during summer afternoons.',
        ],
      },
      {
        heading: 'Budget & Maintenance Constraints',
        bullets: [
          'Capital cost: €1.8 million per kilometre when underground utility relocation is required.',
          'First-three-year survival drops from 92% to 61% without ring-fenced summer irrigation contracts.',
        ],
      },
    ],
    instructions: [
      'Synthesise the key quantitative contrasts and pilot outcomes in your own formal prose rather than copying bullet strings.',
      'Highlight the thermal and public-health gap between southern and northern wards.',
      'Explain both the verified benefits of the Cool-Corridor pilot and the financial/maintenance prerequisites for scaling it.',
      'Close with a clear, actionable recommendation for the committee vote within 110–145 words.',
    ],
    targetRegister: 'formal',
    minWords: 110,
    maxWords: 145,
    checkpoints: [
      {
        id: 'lvl-c1-med-cp1',
        label: 'Contrast canopy and heat gap between southern and northern wards',
        keywords: ['southern', 'northern', 'canopy', '4.6', 'baseline'],
      },
      {
        id: 'lvl-c1-med-cp2',
        label: 'Note public-health disparity in heat-related callouts',
        keywords: ['ambulance', 'callouts', '58%', 'health', 'per capita'],
      },
      {
        id: 'lvl-c1-med-cp3',
        label: 'Report Cool-Corridor cooling and transit footfall gains',
        keywords: ['2.3', 'footfall', '27%', 'pilot', 'corridor'],
      },
      {
        id: 'lvl-c1-med-cp4',
        label: 'Address utility relocation costs and irrigation survival condition',
        keywords: ['1.8', 'utility', 'irrigation', 'survival', '92%', '61%'],
      },
      {
        id: 'lvl-c1-med-cp5',
        label: 'Provide a formal committee recommendation',
        keywords: ['recommend', 'prioritise', 'ring-fenc', 'vote', 'approve'],
      },
    ],
    expectedStructures: [
      'Negative inversion (Not only does...)',
      'Formal discourse connectors (In light of, Conversely, Consequently)',
      'Participle clause (Given the...)',
      'Mandative subjunctive (recommend that...)',
    ],
    modelAnswer:
      'In light of tomorrow’s budget vote, the Civic Climate Lab findings reveal a stark thermal divide across the city. Whereas northern hillside wards enjoy 34% tree canopy and 58% fewer heat-related ambulance callouts per capita, southern wards retain merely 11% coverage, pushing summer surface temperatures 4.6 °C above baseline.\n\nEncouragingly, the 18-month Cool-Corridor pilot proved highly effective. Not only did drought-tolerant trees and permeable paving lower afternoon heat by 2.3 °C, but shaded transit footfall also rose by 27%. Conversely, scaling the scheme requires realistic budgeting, as utility relocation reaches €1.8 million per kilometre and sapling survival falls from 92% to 61% without sustained watering.\n\nGiven the acute health disparity, it is recommended that the committee prioritise southern wards while ring-fencing multi-year irrigation funding.',
    modelNotes: [
      'Word count sits squarely inside the 110–145 word window while capturing every quantitative contrast.',
      'Uses formal C1 cohesion ("In light of", "Whereas", "Conversely") and negative inversion ("Not only did...").',
      'Concludes with an impersonal formal passive recommendation ("it is recommended that the committee prioritise...").',
    ],
  },

  // =========================================================================
  // PAPER 4: WRITING (TASK 1 CO-PRODUCTION + TASK 2 ESSAY)
  // =========================================================================
  writingTasks: [
    {
      id: 'lvl-c1-w1',
      taskNumber: 1,
      taskType: 'coproduction',
      genre: 'proposal',
      title: 'Proposal: Reconfiguring Central Library Zones for Hybrid Study',
      scenario:
        'Following a sharp rise in complaints about acoustic spill and scarce quiet seating at the Municipal Central Library, the Library Board has invited staff representatives to submit a formal proposal responding to the patron survey excerpt below.',
      stimulusText:
        'Patron Survey Summary: 72% of remote workers value open tables with power outlets and collaborative booths, yet 68% of exam candidates report that casual group conversations on the mezzanine carry across the reading hall. Users also note that booking individual desks online often leaves reserved seats empty for hours.',
      bulletPrompts: [
        'Summarise the conflicting spatial pressures identified in the patron survey.',
        'Propose two concrete architectural or operational measures to separate quiet study from collaborative zones.',
        'Address the problem of unattended desk reservations and recommend a fair enforcement policy.',
      ],
      targetRegister: 'formal',
      minWords: 180,
      maxWords: 220,
      checkpoints: [
        {
          id: 'lvl-c1-w1-cp1',
          label: 'State the proposal’s purpose and survey conflict',
          keywords: ['purpose', 'survey', 'remote', 'exam', 'acoustic', 'noise'],
        },
        {
          id: 'lvl-c1-w1-cp2',
          label: 'Propose physical or acoustic zoning measures',
          keywords: ['partition', 'glass', 'mezzanine', 'ground floor', 'zone', 'booth'],
        },
        {
          id: 'lvl-c1-w1-cp3',
          label: 'Resolve ghost desk bookings',
          keywords: ['booking', 'check-in', 'release', 'unattended', 'reservation', 'minute'],
        },
        {
          id: 'lvl-c1-w1-cp4',
          label: 'Close with formal implementation recommendation',
          keywords: ['recommend', 'board', 'pilot', 'implement', 'proposed'],
        },
      ],
      expectedStructures: [
        'Structured proposal sections',
        'Inverted conditional (Were the board to...)',
        'Mandative subjunctive (it is proposed that / recommend that)',
        'Formal connectors (Consequently, Nevertheless, In light of)',
      ],
      modelAnswer:
        'Purpose\nThis proposal outlines practical spatial and procedural measures to reconcile competing user needs at Central Library following recent patron consultation.\n\nCurrent Pressures\nIn light of the survey, a clear acoustic conflict has emerged: while 72% of remote professionals seek powered collaborative tables, 68% of exam candidates endure distracting noise carrying from the open mezzanine across the main reading hall. Furthermore, online desk bookings frequently sit unoccupied for hours, exacerbating acute seating shortages during peak weekday afternoons and frustrating walk-in readers.\n\nRecommended Measures\nFirstly, it is proposed that the Board relocate all collaborative booths to the ground-floor annex and enclose the upper mezzanine with acoustic glass partitions. Not only would this insulate silent readers from conversational spill, but it would also preserve natural daylight across both wings. Secondly, regarding unattended seat hoarding, staff recommend that the booking portal require mandatory QR check-in within fifteen minutes of arrival; consequently, unclaimed desks would automatically revert to walk-in patrons.\n\nConclusion\nWere the Board to endorse a three-month trial of both adjustments ahead of the spring examination period, acoustic complaints should decline substantially while maintaining fair, predictable capacity at modest capital cost.',
      modelNotes: [
        'Clear proposal headings ("Purpose", "Current Pressures", "Recommended Measures", "Conclusion") match C1 institutional conventions.',
        'Integrates survey percentages seamlessly and uses mandative subjunctive ("it is proposed that..."), negative inversion ("Not only would..."), and inverted conditional ("Were the Board to...").',
      ],
    },
    {
      id: 'lvl-c1-w2',
      taskNumber: 2,
      taskType: 'production',
      genre: 'essay',
      title: 'Essay: Algorithmic Curation and the Public Cultural Sphere',
      scenario:
        'Public museums, broadcasters, and digital libraries increasingly rely on personalisation algorithms to recommend exhibitions, documentaries, and reading lists. Write a formal essay evaluating whether algorithmic curation widens democratic access to culture or erodes shared civic discourse.',
      bulletPrompts: [
        'Assess the claim that personalised recommendations lower barriers for unfamiliar or underserved audiences.',
        'Examine the risk of cultural fragmentation and weakened common reference points.',
        'Justify a balanced editorial stance for publicly funded cultural institutions.',
      ],
      targetRegister: 'formal',
      minWords: 220,
      maxWords: 260,
      checkpoints: [
        {
          id: 'lvl-c1-w2-cp1',
          label: 'Frame the debate around public cultural institutions and algorithms',
          keywords: ['algorithm', 'public', 'cultural', 'curation', 'access'],
        },
        {
          id: 'lvl-c1-w2-cp2',
          label: 'Evaluate accessibility and discovery benefits',
          keywords: ['barrier', 'discovery', 'audience', 'archive', 'niche'],
        },
        {
          id: 'lvl-c1-w2-cp3',
          label: 'Analyse fragmentation of shared civic discourse',
          keywords: ['fragment', 'civic', 'shared', 'echo', 'discourse', 'common'],
        },
        {
          id: 'lvl-c1-w2-cp4',
          label: 'Present a reasoned conclusion on editorial stewardship',
          keywords: ['editorial', 'curatorial', 'balance', 'human', 'stewardship'],
        },
      ],
      expectedStructures: [
        'Epistemic hedging (arguably, it could be argued)',
        'Negative inversion (Seldom have...)',
        'Participle synthesis (Faced with... / Taken together)',
        'Wh-cleft / formal connectors (What matters..., Nonetheless, Conversely)',
      ],
      modelAnswer:
        'Publicly funded museums, archives, and broadcasters increasingly deploy recommendation engines to guide citizens through vast digital collections. While such automation promises tailored cultural discovery, it also raises pressing questions about whether algorithmic curation genuinely broadens democratic participation or quietly fractures shared civic life.\n\nArguably, personalisation lowers intimidating barriers for hesitant newcomers. Faced with millions of digitised paintings, rare recordings, or archival broadcasts, casual visitors seldom know where to begin; predictive prompts can surface neglected regional artists, clarify unfamiliar historical contexts, and match complex topics to an individual’s prior curiosity. In this respect, software expands entry points that dense scholarly catalogues often obscured for non-specialist audiences.\n\nConversely, unchecked optimisation risks eroding the common reference points upon which democratic conversation depends. Seldom have cultural tastes been as finely segmented as they are today, and algorithms engineered solely to maximise engagement tend to reinforce existing preferences rather than challenge them. Consequently, citizens may drift into parallel cultural silos, deprived of the unexpected aesthetic encounters that cultivate patience, curiosity, and empathy across social or generational divides.\n\nTaken together, algorithmic tools should remain subordinate to human editorial stewardship. What matters for public institutions is preserving genuine serendipity alongside personal relevance. It could be argued that transparent hybrid models—pairing optional discovery filters with boldly curated civic exhibitions—offer the most durable balance, ensuring technology serves cultural breadth without dictating public taste.',
      modelNotes: [
        'Maintains rigorous formal register (zero contractions) and balanced four-paragraph essay architecture.',
        'Demonstrates C1 range via participle clause ("Faced with..."), negative inversion ("Seldom have..."), Wh-cleft ("What matters..."), and hedging ("Arguably", "It could be argued").',
      ],
    },
  ],
};
