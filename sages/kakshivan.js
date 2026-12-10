// Great Sages — Kakṣīvat (Kakṣīvān). Retold by Hari Pokkuluri.
// Told from the Ṛgveda (Maṇḍala 1, hymns 116–126, with the Anukramaṇī; and the places in Maṇḍalas 1, 4, 8, 9 and 10
// that name him or his daughter Ghoṣā), the Bṛhaddevatā, the Mahābhārata (Ādi Parva), the Matsya and Vāyu Purāṇas,
// and — marked as later — Sāyaṇa's commentary, in fresh original wording.
// Block format: see the top of ramayana.js and sages.js.
window.SAGE_PLAN = Object.assign(window.SAGE_PLAN || {}, { kakshivan: [
  ["Son of Uśij — Born in a Stranger's Palace", "Mahābhārata, Ādi Parva · Bṛhaddevatā · Matsya Purāṇa 48 · Ṛgveda 1.18.1"],
  ["A Sleeper by the Road — King Svanaya's Morning", "Sāyaṇa on Ṛgveda 1.125 · Ṛgveda 1.125–126"],
  ["“The Givers Share in Immortality”", "Ṛgveda 1.125–126 · Anukramaṇī"],
  ["The Healers' Long List", "Ṛgveda 1.116–1.120"],
  ["Wine from a Horse's Hoof — Kakṣīvat Among the Rescued", "Ṛgveda 1.116.7, 1.117 · Ṛgveda 1.51.13 · Ṛgveda 8.9"],
  ["Dawn, the Same and Always New", "Ṛgveda 1.123–1.124 · Ṛgveda 1.121–1.122"],
  ["Ghoṣā, Who Waited in Her Father's House", "Ṛgveda 1.117.7 · Ṛgveda 10.39–41 · Bṛhaddevatā"],
  ["A Servant's Son Among the Ṛṣis — How Kakṣīvat Is Remembered", "Ṛgveda 1.18.1, 4.26.1 and Maṇḍala 9 · Matsya & Vāyu Purāṇas"]
] });
window.RMY_WHO = Object.assign({
  "ushas": { "av": "🌅", "en": "Uṣas (Dawn)", "te": "ఉషస్సు (ఉషాదేవి)", "d": "The goddess Dawn of the Ṛgveda, daughter of Heaven, who comes every morning on a shining chariot and wakes all that lives.", "dt": "ఋగ్వేదంలోని ఉషాదేవి, ఆకాశపు కుమార్తె; ప్రతి ఉదయం వెలుగుల రథం మీద వచ్చి సమస్త ప్రాణులనూ మేల్కొలిపే దేవత." },
  "bhujyu": { "av": "⛵", "en": "Bhujyu", "te": "భుజ్యుడు", "d": "Son of Tugra, left in the sea; the Ṛgveda says the Aśvins carried him home in ships, one with a hundred oars.", "dt": "తుగ్రుని కుమారుడు; సముద్రంలో వదిలేయబడ్డాడు. అశ్వినీ దేవతలు ఓడలలో — ఒకటి వంద తెడ్లు గలది — అతన్ని ఇంటికి చేర్చారని ఋగ్వేదం చెబుతుంది." },
  "rebha": { "av": "🪢", "en": "Rebha", "te": "రేభుడు", "d": "A singer whom enemies bound and threw into the waters; the Aśvins drew him out after ten nights and nine days.", "dt": "శత్రువులు కట్టి నీటిలో పడేసిన ఒక గాయకుడు; పది రాత్రులు, తొమ్మిది పగళ్ళ తర్వాత అశ్వినీ దేవతలు అతన్ని బయటకు తీశారు." },
  "vishpala": { "av": "🦿", "en": "Viśpalā", "te": "విశ్పల", "d": "A woman who lost her leg in battle; the Ṛgveda says the Aśvins fitted her with a leg of iron so she could go on.", "dt": "యుద్ధంలో కాలు పోగొట్టుకున్న స్త్రీ; అశ్వినీ దేవతలు ఆమెకు ఇనుప కాలు అమర్చారని ఋగ్వేదం చెబుతుంది." },
  "rijrashva": { "av": "🐺", "en": "Ṛjrāśva", "te": "ఋజ్రాశ్వుడు", "d": "A young man blinded by his own father for giving away a hundred and one sheep to a she-wolf; the Aśvins gave him back his eyes.", "dt": "ఒక ఆడ తోడేలుకు నూటొక్క గొర్రెలు ఇచ్చేసినందుకు సొంత తండ్రే గుడ్డివాణ్ణి చేసిన యువకుడు; అశ్వినీ దేవతలు అతనికి చూపు తిరిగి ఇచ్చారు." },
  "vadhrimati": { "av": "👶", "en": "Vadhrimatī", "te": "వధ్రిమతి", "d": "A woman whose husband could not give her children; at her call the Aśvins gave her a son, Hiraṇyahasta, “Golden-hand”.", "dt": "భర్త వల్ల సంతానం కలగని స్త్రీ; ఆమె పిలుపుకు అశ్వినీ దేవతలు ఆమెకు హిరణ్యహస్తుడు — “బంగారు చేయి” — అనే కొడుకును ప్రసాదించారు." },
  "vrcaya": { "av": "👩", "en": "Vṛcayā", "te": "వృచయ", "d": "A young woman whom, the Ṛgveda says, Indra gave as wife to the old seer Kakṣīvat.", "dt": "ముసలి ఋషి కక్షీవంతునికి ఇంద్రుడు భార్యగా ఇచ్చాడని ఋగ్వేదం చెప్పే యువతి." },
  "romasha": { "av": "👩", "en": "Romaśā", "te": "రోమశ", "d": "Wife of the king Bhāvayavya; the Anukramaṇī gives her the last verse of Ṛgveda 1.126, one of the few verses spoken by a woman in the first book.", "dt": "భావయవ్య రాజు భార్య; ఋగ్వేదం 1.126 లోని చివరి ఋక్కును అనుక్రమణి ఆమెకు ఇస్తుంది." }
}, window.RMY_WHO || {});
window.SAGE_CHAPTERS = (window.SAGE_CHAPTERS || []).concat([
{
 id: "ksv-1", sage: "kakshivan", n: 1, order: 6701, date: "2026-12-10",
 title: "Son of Uśij — Born in a Stranger's Palace", titleTe: "ఉశిజ కుమారుడు — పరాయి రాజభవనంలో పుట్టినవాడు",
 src: "Mahābhārata, Ādi Parva · Bṛhaddevatā · Matsya Purāṇa 48 · Ṛgveda 1.18.1",
 who: ["kakshivat", "usij", "dirghatamas", "bali_anava", "sudeshna"],
 pages: [
  [
   ["p", "Some seers of the Veda were born to great families, in āśramas full of pupils and sacred fires. {kakshivat|Kakṣīvat} was born in a king's palace — but not as a prince. His father was an old blind sage who had been pulled out of a river. His mother was a servant woman, sent in place of a queen who did not want to go. And yet the Ṛgveda remembers this boy as one of its great poets, and remembers him by his mother's name.", "వేదంలోని కొందరు ద్రష్టలు గొప్ప కుటుంబాలలో, శిష్యులతో, యజ్ఞాగ్నులతో నిండిన ఆశ్రమాలలో పుట్టారు. {kakshivat|కక్షీవంతుడు} ఒక రాజభవనంలో పుట్టాడు — కానీ రాకుమారుడిగా కాదు. అతని తండ్రి నదిలో నుండి బయటకు తీయబడిన ఒక ముసలి గుడ్డి ఋషి. అతని తల్లి ఒక దాసి — వెళ్ళడానికి ఇష్టపడని రాణికి బదులు పంపబడినది. అయినా ఋగ్వేదం ఈ పిల్లవాణ్ణి తన గొప్ప కవులలో ఒకడిగా గుర్తుంచుకుంది — అదీ అతని తల్లి పేరుతోనే."],
   ["p", "His father was {dirghatamas|Dīrghatamas}, the blind seer of the Aṅgiras family. In his old age his own sons had tied him to a raft and pushed him out onto the Gaṅgā. Far downstream, {bali_anava|King Bali}, a righteous king of the line of Anu, saw the raft while bathing, drew it to the bank, and took the old man home with honour.", "అతని తండ్రి అంగిరస వంశపు గుడ్డి ద్రష్ట {dirghatamas|దీర్ఘతముడు}. ముసలితనంలో ఆయన సొంత కొడుకులే ఆయన్ని తెప్పకు కట్టి గంగలోకి తోసేశారు. నది దిగువన చాలా దూరంలో, అను వంశపు ధర్మాత్ముడైన {bali_anava|బలి మహారాజు} స్నానం చేస్తుండగా ఆ తెప్పను చూసి, గట్టుకు లాగి, ఆ ముసలాయన్ని గౌరవంగా ఇంటికి తీసుకెళ్ళాడు."],
   ["sglink", "Read it in full: Cast Adrift on the Gaṅgā", "పూర్తిగా చదవండి: గంగలో వదిలేయబడిన ఋషి", "dgt-5"]
  ],
  [
   ["h", "The queen who would not go", "వెళ్ళని రాణి"],
   ["p", "King Bali had no son. By an old custom of those days, a childless king could ask a great sage to give his queen sons who would count as the king's own. Bali asked Dīrghatamas, and the sage agreed. But when Queen {sudeshna|Sudeṣṇā} saw the man she was being sent to — blind, very old, a stranger fished out of the river — she would not go. She sent her nurse, a śūdra woman of her household, in her place.", "బలి మహారాజుకు కొడుకు లేడు. ఆ రోజుల్లోని ఒక పాత ఆచారం ప్రకారం, సంతానం లేని రాజు తన రాణికి కుమారులను ప్రసాదించమని ఒక గొప్ప ఋషిని కోరవచ్చు; ఆ కుమారులు రాజు కుమారులుగానే లెక్క. బలి దీర్ఘతముణ్ణి అలాగే కోరాడు; ఋషి ఒప్పుకున్నాడు. కానీ తనను ఎవరి దగ్గరకు పంపుతున్నారో — గుడ్డివాడు, బాగా ముసలివాడు, నదిలో నుండి బయటకు తీసిన పరాయివాడు — చూసిన {sudeshna|సుదేష్ణ} రాణి వెళ్ళలేదు. తన బదులు తన ఇంట్లోని దాది అయిన ఒక శూద్ర స్త్రీని పంపింది."],
   ["p", "So Kakṣīvat was born, the eldest of that woman's sons by the blind sage. When Bali came joyfully to ask whether these were his heirs, Dīrghatamas told him plainly that they were not: the queen had sent her maid, and the boys were the sage's own. The Mahābhārata tells it this way. The king then sent his queen again, and the sons of the royal line were born afterwards — but Kakṣīvat stayed the son of the servant woman and the seer.", "అలా కక్షీవంతుడు పుట్టాడు — ఆ స్త్రీకి గుడ్డి ఋషి వల్ల కలిగిన కుమారులలో పెద్దవాడు. వీళ్ళు తన వారసులా అని బలి ఆనందంగా అడగడానికి వచ్చినప్పుడు, కాదని దీర్ఘతముడు సూటిగా చెప్పేశాడు: రాణి తన దాసిని పంపింది, ఈ పిల్లలు ఋషి సొంత బిడ్డలు. మహాభారతం ఇలాగే చెబుతుంది. తర్వాత రాజు రాణిని మళ్ళీ పంపాడు; రాజవంశపు కుమారులు ఆ తర్వాత పుట్టారు — కానీ కక్షీవంతుడు మాత్రం ఆ దాసికీ ఋషికీ పుట్టిన కొడుకుగానే ఉండిపోయాడు."],
   ["sglink", "Read it in full: King Bali Finds the Raft", "పూర్తిగా చదవండి: తెప్పను చూసిన బలి మహారాజు", "dgt-6"]
  ],
  [
   ["h", "Uśij — a mother's name kept in the Veda", "ఉశిజ — వేదంలో నిలిచిన తల్లి పేరు"],
   ["p", "The Mahābhārata does not name the nurse. The Bṛhaddevatā, the old book that tells the stories behind the hymns, does: she was {usij|Uśij}, a maid of the queen of Aṅga. And the Ṛgveda itself calls Kakṣīvat *Auśija* — “son of Uśij”. In a hymn of the first book, the seer Medhātithi prays to Brahmaṇaspati to make his patron famous “like Kakṣīvat, the son of Uśij”. So a servant woman whom the queen sent in her place has her name spoken whenever that verse is chanted, to this day.", "మహాభారతం ఆ దాది పేరు చెప్పదు. సూక్తాల వెనుక కథలు చెప్పే పాత గ్రంథం బృహద్దేవత చెబుతుంది: ఆమె {usij|ఉశిజ}, అంగ దేశపు రాణి దాసి. ఋగ్వేదం కూడా కక్షీవంతుణ్ణి *ఔశిజుడు* — “ఉశిజ కుమారుడు” — అనే పిలుస్తుంది. మొదటి మండలంలోని ఒక సూక్తంలో మేధాతిథి ఋషి తన యజమానిని “ఉశిజ కుమారుడైన కక్షీవంతునిలా” ప్రసిద్ధుణ్ణి చేయమని బ్రహ్మణస్పతిని ప్రార్థిస్తాడు. అంటే రాణి తనకు బదులుగా పంపిన ఒక దాసి పేరు, ఆ ఋక్కును పఠించిన ప్రతిసారీ — ఈ రోజు వరకూ — వినిపిస్తూనే ఉంది."],
   ["p", "The books give him other names too. As Dīrghatamas' son he is *Dairghatamasa*. His own hymns speak of his clan as the Pajras, so he is also called *Pajriya*. The Matsya Purāṇa says plainly that Kakṣīvat and his brothers were born of a śūdra mother by the blind sage — and that all the same they became ṛṣis.", "గ్రంథాలు అతనికి ఇంకా పేర్లు ఇస్తాయి. దీర్ఘతముని కుమారుడు కాబట్టి *దైర్ఘతమసుడు*. అతని సూక్తాలు తన వంశాన్ని పజ్రులు అని చెబుతాయి; అందుకే అతను *పజ్రియుడు* కూడా. కక్షీవంతుడూ అతని సోదరులూ గుడ్డి ఋషి వల్ల శూద్ర తల్లికి పుట్టారని, అయినా ఋషులయ్యారని మత్స్య పురాణం సూటిగా చెబుతుంది."],
   ["dyk", "🏷️", "In Telugu he is usually called కక్షీవంతుడు. In Sanskrit the name is Kakṣīvat, and in the nominative, the way it is read aloud, Kakṣīvān — which is why both forms are seen.", "తెలుగులో ఇతన్ని సాధారణంగా కక్షీవంతుడు అంటారు. సంస్కృతంలో పేరు కక్షీవత్; ప్రథమా విభక్తిలో — బిగ్గరగా చదివేటప్పుడు — కక్షీవాన్. అందుకే రెండు రూపాలూ కనిపిస్తాయి."],
   ["src", "Mahābhārata, Ādi Parva (Dīrghatamas set adrift; King Bali; Sudeṣṇā sends her nurse; Kakṣīvat and his brothers). Bṛhaddevatā (Uśij, maid of the queen of Aṅga). Matsya Purāṇa, adhyāya 48 (sons of the śūdra mother who became ṛṣis). Ṛgveda 1.18.1 (“Kakṣīvat, son of Uśij”); Ṛgveda 1.116–126 (the Pajras; the hymns of Kakṣīvat Dairghatamasa Auśija, per the Anukramaṇī).", "మహాభారతం, ఆది పర్వం (దీర్ఘతముణ్ణి నదిలో వదలడం; బలి మహారాజు; సుదేష్ణ దాదిని పంపడం; కక్షీవంతుడు, సోదరులు). బృహద్దేవత (అంగ రాణి దాసి ఉశిజ). మత్స్య పురాణం, 48వ అధ్యాయం (శూద్ర తల్లికి పుట్టి ఋషులైన కుమారులు). ఋగ్వేదం 1.18.1 (“ఉశిజ కుమారుడు కక్షీవంతుడు”); ఋగ్వేదం 1.116–126 (పజ్రులు; అనుక్రమణి ప్రకారం దైర్ఘతమస ఔశిజ కక్షీవంతుని సూక్తాలు)."]
  ]
 ],
 remember: [
  ["{kakshivat|Kakṣīvat} was the son of the blind seer {dirghatamas|Dīrghatamas} and {usij|Uśij}, a queen's maid.", "{kakshivat|కక్షీవంతుడు} గుడ్డి ద్రష్ట {dirghatamas|దీర్ఘతమునికీ}, రాణి దాసి {usij|ఉశిజకూ} పుట్టిన కుమారుడు."],
  ["Queen {sudeshna|Sudeṣṇā} sent her maid instead of going herself.", "{sudeshna|సుదేష్ణ} రాణి తానే వెళ్ళకుండా తన దాసిని పంపింది."],
  ["The Ṛgveda calls him *Auśija*, “son of Uśij”.", "ఋగ్వేదం అతన్ని *ఔశిజుడు* — “ఉశిజ కుమారుడు” — అంటుంది."]
 ],
 think: ["Most heroes are named after their fathers. The Veda named Kakṣīvat after his mother, a servant. Why might that matter?", "చాలామంది వీరులను తండ్రి పేరుతో పిలుస్తారు. వేదం కక్షీవంతుణ్ణి దాసి అయిన అతని తల్లి పేరుతో పిలిచింది. అది ఎందుకు ముఖ్యం కావచ్చు?"]
},
{
 id: "ksv-2", sage: "kakshivan", n: 2, order: 6702, date: "2026-12-10",
 title: "A Sleeper by the Road — King Svanaya's Morning", titleTe: "దారి పక్కన నిద్రపోయినవాడు — స్వనయ మహారాజు ఉదయం",
 src: "Sāyaṇa on Ṛgveda 1.125 · Ṛgveda 1.125–126",
 who: ["kakshivat", "svanaya", "sayana", "dirghatamas"],
 pages: [
  [
   ["p", "The Ṛgveda does not tell where Kakṣīvat learned the Veda or who his teacher was. But two of his hymns, 1.125 and 1.126, are songs of thanks to a king, and the old commentators told a story to explain them. It is best known from {sayana|Sāyaṇa}, the great fourteenth-century commentator, who tells it before hymn 1.125. It is a later telling, set down long after the hymns themselves — but it fits them closely, and it is a good story.", "కక్షీవంతుడు వేదం ఎక్కడ నేర్చుకున్నాడో, అతని గురువు ఎవరో ఋగ్వేదం చెప్పదు. కానీ అతని రెండు సూక్తాలు — 1.125, 1.126 — ఒక రాజుకు కృతజ్ఞతా గీతాలు; వాటిని వివరించడానికి పాత వ్యాఖ్యాతలు ఒక కథ చెప్పారు. పద్నాలుగో శతాబ్దపు మహా వ్యాఖ్యాత {sayana|సాయణాచార్యులు} 1.125 సూక్తానికి ముందు చెప్పిన రూపంలో అది బాగా ప్రసిద్ధం. ఇది సూక్తాల కంటే చాలా కాలం తర్వాత రాసిన కథనం — కానీ సూక్తాలకు సరిగ్గా సరిపోతుంది; పైగా మంచి కథ."],
   ["p", "Kakṣīvat, the story goes, had finished his studies in his teacher's house. He took leave of his guru and set out for home. Night came on while he was still on the road, and, tired, he lay down beside it and fell asleep in the open — a young brahmacārī with nothing but his learning.", "కథ ఇలా సాగుతుంది: కక్షీవంతుడు గురువు ఇంట్లో విద్య పూర్తి చేశాడు. గురువు దగ్గర సెలవు తీసుకుని ఇంటికి బయలుదేరాడు. ఇంకా దారిలో ఉండగానే రాత్రి అయింది; అలసిపోయి దారి పక్కనే పడుకుని ఆరుబయట నిద్రపోయాడు — తన విద్య తప్ప వేరే ఏమీ లేని ఒక యువ బ్రహ్మచారి."]
  ],
  [
   ["h", "The king who came at dawn", "తెల్లవారుజామున వచ్చిన రాజు"],
   ["p", "Early in the morning a king came along that road with his companions — {svanaya|Svanaya}, son of Bhāvayavya, whose kingdom lay on the river Sindhu. He saw the young man asleep by the way, and something in his face made the king stop. He woke him gently, spoke with him, and asked about his family. When he heard that this was the son of the seer Dīrghatamas, learned in the Veda, the king was delighted.", "తెల్లవారుజామున ఒక రాజు తన పరివారంతో ఆ దారి వెంట వచ్చాడు — సింధు నది తీరాన రాజ్యం ఉన్న, భావయవ్యుని కుమారుడు {svanaya|స్వనయుడు}. దారి పక్కన నిద్రపోతున్న ఆ యువకుణ్ణి చూశాడు; అతని ముఖంలో ఏదో రాజును ఆపేసింది. అతన్ని మెల్లగా లేపి, మాట్లాడి, అతని వంశం గురించి అడిగాడు. వేదం తెలిసిన దీర్ఘతమ ఋషి కుమారుడు ఇతను అని విని రాజు ఎంతో సంతోషించాడు."],
   ["p", "Then, the commentator says, Svanaya gave him his ten daughters in marriage, and with them great wealth: gold, horses, bulls, cows in their thousands, and chariots. Kakṣīvat, who had lain down by the road a poor student, went home to his father a rich man with a household of his own.", "అప్పుడు స్వనయుడు తన పది మంది కుమార్తెలను అతనికిచ్చి పెళ్ళి చేశాడని, వారితో పాటు గొప్ప సంపద — బంగారం, గుర్రాలు, ఎద్దులు, వేలాది ఆవులు, రథాలు — ఇచ్చాడని వ్యాఖ్యాత చెబుతాడు. పేద విద్యార్థిగా దారి పక్కన పడుకున్న కక్షీవంతుడు, సొంత సంసారంతో, ధనవంతుడిగా తండ్రి ఇంటికి వెళ్ళాడు."]
  ],
  [
   ["h", "What the hymns themselves say", "సూక్తాలు స్వయంగా ఏం చెబుతాయి"],
   ["p", "The hymns do not tell this story; they only give thanks. But the gifts they list are just as large. Hymn 1.126 praises “Bhāvya, who dwells on the Sindhu”, and says Kakṣīvat received from him a hundred gold ornaments (*niṣkas*), a hundred horses, a hundred bulls, ten chariots carrying brides, and herds of cattle beyond counting. And hymn 1.125 begins with a giver who comes “early in the morning” and brings treasure — which may be why the commentators placed the meeting at dawn.", "సూక్తాలు ఈ కథను చెప్పవు; అవి కృతజ్ఞతలు మాత్రమే చెబుతాయి. కానీ అవి చెప్పే దానాలు అంతే పెద్దవి. 1.126 సూక్తం “సింధు తీరాన నివసించే భావ్యుణ్ణి” స్తుతిస్తూ, కక్షీవంతుడు అతని నుండి వంద బంగారు ఆభరణాలు (*నిష్కాలు*), వంద గుర్రాలు, వంద ఎద్దులు, వధువులతో పది రథాలు, లెక్కలేనన్ని పశువుల మందలు పొందాడని చెబుతుంది. 1.125 సూక్తం “తెల్లవారుజామునే” వచ్చి సంపద ఇచ్చే దాత గురించి మొదలవుతుంది — అందుకేనేమో వ్యాఖ్యాతలు ఆ కలయికను ఉదయమే జరిగినట్టు చెప్పారు."],
   ["dyk", "👑", "The king is called by different names in different places: “Bhāvya” in the hymn, “Svanaya, son of Bhāvayavya” in the commentary, and “Bhāvayavya” in the Anukramaṇī's list of the seers of each verse. All point to the same generous king of the Sindhu.", "ఆ రాజును వేర్వేరు చోట్ల వేర్వేరు పేర్లతో పిలుస్తారు: సూక్తంలో “భావ్యుడు”, వ్యాఖ్యానంలో “భావయవ్యుని కుమారుడు స్వనయుడు”, ప్రతి ఋక్కు ద్రష్టను చెప్పే అనుక్రమణిలో “భావయవ్యుడు”. అన్నీ సింధు తీరపు ఆ దానశీలి రాజునే సూచిస్తాయి."],
   ["src", "Ṛgveda 1.125 (the giver who comes in the morning) and 1.126 (gifts of Bhāvya on the Sindhu: niṣkas, horses, bulls, ten chariots with brides, cattle). The story of the sleeping student and King Svanaya: Sāyaṇa's commentary, introduction to Ṛgveda 1.125 — a later (fourteenth-century) telling drawn from older tradition.", "ఋగ్వేదం 1.125 (ఉదయాన్నే వచ్చే దాత), 1.126 (సింధు తీరపు భావ్యుని దానాలు: నిష్కాలు, గుర్రాలు, ఎద్దులు, వధువులతో పది రథాలు, పశువులు). నిద్రపోయిన విద్యార్థి, స్వనయ మహారాజు కథ: ఋగ్వేదం 1.125కు సాయణ భాష్యం, పీఠిక — పాత సంప్రదాయం నుండి తీసుకున్న తర్వాతి కాలపు (పద్నాలుగో శతాబ్దపు) కథనం."]
  ]
 ],
 remember: [
  ["A later telling (in {sayana|Sāyaṇa}) says Kakṣīvat slept by the road on his way home from his guru.", "గురువు ఇంటి నుండి తిరిగి వస్తూ కక్షీవంతుడు దారి పక్కన నిద్రపోయాడని తర్వాతి కాలపు కథనం ({sayana|సాయణ భాష్యం}) చెబుతుంది."],
  ["King {svanaya|Svanaya} of the Sindhu found him at dawn and gave him his ten daughters and great wealth.", "సింధు తీరపు {svanaya|స్వనయ} మహారాజు ఉదయాన్నే అతన్ని చూసి, తన పది మంది కుమార్తెలనూ గొప్ప సంపదనూ ఇచ్చాడు."],
  ["Ṛgveda 1.126 lists the gifts: gold, horses, bulls, chariots with brides, cattle.", "ఋగ్వేదం 1.126 ఆ దానాలను చెబుతుంది: బంగారం, గుర్రాలు, ఎద్దులు, వధువులతో రథాలు, పశువులు."]
 ],
 think: ["The king judged a sleeping stranger by his face and his family, and gave him everything. Was that wise, or just lucky for Kakṣīvat?", "నిద్రపోతున్న ఒక పరాయివాణ్ణి రాజు ముఖం చూసి, వంశం విని అంతా ఇచ్చేశాడు. అది వివేకమా, లేక కక్షీవంతుని అదృష్టమా?"]
},
{
 id: "ksv-3", sage: "kakshivan", n: 3, order: 6703, date: "2026-12-10",
 title: "“The Givers Share in Immortality”", titleTe: "“దాతలు అమృతత్వం పొందుతారు”",
 src: "Ṛgveda 1.125–126 · Anukramaṇī",
 who: ["kakshivat", "svanaya", "romasha"],
 pages: [
  [
   ["p", "In the Ṛgveda there is a kind of hymn called a *dānastuti*, “praise of a gift”. A seer who has been honoured by a patron sings the patron's generosity so that it will be remembered. Kakṣīvat's two hymns to the king of the Sindhu are among the best known of these. But hymn 1.125 is more than a thank-you note. It turns into a small sermon on giving itself.", "ఋగ్వేదంలో *దానస్తుతి* — “దాన స్తోత్రం” — అనే ఒక రకమైన సూక్తం ఉంటుంది. ఒక యజమాని గౌరవించిన ఋషి, ఆ దాత ఔదార్యం గుర్తుండిపోయేలా దాన్ని కీర్తిస్తాడు. సింధు రాజు మీద కక్షీవంతుని రెండు సూక్తాలు వీటిలో బాగా ప్రసిద్ధమైనవి. కానీ 1.125 సూక్తం కేవలం కృతజ్ఞతా పత్రం కాదు. అది దానం గురించే ఒక చిన్న ఉపదేశంగా మారుతుంది."],
   ["p", "The hymn begins with treasure that comes early in the morning, brought by a generous giver and welcomed by the wise. Then it widens out. The one who gives, it says, stands on the very ridge of heaven and goes to the gods. The bright things of heaven belong to the givers; for them the suns shine in the sky; the givers lengthen their lives. And then its boldest line: *dakṣiṇāvanto amṛtaṃ bhajante* — “the givers of the sacred gift share in immortality”.", "సూక్తం తెల్లవారుజామునే వచ్చే సంపదతో మొదలవుతుంది — దానశీలి తెచ్చినదీ, జ్ఞాని ఆదరంతో అందుకున్నదీ. తర్వాత అది విస్తరిస్తుంది. ఇచ్చేవాడు స్వర్గపు శిఖరం మీదే నిలబడతాడని, దేవతల దగ్గరకు వెళ్తాడని చెబుతుంది. స్వర్గంలోని వెలుగులన్నీ దాతలవే; వాళ్ళ కోసమే ఆకాశంలో సూర్యులు ప్రకాశిస్తారు; దాతలు తమ ఆయుష్షును పెంచుకుంటారు. తర్వాత దాని అత్యంత ధైర్యమైన మాట: *దక్షిణావంతో అమృతం భజంతే* — “దక్షిణ ఇచ్చేవాళ్ళు అమృతత్వాన్ని పొందుతారు”."]
  ],
  [
   ["h", "“Let the generous not come to harm”", "“దాతలకు కీడు కలగకూడదు”"],
   ["p", "The hymn ends with a blessing on all patrons: may the generous never meet with trouble or sin; may those who give never grow old; may suffering fall instead on the one who keeps everything for himself. It is a poet's wish, not a law — but it shows what Kakṣīvat valued. Wealth, to him, was meant to move: from the king to the seer, from the seer to the sacrifice, from the sacrifice back to the world.", "సూక్తం అందరు దాతలకూ ఒక ఆశీర్వాదంతో ముగుస్తుంది: దాతలకు ఎన్నడూ కష్టమూ పాపమూ కలగకూడదు; ఇచ్చేవాళ్ళకు ముసలితనం రాకూడదు; అంతా తనకే ఉంచుకునేవాడి మీదే బాధ పడాలి. ఇది కవి కోరిక, చట్టం కాదు — కానీ కక్షీవంతుడు దేనికి విలువ ఇచ్చాడో చూపిస్తుంది. అతని దృష్టిలో సంపద కదులుతూ ఉండాలి: రాజు నుండి ఋషికి, ఋషి నుండి యజ్ఞానికి, యజ్ఞం నుండి మళ్ళీ లోకానికి."],
   ["p", "Hymn 1.126 is more personal. With a full heart, the seer says, he brings his praises to Bhāvya on the Sindhu, the king who had set up a thousand soma rites for him and wished for fame. Then he counts the gifts one by one — gold, horses, bulls, chariots, brides — and names the forty bay horses that led the ten chariots home. The Pajras, his own clan, groomed the horses that had come to them.", "1.126 సూక్తం ఇంకా వ్యక్తిగతమైనది. నిండు హృదయంతో సింధు తీరపు భావ్యునికి తన స్తోత్రాలు అర్పిస్తున్నానని ఋషి చెబుతాడు — తన కోసం వెయ్యి సోమ యాగాలు ఏర్పాటు చేసి, కీర్తిని కోరుకున్న రాజు అతను. తర్వాత దానాలను ఒక్కొక్కటిగా లెక్కపెడతాడు — బంగారం, గుర్రాలు, ఎద్దులు, రథాలు, వధువులు — పది రథాలను ఇంటికి నడిపించిన నలభై గోధుమ రంగు గుర్రాల గురించి చెబుతాడు. తమ దగ్గరకు వచ్చిన ఆ గుర్రాలను అతని వంశమైన పజ్రులు తోమి సింగారించారు."]
  ],
  [
   ["h", "Two verses from a married couple", "భార్యాభర్తల రెండు ఋక్కులు"],
   ["p", "The last two verses of hymn 1.126 suddenly change voice. The Anukramaṇī, the old index of who speaks each verse, gives the sixth verse to the king, Bhāvayavya, and the seventh to his wife, {romasha|Romaśā}. It is a short, teasing exchange between husband and wife — he speaks of her fondly, and she answers that he should not think of her as a little girl, for she is a grown woman. Readers have long found these two verses hard to fit with the rest of the hymn; but the Anukramaṇī keeps them there, and so the first book of the Veda holds a woman's own voice, answering her husband.", "1.126 సూక్తంలోని చివరి రెండు ఋక్కులలో ఒక్కసారిగా స్వరం మారుతుంది. ప్రతి ఋక్కును ఎవరు పలికారో చెప్పే పాత సూచిక అనుక్రమణి, ఆరో ఋక్కును రాజు భావయవ్యునికీ, ఏడో ఋక్కును అతని భార్య {romasha|రోమశకూ} ఇస్తుంది. అది భార్యాభర్తల మధ్య ఒక చిన్న, సరదా ఎత్తిపొడుపు — అతను ఆమె గురించి మురిపెంగా మాట్లాడతాడు; తనను చిన్నపిల్లగా అనుకోవద్దని, తాను ఎదిగిన స్త్రీనని ఆమె జవాబిస్తుంది. ఈ రెండు ఋక్కులు మిగతా సూక్తంతో ఎలా సరిపోతాయో పండితులకు చాలాకాలంగా అర్థం కాలేదు; కానీ అనుక్రమణి వాటిని అక్కడే ఉంచింది — అలా వేదపు మొదటి మండలంలో భర్తకు జవాబిచ్చే ఒక స్త్రీ సొంత గొంతు నిలిచిపోయింది."],
   ["dyk", "🎁", "The word *dakṣiṇā* — the fee or gift given to the priests at a sacrifice — is the same word Telugu families still use for the gift placed in a priest's hand after a pūjā: దక్షిణ.", "యజ్ఞంలో ఋత్విజులకు ఇచ్చే కానుక అయిన *దక్షిణ* అనే మాటనే ఈ రోజుకీ తెలుగు ఇళ్ళలో పూజ తర్వాత పురోహితుని చేతిలో పెట్టే కానుకకు వాడుతారు."],
   ["src", "Ṛgveda 1.125 (praise of giving: “the givers of dakṣiṇā share in immortality”; blessing on the generous). Ṛgveda 1.126.1–5 (praise of Bhāvya on the Sindhu; the list of gifts; the Pajras), 1.126.6–7 (verses assigned by the Anukramaṇī to Bhāvayavya and to Romaśā).", "ఋగ్వేదం 1.125 (దాన స్తుతి: “దక్షిణ ఇచ్చేవాళ్ళు అమృతత్వం పొందుతారు”; దాతలకు ఆశీర్వాదం). ఋగ్వేదం 1.126.1–5 (సింధు తీరపు భావ్యుని స్తుతి; దానాల జాబితా; పజ్రులు), 1.126.6–7 (అనుక్రమణి భావయవ్యునికీ రోమశకూ ఇచ్చిన ఋక్కులు)."]
  ]
 ],
 remember: [
  ["A *dānastuti* is a hymn in praise of a patron's gift.", "*దానస్తుతి* అంటే దాత కానుకను కీర్తించే సూక్తం."],
  ["Ṛgveda 1.125 says “the givers share in immortality”.", "“దాతలు అమృతత్వం పొందుతారు” అని ఋగ్వేదం 1.125 చెబుతుంది."],
  ["The Anukramaṇī gives the last verse of 1.126 to a woman, {romasha|Romaśā}.", "అనుక్రమణి 1.126 లోని చివరి ఋక్కును {romasha|రోమశ} అనే స్త్రీకి ఇస్తుంది."]
 ],
 think: ["Kakṣīvat says the giver, not the receiver, is the one who gains most. Have you ever felt that giving something made you richer?", "తీసుకునేవాడి కంటే ఇచ్చేవాడికే ఎక్కువ లాభం అని కక్షీవంతుడు అంటాడు. ఏదైనా ఇచ్చినప్పుడు మీరే ధనవంతులైనట్టు ఎప్పుడైనా అనిపించిందా?"]
},
{
 id: "ksv-4", sage: "kakshivan", n: 4, order: 6704, date: "2026-12-10",
 title: "The Healers' Long List", titleTe: "వైద్య దేవతల పొడవైన జాబితా",
 src: "Ṛgveda 1.116–1.120",
 who: ["kakshivat", "ashvins", "bhujyu", "rebha", "atri", "cyavana", "dadhichi", "vishpala", "vadhrimati"],
 pages: [
  [
   ["p", "Kakṣīvat's hymns begin, in the Ṛgveda as we have it, with five hymns in a row to the {ashvins|Aśvins} (1.116–1.120). The Aśvins are twin gods, young and swift, who ride a chariot across the sky at dawn. They are the physicians of the gods — and in the Veda, above all, they are rescuers. They come for those whom everyone else has given up on.", "మనకు ఉన్న ఋగ్వేదంలో కక్షీవంతుని సూక్తాలు వరుసగా ఐదు {ashvins|అశ్వినీ దేవతల} సూక్తాలతో (1.116–1.120) మొదలవుతాయి. అశ్వినులు కవల దేవతలు — యువకులు, వేగవంతులు; తెల్లవారుజామున ఆకాశంలో రథం మీద తిరుగుతారు. వాళ్ళు దేవతల వైద్యులు — వేదంలో అన్నిటికంటే ముఖ్యంగా రక్షకులు. అందరూ ఆశ వదులుకున్నవాళ్ళ కోసం వాళ్ళు వస్తారు."],
   ["p", "Hymn 1.116 is almost entirely a list of these rescues, one after another, verse after verse — as if the poet were saying, “You did this, and this, and this; so do it for us too.” For a boy whose father had been tied to a raft and pushed into a river, it is hard not to hear something personal in it.", "1.116 సూక్తం దాదాపు పూర్తిగా ఈ రక్షణల జాబితాయే — ఒకదాని తర్వాత ఒకటి, ఋక్కు తర్వాత ఋక్కు — “మీరు ఇది చేశారు, ఇది చేశారు, ఇది చేశారు; మా కోసం కూడా చేయండి” అని కవి అంటున్నట్టుంది. తండ్రిని తెప్పకు కట్టి నదిలోకి తోసేసిన పిల్లవాడు చెప్పిన ఈ మాటల్లో ఏదో వ్యక్తిగతమైనది వినిపించకుండా ఉండదు."]
  ],
  [
   ["h", "Lost at sea, bound in the water", "సముద్రంలో తప్పిపోయినవాడు, నీటిలో కట్టబడినవాడు"],
   ["p", "First comes {bhujyu|Bhujyu}, son of Tugra. His father left him in the sea, the hymn says, “as a dying man leaves his wealth”. For three nights and three days the Aśvins carried him over the waters in flying ships, and brought him home to shore in a ship with a hundred oars — where there was nothing to hold on to, nothing to stand on.", "మొదట తుగ్రుని కుమారుడు {bhujyu|భుజ్యుడు}. “చనిపోతున్నవాడు తన ధనాన్ని వదిలినట్టు” అతని తండ్రి అతన్ని సముద్రంలో వదిలేశాడని సూక్తం చెబుతుంది. మూడు రాత్రులు, మూడు పగళ్ళు అశ్వినులు ఎగిరే ఓడలలో అతన్ని నీటి మీదుగా మోసుకెళ్ళి, వంద తెడ్లు గల ఓడలో ఒడ్డుకు చేర్చారు — పట్టుకోవడానికి ఏమీ లేని, నిలబడడానికి నేల లేని చోటు నుండి."],
   ["p", "Then {rebha|Rebha}, a singer whom enemies had bound and thrown into the waters. He lay there ten nights and nine days, and the Aśvins lifted him out “as one lifts soma with a ladle”. And Vandana, buried in a pit, they dug out like hidden treasure.", "తర్వాత {rebha|రేభుడు} — శత్రువులు కట్టి నీటిలో పడేసిన ఒక గాయకుడు. పది రాత్రులు, తొమ్మిది పగళ్ళు అక్కడే పడి ఉన్నాడు; “గరిటెతో సోమాన్ని పైకి తీసినట్టు” అశ్వినులు అతన్ని పైకి తీశారు. గుంతలో పూడ్చిపెట్టిన వందనుణ్ణి దాచిన నిధిని తవ్వి తీసినట్టు బయటకు తీశారు."]
  ],
  [
   ["h", "The burning pit, the old man made young", "మండే గుంత, యువకుడైన ముసలివాడు"],
   ["p", "The seer {atri|Atri}, shut in a pit of scorching heat, they cooled with snow and brought out to food and strength. {cyavana|Cyavana}, grown old and abandoned, they stripped of his old age “like a cloak”, made him young again, and made him a husband fit for young wives. These are stories told in full elsewhere in this book; in Kakṣīvat's hymn they are two lines among many.", "కాలిపోయే వేడి గుంతలో మూసి ఉంచిన {atri|అత్రి} ఋషిని వాళ్ళు మంచుతో చల్లబరిచి, ఆహారానికీ బలానికీ బయటకు తెచ్చారు. ముసలివాడై ఒంటరిగా వదిలేయబడిన {cyavana|చ్యవనుని} ముసలితనాన్ని “ఒక అంగీలా” వలిచేసి, మళ్ళీ యువకుణ్ణి చేశారు. ఈ కథలు ఈ పుస్తకంలోనే వేరే చోట పూర్తిగా ఉన్నాయి; కక్షీవంతుని సూక్తంలో అవి ఎన్నో వాటిలో రెండు పంక్తులు మాత్రమే."],
   ["sglink", "Atri in the pit of fire", "అగ్ని గుంతలో అత్రి", "at-2"],
   ["sglink", "Cyavana made young — Three Alike in the Lake", "చ్యవనుడు యువకుడవడం — సరస్సులో ముగ్గురు ఒకేలా", "cy-4"],
   ["p", "And {dadhichi|Dadhyañc}, the son of Atharvan, who taught the Aśvins the secret “honey-knowledge” through a horse's head they had given him — Kakṣīvat names him too.", "అశ్వినులు అమర్చిన గుర్రపు తల ద్వారా వాళ్ళకు రహస్యమైన “మధు విద్య” నేర్పిన అథర్వణుని కుమారుడు {dadhichi|దధ్యంచుణ్ణి} (దధీచిని) కూడా కక్షీవంతుడు పేర్కొంటాడు."],
   ["sglink", "The Horse's Head — the Honey-Knowledge", "గుర్రపు తల — మధు విద్య", "dd-2"]
  ],
  [
   ["h", "An iron leg, a golden-handed son", "ఇనుప కాలు, బంగారు చేతుల కొడుకు"],
   ["p", "{vishpala|Viśpalā} lost her leg in battle, “like the wing of a bird”; at once the Aśvins fitted her with a leg of iron, so that she could go on running in the race. {vadhrimati|Vadhrimatī}, whose husband could give her no child, called on them, and they gave her a son, Hiraṇyahasta — “Golden-hand”. A quail caught in a wolf's jaws, they set free. Whoever cried out — man or woman, seer or bird — the Aśvins heard.", "{vishpala|విశ్పల} యుద్ధంలో “పక్షి రెక్కలా” తన కాలు పోగొట్టుకుంది; వెంటనే అశ్వినులు ఆమెకు ఇనుప కాలు అమర్చారు — ఆమె పందెంలో పరుగు కొనసాగించగలిగేలా. భర్త వల్ల సంతానం కలగని {vadhrimati|వధ్రిమతి} వాళ్ళను పిలిచింది; వాళ్ళు ఆమెకు హిరణ్యహస్తుడు — “బంగారు చేయి” — అనే కొడుకును ఇచ్చారు. తోడేలు నోట్లో చిక్కిన ఒక పిట్టను విడిపించారు. ఎవరు మొర పెట్టినా — మగైనా, ఆడైనా, ఋషైనా, పక్షైనా — అశ్వినులు విన్నారు."],
   ["dyk", "🦿", "Viśpalā's iron leg in Ṛgveda 1.116 is often called the oldest mention of an artificial limb in any literature.", "ఋగ్వేదం 1.116లోని విశ్పల ఇనుప కాలును ప్రపంచ సాహిత్యంలోనే కృత్రిమ అవయవం గురించిన అతి ప్రాచీన ప్రస్తావనగా తరచూ చెబుతారు."],
   ["src", "Ṛgveda 1.116 (Bhujyu son of Tugra; Rebha; Vandana; Atri in the hot pit; Cyavana made young; Dadhyañc and the horse's head; the quail and the wolf; Viśpalā's iron leg; Vadhrimatī and Hiraṇyahasta), with the same deeds recalled again in 1.117–1.120 — hymns of Kakṣīvat per the Anukramaṇī.", "ఋగ్వేదం 1.116 (తుగ్రుని కుమారుడు భుజ్యుడు; రేభుడు; వందనుడు; వేడి గుంతలో అత్రి; యువకుడైన చ్యవనుడు; దధ్యంచుడు, గుర్రపు తల; పిట్ట, తోడేలు; విశ్పల ఇనుప కాలు; వధ్రిమతి, హిరణ్యహస్తుడు); ఇవే కార్యాలు 1.117–1.120లో మళ్ళీ చెప్పబడతాయి — అనుక్రమణి ప్రకారం ఇవి కక్షీవంతుని సూక్తాలు."]
  ]
 ],
 remember: [
  ["Kakṣīvat's first five hymns (1.116–1.120) are to the {ashvins|Aśvins}, the healer twins.", "కక్షీవంతుని మొదటి ఐదు సూక్తాలు (1.116–1.120) వైద్య కవలలైన {ashvins|అశ్వినీ దేవతలకు}."],
  ["They saved {bhujyu|Bhujyu} at sea, {rebha|Rebha} in the waters, {atri|Atri} in the pit, and made {cyavana|Cyavana} young.", "వాళ్ళు సముద్రంలో {bhujyu|భుజ్యుణ్ణి}, నీటిలో {rebha|రేభుణ్ణి}, గుంతలో {atri|అత్రిని} కాపాడారు; {cyavana|చ్యవనుణ్ణి} యువకుణ్ణి చేశారు."],
  ["They gave {vishpala|Viśpalā} a leg of iron.", "{vishpala|విశ్పలకు} ఇనుప కాలు అమర్చారు."]
 ],
 think: ["Kakṣīvat praised gods who rescue those everyone else has given up on. Who in your life would you call a rescuer like that?", "అందరూ ఆశ వదులుకున్నవాళ్ళను కాపాడే దేవతలను కక్షీవంతుడు స్తుతించాడు. మీ జీవితంలో అలాంటి రక్షకుడు అని ఎవరిని అంటారు?"]
},
{
 id: "ksv-5", sage: "kakshivan", n: 5, order: 6705, date: "2026-12-10",
 title: "Wine from a Horse's Hoof — Kakṣīvat Among the Rescued", titleTe: "గుర్రపు గిట్ట నుండి మధువు — రక్షింపబడినవారిలో కక్షీవంతుడు",
 src: "Ṛgveda 1.116.7, 1.117 · Ṛgveda 1.51.13 · Ṛgveda 8.9",
 who: ["kakshivat", "ashvins", "rijrashva", "indra", "vrcaya", "dirghatamas"],
 pages: [
  [
   ["p", "In the middle of that long list in hymn 1.116 there is one rescue that is the poet's own. “To the singer Kakṣīvat, the Pajriya,” the verse says, the Aśvins gave abundance: from the hoof of a strong horse, as from a strainer, they poured out a hundred jars of strong drink. It is a strange, bright picture — a horse's hoof turned into a fountain — and the poet puts himself in it among the saved.", "1.116 సూక్తంలోని ఆ పొడవైన జాబితా మధ్యలో కవికి సొంతమైన ఒక రక్షణ ఉంది. “గాయకుడైన పజ్రియ కక్షీవంతునికి” అశ్వినులు సమృద్ధిని ఇచ్చారని ఆ ఋక్కు చెబుతుంది: బలమైన గుర్రపు గిట్ట నుండి, వడపోత జల్లెడ నుండి వచ్చినట్టు, వంద కుండల మధువును పోశారు. ఇది ఒక విచిత్రమైన, వెలుగులు నిండిన చిత్రం — గుర్రపు గిట్ట ఊటగా మారడం — కవి తనను తాను రక్షింపబడినవారిలో నిలుపుకుంటాడు."],
   ["p", "The hymn does not tell what trouble Kakṣīvat was in, or why he needed help. It only says he called and they answered. That is how the Ṛgveda often speaks: it gives the shining moment and leaves the rest untold. We should not make up the rest.", "కక్షీవంతునికి ఏ కష్టం వచ్చిందో, అతనికి సాయం ఎందుకు అవసరమైందో సూక్తం చెప్పదు. అతను పిలిచాడు, వాళ్ళు పలికారు — అంతే చెబుతుంది. ఋగ్వేదం తరచూ ఇలాగే మాట్లాడుతుంది: వెలిగే ఆ ఒక్క క్షణాన్ని ఇచ్చి, మిగతాదాన్ని చెప్పకుండా వదిలేస్తుంది. ఆ మిగతాదాన్ని మనం కల్పించకూడదు."]
  ],
  [
   ["h", "The boy blinded by his father", "తండ్రి గుడ్డివాణ్ణి చేసిన పిల్లవాడు"],
   ["p", "In the next hymn, 1.117, Kakṣīvat tells one rescue at greater length, and it is a hard one. A young man named {rijrashva|Ṛjrāśva} gave away a hundred and one sheep, cut up, to a she-wolf. His father was so angry that he made his own son blind. Then the she-wolf herself called on the Aśvins for the boy who had fed her — and they gave Ṛjrāśva back his eyes, so that he could see the light again.", "తర్వాతి సూక్తం 1.117లో కక్షీవంతుడు ఒక రక్షణను కాస్త వివరంగా చెబుతాడు — అది కఠినమైనది. {rijrashva|ఋజ్రాశ్వుడు} అనే యువకుడు నూటొక్క గొర్రెలను కోసి ఒక ఆడ తోడేలుకు ఇచ్చేశాడు. అతని తండ్రికి ఎంత కోపం వచ్చిందంటే సొంత కొడుకునే గుడ్డివాణ్ణి చేశాడు. అప్పుడు తనకు ఆహారం పెట్టిన ఆ పిల్లవాడి కోసం ఆ ఆడ తోడేలే అశ్వినులను పిలిచింది — వాళ్ళు ఋజ్రాశ్వునికి చూపు తిరిగి ఇచ్చారు; అతను మళ్ళీ వెలుగును చూశాడు."],
   ["p", "The son of the blind Dīrghatamas, singing of a boy blinded by his own father and given sight by the healer gods — once again it is hard not to feel how close these stories lie to his own family's.", "గుడ్డివాడైన దీర్ఘతముని కుమారుడు, సొంత తండ్రి చేతిలో గుడ్డివాడై వైద్య దేవతల వల్ల చూపు పొందిన పిల్లవాడి గురించి పాడుతున్నాడు — ఈ కథలు అతని సొంత కుటుంబ కథకు ఎంత దగ్గరగా ఉన్నాయో మళ్ళీ అనిపించకుండా ఉండదు."]
  ],
  [
   ["h", "What other seers said of him", "ఇతర ఋషులు అతని గురించి చెప్పినది"],
   ["p", "Other poets of the Ṛgveda also remembered the Aśvins' kindness to Kakṣīvat. A hymn of the eighth book (8.9) asks the twins to listen now “as when Kakṣīvat called you, and the seer Vyaśva, and when Dīrghatamas called you” — father and son named side by side as men whose prayers were heard.", "ఋగ్వేదంలోని ఇతర కవులు కూడా అశ్వినులు కక్షీవంతునిపై చూపిన దయను గుర్తుంచుకున్నారు. ఎనిమిదో మండలంలోని ఒక సూక్తం (8.9) “కక్షీవంతుడు మిమ్మల్ని పిలిచినప్పుడు, వ్యశ్వ ఋషి పిలిచినప్పుడు, దీర్ఘతముడు పిలిచినప్పుడు వచ్చినట్టే” ఇప్పుడూ వినమని ఆ కవలలను కోరుతుంది — ప్రార్థనలు ఫలించినవారిగా తండ్రీ కొడుకులు పక్కపక్కనే పేర్కొనబడ్డారు."],
   ["p", "And a hymn to {indra|Indra} in the first book (1.51), by the seer Savya of the Aṅgiras family, says that Indra gave the young {vrcaya|Vṛcayā} as wife to “great Kakṣīvat, the eloquent one, who pressed the soma”. Elsewhere in the Veda Kakṣīvat is pictured as an old man; here he is given a young bride as a gift of the god. Nothing more is told of her.", "మొదటి మండలంలో అంగిరస వంశపు సవ్య ఋషి చెప్పిన ఒక {indra|ఇంద్ర} సూక్తం (1.51), “సోమం పిండిన, వాక్చతురుడైన మహా కక్షీవంతునికి” ఇంద్రుడు యువతి అయిన {vrcaya|వృచయను} భార్యగా ఇచ్చాడని చెబుతుంది. వేదంలో వేరే చోట కక్షీవంతుణ్ణి ముసలివాడిగా చూపిస్తారు; ఇక్కడ దేవుని కానుకగా అతనికి ఒక యువ వధువు లభిస్తుంది. ఆమె గురించి ఇంకేమీ చెప్పబడలేదు."],
   ["src", "Ṛgveda 1.116.7 (the Aśvins pour a hundred jars from the horse's hoof for Kakṣīvat the Pajriya); 1.117 (Ṛjrāśva blinded by his father and healed at the she-wolf's call). Ṛgveda 8.9 (“when Kakṣīvat called you … when Dīrghatamas called you”). Ṛgveda 1.51.13 (Indra gives Vṛcayā to Kakṣīvat; hymn of Savya Āṅgirasa).", "ఋగ్వేదం 1.116.7 (పజ్రియ కక్షీవంతుని కోసం అశ్వినులు గుర్రపు గిట్ట నుండి వంద కుండలు పోయడం); 1.117 (తండ్రి గుడ్డివాణ్ణి చేసిన ఋజ్రాశ్వుడు, ఆడ తోడేలు పిలుపుతో స్వస్థత). ఋగ్వేదం 8.9 (“కక్షీవంతుడు పిలిచినప్పుడు … దీర్ఘతముడు పిలిచినప్పుడు”). ఋగ్వేదం 1.51.13 (ఇంద్రుడు కక్షీవంతునికి వృచయను ఇవ్వడం; సవ్య ఆంగిరసుని సూక్తం)."]
  ]
 ],
 remember: [
  ["In Ṛgveda 1.116 the {ashvins|Aśvins} pour a hundred jars from a horse's hoof for Kakṣīvat.", "ఋగ్వేదం 1.116లో {ashvins|అశ్వినులు} కక్షీవంతుని కోసం గుర్రపు గిట్ట నుండి వంద కుండలు పోస్తారు."],
  ["{rijrashva|Ṛjrāśva}, blinded by his father, was healed when a she-wolf called the Aśvins.", "తండ్రి గుడ్డివాణ్ణి చేసిన {rijrashva|ఋజ్రాశ్వుడు}, ఆడ తోడేలు అశ్వినులను పిలిచినప్పుడు స్వస్థుడయ్యాడు."],
  ["{indra|Indra} gave {vrcaya|Vṛcayā} to Kakṣīvat as his wife (Ṛgveda 1.51).", "{indra|ఇంద్రుడు} {vrcaya|వృచయను} కక్షీవంతునికి భార్యగా ఇచ్చాడు (ఋగ్వేదం 1.51)."]
 ],
 think: ["In Ṛjrāśva's story it is a wild animal, not a person, that speaks up for the boy. Why do you think the hymn tells it that way?", "ఋజ్రాశ్వుని కథలో ఆ పిల్లవాడి తరఫున మాట్లాడింది ఒక మనిషి కాదు, అడవి జంతువు. సూక్తం అలా ఎందుకు చెప్పిందని మీరు అనుకుంటున్నారు?"]
},
{
 id: "ksv-6", sage: "kakshivan", n: 6, order: 6706, date: "2026-12-10",
 title: "Dawn, the Same and Always New", titleTe: "ఉషస్సు — ఎప్పుడూ అదే, ఎప్పుడూ కొత్తదే",
 src: "Ṛgveda 1.123–1.124 · Ṛgveda 1.121–1.122",
 who: ["kakshivat", "ushas", "indra", "varuna"],
 pages: [
  [
   ["p", "After the Aśvins, Kakṣīvat's hymns turn to {indra|Indra} (1.121) and to all the gods together (1.122). They are hard, crowded hymns, full of old names and riddling turns. But then come two of the loveliest hymns in the whole Ṛgveda, 1.123 and 1.124, both to {ushas|Uṣas}, the goddess Dawn.", "అశ్వినుల తర్వాత కక్షీవంతుని సూక్తాలు {indra|ఇంద్రుని} వైపు (1.121), దేవతలందరి వైపు (1.122) తిరుగుతాయి. అవి కష్టమైన, ఎన్నో పాత పేర్లతో, పొడుపు కథల మలుపులతో నిండిన సూక్తాలు. కానీ తర్వాత ఋగ్వేదం మొత్తంలోనే అతి సుందరమైన రెండు సూక్తాలు — 1.123, 1.124 — వస్తాయి; రెండూ ఉషాదేవత {ushas|ఉషస్సుకు}."],
   ["p", "The first opens with a chariot being yoked: the wide chariot of Dawn is ready, the gods have climbed onto it, and she rises out of the darkness to bring light to the houses of men. She is the daughter of Heaven, the sister of Bhaga, the kinswoman of {varuna|Varuṇa}. She comes to every house, and she passes over no one.", "మొదటి సూక్తం రథానికి గుర్రాలు కట్టడంతో మొదలవుతుంది: ఉషస్సు విశాలమైన రథం సిద్ధంగా ఉంది, దేవతలు దాని మీదికి ఎక్కారు; ఆమె చీకటి నుండి లేచి మనుషుల ఇళ్ళకు వెలుగు తెస్తుంది. ఆమె ఆకాశపు కుమార్తె, భగుని సోదరి, {varuna|వరుణుని} బంధువు. ఆమె ప్రతి ఇంటికీ వస్తుంది; ఎవరినీ దాటి వెళ్ళదు."]
  ],
  [
   ["h", "Two sisters, Night and Dawn", "ఇద్దరు అక్కచెల్లెళ్ళు — రాత్రి, ఉషస్సు"],
   ["p", "One goes away and another comes near, the hymn says: two of different colour, Night and Dawn, move on together, one after the other. They are sisters, and the next hymn says how they share the sky: Night gives up her place to her elder sister and goes away, and Dawn steps in. And then one of the Ṛgveda's most remembered thoughts: alike today, alike tomorrow, the dawns keep the ancient law of Varuṇa. Each morning she is the same Dawn as on the first day of the world — and each morning she is new.", "ఒకరు దూరంగా వెళ్తారు, మరొకరు దగ్గరకు వస్తారు అని సూక్తం చెబుతుంది: వేర్వేరు రంగుల ఇద్దరు — రాత్రి, ఉషస్సు — ఒకరి వెంట ఒకరు సాగిపోతారు. వాళ్ళు అక్కచెల్లెళ్ళు; ఆకాశాన్ని ఎలా పంచుకుంటారో తర్వాతి సూక్తం చెబుతుంది: రాత్రి తన అక్కకు చోటిచ్చి వెళ్ళిపోతుంది, ఉషస్సు అడుగు పెడుతుంది. తర్వాత ఋగ్వేదంలో బాగా గుర్తుండిపోయిన ఆలోచనల్లో ఒకటి: ఈ రోజూ అలాగే, రేపూ అలాగే — ఉషస్సులు వరుణుని ప్రాచీన నియమాన్ని పాటిస్తాయి. ప్రతి ఉదయం ఆమె ప్రపంచపు మొదటి రోజున ఉన్న అదే ఉషస్సు — ప్రతి ఉదయమూ కొత్తదే."],
   ["p", "The poet watches her the way a family watches a bride: she comes forward bright and adorned, showing her beauty, smiling, like a young woman whom her mother has dressed. She wakes those who were sleeping, sends every creature off to its work, and sets the birds flying from their nests.", "ఒక కుటుంబం పెళ్ళికూతురిని చూసినట్టు కవి ఆమెను చూస్తాడు: ఆమె మెరుస్తూ, అలంకరించుకుని, తన అందాన్ని చూపిస్తూ, నవ్వుతూ ముందుకు వస్తుంది — తల్లి అలంకరించిన ఒక యువతిలా. నిద్రపోతున్నవాళ్ళను లేపుతుంది, ప్రతి ప్రాణినీ దాని పనికి పంపుతుంది, గూళ్ళలోంచి పక్షులను ఎగరేస్తుంది."]
  ],
  [
   ["h", "The days she takes with her", "ఆమె తనతో తీసుకెళ్ళే రోజులు"],
   ["p", "But Kakṣīvat sees the other side too. The same dawn that wakes the world also wears away the lifetimes of men. Every morning that comes is one morning fewer. The hymns do not say this sadly; they simply set it beside the beauty, as a wise old man would. Dawn gives light to all, and asks each person to use the day well — to light the fire, to give, to do good — before she returns tomorrow, the same and new.", "కానీ కక్షీవంతుడు మరో వైపు కూడా చూస్తాడు. లోకాన్ని మేల్కొలిపే అదే ఉషస్సు మనుషుల ఆయుష్షును కూడా అరగదీస్తుంది. వచ్చే ప్రతి ఉదయమూ ఒక ఉదయం తక్కువే. సూక్తాలు దీన్ని దుఃఖంతో చెప్పవు; ఒక జ్ఞాని అయిన పెద్దాయనలా అందం పక్కనే దీన్ని ఉంచుతాయి. ఉషస్సు అందరికీ వెలుగునిస్తుంది; ఆమె రేపు మళ్ళీ — అదే, కొత్తదే — రాకముందే ఆ రోజును బాగా ఉపయోగించుకోమని — అగ్నిని వెలిగించమని, దానం చేయమని, మంచి చేయమని — ప్రతి ఒక్కరినీ కోరుతుంది."],
   ["dyk", "🌄", "Telugu families still call the hour before sunrise ఉషఃకాలం — the time of Uṣas — and the name Uṣā (ఉష) given to so many Telugu girls is the name of this same goddess.", "సూర్యోదయానికి ముందు సమయాన్ని తెలుగు ఇళ్ళలో ఇప్పటికీ ఉషఃకాలం అంటారు — ఉషస్సు సమయం. ఎంతోమంది తెలుగు ఆడపిల్లలకు పెట్టే ఉష అనే పేరు ఈ దేవత పేరే."],
   ["src", "Ṛgveda 1.121 (to Indra) and 1.122 (to the All-Gods). Ṛgveda 1.123 and 1.124 (to Uṣas: the yoked chariot; daughter of Heaven, sister of Bhaga, kin of Varuṇa; Night and Dawn as sisters, Night yielding her place to the elder; “alike today, alike tomorrow”; Dawn like an adorned young woman; she wakes the creatures and wears away the lifetimes of men) — hymns of Kakṣīvat per the Anukramaṇī.", "ఋగ్వేదం 1.121 (ఇంద్రునికి), 1.122 (విశ్వేదేవతలకు). ఋగ్వేదం 1.123, 1.124 (ఉషస్సుకు: రథానికి గుర్రాలు కట్టడం; ఆకాశపు కుమార్తె, భగుని సోదరి, వరుణుని బంధువు; అక్కకు చోటిచ్చే రాత్రి — అక్కచెల్లెళ్ళైన రాత్రి, ఉషస్సు; “ఈ రోజూ అలాగే, రేపూ అలాగే”; అలంకరించుకున్న యువతిలా ఉషస్సు; ప్రాణులను మేల్కొలపడం, మనుషుల ఆయుష్షును అరగదీయడం) — అనుక్రమణి ప్రకారం కక్షీవంతుని సూక్తాలు."]
  ]
 ],
 remember: [
  ["Ṛgveda 1.123 and 1.124, Kakṣīvat's hymns to {ushas|Uṣas}, are among the most beautiful in the Veda.", "{ushas|ఉషస్సుకు} కక్షీవంతుడు చెప్పిన ఋగ్వేదం 1.123, 1.124 వేదంలోని అతి సుందరమైన సూక్తాలలో కొన్ని."],
  ["Night and Dawn are sisters: Night gives way, and Dawn steps in.", "రాత్రి, ఉషస్సు అక్కచెల్లెళ్ళు: రాత్రి చోటిస్తుంది, ఉషస్సు అడుగు పెడుతుంది."],
  ["Dawn is “alike today, alike tomorrow” — the same, yet always new.", "ఉషస్సు “ఈ రోజూ అలాగే, రేపూ అలాగే” — అదే, అయినా ఎప్పుడూ కొత్తదే."]
 ],
 think: ["Every dawn is the same and every dawn is new. Is there something in your own day that is like that?", "ప్రతి ఉదయమూ అదే, ప్రతి ఉదయమూ కొత్తదే. మీ రోజులో అలాంటిది ఏదైనా ఉందా?"]
},
{
 id: "ksv-7", sage: "kakshivan", n: 7, order: 6707, date: "2026-12-10",
 title: "Ghoṣā, Who Waited in Her Father's House", titleTe: "తండ్రి ఇంట్లో ఎదురుచూసిన ఘోష",
 src: "Ṛgveda 1.117.7 · Ṛgveda 10.39–41 · Bṛhaddevatā",
 who: ["ghosha", "kakshivat", "ashvins", "suhastya"],
 pages: [
  [
   ["p", "Kakṣīvat had a daughter, {ghosha|Ghoṣā}. She is one of the very few women whose own hymns are kept in the Ṛgveda: two hymns of the tenth book, 10.39 and 10.40, are hers, and in the old lists she is named *Ghoṣā Kākṣīvatī*, “Ghoṣā, daughter of Kakṣīvat”.", "కక్షీవంతునికి {ghosha|ఘోష} అనే కుమార్తె ఉంది. ఋగ్వేదంలో సొంత సూక్తాలు నిలిచిన అతి కొద్దిమంది స్త్రీలలో ఆమె ఒకరు: పదో మండలంలోని రెండు సూక్తాలు — 10.39, 10.40 — ఆమెవి. పాత జాబితాలలో ఆమెను *ఘోషా కాక్షీవతీ* — “కక్షీవంతుని కుమార్తె ఘోష” — అని పేర్కొంటారు."],
   ["p", "The Bṛhaddevatā tells her story. Ghoṣā suffered from a disease of the skin. Because of it no one would marry her, and she lived on unmarried in her father's house, year after year, until she was growing old. She had no husband and no child, and she grieved over it.", "బృహద్దేవత ఆమె కథ చెబుతుంది. ఘోషకు చర్మ వ్యాధి ఉండేది. అందువల్ల ఆమెను ఎవరూ పెళ్ళి చేసుకోలేదు; ఏళ్ళ తరబడి తండ్రి ఇంట్లోనే పెళ్ళి కాకుండా ఉండిపోయింది — ముసలితనం దగ్గర పడే వరకు. ఆమెకు భర్త లేడు, బిడ్డ లేడు; దాని గురించి ఆమె దుఃఖించింది."]
  ],
  [
   ["h", "She turned to her father's gods", "తండ్రి దేవతలను ఆశ్రయించింది"],
   ["p", "Then, the Bṛhaddevatā says, she thought of the Aśvins — the very gods her father had praised so often, the healers who came for the forgotten. She made two hymns to them. In them she calls the twins to her as a child calls its parents, recalls the rescues her father had sung — the old man made young, the drowning man drawn from the sea — and asks for the same help for herself.", "అప్పుడు ఆమెకు అశ్వినులు గుర్తొచ్చారని బృహద్దేవత చెబుతుంది — తన తండ్రి అంత తరచుగా స్తుతించిన దేవతలు, మరచిపోబడినవాళ్ళ కోసం వచ్చే వైద్యులు. ఆమె వాళ్ళ మీద రెండు సూక్తాలు చెప్పింది. వాటిలో బిడ్డ తల్లిదండ్రులను పిలిచినట్టు ఆ కవలలను పిలుస్తుంది; తన తండ్రి పాడిన రక్షణలను — ముసలివాడు యువకుడవడం, మునిగిపోతున్నవాడిని సముద్రం నుండి బయటకు తీయడం — గుర్తు చేసుకుని, తనకూ అదే సాయం కోరుతుంది."],
   ["p", "The Aśvins came. They healed her skin and gave her back her youth and beauty, and she was married and bore a son. The father had sung of other people's rescues; now the healers had come into his own house.", "అశ్వినులు వచ్చారు. ఆమె చర్మాన్ని స్వస్థపరచి, ఆమెకు యౌవనాన్నీ అందాన్నీ తిరిగి ఇచ్చారు; ఆమెకు పెళ్ళయింది, ఒక కొడుకు పుట్టాడు. తండ్రి ఇతరుల రక్షణల గురించి పాడాడు; ఇప్పుడు ఆ వైద్యులు అతని సొంత ఇంటికే వచ్చారు."]
  ],
  [
   ["h", "A verse in her father's own hymn", "తండ్రి సూక్తంలోనే ఒక ఋక్కు"],
   ["p", "There is something striking here. In hymn 1.117 — one of Kakṣīvat's own — there is a verse that says to the Aśvins: “To Ghoṣā too, who was growing old sitting in her father's house, you gave a husband.” So the daughter's healing is sung in the father's hymn as one more of the Aśvins' great deeds. Whether Kakṣīvat lived to see it and added it, or the verse came to his hymn later, the books do not say; but there it stands, the father's words and the daughter's story together.", "ఇక్కడ ఒక ఆశ్చర్యకరమైన విషయం ఉంది. కక్షీవంతుని సొంత సూక్తమైన 1.117లో అశ్వినులతో ఇలా చెప్పే ఒక ఋక్కు ఉంది: “తండ్రి ఇంట్లో కూర్చుని ముసలిదవుతున్న ఘోషకు కూడా మీరు భర్తను ఇచ్చారు.” అంటే కుమార్తె స్వస్థత, అశ్వినుల గొప్ప కార్యాలలో మరొకటిగా తండ్రి సూక్తంలోనే పాడబడింది. కక్షీవంతుడు దాన్ని చూసేంత కాలం బ్రతికి ఆ ఋక్కు చేర్చాడా, లేక తర్వాత అది అతని సూక్తంలో చేరిందా — గ్రంథాలు చెప్పవు; కానీ అది అక్కడే ఉంది — తండ్రి మాటలూ కుమార్తె కథా కలిసి."],
   ["p", "And the very next hymn after Ghoṣā's two, Ṛgveda 10.41, is given by the Anukramaṇī to {suhastya|Suhastya}, “son of Ghoṣā”. So three generations of Kakṣīvat's line — four, counting blind Dīrghatamas — speak in the Veda.", "ఘోష రెండు సూక్తాల తర్వాత వెంటనే వచ్చే ఋగ్వేదం 10.41ను అనుక్రమణి “ఘోష కుమారుడు” {suhastya|సుహస్త్యునికి} ఇస్తుంది. అంటే కక్షీవంతుని వంశంలోని మూడు తరాలు — గుడ్డి దీర్ఘతముణ్ణి కలుపుకుంటే నాలుగు — వేదంలో మాట్లాడుతాయి."],
   ["sglink", "Kakṣīvat and Ghoṣā — the Seer's Children (in Dīrghatamas' story)", "కక్షీవంతుడు, ఘోష — ఋషి సంతానం (దీర్ఘతముని కథలో)", "dgt-8"],
   ["src", "Ṛgveda 1.117.7 (the Aśvins give a husband to Ghoṣā, growing old in her father's house). Ṛgveda 10.39–40 (hymns of Ghoṣā Kākṣīvatī to the Aśvins); 10.41 (Suhastya, son of Ghoṣā), per the Anukramaṇī. Bṛhaddevatā (Ghoṣā's skin disease, her long wait in her father's house, her hymns, her healing, marriage and son).", "ఋగ్వేదం 1.117.7 (తండ్రి ఇంట్లో ముసలిదవుతున్న ఘోషకు అశ్వినులు భర్తను ఇవ్వడం). ఋగ్వేదం 10.39–40 (అశ్వినులపై ఘోషా కాక్షీవతి సూక్తాలు); 10.41 (ఘోష కుమారుడు సుహస్త్యుడు) — అనుక్రమణి ప్రకారం. బృహద్దేవత (ఘోష చర్మ వ్యాధి, తండ్రి ఇంట్లో సుదీర్ఘ నిరీక్షణ, ఆమె సూక్తాలు, స్వస్థత, వివాహం, కుమారుడు)."]
  ]
 ],
 remember: [
  ["{ghosha|Ghoṣā}, Kakṣīvat's daughter, is a woman seer of Ṛgveda 10.39–40.", "కక్షీవంతుని కుమార్తె {ghosha|ఘోష} ఋగ్వేదం 10.39–40 ద్రష్టి."],
  ["The {ashvins|Aśvins} healed her, and she married and had a son, {suhastya|Suhastya}.", "{ashvins|అశ్వినులు} ఆమెను స్వస్థపరిచారు; ఆమెకు పెళ్ళయి {suhastya|సుహస్త్యుడు} అనే కొడుకు పుట్టాడు."],
  ["Her father's own hymn (1.117.7) sings of her healing.", "ఆమె స్వస్థత గురించి తండ్రి సొంత సూక్తమే (1.117.7) పాడుతుంది."]
 ],
 think: ["Ghoṣā prayed to the same gods her father had praised. What do you think she learned from growing up in his house?", "తన తండ్రి స్తుతించిన దేవతలనే ఘోష ప్రార్థించింది. అతని ఇంట్లో పెరగడం వల్ల ఆమె ఏం నేర్చుకుని ఉంటుందని మీరు అనుకుంటున్నారు?"]
},
{
 id: "ksv-8", sage: "kakshivan", n: 8, order: 6708, date: "2026-12-10",
 title: "A Servant's Son Among the Ṛṣis — How Kakṣīvat Is Remembered", titleTe: "ఋషులలో దాసి కుమారుడు — కక్షీవంతుణ్ణి ఎలా గుర్తుంచుకుంటారు",
 src: "Ṛgveda 1.18.1, 4.26.1 and Maṇḍala 9 · Matsya & Vāyu Purāṇas",
 who: ["kakshivat", "medhatithikanva", "vamadeva", "usij", "dirghatamas", "ghosha"],
 pages: [
  [
   ["p", "How did the Veda's other poets speak of Kakṣīvat? Again and again, as a model — the seer whom the gods favoured and kings rewarded. The clearest is the first verse of hymn 1.18, by {medhatithikanva|Medhātithi Kāṇva}, still chanted today:", "వేదంలోని ఇతర కవులు కక్షీవంతుని గురించి ఎలా మాట్లాడారు? మళ్ళీ మళ్ళీ ఒక ఆదర్శంగా — దేవతలు అనుగ్రహించిన, రాజులు సత్కరించిన ద్రష్టగా. అందులో స్పష్టమైనది {medhatithikanva|మేధాతిథి కాణ్వుడు} చెప్పిన 1.18 సూక్తపు మొదటి ఋక్కు — ఈ రోజుకీ పఠించబడేది:"],
   ["sloka", ["సోమానం స్వరణం కృణుహి బ్రహ్మణస్పతే ।", "కక్షీవంతం య ఔశిజః ॥"], ["somānaṃ svaraṇaṃ kṛṇuhi brahmaṇas pate |", "kakṣīvantaṃ ya auśijaḥ ||"], "“O Brahmaṇaspati, make the one who presses the soma shine with fame — like Kakṣīvat, the son of Uśij.” (Ṛgveda 1.18.1)", "“ఓ బ్రహ్మణస్పతీ, సోమం పిండేవాణ్ణి కీర్తితో ప్రకాశింపజేయి — ఉశిజ కుమారుడైన కక్షీవంతునిలా.” (ఋగ్వేదం 1.18.1)"],
   ["p", "A hymn of the ninth book, to Soma, speaks of “Kakṣīvat of a hundred winters” — a seer who lived to a great age. And at the start of the fourth book's hymn 4.26, a voice that the Upaniṣads hear as {vamadeva|Vāmadeva}'s, knowing himself one with all, says: “I was Manu, I was the Sun; I am the wise seer Kakṣīvat.” To be the Self of all, for that poet, was to be Kakṣīvat too.", "తొమ్మిదో మండలంలో సోముని మీద ఒక సూక్తం “వంద చలికాలాల కక్షీవంతుడు” అని చెబుతుంది — చాలా దీర్ఘాయుష్షు పొందిన ద్రష్ట. నాలుగో మండలపు 4.26 సూక్తం మొదట్లో — ఉపనిషత్తులు {vamadeva|వామదేవునిదిగా} వినే, అందరితో ఒకటైన తనను తెలుసుకున్న ఒక స్వరం — ఇలా అంటుంది: “నేను మనువును, నేను సూర్యుడను; జ్ఞాని అయిన కక్షీవంత ఋషిని నేనే.” అందరి ఆత్మగా ఉండడం అంటే, ఆ కవికి, కక్షీవంతుడుగా కూడా ఉండడమే."],
   ["sglink", "“I Was Manu, I Was the Sun” — Vāmadeva", "“నేనే మనువును, నేనే సూర్యుడను” — వామదేవుడు", "vmd-5"]
  ],
  [
   ["h", "In the Purāṇas", "పురాణాలలో"],
   ["p", "The Purāṇas remember him as one of the seers who “made the mantras”. In their lists of the mantra-seers of the Aṅgiras family, the Vāyu and Matsya Purāṇas name Dīrghatamas and Kakṣīvat together. And the Matsya Purāṇa, telling of his birth, says without any embarrassment that he and his brothers were born of a śūdra mother — and were ṛṣis all the same. The Mahābhārata, too, names him when it tells his father's story.", "పురాణాలు అతన్ని “మంత్రాలను దర్శించిన” ఋషులలో ఒకరిగా గుర్తుంచుకుంటాయి. అంగిరస వంశపు మంత్ర ద్రష్టల జాబితాలలో వాయు, మత్స్య పురాణాలు దీర్ఘతముణ్ణీ కక్షీవంతుణ్ణీ కలిపి పేర్కొంటాయి. అతని జన్మ గురించి చెబుతూ, అతనూ అతని సోదరులూ శూద్ర తల్లికి పుట్టారని — అయినా ఋషులేనని — మత్స్య పురాణం ఏ సంకోచమూ లేకుండా చెబుతుంది. మహాభారతం కూడా అతని తండ్రి కథ చెబుతూ అతని పేరు ప్రస్తావిస్తుంది."],
   ["dyk", "📜", "The same story of the maid sent in a queen's place is told of another great birth: in the Mahābhārata, Vyāsa's son Vidura was born when a queen of Hastināpura sent her maid to Vyāsa instead of going herself. Both sons — Kakṣīvat and Vidura — became famous for their wisdom.", "రాణికి బదులు దాసిని పంపిన అదే కథ మరో గొప్ప జన్మ గురించి కూడా ఉంది: మహాభారతంలో హస్తినాపుర రాణి తానే వెళ్ళకుండా తన దాసిని వ్యాసుని దగ్గరకు పంపినప్పుడు విదురుడు పుట్టాడు. ఇద్దరు కుమారులూ — కక్షీవంతుడూ, విదురుడూ — తమ జ్ఞానంతో ప్రసిద్ధులయ్యారు."]
  ],
  [
   ["h", "What Kakṣīvat leaves us", "కక్షీవంతుడు మనకు ఇచ్చినది"],
   ["p", "Look back at his life. He was born because a queen turned away from a blind old man and sent a servant in her place. He was the son of that servant, and the Veda named him after her. He fell asleep by a road a poor student and woke to a king's favour. He sang that the givers share in immortality. He sang of healers who come for the drowning, the blinded, the forgotten — and in time those healers came for his own daughter. He sang of Dawn, the same and always new, and of the days she quietly takes away.", "అతని జీవితాన్ని వెనక్కి చూడండి. ఒక రాణి గుడ్డి ముసలివాణ్ణి చూసి వెనక్కి తగ్గి తనకు బదులు ఒక దాసిని పంపడం వల్ల అతను పుట్టాడు. అతను ఆ దాసి కుమారుడు; వేదం అతనికి ఆమె పేరే పెట్టింది. పేద విద్యార్థిగా దారి పక్కన నిద్రపోయి, రాజు అనుగ్రహంతో మేల్కొన్నాడు. దాతలు అమృతత్వం పొందుతారని పాడాడు. మునిగిపోతున్నవాళ్ళ కోసం, గుడ్డివాళ్ళ కోసం, మరచిపోబడినవాళ్ళ కోసం వచ్చే వైద్యుల గురించి పాడాడు — కాలక్రమంలో ఆ వైద్యులు అతని సొంత కుమార్తె కోసమే వచ్చారు. ఎప్పుడూ అదే, ఎప్పుడూ కొత్తదే అయిన ఉషస్సు గురించి, ఆమె నిశ్శబ్దంగా తీసుకుపోయే రోజుల గురించి పాడాడు."],
   ["p", "His family's story is not a tidy one. It holds a father thrown into a river by his sons, a queen who would not go, a servant who had no choice, a daughter who waited half a lifetime. The old books tell all of it plainly. And out of all of it came hymns that are still chanted — and a name, “Kakṣīvat, son of Uśij”, that the Veda holds up as the very picture of a blessed seer.", "అతని కుటుంబ కథ చక్కగా సాగిన కథ కాదు. అందులో కొడుకుల చేతే నదిలో తోసివేయబడిన తండ్రి, వెళ్ళని రాణి, వేరే దారి లేని దాసి, సగం జీవితం ఎదురుచూసిన కుమార్తె ఉన్నారు. పాత గ్రంథాలు అదంతా సూటిగా చెబుతాయి. ఆ అంతటి నుండే ఇప్పటికీ పఠించబడే సూక్తాలు పుట్టాయి — ధన్యుడైన ద్రష్టకు నిలువెత్తు రూపంగా వేదం చూపించే “ఉశిజ కుమారుడు కక్షీవంతుడు” అనే పేరు కూడా."],
   ["src", "Ṛgveda 1.18.1 (Medhātithi Kāṇva: “like Kakṣīvat, the son of Uśij”); Ṛgveda, Maṇḍala 9, a hymn to Soma (“Kakṣīvat of a hundred winters”); Ṛgveda 4.26.1 (“I am the seer Kakṣīvat”), with Bṛhadāraṇyaka Upaniṣad 1.4.10. Vāyu and Matsya Purāṇas (lists of the mantra-seers of the Aṅgiras family); Matsya Purāṇa, adhyāya 48 (born of a śūdra mother, a ṛṣi all the same). Mahābhārata, Ādi Parva (Vidura's birth, for comparison).", "ఋగ్వేదం 1.18.1 (మేధాతిథి కాణ్వుడు: “ఉశిజ కుమారుడైన కక్షీవంతునిలా”); ఋగ్వేదం, తొమ్మిదో మండలం, సోమ సూక్తం (“వంద చలికాలాల కక్షీవంతుడు”); ఋగ్వేదం 4.26.1 (“కక్షీవంత ఋషిని నేనే”), బృహదారణ్యక ఉపనిషత్తు 1.4.10తో. వాయు, మత్స్య పురాణాలు (అంగిరస వంశపు మంత్ర ద్రష్టల జాబితాలు); మత్స్య పురాణం, 48వ అధ్యాయం (శూద్ర తల్లికి పుట్టినా ఋషి). మహాభారతం, ఆది పర్వం (పోలిక కోసం విదురుని జన్మ)."]
  ]
 ],
 remember: [
  ["Ṛgveda 1.18.1 prays for fame “like Kakṣīvat, the son of {usij|Uśij}”.", "ఋగ్వేదం 1.18.1 “{usij|ఉశిజ} కుమారుడైన కక్షీవంతునిలా” కీర్తిని కోరుతుంది."],
  ["In Ṛgveda 4.26.1 a seer says, “I am the wise seer Kakṣīvat.”", "ఋగ్వేదం 4.26.1లో ఒక ద్రష్ట “జ్ఞాని అయిన కక్షీవంత ఋషిని నేనే” అంటాడు."],
  ["The Purāṇas count {kakshivat|Kakṣīvat} among the mantra-seers of the Aṅgiras family.", "పురాణాలు {kakshivat|కక్షీవంతుణ్ణి} అంగిరస వంశపు మంత్ర ద్రష్టలలో లెక్కిస్తాయి."]
 ],
 think: ["Kakṣīvat's family story has hard parts that the old books did not hide. Why might it be better to know the hard parts of a great person's story?", "కక్షీవంతుని కుటుంబ కథలో పాత గ్రంథాలు దాచని కఠినమైన భాగాలు ఉన్నాయి. ఒక గొప్పవారి కథలోని కఠినమైన భాగాలు కూడా తెలుసుకోవడం ఎందుకు మంచిది కావచ్చు?"]
}
]);
