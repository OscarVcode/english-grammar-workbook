import type { LevelMockExam } from '../../types/workbook';

export const B1_LEVEL_EXAM: LevelMockExam = {
  id: 'level-exam-b1',
  kind: 'level',
  level: 'B1',
  title: 'B1 Intermediate Certificate Mock Exam',
  subtitle:
    'Full 4-paper CEFR/EOI practice simulation covering Reading Comprehension, Use of English, Written Mediation, and Writing',
  recommendedMinutes: 110,
  passThresholdPercent: 65,
  readingPassages: [
    {
      id: 'lvl-b1-r1',
      title: 'The Neighbourhood Tool Library',
      genre: 'Community Feature Article',
      paragraphs: [
        'On a quiet corner of Oakridge High Street, a bright green door opens into what used to be a corner bakery. Today, instead of loaves of bread, the wooden shelves hold cordless drills, camping tents, sewing machines, and ladders. The Oakridge Tool Library began three years ago when retired carpenter Martin Shaw noticed that most neighbours bought expensive tools for a single weekend job and then left them untouched in a cupboard for years.',
        'With help from four volunteers and a small town grant, Martin collected sixty donated items and opened the shop every Thursday evening and Saturday morning. Joining is deliberately straightforward: residents pay an annual fee of twenty euros, show proof of their local address, and can then borrow up to three items for seven days at a time. Rather than charging heavy deposits that might discourage students or pensioners, the library asks members simply to return each item clean and on time.',
        'At first, the organisers expected mostly young homeowners to walk through the door. In reality, half of the active members are retirees who do not want to store bulky garden equipment, alongside university students borrowing folding tables and projectors for study groups. Volunteer coordinator Priya Nair says the social side has been just as valuable as the money saved. Borrowers regularly swap decorating tips at the counter and leave handwritten notes inside toolboxes to help the next user.',
        'Running a shared collection has not been completely trouble-free, of course. During the first winter, nearly a fifth of the electrical tools came back with minor damage because inexperienced users pressed too hard or chose the wrong attachment. Instead of introducing strict fines, the committee started hosting a free ninety-minute repair and safety session on the first Sunday of every month. Since those workshops began, equipment damage has dropped by more than half.',
        'Looking ahead to next spring, the team hopes to add a small kitchen section with ice-cream makers, food dehydrators, and large cooking pots for street parties. They are also talking with the local secondary school about lending basic bicycle repair kits to teenagers. As Martin puts it, owning less does not mean doing less—when a neighbourhood shares its resources, everyone gains room in their flat and confidence to try something new.',
      ],
      tasks: [
        {
          id: 'lvl-b1-r1-t1',
          title: 'Part 1: Reading Comprehension',
          instructions:
            'Read the article carefully and choose the best answer (A, B, C, or D) for each question.',
          type: 'multiple_choice',
          items: [
            {
              id: 'lvl-b1-r1-1',
              prompt:
                '1. According to the first paragraph, why did Martin Shaw decide to start the tool library? {{blank}}',
              options: [
                'He wanted to sell his old carpentry equipment before retiring.',
                'He saw that people rarely used expensive tools after buying them.',
                'The local bakery needed help paying rent on Oakridge High Street.',
                'He was asked by the town council to run a carpentry course.',
              ],
              acceptedAnswers: [
                'He saw that people rarely used expensive tools after buying them.',
              ],
              explanation:
                'Paragraph 1 explains that Martin noticed neighbours bought costly tools for a single weekend job and then left them unused for years.',
            },
            {
              id: 'lvl-b1-r1-2',
              prompt:
                '2. How does the library keep membership accessible for residents on lower incomes? {{blank}}',
              options: [
                'It lends tools free of charge to anyone over sixty.',
                'It allows members to pay their twenty-euro fee in monthly parts.',
                'It avoids asking borrowers for large cash deposits.',
                'It lets members keep each item for as long as they need.',
              ],
              acceptedAnswers: ['It avoids asking borrowers for large cash deposits.'],
              explanation:
                'Paragraph 2 states: "Rather than charging heavy deposits that might discourage students or pensioners, the library asks members simply to return each item clean and on time."',
            },
            {
              id: 'lvl-b1-r1-3',
              prompt:
                '3. What surprised the organisers about the people using the service? {{blank}}',
              options: [
                'Older residents and students joined in large numbers.',
                'Most members only borrowed camping and garden items.',
                'Homeowners preferred buying tools instead of sharing them.',
                'Visitors from outside Oakridge tried to sign up every week.',
              ],
              acceptedAnswers: ['Older residents and students joined in large numbers.'],
              explanation:
                'Paragraph 3 notes they expected young homeowners, but in reality half of active members are retirees alongside university students.',
            },
            {
              id: 'lvl-b1-r1-4',
              prompt:
                '4. Why did the committee decide to organise monthly Sunday workshops? {{blank}}',
              options: [
                'To raise extra money for new electrical equipment',
                'To train volunteers to manage the Saturday counter',
                'To reduce damage caused by borrowers using tools incorrectly',
                'To teach retired members how to mend broken bicycles',
              ],
              acceptedAnswers: [
                'To reduce damage caused by borrowers using tools incorrectly',
              ],
              explanation:
                'Paragraph 4 explains that inexperienced users were damaging electrical tools, so the committee launched free repair and safety sessions instead of strict fines.',
            },
            {
              id: 'lvl-b1-r1-5',
              prompt:
                '5. What new plan is the library team discussing for the coming spring? {{blank}}',
              options: [
                'Opening a second shop inside a nearby secondary school',
                'Lending specialist cooking items and teen bike repair kits',
                'Extending opening hours to every weekday morning',
                'Replacing worn-out drills with brand-new garden furniture',
              ],
              acceptedAnswers: [
                'Lending specialist cooking items and teen bike repair kits',
              ],
              explanation:
                'Paragraph 5 mentions adding a small kitchen section for street parties and lending bicycle repair kits to teenagers via the local secondary school.',
            },
            {
              id: 'lvl-b1-r1-6',
              prompt:
                '6. What is the main message of Martin Shaw’s comment in the final paragraph? {{blank}}',
              options: [
                'Small flats make it impossible to store modern tools safely.',
                'Sharing resources helps people save space and learn new skills.',
                'Borrowing equipment is only useful for large neighbourhood events.',
                'Everyone should learn basic carpentry before buying a house.',
              ],
              acceptedAnswers: [
                'Sharing resources helps people save space and learn new skills.',
              ],
              explanation:
                'Martin concludes that owning less does not mean doing less, because sharing gives people room in their flats and confidence to try new things.',
            },
          ],
        },
      ],
    },
    {
      id: 'lvl-b1-r2',
      title: 'A Weekend Without Screens in the Hills',
      genre: 'Travel & Lifestyle Feature',
      paragraphs: [
        'Last October, three old school friends and I booked a wooden cabin in a quiet valley two hours north of the city. We had spent months messaging one another about how tired we felt after staring at laptops and phones from breakfast until midnight. [1] Once we agreed on the plan, nobody was allowed to back out.',
        'When we arrived on Friday evening, the cabin owner showed us a small cedar box on the kitchen shelf and handed us a brass key. [2] At first, my fingers kept reaching automatically for my pocket every time a kettle boiled or a door creaked. Without notifications to check, the first hour felt strangely quiet.',
        'By Saturday morning, however, that restlessness had completely disappeared. After a slow breakfast of toast and blackberry jam, we pulled on muddy boots and followed a footpath along a narrow stream. [3] Back at home, we would probably have spent twenty minutes taking photos of the mist, yet without cameras in our hands we simply stood and watched the deer cross the field.',
        'Rain started tapping against the roof shortly after lunch, forcing us indoors for the rest of the afternoon. [4] We lit the wood stove, cleared the pine table, and played card games we had not touched since our teenage years. Even our conversations felt different, lasting much longer because nobody stopped mid-sentence to look up a fact online.',
        'On Sunday at four o’clock, we finally unlocked the cedar box and switched our phones back on. [5] None of those messages turned out to be urgent, and every group chat had survived perfectly well without us. Walking back to the car, we promised to repeat the experiment every autumn. [6] For all four of us, two days offline had brought back a sense of calm we had almost forgotten.',
      ],
      tasks: [
        {
          id: 'lvl-b1-r2-t1',
          title: 'Part 2: Gapped Text (Missing Sentences)',
          instructions:
            'Six sentences have been removed from the text. Choose from sentences A–G the one that fits each gap [1]–[6]. There is one extra sentence you do not need to use.',
          type: 'multiple_choice',
          optionBank: [
            'A. Instead of feeling bored by the grey weather, we found plenty to keep us busy.',
            'B. Inside it went all four smartphones, locked away until late Sunday afternoon.',
            'C. Dozens of unread messages appeared on the screens within seconds.',
            'D. As a result, we decided to turn our autumn break into a strict screen-free challenge.',
            'E. Unfortunately, the cabin’s Wi-Fi connection stopped working before dinner.',
            'F. Even a simple walk through wet grass seemed sharper and calmer than usual.',
            'G. Leaving the valley felt harder than any of us had expected on Friday.',
          ],
          items: [
            {
              id: 'lvl-b1-r2-1',
              prompt: 'Gap [1]: {{blank}}',
              options: ['A', 'B', 'C', 'D', 'E', 'F', 'G'],
              acceptedAnswers: ['D'],
              explanation:
                'Sentence D ("As a result, we decided to turn our autumn break into a strict screen-free challenge.") links the tiredness from screens to "Once we agreed on the plan" in the following sentence.',
            },
            {
              id: 'lvl-b1-r2-2',
              prompt: 'Gap [2]: {{blank}}',
              options: ['A', 'B', 'C', 'D', 'E', 'F', 'G'],
              acceptedAnswers: ['B'],
              explanation:
                'Sentence B ("Inside it went all four smartphones...") refers directly back to "a small cedar box" and explains why the writer later had no notifications to check.',
            },
            {
              id: 'lvl-b1-r2-3',
              prompt: 'Gap [3]: {{blank}}',
              options: ['A', 'B', 'C', 'D', 'E', 'F', 'G'],
              acceptedAnswers: ['F'],
              explanation:
                'Sentence F fits the Saturday morning walk along the stream and sets up the contrast with how they would normally behave with cameras.',
            },
            {
              id: 'lvl-b1-r2-4',
              prompt: 'Gap [4]: {{blank}}',
              options: ['A', 'B', 'C', 'D', 'E', 'F', 'G'],
              acceptedAnswers: ['A'],
              explanation:
                'Sentence A responds directly to the afternoon rain forcing them indoors and introduces lighting the stove and playing card games.',
            },
            {
              id: 'lvl-b1-r2-5',
              prompt: 'Gap [5]: {{blank}}',
              options: ['A', 'B', 'C', 'D', 'E', 'F', 'G'],
              acceptedAnswers: ['C'],
              explanation:
                'Sentence C ("Dozens of unread messages appeared...") connects switching the phones back on to "None of those messages turned out to be urgent."',
            },
            {
              id: 'lvl-b1-r2-6',
              prompt: 'Gap [6]: {{blank}}',
              options: ['A', 'B', 'C', 'D', 'E', 'F', 'G'],
              acceptedAnswers: ['G'],
              explanation:
                'Sentence G ("Leaving the valley felt harder than any of us had expected on Friday.") smoothly bridges walking back to the car and the closing reflection. (Distractor E contradicts the voluntary cedar-box challenge.)',
            },
          ],
        },
      ],
    },
  ],
  useOfEnglishGroups: [
    {
      id: 'lvl-b1-uoe-g1',
      type: 'multiple_choice',
      title: 'Part 1: Multiple-Choice Cloze — Starting a Community Garden',
      instructions:
        'Read the six connected sentences about a local garden project and choose the option that best fits each gap.',
      items: [
        {
          id: 'lvl-b1-uoe-1',
          prompt:
            '1. When our street committee decided to turn the empty corner plot into a garden, twenty neighbours {{blank}} up for the first clean-up morning.',
          options: ['signed', 'made', 'kept', 'looked'],
          acceptedAnswers: ['signed'],
          explanation:
            '"Sign up (for)" is a core phrasal verb meaning to register to join an activity or event.',
        },
        {
          id: 'lvl-b1-uoe-2',
          prompt:
            '2. Because the soil near the old fence was full of stones, we {{blank}} to build raised wooden flowerbeds instead.',
          options: ['had', 'must', 'should', 'could'],
          acceptedAnswers: ['had'],
          explanation:
            '"Had to + infinitive" expresses past necessity ("we were forced to build"). "Must" cannot be used as a past form here.',
          sourceUnitId: 'b1-11',
        },
        {
          id: 'lvl-b1-uoe-3',
          prompt:
            '3. A local builder donated leftover timber, which {{blank}} us nearly three hundred euros on materials.',
          options: ['saved', 'won', 'earned', 'spent'],
          acceptedAnswers: ['saved'],
          explanation:
            'We "save somebody money" when we help them avoid spending it.',
        },
        {
          id: 'lvl-b1-uoe-4',
          prompt:
            '4. Every member takes turns watering the vegetables so that nobody feels {{blank}} much pressure during busy weeks.',
          options: ['too', 'so', 'such', 'enough'],
          acceptedAnswers: ['too'],
          explanation:
            '"Too much + uncountable noun" indicates an excessive amount ("too much pressure").',
          sourceUnitId: 'b1-17',
        },
        {
          id: 'lvl-b1-uoe-5',
          prompt:
            '5. By late July, the sunny beds were {{blank}} tomatoes, herbs, and bright marigolds that attracted bees.',
          options: ['producing', 'performing', 'inventing', 'attending'],
          acceptedAnswers: ['producing'],
          explanation:
            'Plants and gardens "produce" fruit, vegetables, and flowers.',
        },
        {
          id: 'lvl-b1-uoe-6',
          prompt:
            '6. Even people who never knew their neighbours before now stop for a chat {{blank}} they pass the gate.',
          options: ['whenever', 'unless', 'during', 'despite'],
          acceptedAnswers: ['whenever'],
          explanation:
            '"Whenever" means "every time that" and links two habitual clauses.',
        },
      ],
    },
    {
      id: 'lvl-b1-uoe-g2',
      type: 'gap_fill',
      title: 'Part 2: Open Cloze — Grammar & Linkers in Context',
      instructions:
        'Complete each sentence with ONE suitable word only.',
      items: [
        {
          id: 'lvl-b1-uoe-7',
          prompt:
            '1. My sister has worked at the marine research centre {{blank}} 2021, and she still loves her job.',
          acceptedAnswers: ['since'],
          explanation:
            '"Since + starting point in time (2021)" is used with the Present Perfect for an unfinished state.',
          sourceUnitId: 'b1-06',
        },
        {
          id: 'lvl-b1-uoe-8',
          prompt:
            '2. Before the new tram line opened, commuters {{blank}} to spend almost an hour stuck in morning traffic.',
          acceptedAnswers: ['used'],
          explanation:
            '"Used to + infinitive" describes a past habit or situation that is no longer true.',
          sourceUnitId: 'b1-04',
        },
        {
          id: 'lvl-b1-uoe-9',
          prompt:
            '3. The technician {{blank}} repaired our office coffee machine also left clear cleaning instructions.',
          acceptedAnswers: ['who', 'that'],
          explanation:
            'A defining relative clause referring to a person ("The technician") takes "who" or "that".',
          sourceUnitId: 'b1-19',
        },
        {
          id: 'lvl-b1-uoe-10',
          prompt:
            '4. {{blank}} the forecast promised clear skies, a sudden breeze forced the sailors back to harbour.',
          acceptedAnswers: ['although', 'though'],
          explanation:
            '"Although / Though + subject + verb" introduces a contrast between the forecast and what happened.',
        },
        {
          id: 'lvl-b1-uoe-11',
          prompt:
            '5. We will miss the last ferry to the island {{blank}} we leave the hotel before half past six.',
          acceptedAnswers: ['unless'],
          explanation:
            '"Unless" means "if not" in a First Conditional warning ("if we do not leave...").',
          sourceUnitId: 'b1-13',
        },
        {
          id: 'lvl-b1-uoe-12',
          prompt:
            '6. This suitcase is not light {{blank}} to fit inside the budget airline’s cabin allowance.',
          acceptedAnswers: ['enough'],
          explanation:
            '"Adjective + enough + to-infinitive" indicates sufficiency ("light enough to fit").',
          sourceUnitId: 'b1-17',
        },
      ],
    },
    {
      id: 'lvl-b1-uoe-g3',
      type: 'word_formation',
      title: 'Part 3: Word Formation',
      instructions:
        'Use the root word in capitals to form a word that fits both the grammar and meaning of each gap.',
      items: [
        {
          id: 'lvl-b1-uoe-13',
          prompt:
            '1. The receptionist at the youth hostel was extremely {{blank}} and drew us a map of nearby cafés.',
          rootWord: 'HELP',
          acceptedAnswers: ['helpful'],
          explanation:
            'Modifying a person after "extremely" requires the positive adjective "helpful".',
        },
        {
          id: 'lvl-b1-uoe-14',
          prompt:
            '2. Sitting on wooden benches for a four-hour train journey can be quite {{blank}}.',
          rootWord: 'COMFORT',
          acceptedAnswers: ['uncomfortable'],
          explanation:
            'Four hours on hard wooden benches requires the negative adjective "uncomfortable".',
        },
        {
          id: 'lvl-b1-uoe-15',
          prompt:
            '3. After discussing both courses with her tutor, Hannah made a final {{blank}} on Friday.',
          rootWord: 'DECIDE',
          acceptedAnswers: ['decision'],
          explanation:
            'After "made a final", a singular countable noun is required: "decision" ("make a decision").',
        },
        {
          id: 'lvl-b1-uoe-16',
          prompt:
            '4. Every cyclist must wear a helmet and bright lights for their own {{blank}} after dark.',
          rootWord: 'SAFE',
          acceptedAnswers: ['safety'],
          explanation:
            'After the possessive "their own", use the abstract noun "safety".',
        },
        {
          id: 'lvl-b1-uoe-17',
          prompt:
            '5. Reaching the mountain refuge before sunset was the most {{blank}} part of our trip.',
          rootWord: 'EXCITE',
          acceptedAnswers: ['exciting'],
          explanation:
            'An "-ing" participle adjective describes a thing or experience ("the most exciting part").',
        },
        {
          id: 'lvl-b1-uoe-18',
          prompt:
            '6. Local markets {{blank}} close by two o’clock, so it is sensible to shop before lunch.',
          rootWord: 'USUAL',
          acceptedAnswers: ['usually'],
          explanation:
            'An adverb of frequency is needed before the main verb "close": "usually".',
        },
      ],
    },
    {
      id: 'lvl-b1-uoe-g4',
      type: 'key_word_transformation',
      title: 'Part 4: Key Word Transformation',
      instructions:
        'Complete the second sentence so that it has a similar meaning to the first sentence, using between 2 and 5 words including the word given. Do not change the word given.',
      items: [
        {
          id: 'lvl-b1-uoe-19',
          prompt: '1. The last time I visited my uncle in Lisbon was three years ago.',
          contextLeadIn: 'I ',
          contextEnding: ' my uncle in Lisbon for three years.',
          keyWord: 'VISITED',
          minWords: 2,
          maxWords: 5,
          acceptedAnswers: ['have not visited', "haven't visited"],
          partialMatchClauses: [['have not', "haven't"], ['visited']],
          explanation:
            'Use the negative Present Perfect ("have not visited" / "haven\'t visited") with "for + duration" to express how long it has been since the last event.',
          sourceUnitId: 'b1-06',
        },
        {
          id: 'lvl-b1-uoe-20',
          prompt: '2. When Tom was a teenager, he played basketball every Saturday morning.',
          contextLeadIn: 'Tom ',
          contextEnding: ' basketball every Saturday morning when he was a teenager.',
          keyWord: 'USED',
          minWords: 2,
          maxWords: 5,
          acceptedAnswers: ['used to play'],
          partialMatchClauses: [['used to'], ['play']],
          explanation:
            'A discontinued past routine takes "used to + base verb" ("used to play").',
          sourceUnitId: 'b1-04',
        },
        {
          id: 'lvl-b1-uoe-21',
          prompt: '3. The green suitcase is heavier than the blue backpack.',
          contextLeadIn: 'The blue backpack is ',
          contextEnding: ' the green suitcase.',
          keyWord: 'AS',
          minWords: 2,
          maxWords: 5,
          acceptedAnswers: ['not as heavy as', 'not so heavy as'],
          partialMatchClauses: [['not as', 'not so'], ['heavy as']],
          explanation:
            'Reverse a comparative using "not as + adjective + as" ("not as heavy as").',
          sourceUnitId: 'b1-16',
        },
        {
          id: 'lvl-b1-uoe-22',
          prompt: '4. Local volunteers planted forty oak trees in the park last autumn.',
          contextLeadIn: 'Forty oak trees ',
          contextEnding: ' local volunteers in the park last autumn.',
          keyWord: 'WERE',
          minWords: 2,
          maxWords: 5,
          acceptedAnswers: ['were planted by'],
          partialMatchClauses: [['were planted'], ['planted by']],
          explanation:
            'Past Simple Passive with a plural subject requires "were + past participle + by" ("were planted by").',
          sourceUnitId: 'b1-15',
        },
        {
          id: 'lvl-b1-uoe-23',
          prompt: '5. Visitors must not take flash photographs inside the gallery.',
          contextLeadIn: 'Visitors ',
          contextEnding: ' flash photographs inside the gallery.',
          keyWord: 'ALLOWED',
          minWords: 2,
          maxWords: 5,
          acceptedAnswers: ['are not allowed to take', "aren't allowed to take"],
          partialMatchClauses: [['are not allowed', "aren't allowed"], ['to take']],
          explanation:
            'Prohibition ("must not") can be paraphrased with "are not allowed to + infinitive". Note: "aren\'t allowed to take" counts as 5 words.',
          sourceUnitId: 'b1-11',
        },
        {
          id: 'lvl-b1-uoe-24',
          prompt: '6. If we do not reserve a table tonight, the restaurant will be full.',
          contextLeadIn: 'The restaurant will be full ',
          contextEnding: ' a table tonight.',
          keyWord: 'UNLESS',
          minWords: 2,
          maxWords: 5,
          acceptedAnswers: ['unless we reserve', 'unless we book'],
          partialMatchClauses: [['unless we'], ['reserve', 'book']],
          explanation:
            '"Unless" replaces "if ... not" and is followed by an affirmative Present Simple verb ("unless we reserve").',
          sourceUnitId: 'b1-13',
        },
      ],
    },
  ],
  mediationTask: {
    id: 'lvl-b1-med',
    title: 'Paper 3: Written Mediation — Community E-Bike Trial',
    scenario:
      'Your friend Sam is coming to stay in your town for a week and asked for practical advice on getting around without hiring a car. You found a local notice board poster about a new community e-bike scheme. Write a helpful message to Sam summarising the key practical details, costs, and rules.',
    sourceTitle: 'Riverside Community E-Bike Trial — Visitor Information',
    sourceType: 'notice_board',
    sourceItems: [
      {
        heading: 'Bikes, Stations & Hours',
        bullets: [
          '120 electric bikes spread across 8 docking stations in the town centre and river park',
          'Operating daily from 06:00 to 22:00',
          'Riders must be aged 16 or older',
        ],
      },
      {
        heading: 'Passes & Deposit Rules',
        bullets: [
          '7-day Visitor Pass: €14 (includes unlimited rides up to 45 minutes each)',
          'Longer trips cost €1.50 for each extra 30 minutes',
          'Refundable €25 bank-card deposit required at registration',
        ],
      },
      {
        heading: 'Safety & Parking Rules',
        bullets: [
          'Free helmets can be borrowed from the Tourist Office on Market Square',
          'Bikes must be locked back into an official dock (leaving one on a pavement incurs a €15 fee)',
        ],
      },
    ],
    instructions: [
      'Write a short, friendly message to Sam (70–95 words).',
      'Select and paraphrase the key facts in your own words rather than copying bullet points word-for-word.',
      'Include station availability/hours, pass pricing & deposit rules, and safety/parking requirements.',
    ],
    targetRegister: 'informal',
    minWords: 70,
    maxWords: 95,
    checkpoints: [
      {
        id: 'med-b1-stations',
        label: 'Mention docking stations and daily operating hours',
        keywords: ['dock', 'station', '06:00', '22:00', '6', '10'],
      },
      {
        id: 'med-b1-pass',
        label: 'Explain the €14 weekly pass and 45-minute ride limit',
        keywords: ['14', '45', 'week', 'pass'],
      },
      {
        id: 'med-b1-extra',
        label: 'Note the €1.50 extra charge and €25 refundable deposit',
        keywords: ['deposit', '25', '1.50', 'extra'],
      },
      {
        id: 'med-b1-helmet',
        label: 'Mention free helmets at the Tourist Office',
        keywords: ['helmet', 'tourist'],
      },
      {
        id: 'med-b1-parking',
        label: 'Warn about locking bikes in official docks to avoid a €15 fee',
        keywords: ['lock', 'official', '15', 'fee', 'fine', 'pavement'],
      },
    ],
    expectedStructures: [
      'Modals of obligation and advice (have to, should, must)',
      'Relative clauses (which, where)',
      'Clear B1 connectors (because, however, so, in addition)',
    ],
    modelAnswer:
      'Hi Sam,\n\nYou should try the new e-bike scheme, which has eight docking stations operating daily from 06:00 to 22:00. A weekly pass costs €14 and includes unlimited 45-minute rides, although longer journeys cost €1.50 per extra half hour. You also have to leave a refundable €25 card deposit when signing up.\n\nFinally, you can pick up a free helmet at the Tourist Office, so remember to lock your bike at an official dock afterwards to avoid a €15 fee.\n\nBest wishes,\nAlex',
    modelNotes: [
      '83 words — comfortably inside the 70–95 word target.',
      'Paraphrases all 5 essential facts smoothly in an informal, helpful tone without lifting bullet points verbatim.',
      'Uses relative clauses ("which has..."), modals ("should", "have to"), and B1 linkers ("although", "finally", "so").',
    ],
  },
  writingTasks: [
    {
      id: 'lvl-b1-w1',
      taskNumber: 1,
      taskType: 'coproduction',
      genre: 'email',
      title: 'Part 1: Informal Email — Weekend Photography Workshop',
      scenario:
        'You received an email from your friend Maya inviting you to join a one-day photography workshop in the hills next Saturday. Read her message and write a reply covering all four questions.',
      stimulusText:
        'Hi! Our local camera club has two spaces left on next Saturday’s outdoor photography walk in Pine Valley, and I’d love you to come. Could you let me know what time you can get to the station on Saturday morning? Also, which camera or phone are you planning to use, and do you prefer taking street scenes or nature shots? Finally, everyone is bringing something for a shared picnic lunch—what could you bring?',
      bulletPrompts: [
        'Say what time you can arrive at the station on Saturday morning',
        'Explain which camera or phone you will bring and why',
        'Mention whether you prefer nature or street photography',
        'Suggest what food or drink you can bring for the shared picnic',
      ],
      targetRegister: 'informal',
      minWords: 90,
      maxWords: 120,
      checkpoints: [
        {
          id: 'w1-b1-time',
          label: 'State your arrival time at the station',
          keywords: ['station', 'arrive', 'get there', 'morning', '9', 'eight', 'nine', 'ten'],
        },
        {
          id: 'w1-b1-gear',
          label: 'Say what camera or phone you are bringing',
          keywords: ['camera', 'phone', 'lens', 'bring'],
        },
        {
          id: 'w1-b1-style',
          label: 'State your preference between nature and street photography',
          keywords: ['nature', 'street', 'landscape', 'prefer', 'rather'],
        },
        {
          id: 'w1-b1-picnic',
          label: 'Offer an item for the shared picnic lunch',
          keywords: ['picnic', 'bring', 'sandwich', 'salad', 'cake', 'fruit', 'drinks'],
        },
      ],
      expectedStructures: [
        'Future plans (going to, Present Continuous, will)',
        'Verb patterns (prefer, look forward to + -ing, would rather)',
        'Informal email salutation, clear paragraphs, and friendly closing',
      ],
      modelAnswer:
        'Hi Maya,\n\nThanks so much for inviting me to the Pine Valley photography walk! I have wanted to join a club trip for ages, so I am really excited about Saturday.\n\nI am taking the early bus, so I will arrive at the station at 9:15. I am going to bring my digital camera rather than just my phone because the hills have wonderful morning light. Although I usually enjoy street photos, I would love to practise nature shots this weekend.\n\nFor our shared picnic, I can easily make vegetable sandwiches and bring some fresh apples. Let me know if we need anything else!\n\nBest wishes,\nJordan',
      modelNotes: [
        '107 words — neatly centred within the 90–120 word window.',
        'Addresses all four bullet points across distinct, well-linked paragraphs.',
        'Maintains a warm, natural informal register with Present Continuous/going to/will and concession ("Although").',
      ],
    },
    {
      id: 'lvl-b1-w2',
      taskNumber: 2,
      taskType: 'production',
      genre: 'article',
      title: 'Part 2: Magazine Article — Learning a Practical Skill',
      scenario:
        'An English-language community magazine has asked readers to send in short articles about learning a practical skill outside school or work. Write an article describing your experience and giving advice to beginners.',
      bulletPrompts: [
        'Describe a practical skill you learned in your free time',
        'Explain why you decided to learn it',
        'Describe one challenge you faced and how you solved it',
        'Give one helpful tip for someone starting out',
      ],
      targetRegister: 'neutral',
      minWords: 100,
      maxWords: 130,
      checkpoints: [
        {
          id: 'w2-b1-skill',
          label: 'Identify the practical skill learned outside work/school',
          keywords: ['repair', 'cook', 'bake', 'sew', 'paint', 'garden', 'bicycle', 'bike', 'skill', 'wood'],
        },
        {
          id: 'w2-b1-reason',
          label: 'Explain why you chose to learn this skill',
          keywords: ['because', 'wanted', 'save', 'decided', 'tired', 'reason'],
        },
        {
          id: 'w2-b1-challenge',
          label: 'Describe a problem you faced and overcame',
          keywords: ['difficult', 'challenge', 'hard', 'mistake', 'however', 'patience', 'practice', 'learnt', 'learned'],
        },
        {
          id: 'w2-b1-tip',
          label: 'Give practical advice for beginners',
          keywords: ['should', 'tip', 'advice', 'beginner', 'start', 'recommend', 'first'],
        },
      ],
      expectedStructures: [
        'Narrative past tenses (Past Simple & Past Continuous) + Present Perfect',
        'Modal advice (should, can, have to)',
        'B1 discourse markers (firstly, however, because, finally)',
      ],
      modelAnswer:
        'Learning to mend my own clothes has been one of the most useful skills I have ever picked up. I decided to try basic sewing two winters ago because I was tired of throwing away favourite shirts whenever a button fell off or a seam tore.\n\nAt first, threading the needle and keeping my stitches straight felt surprisingly difficult. However, after watching short video lessons and practising on an old pillowcase, my hands became much steadier. Before long, I was even shortening trousers for friends.\n\nIf you want to start a practical hobby, you should begin with a tiny repair project rather than buying expensive tools. With thirty minutes of practice each week, you will quickly build real confidence.',
      modelNotes: [
        '119 words — comfortably inside the 100–130 word limit.',
        'Clear 3-paragraph magazine article structure with an engaging opening, problem-solution middle, and direct advice to the reader.',
        'Demonstrates Present Perfect, Past Simple, First Conditional ("If you want..., you should..."), and smooth B1 connectors.',
      ],
    },
  ],
};
