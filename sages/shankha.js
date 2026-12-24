// Great Sages — Śaṅkha and Likhita. Retold by Hari Pokkuluri.
// Told from the Mahābhārata, Śānti Parva (Rājadharma section: Yudhiṣṭhira's wish to renounce and the story Vyāsa
// tells him of the two brothers on the Bāhudā), the Manusmṛti (book 8, on the thief who confesses to the king),
// the Yājñavalkya Smṛti (its opening list of law-givers), the Parāśara Smṛti (its first chapter), Kumārila's
// Tantravārttika, and the medieval law digests that quote the lost Śaṅkha-Likhita Dharmasūtra — in fresh original wording.
// Block format: see the top of ramayana.js and sages.js.
window.SAGE_PLAN = Object.assign(window.SAGE_PLAN || {}, { shankha: [
  ["A King Who Wanted the Forest", "Mahābhārata, Śānti Parva, Rājadharma (opening chapters)"],
  ["Two Brothers on the Bāhudā", "Mahābhārata, Śānti Parva, Rājadharma"],
  ["Fruit Nobody Gave", "Mahābhārata, Śānti Parva, Rājadharma"],
  ["“Go to the King”", "Mahābhārata, Śānti Parva, Rājadharma · Manusmṛti, book 8"],
  ["At King Sudyumna's Door", "Mahābhārata, Śānti Parva, Rājadharma"],
  ["The Sentence", "Mahābhārata, Śānti Parva, Rājadharma · Manusmṛti, book 8"],
  ["Hands from the River", "Mahābhārata, Śānti Parva, Rājadharma"],
  ["“Why Not Before?” — What Vyāsa Drew from It", "Mahābhārata, Śānti Parva, Rājadharma"],
  ["The Law Book of Śaṅkha and Likhita", "Yājñavalkya Smṛti 1 · Parāśara Smṛti 1 · Tantravārttika · Mitākṣarā and other digests"]
] });
window.RMY_WHO = Object.assign({
  "shankha_rishi": { "av": "🐚", "en": "Śaṅkha", "te": "శంఖుడు", "d": "The elder of two sage brothers who lived in separate hermitages on the river Bāhudā. When his brother took fruit from his grove without asking, he called it theft and sent him to the king for punishment. With his brother he is named as the author of an old law book.", "dt": "బాహుదా నది ఒడ్డున వేర్వేరు ఆశ్రమాల్లో నివసించిన ఇద్దరు ముని సోదరుల్లో అన్న. తమ్ముడు అడగకుండా తన తోటలో పండ్లు తీసుకుంటే దాన్ని దొంగతనం అని, శిక్ష కోసం రాజు దగ్గరికి పంపాడు. తమ్ముడితో కలిసి ఒక ప్రాచీన ధర్మశాస్త్ర కర్తగా ఆయన పేరు వినిపిస్తుంది." },
  "likhita": { "av": "✍️", "en": "Likhita", "te": "లిఖితుడు", "d": "Śaṅkha's younger brother. He ate fruit from his brother's grove without leave, went to King Sudyumna, refused the king's pardon, and had his hands cut off as a thief's punishment. When he bathed in the Bāhudā, new hands appeared by his brother's austerity.", "dt": "శంఖుని తమ్ముడు. అన్న తోటలో అనుమతి లేకుండా పండ్లు తిని, సుద్యుమ్న మహారాజు దగ్గరికి వెళ్ళి, రాజు ఇచ్చిన క్షమను వద్దని, దొంగకు వేసే శిక్షగా చేతులు పోగొట్టుకున్నాడు. బాహుదా నదిలో స్నానం చేసినప్పుడు అన్న తపశ్శక్తి వల్ల కొత్త చేతులు వచ్చాయి." },
  "sudyumna_lk": { "av": "👑", "en": "Sudyumna (the king of the Śaṅkha–Likhita story)", "te": "సుద్యుమ్నుడు (శంఖలిఖితుల కథలోని రాజు)", "d": "The king to whom Likhita confessed. He first offered to pardon the sage, then, at his insistence, punished him by law. Vyāsa says he reached the highest goal by that one just act. Not the same as Sudyumna, Manu's son, who became Ilā.", "dt": "లిఖితుడు తన తప్పు ఒప్పుకున్న రాజు. మొదట మునిని క్షమిస్తానన్నాడు; ఆయన పట్టుబట్టడంతో ధర్మం ప్రకారం శిక్షించాడు. ఆ ఒక్క న్యాయమైన పని వల్ల ఆయన పరమ సిద్ధి పొందాడని వ్యాసుడు చెబుతాడు. ఇలగా మారిన మనువు కుమారుడు సుద్యుమ్నుడు వేరు." },
  "vijnaneshvara": { "av": "⚖️", "en": "Vijñāneśvara", "te": "విజ్ఞానేశ్వరుడు", "d": "Scholar at Kalyāṇa in the reign of Vikramāditya VI who wrote the Mitākṣarā, the great commentary on the Yājñavalkya Smṛti.", "dt": "ఆరవ విక్రమాదిత్యుని కాలంలో కళ్యాణంలో ఉన్న పండితుడు; యాజ్ఞవల్క్య స్మృతికి గొప్ప వ్యాఖ్యానమైన మితాక్షర రచించాడు." }
}, window.RMY_WHO || {});
window.SAGE_CHAPTERS = (window.SAGE_CHAPTERS || []).concat([
{
 id: "sl-1", sage: "shankha", n: 1, order: 8101, date: "2026-12-24",
 title: "A King Who Wanted the Forest", titleTe: "అడవికి వెళ్ళాలనుకున్న రాజు",
 src: "Mahābhārata, Śānti Parva, Rājadharma (opening chapters)",
 who: ["yudhishthira", "vyasa", "arjuna", "bhima", "draupadi", "shankha_rishi", "likhita"],
 pages: [
  [
   ["p", "The story of the two brothers {shankha_rishi|Śaṅkha} and {likhita|Likhita} is short — a handful of verses in the Mahābhārata. But it is told at one of the heaviest moments of the whole epic, and it is told for a reason. To understand it, we must first see who was listening, and why.", "{shankha_rishi|శంఖుడు}, {likhita|లిఖితుడు} అనే ఇద్దరు అన్నదమ్ముల కథ చిన్నదే — మహాభారతంలో కొన్ని శ్లోకాలు మాత్రమే. కానీ ఆ మహాకావ్యం మొత్తంలోనే అతి బరువైన సందర్భాలలో ఒకదానిలో ఆ కథ చెప్పబడింది; ఒక కారణంతో చెప్పబడింది. దాన్ని అర్థం చేసుకోవాలంటే ముందు ఎవరు వింటున్నారో, ఎందుకు వింటున్నారో చూడాలి."],
   ["p", "The great war at Kurukṣetra was over. The Pāṇḍavas had won. But {yudhishthira|Yudhiṣṭhira}, the eldest, could not feel any joy. Grandfathers, teachers, cousins, sons — so many had died, and he had learned only after the war that {karna|Karṇa}, whom they had killed, was his own elder brother. He said to his family: “I do not want this kingdom. Let me go to the forest, live on roots and fruits, and seek peace.”", "కురుక్షేత్ర మహాయుద్ధం ముగిసింది. పాండవులు గెలిచారు. కానీ పెద్దవాడైన {yudhishthira|ధర్మరాజుకు} ఏ సంతోషమూ కలగలేదు. తాతలు, గురువులు, దాయాదులు, కొడుకులు — ఎందరో చనిపోయారు. తాము చంపిన {karna|కర్ణుడు} తన సొంత అన్నేనని యుద్ధం అయ్యాకే ఆయనకు తెలిసింది. ఆయన తన వాళ్ళతో అన్నాడు: “ఈ రాజ్యం నాకు వద్దు. అడవికి వెళ్ళి, దుంపలూ పండ్లూ తింటూ శాంతిని వెతుక్కుంటాను.”"]
  ],
  [
   ["h", "Everyone Argues with Him", "అందరూ ఆయనతో వాదిస్తారు"],
   ["p", "His family would not let him go. {arjuna|Arjuna} spoke of a king's duty to rule and of the good that wealth can do. {bhima|Bhīma} said bluntly that if he wanted the forest, the war had been for nothing. The twins pleaded. {draupadi|Draupadī} reminded him how, through all the years of exile, his brothers had lived on the hope of seeing him rule. Sages who had come to the court spoke too.", "ఆయన కుటుంబం ఆయనను వెళ్ళనివ్వలేదు. రాజు పాలించాలనీ, ధనంతో ఎన్నో మంచి పనులు జరుగుతాయనీ {arjuna|అర్జునుడు} చెప్పాడు. అడవికే పోవాలనుకుంటే యుద్ధమంతా వృథా అయినట్టేనని {bhima|భీముడు} సూటిగా అన్నాడు. నకుల సహదేవులు బతిమాలారు. వనవాసం ఏళ్ళన్నీ అన్నగారు రాజ్యం ఏలడం చూడాలనే ఆశతోనే తమ్ముళ్ళు బతికారని {draupadi|ద్రౌపది} గుర్తుచేసింది. సభకు వచ్చిన మునులు కూడా మాట్లాడారు."],
   ["p", "Then {vyasa|Vyāsa} himself, the grandfather of the Pāṇḍavas, spoke. His point was simple and hard: for a king, dharma is not to shave his head and wander. A king's dharma is to protect his people — and that means punishing those who do wrong. Punishment given justly is not a sin for the king; failing to give it is.", "అప్పుడు పాండవుల తాతగారైన {vyasa|వ్యాసుడే} స్వయంగా మాట్లాడాడు. ఆయన చెప్పినది సులభమైనదే, కానీ కఠినమైనది: రాజుకు ధర్మం అంటే గుండు చేయించుకుని తిరగడం కాదు. ప్రజలను రక్షించడమే రాజధర్మం — అంటే తప్పు చేసినవాళ్ళను శిక్షించడం. న్యాయంగా వేసిన శిక్ష రాజుకు పాపం కాదు; శిక్ష వేయకపోవడమే పాపం."]
  ],
  [
   ["h", "“Listen to This Old Story”", "“ఈ పాత కథ విను”"],
   ["p", "To make the point, Vyāsa told an old story — not of a king who punished a wicked robber, which would prove nothing new, but of a king who punished a holy sage, at the sage's own request, and was praised for it. That is the story of Śaṅkha and Likhita.", "ఈ విషయాన్ని నిరూపించడానికి వ్యాసుడు ఒక పాత కథ చెప్పాడు — దుర్మార్గుడైన దొంగను శిక్షించిన రాజు కథ కాదు; అలాంటిది కొత్తగా ఏమీ నిరూపించదు. ఒక పవిత్రుడైన మునిని, ఆ ముని కోరిక మేరకే శిక్షించి, దానికి కీర్తి పొందిన రాజు కథ అది. అదే శంఖలిఖితుల కథ."],
   ["p", "So we should remember, all through these chapters, that this is a story told to a grieving king who is afraid of the power to punish. Everything in it — the strict brother, the stubborn younger brother, the hesitant king, the hands that come back — is shaped to answer {yudhishthira|Yudhiṣṭhira}'s fear.", "కాబట్టి ఈ అధ్యాయాలన్నిటిలో ఒక విషయం గుర్తుంచుకోవాలి: శిక్షించే అధికారాన్ని చూసి భయపడుతున్న, దుఃఖంలో ఉన్న ఒక రాజుకు చెప్పిన కథ ఇది. దానిలోని ప్రతిదీ — కఠినమైన అన్న, పట్టుదల గల తమ్ముడు, సంకోచించిన రాజు, తిరిగి వచ్చిన చేతులు — {yudhishthira|ధర్మరాజు} భయానికి జవాబుగా అల్లబడింది."],
   ["dyk", "📖", "The Śānti Parva, “the Book of Peace,” is the longest book of the Mahābhārata. Most of it is Bhīṣma teaching Yudhiṣṭhira from his bed of arrows. The Śaṅkha–Likhita story comes earlier, before Yudhiṣṭhira is crowned, among the speeches that persuade him to stay.", "శాంతి పర్వం మహాభారతంలోని అతి పెద్ద పర్వం. దానిలో ఎక్కువ భాగం అంపశయ్య మీద నుండి భీష్ముడు ధర్మరాజుకు చేసిన బోధే. శంఖలిఖితుల కథ దానికంటే ముందు, ధర్మరాజు పట్టాభిషేకానికి ముందే, ఆయనను ఉండిపొమ్మని ఒప్పించే మాటల మధ్య వస్తుంది."],
   ["src", "Mahābhārata, Śānti Parva, Rājadharma section, opening chapters (Yudhiṣṭhira's grief and wish to go to the forest; the speeches of Arjuna, Bhīma, the twins, Draupadī and the sages; Vyāsa's counsel that a king's dharma is to protect and to punish; the story of Śaṅkha and Likhita told as an example).", "మహాభారతం, శాంతి పర్వం, రాజధర్మ భాగం, మొదటి అధ్యాయాలు (ధర్మరాజు దుఃఖం, అడవికి వెళ్ళాలనే కోరిక; అర్జున, భీమ, నకుల సహదేవ, ద్రౌపది, మునుల మాటలు; రక్షించడం, శిక్షించడం రాజధర్మం అన్న వ్యాసుని ఉపదేశం; ఉదాహరణగా శంఖలిఖితుల కథ)."]
  ]
 ],
 remember: [
  ["After the war, {yudhishthira|Yudhiṣṭhira} wanted to give up the throne and go to the forest.", "యుద్ధం తర్వాత {yudhishthira|ధర్మరాజు} రాజ్యం వదిలి అడవికి వెళ్ళాలనుకున్నాడు."],
  ["{vyasa|Vyāsa} told him a king's dharma is to protect — and to punish wrong justly.", "రక్షించడం, తప్పును న్యాయంగా శిక్షించడం రాజధర్మం అని {vyasa|వ్యాసుడు} చెప్పాడు."],
  ["To prove it, he told the story of {shankha_rishi|Śaṅkha} and {likhita|Likhita}.", "దాన్ని నిరూపించడానికి {shankha_rishi|శంఖ}{likhita|లిఖితుల} కథ చెప్పాడు."]
 ],
 think: ["Why might a story about punishing a holy man convince a king better than a story about punishing a robber?", "దొంగను శిక్షించిన కథ కంటే పవిత్రుడైన మునిని శిక్షించిన కథ రాజును ఎక్కువగా ఎందుకు ఒప్పించగలదు?"]
},
{
 id: "sl-2", sage: "shankha", n: 2, order: 8102, date: "2026-12-24",
 title: "Two Brothers on the Bāhudā", titleTe: "బాహుదా తీరాన ఇద్దరు అన్నదమ్ములు",
 src: "Mahābhārata, Śānti Parva, Rājadharma",
 who: ["shankha_rishi", "likhita", "vyasa"],
 pages: [
  [
   ["p", "{vyasa|Vyāsa} begins: there were once two brothers, {shankha_rishi|Śaṅkha} and {likhita|Likhita}, both of strict vows. Śaṅkha was the elder. Each had his own hermitage, a little apart from the other, on the bank of the river Bāhudā. Their hermitages were lovely places, full of trees that were always in flower and always heavy with fruit.", "{vyasa|వ్యాసుడు} ఇలా మొదలుపెట్టాడు: ఒకప్పుడు {shankha_rishi|శంఖుడు}, {likhita|లిఖితుడు} అని ఇద్దరు అన్నదమ్ములు ఉండేవారు. ఇద్దరూ కఠినమైన వ్రతాలు పాటించేవారు. శంఖుడు అన్న. బాహుదా నది ఒడ్డున ఒకరికొకరు కొంచెం దూరంలో ఇద్దరికీ వేర్వేరు ఆశ్రమాలు ఉండేవి. ఆ ఆశ్రమాలు ఎంతో అందమైనవి; ఎప్పుడూ పూలతో నిండి, ఎప్పుడూ పండ్ల బరువుతో వంగిన చెట్లు అక్కడ ఉండేవి."],
   ["p", "That is nearly all the Mahābhārata says about who they were. It names no father and no teacher, and it does not say how they lived before this one day. They were brothers, they were ascetics, they lived side by side, and each had a grove of his own. Everything that follows hangs on that last detail: each had his own.", "వారెవరో అనే విషయం మీద మహాభారతం చెప్పేది దాదాపు ఇంతే. తండ్రి పేరు గానీ, గురువు పేరు గానీ చెప్పదు; ఆ ఒక్క రోజుకు ముందు వారు ఎలా జీవించారో చెప్పదు. వారు అన్నదమ్ములు, తపస్వులు, పక్కపక్కనే ఉండేవారు, ఒక్కొక్కరికీ తమదైన తోట ఉండేది. ముందు జరిగేదంతా ఆ చివరి విషయం మీదే ఆధారపడుతుంది: ఒక్కొక్కరికీ తనదైనది ఉండేది."]
  ],
  [
   ["h", "Two Names", "రెండు పేర్లు"],
   ["dyk", "🐚", "Śaṅkha means “conch,” the shell blown at worship. Likhita means “written” or “drawn.” In later India the two names were almost always said together, as one word — Śaṅkha-Likhita — because a book of law went under both their names.", "శంఖ అంటే పూజలో ఊదే “శంఖం”. లిఖిత అంటే “రాయబడినది”, “గీయబడినది”. తర్వాతి కాలంలో ఈ రెండు పేర్లను దాదాపు ఎప్పుడూ కలిపి ఒకే మాటగా — శంఖలిఖితులు అని — పలికేవారు; ఎందుకంటే ఒక ధర్మశాస్త్రం వారిద్దరి పేరుతోనూ ప్రసిద్ధమైంది."],
   ["p", "So the two brothers are remembered in two ways. In the epic they are characters in a single dramatic story. In the law books they are authorities — teachers whose rulings later scholars quoted beside those of {manu|Manu} and {gautama|Gautama}. The last chapter will turn to that book. First, the story.", "కాబట్టి ఈ అన్నదమ్ములను రెండు విధాలుగా గుర్తుంచుకుంటారు. ఇతిహాసంలో వారు ఒకే ఒక నాటకీయ కథలోని పాత్రలు. ధర్మశాస్త్రాలలో వారు ప్రమాణాలు — తర్వాతి పండితులు {manu|మనువు}, {gautama|గౌతముల} తీర్పుల పక్కనే వీరి తీర్పులను కూడా ఉదహరించారు. చివరి అధ్యాయంలో ఆ గ్రంథం గురించి చూద్దాం. ముందు కథ."]
  ],
  [
   ["h", "The River Bāhudā", "బాహుదా నది"],
   ["p", "The name of the river matters to the story. Bāhudā means “she who gives arms” — bāhu is the arm, from the shoulder to the hand. The Mahābhārata calls the river by this name from the very first line of the story, and it also names the Bāhudā elsewhere among the holy rivers where pilgrims bathe. Later readers have linked the name with what happens at the end of this story; the epic itself does not stop to explain it.", "ఈ కథకు నది పేరు ముఖ్యం. బాహుదా అంటే “బాహువులు ఇచ్చేది” — బాహువు అంటే భుజం నుండి చేతి వరకు ఉండే చేయి. కథ మొదటి వాక్యం నుండే మహాభారతం ఆ నదిని ఈ పేరుతో పిలుస్తుంది; యాత్రికులు స్నానం చేసే పుణ్యనదుల జాబితాలలో కూడా వేరేచోట బాహుదాను పేర్కొంటుంది. ఈ కథ చివర జరిగేదానితో ఆ పేరును తర్వాతి పాఠకులు ముడిపెట్టారు; ఇతిహాసం మాత్రం ఆ పేరును వివరించడానికి ఆగదు."],
   ["p", "Where exactly the Bāhudā flowed is not certain; old and modern scholars have suggested different rivers of north India. We do not need to know. What we need is the picture: a clear river, two quiet hermitages, and trees bending with fruit.", "బాహుదా నది సరిగ్గా ఎక్కడ ప్రవహించిందో కచ్చితంగా తెలియదు; ప్రాచీన, ఆధునిక పండితులు ఉత్తర భారతదేశంలోని వేర్వేరు నదులను సూచించారు. మనకు అది తెలియనక్కరలేదు. మనకు కావలసింది ఆ దృశ్యం: స్వచ్ఛమైన నది, రెండు ప్రశాంతమైన ఆశ్రమాలు, పండ్ల బరువుకు వంగిన చెట్లు."],
   ["src", "Mahābhārata, Śānti Parva, Rājadharma section (Vyāsa's story: the brothers Śaṅkha and Likhita, of strict vows, with separate hermitages on the Bāhudā full of trees ever in flower and fruit). The Bāhudā also appears in the epic's lists of holy rivers and tīrthas.", "మహాభారతం, శాంతి పర్వం, రాజధర్మ భాగం (వ్యాసుడు చెప్పిన కథ: కఠిన వ్రతులైన శంఖలిఖితులు, బాహుదా ఒడ్డున ఎప్పుడూ పూలూ పండ్లూ ఉండే చెట్లతో వేర్వేరు ఆశ్రమాలు). బాహుదా పేరు ఇతిహాసంలోని పుణ్యనదుల, తీర్థాల జాబితాలలో కూడా కనిపిస్తుంది."]
  ]
 ],
 remember: [
  ["{shankha_rishi|Śaṅkha} (the elder) and {likhita|Likhita} were ascetic brothers on the river Bāhudā.", "{shankha_rishi|శంఖుడు} (అన్న), {likhita|లిఖితుడు} బాహుదా నది ఒడ్డున ఉన్న తపస్వి సోదరులు."],
  ["Each had his own hermitage and his own grove of fruit trees.", "ఒక్కొక్కరికీ తనదైన ఆశ్రమం, తనదైన పండ్లతోట ఉండేవి."],
  ["Bāhudā means “she who gives arms.”", "బాహుదా అంటే “బాహువులు ఇచ్చేది”."]
 ],
 think: ["Between two brothers who love each other, does “mine” and “yours” still matter? When does it?", "ఒకరినొకరు ప్రేమించుకునే అన్నదమ్ముల మధ్య కూడా “నాది”, “నీది” అనేది ముఖ్యమేనా? ఎప్పుడు ముఖ్యం?"]
},
{
 id: "sl-3", sage: "shankha", n: 3, order: 8103, date: "2026-12-24",
 title: "Fruit Nobody Gave", titleTe: "ఎవరూ ఇవ్వని పండ్లు",
 src: "Mahābhārata, Śānti Parva, Rājadharma",
 who: ["shankha_rishi", "likhita"],
 pages: [
  [
   ["p", "One day {likhita|Likhita} happened to walk over to his brother's hermitage. {shankha_rishi|Śaṅkha} was not there; he had gone out. The trees stood full of ripe fruit. Likhita knocked some of the fruit down and sat and ate it, and enjoyed it.", "ఒక రోజు {likhita|లిఖితుడు} అలా అన్నగారి ఆశ్రమానికి వచ్చాడు. {shankha_rishi|శంఖుడు} అక్కడ లేడు; బయటకు వెళ్ళాడు. చెట్లు పండిన పండ్లతో నిండి ఉన్నాయి. లిఖితుడు కొన్ని పండ్లను రాల్చి, కూర్చుని, ఇష్టంగా తిన్నాడు."],
   ["p", "The text gives no reason. It does not say he was starving, or that he meant any harm. He was at his own brother's place, the fruit was ripe, and he ate. Most of us would not even call it a fault.", "గ్రంథం దానికి కారణం ఏమీ చెప్పదు. ఆయన ఆకలితో చచ్చిపోతున్నాడనీ చెప్పదు, ఏదో చెడు ఉద్దేశం ఉందనీ చెప్పదు. సొంత అన్నగారి చోటు, పండ్లు పండి ఉన్నాయి, తిన్నాడు. మనలో చాలామంది దాన్ని తప్పు అని కూడా అనం."]
  ],
  [
   ["h", "“Where Did You Get These?”", "“ఇవి ఎక్కడివి?”"],
   ["p", "While he was still eating, Śaṅkha came back. He saw his brother with the fruit in his hands and asked: “Where did you get this fruit? On what grounds are you eating it?” Likhita came up to him, bowed, and answered simply: “I took it from right here.”", "ఆయన ఇంకా తింటూ ఉండగానే శంఖుడు తిరిగి వచ్చాడు. తమ్ముడి చేతిలో పండ్లు చూసి అడిగాడు: “ఈ పండ్లు ఎక్కడ దొరికాయి? ఏ హక్కుతో వీటిని తింటున్నావు?” లిఖితుడు దగ్గరికి వచ్చి, నమస్కరించి, సూటిగా జవాబిచ్చాడు: “ఇక్కడి నుండే తీసుకున్నాను.”"],
   ["p", "Notice that Likhita does not lie, and does not make excuses. He does not say “they would have fallen anyway” or “you would have given them to me.” He says plainly what he did. The whole story turns on that honesty — on both sides.", "లిఖితుడు అబద్ధం చెప్పలేదు, సాకులు చెప్పలేదు అనేది గమనించండి. “ఎలాగూ రాలిపోయేవి” అనలేదు, “అడిగితే మీరే ఇచ్చేవారు” అనలేదు. చేసినదాన్ని ఉన్నది ఉన్నట్టు చెప్పాడు. కథ అంతా ఆ నిజాయితీ మీదే తిరుగుతుంది — ఇద్దరి వైపు నుండీ."]
  ],
  [
   ["h", "“You Have Committed Theft”", "“నువ్వు దొంగతనం చేశావు”"],
   ["p", "Śaṅkha grew angry. “You have taken this fruit yourself, without its being given to you,” he said. “That is theft. Go to the king. Tell him what you have done: ‘I took what was not given to me.’ Let him punish you at once, as a thief is punished, according to the rule for kings.”", "శంఖునికి కోపం వచ్చింది. “ఎవరూ ఇవ్వకుండానే ఈ పండ్లను నువ్వే తీసుకున్నావు,” అన్నాడు. “అది దొంగతనం. రాజు దగ్గరికి వెళ్ళు. నువ్వు చేసినది ఆయనకు చెప్పు: ‘ఇవ్వనిదాన్ని నేను తీసుకున్నాను’ అని. రాజధర్మం ప్రకారం దొంగకు వేసే శిక్ష ఆయన నీకు వెంటనే వేయనీ.”"],
   ["p", "To us this sounds almost unbearably strict. A few pieces of fruit, between brothers! But for an ascetic the line between what is given and what is taken was the whole of the vow called asteya, “not stealing.” The smallness of the thing did not change what it was. Śaṅkha was not angry about fruit. He was angry that his brother, a man under vows, had stepped over that line without even noticing.", "మనకు ఇది భరించలేనంత కఠినంగా అనిపిస్తుంది. అన్నదమ్ముల మధ్య కొన్ని పండ్లకు ఇంత! కానీ తపస్వికి “ఇచ్చినది”, “తీసుకున్నది” అనే గీతే అస్తేయం — “దొంగిలించకపోవడం” — అనే వ్రతం మొత్తం. వస్తువు చిన్నదైనంత మాత్రాన అది ఏమిటన్నది మారదు. శంఖునికి పండ్ల గురించి కోపం రాలేదు. వ్రతంలో ఉన్న తన తమ్ముడు ఆ గీతను గమనించనైనా గమనించకుండా దాటాడనే కోపం వచ్చింది."],
   ["dyk", "🍎", "Asteya, “not stealing,” is one of the five great vows of the yogī listed in Patañjali's Yoga Sūtra, beside non-violence, truthfulness, restraint and not grasping. It means not taking anything that has not been given.", "పతంజలి యోగసూత్రాలలో యోగికి చెప్పిన ఐదు యమాలలో అస్తేయం ఒకటి — అహింస, సత్యం, బ్రహ్మచర్యం, అపరిగ్రహాలతో పాటు. ఇవ్వనిదేదీ తీసుకోకపోవడమే దాని అర్థం."],
   ["src", "Mahābhārata, Śānti Parva, Rājadharma section (Likhita comes to Śaṅkha's hermitage while he is away and eats fruit he has knocked down; Śaṅkha's question; Likhita's answer “from here”; Śaṅkha calls it theft and sends him to the king). Asteya: Yoga Sūtra 2.30.", "మహాభారతం, శాంతి పర్వం, రాజధర్మ భాగం (శంఖుడు లేనప్పుడు లిఖితుడు ఆశ్రమానికి వచ్చి పండ్లు రాల్చి తినడం; శంఖుని ప్రశ్న; “ఇక్కడి నుండే” అన్న లిఖితుని జవాబు; దొంగతనం అని రాజు దగ్గరికి పంపడం). అస్తేయం: యోగసూత్రాలు 2.30."]
  ]
 ],
 remember: [
  ["While {shankha_rishi|Śaṅkha} was away, {likhita|Likhita} ate fruit from his grove without asking.", "{shankha_rishi|శంఖుడు} లేనప్పుడు {likhita|లిఖితుడు} అడగకుండా ఆయన తోటలో పండ్లు తిన్నాడు."],
  ["Asked where it came from, Likhita told the truth: “From right here.”", "ఎక్కడివి అని అడిగితే లిఖితుడు నిజం చెప్పాడు: “ఇక్కడి నుండే.”"],
  ["Śaṅkha called it theft and sent him to the king to be punished.", "శంఖుడు దాన్ని దొంగతనం అని, శిక్ష కోసం రాజు దగ్గరికి పంపాడు."]
 ],
 think: ["Does the size of a wrong change what kind of wrong it is? Why did Śaṅkha think it did not?", "తప్పు చిన్నదా పెద్దదా అన్నది అది ఎలాంటి తప్పో మారుస్తుందా? మార్చదని శంఖుడు ఎందుకు అనుకున్నాడు?"]
},
{
 id: "sl-4", sage: "shankha", n: 4, order: 8104, date: "2026-12-24",
 title: "“Go to the King”", titleTe: "“రాజు దగ్గరికి వెళ్ళు”",
 src: "Mahābhārata, Śānti Parva, Rājadharma · Manusmṛti, book 8",
 who: ["shankha_rishi", "likhita", "manu"],
 pages: [
  [
   ["p", "Why did {shankha_rishi|Śaṅkha} not simply forgive his brother, or give him a penance himself? Why send him to the king? The answer lies in the old law of theft, as the dharma books describe it.", "{shankha_rishi|శంఖుడు} తమ్ముణ్ణి ఎందుకు క్షమించేయలేదు? లేదా తానే ఏదైనా ప్రాయశ్చిత్తం ఎందుకు చెప్పలేదు? రాజు దగ్గరికి ఎందుకు పంపాడు? దానికి జవాబు ధర్మశాస్త్రాలు చెప్పే ప్రాచీన దొంగతన నియమంలో ఉంది."],
   ["p", "The Manusmṛti, in its book on the king's justice, describes what a thief who repents must do. He must go to the king himself, running, with his hair untied, carrying a club on his shoulder, and declare his deed aloud: “This is what I have done — punish me.” The king may then strike him, or let him go. Either way, Manu says, the thief is freed from his sin. But if the king does not punish when he should, the guilt of the theft falls on the king.", "మనుస్మృతి రాజు న్యాయం గురించి చెప్పే భాగంలో, పశ్చాత్తాపపడిన దొంగ ఏం చేయాలో వివరిస్తుంది. అతడు జుట్టు విరబోసుకుని, భుజం మీద ఒక దుడ్డుకర్ర పెట్టుకుని, పరుగున స్వయంగా రాజు దగ్గరికి వెళ్ళి, “నేను ఈ పని చేశాను — నన్ను శిక్షించండి” అని పెద్దగా ప్రకటించాలి. రాజు అప్పుడు అతణ్ణి కొట్టవచ్చు, లేదా వదిలేయవచ్చు. ఏదైనా సరే దొంగ పాపం నుండి విముక్తుడవుతాడని మనువు చెబుతాడు. కానీ శిక్షించవలసినప్పుడు రాజు శిక్షించకపోతే, ఆ దొంగతనపు పాపం రాజుకే అంటుతుంది."]
  ],
  [
   ["h", "Not the Brother's Business", "అన్నగారి పని కాదు"],
   ["p", "So in the world of this story, punishment for theft belonged to the king, not to the person robbed. Śaṅkha was the one whose fruit had been taken. If he punished, he would be judge in his own cause. If he forgave, the wrong against dharma — not against him — would remain. The only clean road was the public one: confess to the king, and let the king's law settle it.", "కాబట్టి ఈ కథ లోకంలో దొంగతనానికి శిక్ష వేయడం రాజు పని; సొమ్ము పోగొట్టుకున్నవాడి పని కాదు. పండ్లు పోయింది శంఖునివి. ఆయనే శిక్షిస్తే, తన వ్యవహారంలో తానే తీర్పరి అవుతాడు. క్షమించేస్తే, ధర్మానికి జరిగిన తప్పు — తనకు జరిగినది కాదు — అలాగే ఉండిపోతుంది. ఒక్కటే శుభ్రమైన దారి: అందరికీ తెలిసే దారి — రాజు ముందు ఒప్పుకోవడం, రాజధర్మమే దాన్ని తేల్చడం."],
   ["p", "This is exactly what {vyasa|Vyāsa} wanted {yudhishthira|Yudhiṣṭhira} to hear. Even a sage of great austerity, who could do wonders by his own power, sent the matter to the king. Punishment was not something a king could politely refuse; it was his part in the order of the world.", "{vyasa|వ్యాసుడు} {yudhishthira|ధర్మరాజుకు} వినిపించాలనుకున్నది సరిగ్గా ఇదే. తన తపశ్శక్తితో అద్భుతాలు చేయగల మహాతపస్వి కూడా ఆ విషయాన్ని రాజుకే అప్పగించాడు. శిక్ష అనేది రాజు మర్యాదగా వద్దనుకోగలిగేది కాదు; లోకక్రమంలో అది ఆయన భాగం."]
  ],
  [
   ["h", "Likhita Goes", "లిఖితుడు బయలుదేరాడు"],
   ["p", "{likhita|Likhita} did not argue. He did not ask his brother to reconsider, or say “it was only fruit.” He accepted at once that his brother was right, and set out for the court of King {sudyumna_lk|Sudyumna}.", "{likhita|లిఖితుడు} వాదించలేదు. మళ్ళీ ఆలోచించమని అన్నగారిని అడగలేదు, “పండ్లే కదా” అనలేదు. అన్నగారు చెప్పింది సరైనదేనని వెంటనే ఒప్పుకుని, {sudyumna_lk|సుద్యుమ్న} మహారాజు సభకు బయలుదేరాడు."],
   ["p", "It is worth pausing on this. The story is usually remembered for Śaṅkha's strictness and the king's sword. But the one who walks the hard road, step by step, is Likhita. He could have stayed home. No one but his brother knew.", "ఇక్కడ కొంచెం ఆగి ఆలోచించాలి. ఈ కథను సాధారణంగా శంఖుని కాఠిన్యం కోసమో, రాజు కత్తి కోసమో గుర్తుంచుకుంటారు. కానీ ఆ కష్టమైన దారిని అడుగు అడుగునా నడిచినవాడు లిఖితుడు. ఇంట్లోనే ఉండిపోవచ్చు. అన్నగారికి తప్ప ఇంకెవరికీ తెలియదు."],
   ["src", "Mahābhārata, Śānti Parva, Rājadharma section (Śaṅkha sends Likhita to the king; Likhita goes to Sudyumna). Manusmṛti, book 8, verses on the thief who goes to the king with loosened hair and a club, confesses and asks to be punished; whether punished or released he is freed, and a king who fails to punish takes on the guilt.", "మహాభారతం, శాంతి పర్వం, రాజధర్మ భాగం (శంఖుడు లిఖితుణ్ణి రాజు దగ్గరికి పంపడం; లిఖితుడు సుద్యుమ్నుని దగ్గరికి వెళ్ళడం). మనుస్మృతి, ఎనిమిదవ అధ్యాయం: జుట్టు విరబోసుకుని, దుడ్డుకర్రతో రాజు దగ్గరికి వెళ్ళి తప్పు ఒప్పుకుని శిక్ష కోరే దొంగ; శిక్షించినా వదిలినా అతడు విముక్తుడు; శిక్షించని రాజుకు పాపం అంటుతుంది."]
  ]
 ],
 remember: [
  ["In the old law, punishing theft was the king's duty, not the victim's.", "ప్రాచీన ధర్మంలో దొంగతనాన్ని శిక్షించడం రాజు బాధ్యత; నష్టపోయినవాడిది కాదు."],
  ["{manu|Manu} says a thief should confess to the king and ask to be punished.", "దొంగ రాజు ముందు తప్పు ఒప్పుకుని శిక్ష కోరాలని {manu|మనువు} చెబుతాడు."],
  ["{likhita|Likhita} did not argue; he went to King {sudyumna_lk|Sudyumna}.", "{likhita|లిఖితుడు} వాదించలేదు; {sudyumna_lk|సుద్యుమ్న} మహారాజు దగ్గరికి వెళ్ళాడు."]
 ],
 think: ["Why might it be wiser for someone else to judge a wrong done to you, rather than judging it yourself?", "మనకు జరిగిన తప్పును మనమే తీర్పు చెప్పడం కంటే వేరొకరు తీర్పు చెప్పడం ఎందుకు మంచిది కావచ్చు?"]
},
{
 id: "sl-5", sage: "shankha", n: 5, order: 8105, date: "2026-12-24",
 title: "At King Sudyumna's Door", titleTe: "సుద్యుమ్న మహారాజు ద్వారం వద్ద",
 src: "Mahābhārata, Śānti Parva, Rājadharma",
 who: ["likhita", "sudyumna_lk"],
 pages: [
  [
   ["p", "The gatekeepers told King {sudyumna_lk|Sudyumna} that the sage {likhita|Likhita} had come. The king did not send for him. He came out himself, on foot, with his ministers, to meet the sage at the gate — the honour a good king pays to a holy man.", "ముని {likhita|లిఖితుడు} వచ్చాడని ద్వారపాలకులు {sudyumna_lk|సుద్యుమ్న} మహారాజుకు చెప్పారు. రాజు ఆయనను లోపలికి పిలిపించలేదు. మంత్రులతో కలిసి కాలినడకన తానే ద్వారం దగ్గరికి వచ్చి మునిని ఎదుర్కొన్నాడు — మంచి రాజు పవిత్రుడైన మునికి ఇచ్చే గౌరవం అది."],
   ["p", "“Tell me why you have come, holy one,” said the king, “and consider it already done.” Likhita answered carefully: “First promise that you will do it. Then hear me.” And when the king promised, he said: “I ate fruit that my elder brother had not given me. Punish me for it — and do it now.”", "“స్వామీ, మీరెందుకు వచ్చారో చెప్పండి,” అన్నాడు రాజు, “అది అయిపోయినట్టే అనుకోండి.” లిఖితుడు జాగ్రత్తగా జవాబిచ్చాడు: “ముందు అది చేస్తానని మాట ఇవ్వండి. తర్వాత నా మాట వినండి.” రాజు మాట ఇచ్చాక ఆయన అన్నాడు: “మా అన్నగారు ఇవ్వని పండ్లను నేను తిన్నాను. దానికి నన్ను శిక్షించండి — ఇప్పుడే.”"]
  ],
  [
   ["h", "The King Tries to Pardon", "రాజు క్షమించబోతాడు"],
   ["p", "Sudyumna was troubled. He did not want to harm a sage of pure life over some fruit. So he argued from the law itself: “If you hold that the king is the authority for punishment, then he is equally the authority for pardon. You are pure in your deeds and your vows. I pardon you; you are free. Tell me what else you wish, and I will do it.”", "సుద్యుమ్నుడు కలవరపడ్డాడు. కొన్ని పండ్ల కోసం పవిత్ర జీవితం గడిపే మునికి హాని చేయడం ఆయనకు ఇష్టం లేదు. అందుకే ధర్మశాస్త్రంలోంచే వాదించాడు: “శిక్షించడానికి రాజే ప్రమాణం అని మీరు అనుకుంటే, క్షమించడానికీ రాజే ప్రమాణం. మీరు కర్మలలో, వ్రతాలలో పవిత్రులు. మిమ్మల్ని క్షమిస్తున్నాను; మీరు విముక్తులు. ఇంకేం కావాలో చెప్పండి, అది చేస్తాను.”"],
   ["p", "It is a good argument, and the law books we saw in the last chapter would even support it: Manu says a thief is freed whether the king strikes him or lets him go. The king was not being weak. He was offering mercy, which a king also has the right to give.", "అది మంచి వాదనే. గత అధ్యాయంలో చూసిన ధర్మశాస్త్రాలు కూడా దాన్ని సమర్థిస్తాయి: రాజు శిక్షించినా వదిలేసినా దొంగ విముక్తుడవుతాడని మనువు చెబుతాడు. రాజు బలహీనంగా ప్రవర్తించలేదు. రాజుకు ఉన్న మరో హక్కు అయిన దయను చూపించబోయాడు."]
  ],
  [
   ["h", "Likhita Refuses", "లిఖితుడు ఒప్పుకోలేదు"],
   ["p", "But {likhita|Likhita}, pressed again and again by the great king, would not choose any other wish. He had come for one thing. He held the king to his promise.", "కానీ మహారాజు మళ్ళీ మళ్ళీ అడిగినా, {likhita|లిఖితుడు} వేరే ఏ వరమూ కోరలేదు. ఆయన వచ్చింది ఒక్కదాని కోసమే. ఇచ్చిన మాట నిలబెట్టుకోమని రాజును పట్టుబట్టాడు."],
   ["p", "The Mahābhārata does not explain why he refused the pardon. We can only notice what the story has already shown us: his brother had told him to be punished “as a thief is punished,” and Likhita meant to obey his elder brother exactly. A pardon would have left him clean in law, perhaps, but not in his own eyes — or in his brother's.", "క్షమను ఆయన ఎందుకు వద్దన్నాడో మహాభారతం వివరించదు. కథ ఇప్పటికే చూపించినదాన్ని మాత్రం మనం గమనించవచ్చు: “దొంగకు వేసే శిక్ష” పొందమని అన్నగారు చెప్పారు; అన్నగారి మాటను లిఖితుడు అక్షరాలా పాటించాలనుకున్నాడు. క్షమ వల్ల శాస్త్రం దృష్టిలో ఆయన శుద్ధుడై ఉండవచ్చు — కానీ తన దృష్టిలో గానీ, అన్నగారి దృష్టిలో గానీ కాదు."],
   ["dyk", "👑", "This Sudyumna is a different man from the Sudyumna of the Bhāgavata, the son of Manu who rode into Śiva's grove and became Ilā. The Mahābhārata calls Likhita's king only “Sudyumna, lord of the earth” and does not name his kingdom.", "ఈ సుద్యుమ్నుడు భాగవతంలోని సుద్యుమ్నుడు కాదు — శివుని వనంలోకి వెళ్ళి ఇలగా మారిన మనువు కుమారుడు వేరు. లిఖితుని కథలోని రాజును మహాభారతం “భూపతి సుద్యుమ్నుడు” అని మాత్రమే అంటుంది; ఆయన రాజ్యం పేరు చెప్పదు."],
   ["sglink", "The other Sudyumna — Ila, the king who became a woman", "మరో సుద్యుమ్నుడు — స్త్రీగా మారిన రాజు ఇల", "krd-8"],
   ["src", "Mahābhārata, Śānti Parva, Rājadharma section (Sudyumna comes out on foot with his ministers; Likhita asks for a promise first; his confession; the king's argument that the authority to punish is also the authority to pardon; his offer of any other wish; Likhita's refusal). Manusmṛti, book 8 (thief freed whether punished or released).", "మహాభారతం, శాంతి పర్వం, రాజధర్మ భాగం (సుద్యుమ్నుడు మంత్రులతో కాలినడకన రావడం; లిఖితుడు ముందు మాట తీసుకోవడం; తప్పు ఒప్పుకోవడం; శిక్షించే అధికారమే క్షమించే అధికారం అన్న రాజు వాదన; వేరే వరం కోరమనడం; లిఖితుడు ఒప్పుకోకపోవడం). మనుస్మృతి, ఎనిమిదవ అధ్యాయం (శిక్షించినా వదిలినా దొంగ విముక్తుడు)."]
  ]
 ],
 remember: [
  ["King {sudyumna_lk|Sudyumna} came out on foot to honour {likhita|Likhita}.", "{sudyumna_lk|సుద్యుమ్న} మహారాజు కాలినడకన వచ్చి {likhita|లిఖితుణ్ణి} గౌరవించాడు."],
  ["The king argued that the power to punish is also the power to pardon.", "శిక్షించే అధికారమే క్షమించే అధికారం కూడా అని రాజు వాదించాడు."],
  ["Likhita refused every other wish and held the king to his promise.", "లిఖితుడు వేరే ఏ వరమూ కోరక, ఇచ్చిన మాట నిలబెట్టుకోమన్నాడు."]
 ],
 think: ["The king offered mercy and the sage refused it. Can mercy ever be refused rightly?", "రాజు దయ చూపబోయాడు, ముని దాన్ని వద్దన్నాడు. దయను వద్దనడం ఎప్పుడైనా సరైనదవుతుందా?"]
},
{
 id: "sl-6", sage: "shankha", n: 6, order: 8106, date: "2026-12-24",
 title: "The Sentence", titleTe: "శిక్ష",
 src: "Mahābhārata, Śānti Parva, Rājadharma · Manusmṛti, book 8",
 who: ["likhita", "sudyumna_lk", "manu"],
 pages: [
  [
   ["p", "So King {sudyumna_lk|Sudyumna} did what the law of his time laid down for a thief. He had both of {likhita|Likhita}'s hands cut off. The Mahābhārata says it in a single line, without description, and so do we.", "కాబట్టి {sudyumna_lk|సుద్యుమ్న} మహారాజు ఆ కాలపు ధర్మం దొంగకు నిర్ణయించినదాన్నే చేశాడు. {likhita|లిఖితుని} రెండు చేతులూ నరికించాడు. మహాభారతం దీన్ని ఒక్క వాక్యంలో, ఏ వర్ణనా లేకుండా చెబుతుంది; మనమూ అలాగే చెబుతున్నాం."],
   ["p", "The old law books did order that the hand which stole should be taken from the thief; {manu|Manu} speaks of depriving a thief of the limb with which he committed the theft. It was a harsh age's justice, and the story does not soften it. A sage of pure life, who had eaten a little fruit at his brother's house, walked away from the palace without his hands.", "దొంగిలించిన చేతిని దొంగ నుండి తీసివేయాలని ప్రాచీన ధర్మశాస్త్రాలు నిజంగానే చెప్పాయి; దొంగతనం చేసిన అవయవాన్ని దొంగకు లేకుండా చేయాలని {manu|మనువు} అంటాడు. అది కఠినమైన కాలపు న్యాయం; కథ దాన్ని మెత్తబరచదు. అన్నగారింట్లో కొన్ని పండ్లు తిన్న పవిత్ర జీవితపు ముని, చేతులు లేకుండా రాజభవనం నుండి వెనుదిరిగాడు."]
  ],
  [
   ["h", "What the Story Does Not Say", "కథ చెప్పనిది"],
   ["p", "The text tells us nothing of the king's feelings when he gave the order — whether he wept, or turned away, or hesitated again. It tells us nothing of Likhita's pain on the road home. Old storytellers often leave such things out; they are interested in what each person did, and whether it was right.", "ఆ ఆజ్ఞ ఇచ్చినప్పుడు రాజు మనసులో ఏముందో గ్రంథం ఏమీ చెప్పదు — ఏడ్చాడా, ముఖం తిప్పుకున్నాడా, మళ్ళీ సంకోచించాడా అనేది. ఇంటికి తిరిగి వెళ్ళే దారిలో లిఖితుని బాధ గురించీ ఏమీ చెప్పదు. ప్రాచీన కథకులు తరచుగా ఇలాంటివి వదిలేస్తారు; ఒక్కొక్కరూ ఏం చేశారు, అది సరైనదా కాదా అనేదే వారికి ముఖ్యం."],
   ["p", "We will not invent what is missing. But we can hold the silence for a moment, and remember that this was done to a real body — and that both men, the king and the sage, chose it with open eyes for the sake of what they believed was right.", "లేనిదాన్ని మనం కల్పించం. కానీ ఆ మౌనాన్ని ఒక క్షణం మనసులో నిలుపుకోవచ్చు. ఇది ఒక నిజమైన శరీరానికి జరిగింది అని, ఆ రాజూ ఆ మునీ ఇద్దరూ తాము సరైనదని నమ్మినదాని కోసం కళ్ళు తెరిచే దీన్ని ఎంచుకున్నారని గుర్తుంచుకోవచ్చు."]
  ],
  [
   ["h", "Why Vyāsa Tells It This Way", "వ్యాసుడు ఇలా ఎందుకు చెప్పాడు"],
   ["p", "For {yudhishthira|Yudhiṣṭhira}, listening, this was the hardest part. Here was a king who did not want to punish, who offered mercy, and who in the end did the terrible thing because his duty and his promise required it. Vyāsa does not pretend it was easy. He is showing Yudhiṣṭhira that a king will sometimes have to do what he hates, and that hating it does not make it wrong.", "వింటున్న {yudhishthira|ధర్మరాజుకు} ఇదే అతి కష్టమైన భాగం. శిక్షించాలనుకోని రాజు, దయ చూపబోయిన రాజు, చివరకు తన కర్తవ్యం, తన మాట కోరినందువల్ల ఆ భయంకరమైన పని చేశాడు. అది సులభమైనదని వ్యాసుడు నటించడు. తనకు అసహ్యమైన పనిని కూడా రాజు ఒక్కోసారి చేయవలసి వస్తుందని, అసహ్యంగా అనిపించినంత మాత్రాన అది తప్పు కాదని ధర్మరాజుకు చూపిస్తున్నాడు."],
   ["dyk", "⚖️", "The epic's own word for the king's power to punish is daṇḍa, literally “the rod.” In the Śānti Parva daṇḍa is praised as what keeps the strong from devouring the weak, “as big fish eat small fish.”", "రాజు శిక్షించే శక్తికి ఇతిహాసం వాడే మాట దండం — అక్షరాలా “కర్ర”. “పెద్ద చేపలు చిన్న చేపలను మింగినట్టు” బలవంతులు బలహీనులను మింగకుండా కాపాడేది దండమే అని శాంతి పర్వం దాన్ని పొగుడుతుంది."],
   ["src", "Mahābhārata, Śānti Parva, Rājadharma section (Sudyumna has Likhita's two hands cut off; Likhita leaves with his punishment); the praise of daṇḍa and the image of the big fish and small fish recur in the Rājadharma teaching. Manusmṛti, book 8 (the thief deprived of the limb he stole with).", "మహాభారతం, శాంతి పర్వం, రాజధర్మ భాగం (సుద్యుమ్నుడు లిఖితుని రెండు చేతులు నరికించడం; శిక్షతో లిఖితుడు వెనుదిరగడం); దండ ప్రశంస, పెద్ద చేప చిన్న చేప ఉపమానం రాజధర్మ బోధలో మళ్ళీ మళ్ళీ వస్తాయి. మనుస్మృతి, ఎనిమిదవ అధ్యాయం (దొంగిలించిన అవయవాన్ని తీసివేయడం)."]
  ]
 ],
 remember: [
  ["King {sudyumna_lk|Sudyumna} had {likhita|Likhita}'s hands cut off, as the old law ordered for a thief.", "ప్రాచీన ధర్మం దొంగకు నిర్ణయించినట్టు {sudyumna_lk|సుద్యుమ్నుడు} {likhita|లిఖితుని} చేతులు నరికించాడు."],
  ["The text says it in one line and tells nothing of their feelings.", "గ్రంథం దీన్ని ఒక్క వాక్యంలో చెబుతుంది; వారి మనోభావాలు చెప్పదు."],
  ["Vyāsa uses it to show that a king must sometimes do what he hates.", "రాజు తనకు ఇష్టం లేనిది కూడా చేయవలసి వస్తుందని చూపడానికి వ్యాసుడు దీన్ని చెబుతాడు."]
 ],
 think: ["The old law cut off a thief's hand; our laws do not. What has changed, and what has stayed the same, in what we expect from a judge?", "ప్రాచీన ధర్మం దొంగ చేయి నరికేది; మన చట్టాలు అలా చేయవు. న్యాయమూర్తి నుండి మనం ఆశించేదానిలో ఏం మారింది, ఏం మారలేదు?"]
},
{
 id: "sl-7", sage: "shankha", n: 7, order: 8107, date: "2026-12-24",
 title: "Hands from the River", titleTe: "నది ఇచ్చిన చేతులు",
 src: "Mahābhārata, Śānti Parva, Rājadharma",
 who: ["shankha_rishi", "likhita"],
 pages: [
  [
   ["p", "{likhita|Likhita} went back to his brother. He stood before him, his arms ending at the wrists, and said: “I have been punished — I, a fool. Now forgive me, sir.”", "{likhita|లిఖితుడు} అన్నగారి దగ్గరికి తిరిగి వచ్చాడు. మణికట్ల దగ్గర ముగిసిపోయిన చేతులతో ఆయన ముందు నిలబడి అన్నాడు: “మూర్ఖుణ్ణైన నాకు శిక్ష పడింది. ఇప్పుడు నన్ను క్షమించండి, అన్నయ్యా.”"],
   ["p", "{shankha_rishi|Śaṅkha}'s answer is the gentlest thing in the story. “I am not angry with you,” he said, “and you have done me no wrong. It was dharma that you broke, and that has now been set right. Go quickly to the Bāhudā. Offer water, as is proper, to the gods, the sages and the ancestors — and never again set your mind on what is wrong.”", "శంఖుని జవాబే ఈ కథలో అతి మృదువైన మాట. “నీ మీద నాకు కోపం లేదు,” అన్నాడు, “నువ్వు నాకు ఏ తప్పూ చేయలేదు. నువ్వు అతిక్రమించింది ధర్మాన్ని; అది ఇప్పుడు సరిదిద్దబడింది. వెంటనే బాహుదా నదికి వెళ్ళు. పద్ధతి ప్రకారం దేవతలకూ ఋషులకూ పితరులకూ తర్పణం విడువు — ఇక ఎప్పుడూ అధర్మం మీద మనసు పెట్టకు.”"]
  ],
  [
   ["h", "“You Have Done Me No Wrong”", "“నువ్వు నాకు ఏ తప్పూ చేయలేదు”"],
   ["p", "Here we see what Śaṅkha's anger was really about. It was never about his fruit. He felt no personal injury at all. What troubled him was that his brother's dharma had been broken — and a broken dharma, in his eyes, had to be mended in the proper way, not quietly covered over. Once it was mended, there was nothing left between them but love.", "శంఖుని కోపం నిజానికి దేని గురించో ఇక్కడ తెలుస్తుంది. అది ఎప్పుడూ తన పండ్ల గురించి కాదు. తనకు వ్యక్తిగతంగా ఏ బాధా కలగలేదు. తమ్ముడి ధర్మం భంగమైందే ఆయనను కలవరపెట్టింది — భంగమైన ధర్మాన్ని ఆయన దృష్టిలో సరైన పద్ధతిలో బాగుచేయాలి; మెల్లగా కప్పిపెట్టకూడదు. అది బాగైపోయాక, వారిద్దరి మధ్య ప్రేమ తప్ప ఇంకేమీ మిగలలేదు."]
  ],
  [
   ["h", "In the River", "నదిలో"],
   ["p", "Likhita went down to the holy Bāhudā and bathed. Then he began the rite of offering water to the ancestors — a rite done with cupped hands. And as he made to offer it, two hands appeared at the ends of his arms, like two lotuses opening.", "లిఖితుడు పవిత్రమైన బాహుదా నదిలోకి దిగి స్నానం చేశాడు. తర్వాత పితరులకు తర్పణం విడిచే కర్మ మొదలుపెట్టాడు — దోసిలితో చేసే కర్మ అది. ఆయన తర్పణం విడవబోగానే, ఆయన బాహువుల చివర రెండు చేతులు ప్రత్యక్షమయ్యాయి — రెండు తామరపూలు విచ్చుకున్నట్టుగా."],
   ["p", "Amazed, he hurried back and showed his brother the new hands. Śaṅkha said quietly: “I did this by my austerity. Do not be surprised at it.”", "ఆశ్చర్యపోయి, ఆయన గబగబా తిరిగి వచ్చి కొత్త చేతులను అన్నగారికి చూపించాడు. శంఖుడు నెమ్మదిగా అన్నాడు: “నా తపస్సుతో ఇది నేనే చేశాను. దీనికి ఆశ్చర్యపడకు.”"],
   ["dyk", "🪷", "Tarpaṇa, the offering of water to gods, sages and ancestors, is still done after bathing in a holy river. The water is poured from the joined hands — which is why the hands appear at that exact moment in the story.", "దేవతలకూ ఋషులకూ పితరులకూ నీటితో చేసే తర్పణం ఇప్పటికీ పుణ్యనదిలో స్నానం తర్వాత చేస్తారు. జోడించిన దోసిలి నుండే నీరు విడుస్తారు — అందుకే కథలో సరిగ్గా ఆ క్షణంలోనే చేతులు ప్రత్యక్షమవుతాయి."],
   ["src", "Mahābhārata, Śānti Parva, Rājadharma section (Likhita returns and asks forgiveness; Śaṅkha says he is not angry and Likhita has not wronged him, only his own dharma, now set right; the command to bathe in the Bāhudā and offer water to gods, sages and ancestors; the two lotus-like hands appear; Śaṅkha says it was done by his austerity).", "మహాభారతం, శాంతి పర్వం, రాజధర్మ భాగం (లిఖితుడు తిరిగి వచ్చి క్షమ కోరడం; తనకు కోపం లేదని, తమ్ముడు తనకు కాదు తన ధర్మానికే తప్పు చేశాడని, అది సరిదిద్దబడిందని శంఖుడు అనడం; బాహుదాలో స్నానం చేసి దేవ ఋషి పితృ తర్పణం చేయమనడం; తామరపూల వంటి రెండు చేతులు రావడం; తన తపస్సు వల్లనే అని శంఖుడు చెప్పడం)."]
  ]
 ],
 remember: [
  ["{shankha_rishi|Śaṅkha} told {likhita|Likhita}: “I am not angry; you did me no wrong.”", "“నాకు కోపం లేదు; నువ్వు నాకు తప్పు చేయలేదు” అని {shankha_rishi|శంఖుడు} {likhita|లిఖితునితో} అన్నాడు."],
  ["Likhita bathed in the Bāhudā and offered water to the ancestors.", "లిఖితుడు బాహుదాలో స్నానం చేసి పితరులకు తర్పణం విడిచాడు."],
  ["New hands appeared, like lotuses, by Śaṅkha's austerity.", "శంఖుని తపశ్శక్తి వల్ల తామరపూల వంటి కొత్త చేతులు వచ్చాయి."]
 ],
 think: ["Śaṅkha was strict about the wrong but had no anger toward his brother. Is it possible to be both strict and loving at once?", "శంఖుడు తప్పు విషయంలో కఠినంగా ఉన్నాడు, తమ్ముడి మీద మాత్రం కోపం లేదు. ఒకేసారి కఠినంగానూ ప్రేమగానూ ఉండడం సాధ్యమేనా?"]
},
{
 id: "sl-8", sage: "shankha", n: 8, order: 8108, date: "2026-12-24",
 title: "“Why Not Before?” — What Vyāsa Drew from It", titleTe: "“ముందే ఎందుకు చేయలేదు?” — వ్యాసుడు చెప్పిన సారం",
 src: "Mahābhārata, Śānti Parva, Rājadharma",
 who: ["shankha_rishi", "likhita", "sudyumna_lk", "vyasa", "yudhishthira"],
 pages: [
  [
   ["p", "{likhita|Likhita} asked the question any of us would ask. “If your austerity has such power, best of brahmins,” he said, “why did you not purify me yourself in the first place?” Why send him to the king at all, if his brother could make hands grow back?", "మనలో ఎవరైనా అడిగే ప్రశ్ననే {likhita|లిఖితుడు} అడిగాడు. “విప్రోత్తమా, మీ తపస్సుకు ఇంత శక్తి ఉంటే, మొదటే మీరే నన్ను ఎందుకు శుద్ధి చేయలేదు?” చేతులనే మళ్ళీ రప్పించగల అన్నగారు ఉండగా, రాజు దగ్గరికి ఎందుకు పంపడం?"],
   ["p", "{shankha_rishi|Śaṅkha} answered: “It had to be this way. I am not the one who punishes you. The king who gave you the punishment has been purified by it — and so have you, together with your ancestors.”", "{shankha_rishi|శంఖుడు} జవాబిచ్చాడు: “ఇలాగే జరగాలి. నిన్ను శిక్షించేవాణ్ణి నేను కాదు. నీకు శిక్ష వేసిన రాజు దానితో పవిత్రుడయ్యాడు — నువ్వు కూడా, నీ పితరులతో సహా, పవిత్రుడవయ్యావు.”"]
  ],
  [
   ["h", "Three People Made Clean", "పవిత్రులైన ముగ్గురు"],
   ["p", "Śaṅkha's answer gives each person his part. The power to punish belonged to the king, and no ascetic, however great, should take it from him. The king, by doing his duty even against his own wish, was made pure. Likhita, by confessing and accepting the sentence, was made pure. And Śaṅkha's own power was used only afterwards, for healing — never for judging.", "శంఖుని జవాబు ప్రతి ఒక్కరికీ వారి వంతు ఇస్తుంది. శిక్షించే అధికారం రాజుది; ఎంత గొప్ప తపస్వి అయినా దాన్ని ఆయన నుండి లాక్కోకూడదు. తన ఇష్టానికి వ్యతిరేకమైనా కర్తవ్యం చేసిన రాజు పవిత్రుడయ్యాడు. తప్పు ఒప్పుకుని శిక్షను స్వీకరించిన లిఖితుడు పవిత్రుడయ్యాడు. శంఖుని సొంత శక్తి తర్వాతే, నయం చేయడానికే ఉపయోగపడింది — తీర్పు చెప్పడానికి ఎప్పుడూ కాదు."],
   ["p", "If Śaṅkha had simply forgiven his brother at home, or used his powers to wipe the matter away, the law of the land would have been set aside by a private miracle. The story insists on the opposite: even a wonder-working sage goes through the king's court like anyone else.", "శంఖుడు ఇంట్లోనే తమ్ముణ్ణి క్షమించేసినా, లేదా తన శక్తితో ఆ విషయాన్నే తుడిచేసినా, ఒక వ్యక్తిగత అద్భుతం దేశ ధర్మాన్ని పక్కనపెట్టినట్టయ్యేది. కథ దానికి విరుద్ధంగా పట్టుబడుతుంది: అద్భుతాలు చేయగల ముని కూడా అందరిలాగే రాజసభ ద్వారానే వెళ్ళాలి."]
  ],
  [
   ["h", "Vyāsa's Lesson to Yudhiṣṭhira", "ధర్మరాజుకు వ్యాసుని ఉపదేశం"],
   ["p", "{vyasa|Vyāsa} ends the story with the king. By that one act, he tells {yudhishthira|Yudhiṣṭhira}, King {sudyumna_lk|Sudyumna} reached the highest success. Then he draws the lesson plainly: “This is the dharma of a kṣatriya — to protect his people and to punish. The other path, of shaving the head and leaving, is not yours. Do not turn away from your own dharma.”", "{vyasa|వ్యాసుడు} కథను రాజుతోనే ముగిస్తాడు. ఆ ఒక్క పని వల్ల {sudyumna_lk|సుద్యుమ్న} మహారాజు పరమ సిద్ధి పొందాడని {yudhishthira|ధర్మరాజుకు} చెబుతాడు. తర్వాత సారాన్ని సూటిగా చెబుతాడు: “ప్రజలను రక్షించడం, శిక్షించడం — ఇదే క్షత్రియ ధర్మం. గుండు చేయించుకుని వెళ్ళిపోయే ఆ ఇంకో దారి నీది కాదు. నీ ధర్మం నుండి వెనుదిరగకు.”"],
   ["p", "Vyāsa goes on to tell Yudhiṣṭhira of other kings and other duties, and in time Yudhiṣṭhira agrees to be crowned. The little story of two brothers and some fruit had done its work: it showed a grieving king that the power he feared could be used without sin.", "వ్యాసుడు తర్వాత ఇతర రాజుల గురించీ, ఇతర కర్తవ్యాల గురించీ ధర్మరాజుకు చెబుతాడు; కాలక్రమంలో ధర్మరాజు పట్టాభిషేకానికి ఒప్పుకుంటాడు. ఇద్దరు అన్నదమ్ములు, కొన్ని పండ్ల గురించిన ఆ చిన్న కథ తన పని చేసింది: తాను భయపడుతున్న అధికారాన్ని పాపం లేకుండా ఉపయోగించవచ్చని దుఃఖంలో ఉన్న రాజుకు చూపించింది."],
   ["more", "A hard story, honestly read", "కఠినమైన కథ — నిజాయితీగా చదివితే", "Different readers feel different things", "చదివేవారికి వేర్వేరుగా అనిపిస్తుంది", [
    ["p", "Many readers, old and new, have found this story hard. To some it shows the beauty of a man who would rather lose his hands than live with a small wrong uncorrected. To others it shows how harsh the old law of theft was, and they are glad it has changed. The Mahābhārata itself does not argue the point; it tells the story to make one claim about kingship and moves on. Both feelings can be held at once.", "ప్రాచీనులకూ ఆధునికులకూ చాలామందికి ఈ కథ కఠినంగా అనిపించింది. కొందరికి — సరిదిద్దని చిన్న తప్పుతో బతకడం కంటే చేతులు పోగొట్టుకోవడానికే సిద్ధపడిన మనిషి గొప్పతనం దీనిలో కనిపిస్తుంది. ఇంకొందరికి — ప్రాచీన దొంగతన ధర్మం ఎంత కఠినమైనదో కనిపిస్తుంది; అది మారినందుకు వారు సంతోషిస్తారు. మహాభారతం ఈ విషయం మీద వాదించదు; రాజధర్మం గురించి ఒక్క విషయం చెప్పడానికి కథ చెప్పి ముందుకు సాగుతుంది. ఈ రెండు భావాలనూ ఒకేసారి మనసులో ఉంచుకోవచ్చు."]
   ]],
   ["src", "Mahābhārata, Śānti Parva, Rājadharma section (Likhita asks why Śaṅkha did not purify him first; Śaṅkha: he is not the punisher, the king is purified and so is Likhita with his ancestors; Vyāsa: Sudyumna reached the highest success by that act; a kṣatriya's dharma is to protect and punish, not to shave the head and renounce).", "మహాభారతం, శాంతి పర్వం, రాజధర్మ భాగం (మొదటే ఎందుకు శుద్ధి చేయలేదని లిఖితుని ప్రశ్న; శిక్షించేవాడు తాను కాదు, రాజూ లిఖితుడూ పితరులతో సహా పవిత్రులయ్యారని శంఖుని జవాబు; ఆ పనితో సుద్యుమ్నుడు పరమ సిద్ధి పొందాడని, రక్షించడం శిక్షించడం క్షత్రియ ధర్మమే కానీ గుండు చేయించుకుని సన్యసించడం కాదని వ్యాసుని ఉపదేశం)."]
  ]
 ],
 remember: [
  ["{likhita|Likhita} asked why {shankha_rishi|Śaṅkha} had not purified him first.", "మొదటే ఎందుకు శుద్ధి చేయలేదని {likhita|లిఖితుడు} {shankha_rishi|శంఖుణ్ణి} అడిగాడు."],
  ["Śaṅkha said: I am not your punisher; the king and you are both made pure.", "“నిన్ను శిక్షించేవాణ్ణి నేను కాదు; రాజూ నువ్వూ ఇద్దరూ పవిత్రులయ్యారు” అన్నాడు శంఖుడు."],
  ["{vyasa|Vyāsa} told {yudhishthira|Yudhiṣṭhira}: protecting and punishing is a king's dharma.", "రక్షించడం, శిక్షించడం రాజధర్మం అని {vyasa|వ్యాసుడు} {yudhishthira|ధర్మరాజుకు} చెప్పాడు."]
 ],
 think: ["Śaṅkha could heal, but he would not judge. Why might it matter that the one who judges and the one who heals are different people?", "శంఖుడు నయం చేయగలడు, కానీ తీర్పు చెప్పడు. తీర్పు చెప్పేవారూ నయం చేసేవారూ వేర్వేరు వ్యక్తులు కావడం ఎందుకు ముఖ్యం కావచ్చు?"]
},
{
 id: "sl-9", sage: "shankha", n: 9, order: 8109, date: "2026-12-24",
 title: "The Law Book of Śaṅkha and Likhita", titleTe: "శంఖలిఖిత ధర్మశాస్త్రం",
 src: "Yājñavalkya Smṛti 1 · Parāśara Smṛti 1 · Tantravārttika · Mitākṣarā and other digests",
 who: ["shankha_rishi", "likhita", "yajnavalkya", "parashara", "manu", "gautama", "kumarila", "vijnaneshvara"],
 pages: [
  [
   ["p", "Outside the epic, the names of {shankha_rishi|Śaṅkha} and {likhita|Likhita} live on in a very different kind of book: the law books of dharma. Here the two brothers are not characters but authorities, and they are almost always named together, as if they were one teacher.", "ఇతిహాసం బయట, {shankha_rishi|శంఖ} {likhita|లిఖితుల} పేర్లు పూర్తిగా వేరే రకమైన గ్రంథాలలో జీవిస్తాయి: ధర్మశాస్త్రాలలో. ఇక్కడ ఆ అన్నదమ్ములు పాత్రలు కారు, ప్రమాణాలు; దాదాపు ఎప్పుడూ ఒకే గురువులాగా ఇద్దరినీ కలిపే పేర్కొంటారు."],
   ["p", "The {yajnavalkya|Yājñavalkya} Smṛti opens with a list of the teachers whose works are the books of dharma — {manu|Manu}, Atri, Viṣṇu, Hārīta, Yājñavalkya himself, Uśanas, Aṅgiras, Yama, Āpastamba, Saṃvarta, Kātyāyana, Bṛhaspati, Parāśara, Vyāsa, Śaṅkha and Likhita, Dakṣa, {gautama|Gautama}, Śātātapa and Vasiṣṭha. The two brothers stand in that list as a pair.", "{yajnavalkya|యాజ్ఞవల్క్య} స్మృతి ఆరంభంలోనే ధర్మశాస్త్ర కర్తల జాబితా ఇస్తుంది — {manu|మనువు}, అత్రి, విష్ణువు, హారీతుడు, యాజ్ఞవల్క్యుడే, ఉశనసుడు, అంగిరసుడు, యముడు, ఆపస్తంబుడు, సంవర్తుడు, కాత్యాయనుడు, బృహస్పతి, పరాశరుడు, వ్యాసుడు, శంఖలిఖితులు, దక్షుడు, {gautama|గౌతముడు}, శాతాతపుడు, వసిష్ఠుడు. ఆ జాబితాలో అన్నదమ్ములిద్దరూ జంటగా నిలుస్తారు."],
   ["sglink", "Yājñavalkya the lawgiver", "ధర్మశాస్త్రకర్త యాజ్ఞవల్క్యుడు", "yj-8"]
  ],
  [
   ["h", "A Law for the Dvāpara Age", "ద్వాపర యుగానికి ధర్మం"],
   ["p", "The {parashara|Parāśara} Smṛti goes further. In its first chapter it says that each age of the world has its own law-giver: the laws of Manu for the Kṛta age, of Gautama for the Tretā, of Śaṅkha and Likhita for the Dvāpara — and of Parāśara himself for our own Kali age. So the brothers were remembered as the great lawgivers of the age in which the Mahābhārata itself is set.", "{parashara|పరాశర} స్మృతి ఇంకా ముందుకు వెళ్తుంది. ప్రపంచంలోని ప్రతి యుగానికీ తనదైన ధర్మశాస్త్ర కర్త ఉన్నాడని దాని మొదటి అధ్యాయం చెబుతుంది: కృతయుగానికి మనువు ధర్మాలు, త్రేతకు గౌతముని ధర్మాలు, ద్వాపరానికి శంఖలిఖితుల ధర్మాలు — మన కలియుగానికి పరాశరుని ధర్మాలు. అంటే మహాభారత కథ జరిగిన యుగానికే గొప్ప ధర్మశాస్త్ర కర్తలుగా ఈ అన్నదమ్ములను గుర్తుంచుకున్నారు."],
   ["sglink", "The Parāśara Smṛti and its verse on the four ages", "పరాశర స్మృతి — నాలుగు యుగాల శ్లోకం", "prs-11"],
   ["sglink", "Gautama, teacher of reason and law", "తర్కానికి, ధర్మానికి గురువు గౌతముడు", "gt-10"]
  ],
  [
   ["h", "A Lost Book, Quoted Everywhere", "పోయిన గ్రంథం — అంతటా ఉదహరణలు"],
   ["p", "The old prose Dharmasūtra of Śaṅkha and Likhita has not come down to us whole. We know it from the many passages that later scholars quoted from it. The great commentators and digest-writers of medieval India — {vijnaneshvara|Vijñāneśvara} in his Mitākṣarā among them — cite “Śaṅkha and Likhita” again and again, on daily duties, purity, penances, inheritance and the law courts, setting their rulings beside those of Manu and Yājñavalkya.", "శంఖలిఖితుల ప్రాచీన గద్య ధర్మసూత్రం పూర్తిగా మనకు అందలేదు. తర్వాతి పండితులు దాని నుండి ఉదహరించిన ఎన్నో భాగాల ద్వారానే అది మనకు తెలుసు. మధ్యయుగపు గొప్ప వ్యాఖ్యాతలు, నిబంధ గ్రంథకర్తలు — మితాక్షరలో {vijnaneshvara|విజ్ఞానేశ్వరుడు} కూడా — నిత్యకర్మలు, శౌచం, ప్రాయశ్చిత్తాలు, దాయభాగం, న్యాయస్థాన వ్యవహారం వంటి విషయాలపై “శంఖలిఖితులు” అని మళ్ళీ మళ్ళీ ఉదహరిస్తారు; వారి తీర్పులను మనువు, యాజ్ఞవల్క్యుల తీర్పుల పక్కన ఉంచుతారు."],
   ["p", "The Mīmāṃsā teacher {kumarila|Kumārila Bhaṭṭa}, in his Tantravārttika, notes that different Vedic schools kept different dharma books, and he connects the Śaṅkha-Likhita book with the followers of the White Yajurveda, the Vājasaneyins. Much later, short verse works called the Śaṅkha Smṛti and the Likhita Smṛti were gathered into collections of smṛtis; these are later compositions that carry the old names.", "మీమాంసా ఆచార్యుడైన {kumarila|కుమారిల భట్టు} తన తంత్రవార్తికంలో, వేర్వేరు వేద శాఖలు వేర్వేరు ధర్మ గ్రంథాలను కాపాడుకున్నాయని చెబుతూ, శంఖలిఖిత గ్రంథాన్ని శుక్ల యజుర్వేదీయులైన వాజసనేయులతో ముడిపెడతాడు. చాలా తర్వాత శంఖ స్మృతి, లిఖిత స్మృతి అనే చిన్న పద్య గ్రంథాలు స్మృతి సంకలనాలలో చేరాయి; ఇవి ఆ ప్రాచీన పేర్లను మోస్తున్న తర్వాతి రచనలు."]
  ],
  [
   ["h", "The Story and the Book", "కథ, గ్రంథం"],
   ["p", "No old text says outright that the law book was written because of the fruit and the hands. But it is easy to see why the two belong together in people's memory. The story is about a sage who would not let even the smallest wrong slip past the law, and a brother who walked to the king's door to be judged. Who better to write the rules of dharma than such men?", "పండ్లూ చేతుల కథ వల్లే ఆ ధర్మశాస్త్రం రాయబడిందని ఏ ప్రాచీన గ్రంథమూ నేరుగా చెప్పదు. కానీ ప్రజల జ్ఞాపకంలో ఆ రెండూ ఎందుకు కలిసిపోయాయో సులభంగా అర్థమవుతుంది. అతి చిన్న తప్పును కూడా ధర్మం నుండి తప్పించుకోనివ్వని ఒక ముని, తీర్పు కోసం రాజు ద్వారం వరకు నడిచిన ఒక తమ్ముడు — ఈ కథ వారి గురించే. ధర్మ నియమాలు రాయడానికి అలాంటివారి కంటే తగినవారు ఎవరు?"],
   ["dyk", "📜", "A dharmasūtra is a law book in short prose sentences, usually belonging to a Vedic school; a dharmaśāstra or smṛti, like Manu's or Yājñavalkya's, is usually in verse. The Śaṅkha-Likhita book was of the older, prose kind.", "ధర్మసూత్రం అంటే చిన్న చిన్న గద్య వాక్యాలలో ఉండే ధర్మ గ్రంథం; సాధారణంగా ఒక వేద శాఖకు చెందుతుంది. మనుస్మృతి, యాజ్ఞవల్క్య స్మృతి వంటి ధర్మశాస్త్రాలు సాధారణంగా పద్యాలలో ఉంటాయి. శంఖలిఖిత గ్రంథం పాతదైన గద్య రకానికి చెందినది."],
   ["src", "Yājñavalkya Smṛti, first chapter (the list of authors of dharmaśāstra, including Śaṅkha-Likhita). Parāśara Smṛti, first chapter (the law-giver of each age: Manu, Gautama, Śaṅkha-Likhita, Parāśara). Kumārila Bhaṭṭa, Tantravārttika (dharma books kept by different Vedic schools). The Śaṅkha-Likhita Dharmasūtra is known from quotations in medieval commentaries and digests such as Vijñāneśvara's Mitākṣarā; the short Śaṅkha and Likhita Smṛtis in later smṛti collections are later works.", "యాజ్ఞవల్క్య స్మృతి, మొదటి అధ్యాయం (శంఖలిఖితులతో సహా ధర్మశాస్త్ర కర్తల జాబితా). పరాశర స్మృతి, మొదటి అధ్యాయం (ప్రతి యుగానికీ ధర్మకర్త: మనువు, గౌతముడు, శంఖలిఖితులు, పరాశరుడు). కుమారిల భట్టు, తంత్రవార్తికం (వేర్వేరు వేద శాఖల ధర్మ గ్రంథాలు). శంఖలిఖిత ధర్మసూత్రం విజ్ఞానేశ్వరుని మితాక్షర వంటి మధ్యయుగ వ్యాఖ్యానాలు, నిబంధ గ్రంథాలలోని ఉదహరణల ద్వారానే తెలుసు; తర్వాతి స్మృతి సంకలనాలలోని చిన్న శంఖ, లిఖిత స్మృతులు తర్వాతి కాలపు రచనలు."]
  ]
 ],
 remember: [
  ["The {yajnavalkya|Yājñavalkya} Smṛti lists {shankha_rishi|Śaṅkha} and {likhita|Likhita} among the authors of dharma.", "{yajnavalkya|యాజ్ఞవల్క్య} స్మృతి {shankha_rishi|శంఖ}{likhita|లిఖితులను} ధర్మశాస్త్ర కర్తలలో పేర్కొంటుంది."],
  ["The {parashara|Parāśara} Smṛti calls theirs the law of the Dvāpara age.", "{parashara|పరాశర} స్మృతి వారి ధర్మాన్ని ద్వాపర యుగ ధర్మం అంటుంది."],
  ["Their prose Dharmasūtra is lost, known from quotations by later scholars.", "వారి గద్య ధర్మసూత్రం పోయింది; తర్వాతి పండితుల ఉదహరణల ద్వారానే తెలుసు."]
 ],
 think: ["A book can be lost and still be quoted for a thousand years. What does it take for someone's words to outlive the book they were written in?", "ఒక గ్రంథం పోయినా వెయ్యేళ్ళు దాన్ని ఉదహరిస్తూనే ఉండవచ్చు. ఒకరి మాటలు అవి రాసిన గ్రంథం కంటే ఎక్కువ కాలం బతకాలంటే ఏం కావాలి?"]
}
]);
