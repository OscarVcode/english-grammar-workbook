import type { LevelMockExam } from '../../types/workbook';

export const C2_LEVEL_EXAM: LevelMockExam = {
  id: 'level-exam-c2',
  kind: 'level',
  level: 'C2',
  title: 'C2 Proficiency Official Mock Examination',
  subtitle:
    'Complete Reading, Use of English, Written Mediation & Writing Papers calibrated to CEFR C2',
  recommendedMinutes: 165,
  passThresholdPercent: 65,

  // =========================================================================
  // PAPER 1: READING COMPREHENSION
  // =========================================================================
  readingPassages: [
    {
      id: 'lvl-c2-r1',
      title: 'On the Poetics of Unfinished Archives',
      genre: 'Literary & Historiographical Essay',
      paragraphs: [
        'Every era invents its own species of archival hubris. In the nineteenth century, it took the form of monumental positivism—the confident conviction that if only enough state papers were calendared, cross-referenced, and bound in calfskin, the past would stand before us unvarnished and wholly intelligible. Today, that aspiration has migrated seamlessly into high-resolution digitisation. Scanning fragile manuscripts at four thousand dots per inch flatters us into mistaking optical clarity for historical comprehension, as though zooming in on fibrous ink could dissolve interpretive distance. Yet a watermark magnified on a backlit screen reveals little about the hesitations, excised drafts, and institutional silences that quietly dictated what survived on the page in the first place.',
        'Consider the curiously eloquent status of the fragment. Where older textual scholars viewed torn folios, blotted marginalia, and scraped palimpsests chiefly as material defects awaiting conjectural repair, contemporary archival theory reads those physical scars as primary testimony. A crossed-out clause in a diplomat’s ledger discloses the exact threshold where candour yielded to prudence; an ink-stained margin records an argument interrupted by haste, exhaustion, or political dread; a missing gathering points toward deliberate pruning by fearful successors. Far from obstructing historical knowledge, lacunae register the friction of lived experience—the decisive moments when language faltered under pressure or institutional power intervened to tidy the record.',
        'Indeed, our enduring appetite for seamless critical editions has long obscured how provisional canonical works truly were at their inception. Nineteenth-century literary executors routinely smoothed irregular punctuation, suppressed contradictory notebooks, and collated disparate manuscripts into a single polished, authoritative text. By purging evidence of false starts, abandoned subplots, and discarded openings, such editorial midwifery fabricated a misleading aura of artistic inevitability. Readers were invited to admire finished marble while forgetting the quarry dust and chiselled missteps behind it, thereby absorbing a distorted model of creativity as effortless inspiration rather than protracted, recursive revision.',
        'Digital repositories, for all their genuinely democratic reach, introduce a subtler distortion of their own. Algorithmic indexing excels at locating isolated lexical needles across millions of disparate pages, yet keyword retrieval silently severs a quoted sentence from its material ecology. Detached from the surrounding quire, a passing remark loses the tonal and social cues supplied by cramped handwriting, cheap wartime paper, abrupt shifts in nib pressure, or proximity to a censor’s stamp. Philology—understood not as dry pedantry but as patient attention to physical and rhetorical circumstance—warns against confusing instantaneous searchability with genuine interpretive depth.',
        'To cultivate mature historical literacy is therefore to make peace with structural incompleteness. Neither naïve faith in total reconstruction nor fashionable scepticism that dismisses all documentary evidence as sheer rhetorical invention does justice to the surviving record. Rather, the perceptive reader learns to trace both what is visibly inscribed and the precise contour of what has been withheld, excised, or erased, allowing the unfinished archive to remain productively restless instead of forcing recalcitrant fragments into premature closure.',
      ],
      tasks: [
        {
          id: 'lvl-c2-r1-t1',
          title: 'Reading Part 1: Nuance, Subtext & Critical Stance',
          instructions:
            'Read the essay closely and select the option that best captures the writer’s meaning, implication, or rhetorical purpose.',
          type: 'multiple_choice',
          items: [
            {
              id: 'lvl-c2-r1-01',
              prompt:
                'In the opening paragraph, the writer links high-resolution digitisation with nineteenth-century positivism in order to suggest that {{blank}}.',
              options: [
                'modern scanning techniques remain technologically inferior to older preservation methods',
                'technical precision can foster a false sense of mastery over historical meaning',
                'archival institutions invest excessively in visual reproduction at the expense of cataloguing',
                'historians today rely too heavily on state papers rather than private correspondence',
              ],
              acceptedAnswers: [
                'technical precision can foster a false sense of mastery over historical meaning',
              ],
              explanation:
                'Paragraph 1 states that high-resolution scanning "flatters us into mistaking optical clarity for historical comprehension", echoing nineteenth-century positivist hubris.',
            },
            {
              id: 'lvl-c2-r1-02',
              prompt:
                'According to Paragraph 2, contemporary archival theorists prize blotted margins and crossed-out clauses because such traces {{blank}}.',
              options: [
                'enable conservators to date damaged manuscripts with greater accuracy',
                'expose moments of self-censorship, urgency, or institutional constraint',
                'prove that earlier scribes misunderstood the texts they were copying',
                'demonstrate that personal diaries are more reliable than diplomatic ledgers',
              ],
              acceptedAnswers: [
                'expose moments of self-censorship, urgency, or institutional constraint',
              ],
              explanation:
                'Paragraph 2 explains that physical scars disclose "where candour yielded to prudence", "haste or political dread", and where "power intervened to tidy the record".',
            },
            {
              id: 'lvl-c2-r1-03',
              prompt:
                'In Paragraph 3, the metaphor of "finished marble" contrasted with "quarry dust" highlights how traditional editors {{blank}}.',
              options: [
                'concealed the messy, iterative labour behind celebrated literary works',
                'preserved classical architectural terminology in critical introductions',
                'elevated obscure notebooks above authors’ published masterpieces',
                'struggled to decipher inconsistent nineteenth-century handwriting',
              ],
              acceptedAnswers: [
                'concealed the messy, iterative labour behind celebrated literary works',
              ],
              explanation:
                'By smoothing irregular punctuation and purging false starts, editors created "a misleading aura of inevitability" that hid protracted revision.',
            },
            {
              id: 'lvl-c2-r1-04',
              prompt:
                'What reservation does the writer express in Paragraph 4 regarding keyword searches in digital archives? {{blank}}',
              options: [
                'They frequently omit wartime publications printed on fragile paper.',
                'They restrict scholarly access to philologists trained in palaeography.',
                'They isolate quotations from the physical and contextual clues shaping tone.',
                'They encourage researchers to plagiarise obscure archival discoveries.',
              ],
              acceptedAnswers: [
                'They isolate quotations from the physical and contextual clues shaping tone.',
              ],
              explanation:
                'Paragraph 4 argues that "keyword retrieval silently severs a sentence from its material ecology", stripping away cues from handwriting, paper, and layout.',
            },
            {
              id: 'lvl-c2-r1-05',
              prompt:
                'In the final paragraph, the writer rejects two extreme positions toward the past: {{blank}}.',
              options: [
                'academic elitism and populist simplification',
                'exhaustive archival preservation and deliberate document destruction',
                'uncritical belief in total recovery and wholesale dismissal of evidence',
                'philological close reading and quantitative computational analysis',
              ],
              acceptedAnswers: [
                'uncritical belief in total recovery and wholesale dismissal of evidence',
              ],
              explanation:
                'Paragraph 5 explicitly rejects "Neither naïve faith in total reconstruction nor fashionable scepticism that dismisses all evidence as sheer invention".',
            },
            {
              id: 'lvl-c2-r1-06',
              prompt:
                'By advocating that the archive remain "productively restless", the writer endorses an approach to historical study that {{blank}}.',
              options: [
                'treats unresolved gaps as generative prompts for ongoing interpretation',
                'continually reorganises physical collections to attract new visitors',
                'prioritises speculative fiction over documentary verification',
                'suspends judgement indefinitely until all missing folios are located',
              ],
              acceptedAnswers: [
                'treats unresolved gaps as generative prompts for ongoing interpretation',
              ],
              explanation:
                'The conclusion urges readers to trace both inscriptions and absences rather than forcing the record into "premature closure".',
            },
          ],
        },
      ],
    },
    {
      id: 'lvl-c2-r2',
      title: 'The Architecture of Urban Silence',
      genre: 'Architectural & Cultural Criticism (Gapped Text)',
      paragraphs: [
        'For much of the twentieth century, modernist architects equated acoustic comfort with hermetic sealing. Faced with the clamour of internal combustion and elevated rail, designers draped office towers in triple-glazed curtain walls, turning interior life into a climate-controlled aquarium.',
        '[1]',
        'Yet walking out of those hermetically hushed lobbies onto a contemporary boulevard reveals how brutally the intervening glass and steel treat the street itself. Smooth, non-porous facades reflect sound waves with ruthless efficiency, bouncing tyre roar and ventilation hum back and forth across asphalt canyons until conversation at pavement level becomes an endurance test.',
        '[2]',
        'By contrast, older vernacular streetscapes mastered passive acoustic choreography without a single decibel meter. Thick lime-plastered masonry, recessed arcades, cobbled alleys broken by planted courtyards, and heavy timber shutters scattered and absorbed urban clamour before it could compound into a fatiguing drone.',
        '[3]',
        'Psychoacoustics—the study of how human perception interprets sound rather than merely measuring pressure levels—helps clarify why those historic districts still feel restorative. The ear rarely craves absolute silence, which in an anechoic chamber rapidly induces disorientation; rather, it seeks intelligible foregrounds set against a gentle, receding background.',
        '[4]',
        'Contemporary urbanists are belatedly translating this insight into civic form. Instead of treating noise solely as an engineering nuisance to be fenced behind concrete highway baffles, progressive practices sculpt micro-topographies of relief—stepped pocket parks, vegetated acoustic pergolas, and lime-rendered porticoes that soften reverberation while preserving street vitality.',
        '[5]',
        'Crucially, such spatial generosity resists the commodification of quiet. Whenever tranquillity is engineered exclusively behind keycards and acoustic glass, serenity becomes a private luxury good while working-class transit corridors absorb the deflected din.',
        '[6]',
        'Reimagining silence as an architectural commons therefore demands more than clever material specifications. It asks cities to choreograph density with restraint, reminding us that how a neighbourhood sounds is inseparable from whom it welcomes.',
      ],
      tasks: [
        {
          id: 'lvl-c2-r2-t1',
          title: 'Reading Part 2: Gapped Paragraphs (6 Gaps + 1 Distractor)',
          instructions:
            'Select the paragraph (A–G) that fits each numbered gap [1]–[6]. One extract is a distractor and does not fit any gap.',
          type: 'multiple_choice',
          optionBank: [
            'A. Conventional acoustic engineering long overlooked this perceptual distinction altogether. By treating urban sound purely as an aggregate pressure burden to be blocked behind uniform barriers, standard guidelines failed to explain why a hushed concrete plaza can feel oppressive whereas a courtyard with rustling foliage feels restorative.',
            'B. Municipal zoning codes nevertheless continue to regulate highway noise primarily through daytime decibel averages measured at property lines, often leaving late-night freight corridors subject to prolonged litigation.',
            'C. What vanished in that urban canyon was not merely quietude, but acoustic legibility. When every surface is hard and specular, distant sirens blur into an undifferentiated wash, robbing pedestrians of the spatial cues by which the body navigates effortlessly.',
            'D. Within those thresholds, even modest natural sounds—water trickling into a stone basin, leaves rustling overhead, footsteps echoing softly under a vaulted loggia—regain perceptual prominence, anchoring attention without demanding strain.',
            'E. Behind those sealed thresholds, silence was conceived purely negatively—as the mechanical subtraction of street noise—achieved via mineral-wool plenums and low-hum air ducts.',
            'F. In Milan, Barcelona, and Lisbon, pilot "superblock" retrofits pair porous terracotta cladding with traffic-calmed plazas, demonstrating that modest shifts in facade geometry and paving texture yield perceived calm far exceeding what raw decibel reductions predict.',
            'G. Designing public arcades, shaded thresholds, and quiet civic courtyards reverses that stratification. Acoustic refuge ceases to be a gated amenity and becomes part of the everyday civic fabric available to anyone pausing on a bench.',
          ],
          items: [
            {
              id: 'lvl-c2-r2-01',
              prompt: 'Gap [1]: {{blank}}',
              options: ['A', 'B', 'C', 'D', 'E', 'F', 'G'],
              acceptedAnswers: ['E'],
              explanation:
                '"Behind those sealed thresholds" in E echoes "hermetically hushed" and "triple-glazed curtain walls" in Paragraph 1, defining negative silence inside modernist towers before Paragraph 2 steps back out onto the street.',
            },
            {
              id: 'lvl-c2-r2-02',
              prompt: 'Gap [2]: {{blank}}',
              options: ['A', 'B', 'C', 'D', 'E', 'F', 'G'],
              acceptedAnswers: ['C'],
              explanation:
                '"that urban canyon" in C picks up "asphalt canyons" at the end of Paragraph 2, explaining how reflective facades destroy acoustic legibility.',
            },
            {
              id: 'lvl-c2-r2-03',
              prompt: 'Gap [3]: {{blank}}',
              options: ['A', 'B', 'C', 'D', 'E', 'F', 'G'],
              acceptedAnswers: ['D'],
              explanation:
                '"Within those thresholds" in D refers to the recessed arcades and planted courtyards of Paragraph 3, showing how subtle natural sounds gain prominence before Paragraph 4 introduces psychoacoustics.',
            },
            {
              id: 'lvl-c2-r2-04',
              prompt: 'Gap [4]: {{blank}}',
              options: ['A', 'B', 'C', 'D', 'E', 'F', 'G'],
              acceptedAnswers: ['A'],
              explanation:
                '"This perceptual distinction" in A picks up Paragraph 4’s contrast between psychoacoustic perception and mere pressure-level measurement, setting up Paragraph 5’s turn toward civic micro-topographies.',
            },
            {
              id: 'lvl-c2-r2-05',
              prompt: 'Gap [5]: {{blank}}',
              options: ['A', 'B', 'C', 'D', 'E', 'F', 'G'],
              acceptedAnswers: ['F'],
              explanation:
                'F exemplifies the micro-topographies and vegetated/terracotta retrofits introduced in Paragraph 5.',
            },
            {
              id: 'lvl-c2-r2-06',
              prompt: 'Gap [6]: {{blank}}',
              options: ['A', 'B', 'C', 'D', 'E', 'F', 'G'],
              acceptedAnswers: ['G'],
              explanation:
                'G directly answers Paragraph 6’s critique of "the commodification of quiet" ("that stratification") by framing arcades and courtyards as an accessible civic refuge, leading into Paragraph 7’s "architectural commons".',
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
      id: 'lvl-c2-uoe-g1',
      type: 'multiple_choice',
      title: 'Part 1: Precision Lexis & Idiomatic Collocation',
      instructions:
        'Select the word that precisely satisfies the semantic, collocational, and register constraints of each sentence.',
      items: [
        {
          id: 'lvl-c2-uoe-01',
          prompt:
            'The commissioner ruled that withholding the maintenance logs was {{blank}} to obstructing the public inquiry.',
          options: ['tantamount', 'commensurate', 'synonymous', 'conducive'],
          acceptedAnswers: ['tantamount'],
          sourceUnitId: 'c2-07',
          explanation:
            '"Tantamount to + -ing/noun" expresses moral or legal equivalence ("virtually the same as"); "synonymous" takes "with", and "commensurate" takes "with" for proportionality.',
        },
        {
          id: 'lvl-c2-uoe-02',
          prompt:
            'Publishing the unredacted audit timetable did much to {{blank}} lingering anxieties among institutional bondholders.',
          options: ['allay', 'abet', 'foment', 'preclude'],
          acceptedAnswers: ['allay'],
          sourceUnitId: 'c2-06',
          explanation:
            '"Allay anxieties/fears" is a high-register collocation meaning to calm or diminish apprehension.',
        },
        {
          id: 'lvl-c2-uoe-03',
          prompt:
            'Even seasoned conservators unrolled the brittle thirteenth-century scroll with palpable {{blank}}.',
          options: ['trepidation', 'complacency', 'forbearance', 'nonchalance'],
          acceptedAnswers: ['trepidation'],
          sourceUnitId: 'c2-06',
          explanation:
            '"Trepidation" denotes nervous apprehension when undertaking a delicate or risky action.',
        },
        {
          id: 'lvl-c2-uoe-04',
          prompt:
            'Even a {{blank}} inspection of the balance sheet exposes three glaring discrepancies in deferred revenue.',
          options: ['cursory', 'stringent', 'meticulous', 'scrupulous'],
          acceptedAnswers: ['cursory'],
          sourceUnitId: 'c2-12',
          explanation:
            '"Even a cursory inspection" means even a brief, superficial glance suffices to spot obvious errors.',
        },
        {
          id: 'lvl-c2-uoe-05',
          prompt:
            'The memorandum was {{blank}} circulated to streamline procurement, though seasoned officials suspected a bid to centralise authority.',
          options: ['ostensibly', 'unwittingly', 'inadvertently', 'resolutely'],
          acceptedAnswers: ['ostensibly'],
          sourceUnitId: 'c2-01',
          explanation:
            '"Ostensibly" signals an outward or stated pretext that contrasts with an underlying motive.',
        },
        {
          id: 'lvl-c2-uoe-06',
          prompt:
            'No monetary compensation could fully {{blank}} the reputational damage inflicted by the premature indictment.',
          options: ['redress', 'reclaim', 'dispel', 'conciliate'],
          acceptedAnswers: ['redress'],
          sourceUnitId: 'c2-06',
          explanation:
            '"Redress damage / a grievance" is the precise formal collocation for setting right a wrong or injury.',
        },
      ],
    },
    {
      id: 'lvl-c2-uoe-g2',
      type: 'gap_fill',
      title: 'Part 2: High-Register Structural Open Cloze',
      instructions:
        'Supply the single word that accurately completes the grammatical structure in each sentence.',
      items: [
        {
          id: 'lvl-c2-uoe-07',
          prompt:
            'The oversight board instituted a confidential channel {{blank}} junior engineers could report safety deviations without fear of reprisal.',
          acceptedAnswers: ['whereby'],
          sourceUnitId: 'c2-08',
          explanation:
            '"Whereby" ("by which / through which") links an institutional mechanism or system to the action it enables.',
        },
        {
          id: 'lvl-c2-uoe-08',
          prompt:
            '{{blank}} acute was the scarcity of archival vellum that monastic scribes routinely scraped older treatises clean.',
          acceptedAnswers: ['So'],
          sourceUnitId: 'c2-03',
          explanation:
            'Fronted degree adverbial "So + adjective + was + subject + that..." triggers rhetorical inversion.',
        },
        {
          id: 'lvl-c2-uoe-09',
          prompt:
            'The timber theatre was rebuilt to exemplary acoustic standards, {{blank}} at considerable cost to the civic treasury.',
          acceptedAnswers: ['albeit'],
          sourceUnitId: 'c2-09',
          explanation:
            '"Albeit" introduces a compact concessive qualification before a prepositional or adjectival phrase.',
        },
        {
          id: 'lvl-c2-uoe-10',
          prompt:
            'Few observers expected the minority coalition to survive the confidence motion, yet survive it {{blank}}.',
          acceptedAnswers: ['did'],
          sourceUnitId: 'c2-04',
          explanation:
            'Fronted bare-infinitive predicate ("survive it") pairs with pro-form "did" for emphatic verbal substitution.',
        },
        {
          id: 'lvl-c2-uoe-11',
          prompt:
            'Even {{blank}} the council to ratify the draft charter tonight, statutory implementation would still require parliamentary assent.',
          acceptedAnswers: ['were'],
          sourceUnitId: 'c2-09',
          explanation:
            '"Even were + subject + to-infinitive" is a formal inverted hypothetical concessive conditional.',
        },
        {
          id: 'lvl-c2-uoe-12',
          prompt:
            'Historical analogies remain illuminating only {{blank}} as the underlying institutional incentives genuinely align.',
          acceptedAnswers: ['insofar'],
          sourceUnitId: 'c2-09',
          explanation:
            '"Insofar as" restricts the scope or validity of a claim ("to the extent that").',
        },
      ],
    },
    {
      id: 'lvl-c2-uoe-g3',
      type: 'word_formation',
      title: 'Part 3: Multi-Affix & Stem-Shift Morphology',
      instructions:
        'Transform the root word in capitals—applying stem shifts, assimilated prefixes, or multi-affix chains—to fit the context.',
      items: [
        {
          id: 'lvl-c2-uoe-13',
          prompt:
            'Economic historians attributed the deadlock to the fundamental {{blank}} of the two monetary doctrines.',
          rootWord: 'RECONCILE',
          acceptedAnswers: ['irreconcilability'],
          sourceUnitId: 'c2-10',
          explanation:
            'Assimilated prefix "ir-" + "reconcil(e)" + "-ability" produces the abstract noun "irreconcilability".',
        },
        {
          id: 'lvl-c2-uoe-14',
          prompt:
            'The procedural resolution passed by a single vote following the unexpected {{blank}} of three delegates.',
          rootWord: 'ABSTAIN',
          acceptedAnswers: ['abstention'],
          sourceUnitId: 'c2-10',
          explanation:
            'Latinate stem shift from "abstain" (-ai-) to "abstention" (-e- + -tion).',
        },
        {
          id: 'lvl-c2-uoe-15',
          prompt:
            'The ombudsman censured the brokerage for the calculated {{blank}} of its promotional projections.',
          rootWord: 'DECEIVE',
          acceptedAnswers: ['deceitfulness'],
          sourceUnitId: 'c2-10',
          explanation:
            'Verb-to-noun stem shift "deceive" -> "deceit" + "-ful" + "-ness" yields "deceitfulness".',
        },
        {
          id: 'lvl-c2-uoe-16',
          prompt:
            'Once sub-arctic peatlands thaw past a critical threshold, ancient carbon stores are {{blank}} lost to the atmosphere.',
          rootWord: 'RETRIEVE',
          acceptedAnswers: ['irretrievably'],
          sourceUnitId: 'c2-10',
          explanation:
            'Assimilated negative prefix "ir-" + "retriev(e)" + "-ably" forms "irretrievably".',
        },
        {
          id: 'lvl-c2-uoe-17',
          prompt:
            'Despite stringent austerity budgets, the regional archives maintained {{blank}} standards of conservation.',
          rootWord: 'EXEMPLIFY',
          acceptedAnswers: ['exemplary'],
          sourceUnitId: 'c2-10',
          explanation:
            'Stem adjustment from "exemplify" to the adjective "exemplary" (serving as a commendable model).',
        },
        {
          id: 'lvl-c2-uoe-18',
          prompt:
            'The sheer {{blank}} surrounding the coastal rezoning bill stalled municipal hearings for eighteen months.',
          rootWord: 'CONTEND',
          acceptedAnswers: ['contentiousness'],
          sourceUnitId: 'c2-10',
          explanation:
            'Consonant shift "contend" (-d) -> "contentious" (-tious) + "-ness" yields "contentiousness".',
        },
      ],
    },
    {
      id: 'lvl-c2-uoe-g4',
      type: 'key_word_transformation',
      title: 'Part 4: Multi-Shift Sentence Restructuring',
      instructions:
        'Rewrite the second sentence using the exact key word in capitals so it preserves the full meaning and register of the prompt.',
      items: [
        {
          id: 'lvl-c2-uoe-19',
          prompt:
            'The codex was so fragile that curators forbade researchers from turning its vellum leaves by hand.',
          contextLeadIn: '',
          contextEnding:
            'curators forbade researchers from turning its vellum leaves by hand.',
          keyWord: 'SUCH',
          minWords: 6,
          maxWords: 8,
          acceptedAnswers: ['Such was the fragility of the codex that'],
          partialMatchClauses: [
            ['such was the fragility'],
            ['of the codex that'],
          ],
          sourceUnitId: 'c2-03',
          explanation:
            'Rhetorical fronting with "Such + was + nominalised noun phrase + that" replaces "so + adjective + that".',
        },
        {
          id: 'lvl-c2-uoe-20',
          prompt:
            'Listening to the chamber quartet perform live, the audience could not avoid feeling deeply moved.',
          contextLeadIn: 'Listening to the chamber quartet perform live, the audience',
          contextEnding: 'deeply moved.',
          keyWord: 'HELP',
          minWords: 4,
          maxWords: 6,
          acceptedAnswers: [
            "{could not|couldn't} help feeling / {could not|couldn't} help but feel",
          ],
          partialMatchClauses: [
            ['could not help', "couldn't help"],
            ['feeling', 'but feel'],
          ],
          sourceUnitId: 'c2-01',
          explanation:
            '"Could not help + -ing" or "could not help but + bare infinitive" expresses inescapable emotional compulsion.',
        },
        {
          id: 'lvl-c2-uoe-21',
          prompt:
            'The guild introduced a peer-review panel through which junior artisans could challenge disproportionate fines.',
          contextLeadIn: 'The guild introduced a peer-review',
          contextEnding: 'challenge disproportionate fines.',
          keyWord: 'WHEREBY',
          minWords: 4,
          maxWords: 6,
          acceptedAnswers: ['panel whereby junior artisans could'],
          partialMatchClauses: [['panel whereby'], ['artisans could']],
          sourceUnitId: 'c2-08',
          explanation:
            'Replacing "through which" with "whereby" yields compact C2 procedural syntax.',
        },
        {
          id: 'lvl-c2-uoe-22',
          prompt:
            'Immediately after the archival embargo lapsed, independent presses rushed three suppressed memoirs into print.',
          contextLeadIn: 'No',
          contextEnding:
            'independent presses rushed three suppressed memoirs into print.',
          keyWord: 'SOONER',
          minWords: 6,
          maxWords: 8,
          acceptedAnswers: ['sooner had the archival embargo lapsed than'],
          partialMatchClauses: [
            ['sooner had the archival'],
            ['embargo lapsed than'],
          ],
          sourceUnitId: 'c2-11',
          explanation:
            '"No sooner had + subject + past participle ... than" combines past perfect inversion with immediate temporal sequence.',
        },
        {
          id: 'lvl-c2-uoe-23',
          prompt:
            'Although the committee applauded the aesthetic ambition of the pavilion, it rejected the proposed budget.',
          contextLeadIn: '',
          contextEnding:
            'the aesthetic ambition of the pavilion, the committee rejected the proposed budget.',
          keyWord: 'MUCH',
          minWords: 3,
          maxWords: 5,
          acceptedAnswers: ['Much as it applauded'],
          partialMatchClauses: [['much as'], ['it applauded']],
          sourceUnitId: 'c2-09',
          explanation:
            'Fronted "Much as + clause" conveys formal concession while maintaining concise pronoun reference.',
        },
        {
          id: 'lvl-c2-uoe-24',
          prompt:
            'The chief conservator’s abrupt resignation was caused entirely by chronic underfunding.',
          contextLeadIn: 'The chief conservator’s abrupt resignation',
          contextEnding: 'chronic underfunding.',
          keyWord: 'ACCOUNT',
          minWords: 4,
          maxWords: 6,
          acceptedAnswers: ['was entirely on account of'],
          partialMatchClauses: [['was entirely on'], ['account of']],
          sourceUnitId: 'c2-07',
          explanation:
            'High-register prepositional causal frame "on account of" replaces "caused by" while preserving the degree modifier "entirely".',
        },
      ],
    },
  ],

  // =========================================================================
  // PAPER 3: WRITTEN MEDIATION (DUAL CONTRASTING EXCERPTS)
  // =========================================================================
  mediationTask: {
    id: 'lvl-c2-med',
    title: 'Policy Synthesis: Algorithmic Triage vs. Human Discretion',
    scenario:
      'A parliamentary oversight committee has commissioned an impartial briefing synthesising two conflicting policy papers on deploying predictive risk-scoring software in municipal welfare and bail triage. Reconcile the core arguments, underlying tensions, and implicit caveats in crisp formal prose.',
    sourceTitle:
      'Comparative Dossier: Algorithmic Triage in Public Administration',
    sourceType: 'dual_excerpts',
    sourceItems: [
      {
        heading: 'Excerpt A — Public Efficiency & Consistency Institute',
        bullets: [
          'Structured risk-scoring algorithms process high-volume caseloads rapidly and eliminate erratic disparities driven by fatigue or subjective mood among overburdened officials.',
          'Proponents contend that transparent weighting criteria can outperform unguided intuition, provided historical training datasets are periodically audited for demographic skew.',
        ],
      },
      {
        heading: 'Excerpt B — Centre for Procedural Justice',
        bullets: [
          'Proprietary scoring tools obscure the causal reasoning behind adverse determinations, leaving applicants unable to contest errors or present mitigating life circumstances.',
          'Critics warn that even ostensibly neutral metrics encode past socio-economic inequities, creating self-reinforcing feedback loops that erode civic accountability.',
        ],
      },
    ],
    instructions: [
      'Reconcile both viewpoints without endorsing either uncritically, highlighting the fundamental trade-off between consistency and contestability.',
      'Capture the conditional caveat embedded in Excerpt A (reliance on periodic dataset audits) alongside the structural feedback risk in Excerpt B.',
      'Use crisp, condensed nominalisation and formal subordinators within 130–165 words.',
    ],
    targetRegister: 'formal',
    minWords: 130,
    maxWords: 165,
    checkpoints: [
      {
        id: 'lvl-c2-med-cp1',
        label: 'Synthesise efficiency and consistency rationale (Excerpt A)',
        keywords: ['consistency', 'caseload', 'fatigue', 'subjective', 'disparit'],
      },
      {
        id: 'lvl-c2-med-cp2',
        label: 'Capture Excerpt A’s caveat on historical data audits',
        keywords: ['audit', 'historical', 'skew', 'training', 'criteria'],
      },
      {
        id: 'lvl-c2-med-cp3',
        label: 'Articulate opacity and inability to contest (Excerpt B)',
        keywords: ['opacity', 'obscure', 'contest', 'mitigating', 'proprietary'],
      },
      {
        id: 'lvl-c2-med-cp4',
        label: 'Identify structural feedback loops and accountability risk',
        keywords: ['feedback', 'accountability', 'inequit', 'encode'],
      },
      {
        id: 'lvl-c2-med-cp5',
        label: 'Reconcile the tension through conditional governance',
        keywords: ['reconcil', 'human', 'oversight', 'discretion', 'trade-off'],
      },
    ],
    expectedStructures: [
      'Concessive / restrictive subordinators (albeit, insofar as)',
      'Formal relative / pied-piping (whereby, in which)',
      'Dense nominalisation (implementation, accountability, mitigation)',
      'Nuanced modal hedging (may well)',
    ],
    modelAnswer:
      'Both policy dossiers converge on a central administrative dilemma: how to curb human inconsistency across overburdened public agencies without sacrificing procedural fairness. Proponents maintain that structured risk-scoring mitigates erratic disparities stemming from caseworker fatigue or subjective mood, albeit only insofar as historical training datasets undergo rigorous periodic audits for demographic skew.\n\nConversely, procedural justice scholars contend that proprietary algorithms undermine public accountability by obscuring the causal grounds on which adverse determinations rest. Deprived of intelligible explanations, applicants cannot effectively contest flawed inputs or introduce mitigating life circumstances. Moreover, seemingly neutral statistical metrics may well encode legacy socio-economic inequities, generating self-reinforcing feedback loops whereby marginalised districts face harsher risk classifications.\n\nReconciling this trade-off therefore hinges not on wholesale technological rejection, but on bounded implementation: automated triage should inform rather than supplant human discretion, anchored in transparent weighting criteria and robust appeal mechanisms.',
    modelNotes: [
      'Maintains strict impartiality while reconciling the implicit caveat in Excerpt A ("albeit only insofar as...") with Excerpt B’s structural critique.',
      'Exhibits C2 cohesion ("albeit", "insofar as", "conversely", "whereby") and dense nominalisations ("implementation", "accountability", "discretion").',
    ],
  },

  // =========================================================================
  // PAPER 4: WRITING (TASK 1 CO-PRODUCTION ESSAY + TASK 2 CULTURAL REVIEW)
  // =========================================================================
  writingTasks: [
    {
      id: 'lvl-c2-w1',
      taskNumber: 1,
      taskType: 'coproduction',
      genre: 'essay',
      title: 'Discursive Essay: Heritage Authenticity vs. Climate Adaptation',
      scenario:
        'A civic architecture symposium has published two contrasting keynote summaries on adapting listed historic city centres for extreme heat and flooding. Write a formal essay evaluating both positions and articulating a principled synthesis.',
      stimulusText:
        'Viewpoint 1: "Historic stone facades and original single-glazed casements embody irreplaceable civic memory; altering them with external insulation or flood barriers reduces living heritage to a pastiche." | Viewpoint 2: "Preservation that forbids thermal and flood retrofitting condemns historic neighbourhoods to uninhabitability, pricing out ordinary residents while accelerating climate abandonment."',
      bulletPrompts: [
        'Evaluate the arguments for strict material preservation alongside the social and climatic imperatives of adaptive retrofitting.',
        'Identify where uncompromising orthodoxy on either side proves self-defeating.',
        'Propose a nuanced policy framework governing sensitive interventions in listed districts.',
      ],
      targetRegister: 'formal',
      minWords: 220,
      maxWords: 260,
      checkpoints: [
        {
          id: 'lvl-c2-w1-cp1',
          label: 'Synthesise Viewpoint 1 on material authenticity and civic memory',
          keywords: ['authenticity', 'heritage', 'memory', 'facade', 'pastiche'],
        },
        {
          id: 'lvl-c2-w1-cp2',
          label: 'Synthesise Viewpoint 2 on climate habitability and displacement',
          keywords: ['climate', 'retrofit', 'habitab', 'resident', 'flood', 'thermal'],
        },
        {
          id: 'lvl-c2-w1-cp3',
          label: 'Critique absolutism on both sides of the debate',
          keywords: ['orthodoxy', 'self-defeating', 'museum', 'erasure', 'compromise'],
        },
        {
          id: 'lvl-c2-w1-cp4',
          label: 'Articulate a tiered, reversible conservation framework',
          keywords: ['reversible', 'interior', 'streetscape', 'framework', 'stewardship'],
        },
      ],
      expectedStructures: [
        'Rhetorical fronting / inversion (Such is..., Never has...)',
        'Pied-piping / formal relative (by which, in which, whereby)',
        'Concessive & restrictive subordinators (much as, insofar as, albeit)',
        'Dense nominalisation (implementation, mitigation, sustainability)',
      ],
      modelAnswer:
        'Never has the stewardship of historic city centres confronted a sharper paradox than in an era of intensifying heatwaves and urban flooding. While conservation purists rightly caution against reducing centuries-old streetscapes to hollow pastiche through unsympathetic alterations, climate realists warn that forbidding thermal and hydrological upgrades risks turning living quarters into uninhabitable monuments.\n\nMuch as one respects the first stance’s fidelity to original craftsmanship, uncompromising material orthodoxy may well prove self-defeating. Should rising damp, soaring energy bills, and oppressive summer heat drive ordinary working families away, preserved limestone facades will survive merely as sterile museum shells stripped of the civic vitality that originally gave them meaning. Conversely, unchecked retrofitting—slapping synthetic cladding onto carved masonry or replacing bespoke casements wholesale—inflicts irreversible aesthetic erasure, forfeiting the very continuity residents cherish.\n\nSuch is the interdependence of physical fabric and social resilience that rigid prohibitions must yield to graded, reversible mitigation. Breathable internal lime plasters, discreet secondary interior glazing, and demountable flood barriers protect street-facing elevations while dramatically improving thermal efficiency and acoustic comfort. Moreover, municipal planning boards can establish transparent thresholds whereby exterior interventions remain strictly circumscribed along primary historic facades yet permissible within concealed rear courtyards.\n\nUltimately, architectural continuity endures not through rigid fossilisation, but through judicious adaptation. Insofar as conservation policy balances visual integrity with equitable habitability, historic districts can remain both culturally legible and climatically viable for future generations.',
      modelNotes: [
        'Synthesises both stimulus viewpoints seamlessly without mechanical quoting.',
        'Displays high-register C2 control: negative inversion ("Never has..."), fronted concession ("Much as..."), rhetorical fronting ("Such is..."), and pied-piped/sentential connectors ("whereby", "insofar as").',
      ],
    },
    {
      id: 'lvl-c2-w2',
      taskNumber: 2,
      taskType: 'production',
      genre: 'review',
      title: 'Critical Review: Fossil & Filament — A Century of Industrial Memory',
      scenario:
        'A leading arts and ideas quarterly has invited you to review a major retrospective exhibition, "Fossil & Filament: A Century of Industrial Memory," housed in a converted municipal power station. Evaluate the exhibition’s curatorial ambition, aesthetic resonance, and conceptual blind spots for discerning readers.',
      bulletPrompts: [
        'Establish the exhibition’s spatial premise and central thematic arc.',
        'Appraise its strongest installations, noting how medium and setting reinforce one another.',
        'Critique notable omissions or structural weaknesses with precision and tonal poise.',
      ],
      targetRegister: 'semi-formal',
      minWords: 240,
      maxWords: 280,
      checkpoints: [
        {
          id: 'lvl-c2-w2-cp1',
          label: 'Contextualise the venue and curatorial premise',
          keywords: ['power station', 'exhibition', 'industrial', 'curatorial', 'turbine'],
        },
        {
          id: 'lvl-c2-w2-cp2',
          label: 'Evaluate specific aesthetic and sensory strengths',
          keywords: ['installation', 'soundscape', 'archival', 'light', 'labour'],
        },
        {
          id: 'lvl-c2-w2-cp3',
          label: 'Identify conceptual or structural weaknesses',
          keywords: ['flaw', 'omission', 'didactic', 'wall text', 'supply chain', 'ecological'],
        },
        {
          id: 'lvl-c2-w2-cp4',
          label: 'Deliver an incisive overall verdict',
          keywords: ['verdict', 'nevertheless', 'memorable', 'worth', 'ambitious'],
        },
      ],
      expectedStructures: [
        'Participle & appositive synthesis (Housed within..., Stripped of...)',
        'Nuanced concession (albeit, may well, notwithstanding)',
        'Formal relative / pied-piping (in which, whereby)',
        'Varied clause rhythm & evaluative lexis',
      ],
      modelAnswer:
        'Housed within a cavernous brick turbine hall along the eastern docks, "Fossil & Filament" sets out to trace a century of resource extraction, electrification, and post-industrial nostalgia. Rather than treating heavy industry as an inert chapter of economic history, the curators stage an evocative dialogue between archival photography, salvaged switchgear, and contemporary acoustic sculpture—an ambitious premise that largely rewards close attention, albeit with occasional lapses into didacticism.\n\nThe exhibition’s finest achievements reside in its quiet restraint. Stripped of nostalgic varnish, a darkened central gallery pairs crisp silver-gelatin portraits of nineteenth-century stokers with a subtle infrasound installation vibrating through the cast-iron catwalks underfoot. Visitors do not merely observe the choreography of human labour; they register its physical toll directly through the floorboards. Equally arresting is the textile wing, in which copper-wound looms and hand-annotated shift ledgers illuminate the meticulous precision of domestic piecework too often omitted from grand narratives of technological progress.\n\nNevertheless, the closing rooms falter under conceptual overreach. Having established an intimate sensory vocabulary, the final gallery abruptly crowds its walls with breathless climate infographics and heavy-handed wall text, leaving remarkably little room for interpretive ambiguity. Worse still, the curatorial framing skirts the global supply chains whereby domestic decarbonisation merely displaced extractive ecological toxicity onto distant mineral basins—a striking omission in an otherwise searching historical survey.\n\nNotwithstanding that blind spot, "Fossil & Filament" remains a formidable and memorable achievement. By marrying architectural memory to tactile craft, it reminds us that modernity’s cleanest abstractions still rest upon stubbornly material foundations.',
      modelNotes: [
        'Calibrated semi-formal literary journalism: vivid, authoritative, and unsentimental.',
        'Balances praise ("evocative dialogue", "arresting") with substantive critique ("didacticism", "conceptual overreach", "blind spot") and closes on a resonant verdict.',
      ],
    },
  ],
};
