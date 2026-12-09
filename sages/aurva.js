// Great Sages — Aurva. Retold by Hari Pokkuluri.
// Told from the Mahābhārata (Ādi Parva — the Bhārgava line and Vasiṣṭha's tale to Parāśara; Āraṇyaka Parva),
// the Harivaṃśa, the Viṣṇu Purāṇa (Books 3 and 4), the Bhāgavata Purāṇa (Book 9), the Vālmīki Rāmāyaṇa
// (Bāla and Ayodhyā Kāṇḍas) and, marked as later, the Gaṇeśa Purāṇa — in fresh original wording.
// Block format: see the top of ramayana.js and sages.js.
window.SAGE_PLAN = Object.assign(window.SAGE_PLAN || {}, { aurva: [
  ["The Priests of Kṛtavīrya", "Mahābhārata, Ādi Parva"],
  ["The Child of the Thigh", "Mahābhārata, Ādi Parva"],
  ["A Fire Against the Worlds", "Mahābhārata, Ādi Parva"],
  ["What the Ancestors Said", "Mahābhārata, Ādi Parva"],
  ["The Mare's-Mouth Fire Under the Sea", "Mahābhārata, Ādi Parva · Harivaṃśa"],
  ["The Queen at the Pyre", "Viṣṇu Purāṇa 4.3 · Bhāgavata 9.8 · Vālmīki Rāmāyaṇa"],
  ["Teacher of the Boy in the Forest", "Viṣṇu Purāṇa 4.3 · Bhāgavata 9.8"],
  ["Two Queens and One Boon", "Viṣṇu Purāṇa 4.4 · Vālmīki Rāmāyaṇa, Bāla · Mahābhārata, Āraṇyaka"],
  ["“How Is Viṣṇu Pleased?”", "Viṣṇu Purāṇa 3.8–3.12"],
  ["The Fathers' Song — and the Fire That Remains", "Viṣṇu Purāṇa 3.13–3.16 · Bhāgavata 9.8 · later tellings"]
] });
window.RMY_WHO = Object.assign({
  "bahu": { "av": "👑", "en": "Bāhu", "te": "బాహుడు", "d": "A king of the Ikṣvāku line, son of Vṛka, driven from his kingdom by the Haihayas and Tālajaṅghas. He died in the forest near Aurva's hermitage; his son was Sagara. The Bhāgavata calls him Bāhuka.", "dt": "ఇక్ష్వాకు వంశపు రాజు, వృకుని కుమారుడు. హైహయులు, తాలజంఘులు అతన్ని రాజ్యం నుండి తరిమేశారు. ఔర్వుని ఆశ్రమం దగ్గర అడవిలో మరణించాడు; అతని కుమారుడు సగరుడు. భాగవతం అతన్ని బాహుకుడు అంటుంది." },
  "talajanghas": { "av": "⚔️", "en": "The Tālajaṅghas", "te": "తాలజంఘులు", "d": "A warrior clan of the Haihaya house, which the Purāṇas trace back to Kārtavīrya Arjuna. With the Haihayas they drove King Bāhu out of Ayodhyā; his son Sagara later defeated them.", "dt": "హైహయ వంశానికి చెందిన యోధుల కులం; పురాణాలు దీన్ని కార్తవీర్యార్జునుని వంశం నుండి వచ్చినదిగా చెబుతాయి. హైహయులతో కలిసి బాహు మహారాజును అయోధ్య నుండి తరిమేశారు; అతని కుమారుడు సగరుడు తర్వాత వారిని ఓడించాడు." },
  "keshini": { "av": "👸", "en": "Keśinī", "te": "కేశిని", "d": "Elder queen of King Sagara, a princess of Vidarbha, and mother of Asamañja.", "dt": "సగర మహారాజు పెద్ద రాణి, విదర్భ రాకుమార్తె, అసమంజుని తల్లి." },
  "sumati": { "av": "👸", "en": "Sumati", "te": "సుమతి", "d": "Younger queen of King Sagara and mother of his sixty thousand sons. The Viṣṇu Purāṇa calls her a daughter of Kaśyapa; the Rāmāyaṇa, a daughter of Ariṣṭanemi and sister of Garuḍa.", "dt": "సగర మహారాజు చిన్న రాణి, అతని అరవై వేల మంది కుమారుల తల్లి. విష్ణు పురాణం ఆమెను కశ్యపుని కుమార్తె అంటుంది; రామాయణం అరిష్టనేమి కుమార్తె, గరుత్మంతుని సోదరి అంటుంది." },
  "maitreya": { "av": "🧘", "en": "Maitreya", "te": "మైత్రేయుడు", "d": "The sage who questioned Parāśara and heard from him the whole Viṣṇu Purāṇa.", "dt": "పరాశరుణ్ణి ప్రశ్నించి ఆయన నుండి విష్ణు పురాణమంతా విన్న మహర్షి." },
  "shami": { "av": "🌿", "en": "Śamī", "te": "శమీ", "d": "In a later tradition of the Gaṇeśa Purāṇa, Aurva's daughter, who was turned into the śamī tree (Telugu jammi) by a curse.", "dt": "గణేశ పురాణంలోని తర్వాతి సంప్రదాయం ప్రకారం ఔర్వుని కుమార్తె; శాపం వల్ల శమీ వృక్షంగా (జమ్మి చెట్టుగా) మారింది." }
}, window.RMY_WHO || {});
window.SAGE_CHAPTERS = (window.SAGE_CHAPTERS || []).concat([
{
 id: "aur-1", sage: "aurva", n: 1, order: 6601, date: "2026-12-09",
 title: "The Priests of Kṛtavīrya", titleTe: "కృతవీర్యుని పురోహితులు",
 src: "Mahābhārata, Ādi Parva",
 who: ["aurva", "bhrigu", "cyavana", "arushi", "kritavirya", "vasishtha", "parashara"],
 pages: [
  [
   ["p", "Out in the deep ocean, the old books say, a fire is burning that no water can put out. It has the shape of a mare's head, its mouth is always open, and it drinks the sea. That fire was once a sage's anger. The sage was {aurva|Aurva} — a son of the {bhrigu|Bhṛgu} family, born in the middle of a massacre, who grew up wanting to burn down the whole world, and who ended his life as the gentle teacher of a king.", "సముద్రం లోతుల్లో ఏ నీళ్ళూ ఆర్పలేని ఒక అగ్ని మండుతూ ఉంటుందని ప్రాచీన గ్రంథాలు చెబుతాయి. దానికి గుర్రపు తల ఆకారం; దాని నోరు ఎప్పుడూ తెరిచే ఉంటుంది; అది సముద్రాన్ని తాగుతూ ఉంటుంది. ఆ అగ్ని ఒకప్పుడు ఒక మహర్షి కోపం. ఆ మహర్షి {aurva|ఔర్వుడు} — {bhrigu|భృగు} వంశంలో, ఒక ఊచకోత మధ్యలో పుట్టినవాడు; లోకమంతా తగలబెట్టాలనుకుంటూ పెరిగినవాడు; చివరికి ఒక రాజుకు సౌమ్యుడైన గురువుగా జీవితం గడిపినవాడు."],
   ["p", "His life comes to us in two halves. The Mahābhārata tells the first half: his birth, his rage, and how his ancestors talked him out of it. The Purāṇas — above all the Viṣṇu Purāṇa and the Bhāgavata — tell the second: the forest hermitage where he saved a widowed queen, raised her son Sagara, and taught him how to live. This book tells both halves, one after the other.", "ఆయన జీవితం మనకు రెండు భాగాలుగా అందుతుంది. మొదటి భాగాన్ని మహాభారతం చెబుతుంది: ఆయన పుట్టుక, ఆయన ఆగ్రహం, పితరులు ఆయనను ఎలా వెనక్కి మళ్ళించారు అన్నది. రెండో భాగాన్ని పురాణాలు — ముఖ్యంగా విష్ణు పురాణం, భాగవతం — చెబుతాయి: భర్తను పోగొట్టుకున్న ఒక రాణిని ఆయన కాపాడిన అటవీ ఆశ్రమం, ఆమె కుమారుడు సగరుణ్ణి పెంచి, ఎలా బతకాలో నేర్పిన తీరు. ఈ పుస్తకం రెండు భాగాలనూ ఒకదాని తర్వాత ఒకటి చెబుతుంది."],
   ["p", "Who tells the first half inside the Mahābhārata is worth noticing. It is {vasishtha|Vasiṣṭha}, speaking to his grandson {parashara|Parāśara}. The boy had just learned that a rākṣasa had eaten his father, and he had sworn to destroy all the worlds. Vasiṣṭha did not scold him. He sat him down and told him about Aurva.", "మహాభారతంలో మొదటి భాగాన్ని ఎవరు చెబుతారో గమనించదగ్గ విషయం. అది {vasishtha|వసిష్ఠుడు} — తన మనవడు {parashara|పరాశరునితో} మాట్లాడుతూ. తన తండ్రిని ఒక రాక్షసుడు తినేశాడని ఆ బాలుడికి అప్పుడే తెలిసింది; లోకాలన్నిటినీ నాశనం చేస్తానని ప్రతిజ్ఞ చేశాడు. వసిష్ఠుడు అతన్ని తిట్టలేదు. కూర్చోబెట్టి ఔర్వుని కథ చెప్పాడు."],
   ["sglink", "Vasiṣṭha's grief and Parāśara's rage", "వసిష్ఠుని దుఃఖం, పరాశరుని ఆగ్రహం", "va-7"]
  ],
  [
   ["h", "A Son of the Bhṛgus", "భృగువుల బిడ్డ"],
   ["p", "Aurva belonged to the Bhārgavas, the family of Bhṛgu — priests of fire, keepers of the Atharva hymns, famous for both blessings and curses. In the long family lists of its first book, the Mahābhārata names his parents: {cyavana|Cyavana}, Bhṛgu's son, and Cyavana's wife {arushi|Āruṣī}, a daughter of Manu. Several Purāṇas give the same line and spell his name Ūrva.", "ఔర్వుడు భార్గవులకు చెందినవాడు — భృగువు వంశం; అగ్ని ఉపాసకులైన పురోహితులు, అథర్వ మంత్రాల రక్షకులు, వరాలకూ శాపాలకూ ప్రసిద్ధులు. మహాభారతం తన మొదటి పర్వంలోని పెద్ద వంశ జాబితాల్లో ఆయన తల్లిదండ్రుల పేర్లు ఇస్తుంది: భృగువు కుమారుడు {cyavana|చ్యవనుడు}, చ్యవనుని భార్య, మనువు కుమార్తె {arushi|ఆరుషి}. చాలా పురాణాలు ఇదే వంశక్రమాన్ని ఇస్తాయి; ఆయన పేరును ‘ఊర్వుడు’ అని రాస్తాయి."],
   ["p", "But the story Vasiṣṭha tells does not name the mother at all. It calls her only “a woman of the Bhṛgus.” The books never stop to say whether she is Āruṣī, and we should not pretend they do. What they agree on is the family, and the terrible thing that happened to it.", "కానీ వసిష్ఠుడు చెప్పే కథలో తల్లి పేరే లేదు. ఆమెను కేవలం “భృగువంశపు స్త్రీ” అంటుంది. ఆమె ఆరుషేనా అని గ్రంథాలు ఎక్కడా ఆగి చెప్పవు; చెప్పినట్టు మనం నటించకూడదు. అవి అంగీకరించేది ఆ వంశం గురించీ, ఆ వంశానికి జరిగిన భయంకరమైన సంఘటన గురించీ."]
  ],
  [
   ["h", "The King's Gifts", "రాజు ఇచ్చిన దానాలు"],
   ["p", "There was a king of the Haihayas named {kritavirya|Kṛtavīrya}. The Bhṛgus were his family priests, and he loved them. At the end of a great soma sacrifice he poured gifts on them — grain, cattle, gold, more wealth than any priestly family had ever held. The Bhārgavas grew rich.", "హైహయ వంశంలో {kritavirya|కృతవీర్యుడు} అనే రాజు ఉండేవాడు. భృగువంశీయులు అతని కులపురోహితులు; అతనికి వారంటే ఎంతో ఇష్టం. ఒక గొప్ప సోమయాగం ముగింపులో అతను వారి మీద దానాల వర్షం కురిపించాడు — ధాన్యం, పశువులు, బంగారం; ఏ పురోహిత కుటుంబం దగ్గరా ఎప్పుడూ లేనంత సంపద. భార్గవులు ధనవంతులయ్యారు."],
   ["p", "Kṛtavīrya died. In the years that followed, his descendants fell short of money, and they remembered where their grandfather's wealth had gone. They came to the Bhṛgus and asked for it. The Bhṛgus were frightened. Some buried their wealth in the ground. Some gave it away to other brāhmaṇas. Some handed a part of it to the kṣatriyas, hoping that would be enough.", "కృతవీర్యుడు మరణించాడు. తర్వాతి సంవత్సరాల్లో అతని వారసులకు డబ్బు కొరత వచ్చింది; తమ తాత సంపద ఎక్కడికి వెళ్ళిందో వారికి గుర్తొచ్చింది. భృగువుల దగ్గరకు వచ్చి అది అడిగారు. భృగువులు భయపడ్డారు. కొందరు తమ ధనాన్ని భూమిలో పాతిపెట్టారు. కొందరు ఇతర బ్రాహ్మణులకు దానం చేసేశారు. కొందరు అది చాలుతుందనుకుని కొంత భాగాన్ని క్షత్రియులకు ఇచ్చారు."],
   ["p", "Then one of the kṣatriyas, digging in the ground of a Bhṛgu house, struck buried treasure. The others gathered and looked at it, and their anger blazed: “They lied to us.” What followed is the darkest page in the Bhārgava story. The kṣatriyas hunted the Bhṛgus down and killed them with arrows — the men, and then, the Mahābhārata says plainly, even the children still unborn. The surviving women ran for the Himālaya.", "అప్పుడు ఒక క్షత్రియుడు ఒక భృగు గృహంలో నేల తవ్వుతుండగా పాతిపెట్టిన నిధి బయటపడింది. మిగతావారు గుమిగూడి దాన్ని చూశారు; వారి కోపం భగ్గుమంది: “వీళ్ళు మనకు అబద్ధం చెప్పారు.” తర్వాత జరిగింది భార్గవ కథలోనే అత్యంత చీకటి పుట. క్షత్రియులు భృగువులను వెతికి వెతికి బాణాలతో చంపేశారు — పురుషులను; ఆపై, మహాభారతం సూటిగా చెబుతుంది, ఇంకా పుట్టని గర్భస్థ శిశువులను కూడా. బతికిన స్త్రీలు హిమాలయాల వైపు పారిపోయారు."],
   ["dyk", "🗡️", "Kṛtavīrya's son was Kārtavīrya Arjuna, the thousand-armed king of Māhiṣmatī. Generations later, the same royal house would clash with the Bhārgavas again — when Kārtavīrya took Jamadagni's calf and his sons killed Jamadagni, and Paraśurāma took up the axe.", "కృతవీర్యుని కుమారుడే వెయ్యి చేతుల కార్తవీర్యార్జునుడు, మాహిష్మతి రాజు. తరాల తర్వాత ఇదే రాజవంశం భార్గవులతో మళ్ళీ తలపడింది — కార్తవీర్యుడు జమదగ్ని దూడను తీసుకుపోయినప్పుడు, అతని కుమారులు జమదగ్నిని చంపినప్పుడు, పరశురాముడు గొడ్డలి ఎత్తినప్పుడు."],
   ["sglink", "Jamadagni and the king who took the calf", "జమదగ్ని, దూడను తీసుకుపోయిన రాజు", "jp-4"],
   ["src", "Mahābhārata, Ādi Parva: the family of Bhṛgu (Cyavana and Āruṣī, their son Aurva); Vasiṣṭha's account to Parāśara in the Caitraratha section — Kṛtavīrya's gifts to the Bhṛgus, the buried wealth, and the killing of the Bhārgavas.", "మహాభారతం, ఆది పర్వం: భృగు వంశం (చ్యవనుడు, ఆరుషి, వారి కుమారుడు ఔర్వుడు); చైత్రరథ భాగంలో వసిష్ఠుడు పరాశరునికి చెప్పిన వృత్తాంతం — కృతవీర్యుడు భృగువులకు ఇచ్చిన దానాలు, పాతిపెట్టిన ధనం, భార్గవుల హత్య."]
  ]
 ],
 remember: [
  ["{aurva|Aurva} was a Bhārgava; the Mahābhārata's family lists make him the son of {cyavana|Cyavana} and {arushi|Āruṣī}.", "{aurva|ఔర్వుడు} భార్గవుడు; మహాభారత వంశ జాబితాల ప్రకారం {cyavana|చ్యవనుడు}, {arushi|ఆరుషిల} కుమారుడు."],
  ["King {kritavirya|Kṛtavīrya} gave the Bhṛgus great wealth; his descendants later demanded it back.", "{kritavirya|కృతవీర్య} మహారాజు భృగువులకు గొప్ప సంపద ఇచ్చాడు; తర్వాత అతని వారసులు దాన్ని తిరిగి అడిగారు."],
  ["When buried treasure was found, the kṣatriyas killed the Bhṛgus, even the unborn.", "పాతిపెట్టిన నిధి దొరకగానే క్షత్రియులు భృగువులను — గర్భస్థ శిశువులను కూడా — చంపేశారు."]
 ],
 think: ["The Bhṛgus hid their wealth out of fear, and the kings killed out of anger. Which wrong was bigger — and could either side have stopped it before it began?", "భృగువులు భయంతో ధనాన్ని దాచారు; రాజులు కోపంతో చంపారు. ఏ తప్పు పెద్దది? మొదలవ్వకముందే ఎవరైనా దీన్ని ఆపగలిగేవారా?"]
},
{
 id: "aur-2", sage: "aurva", n: 2, order: 6602, date: "2026-12-09",
 title: "The Child of the Thigh", titleTe: "తొడ నుండి పుట్టిన బిడ్డ",
 src: "Mahābhārata, Ādi Parva",
 who: ["aurva"],
 pages: [
  [
   ["p", "Among the women fleeing into the mountains was one who was carrying a child. She knew what the kṣatriyas had done to other mothers. So, the Mahābhārata says, she hid her unborn child in her thigh — in Sanskrit, her *ūru* — and carried him there, out of sight, as she ran.", "పర్వతాల్లోకి పారిపోతున్న స్త్రీలలో ఒకామె గర్భవతి. క్షత్రియులు ఇతర తల్లులకు ఏం చేశారో ఆమెకు తెలుసు. అందుకే, మహాభారతం చెబుతుంది, ఆమె తన గర్భంలోని బిడ్డను తన తొడలో — సంస్కృతంలో *ఊరువు* — దాచుకుంది; పరుగెడుతూనే ఎవరికీ కనిపించకుండా అక్కడే మోసుకుపోయింది."],
   ["p", "Even in the mountains she was not safe. Another brāhmaṇa woman, terrified for her own life, went to the kṣatriyas and told them where the Bhṛgu woman was and what she was hiding. The kings came after her with their weapons, to finish what they had begun.", "పర్వతాల్లో కూడా ఆమెకు రక్షణ దొరకలేదు. మరో బ్రాహ్మణ స్త్రీ, తన ప్రాణం కోసం భయపడి, క్షత్రియుల దగ్గరకు వెళ్ళి ఆ భృగు స్త్రీ ఎక్కడుందో, ఆమె ఏం దాచుకుందో చెప్పేసింది. మొదలుపెట్టిన పని ముగించడానికి రాజులు ఆయుధాలతో ఆమె వెంటపడ్డారు."]
  ],
  [
   ["h", "Light Like the Midday Sun", "మధ్యాహ్న సూర్యుని వంటి వెలుగు"],
   ["p", "As they closed in, the child broke out of his mother's thigh. He came into the world blazing, the Mahābhārata says, like the sun at noon — and the light struck the kṣatriyas in the eyes. Every one of them was blinded on the spot.", "వారు దగ్గరపడుతుండగా ఆ బిడ్డ తల్లి తొడను చీల్చుకుని బయటకు వచ్చాడు. మధ్యాహ్నపు సూర్యునిలా జ్వలిస్తూ లోకంలోకి వచ్చాడని మహాభారతం చెబుతుంది — ఆ వెలుగు క్షత్రియుల కళ్ళలో పడింది. వారిలో ప్రతి ఒక్కరికీ అక్కడికక్కడే చూపు పోయింది."],
   ["p", "The great warriors who had hunted a whole family now stumbled among the rocks, groping, unable to find their way down the mountain. Their weapons were useless. All their anger was gone; only fear was left.", "ఒక వంశాన్నంతా వేటాడిన మహావీరులు ఇప్పుడు రాళ్ళ మధ్య తడుముకుంటూ తడబడుతున్నారు; పర్వతం దిగే దారి కూడా కనిపించడం లేదు. వారి ఆయుధాలు పనికిరాకుండా పోయాయి. కోపమంతా మాయమైంది; మిగిలింది భయం ఒక్కటే."]
  ],
  [
   ["h", "“Ask My Son”", "“నా కొడుకును అడగండి”"],
   ["p", "At last they turned to the mother herself. “Lady, be gracious to us,” they begged. “Give us back our sight. We will stop. We will do no more evil.”", "చివరికి వారు ఆ తల్లినే ఆశ్రయించారు. “అమ్మా, మా మీద దయ చూపు,” అని వేడుకున్నారు. “మా చూపు మాకు తిరిగి ఇవ్వు. మేము ఆపేస్తాం. ఇక ఏ పాపమూ చేయం.”"],
   ["p", "Her answer is one of the quiet wonders of the Mahābhārata. “I did not take your sight,” she said, “and I am not angry with you. It is this son of the Bhṛgus, born from my thigh. He is angry, because you killed his family. When you were killing even children in the womb, I carried him in my thigh to save the line. While he lay there he learned the whole Veda with all its limbs. It is his fire that has blinded you. Ask him, not me.”", "ఆమె ఇచ్చిన సమాధానం మహాభారతంలోని నిశ్శబ్దమైన అద్భుతాల్లో ఒకటి. “మీ చూపు తీసింది నేను కాదు,” అందామె. “నాకు మీ మీద కోపం కూడా లేదు. నా తొడ నుండి పుట్టిన ఈ భృగువంశపు బిడ్డే దీనికి కారణం. మీరు అతని వంశాన్ని చంపారు, అందుకే అతనికి కోపం. మీరు గర్భంలోని పిల్లలను కూడా చంపుతున్నప్పుడు వంశాన్ని నిలబెట్టడానికి నేను ఇతన్ని నా తొడలో మోశాను. అక్కడ ఉండగానే ఇతను అన్ని అంగాలతో సహా వేదమంతా నేర్చుకున్నాడు. మిమ్మల్ని గుడ్డివాళ్ళను చేసింది ఇతని తేజస్సే. నన్ను కాదు, ఇతన్ని అడగండి.”"],
   ["p", "So the kings turned to the newborn and begged him. And the child, who had every reason to leave them blind, gave them back their eyes. They went away, humbled. Because he came from the *ūru*, the thigh, the boy was named Aurva.", "అప్పుడు రాజులు ఆ పసిబిడ్డ వైపు తిరిగి వేడుకున్నారు. వాళ్ళను గుడ్డివాళ్ళుగానే వదిలేయడానికి అన్ని కారణాలూ ఉన్నా ఆ బిడ్డ వారికి చూపు తిరిగి ఇచ్చాడు. వారు తలవంచుకుని వెళ్ళిపోయారు. *ఊరువు* నుండి — తొడ నుండి — వచ్చాడు కాబట్టి ఆ బాలునికి ఔర్వుడు అని పేరు పెట్టారు."],
   ["dyk", "🦵", "The Telugu word for thigh, ఊరువు (also తొడ), comes from the same Sanskrit word ūru. So when a Telugu child hears “Aurva”, the name already carries its own story: “the one from the thigh.”", "తొడకు తెలుగులో ఉన్న మరో మాట ‘ఊరువు’ — ఇది సంస్కృత ‘ఊరు’ నుండే వచ్చింది. కాబట్టి ‘ఔర్వుడు’ అనే పేరులోనే ఆయన కథ ఉంది: “తొడ నుండి వచ్చినవాడు.”"],
   ["src", "Mahābhārata, Ādi Parva, Caitraratha section (Vasiṣṭha to Parāśara): the Bhṛgu woman hides her child in her thigh; the informer; the child's birth in blazing light; the blinded kṣatriyas; the mother's words and the restoring of their sight.", "మహాభారతం, ఆది పర్వం, చైత్రరథ భాగం (వసిష్ఠుడు పరాశరునికి): భృగు స్త్రీ బిడ్డను తొడలో దాచడం; ఆమెను పట్టించిన స్త్రీ; జ్వలించే వెలుగుతో బిడ్డ జననం; చూపు పోయిన క్షత్రియులు; తల్లి మాటలు, వారికి చూపు తిరిగి రావడం."]
  ]
 ],
 remember: [
  ["A Bhṛgu mother hid her unborn son in her thigh (*ūru*) to save him from the killers.", "హంతకుల నుండి కాపాడడానికి ఒక భృగు తల్లి గర్భంలోని బిడ్డను తొడలో (*ఊరువులో*) దాచుకుంది."],
  ["The child was born blazing like the sun, and the kṣatriyas were blinded.", "ఆ బిడ్డ సూర్యునిలా జ్వలిస్తూ పుట్టాడు; క్షత్రియులకు చూపు పోయింది."],
  ["When they begged, {aurva|Aurva} gave them back their sight.", "వారు వేడుకోగానే {aurva|ఔర్వుడు} వారికి చూపు తిరిగి ఇచ్చాడు."]
 ],
 think: ["The mother said, “I am not angry with you.” After everything they had done, how could she say that — and was it strength or weakness?", "“నాకు మీ మీద కోపం లేదు” అని ఆ తల్లి అంది. వాళ్ళు అంత చేసిన తర్వాత ఆమె అలా ఎలా అనగలిగింది? అది బలమా, బలహీనతా?"]
},
{
 id: "aur-3", sage: "aurva", n: 3, order: 6603, date: "2026-12-09",
 title: "A Fire Against the Worlds", titleTe: "లోకాల మీద అగ్ని",
 src: "Mahābhārata, Ādi Parva",
 who: ["aurva"],
 pages: [
  [
   ["p", "The kings were forgiven, but the boy did not forget. As {aurva|Aurva} grew up, the thought of his murdered family grew with him. He decided to honour his ancestors in the most terrible way he could imagine: he would destroy every world and every creature in it.", "రాజులు క్షమించబడ్డారు; కానీ ఆ బాలుడు మరిచిపోలేదు. {aurva|ఔర్వుడు} పెరిగేకొద్దీ హత్యకు గురైన తన వంశం గురించిన ఆలోచన కూడా అతనితో పాటే పెరిగింది. తన పితరులను తాను ఊహించగలిగిన అత్యంత భయంకరమైన విధంగా గౌరవించాలని నిశ్చయించుకున్నాడు: ప్రతి లోకాన్నీ, అందులోని ప్రతి ప్రాణినీ నాశనం చేస్తాడు."],
   ["p", "He sat down to tapas. It was not the cool tapas of a sage seeking peace; it was tapas aimed like a weapon. Heat poured out of him. The Mahābhārata says that gods, asuras and human beings alike began to burn and tremble, and the whole world felt the fire of one young man's grief.", "అతను తపస్సుకు కూర్చున్నాడు. అది శాంతిని వెతికే మునుల చల్లని తపస్సు కాదు; ఆయుధంలా గురిపెట్టిన తపస్సు. అతని నుండి వేడి ప్రవహించింది. దేవతలు, అసురులు, మనుషులు అందరూ కాలిపోతూ వణికిపోయారని, ఒక యువకుని దుఃఖాగ్నిని లోకమంతా అనుభవించిందని మహాభారతం చెబుతుంది."]
  ],
  [
   ["h", "“I Heard My Mothers Cry”", "“నా తల్లుల ఏడుపు విన్నాను”"],
   ["p", "Why the whole world, and not just the guilty kings? The Mahābhārata lets Aurva give his own reason, and it is not a foolish one. “While I lay in my mother's thigh,” he says, “I heard the cries of the Bhṛgu women as they were cut down. The worlds heard them too. Gods were there, and kings, and the strong of every kind — and no one came. No one stopped it.”", "దోషులైన రాజులను మాత్రమే కాకుండా లోకమంతటినీ ఎందుకు? మహాభారతం ఔర్వునికే తన కారణం చెప్పే అవకాశం ఇస్తుంది; అది తెలివితక్కువ కారణం కాదు. “నేను తల్లి తొడలో ఉండగా,” అంటాడతను, “నరికివేయబడుతున్న భృగు స్త్రీల ఆర్తనాదాలు విన్నాను. లోకాలు కూడా విన్నాయి. దేవతలు ఉన్నారు, రాజులు ఉన్నారు, అన్ని రకాల బలవంతులూ ఉన్నారు — ఎవరూ రాలేదు. ఎవరూ ఆపలేదు.”"],
   ["p", "“One who knows that a wrong is being done, and who could stop it, and does not — he shares in that wrong. The worlds could have protected the Bhṛgus and chose to stand by. So the worlds are guilty too.”", "“ఒక పాపం జరుగుతోందని తెలిసీ, దాన్ని ఆపగలిగి కూడా ఆపనివాడు — ఆ పాపంలో వాడికీ భాగం ఉంటుంది. లోకాలు భృగువులను కాపాడగలిగి కూడా చూస్తూ నిలబడ్డాయి. కాబట్టి లోకాలు కూడా దోషులే.”"]
  ],
  [
   ["h", "Right and Wrong at Once", "ఒకేసారి సరైనదీ, తప్పూ"],
   ["p", "Listen carefully, because Aurva is half right. The books of dharma say again and again that standing by while the helpless are hurt is itself a wrong. Bhīṣma and Droṇa sat silent in the dice-hall, and the Mahābhārata never lets them forget it.", "జాగ్రత్తగా వినండి — ఔర్వుడు సగం సరిగ్గానే చెబుతున్నాడు. నిస్సహాయులకు హాని జరుగుతుంటే చూస్తూ నిలబడడమే ఒక తప్పు అని ధర్మగ్రంథాలు మళ్ళీ మళ్ళీ చెబుతాయి. జూదసభలో భీష్ముడు, ద్రోణుడు మౌనంగా కూర్చున్నారు; ఆ విషయాన్ని మహాభారతం వారిని ఎప్పటికీ మరిచిపోనివ్వదు."],
   ["p", "But the other half is wrong, and terribly so. To punish the silent, Aurva was ready to burn every child, every animal, every bird, every sage at prayer, every mother — the very kind of innocent life whose killing had broken his heart. His grief was turning him into what he hated. Somebody had to reach him before the fire did.", "కానీ మిగతా సగం తప్పు — భయంకరమైన తప్పు. మౌనంగా ఉన్నవారిని శిక్షించడానికి ఔర్వుడు ప్రతి పిల్లవాణ్ణీ, ప్రతి జంతువునూ, ప్రతి పక్షినీ, ప్రార్థనలో ఉన్న ప్రతి మునినీ, ప్రతి తల్లినీ కాల్చడానికి సిద్ధపడ్డాడు — ఏ అమాయక ప్రాణుల హత్య అతని గుండెను పగలగొట్టిందో అలాంటి ప్రాణులనే. అతని దుఃఖం అతన్ని తాను ద్వేషించినదానిగానే మారుస్తోంది. అగ్ని చేరకముందే ఎవరో అతన్ని చేరాలి."],
   ["dyk", "⚖️", "Notice who finally stops him. Not the gods he was threatening, and not the kings who started it. In the next chapter, it is the very people he believed he was avenging.", "చివరికి అతన్ని ఎవరు ఆపారో గమనించండి. అతను బెదిరిస్తున్న దేవతలు కాదు; ఇదంతా మొదలుపెట్టిన రాజులూ కాదు. తర్వాతి అధ్యాయంలో — అతను ఎవరి కోసం ప్రతీకారం తీర్చుకుంటున్నాననుకున్నాడో, సరిగ్గా వారే."],
   ["src", "Mahābhārata, Ādi Parva, Caitraratha section: Aurva's tapas to destroy the worlds, and his reasoning — that those able to prevent a wrong who do not prevent it share in it.", "మహాభారతం, ఆది పర్వం, చైత్రరథ భాగం: లోకాలను నాశనం చేయడానికి ఔర్వుని తపస్సు, అతని వాదన — ఆపగలిగి కూడా తప్పును ఆపనివారు ఆ తప్పులో భాగస్వాములే."]
  ]
 ],
 remember: [
  ["As he grew up, {aurva|Aurva} began a fierce tapas to destroy all the worlds.", "పెద్దవాడయ్యాక {aurva|ఔర్వుడు} లోకాలన్నిటినీ నాశనం చేయడానికి ఘోర తపస్సు మొదలుపెట్టాడు."],
  ["He said he had heard his mothers' cries from the womb, and no one had come to help.", "గర్భంలోనే తన తల్లుల ఆర్తనాదాలు విన్నానని, ఎవరూ సాయానికి రాలేదని అతను అన్నాడు."],
  ["“Whoever can stop a wrong and does not shares in it” — true, but it could not justify burning the innocent.", "“ఆపగలిగి కూడా తప్పును ఆపనివాడు అందులో భాగస్వామి” — నిజమే; కానీ దాంతో అమాయకులను కాల్చడం సమర్థనీయం కాదు."]
 ],
 think: ["When have you seen something wrong happen and stayed silent? What would it have taken to speak up?", "ఏదైనా తప్పు జరుగుతుంటే మీరు మౌనంగా ఉండిపోయిన సందర్భం ఉందా? మాట్లాడడానికి మీకు ఏం కావాల్సి వచ్చేది?"]
},
{
 id: "aur-4", sage: "aurva", n: 4, order: 6604, date: "2026-12-09",
 title: "What the Ancestors Said", titleTe: "పితరులు చెప్పిన మాట",
 src: "Mahābhārata, Ādi Parva",
 who: ["aurva", "richika"],
 pages: [
  [
   ["p", "Then the Bhārgava ancestors — the pitṛs, the fathers who had passed on — came down from their worlds and stood before {aurva|Aurva}. “Child,” they said, “we have seen the power of your tapas. We are pleased. Now calm your anger.”", "అప్పుడు భార్గవ పితరులు — లోకాన్ని విడిచి వెళ్ళిన పూర్వీకులు — తమ లోకాల నుండి దిగి వచ్చి {aurva|ఔర్వుని} ఎదుట నిలబడ్డారు. “నాయనా,” అన్నారు, “నీ తపశ్శక్తిని చూశాం. సంతోషించాం. ఇక నీ కోపాన్ని శాంతింపజేసుకో.”"],
   ["p", "And then they said the thing Aurva least expected. “Do not think we were helpless. We could have stopped those kings. We chose not to. We had lived very long, and we were weary of the world and wished to go on to the higher worlds. But those who take their own lives do not reach those worlds. So when the kings came, we did not resist.”", "తర్వాత ఔర్వుడు అస్సలు ఊహించని మాట చెప్పారు. “మేము నిస్సహాయులమని అనుకోకు. ఆ రాజులను మేము ఆపగలిగేవాళ్ళం. ఆపకూడదని నిర్ణయించుకున్నాం. మేము చాలా కాలం బతికాం; ఈ లోకమంటే విసుగొచ్చింది; పై లోకాలకు వెళ్ళిపోవాలనుకున్నాం. కానీ తమ ప్రాణం తామే తీసుకున్నవారు ఆ లోకాలను చేరరు. అందుకే రాజులు వచ్చినప్పుడు మేము ఎదిరించలేదు.”"],
   ["p", "The Mahābhārata even lets them hint that the treasure found in the Bhṛgu house had been left there on purpose — to stir up the anger that would carry them out of a life they were ready to leave.", "ఆ భృగు గృహంలో దొరికిన నిధి కావాలనే అక్కడ ఉంచబడిందని — తాము విడిచిపెట్టడానికి సిద్ధంగా ఉన్న జీవితం నుండి తమను తీసుకుపోయే కోపాన్ని రెచ్చగొట్టడానికే అలా చేశారని — మహాభారతం వారి నోట సూచనగా కూడా పలికిస్తుంది."]
  ],
  [
   ["h", "“Not for Our Sake”", "“మా కోసం వద్దు”"],
   ["p", "“So do not destroy the worlds for us,” the fathers went on. “We do not want revenge. Anger that burns the world burns the tapas of the one who carries it. Let it go, child. Do not commit a great wrong in our name.”", "“కాబట్టి మా కోసం లోకాలను నాశనం చేయకు,” అని పితరులు కొనసాగించారు. “మాకు ప్రతీకారం అక్కర్లేదు. లోకాన్ని కాల్చే కోపం దాన్ని మోసేవాని తపస్సునే కాల్చేస్తుంది. దాన్ని విడిచిపెట్టు, నాయనా. మా పేరు మీద మహాపాపం చేయకు.”"],
   ["p", "It is hard to read this without wondering. Is it simply the truth? Or is it what wise elders say to a grieving boy to save him — and the world — from himself? The Mahābhārata does not explain. It just lets the fathers speak, and lets Aurva listen.", "ఇది చదువుతుంటే ఆలోచించకుండా ఉండలేం. ఇది కేవలం నిజమేనా? లేక దుఃఖంలో ఉన్న బాలుణ్ణి — లోకాన్ని కూడా — అతని నుండే కాపాడడానికి పెద్దలు చెప్పే మాటా? మహాభారతం వివరించదు. పితరులను మాట్లాడనిస్తుంది; ఔర్వుణ్ణి విననిస్తుంది."]
  ],
  [
   ["h", "A Fire Cannot Simply Be Swallowed", "అగ్నిని అలాగే మింగలేం"],
   ["p", "Aurva did listen. But he answered honestly: “I made a vow. A vow should not come to nothing. And this anger, once kindled, will not just go out. If I hold it in, it will burn me up from inside, the way a fire hidden in a log burns the log.”", "ఔర్వుడు విన్నాడు. కానీ నిజాయితీగా జవాబిచ్చాడు: “నేను ప్రతిజ్ఞ చేశాను. ప్రతిజ్ఞ వ్యర్థం కాకూడదు. ఒకసారి రగిలిన ఈ కోపం ఊరికే ఆరిపోదు. లోపలే దాచుకుంటే, కట్టెలో దాగిన అగ్ని ఆ కట్టెనే కాల్చినట్టు, అది నన్ను లోపలి నుండి కాల్చేస్తుంది.”"],
   ["p", "The fathers did not tell him to pretend the fire was not there. They gave it somewhere to go. “The worlds rest on the waters,” they said. “Release your fire into the waters. Let it burn there, where it can harm no one, and you will have kept your vow without destroying the worlds.”", "ఆ అగ్ని లేనట్టు నటించమని పితరులు చెప్పలేదు. దానికి వెళ్ళడానికి ఒక చోటు చూపించారు. “లోకాలు జలాల మీద నిలిచి ఉన్నాయి,” అన్నారు. “నీ అగ్నిని జలాల్లోకి విడిచిపెట్టు. ఎవరికీ హాని చేయలేని అక్కడ అది మండనీ. లోకాలను నాశనం చేయకుండానే నీ ప్రతిజ్ఞ నిలబడుతుంది.”"],
   ["dyk", "🔁", "Two generations later the same scene came round again. When Aurva's great-grandson Paraśurāma raged against the kṣatriyas, the Bhārgava fathers came once more to calm him — and Aurva's son Ṛcīka was among them.", "రెండు తరాల తర్వాత ఇదే దృశ్యం మళ్ళీ వచ్చింది. ఔర్వుని ముని మనవడు పరశురాముడు క్షత్రియుల మీద రగిలిపోయినప్పుడు, అతన్ని శాంతింపజేయడానికి భార్గవ పితరులు మళ్ళీ వచ్చారు — వారిలో ఔర్వుని కుమారుడు ఋచీకుడు కూడా ఉన్నాడు."],
   ["sglink", "Ṛcīka — the fire in the family", "ఋచీకుడు — వంశంలోని అగ్ని", "rc-1"],
   ["src", "Mahābhārata, Ādi Parva, Caitraratha section: the Bhārgava pitṛs appear to Aurva, say they allowed their own deaths, ask him to give up his anger; Aurva's reply about the vow and the inner fire; their counsel to cast it into the waters.", "మహాభారతం, ఆది పర్వం, చైత్రరథ భాగం: భార్గవ పితరులు ఔర్వునికి ప్రత్యక్షమై, తమ మరణాన్ని తామే అనుమతించామని చెప్పి, కోపం విడిచిపెట్టమని కోరడం; ప్రతిజ్ఞ గురించి, లోపలి అగ్ని గురించి ఔర్వుని జవాబు; దాన్ని జలాల్లోకి విడువమన్న వారి సలహా."]
  ]
 ],
 remember: [
  ["The Bhārgava fathers told {aurva|Aurva} they had not been helpless — they had let themselves be killed.", "తాము నిస్సహాయులం కాదని, తామే చంపబడడానికి అనుమతించామని భార్గవ పితరులు {aurva|ఔర్వునికి} చెప్పారు."],
  ["“Do not destroy the worlds for our sake,” they said.", "“మా కోసం లోకాలను నాశనం చేయకు” అన్నారు."],
  ["Aurva's anger could not just go out, so they told him to release it into the waters.", "ఔర్వుని కోపం ఊరికే ఆరిపోదు కాబట్టి దాన్ని జలాల్లోకి విడువమన్నారు."]
 ],
 think: ["The fathers did not say “Stop being angry.” They said “Put it where it can do no harm.” Why might that work better?", "“కోపం ఆపు” అని పితరులు అనలేదు. “హాని చేయలేని చోట దాన్ని పెట్టు” అన్నారు. అదే ఎందుకు బాగా పనిచేసి ఉండొచ్చు?"]
},
{
 id: "aur-5", sage: "aurva", n: 5, order: 6605, date: "2026-12-09",
 title: "The Mare's-Mouth Fire Under the Sea", titleTe: "సముద్రం కింది బడబాగ్ని",
 src: "Mahābhārata, Ādi Parva · Harivaṃśa",
 who: ["aurva", "varuna", "brahma", "hiranyakashipu", "vasishtha", "parashara"],
 pages: [
  [
   ["p", "So {aurva|Aurva} let his anger go — into the ocean, the house of {varuna|Varuṇa}. The Mahābhārata says it took the form of a huge horse's head, flames pouring from its mouth, and there in the sea it drinks the waters without end.", "అలా {aurva|ఔర్వుడు} తన కోపాన్ని విడిచిపెట్టాడు — {varuna|వరుణుని} నివాసమైన సముద్రంలోకి. అది ఒక పెద్ద గుర్రపు తల రూపం తీసుకుందని, దాని నోటి నుండి జ్వాలలు ప్రవహిస్తాయని, ఆ సముద్రంలో అది అంతులేకుండా నీళ్ళను తాగుతూ ఉంటుందని మహాభారతం చెబుతుంది."],
   ["p", "This is the *vaḍavāmukha*, the “mare's mouth” — in Telugu, బడబాగ్ని or బడబానలం. The old poets used it to explain a puzzle: every river on earth pours into the sea, day and night, so why does the sea never overflow? Because, they said, a fire under the waves is always drinking it.", "ఇదే *వడవాముఖం* — “ఆడగుర్రం ముఖం” — తెలుగులో బడబాగ్ని లేదా బడబానలం. ఒక చిక్కు ప్రశ్నకు ప్రాచీన కవులు దీనితో జవాబు చెప్పారు: భూమి మీది ప్రతి నదీ పగలూ రాత్రీ సముద్రంలోకి ప్రవహిస్తూనే ఉంది; మరి సముద్రం ఎందుకు ఎప్పుడూ పొంగి పొర్లదు? ఎందుకంటే, అలల కింద ఒక అగ్ని దాన్ని ఎప్పుడూ తాగుతూనే ఉంటుంది — అన్నారు."],
   ["p", "And so a fire meant to end the world became part of how the world keeps its balance. The anger did not vanish. It was given a place where it does work instead of harm.", "ఇలా లోకాన్ని అంతం చేయాలనుకున్న అగ్ని లోకం తన సమతుల్యతను నిలుపుకునే విధానంలో భాగమైపోయింది. కోపం మాయమవలేదు. హాని బదులు పని చేసే చోటు దానికి దొరికింది."]
  ],
  [
   ["h", "Another Telling — the Harivaṃśa", "మరో కథనం — హరివంశం"],
   ["p", "The Harivaṃśa, the appendix to the Mahābhārata, tells the fire's beginning quite differently. There a sage named Ūrva lived in strict tapas and would not marry. The other sages begged him to continue his line. Instead of taking a wife, he placed his own thigh in the sacred fire and churned it with a blade of darbha grass — and out of his thigh sprang a son of pure flame.", "మహాభారతానికి అనుబంధమైన హరివంశం ఆ అగ్ని ప్రారంభాన్ని పూర్తిగా వేరుగా చెబుతుంది. అక్కడ ఊర్వుడు అనే మహర్షి కఠోర తపస్సులో ఉంటూ పెళ్ళి చేసుకోనన్నాడు. వంశాన్ని కొనసాగించమని ఇతర మునులు వేడుకున్నారు. భార్యను స్వీకరించడానికి బదులు అతను తన తొడను యజ్ఞాగ్నిలో ఉంచి దర్భతో మథించాడు — అతని తొడ నుండి స్వచ్ఛమైన జ్వాలలతో ఒక కుమారుడు పుట్టాడు."],
   ["p", "That fiery child, Aurva, was born hungry — so hungry that he wanted to eat the whole world. {brahma|Brahmā} himself came and gave him a home and a food: “Live in the mare's mouth at the bottom of the sea, and drink the waters. At the end of the age, you and I together will burn up the worlds.” In this telling, the fire under the sea is Aurva himself, waiting.", "జ్వాలామయమైన ఆ బిడ్డ — ఔర్వుడు — ఆకలితో పుట్టాడు; లోకమంతా తినేయాలనేంత ఆకలి. {brahma|బ్రహ్మదేవుడే} వచ్చి అతనికి నివాసమూ ఆహారమూ ఇచ్చాడు: “సముద్రం అడుగున బడబాముఖంలో నివసించు; జలాలను తాగు. యుగాంతంలో నువ్వూ నేనూ కలిసి లోకాలను దహిద్దాం.” ఈ కథనంలో సముద్రం కింది అగ్ని ఔర్వుడే — ఎదురుచూస్తూ."],
   ["p", "The Harivaṃśa adds a darker note: that the asura king {hiranyakashipu|Hiraṇyakaśipu} once won from Ūrva a terrible fire-power, the “Aurva māyā,” which the asuras later turned against the gods in battle. So which is the true beginning — a son's anger, or a father's churned thigh? The books give both. We give both.", "హరివంశం ఇంకో చీకటి విషయం చేరుస్తుంది: అసుర రాజు {hiranyakashipu|హిరణ్యకశిపుడు} ఒకప్పుడు ఊర్వుని నుండి ‘ఔర్వ మాయ’ అనే భయంకరమైన అగ్నిశక్తిని పొందాడని, తర్వాత అసురులు దాన్ని యుద్ధంలో దేవతల మీద ప్రయోగించారని. మరి అసలైన ప్రారంభం ఏది — కొడుకు కోపమా, తండ్రి మథించిన తొడా? గ్రంథాలు రెండూ ఇస్తాయి. మనమూ రెండూ ఇస్తున్నాం."]
  ],
  [
   ["h", "A Story to Cool a Grandson", "మనవణ్ణి చల్లార్చిన కథ"],
   ["p", "Now come back to where the Mahābhārata's telling began: {vasishtha|Vasiṣṭha}, whose hundred sons had been killed, sitting with {parashara|Parāśara}, whose father was one of them. Vasiṣṭha had more right to rage than anyone. He told this story instead.", "ఇప్పుడు మహాభారత కథనం ఎక్కడ మొదలైందో అక్కడికి తిరిగి రండి: తన వంద మంది కుమారులను పోగొట్టుకున్న {vasishtha|వసిష్ఠుడు}, ఆ కుమారుల్లో ఒకరి కొడుకైన {parashara|పరాశరునితో} కూర్చుని ఉన్నాడు. అందరికంటే కోపపడే హక్కు వసిష్ఠునికే ఎక్కువ. బదులుగా ఆయన ఈ కథ చెప్పాడు."],
   ["p", "And it worked — mostly. Parāśara did not destroy the worlds. He did begin a sacrifice to burn the rākṣasas, until Pulastya and other sages persuaded him to stop. Like Aurva, he set his fire down somewhere it could do no harm.", "అది పనిచేసింది — చాలావరకు. పరాశరుడు లోకాలను నాశనం చేయలేదు. రాక్షసులను దహించడానికి ఒక యాగం మాత్రం మొదలుపెట్టాడు; పులస్త్యుడు, ఇతర మునులు నచ్చజెప్పడంతో ఆపేశాడు. ఔర్వునిలాగే అతను కూడా తన అగ్నిని హాని చేయలేని చోట ఉంచేశాడు."],
   ["sglink", "Parāśara's fire against the rākṣasas", "రాక్షసుల మీద పరాశరుని అగ్ని", "prs-3"],
   ["dyk", "🌊", "Telugu poets still use బడబాగ్ని for any fire that water cannot quench — a hunger that is never full, a grief that never cools.", "నీళ్ళు ఆర్పలేని ఏ అగ్నికైనా — ఎప్పటికీ తీరని ఆకలికి, ఎప్పటికీ చల్లారని దుఃఖానికి — తెలుగు కవులు ఇప్పటికీ ‘బడబాగ్ని’ అనే మాట వాడుతారు."],
   ["src", "Mahābhārata, Ādi Parva, Caitraratha section: Aurva casts his fire into the ocean, where it becomes a great horse's head that drinks the waters; Vasiṣṭha's purpose in telling Parāśara. Harivaṃśa: the sage Ūrva, the son born from his churned thigh, Brahmā's gift of the mare's mouth, and the “Aurva māyā” given to Hiraṇyakaśipu.", "మహాభారతం, ఆది పర్వం, చైత్రరథ భాగం: ఔర్వుడు తన అగ్నిని సముద్రంలోకి విడవడం, అది నీళ్ళు తాగే పెద్ద గుర్రపు తలగా మారడం; పరాశరునికి ఈ కథ చెప్పడంలో వసిష్ఠుని ఉద్దేశం. హరివంశం: ఊర్వ మహర్షి, మథించిన తొడ నుండి పుట్టిన కుమారుడు, బ్రహ్మ ఇచ్చిన బడబాముఖం, హిరణ్యకశిపునికి ఇచ్చిన ‘ఔర్వ మాయ’."]
  ]
 ],
 remember: [
  ["{aurva|Aurva}'s anger became the *vaḍavāgni*, the mare's-mouth fire that drinks the sea.", "{aurva|ఔర్వుని} కోపం సముద్రాన్ని తాగే బడబాగ్నిగా మారింది."],
  ["The Harivaṃśa says instead that the sage Ūrva churned his thigh and a fire-son was born, whom {brahma|Brahmā} placed in the sea.", "హరివంశం ప్రకారం ఊర్వ మహర్షి తన తొడను మథించగా అగ్నిమయుడైన కుమారుడు పుట్టాడు; {brahma|బ్రహ్మ} అతన్ని సముద్రంలో ఉంచాడు."],
  ["{vasishtha|Vasiṣṭha} told this story to calm his grieving grandson {parashara|Parāśara}.", "దుఃఖంలో ఉన్న మనవడు {parashara|పరాశరుణ్ణి} చల్లార్చడానికి {vasishtha|వసిష్ఠుడు} ఈ కథ చెప్పాడు."]
 ],
 think: ["The fire under the sea keeps the ocean from overflowing. Can a strong feeling, put in the right place, become useful instead of harmful?", "సముద్రం కింది అగ్ని సముద్రం పొంగకుండా చూస్తుంది. బలమైన భావనను సరైన చోట ఉంచితే అది హానికరం కాకుండా ఉపయోగకరం కాగలదా?"]
},
{
 id: "aur-6", sage: "aurva", n: 6, order: 6606, date: "2026-12-09",
 title: "The Queen at the Pyre", titleTe: "చితి దగ్గర రాణి",
 src: "Viṣṇu Purāṇa 4.3 · Bhāgavata 9.8 · Vālmīki Rāmāyaṇa",
 who: ["aurva", "bahu", "talajanghas", "sagara", "cyavana", "asita", "kalindi"],
 pages: [
  [
   ["p", "The second half of Aurva's life is told in the Purāṇas, and it begins with a different kind of fire. The rage is gone. {aurva|Aurva} is now an old sage with a hermitage in the forest, and the Viṣṇu Purāṇa and the Bhāgavata remember him for one great act of mercy.", "ఔర్వుని జీవితంలోని రెండో భాగం పురాణాల్లో ఉంది; అది వేరే రకమైన అగ్నితో మొదలవుతుంది. ఆగ్రహం పోయింది. {aurva|ఔర్వుడు} ఇప్పుడు అడవిలో ఆశ్రమం ఉన్న వృద్ధ మహర్షి. ఒక గొప్ప కరుణా కార్యం కోసం విష్ణు పురాణం, భాగవతం ఆయనను గుర్తుంచుకుంటాయి."],
   ["p", "In Ayodhyā there ruled a king of the Ikṣvāku line named {bahu|Bāhu}, son of Vṛka. His enemies rose against him: the Haihayas and the {talajanghas|Tālajaṅghas}, with allies the Purāṇas name as Śakas, Yavanas, Kāmbojas, Pāradas and Pahlavas. They drove him from his throne. Bāhu fled to the forest with his queens.", "అయోధ్యలో ఇక్ష్వాకు వంశానికి చెందిన {bahu|బాహుడు} అనే రాజు — వృకుని కుమారుడు — పాలించేవాడు. అతని శత్రువులు అతని మీద లేచారు: హైహయులు, {talajanghas|తాలజంఘులు}; వారితో పాటు పురాణాలు శకులు, యవనులు, కాంభోజులు, పారదులు, పహ్లవులు అని పేర్కొనే మిత్రులు. వారు అతన్ని సింహాసనం నుండి తరిమేశారు. బాహుడు తన రాణులతో అడవికి పారిపోయాడు."],
   ["dyk", "🔗", "The Purāṇas trace the Tālajaṅghas to the line of Kārtavīrya Arjuna — the Haihaya house whose ancestors had killed the Bhṛgus. Without knowing it, the exiled king had come to rest at the door of the one family with the oldest quarrel against his enemies.", "తాలజంఘులు కార్తవీర్యార్జునుని వంశం నుండి వచ్చినవారని పురాణాలు చెబుతాయి — భృగువులను చంపినవారి వారసులైన హైహయ వంశం. తెలియకుండానే, ప్రవాసంలో ఉన్న ఆ రాజు తన శత్రువులతో అత్యంత పాత వైరం ఉన్న వంశం గుమ్మం దగ్గరికే చేరుకున్నాడు."]
  ],
  [
   ["h", "Poison in the Womb", "గర్భంలో విషం"],
   ["p", "One of Bāhu's queens was carrying a child. Out of jealousy, a co-wife had secretly given her poison (*gara*) to destroy the baby. The poison did not kill the child, but it held him back: the Viṣṇu Purāṇa says he stayed in his mother's womb for seven years.", "బాహుని రాణుల్లో ఒకామె గర్భవతి. అసూయతో ఒక సవతి బిడ్డను చంపడానికి ఆమెకు రహస్యంగా విషం (*గరం*) ఇచ్చింది. ఆ విషం బిడ్డను చంపలేదు కానీ ఆపి ఉంచింది: అతను ఏడు సంవత్సరాలు తల్లి గర్భంలోనే ఉండిపోయాడని విష్ణు పురాణం చెబుతుంది."],
   ["p", "Old and defeated, King Bāhu died in the forest, close to Aurva's hermitage. His queen, grieving, built a funeral pyre and prepared to climb onto it beside her husband's body.", "వృద్ధుడై, ఓడిపోయిన బాహు మహారాజు ఔర్వుని ఆశ్రమానికి దగ్గరలో అడవిలో మరణించాడు. దుఃఖంలో ఉన్న ఆయన రాణి చితి పేర్చి, భర్త శరీరం పక్కనే దాని మీదికి ఎక్కడానికి సిద్ధపడింది."]
  ],
  [
   ["h", "“Stop — There Is a King in Your Womb”", "“ఆగు — నీ గర్భంలో ఒక రాజు ఉన్నాడు”"],
   ["p", "Aurva came out of his hermitage and stopped her. The Bhāgavata says he knew she was carrying a child. “Do not do this,” he told her. “In your womb is a great king, who will rule the whole earth, perform great sacrifices and destroy his enemies. You must not throw away his life with your own.”", "ఔర్వుడు ఆశ్రమం నుండి బయటకు వచ్చి ఆమెను ఆపాడు. ఆమె గర్భవతి అని ఆయనకు తెలుసని భాగవతం చెబుతుంది. “ఇలా చేయకు,” అని ఆమెతో అన్నాడు. “నీ గర్భంలో ఒక మహారాజు ఉన్నాడు; అతను భూమండలమంతా పాలిస్తాడు, మహాయజ్ఞాలు చేస్తాడు, శత్రువులను నాశనం చేస్తాడు. నీ ప్రాణంతో పాటు అతని ప్రాణాన్నీ పారేయకూడదు.”"],
   ["p", "She listened. She lived. Aurva took her into his hermitage, and in time the child was born — and born with the poison still in him, which did him no harm. Aurva performed the birth rites himself and named him for it: *sa-gara*, “with poison” — {sagara|Sagara}.", "ఆమె విన్నది. బతికింది. ఔర్వుడు ఆమెను తన ఆశ్రమంలోకి తీసుకున్నాడు; కాలక్రమాన బిడ్డ పుట్టాడు — ఆ విషంతో సహా పుట్టాడు, అది అతనికి ఏ హానీ చేయలేదు. ఔర్వుడే జాతకర్మలు జరిపి దానికి తగిన పేరు పెట్టాడు: *స-గర*, “విషంతో కూడినవాడు” — {sagara|సగరుడు}."],
   ["p", "Think of who this is. Once, an unborn Bhṛgu child had been hunted with his mother, and only her courage saved him. Now that same child, grown old, stood between another mother and the fire, and saved another unborn child. The boy who was saved became the man who saves.", "ఈయన ఎవరో ఆలోచించండి. ఒకప్పుడు పుట్టని ఒక భృగువంశపు బిడ్డను అతని తల్లితో సహా వేటాడారు; ఆమె ధైర్యమే అతన్ని కాపాడింది. ఇప్పుడు అదే బిడ్డ, వృద్ధుడై, మరో తల్లికీ అగ్నికీ మధ్య నిలబడి, మరో పుట్టని బిడ్డను కాపాడాడు. కాపాడబడిన బాలుడే కాపాడే మనిషి అయ్యాడు."],
   ["h", "The Rāmāyaṇa's Version", "రామాయణ కథనం"],
   ["p", "The Vālmīki Rāmāyaṇa tells Sagara's birth with other names. There the exiled king is {asita|Asita}, the poisoned queen is {kalindi|Kālindī}, and the Bhārgava sage who blesses her on the Himālaya is {cyavana|Cyavana} — who, in the Mahābhārata's family lists, is Aurva's own father. Either way, it is a sage of the Bhṛgu family who stands over Sagara's cradle.", "వాల్మీకి రామాయణం సగరుని జననాన్ని వేరే పేర్లతో చెబుతుంది. అక్కడ ప్రవాసంలో ఉన్న రాజు {asita|అసితుడు}, విషం తాగిన రాణి {kalindi|కాళింది}, ఆమెను హిమాలయంలో ఆశీర్వదించిన భార్గవ మహర్షి {cyavana|చ్యవనుడు} — మహాభారత వంశ జాబితాల ప్రకారం ఔర్వుని తండ్రే. ఏ కథనమైనా సగరుని ఊయల దగ్గర నిలబడింది భృగువంశపు మహర్షే."],
   ["sglink", "Cyavana blesses Kālindī", "చ్యవనుడు కాళిందిని ఆశీర్వదించడం", "cy-8"],
   ["src", "Viṣṇu Purāṇa, Book 4, chapter 3: Bāhu's defeat by the Haihayas and Tālajaṅghas, his death near Aurva's hermitage, the co-wife's poison and the seven years, Aurva stopping the queen, Sagara's birth and naming. Bhāgavata Purāṇa 9.8 (the same, with the name Bāhuka). Vālmīki Rāmāyaṇa, Bāla and Ayodhyā Kāṇḍas (Asita, Kālindī and Cyavana).", "విష్ణు పురాణం, నాలుగో అంశం, మూడో అధ్యాయం: హైహయులు, తాలజంఘుల చేతిలో బాహుని ఓటమి, ఔర్వుని ఆశ్రమం దగ్గర అతని మరణం, సవతి ఇచ్చిన విషం, ఏడు సంవత్సరాలు, ఔర్వుడు రాణిని ఆపడం, సగరుని జననం, నామకరణం. భాగవత పురాణం 9.8 (బాహుకుడు అనే పేరుతో ఇదే కథ). వాల్మీకి రామాయణం, బాల, అయోధ్య కాండలు (అసితుడు, కాళింది, చ్యవనుడు)."]
  ]
 ],
 remember: [
  ["King {bahu|Bāhu} of Ayodhyā, driven out by the Haihayas, died near {aurva|Aurva}'s hermitage.", "హైహయులు తరిమేసిన అయోధ్య రాజు {bahu|బాహుడు} {aurva|ఔర్వుని} ఆశ్రమం దగ్గర మరణించాడు."],
  ["Aurva stopped the pregnant queen from entering the pyre.", "గర్భవతి అయిన రాణి చితి ఎక్కకుండా ఔర్వుడు ఆపాడు."],
  ["Her son was born with the poison a co-wife had given — so he was named {sagara|Sagara}, “with poison.”", "సవతి ఇచ్చిన విషంతో సహా ఆమె కుమారుడు పుట్టాడు — అందుకే {sagara|సగరుడు}, “విషంతో కూడినవాడు” అని పేరు."]
 ],
 think: ["Aurva had once been the unborn child in danger. How might remembering your own hard times make you kinder to someone in the same trouble?", "ఒకప్పుడు ప్రమాదంలో ఉన్న పుట్టని బిడ్డ ఔర్వుడే. మన కష్టకాలాన్ని గుర్తుంచుకోవడం అదే కష్టంలో ఉన్నవారి పట్ల మనల్ని ఎలా దయగలవారిగా చేస్తుంది?"]
},
{
 id: "aur-7", sage: "aurva", n: 7, order: 6607, date: "2026-12-09",
 title: "Teacher of the Boy in the Forest", titleTe: "అడవిలో బాలుని గురువు",
 src: "Viṣṇu Purāṇa 4.3 · Bhāgavata 9.8",
 who: ["aurva", "sagara", "talajanghas", "vasishtha", "vishnu"],
 pages: [
  [
   ["p", "{sagara|Sagara} grew up in {aurva|Aurva}'s hermitage, among deer and sacred fires. The old sage became father, grandfather and guru to him all at once. When the time came, Aurva gave him the sacred thread and taught him the Vedas and the śāstras.", "{sagara|సగరుడు} {aurva|ఔర్వుని} ఆశ్రమంలో లేళ్ళ మధ్య, యజ్ఞాగ్నుల మధ్య పెరిగాడు. ఆ వృద్ధ మహర్షి అతనికి తండ్రి, తాత, గురువు — అన్నీ ఒకేసారి అయ్యాడు. సమయం రాగానే ఔర్వుడు అతనికి ఉపనయనం చేసి వేదాలూ శాస్త్రాలూ నేర్పాడు."],
   ["p", "And he taught him something only a Bhārgava could. The Viṣṇu Purāṇa says Aurva gave the boy the *āgneya astra* — the fire weapon of the Bhṛgus. The fire that had once been meant for the whole world was now placed, in a small and lawful form, into the hands of one young king.", "భార్గవుడు మాత్రమే నేర్పగలిగేది కూడా నేర్పాడు. ఔర్వుడు ఆ బాలునికి *ఆగ్నేయాస్త్రం* — భృగువుల అగ్ని అస్త్రం — ఇచ్చాడని విష్ణు పురాణం చెబుతుంది. ఒకప్పుడు లోకమంతటి కోసం ఉద్దేశించిన అగ్ని ఇప్పుడు చిన్నదైన, ధర్మబద్ధమైన రూపంలో ఒక యువ రాజు చేతుల్లోకి వచ్చింది."]
  ],
  [
   ["h", "“Why Do We Live in the Forest?”", "“మనం అడవిలో ఎందుకున్నాం?”"],
   ["p", "One day the boy asked his mother, “Mother, why do we live here in the forest? Where is my father? Who are we?” She told him everything: the kingdom of Ayodhyā, the enemies who took it, his father's death, and the old sage who had pulled her back from the pyre.", "ఒక రోజు ఆ బాలుడు తల్లిని అడిగాడు: “అమ్మా, మనం ఈ అడవిలో ఎందుకుంటున్నాం? మా నాన్న ఎక్కడ? మనం ఎవరం?” ఆమె అంతా చెప్పింది: అయోధ్య రాజ్యం, దాన్ని లాక్కున్న శత్రువులు, అతని తండ్రి మరణం, తనను చితి నుండి వెనక్కి లాగిన ఆ వృద్ధ మహర్షి."],
   ["p", "Sagara's face hardened. He vowed to win back his father's kingdom. Aurva did not try to talk him out of it, as the Bhārgava fathers had once talked Aurva out of his vow. This was different: not rage against the whole world, but a rightful king's duty to take back what had been seized and to protect his people.", "సగరుని ముఖం గంభీరమైంది. తన తండ్రి రాజ్యాన్ని తిరిగి గెలుచుకుంటానని ప్రతిజ్ఞ చేశాడు. ఒకప్పుడు భార్గవ పితరులు ఔర్వుని ప్రతిజ్ఞను మాన్పించినట్టు, ఔర్వుడు దీన్ని మాన్పించడానికి ప్రయత్నించలేదు. ఇది వేరు: లోకమంతటి మీదా ఆగ్రహం కాదు; లాక్కున్నదాన్ని తిరిగి తీసుకొని తన ప్రజలను కాపాడడం న్యాయమైన రాజు కర్తవ్యం."]
  ],
  [
   ["h", "The Conquest — and Vasiṣṭha's Mercy", "విజయం — వసిష్ఠుని కరుణ"],
   ["p", "With the weapons Aurva had given him, Sagara marched out and defeated the Haihayas and the {talajanghas|Tālajaṅghas}. He was about to destroy their allies too — the Śakas, Yavanas, Kāmbojas, Pāradas and Pahlavas — when they ran in terror to {vasishtha|Vasiṣṭha}, the family guru of the Ikṣvākus, and threw themselves on his mercy.", "ఔర్వుడు ఇచ్చిన అస్త్రాలతో సగరుడు దండెత్తి హైహయులనూ {talajanghas|తాలజంఘులనూ} ఓడించాడు. వారి మిత్రులైన శకులు, యవనులు, కాంభోజులు, పారదులు, పహ్లవులను కూడా నాశనం చేయబోతుండగా, వారు భయంతో ఇక్ష్వాకుల కులగురువైన {vasishtha|వసిష్ఠుని} దగ్గరకు పరుగెత్తి ఆయన పాదాల మీద పడ్డారు."],
   ["p", "Vasiṣṭha stopped Sagara: “They are as good as dead already. Do not kill them.” Sagara obeyed his guru. Instead, the Viṣṇu Purāṇa says, he made each people wear a mark of their defeat — the Yavanas their heads shaved, the Śakas half their heads, the Pāradas their hair long, the Pahlavas beards — and set them outside the Vedic rites. Old books record such things plainly; we tell them plainly too.", "వసిష్ఠుడు సగరుణ్ణి ఆపాడు: “వీళ్ళు ఇప్పటికే చచ్చినవాళ్ళతో సమానం. వీళ్ళను చంపకు.” సగరుడు గురువు మాట విన్నాడు. బదులుగా, విష్ణు పురాణం చెబుతుంది, ప్రతి జాతి మీదా ఓటమి గుర్తును పెట్టాడు — యవనులకు తల పూర్తిగా గొరిగించడం, శకులకు సగం తల, పారదులకు పొడవాటి జుట్టు, పహ్లవులకు గడ్డాలు — వారిని వైదిక కర్మలకు బయట ఉంచాడు. ప్రాచీన గ్రంథాలు ఇలాంటి విషయాలను సూటిగా నమోదు చేస్తాయి; మనమూ సూటిగానే చెబుతున్నాం."],
   ["p", "Sagara returned to Ayodhyā as king. The Bhāgavata adds that he then worshipped {vishnu|Viṣṇu} with great horse sacrifices, following the discipline Aurva had taught him. And so, at last, the long quarrel between the Bhārgavas and the Haihaya house was settled — not by a sage burning the world, but by a sage's pupil ruling it justly.", "సగరుడు రాజుగా అయోధ్యకు తిరిగి వచ్చాడు. తర్వాత ఔర్వుడు నేర్పిన యోగమార్గాన్ని అనుసరిస్తూ అశ్వమేధ యాగాలతో {vishnu|విష్ణువును} ఆరాధించాడని భాగవతం చేరుస్తుంది. ఇలా చివరికి భార్గవులకూ హైహయ వంశానికీ మధ్య ఉన్న పాత వైరం తీరిపోయింది — లోకాన్ని తగలబెట్టిన మహర్షి వల్ల కాదు; లోకాన్ని న్యాయంగా పాలించిన మహర్షి శిష్యుని వల్ల."],
   ["src", "Viṣṇu Purāṇa, Book 4, chapter 3: Aurva's teaching of Sagara and gift of the Bhārgava fire weapon; Sagara's question to his mother; his defeat of the Haihayas and Tālajaṅghas; Vasiṣṭha sparing the Śakas, Yavanas and others, and the marks laid on them. Bhāgavata Purāṇa 9.8: Sagara's horse sacrifices made by the discipline Aurva taught.", "విష్ణు పురాణం, నాలుగో అంశం, మూడో అధ్యాయం: ఔర్వుడు సగరునికి విద్య నేర్పి భార్గవ ఆగ్నేయాస్త్రం ఇవ్వడం; సగరుడు తల్లిని అడిగిన ప్రశ్న; హైహయులు, తాలజంఘులపై అతని విజయం; వసిష్ఠుడు శకులు, యవనులు మొదలైనవారిని కాపాడడం, వారి మీద పెట్టిన గుర్తులు. భాగవత పురాణం 9.8: ఔర్వుడు నేర్పిన మార్గంలో సగరుని అశ్వమేధాలు."]
  ]
 ],
 remember: [
  ["{aurva|Aurva} raised {sagara|Sagara}, taught him the Vedas, and gave him the fire weapon of the Bhṛgus.", "{aurva|ఔర్వుడు} {sagara|సగరుణ్ణి} పెంచి, వేదాలు నేర్పి, భృగువుల ఆగ్నేయాస్త్రం ఇచ్చాడు."],
  ["Sagara won back Ayodhyā by defeating the Haihayas and {talajanghas|Tālajaṅghas}.", "హైహయులనూ {talajanghas|తాలజంఘులనూ} ఓడించి సగరుడు అయోధ్యను తిరిగి గెలుచుకున్నాడు."],
  ["{vasishtha|Vasiṣṭha} persuaded him to spare the peoples who fled for refuge.", "శరణు కోరి వచ్చిన జాతులను విడిచిపెట్టమని {vasishtha|వసిష్ఠుడు} అతనికి నచ్చజెప్పాడు."]
 ],
 think: ["Aurva stopped his own vow of revenge, but did not stop Sagara's vow to win back his kingdom. What is the difference between the two?", "ఔర్వుడు తన ప్రతీకార ప్రతిజ్ఞను ఆపుకున్నాడు, కానీ రాజ్యాన్ని తిరిగి గెలుస్తానన్న సగరుని ప్రతిజ్ఞను ఆపలేదు. ఆ రెండింటి మధ్య తేడా ఏమిటి?"]
},
{
 id: "aur-8", sage: "aurva", n: 8, order: 6608, date: "2026-12-09",
 title: "Two Queens and One Boon", titleTe: "ఇద్దరు రాణులు, ఒక వరం",
 src: "Viṣṇu Purāṇa 4.4 · Vālmīki Rāmāyaṇa, Bāla · Mahābhārata, Āraṇyaka",
 who: ["aurva", "sagara", "keshini", "sumati", "asamanja", "anshuman", "kapila", "bhrigu", "shiva"],
 pages: [
  [
   ["p", "{sagara|Sagara} married two queens: {keshini|Keśinī}, a princess of Vidarbha, and {sumati|Sumati}, whom the Viṣṇu Purāṇa calls a daughter of Kaśyapa. For a long time neither had a child. So, the Viṣṇu Purāṇa says, the two queens went to the king's old guru, {aurva|Aurva}, and served him with devotion, asking for sons.", "{sagara|సగరుడు} ఇద్దరు రాణులను పెళ్ళాడాడు: విదర్భ రాకుమార్తె {keshini|కేశిని}, విష్ణు పురాణం కశ్యపుని కుమార్తె అని చెప్పే {sumati|సుమతి}. చాలా కాలం ఇద్దరికీ సంతానం కలగలేదు. అందుకే, విష్ణు పురాణం చెబుతుంది, ఆ ఇద్దరు రాణులు రాజుగారి వృద్ధ గురువైన {aurva|ఔర్వుని} దగ్గరకు వెళ్ళి భక్తితో సేవించి కుమారులను కోరారు."],
   ["p", "Aurva was pleased, and he gave them a boon — but a boon with a choice inside it. “One of you will bear a single son, who will carry on the family line. The other will bear sixty thousand sons. Let each of you choose which she wants.”", "ఔర్వుడు సంతోషించి వారికి వరం ఇచ్చాడు — కానీ అందులో ఒక ఎంపిక ఉన్న వరం. “మీలో ఒకరికి ఒక్కడే కుమారుడు పుడతాడు; అతను వంశాన్ని కొనసాగిస్తాడు. మరొకరికి అరవై వేల మంది కుమారులు పుడతారు. ఎవరికి ఏది కావాలో మీరే ఎంచుకోండి.”"],
   ["p", "Keśinī chose the one son. Sumati chose the sixty thousand.", "కేశిని ఒక్క కుమారుణ్ణి ఎంచుకుంది. సుమతి అరవై వేల మందిని ఎంచుకుంది."]
  ],
  [
   ["h", "What Came of the Choice", "ఆ ఎంపిక ఫలితం"],
   ["p", "Keśinī's son was {asamanja|Asamañja}, who grew up cruel and was banished — but his son {anshuman|Aṃśumān} became the good prince through whom the line went on, down to Bhagīratha and, much later, to Rāma. Sumati bore a gourd full of seeds; kept in jars of ghee, they grew into sixty thousand princes.", "కేశిని కుమారుడు {asamanja|అసమంజుడు}; క్రూరుడిగా పెరిగి రాజ్యం నుండి వెళ్ళగొట్టబడ్డాడు — కానీ అతని కుమారుడు {anshuman|అంశుమంతుడు} మంచి రాకుమారుడయ్యాడు; అతని ద్వారానే వంశం భగీరథుని వరకు, చాలా తర్వాత శ్రీరాముని వరకు సాగింది. సుమతికి గింజలతో నిండిన ఒక సొరకాయ పుట్టింది; నేతి కుండల్లో ఉంచగా అవి అరవై వేల మంది రాకుమారులుగా పెరిగారు."],
   ["p", "Those sixty thousand went looking for their father's sacrificial horse, tore up the earth, insulted the sage {kapila|Kapila} — and were burned to ashes. Many hands, but no wisdom. The single son's line lasted; the sixty thousand were gone in a moment. It is hard not to think that Aurva, who offered the choice, knew exactly what he was offering.", "ఆ అరవై వేల మంది తండ్రి యజ్ఞాశ్వం కోసం వెతుకుతూ భూమిని తవ్వేశారు, {kapila|కపిల} మహర్షిని అవమానించారు — బూడిదైపోయారు. చేతులు ఎన్నో, వివేకం లేదు. ఒక్క కుమారుని వంశం నిలిచింది; అరవై వేల మంది క్షణంలో పోయారు. ఆ ఎంపికను ఇచ్చిన ఔర్వునికి తాను ఏమిస్తున్నాడో సరిగ్గా తెలుసేమో అనిపించకుండా ఉండదు."],
   ["sglink", "Sagara's sixty thousand sons and Kapila", "సగరుని అరవై వేల మంది కుమారులు, కపిలుడు", "kp-6"],
   ["link", "Sagara's Sons and Bhagīratha's Gaṅgā", "సగర పుత్రులు, భగీరథుని గంగ", "bala-9"]
  ],
  [
   ["h", "Who Gave the Boon?", "వరం ఇచ్చింది ఎవరు?"],
   ["p", "Here the books disagree, and it is worth seeing how. The Viṣṇu Purāṇa says the boon came from Aurva. The Vālmīki Rāmāyaṇa tells the same choice — one son or sixty thousand — but says Sagara and his queens did tapas for a hundred years on a Himālayan slope called Bhṛguprasravaṇa, and the boon was given by the sage {bhrigu|Bhṛgu} himself. The Mahābhārata, in the tīrtha tales Lomaśa tells the Pāṇḍavas, gives the queens other names and says the boon came from {shiva|Śiva} on Kailāsa.", "ఇక్కడ గ్రంథాలు భిన్నంగా చెబుతాయి; ఎలాగో చూడదగ్గది. వరం ఔర్వుని నుండి వచ్చిందని విష్ణు పురాణం చెబుతుంది. వాల్మీకి రామాయణం ఇదే ఎంపికను — ఒక్క కుమారుడా, అరవై వేల మందా — చెబుతుంది; కానీ సగరుడూ రాణులూ భృగుప్రస్రవణం అనే హిమాలయ ప్రాంతంలో వంద సంవత్సరాలు తపస్సు చేశారని, {bhrigu|భృగు} మహర్షే వరం ఇచ్చాడని అంటుంది. మహాభారతం — లోమశుడు పాండవులకు చెప్పిన తీర్థ కథల్లో — రాణులకు వేరే పేర్లు ఇచ్చి, కైలాసంలో {shiva|శివుడు} వరం ఇచ్చాడని చెబుతుంది."],
   ["p", "So the boon-giver is the founder of the Bhṛgu family, or his descendant Aurva, or Śiva. Two of the three are Bhārgavas — and in every telling, the same strange gift is offered: choose between one good heir and a crowd.", "అంటే వరం ఇచ్చింది భృగు వంశ స్థాపకుడా, అతని సంతతివాడైన ఔర్వుడా, లేక శివుడా. ముగ్గురిలో ఇద్దరు భార్గవులు — ఏ కథనంలోనైనా అదే విచిత్రమైన కానుక: ఒక్క మంచి వారసుడా, ఒక గుంపా — ఎంచుకోండి."],
   ["src", "Viṣṇu Purāṇa, Book 4, chapter 4: Keśinī and Sumati serve Aurva, who offers one son or sixty thousand; Asamañja, Aṃśumān and the sixty thousand. Vālmīki Rāmāyaṇa, Bāla Kāṇḍa (Sagara's tapas at Bhṛguprasravaṇa and Bhṛgu's boon). Mahābhārata, Āraṇyaka Parva, Lomaśa's tīrtha tales (Śiva's boon).", "విష్ణు పురాణం, నాలుగో అంశం, నాలుగో అధ్యాయం: కేశిని, సుమతి ఔర్వుణ్ణి సేవించడం, ఒక్క కుమారుడా అరవై వేల మందా అన్న వరం; అసమంజుడు, అంశుమంతుడు, అరవై వేల మంది. వాల్మీకి రామాయణం, బాల కాండ (భృగుప్రస్రవణంలో సగరుని తపస్సు, భృగువు వరం). మహాభారతం, ఆరణ్యక పర్వం, లోమశుని తీర్థ కథలు (శివుని వరం)."]
  ]
 ],
 remember: [
  ["{sagara|Sagara}'s queens {keshini|Keśinī} and {sumati|Sumati} asked {aurva|Aurva} for sons.", "సగరుని రాణులు {keshini|కేశిని}, {sumati|సుమతి} {aurva|ఔర్వుణ్ణి} కుమారుల కోసం వేడుకున్నారు."],
  ["Keśinī chose one son who would continue the line; Sumati chose sixty thousand.", "వంశాన్ని కొనసాగించే ఒక్క కుమారుణ్ణి కేశిని, అరవై వేల మందిని సుమతి ఎంచుకున్నారు."],
  ["The Rāmāyaṇa says the boon came from {bhrigu|Bhṛgu}; the Mahābhārata, from {shiva|Śiva}.", "రామాయణం ప్రకారం వరం {bhrigu|భృగువు} ఇచ్చాడు; మహాభారతం ప్రకారం {shiva|శివుడు}."]
 ],
 think: ["If you were offered one wise child or sixty thousand, which would you choose? What makes a family truly strong?", "ఒక్క వివేకవంతుడైన బిడ్డా, అరవై వేల మందా — మీకు ఇస్తే ఏది ఎంచుకుంటారు? కుటుంబాన్ని నిజంగా బలంగా చేసేది ఏమిటి?"]
},
{
 id: "aur-9", sage: "aurva", n: 9, order: 6609, date: "2026-12-09",
 title: "“How Is Viṣṇu Pleased?”", titleTe: "“విష్ణువు ఎలా ప్రసన్నుడవుతాడు?”",
 src: "Viṣṇu Purāṇa 3.8–3.12",
 who: ["aurva", "sagara", "parashara", "maitreya", "vishnu"],
 pages: [
  [
   ["p", "Aurva's greatest teaching comes to us by a long road. In the Viṣṇu Purāṇa, the sage {maitreya|Maitreya} asks {parashara|Parāśara}: “How should a person worship {vishnu|Viṣṇu}? What pleases him?” Parāśara answers: “King {sagara|Sagara} once asked {aurva|Aurva} that very question. I will tell you what Aurva told him.” And for several chapters, the voice we hear is Aurva's.", "ఔర్వుని గొప్ప ఉపదేశం మనకు ఒక పొడవైన దారిలో చేరుతుంది. విష్ణు పురాణంలో {maitreya|మైత్రేయుడు} {parashara|పరాశరుణ్ణి} అడుగుతాడు: “మనిషి {vishnu|విష్ణువును} ఎలా ఆరాధించాలి? ఆయనకు ఏది ప్రీతి?” పరాశరుడు జవాబిస్తాడు: “ఒకప్పుడు {sagara|సగర} మహారాజు {aurva|ఔర్వుణ్ణి} సరిగ్గా ఇదే ప్రశ్న అడిగాడు. ఔర్వుడు అతనికి ఏం చెప్పాడో నీకు చెబుతాను.” తర్వాతి కొన్ని అధ్యాయాల పాటు మనం వినేది ఔర్వుని స్వరమే."],
   ["p", "Notice the circle. Parāśara is the angry grandson whom Vasiṣṭha calmed with Aurva's story. Now, grown wise, he passes on Aurva's teaching. The fire that once nearly burned the worlds ends up as a lamp handed from teacher to pupil.", "ఈ వృత్తాన్ని గమనించండి. వసిష్ఠుడు ఔర్వుని కథతో శాంతింపజేసిన కోపిష్ఠి మనవడే పరాశరుడు. ఇప్పుడు జ్ఞానియై, ఆయనే ఔర్వుని ఉపదేశాన్ని అందిస్తున్నాడు. ఒకప్పుడు లోకాలను దాదాపు కాల్చేసిన అగ్ని చివరికి గురువు నుండి శిష్యునికి అందించే దీపమైంది."],
   ["sglink", "Parāśara teaches Maitreya", "పరాశరుడు మైత్రేయునికి బోధించడం", "prs-8"]
  ],
  [
   ["h", "No Other Road", "వేరే దారి లేదు"],
   ["p", "Aurva's answer begins with a verse that is still quoted wherever the Viṣṇu Purāṇa is read:", "విష్ణు పురాణం చదివే ప్రతిచోటా ఇప్పటికీ ఉదహరించే ఒక శ్లోకంతో ఔర్వుని జవాబు మొదలవుతుంది:"],
   ["sloka", ["వర్ణాశ్రమాచారవతా పురుషేణ పరః పుమాన్ ।", "విష్ణురారాధ్యతే పంథా నాన్యత్తత్తోషకారణమ్ ॥"], ["varṇāśramācāravatā puruṣeṇa paraḥ pumān |", "viṣṇur ārādhyate panthā nānyat tat-toṣa-kāraṇam ||"], "“The Supreme Person, Viṣṇu, is worshipped by one who lives by the conduct of his station and stage of life. There is no other way to please him.” (Viṣṇu Purāṇa 3.8)", "“తన వర్ణ, ఆశ్రమాలకు తగిన ఆచారంతో జీవించే మనిషి పరమపురుషుడైన విష్ణువును ఆరాధిస్తాడు. ఆయనను సంతోషపెట్టడానికి వేరే దారి లేదు.” (విష్ణు పురాణం 3.8)"],
   ["p", "In plain words: the way to please God is not a special ritual set apart from life. It is doing your own work, in your own place in life, honestly and well. A farmer pleases Viṣṇu by farming rightly, a student by studying, a parent by raising children, a king by ruling justly.", "సులభమైన మాటల్లో: దేవుణ్ణి సంతోషపెట్టే దారి జీవితానికి దూరంగా ఉండే ప్రత్యేక కర్మ కాదు. జీవితంలో నీకున్న స్థానంలో నీ పనిని నిజాయితీగా, బాగా చేయడమే. రైతు సరిగ్గా వ్యవసాయం చేసి, విద్యార్థి చదువుకుని, తల్లిదండ్రులు పిల్లలను పెంచి, రాజు న్యాయంగా పాలించి విష్ణువును సంతోషపెడతారు."]
  ],
  [
   ["h", "What Such a Person Looks Like", "అలాంటి మనిషి ఎలా ఉంటాడు"],
   ["p", "Aurva goes on to describe the person who pleases Viṣṇu. He does not speak ill of others or tell lies. He does not covet another's wealth or another's wife. He harms no living creature. He serves the gods, his teachers and the elders. He wishes good to all beings as he wishes it to himself and his own children.", "విష్ణువుకు ప్రీతిపాత్రుడైన మనిషిని ఔర్వుడు ఇంకా వర్ణిస్తాడు. అతను ఇతరులను నిందించడు, అబద్ధాలు ఆడడు. పరుల ధనాన్నీ పరస్త్రీనీ ఆశించడు. ఏ ప్రాణికీ హాని చేయడు. దేవతలనూ గురువులనూ పెద్దలనూ సేవిస్తాడు. తనకూ తన పిల్లలకూ మంచి కోరుకున్నట్టే సర్వ ప్రాణులకూ మంచి కోరుకుంటాడు."],
   ["p", "Then he walks Sagara through the duties of the four varṇas and the four stages of life — student, householder, forest-dweller and renunciant — and the rites of a life, from a child's naming to marriage. He spends the most time on the householder, because, he says, the householder supports all the others: students, hermits, guests, animals and birds all live on what the householder shares.", "తర్వాత నాలుగు వర్ణాల ధర్మాలనూ, జీవితంలోని నాలుగు ఆశ్రమాలనూ — బ్రహ్మచర్యం, గృహస్థం, వానప్రస్థం, సన్యాసం — బిడ్డ నామకరణం నుండి వివాహం వరకు జీవితంలోని సంస్కారాలనూ సగరునికి వివరిస్తాడు. గృహస్థుని గురించి ఎక్కువ సేపు చెబుతాడు; ఎందుకంటే, ఆయన అంటాడు, మిగతా అందరినీ పోషించేది గృహస్థుడే: విద్యార్థులు, తపస్వులు, అతిథులు, పశువులు, పక్షులు — అందరూ గృహస్థుడు పంచుకునేదానితోనే బతుకుతారు."],
   ["h", "The Guest at the Door", "గుమ్మం దగ్గర అతిథి"],
   ["p", "Among his rules for daily life, one stands out. A guest who comes to the door — even a stranger, even at an awkward hour — must be welcomed with a seat, water and food, and not asked about his family or his learning before he is fed. A guest turned away disappointed, Aurva warns, takes the householder's merit with him and leaves his own faults behind.", "రోజువారీ జీవితానికి ఆయన చెప్పిన నియమాల్లో ఒకటి ప్రత్యేకంగా నిలుస్తుంది. గుమ్మానికి వచ్చిన అతిథిని — అపరిచితుడైనా, అననుకూల సమయమైనా — ఆసనం, నీళ్ళు, భోజనంతో ఆదరించాలి; భోజనం పెట్టకముందే అతని వంశం గురించో చదువు గురించో అడగకూడదు. నిరాశతో వెనుదిరిగిన అతిథి గృహస్థుని పుణ్యాన్ని తనతో తీసుకుపోయి తన పాపాలను అక్కడ వదిలిపోతాడని ఔర్వుడు హెచ్చరిస్తాడు."],
   ["dyk", "🍚", "The old Telugu habit of asking a visitor “అన్నం తిన్నారా?” before anything else is this very teaching, alive in everyday speech.", "ఇంటికి ఎవరు వచ్చినా అన్నిటికంటే ముందు “అన్నం తిన్నారా?” అని అడిగే తెలుగు అలవాటు ఇదే ఉపదేశం — రోజువారీ మాటల్లో బతికే ఉంది."],
   ["src", "Viṣṇu Purāṇa, Book 3, chapters 8–12: Maitreya's question; Parāśara reports Aurva's teaching to Sagara — worship of Viṣṇu through the conduct of one's station; the marks of such a person; duties of the varṇas and āśramas; life-rites; the householder's daily conduct and the honouring of guests.", "విష్ణు పురాణం, మూడో అంశం, 8–12 అధ్యాయాలు: మైత్రేయుని ప్రశ్న; ఔర్వుడు సగరునికి చేసిన ఉపదేశాన్ని పరాశరుడు చెప్పడం — స్వధర్మాచరణ ద్వారా విష్ణు ఆరాధన; అలాంటి మనిషి లక్షణాలు; వర్ణాశ్రమ ధర్మాలు; సంస్కారాలు; గృహస్థుని దినచర్య, అతిథి సత్కారం."]
  ]
 ],
 remember: [
  ["In the Viṣṇu Purāṇa, {parashara|Parāśara} passes on what {aurva|Aurva} taught King {sagara|Sagara}.", "విష్ణు పురాణంలో {aurva|ఔర్వుడు} {sagara|సగర} మహారాజుకు చేసిన ఉపదేశాన్ని {parashara|పరాశరుడు} అందిస్తాడు."],
  ["Aurva taught that {vishnu|Viṣṇu} is pleased by doing one's own duty well — “there is no other way.”", "తన ధర్మాన్ని చక్కగా ఆచరించడం ద్వారానే {vishnu|విష్ణువు} ప్రసన్నుడవుతాడని — “వేరే దారి లేదు” అని ఔర్వుడు బోధించాడు."],
  ["A guest must be fed before being questioned.", "అతిథిని ప్రశ్నించేముందు భోజనం పెట్టాలి."]
 ],
 think: ["Aurva says doing your own work well is a form of worship. What is your “own work” right now, and how could you do it as worship?", "నీ పనిని బాగా చేయడమే ఒక ఆరాధన అని ఔర్వుడు అంటాడు. ఇప్పుడు మీ “సొంత పని” ఏది? దాన్ని ఆరాధనగా ఎలా చేయగలరు?"]
},
{
 id: "aur-10", sage: "aurva", n: 10, order: 6610, date: "2026-12-09",
 title: "The Fathers' Song — and the Fire That Remains", titleTe: "పితరుల పాట — మిగిలిన అగ్ని",
 src: "Viṣṇu Purāṇa 3.13–3.16 · Bhāgavata 9.8 · later tellings",
 who: ["aurva", "sagara", "anshuman", "richika", "jamadagni", "parashurama", "shami", "ganesha"],
 pages: [
  [
   ["p", "The last part of {aurva|Aurva}'s teaching to {sagara|Sagara} is about the dead — about śrāddha, the rites by which a family remembers and feeds its ancestors. It is fitting. No sage in the old books had more reason to think about ancestors than Aurva, whose whole life was turned by the words of his fathers.", "{aurva|ఔర్వుడు} {sagara|సగరునికి} చేసిన ఉపదేశంలో చివరి భాగం చనిపోయినవారి గురించి — శ్రాద్ధం గురించి; ఒక కుటుంబం తన పూర్వీకులను స్మరించి, వారికి ఆహారం అర్పించే కర్మల గురించి. ఇది ఎంతో సముచితం. తన పితరుల మాటలతో జీవితమంతా మలుపు తిరిగిన ఔర్వుని కంటే పూర్వీకుల గురించి ఆలోచించడానికి ఎక్కువ కారణం ఉన్న మహర్షి ప్రాచీన గ్రంథాల్లో మరెవరూ లేరు."],
   ["p", "He tells Sagara of verses the pitṛs themselves are said to sing — the fathers' song — in which they long for a descendant who will one day remember them: who will offer them, with faith, even a little water and sesame, or feed a worthy guest in their name.", "పితరులే పాడుతారని చెప్పే శ్లోకాల గురించి — పితృ గీతం గురించి — ఆయన సగరునికి చెబుతాడు. అందులో వారు తమను ఎప్పుడో ఒకరోజు గుర్తుంచుకునే వారసుని కోసం తపిస్తారు: శ్రద్ధతో కొంచెం నీళ్ళు, నువ్వులు అర్పించేవాడు, లేదా తమ పేరు మీద యోగ్యుడైన అతిథికి భోజనం పెట్టేవాడు."],
   ["p", "And then comes one of the most tender teachings in the Purāṇa. What if a man is too poor to offer anything at all? Then, Aurva says, let him go to a lonely place, raise his arms to the sky and say: “I have no wealth, no grain, nothing fit to offer. I bow to my fathers. Let them be satisfied with my devotion.” That too is a true śrāddha.", "తర్వాత పురాణంలోని అత్యంత మృదువైన ఉపదేశాల్లో ఒకటి వస్తుంది. ఏమీ అర్పించలేనంత పేదవాడైతే? అప్పుడు, ఔర్వుడు అంటాడు, అతను ఏకాంత ప్రదేశానికి వెళ్ళి, ఆకాశం వైపు చేతులెత్తి ఇలా చెప్పాలి: “నా దగ్గర ధనం లేదు, ధాన్యం లేదు, అర్పించదగినది ఏదీ లేదు. నా పితరులకు నమస్కరిస్తున్నాను. నా భక్తితో వారు తృప్తి పొందుదురుగాక.” అది కూడా నిజమైన శ్రాద్ధమే."]
  ],
  [
   ["h", "Sagara's End — and Aurva's Line", "సగరుని ముగింపు — ఔర్వుని వంశం"],
   ["p", "The Bhāgavata closes Sagara's story with Aurva too. When the old king had seen his sacrifice completed, he handed the kingdom to his grandson {anshuman|Aṃśumān}, and, following the path Aurva had taught him, reached the highest goal. The forest boy whom Aurva had saved from the pyre left the world as a free soul.", "భాగవతం కూడా సగరుని కథను ఔర్వునితోనే ముగిస్తుంది. తన యజ్ఞం పూర్తవడం చూసిన తర్వాత వృద్ధుడైన ఆ రాజు రాజ్యాన్ని మనవడు {anshuman|అంశుమంతునికి} అప్పగించి, ఔర్వుడు నేర్పిన మార్గాన్ని అనుసరించి పరమగతిని పొందాడు. ఔర్వుడు చితి నుండి కాపాడిన అడవి బాలుడు ముక్తాత్మగా లోకాన్ని విడిచాడు."],
   ["p", "Aurva's own family went on. His son was {richika|Ṛcīka}, who won Viśvāmitra's sister Satyavatī; Ṛcīka's son was {jamadagni|Jamadagni}; and Jamadagni's son was {parashurama|Paraśurāma}. The old books do not keep a tidy calendar — the same Aurva teaches a king of Rāma's distant past and is great-grandfather to the Paraśurāma who meets Rāma — but sages, they say, live long.", "ఔర్వుని సొంత వంశం కొనసాగింది. ఆయన కుమారుడు {richika|ఋచీకుడు} — విశ్వామిత్రుని అక్క సత్యవతిని గెలుచుకున్నవాడు; ఋచీకుని కుమారుడు {jamadagni|జమదగ్ని}; జమదగ్ని కుమారుడు {parashurama|పరశురాముడు}. ప్రాచీన గ్రంథాలు చక్కని కాలక్రమం పాటించవు — శ్రీరామునికి ఎన్నో తరాల ముందటి రాజుకు గురువైన ఔర్వుడే, శ్రీరాముణ్ణి కలిసిన పరశురామునికి ముత్తాత — కానీ మహర్షులు చాలా కాలం జీవిస్తారని అవి అంటాయి."],
   ["sglink", "Paraśurāma — twenty-one times", "పరశురాముడు — ఇరవై ఒక్కసార్లు", "jp-5"]
  ],
  [
   ["h", "A Later Tale — Aurva's Daughter Śamī", "తర్వాతి కథ — ఔర్వుని కుమార్తె శమీ"],
   ["p", "Much later tellings, in the Gaṇeśa Purāṇa and the stories told around Gaṇeśa's worship, give Aurva a daughter named {shami|Śamī}. She married a young sage, Mandāra. The two, the story goes, laughed at an old sage devoted to {ganesha|Gaṇeśa} for his strange looks, and he cursed them to become trees — the śamī and the mandāra. In answer to Aurva's grief and prayers, Gaṇeśa promised that the leaves of the śamī and the flowers of the mandāra would always be dear to him. This tale is not in the Mahābhārata or the older Purāṇas; it belongs to the later Gaṇeśa tradition.", "చాలా తర్వాతి కథనాలు — గణేశ పురాణంలో, వినాయక పూజ చుట్టూ చెప్పే కథల్లో — ఔర్వునికి {shami|శమీ} అనే కుమార్తెను ఇస్తాయి. ఆమె మందారుడు అనే యువ మునిని పెళ్ళాడింది. {ganesha|వినాయకుని} భక్తుడైన ఒక వృద్ధ ముని వింత రూపాన్ని చూసి వీరిద్దరూ నవ్వారని, ఆయన వారిని చెట్లుగా — శమీ, మందార వృక్షాలుగా — మారమని శపించాడని కథ. ఔర్వుని దుఃఖానికీ ప్రార్థనకూ కరిగి, శమీ పత్రాలూ మందార పుష్పాలూ తనకు ఎప్పుడూ ప్రీతిపాత్రమని వినాయకుడు వరమిచ్చాడు. ఈ కథ మహాభారతంలో గానీ పాత పురాణాల్లో గానీ లేదు; ఇది తర్వాతి గణేశ సంప్రదాయానికి చెందినది."],
   ["dyk", "🌳", "The śamī is the జమ్మి చెట్టు that Telugu families worship on Vijayadaśamī, and its leaves are offered to Vināyaka. Long before any of these tales, Vedic priests made their fire-sticks from an aśvattha growing out of a śamī — so the śamī has always been a tree that holds fire.", "శమీ వృక్షమే విజయదశమి నాడు తెలుగు కుటుంబాలు పూజించే జమ్మి చెట్టు; దాని ఆకులను వినాయకునికి సమర్పిస్తారు. ఈ కథలన్నిటికంటే ఎంతో ముందే వైదిక పురోహితులు శమీ మీద మొలిచిన రావి చెట్టు నుండి అరణులు (అగ్ని మథన కర్రలు) చేసేవారు — అంటే శమీ ఎప్పటినుండో అగ్నిని దాచుకున్న చెట్టే."],
   ["h", "What Aurva Leaves Us", "ఔర్వుడు మనకు ఇచ్చింది"],
   ["p", "Aurva's life is the story of one fire changing shape. It blazed out of a frightened mother's thigh and blinded killers. It turned against the whole world in grief. His fathers gave it to the sea, where it keeps the balance of the waters. And what was left of it became a guru's warmth — enough to stop a widow at the pyre, raise an orphan king, and teach that God is pleased by honest work and kindness to guests. Anger was not denied. It was given a better place to burn.", "ఔర్వుని జీవితం ఒకే అగ్ని రూపాలు మారిన కథ. భయపడిన తల్లి తొడ నుండి అది జ్వలించి హంతకులను గుడ్డివాళ్ళను చేసింది. దుఃఖంలో లోకమంతటి మీదా తిరగబడింది. పితరులు దాన్ని సముద్రానికి అప్పగించారు; అక్కడ అది జలాల సమతుల్యతను కాపాడుతోంది. దానిలో మిగిలినది గురువు వెచ్చదనంగా మారింది — చితి దగ్గర ఒక వితంతువును ఆపడానికి, ఒక అనాథ రాజును పెంచడానికి, నిజాయితీతో కూడిన పనీ అతిథుల పట్ల దయా దేవునికి ప్రీతి అని నేర్పడానికి చాలినంత. కోపాన్ని ఆయన తిరస్కరించలేదు. దానికి మండడానికి మంచి చోటు ఇచ్చాడు."],
   ["src", "Viṣṇu Purāṇa, Book 3, chapters 13–16: Aurva's teaching on śrāddha, the verses sung by the pitṛs, and the poor man's offering of devotion alone. Bhāgavata Purāṇa 9.8: Sagara gives the kingdom to Aṃśumān and reaches the highest goal by Aurva's teaching. Mahābhārata, Ādi Parva: Aurva – Ṛcīka – Jamadagni – Paraśurāma. Later: the Gaṇeśa Purāṇa tale of Śamī and Mandāra. Śamī and the fire-sticks: Vedic ritual texts.", "విష్ణు పురాణం, మూడో అంశం, 13–16 అధ్యాయాలు: శ్రాద్ధం గురించి ఔర్వుని ఉపదేశం, పితరులు పాడే శ్లోకాలు, కేవలం భక్తితో పేదవాడు చేసే అర్పణ. భాగవత పురాణం 9.8: సగరుడు రాజ్యాన్ని అంశుమంతునికి ఇచ్చి ఔర్వుని ఉపదేశంతో పరమగతి పొందడం. మహాభారతం, ఆది పర్వం: ఔర్వుడు – ఋచీకుడు – జమదగ్ని – పరశురాముడు. తర్వాతి కథ: గణేశ పురాణంలోని శమీ, మందారుల కథ. శమీ, అరణులు: వైదిక కర్మ గ్రంథాలు."]
  ]
 ],
 remember: [
  ["{aurva|Aurva} taught {sagara|Sagara} about śrāddha — even a poor man's raised hands and devotion satisfy the fathers.", "{aurva|ఔర్వుడు} {sagara|సగరునికి} శ్రాద్ధం గురించి బోధించాడు — పేదవాడు ఎత్తిన చేతులూ భక్తీ కూడా పితరులను తృప్తిపరుస్తాయి."],
  ["Sagara reached the highest goal by Aurva's path; Aurva's line went on through {richika|Ṛcīka} to {parashurama|Paraśurāma}.", "ఔర్వుని మార్గంలో సగరుడు పరమగతి పొందాడు; ఔర్వుని వంశం {richika|ఋచీకుని} ద్వారా {parashurama|పరశురాముని} వరకు సాగింది."],
  ["A later Gaṇeśa tradition makes the śamī tree Aurva's daughter, {shami|Śamī}.", "తర్వాతి గణేశ సంప్రదాయం ప్రకారం శమీ వృక్షం ఔర్వుని కుమార్తె {shami|శమీ}."]
 ],
 think: ["Aurva was saved from destroying the world by listening to his ancestors. What have your elders told you that changed the way you act?", "తన పితరుల మాట విని ఔర్వుడు లోకాన్ని నాశనం చేయకుండా ఆగాడు. మీ పెద్దలు చెప్పిన ఏ మాట మీ ప్రవర్తనను మార్చింది?"]
}
]);
