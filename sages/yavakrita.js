// Great Sages — Yavakrīta, with Raibhya, Arvāvasu and Parāvasu. Retold by Hari Pokkuluri.
// Told from the Mahābhārata, Āraṇyaka (Vana) Parva, Tīrthayātrā section — the tales the sage Lomaśa tells
// Yudhiṣṭhira at the āśrama of Raibhya — in fresh original wording.
// Block format: see the top of ramayana.js and sages.js.
window.SAGE_PLAN = Object.assign(window.SAGE_PLAN || {}, { yavakrita: [
  ["Two Friends, Two Households", "Mahābhārata, Āraṇyaka Parva (Tīrthayātrā)"],
  ["Tapas in the Fire", "Mahābhārata, Āraṇyaka Parva (Tīrthayātrā)"],
  ["The Old Man and the Sand Dam", "Mahābhārata, Āraṇyaka Parva (Tīrthayātrā)"],
  ["Bharadvāja's Warning — the Boy Who Would Live as Long as a Mountain", "Mahābhārata, Āraṇyaka Parva (Tīrthayātrā)"],
  ["The Wrong in the Spring Grove", "Mahābhārata, Āraṇyaka Parva (Tīrthayātrā)"],
  ["The Stolen Water-Pot", "Mahābhārata, Āraṇyaka Parva (Tīrthayātrā)"],
  ["A Father's Grief, a Father's Curse", "Mahābhārata, Āraṇyaka Parva (Tīrthayātrā)"],
  ["Parāvasu in the Dark", "Mahābhārata, Āraṇyaka Parva (Tīrthayātrā)"],
  ["Arvāvasu and the Sun — Why Learning Needs a Teacher", "Mahābhārata, Āraṇyaka Parva (Tīrthayātrā)"]
] });
window.RMY_WHO = Object.assign({
  "brihadyumna": { "av": "👑", "en": "Bṛhadyumna", "te": "బృహద్ద్యుమ్న మహారాజు", "d": "A king who held a long sacrifice with Raibhya's two sons, Parāvasu and Arvāvasu, as his priests.", "dt": "రైభ్యుని ఇద్దరు కుమారులు పరావసుడు, అర్వావసుడు ఋత్విక్కులుగా సుదీర్ఘ యాగం చేసిన రాజు." },
  "baladhi": { "av": "🧓", "en": "Bāladhi", "te": "బాలధి", "d": "A sage in a story Bharadvāja tells: grieving for a dead son, he did tapas for a son who would not die.", "dt": "భరద్వాజుడు చెప్పిన కథలోని ముని; చనిపోయిన కొడుకు కోసం దుఃఖించి, చావులేని కొడుకు కోసం తపస్సు చేశాడు." },
  "medhavi": { "av": "⛰️", "en": "Medhāvī", "te": "మేధావి", "d": "Bāladhi's son, whose life was bound to a mountain; he grew proud, insulted the sages, and died when the mountain was broken.", "dt": "బాలధి కుమారుడు; అతని ప్రాణం ఒక పర్వతంతో ముడిపడి ఉంది. గర్వంతో మునులను అవమానించి, ఆ పర్వతం బద్దలవగానే మరణించాడు." },
  "dhanushaksha": { "av": "🐃", "en": "Dhanuṣākṣa", "te": "ధనుషాక్షుడు", "d": "A sage insulted by Medhāvī; when his curse could not touch the boy, he had buffaloes break the mountain that held the boy's life.", "dt": "మేధావి అవమానించిన ముని; అతని శాపం ఆ బాలుణ్ణి తాకలేకపోయినప్పుడు, బాలుని ప్రాణం ముడిపడిన పర్వతాన్ని దున్నపోతులతో బద్దలు కొట్టించాడు." },
  "paravasu_wife": { "av": "👩", "en": "Parāvasu's wife", "te": "పరావసుని భార్య", "d": "Raibhya's daughter-in-law, whom Yavakrīta wronged in the āśrama grove. The Mahābhārata does not give her name.", "dt": "రైభ్యుని కోడలు; ఆశ్రమ వనంలో యవక్రీతుడు ఆమెకు అపచారం చేశాడు. మహాభారతం ఆమె పేరు చెప్పదు." }
}, window.RMY_WHO || {});
window.SAGE_CHAPTERS = (window.SAGE_CHAPTERS || []).concat([
{
 id: "yvk-1", sage: "yavakrita", n: 1, order: 6801, date: "2026-12-11",
 title: "Two Friends, Two Households", titleTe: "ఇద్దరు మిత్రులు, రెండు కుటుంబాలు",
 src: "Mahābhārata, Āraṇyaka Parva (Tīrthayātrā)",
 who: ["yavakri", "bharadvajamuni", "raibhya", "paravasu", "arvavasu", "lomasha", "yudhishthira"],
 pages: [
  [
   ["p", "In their years of exile in the forest, the Pāṇḍavas went on a long pilgrimage with the sage {lomasha|Lomaśa}, who knew a story for every holy place. On the road north towards the Himālaya, near the Gaṅgā, he stopped at a quiet old āśrama and said to {yudhishthira|Yudhiṣṭhira}: “This was the home of the sage {raibhya|Raibhya}. Here {yavakri|Yavakrīta}, the son of {bharadvajamuni|Bharadvāja}, came to his end. Bathe here, and listen.”", "అరణ్యవాస కాలంలో పాండవులు {lomasha|లోమశ మహర్షితో} కలిసి సుదీర్ఘ తీర్థయాత్ర చేశారు. ప్రతి పుణ్యక్షేత్రానికీ ఒక కథ ఆయనకు తెలుసు. హిమాలయాల వైపు ఉత్తరంగా వెళ్ళే దారిలో, గంగ దగ్గర, ఒక ప్రశాంతమైన పాత ఆశ్రమం దగ్గర ఆగి ఆయన {yudhishthira|ధర్మరాజుతో} అన్నాడు: “ఇది {raibhya|రైభ్య మహర్షి} నివాసం. {bharadvajamuni|భరద్వాజుని} కుమారుడు {yavakri|యవక్రీతుడు} ఇక్కడే అంతమయ్యాడు. ఇక్కడ స్నానం చేసి, ఈ కథ విను.”"],
   ["p", "What Lomaśa told is one of the darkest family stories in the Mahābhārata. It has a proud young man, an angry sage, a grieving father, a brother who lied and a brother who forgave. Almost everyone in it does something wrong, and almost everyone pays for it. And at its heart is one simple question: can knowledge be grabbed, or must it be learned?", "లోమశుడు చెప్పినది మహాభారతంలోని అత్యంత విషాదకరమైన కుటుంబ కథల్లో ఒకటి. అందులో గర్విష్ఠి అయిన ఒక యువకుడు ఉన్నాడు, కోపిష్ఠి అయిన ఒక ముని ఉన్నాడు, దుఃఖంలో మునిగిన ఒక తండ్రి ఉన్నాడు, అబద్ధం చెప్పిన ఒక అన్న ఉన్నాడు, క్షమించిన ఒక తమ్ముడు ఉన్నాడు. అందులో దాదాపు ప్రతి ఒక్కరూ ఏదో ఒక తప్పు చేస్తారు, దాదాపు ప్రతి ఒక్కరూ దానికి మూల్యం చెల్లిస్తారు. దాని హృదయంలో ఒకే ఒక సరళమైన ప్రశ్న ఉంది: జ్ఞానాన్ని లాక్కోవచ్చా, లేక నేర్చుకోవాలా?"],
   ["sglink", "The same story, told short, in Bharadvāja's life", "భరద్వాజుని జీవితంలో ఇదే కథ — క్లుప్తంగా", "bd-10"]
  ],
  [
   ["h", "Neighbours and friends", "పొరుగువారు, మిత్రులు"],
   ["p", "Bharadvāja and Raibhya were close friends and lived in neighbouring āśramas in the forest. They were great sages, both of them, but they were great in different ways. Raibhya and his two sons, {paravasu|Parāvasu} and {arvavasu|Arvāvasu}, were famous for their learning. They knew the Vedas through and through, and kings invited them to lead their sacrifices. Bharadvāja was a man of tapas — of quiet, hard self-discipline — rather than of books and debates.", "భరద్వాజుడూ రైభ్యుడూ ప్రాణ స్నేహితులు; అడవిలో పక్కపక్క ఆశ్రమాల్లో నివసించేవారు. ఇద్దరూ మహర్షులే, కానీ వేర్వేరు విధాలుగా గొప్పవారు. రైభ్యుడు, ఆయన ఇద్దరు కుమారులు {paravasu|పరావసుడు}, {arvavasu|అర్వావసుడు} తమ విద్యకు ప్రసిద్ధులు. వేదాలు వారికి క్షుణ్ణంగా వచ్చు; రాజులు తమ యాగాలు నడిపించడానికి వారిని ఆహ్వానించేవారు. భరద్వాజుడు గ్రంథాలకూ వాదాలకూ కాకుండా తపస్సుకు — నిశ్శబ్దమైన, కఠినమైన ఆత్మనిగ్రహానికి — పేరుగాంచినవాడు."],
   ["p", "Bharadvāja had one son, Yavakrīta. The boy grew up watching people come from far away to honour Raibhya and his sons, bowing to them and bringing them gifts — while his own father, sitting in the next āśrama, was passed by. The fathers themselves did not mind; they stayed friends. But the son minded very much.", "భరద్వాజునికి ఒక్కడే కొడుకు — యవక్రీతుడు. దూరదూరాల నుండి జనం వచ్చి రైభ్యునికీ ఆయన కొడుకులకూ నమస్కరించి కానుకలు ఇవ్వడం, పక్క ఆశ్రమంలోనే కూర్చున్న తన తండ్రిని పట్టించుకోకుండా వెళ్ళిపోవడం చూస్తూ ఆ పిల్లవాడు పెరిగాడు. తండ్రులిద్దరూ దాన్ని పట్టించుకోలేదు; స్నేహితులుగానే ఉన్నారు. కానీ కొడుకు మాత్రం దాన్ని చాలా పట్టించుకున్నాడు."]
  ],
  [
   ["h", "The seed of anger", "కోపపు విత్తనం"],
   ["p", "The Mahābhārata says plainly that when Yavakrīta saw his father not honoured as Raibhya was, anger took hold of him. It was not only love for his father. It was envy of Raibhya's sons, who were his own age and already famous, and a burning wish to be greater than they were — quickly.", "రైభ్యునికి దక్కిన గౌరవం తన తండ్రికి దక్కకపోవడం చూసి యవక్రీతుణ్ణి కోపం ఆవరించిందని మహాభారతం స్పష్టంగా చెబుతుంది. అది తండ్రి మీది ప్రేమ మాత్రమే కాదు. తన వయసువారే అయి అప్పటికే పేరు తెచ్చుకున్న రైభ్యుని కొడుకుల మీద అసూయ; వారికంటే గొప్పవాడు కావాలనే — అదీ త్వరగా కావాలనే — మండే కోరిక."],
   ["p", "Raibhya's sons had learned the Vedas the old way: years at their teacher's feet, repeating each line until it was perfect. Yavakrīta did not want to wait years. He decided he would win the Vedas by another road — by tapas so fierce that the gods themselves would have to hand him what other students spent their youth earning.", "రైభ్యుని కొడుకులు వేదాలను పాత పద్ధతిలో నేర్చుకున్నారు: ఏళ్ళ తరబడి గురువు పాదాల దగ్గర కూర్చుని, ప్రతి పంక్తినీ దోషం లేకుండా వచ్చేదాకా వల్లెవేస్తూ. యవక్రీతుడు ఏళ్ళ తరబడి ఆగదలచుకోలేదు. వేదాలను మరో దారిన సంపాదించాలని నిశ్చయించుకున్నాడు — ఇతర విద్యార్థులు తమ యవ్వనమంతా వెచ్చించి సంపాదించేదాన్ని దేవతలే తనకు అప్పగించక తప్పనంత ఉగ్రమైన తపస్సుతో."],
   ["dyk", "📿", "For centuries the Vedas were never read from a book. They passed only from a teacher's mouth to a pupil's ear, line by line. To learn them “without a teacher” was something no one had heard of.", "శతాబ్దాల పాటు వేదాలను పుస్తకం నుండి చదవలేదు. అవి గురువు నోటి నుండి శిష్యుని చెవికి, పంక్తి పంక్తిగా మాత్రమే అందాయి. “గురువు లేకుండా” వాటిని నేర్చుకోవడం అన్నది ఎవరూ ఎరుగని విషయం."],
   ["src", "Mahābhārata, Āraṇyaka (Vana) Parva, Tīrthayātrā section: Lomaśa brings the Pāṇḍavas to the āśrama of Raibhya and begins the story of Bharadvāja, Raibhya and Yavakrīta.", "మహాభారతం, ఆరణ్యక (వన) పర్వం, తీర్థయాత్రా భాగం: లోమశుడు పాండవులను రైభ్యుని ఆశ్రమానికి తీసుకువచ్చి భరద్వాజ, రైభ్య, యవక్రీతుల కథ ప్రారంభిస్తాడు."]
  ]
 ],
 remember: [
  ["{lomasha|Lomaśa} told this story to Yudhiṣṭhira at the old āśrama of {raibhya|Raibhya}.", "రైభ్యుని పాత ఆశ్రమం దగ్గర {lomasha|లోమశుడు} ఈ కథను ధర్మరాజుకు చెప్పాడు."],
  ["{bharadvajamuni|Bharadvāja} and Raibhya were friends; Raibhya and his sons were honoured for their learning.", "{bharadvajamuni|భరద్వాజుడు}, రైభ్యుడు స్నేహితులు; రైభ్యుడు, ఆయన కొడుకులు విద్యకు గౌరవం పొందారు."],
  ["{yavakri|Yavakrīta}, angry that his father was passed by, wanted the Vedas without years of study.", "తండ్రిని పట్టించుకోకపోవడంతో కోపించిన {yavakri|యవక్రీతుడు} ఏళ్ళ చదువు లేకుండానే వేదాలు కావాలనుకున్నాడు."]
 ],
 think: ["The two fathers stayed friends, but the son grew angry on his father's behalf. Can anger “for someone else” still lead us wrong?", "తండ్రులిద్దరూ స్నేహితులుగానే ఉన్నారు, కానీ కొడుకు తండ్రి తరఫున కోపం పెంచుకున్నాడు. “ఇంకొకరి కోసం” వచ్చే కోపం కూడా మనల్ని తప్పుదారి పట్టించగలదా?"]
},
{
 id: "yvk-2", sage: "yavakrita", n: 2, order: 6802, date: "2026-12-11",
 title: "Tapas in the Fire", titleTe: "అగ్ని ముందు తపస్సు",
 src: "Mahābhārata, Āraṇyaka Parva (Tīrthayātrā)",
 who: ["yavakri", "indra"],
 pages: [
  [
   ["p", "Yavakrīta lit a great fire and sat before it, letting its heat scorch his body day after day. This was tapas of the fiercest kind. The Mahābhārata says the heat of it troubled even {indra|Indra}, king of the gods, and so Indra came down to see who was doing it and why.", "యవక్రీతుడు ఒక పెద్ద అగ్నిని రగిల్చి దాని ముందు కూర్చున్నాడు; రోజుల తరబడి దాని వేడి తన శరీరాన్ని కాల్చేలా ఉండిపోయాడు. అది అత్యంత ఉగ్రమైన తపస్సు. దాని వేడి దేవరాజు {indra|ఇంద్రుణ్ణి} కూడా కలవరపెట్టిందని, అందుకే ఎవరు, ఎందుకు ఇలా చేస్తున్నారో చూడడానికి ఇంద్రుడు దిగివచ్చాడని మహాభారతం చెబుతుంది."],
   ["p", "“Why are you doing this?” Indra asked. Yavakrīta answered without hesitation: “I want the Vedas — all of them — to appear in me, such as no one has ever had them, and without learning them from a teacher. Learning from teachers takes far too long. That is why I am doing this tapas, Lord of the gods.”", "“ఎందుకిలా చేస్తున్నావు?” అని ఇంద్రుడు అడిగాడు. యవక్రీతుడు సంకోచం లేకుండా జవాబిచ్చాడు: “వేదాలన్నీ — ఇంతవరకు ఎవరికీ రానంతగా — నాలో ప్రకటం కావాలి; అదీ గురువు దగ్గర నేర్చుకోకుండా. గురువుల దగ్గర నేర్చుకోవడానికి చాలా కాలం పడుతుంది. అందుకే ఈ తపస్సు చేస్తున్నాను, దేవేంద్రా.”"]
  ],
  [
   ["h", "“You have taken the wrong road”", "“నువ్వు తప్పుదారి పట్టావు”"],
   ["p", "Indra did not grant it. “Brāhmaṇa,” he said, “the road you have taken is the wrong one. Why destroy yourself like this? Go and learn the Vedas from a teacher, as everyone does.” And he went away.", "ఇంద్రుడు వరం ఇవ్వలేదు. “బ్రాహ్మణా,” అన్నాడు, “నువ్వు పట్టిన దారి సరైనది కాదు. ఇలా నిన్ను నువ్వు ఎందుకు నాశనం చేసుకుంటావు? అందరిలాగే వెళ్ళి గురువు దగ్గర వేదాలు నేర్చుకో.” అని చెప్పి వెళ్ళిపోయాడు."],
   ["p", "Yavakrīta did not listen. He made his tapas harsher still. Again Indra came, and again he said the same thing: there is no short road to the Veda; go to a teacher. And Yavakrīta, stubborn as a stone, gave him an answer that frightened even the king of the gods.", "యవక్రీతుడు వినలేదు. తన తపస్సును ఇంకా కఠినం చేశాడు. ఇంద్రుడు మళ్ళీ వచ్చాడు, మళ్ళీ అదే మాట చెప్పాడు: వేదానికి దగ్గరి దారి లేదు; గురువు దగ్గరకు వెళ్ళు. రాయిలా మొండిగా ఉన్న యవక్రీతుడు దేవరాజునే భయపెట్టే జవాబిచ్చాడు."]
  ],
  [
   ["h", "A terrible threat", "ఒక భయంకరమైన బెదిరింపు"],
   ["p", "“If you will not give me what I ask,” he said, “then I will go further. I will cut off my limbs one by one and offer them into this blazing fire.” He meant it. He was ready to destroy his own body, piece by piece, rather than sit humbly at a teacher's feet.", "“నేను అడిగింది నువ్వు ఇవ్వకపోతే,” అన్నాడు, “ఇంకా ముందుకు వెళ్తాను. నా అవయవాలను ఒక్కొక్కటిగా నరికి ఈ మండే అగ్నిలో వేల్చేస్తాను.” అతను నిజంగానే అలా చేయదలచుకున్నాడు. గురువు పాదాల దగ్గర వినయంగా కూర్చోవడం కంటే తన శరీరాన్ని ముక్కముక్కలుగా నాశనం చేసుకోవడానికే సిద్ధపడ్డాడు."],
   ["p", "Notice the strange thing here. Yavakrīta was not lazy. He was willing to suffer terribly, more than any student. What he would not do was bow — wait, listen, be corrected, and admit that someone else knew more than he did. His tapas was hard work in the service of pride.", "ఇక్కడ ఒక విచిత్రం గమనించండి. యవక్రీతుడు సోమరి కాదు. ఏ విద్యార్థి కంటే ఎక్కువగా భయంకరమైన కష్టం భరించడానికి సిద్ధపడ్డాడు. అతను చేయనిది ఒక్కటే — వంగడం: ఆగడం, వినడం, సరిదిద్దించుకోవడం, తనకంటే ఇంకొకరికి ఎక్కువ తెలుసని ఒప్పుకోవడం. అతని తపస్సు గర్వానికి సేవ చేసిన కఠోర శ్రమ."],
   ["dyk", "🔥", "Tapas literally means “heat”. In the old stories it is a real power: a sage's tapas can grow so great that the gods feel it and must answer. That is why Indra keeps coming back.", "‘తపస్సు’ అనే మాటకు అసలు అర్థం “వేడి”. పాత కథల్లో అది నిజమైన శక్తి: ముని తపస్సు దేవతలకు తెలిసేంతగా, వారు జవాబివ్వక తప్పనంతగా పెరగగలదు. అందుకే ఇంద్రుడు మళ్ళీ మళ్ళీ వస్తూనే ఉన్నాడు."],
   ["src", "Mahābhārata, Āraṇyaka (Vana) Parva, Tīrthayātrā section: Yavakrīta's tapas before the fire; Indra's two visits and his advice to learn from a teacher; Yavakrīta's threat to offer his limbs into the fire.", "మహాభారతం, ఆరణ్యక (వన) పర్వం, తీర్థయాత్రా భాగం: అగ్ని ముందు యవక్రీతుని తపస్సు; ఇంద్రుడు రెండుసార్లు రావడం, గురువు దగ్గర నేర్చుకోమని సలహా; అవయవాలను అగ్నిలో వేల్చేస్తానని యవక్రీతుని బెదిరింపు."]
  ]
 ],
 remember: [
  ["{yavakri|Yavakrīta} scorched his body before a fire, asking for the Vedas without a teacher.", "గురువు లేకుండా వేదాలు కావాలని {yavakri|యవక్రీతుడు} అగ్ని ముందు శరీరాన్ని కాల్చుకున్నాడు."],
  ["{indra|Indra} came twice and told him: “Go and learn from a teacher.”", "{indra|ఇంద్రుడు} రెండుసార్లు వచ్చి “గురువు దగ్గర నేర్చుకో” అని చెప్పాడు."],
  ["Yavakrīta threatened to offer his own limbs into the fire.", "తన అవయవాలనే అగ్నిలో వేల్చేస్తానని యవక్రీతుడు బెదిరించాడు."]
 ],
 think: ["Yavakrīta would suffer anything except being taught. Why can it be harder to be a humble learner than to work very hard?", "యవక్రీతుడు ఏ కష్టమైనా భరిస్తాడు — ఒకరి దగ్గర నేర్చుకోవడం తప్ప. చాలా కష్టపడడం కంటే వినయంగా నేర్చుకునేవాడిగా ఉండడం ఎందుకు కష్టం కావచ్చు?"]
},
{
 id: "yvk-3", sage: "yavakrita", n: 3, order: 6803, date: "2026-12-11",
 title: "The Old Man and the Sand Dam", titleTe: "ముసలాయన, ఇసుక ఆనకట్ట",
 src: "Mahābhārata, Āraṇyaka Parva (Tīrthayātrā)",
 who: ["yavakri", "indra", "bharadvajamuni"],
 pages: [
  [
   ["p", "Indra tried one more time, and this time he did not argue. He took the form of a very old, sickly brāhmaṇa and went to the bank of the Gaṅgā, at the place where Yavakrīta came down to bathe. There the old man sat, scooping up handfuls of sand and throwing them into the river — again and again and again.", "ఇంద్రుడు ఇంకొక్కసారి ప్రయత్నించాడు; ఈసారి వాదించలేదు. చాలా ముసలివాడైన, రోగిష్ఠి బ్రాహ్మణుని రూపం దాల్చి, యవక్రీతుడు స్నానానికి దిగే చోట గంగ ఒడ్డుకు వెళ్ళాడు. అక్కడ ఆ ముసలాయన కూర్చుని దోసిళ్ళతో ఇసుక తీసి నదిలో వేస్తూ ఉన్నాడు — మళ్ళీ మళ్ళీ, మళ్ళీ మళ్ళీ."],
   ["p", "Yavakrīta watched for a while and then laughed. “Old man, what are you doing?” “I am building a dam across the Gaṅgā,” said the old man seriously, “so that people can cross over easily. They have such trouble getting across.”", "యవక్రీతుడు కాసేపు చూసి నవ్వాడు. “తాతా, ఏం చేస్తున్నావు?” “గంగకు అడ్డంగా ఆనకట్ట కడుతున్నాను,” అన్నాడు ముసలాయన గంభీరంగా, “జనం సులువుగా దాటడానికి. అవతలికి దాటడానికి వాళ్ళు చాలా ఇబ్బంది పడుతున్నారు.”"]
  ],
  [
   ["h", "“Just like you”", "“అచ్చం నీలాగే”"],
   ["p", "“You will never stop this great river with handfuls of sand,” said Yavakrīta. “Give it up. Take on something you can actually do.” The old man looked up at him. “Then I am doing just what you are doing. You want the Vedas by tapas, without study. If you can do that, I can do this.”", "“దోసిళ్ళ ఇసుకతో ఈ మహానదిని నువ్వెన్నటికీ ఆపలేవు,” అన్నాడు యవక్రీతుడు. “దీన్ని వదిలెయ్యి. నిజంగా చేయగలిగే పని ఏదైనా చేపట్టు.” ముసలాయన తలెత్తి అతని వైపు చూశాడు. “అయితే నువ్వు చేస్తున్నదే నేనూ చేస్తున్నాను. చదువు లేకుండా తపస్సుతో వేదాలు కావాలని నువ్వు కోరుతున్నావు. నువ్వు అది చేయగలిగితే, నేను ఇది చేయగలను.”"],
   ["p", "It was a perfect lesson. Each handful of sand is like a single prayer shouted at the sky; the river of the Veda is too deep and too long to be dammed that way. It has to be crossed slowly, with a guide, the way travellers cross a great river by boat.", "అది సరైన పాఠం. ప్రతి దోసెడు ఇసుకా ఆకాశానికి అరిచిన ఒక్కొక్క ప్రార్థన లాంటిది; వేదం అనే నది అలా కట్టలేనంత లోతైనది, పొడవైనది. యాత్రికులు పడవలో మహానదిని దాటినట్టు — నెమ్మదిగా, ఒక మార్గదర్శితో — దాన్ని దాటాలి."]
  ],
  [
   ["h", "The boon that should not have been asked", "అడగకూడని వరం"],
   ["p", "Yavakrīta understood the lesson — and refused it. He knew now that the old man was Indra. “If my effort is as useless as yours, Lord,” he said, “then give me what I asked, as a boon. Otherwise I will cut off my limbs, as I said.” Indra saw that nothing would turn him. “So be it,” he said. “The Vedas will appear in you, and in your father too. Go — you have your wish.”", "యవక్రీతునికి పాఠం అర్థమైంది — అయినా దాన్ని తిరస్కరించాడు. ఆ ముసలాయన ఇంద్రుడే అని అతనికి ఇప్పుడు తెలుసు. “ప్రభూ, నా ప్రయత్నం నీ ప్రయత్నమంత వ్యర్థమైతే,” అన్నాడు, “నేను అడిగిందాన్ని వరంగా ఇవ్వు. లేకపోతే చెప్పినట్టే నా అవయవాలు నరికేసుకుంటాను.” ఏదీ అతన్ని మార్చలేదని ఇంద్రుడు గ్రహించాడు. “సరే,” అన్నాడు. “వేదాలు నీలో ప్రకటమవుతాయి, నీ తండ్రిలో కూడా. వెళ్ళు — నీ కోరిక తీరింది.”"],
   ["p", "So Yavakrīta got what he wanted. The Vedas filled his mind without a day of lessons, and he ran home to his father, triumphant. He had beaten the slow way. Or so he thought.", "అలా యవక్రీతుడు కోరుకున్నది పొందాడు. ఒక్క రోజు పాఠం కూడా లేకుండా వేదాలు అతని మనసును నింపేశాయి; విజయగర్వంతో అతను తండ్రి దగ్గరకు పరుగెత్తాడు. నెమ్మది దారిని ఓడించేశాడు. కనీసం అలా అనుకున్నాడు."],
   ["dyk", "🏖️", "The word the old man uses for his dam is setu — the same word the Rāmāyaṇa uses for the bridge Rāma's army built across the sea to Laṅkā. That bridge was built with a guide and many hands; this one, with sand and pride, could never be.", "ముసలాయన తన ఆనకట్టకు వాడిన మాట ‘సేతువు’ — శ్రీరాముని సైన్యం సముద్రం మీదుగా లంకకు కట్టిన వారధికి రామాయణం వాడిన మాటే అది. ఆ వారధి ఒక మార్గదర్శితో, ఎన్నో చేతులతో కట్టబడింది; ఇసుకతో, గర్వంతో కట్టే ఈ సేతువు ఎన్నటికీ నిలవదు."],
   ["src", "Mahābhārata, Āraṇyaka (Vana) Parva, Tīrthayātrā section: Indra, disguised as an old brāhmaṇa, throws sand into the Bhāgīrathī to build a dam; Yavakrīta mocks him, is answered, and still wins the boon of the Vedas for himself and his father.", "మహాభారతం, ఆరణ్యక (వన) పర్వం, తీర్థయాత్రా భాగం: ముసలి బ్రాహ్మణుని వేషంలో ఇంద్రుడు ఆనకట్ట కోసం భాగీరథిలో ఇసుక వేయడం; యవక్రీతుడు ఎగతాళి చేసి, జవాబు పొంది, అయినా తనకూ తండ్రికీ వేదాల వరం సంపాదించడం."]
  ]
 ],
 remember: [
  ["{indra|Indra}, as an old man, threw sand into the Gaṅgā to build a dam.", "ముసలాయన రూపంలో {indra|ఇంద్రుడు} ఆనకట్ట కోసం గంగలో ఇసుక వేశాడు."],
  ["“I am doing just what you are doing” — the Vedas cannot be won that way.", "“నువ్వు చేస్తున్నదే నేనూ చేస్తున్నాను” — వేదాలు ఆ విధంగా రావు."],
  ["Yavakrīta forced the boon anyway, for himself and his father.", "అయినా యవక్రీతుడు తనకూ తండ్రికీ పట్టుబట్టి వరం సంపాదించాడు."]
 ],
 think: ["Yavakrīta understood the sand-dam lesson but still did not change. Have you ever understood that you were wrong and still found it hard to stop?", "యవక్రీతునికి ఇసుక ఆనకట్ట పాఠం అర్థమైంది, అయినా మారలేదు. మీరు తప్పు చేస్తున్నారని అర్థమైనా ఆపడం కష్టమైన సందర్భం ఎప్పుడైనా వచ్చిందా?"]
},
{
 id: "yvk-4", sage: "yavakrita", n: 4, order: 6804, date: "2026-12-11",
 title: "Bharadvāja's Warning — the Boy Who Would Live as Long as a Mountain", titleTe: "భరద్వాజుని హెచ్చరిక — పర్వతమంత కాలం బతకాల్సిన బాలుడు",
 src: "Mahābhārata, Āraṇyaka Parva (Tīrthayātrā)",
 who: ["yavakri", "bharadvajamuni", "raibhya", "baladhi", "medhavi", "dhanushaksha"],
 pages: [
  [
   ["p", "When Yavakrīta told his father what he had done, {bharadvajamuni|Bharadvāja} was not glad. “Son,” he said, “a boon won like this brings pride with it, and pride will make you small-minded and lead you to ruin. The gods gave you what you wanted, but be careful. Raibhya is a great sage, and he is quick to anger. Do nothing to provoke him.”", "తాను చేసినదంతా యవక్రీతుడు తండ్రికి చెప్పినప్పుడు {bharadvajamuni|భరద్వాజుడు} సంతోషించలేదు. “నాయనా,” అన్నాడు, “ఇలా సంపాదించిన వరం తనతో పాటు గర్వాన్ని తెస్తుంది; ఆ గర్వం నిన్ను సంకుచితుణ్ణి చేసి వినాశనానికి తీసుకుపోతుంది. దేవతలు నువ్వు కోరింది ఇచ్చారు, కానీ జాగ్రత్తగా ఉండు. రైభ్యుడు మహర్షి, కానీ ముక్కోపి. ఆయనకు కోపం తెప్పించే పని ఏదీ చెయ్యకు.”"],
   ["p", "To make his warning stick, the old sage told his son a story.", "తన హెచ్చరిక మనసులో నాటుకునేలా ఆ వృద్ధ ముని కొడుకుకు ఒక కథ చెప్పాడు."]
  ],
  [
   ["h", "A life tied to a mountain", "పర్వతంతో ముడిపడిన ప్రాణం"],
   ["p", "“There was once a sage named {baladhi|Bāladhi}. His son died, and in his grief he did great tapas, asking the gods for a son who would never die. The gods said: ‘No mortal can be free of death. But we can tie your son's life to something. As long as that lasts, he will live.’ Bāladhi pointed to the mountains. ‘Let my son live as long as these mountains stand.’ So a son was born to him, named {medhavi|Medhāvī}.”", "“ఒకప్పుడు {baladhi|బాలధి} అనే ముని ఉండేవాడు. అతని కొడుకు చనిపోయాడు; ఆ దుఃఖంలో చావులేని కొడుకు కావాలని దేవతలను కోరుతూ గొప్ప తపస్సు చేశాడు. దేవతలు అన్నారు: ‘మర్త్యుడెవడూ మరణం లేకుండా ఉండలేడు. కానీ నీ కొడుకు ప్రాణాన్ని దేనితోనైనా ముడివేయగలం. అది ఉన్నంత కాలం అతను బతుకుతాడు.’ బాలధి పర్వతాలను చూపించాడు. ‘ఈ పర్వతాలు నిలిచి ఉన్నంత కాలం నా కొడుకు బతకాలి.’ అలా అతనికి ఒక కొడుకు పుట్టాడు — పేరు {medhavi|మేధావి}.”"],
   ["p", "“Medhāvī knew about the boon, and it made him proud. He went about insulting the sages, sure that nothing could touch him. One day he insulted the sage {dhanushaksha|Dhanuṣākṣa}, who cursed him: ‘Be ashes!’ Nothing happened. The boy laughed. But Dhanuṣākṣa saw why his curse had failed. He sent great buffaloes against the mountain, and they broke it apart. When the mountain fell, the boy fell dead.”", "“ఆ వరం గురించి మేధావికి తెలుసు; దానితో గర్వం పెరిగింది. తననేదీ తాకలేదనే ధీమాతో మునులను అవమానిస్తూ తిరిగాడు. ఒకరోజు {dhanushaksha|ధనుషాక్షుడు} అనే మునిని అవమానించాడు. ఆ ముని ‘భస్మమైపో!’ అని శపించాడు. ఏమీ జరగలేదు. బాలుడు నవ్వాడు. కానీ తన శాపం ఎందుకు పనిచేయలేదో ధనుషాక్షుడు గ్రహించాడు. పెద్ద పెద్ద దున్నపోతులను ఆ పర్వతం మీదికి పంపాడు; అవి దాన్ని బద్దలు కొట్టేశాయి. పర్వతం కూలగానే బాలుడు కుప్పకూలి మరణించాడు.”"]
  ],
  [
   ["h", "“Do not go near Raibhya”", "“రైభ్యుని దగ్గరకు వెళ్ళకు”"],
   ["p", "“Bāladhi wept over his son,” Bharadvāja finished. “But the boy had brought it on himself. A boon does not protect a proud man — it only makes him careless. So listen to me, child. Do not be proud of what the gods have given you. Above all, keep away from Raibhya. He is full of power, and in anger he could destroy you.”", "“బాలధి కొడుకు కోసం విలపించాడు,” అంటూ భరద్వాజుడు ముగించాడు. “కానీ ఆ బాలుడు దాన్ని తానే తెచ్చుకున్నాడు. వరం గర్విష్ఠిని కాపాడదు — అజాగ్రత్తపరుణ్ణి మాత్రమే చేస్తుంది. కాబట్టి నా మాట విను, నాయనా. దేవతలు ఇచ్చినదాన్ని చూసుకుని గర్వపడకు. అన్నిటికంటే ముఖ్యంగా రైభ్యునికి దూరంగా ఉండు. ఆయన మహాశక్తిమంతుడు; కోపంలో నిన్ను నాశనం చేయగలడు.”"],
   ["p", "It is a father's story told with love and fear, and it fits Yavakrīta exactly: a young man who has won a great gift the easy way and thinks it makes him safe. Yavakrīta heard every word. He promised he would do as his father said. Then he went out and did the very opposite.", "అది ప్రేమతో, భయంతో ఒక తండ్రి చెప్పిన కథ; యవక్రీతునికి సరిగ్గా సరిపోతుంది: గొప్ప వరాన్ని సులభమైన దారిలో సంపాదించి, అది తనను కాపాడుతుందనుకునే యువకుడు. యవక్రీతుడు ప్రతి మాటా విన్నాడు. తండ్రి చెప్పినట్టే చేస్తానని మాట ఇచ్చాడు. తర్వాత బయటికి వెళ్ళి సరిగ్గా దానికి వ్యతిరేకంగా చేశాడు."],
   ["dyk", "⛰️", "Medhāvī's name means “the clever one”. The story's quiet joke is that the cleverest-sounding boy did the most foolish thing of all.", "‘మేధావి’ అంటే “తెలివైనవాడు”. అత్యంత తెలివైనవాడిలా అనిపించే పేరున్న బాలుడే అన్నిటికంటే మూర్ఖమైన పని చేశాడన్నది కథలోని మౌన హాస్యం."],
   ["src", "Mahābhārata, Āraṇyaka (Vana) Parva, Tīrthayātrā section: Bharadvāja warns Yavakrīta and tells him the story of Bāladhi, his son Medhāvī whose life was bound to a mountain, and the sage Dhanuṣākṣa.", "మహాభారతం, ఆరణ్యక (వన) పర్వం, తీర్థయాత్రా భాగం: భరద్వాజుడు యవక్రీతుణ్ణి హెచ్చరించి బాలధి, పర్వతంతో ప్రాణం ముడిపడిన అతని కొడుకు మేధావి, ధనుషాక్ష మునుల కథ చెప్పడం."]
  ]
 ],
 remember: [
  ["{bharadvajamuni|Bharadvāja} warned his son that a boon won this way breeds pride.", "ఇలా సంపాదించిన వరం గర్వాన్ని పెంచుతుందని {bharadvajamuni|భరద్వాజుడు} కొడుకును హెచ్చరించాడు."],
  ["{medhavi|Medhāvī}'s life was tied to a mountain; {dhanushaksha|Dhanuṣākṣa} had buffaloes break it.", "{medhavi|మేధావి} ప్రాణం పర్వతంతో ముడిపడింది; {dhanushaksha|ధనుషాక్షుడు} దున్నపోతులతో దాన్ని బద్దలు కొట్టించాడు."],
  ["“Keep away from Raibhya” — Yavakrīta promised, and broke his promise.", "“రైభ్యునికి దూరంగా ఉండు” — యవక్రీతుడు మాట ఇచ్చి, తప్పాడు."]
 ],
 think: ["Medhāvī thought his boon made him safe, so he stopped being careful. Can a great advantage sometimes make a person weaker instead of stronger?", "వరం తనను కాపాడుతుందని మేధావి జాగ్రత్తను వదిలేశాడు. గొప్ప అనుకూలత కొన్నిసార్లు మనిషిని బలపరచడానికి బదులు బలహీనపరచగలదా?"]
},
{
 id: "yvk-5", sage: "yavakrita", n: 5, order: 6805, date: "2026-12-11",
 title: "The Wrong in the Spring Grove", titleTe: "వసంత వనంలో జరిగిన అపచారం",
 src: "Mahābhārata, Āraṇyaka Parva (Tīrthayātrā)",
 who: ["yavakri", "raibhya", "paravasu", "paravasu_wife"],
 pages: [
  [
   ["p", "Yavakrīta now had the Vedas in his head and pride in his heart. The Mahābhārata says he began to trouble the other sages, mocking and insulting them, just as Medhāvī had done in his father's story. The lesson had gone in at one ear and out at the other.", "యవక్రీతుని తలలో ఇప్పుడు వేదాలు ఉన్నాయి, గుండెలో గర్వం ఉంది. తండ్రి చెప్పిన కథలో మేధావి చేసినట్టే అతను ఇతర మునులను ఎగతాళి చేస్తూ, అవమానిస్తూ బాధపెట్టడం మొదలుపెట్టాడని మహాభారతం చెబుతుంది. ఆ పాఠం ఒక చెవిలో దూరి మరో చెవిలో నుండి వెళ్ళిపోయింది."],
   ["p", "Then spring came — the month of Mādhava, when the forest is full of flowers and birdsong. Wandering without a care, Yavakrīta came into the grove of {raibhya|Raibhya}'s own āśrama — the one place his father had begged him to keep away from.", "అప్పుడు వసంతం వచ్చింది — అడవంతా పూలతో, పక్షుల పాటలతో నిండే మాధవ మాసం. ఏ చింతా లేకుండా తిరుగుతూ యవక్రీతుడు సరిగ్గా {raibhya|రైభ్యుని} ఆశ్రమ వనంలోకే వచ్చాడు — తండ్రి దూరంగా ఉండమని వేడుకున్న ఏకైక చోటు."]
  ],
  [
   ["h", "What he did", "అతను చేసినది"],
   ["p", "There he saw {paravasu_wife|the wife of Parāvasu}, Raibhya's daughter-in-law, alone in the grove. The epic says that desire robbed him of his senses, and that he spoke to her shamelessly, asking her to come to him. She knew what kind of man he was, and she was afraid of the power of his curses. He drew her aside against her will and wronged her.", "అక్కడ {paravasu_wife|పరావసుని భార్యను} — రైభ్యుని కోడలిని — వనంలో ఒంటరిగా చూశాడు. కామం అతని వివేకాన్ని హరించిందని, సిగ్గు లేకుండా తన దగ్గరకు రమ్మని ఆమెను అడిగాడని మహాభారతం చెబుతుంది. అతను ఎలాంటివాడో ఆమెకు తెలుసు; అతని శాపాల శక్తికి ఆమె భయపడింది. ఆమె ఇష్టానికి వ్యతిరేకంగా ఆమెను పక్కకు లాక్కుపోయి ఆమెకు అపచారం చేశాడు."],
   ["p", "The Mahābhārata does not dress this up, and neither will we. A young man who had been given the whole Veda used his power to frighten a woman and do her wrong, in the home of a family that had done nothing to him. All the learning in his head had not made him good. It was the worst thing he did, and it is the reason for everything that follows.", "మహాభారతం దీన్ని అలంకరించి చెప్పదు; మనమూ చెప్పం. వేదమంతా వరంగా పొందిన ఒక యువకుడు తనకు ఏ హానీ చేయని కుటుంబపు ఇంట్లో, తన శక్తితో ఒక స్త్రీని భయపెట్టి ఆమెకు అన్యాయం చేశాడు. తలలో ఉన్న విద్యంతా అతన్ని మంచివాణ్ణి చేయలేదు. అతను చేసిన అత్యంత ఘోరమైన పని అదే; ఆ తర్వాత జరిగినదంతటికీ కారణం అదే."]
  ],
  [
   ["h", "Raibhya comes home", "రైభ్యుడు ఇంటికి వస్తాడు"],
   ["p", "When Raibhya came back to his āśrama, he found his daughter-in-law weeping, shaking with fear and shame. He comforted her gently and asked what had happened. She told him everything: it was Yavakrīta.", "రైభ్యుడు ఆశ్రమానికి తిరిగి వచ్చేసరికి కోడలు భయంతో, అవమానంతో వణికిపోతూ ఏడుస్తూ ఉంది. ఆయన ఆమెను మృదువుగా ఓదార్చి ఏమి జరిగిందని అడిగాడు. ఆమె అంతా చెప్పింది: చేసింది యవక్రీతుడు."],
   ["p", "Raibhya's anger blazed up like fire. He tore a lock from his matted hair and offered it into the sacred fire with mantras. From the flames rose a woman, as beautiful as his daughter-in-law, exactly like her. He offered a second lock, and from the fire rose a rākṣasa with terrible eyes. Both stood before him. “What shall we do?” “Kill Yavakrīta,” said Raibhya.", "రైభ్యుని కోపం అగ్నిలా ఎగసింది. తన జటల నుండి ఒక జడను పెరికి, మంత్రాలతో పవిత్రాగ్నిలో వేల్చాడు. మంటల నుండి అచ్చం తన కోడలిలాగే, ఆమెంత అందమైన ఒక స్త్రీ లేచింది. రెండవ జడను వేల్చాడు; అగ్ని నుండి భయంకరమైన కళ్ళున్న ఒక రాక్షసుడు లేచాడు. ఇద్దరూ ఆయన ముందు నిలిచారు. “మేమేం చేయాలి?” “యవక్రీతుణ్ణి చంపండి,” అన్నాడు రైభ్యుడు."],
   ["dyk", "⚖️", "Raibhya was wronged, and his anger is easy to understand. But notice that he did not go to Bharadvāja, his old friend, or to any king for justice. He answered at once, alone, with death. The story does not call that right — and it will cost him dearly.", "రైభ్యునికి అన్యాయం జరిగింది; ఆయన కోపం అర్థం చేసుకోవడం సులభం. కానీ ఆయన న్యాయం కోసం తన పాత స్నేహితుడు భరద్వాజుని దగ్గరకు గానీ, ఏ రాజు దగ్గరకు గానీ వెళ్ళలేదు. ఒంటరిగా, వెంటనే, మరణంతో జవాబిచ్చాడు. కథ దాన్ని సరైనదని చెప్పదు — దానికి ఆయన భారీ మూల్యం చెల్లిస్తాడు."],
   ["src", "Mahābhārata, Āraṇyaka (Vana) Parva, Tīrthayātrā section: Yavakrīta's pride; in the spring month he wrongs Raibhya's daughter-in-law; Raibhya offers two locks of his hair into the fire and raises a woman and a rākṣasa to kill him.", "మహాభారతం, ఆరణ్యక (వన) పర్వం, తీర్థయాత్రా భాగం: యవక్రీతుని గర్వం; వసంత మాసంలో రైభ్యుని కోడలికి అతను చేసిన అపచారం; రైభ్యుడు రెండు జడలను అగ్నిలో వేల్చి అతన్ని చంపడానికి ఒక స్త్రీని, ఒక రాక్షసుణ్ణి సృష్టించడం."]
  ]
 ],
 remember: [
  ["Proud of his boon, {yavakri|Yavakrīta} began to insult the sages.", "వరం చూసుకుని గర్వించిన {yavakri|యవక్రీతుడు} మునులను అవమానించసాగాడు."],
  ["In spring he wronged {paravasu_wife|Parāvasu's wife} in Raibhya's grove.", "వసంతంలో రైభ్యుని వనంలో {paravasu_wife|పరావసుని భార్యకు} అపచారం చేశాడు."],
  ["{raibhya|Raibhya} raised a woman and a rākṣasa from the fire to kill him.", "{raibhya|రైభ్యుడు} అతన్ని చంపడానికి అగ్ని నుండి ఒక స్త్రీని, ఒక రాక్షసుణ్ణి సృష్టించాడు."]
 ],
 think: ["Yavakrīta knew the whole Veda, yet he did a terrible wrong. What does this story say about the difference between knowing a lot and being good?", "యవక్రీతునికి వేదమంతా వచ్చు, అయినా ఘోరమైన తప్పు చేశాడు. ఎక్కువ తెలిసి ఉండడానికీ మంచివాడిగా ఉండడానికీ ఉన్న తేడా గురించి ఈ కథ ఏమి చెబుతుంది?"]
},
{
 id: "yvk-6", sage: "yavakrita", n: 6, order: 6806, date: "2026-12-11",
 title: "The Stolen Water-Pot", titleTe: "దొంగిలించబడిన కమండలం",
 src: "Mahābhārata, Āraṇyaka Parva (Tīrthayātrā)",
 who: ["yavakri", "raibhya"],
 pages: [
  [
   ["p", "The woman from the fire went first. She found Yavakrīta and came to him smiling, and he, who had learned nothing, was charmed at once. While he was not watching, she slipped away his kamaṇḍalu — the little water-pot every ascetic carries — and was gone.", "అగ్ని నుండి పుట్టిన స్త్రీ ముందుగా వెళ్ళింది. యవక్రీతుణ్ణి కనుగొని నవ్వుతూ అతని దగ్గరకు వచ్చింది; ఏమీ నేర్చుకోని అతను వెంటనే మోహించాడు. అతను గమనించని క్షణంలో, ప్రతి తపస్వీ వెంట ఉంచుకునే చిన్న నీటి పాత్ర — కమండలం — తీసుకుని మాయమైపోయింది."],
   ["p", "Why did that matter? A brāhmaṇa who has not washed — who has not sipped water and purified his mouth — cannot use his mantras. Without his water-pot Yavakrīta was “ucchiṣṭa”, impure, and all the Vedas in his head were suddenly useless to him. He could not curse, could not chant, could not defend himself.", "అది ఎందుకంత ముఖ్యం? నీళ్ళతో ఆచమనం చేసి నోరు శుద్ధి చేసుకోని బ్రాహ్మణుడు తన మంత్రాలను ఉపయోగించలేడు. కమండలం లేకపోవడంతో యవక్రీతుడు ‘ఉచ్ఛిష్టుడు’ — అశుచి — అయ్యాడు; తలలో ఉన్న వేదాలన్నీ ఒక్కసారిగా అతనికి పనికిరాకుండా పోయాయి. శపించలేడు, మంత్రం పఠించలేడు, తనను తాను కాపాడుకోలేడు."]
  ],
  [
   ["h", "The chase", "వెంటాడడం"],
   ["p", "Then the rākṣasa came at him with a raised trident. Yavakrīta ran. He ran to a lake to wash so that he could use his mantras — and found it dry. He ran to the rivers — every one he reached had dried up. Wherever he looked for water, there was none. The power that had answered his tapas had turned away from him.", "అప్పుడు రాక్షసుడు శూలం ఎత్తి అతని మీదికి వచ్చాడు. యవక్రీతుడు పరుగెత్తాడు. మంత్రాలు ఉపయోగించడానికి శుద్ధి చేసుకుందామని ఒక సరస్సు దగ్గరకు పరుగెత్తాడు — అది ఎండిపోయి ఉంది. నదుల దగ్గరకు పరుగెత్తాడు — తాను చేరిన ప్రతి నదీ ఎండిపోయింది. ఎక్కడ నీళ్ళ కోసం వెతికినా నీళ్ళు లేవు. అతని తపస్సుకు జవాబిచ్చిన శక్తి అతని నుండి ముఖం తిప్పుకుంది."],
   ["p", "At last he ran for the one place he thought would save him: his father's agnihotra-house, where the sacred fires were kept. If he could get inside, among the fires, perhaps he would be safe.", "చివరకు తనను కాపాడుతుందనుకున్న ఒకే ఒక చోటికి పరుగెత్తాడు: పవిత్రాగ్నులు ఉండే తన తండ్రి అగ్నిహోత్ర శాల. లోపలికి, ఆ అగ్నుల మధ్యకు చేరగలిగితే బహుశా బతుకుతానని అనుకున్నాడు."]
  ],
  [
   ["h", "At his father's door", "తండ్రి గుమ్మం దగ్గర"],
   ["p", "But at the door of the fire-house sat its keeper, a blind śūdra servant who guarded it for Bharadvāja. Hearing someone rushing in, impure, toward the sacred fires, he did his duty: he caught hold of the young man and held him at the door. He could not see who it was.", "కానీ అగ్నిహోత్ర శాల గుమ్మం దగ్గర దాని కాపలాదారుడు కూర్చుని ఉన్నాడు — భరద్వాజుని కోసం దాన్ని కాపాడే ఒక గుడ్డి శూద్ర సేవకుడు. ఎవరో అశుచిగా పవిత్రాగ్నుల వైపు దూసుకొస్తున్నారని విని అతను తన కర్తవ్యం చేశాడు: ఆ యువకుణ్ణి పట్టుకుని గుమ్మం దగ్గరే ఆపేశాడు. వచ్చింది ఎవరో అతనికి కనబడలేదు."],
   ["p", "As Yavakrīta struggled in the old man's grip, the rākṣasa caught up and struck him with the trident. Yavakrīta fell dead on the threshold of his father's house. The rākṣasa went back to Raibhya, and the woman of fire went with him.", "ఆ ముసలాయన పట్టులో యవక్రీతుడు గింజుకుంటుండగా రాక్షసుడు వచ్చి శూలంతో అతన్ని పొడిచాడు. తండ్రి ఇంటి గడప మీదే యవక్రీతుడు నేలకొరిగాడు. రాక్షసుడు రైభ్యుని దగ్గరకు తిరిగి వెళ్ళాడు; అగ్ని నుండి పుట్టిన స్త్రీ కూడా అతనితో వెళ్ళింది."],
   ["dyk", "💧", "Everything Yavakrīta won without a teacher was lost the moment he lost a pot of water. Knowledge that rests on nothing but a boon, the story seems to say, can be taken away just as easily as it was given.", "గురువు లేకుండా యవక్రీతుడు సంపాదించినదంతా ఒక నీటి పాత్ర పోయిన క్షణంలోనే పోయింది. కేవలం వరం మీద ఆధారపడిన జ్ఞానం ఎంత సులభంగా ఇవ్వబడిందో అంతే సులభంగా తీసివేయబడుతుందని కథ చెబుతున్నట్టుంది."],
   ["src", "Mahābhārata, Āraṇyaka (Vana) Parva, Tīrthayātrā section: the woman of fire takes Yavakrīta's kamaṇḍalu; he finds the lake and rivers dry; the blind śūdra keeper holds him at the door of Bharadvāja's agnihotra-house, and the rākṣasa kills him there.", "మహాభారతం, ఆరణ్యక (వన) పర్వం, తీర్థయాత్రా భాగం: అగ్ని నుండి పుట్టిన స్త్రీ యవక్రీతుని కమండలం తీసుకుపోవడం; సరస్సూ నదులూ ఎండిపోయి కనిపించడం; గుడ్డి శూద్ర కాపలాదారుడు భరద్వాజుని అగ్నిహోత్ర శాల గుమ్మం దగ్గర అతన్ని ఆపడం, అక్కడే రాక్షసుడు అతన్ని చంపడం."]
  ]
 ],
 remember: [
  ["The woman from the fire stole {yavakri|Yavakrīta}'s water-pot, so he could not use his mantras.", "అగ్ని నుండి పుట్టిన స్త్రీ {yavakri|యవక్రీతుని} కమండలం తీసుకుపోయింది; అతను మంత్రాలు ఉపయోగించలేకపోయాడు."],
  ["Every lake and river he ran to was dry.", "అతను పరుగెత్తిన ప్రతి సరస్సూ, నదీ ఎండిపోయి ఉంది."],
  ["Held at his father's door by the blind keeper, he was killed by the rākṣasa.", "తండ్రి గుమ్మం దగ్గర గుడ్డి కాపలాదారుడు ఆపగా, రాక్షసుడు అతన్ని చంపాడు."]
 ],
 think: ["The blind keeper only did his duty, yet it cost Yavakrīta his life. Is anyone to blame for that moment — and if so, who?", "గుడ్డి కాపలాదారుడు తన కర్తవ్యం మాత్రమే చేశాడు, అయినా దానివల్ల యవక్రీతుని ప్రాణం పోయింది. ఆ క్షణానికి ఎవరైనా బాధ్యులా — అయితే ఎవరు?"]
},
{
 id: "yvk-7", sage: "yavakrita", n: 7, order: 6807, date: "2026-12-11",
 title: "A Father's Grief, a Father's Curse", titleTe: "తండ్రి దుఃఖం, తండ్రి శాపం",
 src: "Mahābhārata, Āraṇyaka Parva (Tīrthayātrā)",
 who: ["bharadvajamuni", "yavakri", "raibhya", "paravasu"],
 pages: [
  [
   ["p", "{bharadvajamuni|Bharadvāja} had been away. When he came home and went in to tend his sacred fires, something was wrong: the fires did not rise up to greet him as they always had. He turned to the blind keeper at the door. “Why do the fires not greet me today? What has happened here?”", "{bharadvajamuni|భరద్వాజుడు} బయటికి వెళ్ళి ఉన్నాడు. ఇంటికి తిరిగి వచ్చి తన పవిత్రాగ్నుల దగ్గరకు వెళ్ళగానే ఏదో తేడాగా ఉంది: ఎప్పటిలా అగ్నులు ఆయనను స్వాగతించడానికి ఎగసిపడలేదు. గుమ్మం దగ్గరి గుడ్డి కాపలాదారుని వైపు తిరిగాడు. “ఈ రోజు అగ్నులు నన్నెందుకు స్వాగతించలేదు? ఇక్కడ ఏం జరిగింది?”"],
   ["p", "The keeper told him all of it: how a young man had rushed up impure, how he had held him at the door, and how a rākṣasa had come and killed him with a trident — and that the young man was his son, Yavakrīta. Then Bharadvāja saw the body of his only child lying on his own threshold.", "కాపలాదారుడు అంతా చెప్పాడు: ఒక యువకుడు అశుచిగా ఎలా దూసుకొచ్చాడో, తాను అతన్ని గుమ్మం దగ్గర ఎలా ఆపాడో, ఒక రాక్షసుడు వచ్చి శూలంతో అతన్ని ఎలా చంపాడో — ఆ యువకుడు ఆయన కొడుకు యవక్రీతుడేనని. అప్పుడు భరద్వాజుడు తన ఒక్కగానొక్క బిడ్డ శవం తన గడప మీదే పడి ఉండడం చూశాడు."]
  ],
  [
   ["h", "The curse", "శాపం"],
   ["p", "His grief was beyond words. He knew his son had done wrong; he had warned him. But a father's sorrow does not reason. In his anguish he turned on his old friend. “Raibhya has taken my only son from me,” he cried. “So may Raibhya's own eldest son kill him — and soon, though Raibhya will have done him no wrong.”", "ఆయన దుఃఖం మాటలకందనిది. తన కొడుకు తప్పు చేశాడని ఆయనకు తెలుసు; తానే హెచ్చరించాడు. కానీ తండ్రి దుఃఖం తర్కించదు. ఆ వేదనలో తన పాత స్నేహితుని మీదే విరుచుకుపడ్డాడు. “రైభ్యుడు నా ఒక్కగానొక్క కొడుకును నా నుండి లాక్కున్నాడు,” అని అరిచాడు. “కాబట్టి రైభ్యుని సొంత పెద్ద కొడుకే అతన్ని చంపుగాక — త్వరలోనే, రైభ్యుడు వాడికి ఏ అపకారమూ చేయకపోయినా.”"],
   ["p", "The words were hardly spoken before he regretted them. The Mahābhārata gives his lament: he had no son left, and in his grief he had cursed his dearest friend. What was left for him in this world?", "ఆ మాటలు నోటి నుండి వచ్చీ రాగానే ఆయన పశ్చాత్తాపపడ్డాడు. మహాభారతం ఆయన విలాపాన్ని ఇస్తుంది: తనకు కొడుకు మిగలలేదు; దుఃఖంలో తన ప్రాణ స్నేహితుణ్ణే శపించాడు. ఈ లోకంలో తనకు ఇంకేం మిగిలింది?"]
  ],
  [
   ["h", "Into the fire", "అగ్నిలోకి"],
   ["p", "Bharadvāja lit the funeral fire for his son and performed his last rites. Then, the epic says, the old sage entered the same fire himself and gave up his life. The friend who had never minded being passed over, the quiet man of tapas, died of the wreck his son's pride had made.", "భరద్వాజుడు కొడుకుకు చితి రగిల్చి అంత్యక్రియలు చేశాడు. ఆ తర్వాత ఆ వృద్ధ ముని తానే అదే అగ్నిలో ప్రవేశించి ప్రాణత్యాగం చేశాడని మహాభారతం చెబుతుంది. తనను పట్టించుకోకపోయినా ఎన్నడూ బాధపడని ఆ స్నేహితుడు, ఆ నిశ్శబ్ద తపస్వి, కొడుకు గర్వం చేసిన వినాశనానికి బలైపోయాడు."],
   ["p", "So by now there were two dead in one house — and a curse hanging over the house next door. A wrong done in a spring grove had already cost two lives, and it was not finished.", "అలా ఇప్పటికే ఒక ఇంట్లో ఇద్దరు చనిపోయారు — పక్కింటి మీద ఒక శాపం వేలాడుతోంది. వసంత వనంలో చేసిన ఒక తప్పు అప్పటికే రెండు ప్రాణాలు తీసింది; అది ఇంకా ముగియలేదు."],
   ["dyk", "🕯️", "In the Mahābhārata, a curse spoken in grief or anger cannot be taken back, even by the one who spoke it. Again and again the epic shows sages regretting a curse the moment it leaves their lips.", "మహాభారతంలో దుఃఖంలో గానీ కోపంలో గానీ పలికిన శాపాన్ని, పలికినవారే అయినా వెనక్కి తీసుకోలేరు. శాపం నోటి నుండి జారిన క్షణమే దానికి పశ్చాత్తాపపడే మునులను మహాభారతం మళ్ళీ మళ్ళీ చూపిస్తుంది."],
   ["src", "Mahābhārata, Āraṇyaka (Vana) Parva, Tīrthayātrā section: Bharadvāja returns, the fires do not greet him, the blind keeper tells him of his son's death; he curses Raibhya to be killed by his eldest son, laments, burns his son's body and enters the fire himself.", "మహాభారతం, ఆరణ్యక (వన) పర్వం, తీర్థయాత్రా భాగం: భరద్వాజుడు తిరిగి రావడం, అగ్నులు ఆయనను స్వాగతించకపోవడం, గుడ్డి కాపలాదారుడు కొడుకు మరణం గురించి చెప్పడం; పెద్ద కొడుకు చేతిలోనే చస్తాడని రైభ్యుణ్ణి శపించడం, విలపించడం, కొడుకు దేహాన్ని దహనం చేసి తానూ అగ్నిలో ప్రవేశించడం."]
  ]
 ],
 remember: [
  ["{bharadvajamuni|Bharadvāja}'s sacred fires did not greet him; the blind keeper told him his son was dead.", "{bharadvajamuni|భరద్వాజుని} అగ్నులు ఆయనను స్వాగతించలేదు; కొడుకు చనిపోయాడని గుడ్డి కాపలాదారుడు చెప్పాడు."],
  ["In grief he cursed {raibhya|Raibhya}: “May your eldest son kill you.”", "దుఃఖంలో {raibhya|రైభ్యుణ్ణి} శపించాడు: “నీ పెద్ద కొడుకే నిన్ను చంపుగాక.”"],
  ["Regretting it, he cremated his son and entered the fire himself.", "పశ్చాత్తాపంతో కొడుకును దహనం చేసి, తానూ అగ్నిలో ప్రవేశించాడు."]
 ],
 think: ["Bharadvāja knew his son had done wrong, yet in grief he cursed his friend. Why do strong feelings sometimes make good people do things they regret at once?", "కొడుకు తప్పు చేశాడని భరద్వాజునికి తెలుసు, అయినా దుఃఖంలో స్నేహితుణ్ణి శపించాడు. బలమైన భావాలు మంచివారిని కూడా వెంటనే పశ్చాత్తాపపడే పనులు ఎందుకు చేయిస్తాయి?"]
},
{
 id: "yvk-8", sage: "yavakrita", n: 8, order: 6808, date: "2026-12-11",
 title: "Parāvasu in the Dark", titleTe: "చీకటిలో పరావసుడు",
 src: "Mahābhārata, Āraṇyaka Parva (Tīrthayātrā)",
 who: ["paravasu", "arvavasu", "raibhya", "brihadyumna"],
 pages: [
  [
   ["p", "In those days King {brihadyumna|Bṛhadyumna} was holding a great sacrifice, and he had chosen Raibhya's two learned sons, {paravasu|Parāvasu} and {arvavasu|Arvāvasu}, as his priests. The brothers stayed at the king's sacrifice, while their father Raibhya and Parāvasu's wife stayed at home in the āśrama.", "ఆ రోజుల్లో {brihadyumna|బృహద్ద్యుమ్న మహారాజు} ఒక మహాయాగం చేస్తున్నాడు; రైభ్యుని ఇద్దరు విద్వాంసులైన కొడుకులు {paravasu|పరావసుడు}, {arvavasu|అర్వావసుడు} ఆయన ఋత్విక్కులు. సోదరులిద్దరూ రాజు యాగంలో ఉన్నారు; వారి తండ్రి రైభ్యుడు, పరావసుని భార్య ఆశ్రమంలో ఇంటి దగ్గరే ఉన్నారు."],
   ["p", "One night Parāvasu set out alone to visit his wife. He walked through the forest in the last dark hours before dawn. Near the āśrama he saw something moving among the trees — a shape wrapped in a black antelope skin. In the dark it looked to him like a wild animal.", "ఒక రాత్రి పరావసుడు భార్యను చూడడానికి ఒంటరిగా బయలుదేరాడు. తెల్లవారకముందు చివరి చీకటి గడియల్లో అడవిలో నడుస్తున్నాడు. ఆశ్రమం దగ్గర చెట్ల మధ్య ఏదో కదలడం చూశాడు — నల్ల జింక చర్మం కప్పుకున్న ఒక ఆకారం. చీకటిలో అది అతనికి అడవి జంతువులా కనిపించింది."]
  ],
  [
   ["h", "The curse comes true", "శాపం ఫలిస్తుంది"],
   ["p", "Wanting only to protect himself, Parāvasu struck it down. It was his own father. Raibhya, awake before dawn, had been walking in the forest wrapped in his deerskin. Bharadvāja's curse had come true, just as he had spoken it: Raibhya's eldest son had killed him, and Raibhya had done that son no wrong.", "తనను తాను కాపాడుకోవాలని మాత్రమే అనుకుని పరావసుడు దాన్ని కొట్టి పడేశాడు. అది అతని సొంత తండ్రే. తెల్లవారకముందే లేచిన రైభ్యుడు జింక చర్మం కప్పుకుని అడవిలో నడుస్తున్నాడు. భరద్వాజుని శాపం ఆయన పలికినట్టే ఫలించింది: రైభ్యుని పెద్ద కొడుకే ఆయనను చంపాడు; ఆ కొడుకుకు రైభ్యుడు ఏ అపకారమూ చేయలేదు."],
   ["p", "Parāvasu did the funeral rites for his father. Killing a brāhmaṇa — even by mistake — is one of the gravest sins, and it called for a long, hard vow of expiation. But the king's sacrifice could not be left. So Parāvasu went back and said to his younger brother: “The king's work cannot wait, and I cannot do both. You keep the vow of expiation for me. I will carry on the sacrifice alone.”", "పరావసుడు తండ్రికి అంత్యక్రియలు చేశాడు. బ్రాహ్మణుణ్ణి చంపడం — పొరపాటున అయినా — అత్యంత ఘోరమైన పాపాల్లో ఒకటి; దానికి సుదీర్ఘమైన, కఠినమైన ప్రాయశ్చిత్త వ్రతం చేయాలి. కానీ రాజు యాగాన్ని వదిలేయలేరు. కాబట్టి పరావసుడు తిరిగి వెళ్ళి తమ్ముడితో అన్నాడు: “రాజు పని ఆగదు; నేను రెండూ చేయలేను. నా తరఫున నువ్వు ప్రాయశ్చిత్త వ్రతం చెయ్యి. యాగం నేనొక్కడినే నడిపిస్తాను.”"]
  ],
  [
   ["h", "Arvāvasu takes the sin on himself", "అర్వావసుడు పాపాన్ని తన మీద వేసుకుంటాడు"],
   ["p", "Arvāvasu agreed without a word of complaint. For his brother's sake he kept the whole vow of expiation for a brāhmaṇa's killing — a sin he had not committed. When it was done, he came back to the king's sacrifice to take up his work again.", "అర్వావసుడు ఒక్క మాట కూడా ఫిర్యాదు చేయకుండా ఒప్పుకున్నాడు. అన్న కోసం, తాను చేయని బ్రహ్మహత్యా పాపానికి ప్రాయశ్చిత్త వ్రతాన్ని పూర్తిగా ఆచరించాడు. అది ముగిశాక తన పని తిరిగి చేపట్టడానికి రాజు యాగానికి వచ్చాడు."],
   ["p", "But when Parāvasu saw him coming, he cried out before the king: “Do not let this man in! He is a brāhmaṇa-killer — he will defile your sacrifice!” The king ordered his servants to drive Arvāvasu out. Again and again Arvāvasu said, “I did not do it. My brother did. I only kept the vow to free him.” No one believed him. He was thrown out of the sacrifice in disgrace, with his brother's sin on his name.", "కానీ అతను రావడం చూసిన పరావసుడు రాజు ముందు అరిచాడు: “ఇతన్ని లోపలికి రానివ్వకండి! ఇతను బ్రహ్మహంతకుడు — మీ యాగాన్ని అపవిత్రం చేస్తాడు!” అర్వావసుణ్ణి బయటికి గెంటేయమని రాజు సేవకులను ఆజ్ఞాపించాడు. “నేను చేయలేదు. మా అన్న చేశాడు. అతన్ని విడిపించడానికి నేను వ్రతం మాత్రమే చేశాను,” అని అర్వావసుడు మళ్ళీ మళ్ళీ చెప్పాడు. ఎవరూ నమ్మలేదు. అన్న పాపం తన పేరు మీద వేసుకుని, అవమానంతో అతను యాగం నుండి గెంటివేయబడ్డాడు."],
   ["dyk", "🦌", "The black antelope skin is what a Vedic sage wears for his rites. The very thing that marked Raibhya as a holy man is what made his son mistake him for a beast in the dark.", "నల్ల జింక చర్మం వైదిక ముని తన కర్మల కోసం ధరించేది. రైభ్యుణ్ణి పవిత్రుడిగా గుర్తించే ఆ వస్తువే చీకటిలో ఆయన కొడుకు ఆయనను జంతువుగా పొరబడేలా చేసింది."],
   ["src", "Mahābhārata, Āraṇyaka (Vana) Parva, Tīrthayātrā section: Parāvasu and Arvāvasu at King Bṛhadyumna's sacrifice; Parāvasu kills Raibhya in the dark, taking him for an animal; Arvāvasu keeps the expiation for him and is then accused and driven out.", "మహాభారతం, ఆరణ్యక (వన) పర్వం, తీర్థయాత్రా భాగం: బృహద్ద్యుమ్నుని యాగంలో పరావసుడు, అర్వావసుడు; జంతువనుకుని చీకటిలో పరావసుడు రైభ్యుణ్ణి చంపడం; అర్వావసుడు అతని తరఫున ప్రాయశ్చిత్తం చేసి, ఆ తర్వాత నిందించబడి గెంటివేయబడడం."]
  ]
 ],
 remember: [
  ["In the dark, {paravasu|Parāvasu} took his father, wrapped in a deerskin, for an animal and killed him.", "చీకటిలో జింక చర్మం కప్పుకున్న తండ్రిని జంతువనుకుని {paravasu|పరావసుడు} చంపాడు."],
  ["{arvavasu|Arvāvasu} kept the vow of expiation for his brother's sin.", "అన్న పాపానికి {arvavasu|అర్వావసుడు} ప్రాయశ్చిత్త వ్రతం చేశాడు."],
  ["Parāvasu then called Arvāvasu the killer, and the king drove him out.", "తర్వాత పరావసుడు అర్వావసుణ్ణే హంతకుడన్నాడు; రాజు అతన్ని గెంటివేశాడు."]
 ],
 think: ["Parāvasu's first act was an accident; his second — blaming his brother — was a choice. Which do you think was the greater wrong, and why?", "పరావసుని మొదటి పని ప్రమాదం; రెండవది — తమ్ముడిని నిందించడం — అతని ఎంపిక. ఏది పెద్ద తప్పని మీరనుకుంటున్నారు, ఎందుకు?"]
},
{
 id: "yvk-9", sage: "yavakrita", n: 9, order: 6809, date: "2026-12-11",
 title: "Arvāvasu and the Sun — Why Learning Needs a Teacher", titleTe: "అర్వావసుడు, సూర్యుడు — విద్యకు గురువు ఎందుకు కావాలి",
 src: "Mahābhārata, Āraṇyaka Parva (Tīrthayātrā)",
 who: ["arvavasu", "paravasu", "surya", "raibhya", "bharadvajamuni", "yavakri", "lomasha", "yudhishthira"],
 pages: [
  [
   ["p", "Driven out and disgraced, {arvavasu|Arvāvasu} did not curse his brother or plot revenge. He went into the forest and gave himself to tapas. There he worshipped {surya|Sūrya}, the Sun, with a secret Vedic rite of the Sun that he knew. The Mahābhārata says the gods were so pleased with him that they came to him themselves and told him to choose a boon.", "గెంటివేయబడి అవమానపడిన {arvavasu|అర్వావసుడు} అన్నను శపించలేదు, పగ తీర్చుకోవాలని పన్నాగం పన్నలేదు. అడవికి వెళ్ళి తపస్సులో మునిగిపోయాడు. అక్కడ తనకు తెలిసిన రహస్యమైన సూర్య సంబంధ వైదిక విధితో {surya|సూర్యభగవానుని} ఆరాధించాడు. అతనిపై ప్రసన్నులైన దేవతలు స్వయంగా అతని దగ్గరకు వచ్చి వరం కోరుకోమన్నారని మహాభారతం చెబుతుంది."],
   ["p", "Arvāvasu could have asked to be cleared and his brother punished. He asked for the very opposite. He asked that his father {raibhya|Raibhya} be brought back to life; that his brother {paravasu|Parāvasu} be freed from the sin of the killing; and that {bharadvajamuni|Bharadvāja} and {yavakri|Yavakrīta} — the friend his father had wronged, and the man who had wronged his own family — live again too.", "అర్వావసుడు తన నిర్దోషిత్వం రుజువై, అన్నకు శిక్ష పడాలని అడగవచ్చు. అతను సరిగ్గా దానికి వ్యతిరేకంగా అడిగాడు. తన తండ్రి {raibhya|రైభ్యుడు} మళ్ళీ బతకాలని; అన్న {paravasu|పరావసుడు} హత్యా పాపం నుండి విముక్తుడు కావాలని; {bharadvajamuni|భరద్వాజుడు}, {yavakri|యవక్రీతుడు} — తన తండ్రి అన్యాయం చేసిన స్నేహితుడూ, తన కుటుంబానికే అన్యాయం చేసిన మనిషీ — కూడా మళ్ళీ బతకాలని అడిగాడు."]
  ],
  [
   ["h", "All three live again", "ముగ్గురూ మళ్ళీ బతుకుతారు"],
   ["p", "The gods granted it all. Raibhya, Bharadvāja and Yavakrīta rose up alive, and Parāvasu's sin left him. The quarrel that had begun with envy and grown through lust, anger, grief and lies ended with one man's forgiveness. Of everyone in the story, the only one who did no wrong at all was the one who had been treated worst — and he was the one who healed it.", "దేవతలు అన్నీ ప్రసాదించారు. రైభ్యుడు, భరద్వాజుడు, యవక్రీతుడు ప్రాణాలతో లేచారు; పరావసుని పాపం అతన్ని విడిచిపోయింది. అసూయతో మొదలై కామం, కోపం, దుఃఖం, అబద్ధాలతో పెరిగిన ఆ గొడవ ఒక్క మనిషి క్షమతో ముగిసింది. కథలోని అందరిలోనూ ఏ తప్పూ చేయనివాడు ఒక్కడే — అందరికంటే ఎక్కువ అన్యాయానికి గురైనవాడు. ఆ గాయాన్ని మాన్పినవాడూ అతనే."],
   ["p", "The Mahābhārata does not say how the families lived together afterwards — whether Raibhya forgave Yavakrīta, or how Parāvasu faced his brother. It leaves those silences, and so do we.", "ఆ తర్వాత ఆ కుటుంబాలు ఎలా కలిసి బతికాయో — రైభ్యుడు యవక్రీతుణ్ణి క్షమించాడా, పరావసుడు తమ్ముడి ముఖం ఎలా చూశాడో — మహాభారతం చెప్పదు. ఆ మౌనాలను అది అలాగే వదిలేస్తుంది; మనమూ అలాగే వదిలేద్దాం."]
  ],
  [
   ["h", "Yavakrīta's question", "యవక్రీతుని ప్రశ్న"],
   ["p", "Then Yavakrīta, alive again, asked the gods the question that had burned in him: “I learned the Vedas. I kept my vows. How could Raibhya, who also knew the Vedas, kill me?” The gods answered: “You learned the Vedas without a teacher, easily, by force. Raibhya learned them the hard way — from his teachers, pleasing them by long service. That is why his power was greater than yours.”", "అప్పుడు మళ్ళీ బతికిన యవక్రీతుడు తనను దహిస్తున్న ప్రశ్నను దేవతలను అడిగాడు: “నేను వేదాలు నేర్చుకున్నాను. వ్రతాలు పాటించాను. వేదాలు తెలిసిన రైభ్యుడు నన్నెలా చంపగలిగాడు?” దేవతలు జవాబిచ్చారు: “నువ్వు గురువు లేకుండా, సులువుగా, బలవంతంగా వేదాలు సంపాదించావు. రైభ్యుడు వాటిని కష్టమైన దారిలో — తన గురువుల దగ్గర, దీర్ఘకాలం సేవ చేసి వారిని సంతోషపెట్టి — నేర్చుకున్నాడు. అందుకే అతని శక్తి నీ శక్తి కంటే గొప్పది.”"],
   ["p", "That is the lesson the whole story was built to carry. Knowledge is not only facts in the head. The years with a teacher shape the one who learns: they teach patience, humility and self-control along with the words. Yavakrīta had the words without the shaping — and words without the shaping could not even keep him from doing wrong.", "కథంతా ఈ పాఠాన్ని మోయడానికే అల్లబడింది. జ్ఞానం అంటే తలలోని విషయాలు మాత్రమే కాదు. గురువు దగ్గర గడిపిన ఏళ్ళు నేర్చుకునేవాడిని తీర్చిదిద్దుతాయి: మాటలతో పాటు ఓర్పు, వినయం, ఆత్మనిగ్రహం నేర్పుతాయి. యవక్రీతుని దగ్గర మాటలు ఉన్నాయి కానీ ఆ తీర్చిదిద్దడం లేదు — ఆ తీర్చిదిద్దడం లేని మాటలు అతన్ని తప్పు చేయకుండా కూడా ఆపలేకపోయాయి."]
  ],
  [
   ["h", "Bathe here", "ఇక్కడ స్నానం చెయ్యి"],
   ["p", "Lomaśa finished the story at Raibhya's old āśrama. “This is that place, {yudhishthira|Yudhiṣṭhira},” he said. “Bathe here with your brothers, and be free of your sins.” The Pāṇḍavas, who had their own quarrels between cousins and their own long road of learning ahead, bathed in the waters and went on towards the mountains.", "రైభ్యుని పాత ఆశ్రమం దగ్గర లోమశుడు కథ ముగించాడు. “{yudhishthira|ధర్మరాజా}, అదే ఈ చోటు,” అన్నాడు. “నీ సోదరులతో కలిసి ఇక్కడ స్నానం చేసి పాపాల నుండి విముక్తుడివి కా.” దాయాదుల మధ్య తమదైన గొడవలూ, ముందు తాము నడవాల్సిన సుదీర్ఘమైన విద్యామార్గమూ ఉన్న పాండవులు ఆ నీటిలో స్నానం చేసి పర్వతాల వైపు సాగిపోయారు."],
   ["dyk", "📖", "As far as the old texts go, the full story of Yavakrīta is told in this one place: Lomaśa's tales in the Mahābhārata's Āraṇyaka Parva. Everything in these nine chapters comes from there.", "ప్రాచీన గ్రంథాల వరకు, యవక్రీతుని పూర్తి కథ ఈ ఒక్క చోటే చెప్పబడింది: మహాభారతం ఆరణ్యక పర్వంలో లోమశుడు చెప్పిన కథల్లో. ఈ తొమ్మిది అధ్యాయాల్లోని ప్రతిదీ అక్కడి నుండే వచ్చింది."],
   ["src", "Mahābhārata, Āraṇyaka (Vana) Parva, Tīrthayātrā section: Arvāvasu's tapas and worship of the Sun; the gods' boons — Raibhya, Bharadvāja and Yavakrīta restored to life and Parāvasu freed of his sin; Yavakrīta's question and the gods' answer about learning from a teacher; Lomaśa bids Yudhiṣṭhira bathe at the āśrama.", "మహాభారతం, ఆరణ్యక (వన) పర్వం, తీర్థయాత్రా భాగం: అర్వావసుని తపస్సు, సూర్యారాధన; దేవతల వరాలు — రైభ్య, భరద్వాజ, యవక్రీతులు మళ్ళీ బతకడం, పరావసుడు పాప విముక్తుడు కావడం; యవక్రీతుని ప్రశ్న, గురువు దగ్గర నేర్చుకోవడం గురించి దేవతల జవాబు; ఆశ్రమంలో స్నానం చేయమని లోమశుడు ధర్మరాజుకు చెప్పడం."]
  ]
 ],
 remember: [
  ["Wronged and driven out, {arvavasu|Arvāvasu} worshipped the Sun instead of seeking revenge.", "అన్యాయానికి గురై గెంటివేయబడిన {arvavasu|అర్వావసుడు} పగకు బదులు సూర్యుని ఆరాధించాడు."],
  ["His boons brought back Raibhya, Bharadvāja and Yavakrīta, and freed Parāvasu of his sin.", "అతని వరాలతో రైభ్యుడు, భరద్వాజుడు, యవక్రీతుడు మళ్ళీ బతికారు; పరావసుడు పాపం నుండి విముక్తుడయ్యాడు."],
  ["The gods told {yavakri|Yavakrīta}: Raibhya was stronger because he learned from teachers.", "గురువుల దగ్గర నేర్చుకున్నందుకే రైభ్యుడు బలవంతుడని దేవతలు {yavakri|యవక్రీతునికి} చెప్పారు."]
 ],
 think: ["Arvāvasu asked for life even for the man who had wronged his family. What does it take to forgive like that — and why might it be the strongest thing in the whole story?", "తన కుటుంబానికి అన్యాయం చేసినవానికి కూడా అర్వావసుడు ప్రాణం కోరాడు. అలా క్షమించడానికి ఏమి కావాలి? కథ మొత్తంలో అదే అత్యంత బలమైన పని ఎందుకు కావచ్చు?"]
}
]);
