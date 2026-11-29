import type { LevelMockExam } from '../../types/workbook';

export const B2_LEVEL_EXAM: LevelMockExam = {
  id: 'level-exam-b2',
  kind: 'level',
  level: 'B2',
  title: 'B2 Upper-Intermediate Certificate Mock Exam',
  subtitle:
    'Full 4-paper CEFR/EOI practice simulation covering Reading Comprehension, Use of English, Written Mediation, and Writing',
  recommendedMinutes: 130,
  passThresholdPercent: 65,
  readingPassages: [
    {
      id: 'lvl-b2-r1',
      title: 'Why Quiet Cities Are Redesigning Their Acoustic Landscape',
      genre: 'Urban Design Essay',
      paragraphs: [
        'For most of the twentieth century, municipal engineers treated urban noise as a simple volume problem to be solved with thicker window glass and taller motorway barriers. If an avenue exceeded seventy decibels during rush hour, officials measured the peak, filed a report, and rarely looked beyond engine regulations. Yet over the past decade, a growing body of acoustic research has demonstrated that human stress responds far more sharply to the character and predictability of sound than to raw volume alone. A steady murmur of distant footsteps and rustling leaves at fifty-five decibels seldom troubles residents, whereas an unexpected metallic clatter at the same level can disrupt sleep and concentration for hours.',
        'This shift in understanding has prompted several European municipalities to rethink how public spaces sound before construction even begins. Rather than relying solely on restrictive bans, acoustic planners now curate urban soundscapes with the same care once reserved for lighting or tree canopy cover. In residential districts, smooth porous asphalt is gradually replacing traditional coarse road surfaces because tiny air pockets absorb high-frequency tyre friction. Elsewhere, low planted embankments and water fountains are positioned near tram junctions—not because water eliminates traffic noise, but because natural sound masks harsh mechanical tones and softens how the brain perceives them.',
        'Interestingly, commercial logistics have emerged as one of the most contentious arenas in this quiet revolution. Late-night supermarket deliveries are frequently blamed for waking entire neighbourhoods, yet shifting all freight into morning commuter windows risks paralysing narrow city streets. To break the deadlock, two pilot districts tested silent-delivery certification: hauliers who switched to electric tail-lifts, rubber-lined trolleys, and low-noise tyres were granted extended evening access. Within six months, formal noise complaints fell by nearly forty per cent while shop restocking actually became faster.',
        'Not everyone welcomes the new vocabulary of acoustic urbanism without reservation, however. Critics point out that heavily landscaped "tranquil pockets" tend to appear first in affluent cultural quarters, leaving busy industrial ring roads and older high-rise housing estates untouched by public investment. Moreover, acoustic designer Marta Lindqvist warns against confusing pleasant background hush with sterile silence. A vibrant city still needs audible human presence—bustling market stalls, children crossing squares after school, and evening conversation on café terraces—if neighbourhoods are to feel safe, welcoming, and genuinely alive rather than deserted.',
        'What seems clear is that managing sound has moved permanently from the margins of environmental policy into mainstream urban planning. As electric vehicles gradually reduce low-speed engine roar, experts predict that tyre friction, rooftop heating vents, and early-morning construction schedules will dominate the next round of city debates. The real measure of success, planners argue, will not be how quiet a street appears on a technical sensor graph, but whether ordinary people lingering on a wooden bench can hear one another clearly without raising their voices.',
      ],
      tasks: [
        {
          id: 'lvl-b2-r1-t1',
          title: 'Part 1: Reading Comprehension',
          instructions:
            'Read the essay carefully and choose the best answer (A, B, C, or D) for each question.',
          type: 'multiple_choice',
          items: [
            {
              id: 'lvl-b2-r1-1',
              prompt:
                '1. What limitation of twentieth-century noise policy does the first paragraph highlight? {{blank}}',
              options: [
                'Engineers lacked accurate instruments to measure rush-hour traffic.',
                'Authorities focused mainly on loudness while ignoring sound quality.',
                'Window manufacturers refused to produce thicker acoustic glass.',
                'Residents rarely reported noise complaints outside city centres.',
              ],
              acceptedAnswers: [
                'Authorities focused mainly on loudness while ignoring sound quality.',
              ],
              explanation:
                'Paragraph 1 contrasts the old focus on decibel peaks ("raw volume alone") with modern research showing that sound character and predictability matter far more.',
            },
            {
              id: 'lvl-b2-r1-2',
              prompt:
                '2. Why do urban planners place fountains near noisy tram junctions? {{blank}}',
              options: [
                'Running water physically blocks low-frequency engine vibrations.',
                'Moisture from fountains keeps porous road surfaces clean.',
                'Natural water sounds disguise sharper mechanical noises.',
                'Fountains encourage commuters to walk rather than take trams.',
              ],
              acceptedAnswers: [
                'Natural water sounds disguise sharper mechanical noises.',
              ],
              explanation:
                'Paragraph 2 explicitly notes that water does not eliminate traffic noise, "but because natural sound masks harsh mechanical tones and softens how the brain perceives them."',
            },
            {
              id: 'lvl-b2-r1-3',
              prompt:
                '3. What problem did the silent-delivery pilot scheme successfully resolve? {{blank}}',
              options: [
                'Shops were unable to afford electric delivery vehicles.',
                'Banning night deliveries worsened daytime traffic congestion.',
                'Drivers refused to use rubber-lined trolleys in narrow streets.',
                'Supermarkets lost customers during evening rush hours.',
              ],
              acceptedAnswers: [
                'Banning night deliveries worsened daytime traffic congestion.',
              ],
              explanation:
                'Paragraph 3 describes the dilemma between waking residents at night and paralysing morning streets, which silent-delivery certification solved.',
            },
            {
              id: 'lvl-b2-r1-4',
              prompt:
                '4. What concern is raised about tranquil urban zones in the fourth paragraph? {{blank}}',
              options: [
                'They often receive investment in wealthier areas before poorer ones.',
                'They cost significantly more to maintain than traditional motorways.',
                'Residents complain that fountains attract too many tourists.',
                'Local shops suffer when streets become noticeably quieter.',
              ],
              acceptedAnswers: [
                'They often receive investment in wealthier areas before poorer ones.',
              ],
              explanation:
                'Paragraph 4 notes critics\' argument that tranquil pockets tend to appear first in affluent cultural quarters while industrial ring roads and older estates are neglected.',
            },
            {
              id: 'lvl-b2-r1-5',
              prompt:
                '5. What distinction does acoustic designer Marta Lindqvist make? {{blank}}',
              options: [
                'Evening noise rules should be stricter than daytime guidelines.',
                'Healthy urban calm differs from an unnatural, empty silence.',
                'Children’s play areas ought to be separated from market squares.',
                'Heating systems produce more stress than street conversations.',
              ],
              acceptedAnswers: [
                'Healthy urban calm differs from an unnatural, empty silence.',
              ],
              explanation:
                'Lindqvist warns against confusing "pleasant background hush with sterile silence", arguing cities still need audible human presence to feel safe and alive.',
            },
            {
              id: 'lvl-b2-r1-6',
              prompt:
                '6. According to the final paragraph, how do planners believe acoustic success should ultimately be judged? {{blank}}',
              options: [
                'By replacing every petrol bus with an electric vehicle by 2035',
                'By keeping sensor readings permanently below fifty-five decibels',
                'By whether ordinary people can converse comfortably outdoors',
                'By eliminating construction noise from residential districts',
              ],
              acceptedAnswers: [
                'By whether ordinary people can converse comfortably outdoors',
              ],
              explanation:
                'The closing sentence states the real measure is not a sensor graph, "but whether people lingering on a bench can hear one another without raising their voices."',
            },
          ],
        },
      ],
    },
    {
      id: 'lvl-b2-r2',
      title: 'Three Weeks on a Floating Weather Station',
      genre: 'Science & Environment Feature',
      paragraphs: [
        'Two hundred kilometres off the north-west coast, a yellow steel platform no larger than a studio flat bobs endlessly on four-metre swells. Known to oceanographers as Station K-14, it measures wind shear, salinity, and deep-water currents around the clock. [1] Reaching it requires both steady sea legs and a calm forecast, because the maintenance boat cannot safely moor when waves top three metres.',
        'When our four-person engineering crew finally stepped onto the wet deck in early May, the first task was inspecting the solar array that powers every transmitter on board. Months of winter spray had coated the panels in a chalky crust of dried salt. [2] Within two hours, output jumped back to ninety-five per cent, confirming that the batteries themselves were still in sound condition.',
        'Below the radar mast sits a cramped steel cabinet housing the station’s acoustic sensors and backup satellite links. Every cable joint has to be checked by hand, since even microscopic corrosion can distort data sent to coastal forecasting centres. [3] Fortunately, our team leader had packed spare sealed connectors in waterproof cases, saving us an abortive trip back to port.',
        'Life on board follows a rhythm dictated entirely by daylight and sea state rather than office clocks. Because there is no sleeping berth on the buoy, we returned each dusk to the support vessel anchored half a mile downwind. [4] Sharing hot soup in the galley while watching gannets dive beside the hull quickly became the highlight of every evening.',
        'By the end of the third week, every instrument had been calibrated against portable reference probes lowered from the ship. [5] As we cast off for the mainland, Station K-14 looked absurdly small against the grey horizon, yet its unbroken stream of readings would guide fishing fleets and storm warnings across half an ocean. [6] For all its isolation, few workplaces offer such an immediate sense of why precision matters.',
      ],
      tasks: [
        {
          id: 'lvl-b2-r2-t1',
          title: 'Part 2: Gapped Text (Missing Sentences)',
          instructions:
            'Six sentences have been removed from the article. Choose from sentences A–G the one that fits each gap [1]–[6]. There is one extra sentence you do not need to use.',
          type: 'multiple_choice',
          optionBank: [
            'A. Scrubbing that residue away with fresh water and soft brushes was unglamorous work, yet the payoff was immediate.',
            'B. Only once a year does a specialist crew sail out to overhaul its sensors before summer storms arrive.',
            'C. Although the cabin smelled faintly of diesel, the warmth felt deeply restorative after ten hours in wet oilskins.',
            'D. Sure enough, two hairline cracks had allowed moisture to creep into a primary relay board.',
            'E. Despite having been upgraded the previous autumn, the radar mast was permanently offline.',
            'F. Even a single missing telemetry packet can throw regional wave-height models off balance.',
            'G. Those final cross-checks ensured that coastal meteorologists could trust every figure transmitted over the coming winter.',
          ],
          items: [
            {
              id: 'lvl-b2-r2-1',
              prompt: 'Gap [1]: {{blank}}',
              options: ['A', 'B', 'C', 'D', 'E', 'F', 'G'],
              acceptedAnswers: ['B'],
              explanation:
                'Sentence B introduces the annual specialist maintenance visit, which "Reaching it requires both steady sea legs..." immediately refers back to.',
            },
            {
              id: 'lvl-b2-r2-2',
              prompt: 'Gap [2]: {{blank}}',
              options: ['A', 'B', 'C', 'D', 'E', 'F', 'G'],
              acceptedAnswers: ['A'],
              explanation:
                '"That residue" in A refers directly to "a chalky crust of dried salt", and "the payoff was immediate" leads into output jumping back to 95%.',
            },
            {
              id: 'lvl-b2-r2-3',
              prompt: 'Gap [3]: {{blank}}',
              options: ['A', 'B', 'C', 'D', 'E', 'F', 'G'],
              acceptedAnswers: ['D'],
              explanation:
                'Sentence D ("Sure enough, two hairline cracks...") confirms the risk of corrosion just mentioned and motivates "Fortunately, our team leader had packed spare sealed connectors".',
            },
            {
              id: 'lvl-b2-r2-4',
              prompt: 'Gap [4]: {{blank}}',
              options: ['A', 'B', 'C', 'D', 'E', 'F', 'G'],
              acceptedAnswers: ['C'],
              explanation:
                'Sentence C describes returning to the support vessel cabin ("warmth felt deeply restorative after ten hours in wet oilskins"), leading smoothly into sharing hot soup in the galley.',
            },
            {
              id: 'lvl-b2-r2-5',
              prompt: 'Gap [5]: {{blank}}',
              options: ['A', 'B', 'C', 'D', 'E', 'F', 'G'],
              acceptedAnswers: ['G'],
              explanation:
                '"Those final cross-checks" in G picks up "calibrated against portable reference probes" and prepares the departure for the mainland.',
            },
            {
              id: 'lvl-b2-r2-6',
              prompt: 'Gap [6]: {{blank}}',
              options: ['A', 'B', 'C', 'D', 'E', 'F', 'G'],
              acceptedAnswers: ['F'],
              explanation:
                'Sentence F reinforces why the buoy’s unbroken stream of readings and precision matter so much. (Distractor E contradicts the functional station narrative.)',
            },
          ],
        },
      ],
    },
  ],
  useOfEnglishGroups: [
    {
      id: 'lvl-b2-uoe-g1',
      type: 'multiple_choice',
      title: 'Part 1: Multiple-Choice Cloze — Designing Better Museum Audio Guides',
      instructions:
        'Read the six connected sentences about museum audio guides and select the word or phrase that best completes each gap.',
      items: [
        {
          id: 'lvl-b2-uoe-1',
          prompt:
            '1. Visitors often feel {{blank}} off by museum audio guides that pack three minutes of dense dates into every painting.',
          options: ['put', 'turned', 'carried', 'broken'],
          acceptedAnswers: ['put'],
          explanation:
            '"Be put off (by something)" means to feel discouraged or lose enthusiasm because of an unpleasant feature.',
        },
        {
          id: 'lvl-b2-uoe-2',
          prompt:
            '2. Curators must {{blank}} in mind that guests are usually standing in crowded rooms while trying to listen.',
          options: ['bear', 'hold', 'carry', 'take'],
          acceptedAnswers: ['bear'],
          explanation:
            'The fixed B2 collocation is "bear (something) in mind" (meaning to remember and consider a fact).',
        },
        {
          id: 'lvl-b2-uoe-3',
          prompt:
            '3. A well-written script can {{blank}} attention to small brushstrokes that casual observers might otherwise overlook.',
          options: ['draw', 'pull', 'bring', 'raise'],
          acceptedAnswers: ['draw'],
          explanation:
            '"Draw attention to" is the standard collocation meaning to make someone notice something specific.',
        },
        {
          id: 'lvl-b2-uoe-4',
          prompt:
            '4. Overly theatrical background music, by contrast, frequently {{blank}} in listener fatigue after only twenty minutes.',
          options: ['results', 'leads', 'causes', 'produces'],
          acceptedAnswers: ['results'],
          explanation:
            '"Result in + noun" means to cause a particular outcome ("lead" requires "to", whereas "cause" and "produce" take no preposition).',
        },
        {
          id: 'lvl-b2-uoe-5',
          prompt:
            '5. During last summer’s trial, galleries that offered optional thirty-second summaries saw engagement {{blank}} sharply.',
          options: ['rise', 'raise', 'lift', 'arouse'],
          acceptedAnswers: ['rise'],
          explanation:
            '"Rise" is intransitive (no direct object: "saw engagement rise"), whereas "raise" requires an object.',
        },
        {
          id: 'lvl-b2-uoe-6',
          prompt:
            '6. Ultimately, the most memorable tours {{blank}} visitors with a single vivid question rather than a lecture.',
          options: ['leave', 'let', 'allow', 'remain'],
          acceptedAnswers: ['leave'],
          explanation:
            '"Leave someone with (a question / an impression)" is the accurate transitive collocation here.',
        },
      ],
    },
    {
      id: 'lvl-b2-uoe-g2',
      type: 'gap_fill',
      title: 'Part 2: Open Cloze — Collaborating Across Time Zones',
      instructions:
        'Complete each sentence with ONE grammatical word only.',
      items: [
        {
          id: 'lvl-b2-uoe-7',
          prompt:
            '1. {{blank}} the eight-hour gap between Dublin and Vancouver, the design team kept every deadline on track.',
          acceptedAnswers: ['despite'],
          explanation:
            '"Despite + noun phrase" expresses concession ("In spite of" is two words, whereas "Despite" fits a single-word gap).',
          sourceUnitId: 'b2-15',
        },
        {
          id: 'lvl-b2-uoe-8',
          prompt:
            '2. Rather {{blank}} scheduling live video calls at midnight, managers recorded short weekly briefings.',
          acceptedAnswers: ['than'],
          explanation:
            '"Rather than + -ing" contrasts a rejected option with a preferred alternative.',
        },
        {
          id: 'lvl-b2-uoe-9',
          prompt:
            '3. Engineers {{blank}} shifts overlapped for just ninety minutes each afternoon learned to write crystal-clear handover notes.',
          acceptedAnswers: ['whose'],
          explanation:
            '"Whose" is the possessive relative determiner linking "Engineers" to "shifts".',
          sourceUnitId: 'b2-14',
        },
        {
          id: 'lvl-b2-uoe-10',
          prompt:
            '4. {{blank}} the Montreal studio tested the prototype earlier, the packaging fault would have been spotted in March.',
          acceptedAnswers: ['had'],
          explanation:
            'Inverted Third Conditional without "if": "Had + subject + past participle..." (= If the Montreal studio had tested...).',
          sourceUnitId: 'b2-05',
        },
        {
          id: 'lvl-b2-uoe-11',
          prompt:
            '5. By the end of next quarter, the remote department will {{blank}} been operating under the new rota for a full year.',
          acceptedAnswers: ['have'],
          explanation:
            'Future Perfect Continuous requires "will have been + -ing" with "By the end of next quarter" and "for a full year".',
          sourceUnitId: 'b2-04',
        },
        {
          id: 'lvl-b2-uoe-12',
          prompt:
            '6. Staff are advised not to reply to routine messages outside working hours {{blank}} an urgent server alert is triggered.',
          acceptedAnswers: ['unless'],
          explanation:
            '"Unless" (= except if) introduces the single condition under which staff should respond.',
          sourceUnitId: 'b2-06',
        },
      ],
    },
    {
      id: 'lvl-b2-uoe-g3',
      type: 'word_formation',
      title: 'Part 3: Word Formation',
      instructions:
        'Transform the root word in capitals to form a word that fits accurately in each sentence.',
      items: [
        {
          id: 'lvl-b2-uoe-13',
          prompt:
            '1. Because coastal train timetables became {{blank}} during winter storms, many commuters formed carpools.',
          rootWord: 'RELY',
          acceptedAnswers: ['unreliable'],
          explanation:
            'Context ("winter storms", "formed carpools") requires the negative adjective "unreliable".',
          sourceUnitId: 'b2-16',
        },
        {
          id: 'lvl-b2-uoe-14',
          prompt:
            '2. The project director offered a clear {{blank}} for postponing the laboratory launch until October.',
          rootWord: 'EXPLAIN',
          acceptedAnswers: ['explanation'],
          explanation:
            'After "a clear", a singular noun is required: "explanation" (note the spelling drop of "i").',
          sourceUnitId: 'b2-16',
        },
        {
          id: 'lvl-b2-uoe-15',
          prompt:
            '3. Switching to LED streetlamps reduced municipal electricity bills {{blank}} within the first twelve months.',
          rootWord: 'SIGNIFICANT',
          acceptedAnswers: ['significantly'],
          explanation:
            'Modifying the verb "reduced" calls for the adverb "significantly".',
          sourceUnitId: 'b2-16',
        },
        {
          id: 'lvl-b2-uoe-16',
          prompt:
            '4. A temporary {{blank}} of qualified welders delayed construction on the harbour footbridge.',
          rootWord: 'SHORT',
          acceptedAnswers: ['shortage'],
          explanation:
            'After "A temporary", the countable noun meaning "insufficient supply" is "shortage".',
          sourceUnitId: 'b2-16',
        },
        {
          id: 'lvl-b2-uoe-17',
          prompt:
            '5. Although the exhibition attracted strong {{blank}} from architectural journals, ticket sales broke local records.',
          rootWord: 'CRITIC',
          acceptedAnswers: ['criticism'],
          explanation:
            'Contrast ("Although..., ticket sales broke records") calls for the uncountable noun "criticism".',
          sourceUnitId: 'b2-16',
        },
        {
          id: 'lvl-b2-uoe-18',
          prompt:
            '6. Workshops in secondary schools have steadily raised {{blank}} of how food waste affects water use.',
          rootWord: 'AWARE',
          acceptedAnswers: ['awareness'],
          explanation:
            'The noun collocation with "raise" is "awareness" ("raise awareness of").',
          sourceUnitId: 'b2-16',
        },
      ],
    },
    {
      id: 'lvl-b2-uoe-g4',
      type: 'key_word_transformation',
      title: 'Part 4: Key Word Transformation',
      instructions:
        'Complete the second sentence so that it has a similar meaning to the first sentence, using between 2 and 5 words including the word given. Do not change the word given.',
      items: [
        {
          id: 'lvl-b2-uoe-19',
          prompt: '1. I am certain Clara forgot her umbrella on the commuter train.',
          contextLeadIn: 'Clara ',
          contextEnding: ' her umbrella on the commuter train.',
          keyWord: 'MUST',
          minWords: 2,
          maxWords: 5,
          acceptedAnswers: ['must have left', 'must have forgotten'],
          partialMatchClauses: [['must have'], ['left', 'forgotten']],
          explanation:
            'Near-certainty about a past event uses the past modal of deduction "must have + past participle".',
          sourceUnitId: 'b2-08',
        },
        {
          id: 'lvl-b2-uoe-20',
          prompt: '2. We missed the connecting ferry because our taxi arrived late at the pier.',
          contextLeadIn: 'If our taxi had arrived on time, we ',
          contextEnding: ' the connecting ferry.',
          keyWord: 'MISSED',
          minWords: 2,
          maxWords: 5,
          acceptedAnswers: ['would not have missed', "wouldn't have missed"],
          partialMatchClauses: [['would not have', "wouldn't have"], ['missed']],
          explanation:
            'Unreal past outcome in a Third Conditional requires "would not have / wouldn\'t have + past participle".',
          sourceUnitId: 'b2-05',
        },
        {
          id: 'lvl-b2-uoe-21',
          prompt: '3. Local builders repaired the school roof after the February storm.',
          contextLeadIn: 'The school ',
          contextEnding: ' by local builders after the February storm.',
          keyWord: 'HAD',
          minWords: 2,
          maxWords: 5,
          acceptedAnswers: ['had its roof repaired', 'had the roof repaired'],
          partialMatchClauses: [['had its', 'had the'], ['repaired']],
          explanation:
            'A causative passive ("have something done") shows that the school arranged for builders to complete the work ("had its roof repaired").',
          sourceUnitId: 'b2-11',
        },
        {
          id: 'lvl-b2-uoe-22',
          prompt: '4. "You sent the faulty components to the wrong warehouse," the manager told the supplier.',
          contextLeadIn: 'The manager ',
          contextEnding: ' the faulty components to the wrong warehouse.',
          keyWord: 'ACCUSED',
          minWords: 2,
          maxWords: 5,
          acceptedAnswers: ['accused the supplier of sending'],
          partialMatchClauses: [['accused the supplier'], ['of sending']],
          explanation:
            'Reporting verb pattern: "accuse + object + of + -ing" ("accused the supplier of sending", 5 words).',
          sourceUnitId: 'b2-13',
        },
        {
          id: 'lvl-b2-uoe-23',
          prompt: '5. Although the mountain pass was icy, the rescue team reached the cabin before dark.',
          contextLeadIn: 'The rescue team reached the cabin before dark ',
          contextEnding: ' of the mountain pass.',
          keyWord: 'DESPITE',
          minWords: 2,
          maxWords: 5,
          acceptedAnswers: ['despite the icy condition', 'despite the icy state', 'despite the ice'],
          partialMatchClauses: [['despite'], ['icy', 'ice']],
          explanation:
            '"Despite" is followed directly by a noun phrase (never "despite of"): "despite the icy condition" / "despite the ice".',
          sourceUnitId: 'b2-15',
        },
        {
          id: 'lvl-b2-uoe-24',
          prompt: '6. Nadia was sorry she had not backed up her presentation slides before the update.',
          contextLeadIn: 'Nadia ',
          contextEnding: ' her presentation slides before the update.',
          keyWord: 'REGRETTED',
          minWords: 2,
          maxWords: 5,
          acceptedAnswers: ['regretted not backing up', 'regretted not having backed up'],
          partialMatchClauses: [['regretted not'], ['backing up', 'backed up']],
          explanation:
            'To express remorse over a past action or omission, "regret" takes a negative gerund ("regretted not backing up" / "regretted not having backed up").',
          sourceUnitId: 'b2-12',
        },
      ],
    },
  ],
  mediationTask: {
    id: 'lvl-b2-med',
    title: 'Paper 3: Written Mediation — Comparing Flexible Workspace Options',
    scenario:
      'Your team lead asked you to review two flexible workspace memberships before the autumn quarter and write a concise comparison message for your colleagues weighing costs, facilities, and practical caveats.',
    sourceTitle: 'Workspace Comparison Notes: Downtown Co-op vs Suburban Hub',
    sourceType: 'comparative_notes',
    sourceItems: [
      {
        heading: 'Pricing & Contract Flexibility',
        bullets: [
          'Downtown Co-op: €240/month per desk, 3-month minimum commitment, 10% group discount for 5+ seats',
          'Suburban Hub: €175/month per desk, rolling monthly cancellation, €25 one-off registration fee',
        ],
      },
      {
        heading: 'Facilities & Commute',
        bullets: [
          'Downtown Co-op: 24/7 keycard access, four soundproof call booths, 5-minute walk from Central Rail Station',
          'Suburban Hub: open 07:30–20:00 weekdays only, free car and cycle parking, two shared meeting rooms booked via app',
        ],
      },
      {
        heading: 'Caveats & Practical Limits',
        bullets: [
          'Downtown Co-op: no private storage lockers and limited natural light on the lower ground floor',
          'Suburban Hub: 35-minute bus ride from city centre and monthly printing capped at 100 pages per member',
        ],
      },
    ],
    instructions: [
      'Write a clear, semi-formal summary message to your team (90–125 words).',
      'Synthesise and contrast both options in your own words, highlighting pros, prices, and drawbacks.',
      'Conclude with a balanced practical takeaway to help the team decide.',
    ],
    targetRegister: 'semi-formal',
    minWords: 90,
    maxWords: 125,
    checkpoints: [
      {
        id: 'med-b2-pricing',
        label: 'Contrast monthly prices, discounts, and contract/cancellation rules',
        keywords: ['240', '175', 'month', 'discount', 'cancel', 'commitment'],
      },
      {
        id: 'med-b2-access',
        label: 'Compare opening hours and commute/parking access',
        keywords: ['24/7', '07:30', '20:00', 'station', 'rail', 'parking', 'bus'],
      },
      {
        id: 'med-b2-facilities',
        label: 'Mention call booths or shared meeting rooms',
        keywords: ['booth', 'meeting', 'room'],
      },
      {
        id: 'med-b2-caveats',
        label: 'Note drawbacks (lockers/natural light vs distance/printing cap)',
        keywords: ['locker', 'light', '35', 'print', '100', 'cap', 'limit'],
      },
      {
        id: 'med-b2-takeaway',
        label: 'Provide a balanced recommendation for the team',
        keywords: ['team', 'overall', 'depend', 'suit', 'best', 'recommend'],
      },
    ],
    expectedStructures: [
      'Concession & contrast linkers (whereas, however, despite, although)',
      'Comparative structures and qualifying adverbs',
      'Modal recommendations (could, should, would suit)',
    ],
    modelAnswer:
      'Hi everyone,\n\nI have compared both workspace options for our autumn quarter. Downtown Co-op charges €240 per desk with a three-month commitment, although five or more seats earn a 10% discount. Suburban Hub is cheaper at €175 monthly with flexible cancellation plus a €25 registration fee.\n\nIn terms of facilities, Downtown Co-op provides 24/7 access, four soundproof call booths, and easy rail access, whereas Suburban Hub offers free parking and app-booked meeting rooms between 07:30 and 20:00 on weekdays. However, Downtown lacks lockers and lower-floor daylight, while Suburban involves a 35-minute bus commute and a 100-page printing cap.\n\nOverall, Downtown would suit heavy call days, whereas Suburban fits tighter budgets.\n\nBest regards,\nMorgan',
    modelNotes: [
      '113 words — comfortably inside the 90–125 word range.',
      'Synthesises all three comparison categories using natural contrast markers ("although", "whereas", "however", "while", "overall").',
      'Ends with a crisp decision criterion tailored to team priorities.',
    ],
  },
  writingTasks: [
    {
      id: 'lvl-b2-w1',
      taskNumber: 1,
      taskType: 'coproduction',
      genre: 'formal_letter',
      title: 'Part 1: Formal Letter — Improving the Neighbourhood Street Festival',
      scenario:
        'You read a municipal notice inviting residents to submit constructive proposals for next year’s Riverside Street Festival after last year’s event drew complaints over crowding and litter. Write a formal letter to the Cultural Events Director addressing all four points.',
      stimulusText:
        'Public Consultation Notice: Following record attendance at last summer’s Riverside Street Festival, the Events Office received feedback regarding bottlenecked food stalls and overflowing waste bins. Before confirming next year’s layout, we welcome formal resident letters evaluating what worked well, proposing practical changes to waste management and crowd flow, explaining how local volunteers or businesses might assist, and requesting an optional planning meeting.',
      bulletPrompts: [
        'Acknowledge what made last year’s festival successful while noting the crowding issue',
        'Propose two concrete improvements for crowd circulation and waste reduction',
        'Explain how local businesses or community volunteers could participate',
        'Politely request a brief consultation meeting with the Events Office',
      ],
      targetRegister: 'formal',
      minWords: 140,
      maxWords: 185,
      checkpoints: [
        {
          id: 'w1-b2-ack',
          label: 'Praise positive elements while referencing crowding/bottlenecks',
          keywords: ['success', 'attendance', 'popular', 'crowd', 'bottleneck', 'stalls'],
        },
        {
          id: 'w1-b2-waste',
          label: 'Propose practical waste and crowd-flow solutions',
          keywords: ['waste', 'bin', 'reusable', 'deposit', 'layout', 'one-way', 'space', 'flow'],
        },
        {
          id: 'w1-b2-community',
          label: 'Describe a role for local volunteers or businesses',
          keywords: ['volunteer', 'business', 'shop', 'sponsor', 'local', 'assist'],
        },
        {
          id: 'w1-b2-meeting',
          label: 'Request a brief planning or consultation meeting',
          keywords: ['meeting', 'discuss', 'convenient', 'appointment', 'meet'],
        },
      ],
      expectedStructures: [
        'Formal register without contractions',
        'Passive voice and modal recommendations (could be relocated, should be introduced)',
        'B2 linkers (however, furthermore, consequently, in order to)',
      ],
      modelAnswer:
        'Dear Ms Alvarez,\n\nI am writing in response to your public consultation regarding next year’s Riverside Street Festival. Although last summer’s celebration generated remarkable community spirit and record attendance, severe bottlenecks around the main food stalls and overflowing litter bins clearly reduced many visitors’ enjoyment.\n\nIn order to address these issues effectively, two straightforward measures could be introduced. Firstly, food vendors should be relocated to the wider harbour promenade with clear one-way pedestrian lanes to ease congestion during peak hours. Furthermore, replacing single-use cups with a refundable reusable-cup scheme would significantly reduce street waste across the weekend.\n\nLocal businesses and volunteers could also play an active role in supporting the event. Neighbourhood cafés might sponsor chilled water-refill stations, whereas university student volunteers could staff recycling sorting points throughout the afternoon.\n\nI would be grateful for the opportunity to attend a brief meeting at your convenience to discuss these practical proposals further.\n\nYours sincerely,\nElena Vance',
      modelNotes: [
        '155 words — squarely inside the 140–185 word formal letter target.',
        'Avoids contractions and informal vocabulary while maintaining polite, persuasive official register.',
        'Covers all 4 consultation points with formal passives ("could be introduced", "should be relocated") and B2 connectors ("Although", "In order to", "Furthermore", "whereas").',
      ],
    },
    {
      id: 'lvl-b2-w2',
      taskNumber: 2,
      taskType: 'production',
      genre: 'essay',
      title: 'Part 2: Discursive Essay — Dual Pricing at Public Museums',
      scenario:
        'In your English class, you have been debating whether public museums and historic monuments should charge higher admission fees to international tourists than to local residents. Write a balanced discursive essay presenting arguments on both sides and stating your conclusion.',
      bulletPrompts: [
        'Explain the financial arguments in favour of charging tourists higher admission fees',
        'Examine concerns regarding fairness, hospitality, and cultural access',
        'Suggest a practical compromise or alternative pricing model',
        'State your own reasoned conclusion clearly',
      ],
      targetRegister: 'formal',
      minWords: 150,
      maxWords: 195,
      checkpoints: [
        {
          id: 'w2-b2-finance',
          label: 'Present the funding/taxpayer argument for dual pricing',
          keywords: ['tax', 'resident', 'fund', 'maintenance', 'cost', 'revenue', 'budget'],
        },
        {
          id: 'w2-b2-fairness',
          label: 'Discuss fairness, hospitality, or equal access concerns',
          keywords: ['fair', 'equal', 'welcome', 'tourist', 'visitor', 'access', 'discriminat'],
        },
        {
          id: 'w2-b2-compromise',
          label: 'Propose an alternative or compromise (e.g., off-peak free entry or passes)',
          keywords: ['alternative', 'compromise', 'off-peak', 'free', 'evening', 'pass', 'discount'],
        },
        {
          id: 'w2-b2-conclusion',
          label: 'State a clear, reasoned personal conclusion',
          keywords: ['overall', 'conclusion', 'believe', 'therefore', 'balanced', 'opinion'],
        },
      ],
      expectedStructures: [
        'Concession clauses (although, despite, whereas, nevertheless)',
        'Impersonal passive / hedging (it is often argued, could be maintained)',
        'Conditional reasoning (if museums offered..., visitors would...)',
      ],
      modelAnswer:
        'As historic cities struggle with rising conservation costs, some councils have proposed charging international visitors higher museum admission fees than local residents. While this policy has clear financial appeal, it also raises legitimate questions regarding fairness and hospitality.\n\nSupporters point out that local taxpayers already fund public infrastructure and heritage maintenance throughout the year. Consequently, asking short-term tourists to contribute slightly more per ticket seems reasonable, especially when peak seasonal crowds accelerate wear on fragile historic buildings.\n\nNevertheless, dual pricing risks creating an unwelcoming impression for foreign guests, including university students or families travelling on modest budgets. Moreover, checking residency documents at busy entrances could slow ticket queues and add unnecessary administrative costs.\n\nA more balanced compromise would be keeping standard admission uniform while offering residents free entry during quiet weekday evenings or via an annual public library card. Overall, although extra heritage funding is essential, targeted off-peak access protects both municipal budgets and cultural openness far more effectively than higher tourist tariffs.',
      modelNotes: [
        '163 words — squarely inside the 150–195 word window.',
        'Four cohesive paragraphs without contractions, maintaining objective academic essay tone.',
        'Integrates B2 connectors ("Consequently", "Nevertheless", "Moreover", "Overall", "although") and complex structures (gerund subjects, modal hedging, passive/comparative balance).',
      ],
    },
  ],
};
