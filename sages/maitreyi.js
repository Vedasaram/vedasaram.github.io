// Great Sages — Maitreyī. Retold by Hari Pokkuluri.
// Told from the Bṛhadāraṇyaka Upaniṣad (2.4 and 4.5, the two tellings of the Maitreyī Brāhmaṇa, which also stand
// in the last book of the Śatapatha Brāhmaṇa), the Āśvalāyana Gṛhya Sūtra, the Brahma Sūtra (1.4) with Śaṅkara's
// commentary, and a saying of Hārīta known from later law digests — in fresh original wording.
// Block format: see the top of ramayana.js and sages.js.
window.SAGE_PLAN = Object.assign(window.SAGE_PLAN || {}, { maitreyi: [
  ["A Woman Who Spoke of Brahman", "Bṛhadāraṇyaka Upaniṣad 4.5.1 · Hārīta (quoted in later digests)"],
  ["The Day of Dividing", "Bṛhadāraṇyaka Upaniṣad 2.4.1–3, 4.5.1–3"],
  ["Dear for the Sake of the Self", "Bṛhadāraṇyaka Upaniṣad 2.4.4–5"],
  ["The Drum, the Conch and the Vīṇā", "Bṛhadāraṇyaka Upaniṣad 2.4.6–10"],
  ["The Ocean and the Lump of Salt", "Bṛhadāraṇyaka Upaniṣad 2.4.11–12"],
  ["“Here You Have Bewildered Me”", "Bṛhadāraṇyaka Upaniṣad 2.4.13–14"],
  ["Told a Second Time — and the Parting", "Bṛhadāraṇyaka Upaniṣad 4.5 · Śatapatha Brāhmaṇa, last book"],
  ["Kātyāyanī, Who Stayed", "Bṛhadāraṇyaka Upaniṣad 2.4.1, 4.5.1–2"],
  ["What Later Teachers Heard in Her Question", "Brahma Sūtra 1.4 with Śaṅkara · Āśvalāyana Gṛhya Sūtra"]
] });
window.RMY_WHO = Object.assign({
  "maitreyi": { "av": "🪷", "en": "Maitreyī", "te": "మైత్రేయి", "d": "Yājñavalkya's wife, called a brahmavādinī — a woman who spoke of Brahman. Offered a share of his wealth, she asked instead for the knowledge that makes one immortal.", "dt": "యాజ్ఞవల్క్యుని భార్య, బ్రహ్మవాదిని — బ్రహ్మం గురించి చర్చించే స్త్రీ. ఆయన సంపదలో వాటా ఇవ్వబోతే, దానికి బదులు అమృతత్వాన్ని ఇచ్చే జ్ఞానం కావాలని అడిగింది." },
  "katyayani": { "av": "🏡", "en": "Kātyāyanī", "te": "కాత్యాయని", "d": "Yājñavalkya's other wife, who received the household and its wealth when he left home.", "dt": "యాజ్ఞవల్క్యుని మరో భార్య. ఆయన గృహం విడిచినప్పుడు ఇల్లూ సంపదా ఆమెకు దక్కాయి." },
  "harita": { "av": "⚖️", "en": "Hārīta", "te": "హారీతుడు", "d": "An early teacher of dharma whose law book is lost; later digests quote him, among other things, on two kinds of women — those who study Brahman and those who marry straight away.", "dt": "ధర్మశాస్త్ర ప్రాచీన ఆచార్యుడు. ఆయన గ్రంథం పోయింది; తర్వాతి ధర్మ నిబంధ గ్రంథాలు ఆయన మాటలను ఉదహరిస్తాయి — బ్రహ్మవాదినులు, వెంటనే పెళ్ళి చేసుకునేవారు అనే రెండు రకాల స్త్రీల గురించి కూడా." },
  "ashmarathya": { "av": "🪨", "en": "Āśmarathya", "te": "ఆశ్మరథ్యుడు", "d": "An early Vedānta teacher named in the Brahma Sūtra, who explained Maitreyī's lesson in his own way.", "dt": "బ్రహ్మసూత్రాలలో పేర్కొనబడిన ప్రాచీన వేదాంత ఆచార్యుడు. మైత్రేయికి చెప్పిన బోధను తనదైన రీతిలో వివరించాడు." },
  "audulomi": { "av": "🐑", "en": "Auḍulomi", "te": "ఔడులోమి", "d": "An early Vedānta teacher named in the Brahma Sūtra, who held that the self becomes one with Brahman when it departs from the body.", "dt": "బ్రహ్మసూత్రాలలో పేర్కొనబడిన ప్రాచీన వేదాంత ఆచార్యుడు. జీవుడు దేహాన్ని విడిచినప్పుడు బ్రహ్మంతో ఒకటవుతాడని ఆయన మతం." },
  "kashakritsna": { "av": "🌕", "en": "Kāśakṛtsna", "te": "కాశకృత్స్నుడు", "d": "An early Vedānta teacher named in the Brahma Sūtra, who held that the Supreme itself abides as the individual self; Śaṅkara accepts his view.", "dt": "బ్రహ్మసూత్రాలలో పేర్కొనబడిన ప్రాచీన వేదాంత ఆచార్యుడు. పరమాత్మే జీవాత్మగా ఉన్నాడని ఆయన మతం; శంకరాచార్యులు ఈ మతాన్నే స్వీకరించారు." }
}, window.RMY_WHO || {});
window.SAGE_CHAPTERS = (window.SAGE_CHAPTERS || []).concat([
{
 id: "mtr-1", sage: "maitreyi", n: 1, order: 8001, date: "2026-12-23",
 title: "A Woman Who Spoke of Brahman", titleTe: "బ్రహ్మం గురించి మాట్లాడిన స్త్రీ",
 src: "Bṛhadāraṇyaka Upaniṣad 4.5.1 · Hārīta (quoted in later digests)",
 who: ["maitreyi", "yajnavalkya", "katyayani", "gargi", "janaka_up", "harita"],
 pages: [
  [
   ["p", "In the oldest of the Upaniṣads there is a short conversation between a husband and a wife. It takes place on the day the husband is leaving home for ever. He offers her money; she asks him for the truth. The husband is the great {yajnavalkya|Yājñavalkya}. The wife is {maitreyi|Maitreyī}. Her one question — “What would I do with something that will not make me immortal?” — has been repeated in Indian homes and schools for nearly three thousand years.", "ఉపనిషత్తులన్నిటిలో అతి ప్రాచీనమైనదానిలో భార్యాభర్తల మధ్య ఒక చిన్న సంభాషణ ఉంది. భర్త శాశ్వతంగా ఇల్లు విడిచి వెళ్ళే రోజున అది జరుగుతుంది. ఆయన ఆమెకు ధనం ఇవ్వబోతాడు; ఆమె ఆయనను సత్యం చెప్పమని అడుగుతుంది. ఆ భర్త మహానుభావుడైన {yajnavalkya|యాజ్ఞవల్క్యుడు}. ఆ భార్య {maitreyi|మైత్రేయి}. “నన్ను అమృతురాలిని చేయనిదాన్ని నేనేం చేసుకోను?” అన్న ఆమె ఒక్క ప్రశ్న దాదాపు మూడు వేల ఏళ్ళుగా మన ఇళ్ళలో, పాఠశాలల్లో మళ్ళీ మళ్ళీ వినిపిస్తూనే ఉంది."],
   ["p", "Almost everything we truly know about her is in two places of the Bṛhadāraṇyaka Upaniṣad: section 2.4 and section 4.5. They tell the same conversation twice, with small differences. That is all. The old texts give no parents, no childhood, no children, and no story of how she died. This chapter is honest about that: her life, as the Veda keeps it, is one morning and one conversation — but what a conversation.", "ఆమె గురించి మనకు నిజంగా తెలిసినదంతా బృహదారణ్యక ఉపనిషత్తులోని రెండు చోట్ల ఉంది: 2.4 భాగం, 4.5 భాగం. ఒకే సంభాషణను అవి రెండుసార్లు, చిన్న చిన్న తేడాలతో చెబుతాయి. అంతే. ఆమె తల్లిదండ్రులు, బాల్యం, పిల్లలు, ఆమె మరణం — వీటి గురించి ప్రాచీన గ్రంథాలు ఏమీ చెప్పవు. ఈ కథ ఆ విషయాన్ని దాచదు: వేదం భద్రపరచిన ఆమె జీవితం ఒక్క ఉదయం, ఒక్క సంభాషణ — కానీ ఎంతటి సంభాషణ!"]
  ],
  [
   ["h", "“Maitreyī Was a Brahmavādinī”", "“మైత్రేయి బ్రహ్మవాదిని”"],
   ["p", "The second telling (4.5.1) opens with a plain description: {yajnavalkya|Yājñavalkya} had two wives, Maitreyī and {katyayani|Kātyāyanī}. Of the two, Maitreyī was a brahmavādinī — one who discussed Brahman, the highest truth. Kātyāyanī, the text says, had at that time only such understanding as ordinary women have.", "రెండవ కథనం (4.5.1) సూటిగా ఇలా మొదలవుతుంది: {yajnavalkya|యాజ్ఞవల్క్యునికి} ఇద్దరు భార్యలు — మైత్రేయి, {katyayani|కాత్యాయని}. వారిద్దరిలో మైత్రేయి బ్రహ్మవాదిని — పరమ సత్యమైన బ్రహ్మం గురించి చర్చించేది. కాత్యాయనికి ఆ సమయంలో సామాన్య స్త్రీలకు ఉండే అవగాహన మాత్రమే ఉండేదని గ్రంథం చెబుతుంది."],
   ["p", "That sentence is not kind to Kātyāyanī, and we will not hide it. It is the Upaniṣad's way of setting the scene: one wife cared for the household and its goods; the other cared for the question of what lies beyond death. The words “at that time” leave a door open — they do not say Kātyāyanī stayed that way for ever.", "ఆ వాక్యం కాత్యాయని పట్ల దయగా లేదు; దాన్ని మనం దాచం. సన్నివేశాన్ని సిద్ధం చేయడానికి ఉపనిషత్తు అలా చెబుతుంది: ఒక భార్య ఇంటినీ ఇంటి సంపదనూ చూసుకునేది; మరో భార్య మరణం తర్వాత ఏముంది అనే ప్రశ్నను పట్టించుకునేది. “ఆ సమయంలో” అనే మాట ఒక తలుపు తెరిచే ఉంచుతుంది — కాత్యాయని ఎప్పటికీ అలాగే ఉండిపోయిందని అది చెప్పదు."],
   ["dyk", "🗣️", "Brahmavādinī comes from brahma, “the highest truth,” and vādin, “one who speaks or debates.” The masculine form, brahmavādin, is used for learned men; the Upaniṣad uses the feminine for Maitreyī without any fuss, as an ordinary fact.", "బ్రహ్మవాదిని అనే మాట “బ్రహ్మ” (పరమ సత్యం), “వాదిన్” (మాట్లాడేవారు, వాదించేవారు) అనే పదాల నుండి వచ్చింది. పురుష రూపమైన “బ్రహ్మవాది” పండితులైన పురుషులకు వాడతారు; ఉపనిషత్తు మైత్రేయికి స్త్రీలింగ రూపాన్ని ఏ ఆర్భాటమూ లేకుండా, ఒక సాధారణ విషయంలాగా వాడుతుంది."]
  ],
  [
   ["h", "Her Name and Her Household", "ఆమె పేరు, ఆమె సంసారం"],
   ["p", "The name Maitreyī simply means “a woman of the family of Mitra” (or of the Maitreya line), just as Kātyāyanī means “a woman of the Kātya family.” Women in these texts are often called by their family name, as {gargi|Gārgī} is “the woman of Garga's family.” Later and modern retellings sometimes give Maitreyī a father or tell how she came to marry Yājñavalkya; none of that is in the Upaniṣad, and we leave it out.", "మైత్రేయి అనే పేరుకు “మిత్రుని (లేదా మైత్రేయ) వంశానికి చెందిన స్త్రీ” అని అర్థం; కాత్యాయని అంటే “కాత్య వంశపు స్త్రీ”. ఈ గ్రంథాలలో స్త్రీలను తరచుగా వంశనామంతోనే పిలుస్తారు — {gargi|గార్గి} అంటే “గర్గ వంశపు ఆడబిడ్డ” అయినట్టే. తర్వాతి, ఆధునిక కథనాలు కొన్నిసార్లు మైత్రేయికి ఒక తండ్రిని ఇస్తాయి, లేదా ఆమె యాజ్ఞవల్క్యుణ్ణి ఎలా పెళ్ళాడిందో చెబుతాయి; అవేవీ ఉపనిషత్తులో లేవు, కాబట్టి మనం వాటిని వదిలేస్తున్నాం."],
   ["p", "Her husband was no ordinary man. He had defeated every scholar in King {janaka_up|Janaka}'s hall, Gārgī among them, and he taught the king himself. Maitreyī lived beside the sharpest mind of her age — and she was the one who, at the very end, drew out of him his deepest teaching.", "ఆమె భర్త సామాన్యుడు కాడు. {janaka_up|జనక} మహారాజు సభలో గార్గితో సహా పండితులందరినీ ఓడించాడు; రాజుకే స్వయంగా బోధించాడు. ఆ కాలంలోనే అత్యంత పదునైన మేధావి పక్కన మైత్రేయి జీవించింది — చివరి క్షణంలో ఆయనలోని అతి లోతైన బోధను బయటికి రప్పించింది ఆమే."],
   ["more", "Two kinds of women — a saying of Hārīta", "రెండు రకాల స్త్రీలు — హారీతుని మాట", "Known only from later quotations", "తర్వాతి ఉదహరణల ద్వారా మాత్రమే తెలుసు", [
    ["p", "Medieval law digests quote a saying of the old lawgiver {harita|Hārīta}, whose own book is lost: women are of two kinds — brahmavādinīs, who study the Veda and keep its rites, and those who are married straight away. Writers who quote it often think of Maitreyī as the first kind. The saying is not in the Upaniṣad, and we cannot date it exactly; it shows how later India remembered women like her.", "{harita|హారీతుడు} అనే ప్రాచీన ధర్మశాస్త్రకారుని గ్రంథం పోయింది; కానీ మధ్యయుగపు ధర్మ నిబంధ గ్రంథాలు ఆయన మాటను ఉదహరిస్తాయి: స్త్రీలు రెండు రకాలు — వేదం చదివి కర్మలు ఆచరించే బ్రహ్మవాదినులు, వెంటనే వివాహం చేసుకునేవారు. ఈ మాటను ఉదహరించేవారు తరచుగా మైత్రేయిని మొదటి రకానికి ఉదాహరణగా తలుస్తారు. ఈ మాట ఉపనిషత్తులో లేదు; దాని కాలాన్నీ కచ్చితంగా చెప్పలేం. ఆమెలాంటి స్త్రీలను తర్వాతి భారతదేశం ఎలా గుర్తుంచుకుందో అది చూపిస్తుంది."]
   ]],
   ["sglink", "Gārgī, the other great woman of this Upaniṣad", "ఈ ఉపనిషత్తులోని మరో గొప్ప స్త్రీ — గార్గి", "gv-1"],
   ["src", "Bṛhadāraṇyaka Upaniṣad 4.5.1 (Yājñavalkya's two wives; Maitreyī a brahmavādinī; Kātyāyanī's “ordinary understanding at that time”); 2.4 (the first telling). The saying of Hārīta is known only from quotations in later dharma digests.", "బృహదారణ్యక ఉపనిషత్తు 4.5.1 (యాజ్ఞవల్క్యుని ఇద్దరు భార్యలు; మైత్రేయి బ్రహ్మవాదిని; “ఆ సమయంలో” కాత్యాయని సామాన్య అవగాహన); 2.4 (మొదటి కథనం). హారీతుని మాట తర్వాతి ధర్మ నిబంధ గ్రంథాలలోని ఉదహరణల ద్వారా మాత్రమే తెలుసు."]
  ]
 ],
 remember: [
  ["{maitreyi|Maitreyī} was one of the two wives of {yajnavalkya|Yājñavalkya}; the other was {katyayani|Kātyāyanī}.", "{maitreyi|మైత్రేయి} {yajnavalkya|యాజ్ఞవల్క్యుని} ఇద్దరు భార్యలలో ఒకరు; మరొకరు {katyayani|కాత్యాయని}."],
  ["The Upaniṣad calls her a brahmavādinī — a woman who discussed the highest truth.", "ఉపనిషత్తు ఆమెను బ్రహ్మవాదిని అంటుంది — పరమ సత్యాన్ని చర్చించే స్త్రీ."],
  ["Everything certain about her is in Bṛhadāraṇyaka Upaniṣad 2.4 and 4.5.", "ఆమె గురించి కచ్చితంగా తెలిసినదంతా బృహదారణ్యక ఉపనిషత్తు 2.4, 4.5లలో ఉంది."]
 ],
 think: ["We know only one conversation of Maitreyī's whole life, and yet she is remembered for three thousand years. What makes a single question worth remembering that long?", "మైత్రేయి జీవితమంతటిలో మనకు తెలిసింది ఒక్క సంభాషణే; అయినా మూడు వేల ఏళ్ళుగా ఆమెను గుర్తుంచుకుంటున్నాం. ఒక్క ప్రశ్న అంత కాలం గుర్తుండాలంటే దానిలో ఏముండాలి?"]
},
{
 id: "mtr-2", sage: "maitreyi", n: 2, order: 8002, date: "2026-12-23",
 title: "The Day of Dividing", titleTe: "పంపకాల రోజు",
 src: "Bṛhadāraṇyaka Upaniṣad 2.4.1–3, 4.5.1–3",
 who: ["maitreyi", "yajnavalkya", "katyayani"],
 pages: [
  [
   ["p", "One day {yajnavalkya|Yājñavalkya} called his wife. “{maitreyi|Maitreyī},” he said, “I am about to go away from this place — from this way of life. Come, let me make a settlement between you and {katyayani|Kātyāyanī}.” The second telling says it more clearly: he was about to take up another way of living. He was leaving the life of a householder to become a wandering renunciant, owning nothing.", "ఒక రోజు {yajnavalkya|యాజ్ఞవల్క్యుడు} భార్యను పిలిచాడు. “{maitreyi|మైత్రేయీ}, నేను ఈ స్థానాన్ని — ఈ జీవన విధానాన్ని — విడిచి వెళ్ళబోతున్నాను. రా, నీకూ {katyayani|కాత్యాయనికీ} మధ్య పంపకం చేసేస్తాను” అన్నాడు. రెండవ కథనం ఇంకా స్పష్టంగా చెబుతుంది: ఆయన మరో జీవన విధానాన్ని చేపట్టబోతున్నాడు. గృహస్థ జీవితం వదిలి, ఏమీ లేని సంచార సన్యాసిగా మారబోతున్నాడు."],
   ["p", "In those days a man who renounced the world gave away everything he owned. Yājñavalkya was rich — he had driven home the thousand cows with gold on their horns from Janaka's assembly — and he wanted his two wives to be provided for. It was a fair and caring thing to do. But Maitreyī did not answer about cows or gold.", "ఆ రోజుల్లో సన్యాసం తీసుకునే మనిషి తనకు ఉన్నదంతా ఇచ్చేసేవాడు. యాజ్ఞవల్క్యుడు ధనవంతుడు — జనకుని సభ నుండి కొమ్ములకు బంగారం తొడిగిన వెయ్యి ఆవులను ఇంటికి తోలుకొచ్చినవాడు. తన ఇద్దరు భార్యలకూ లోటు ఉండకూడదని అనుకున్నాడు. అది న్యాయమైన, ప్రేమతో కూడిన పనే. కానీ మైత్రేయి ఆవుల గురించో బంగారం గురించో జవాబు చెప్పలేదు."],
   ["sglink", "How Yājñavalkya won the thousand cows", "యాజ్ఞవల్క్యుడు వెయ్యి ఆవులను ఎలా గెలిచాడు", "yj-3"]
  ],
  [
   ["h", "“Would I Become Immortal?”", "“నేను అమృతురాలిని అవుతానా?”"],
   ["p", "She asked: “Sir, if this whole earth, filled with wealth, were mine — would I become immortal through it?” “No,” said Yājñavalkya. “Your life would be just like the life of people who have plenty of things. But there is no hope of immortality through wealth.”", "ఆమె అడిగింది: “స్వామీ, సంపదతో నిండిన ఈ భూమండలమంతా నాదే అయితే — దానితో నేను అమృతురాలిని అవుతానా?” “లేదు,” అన్నాడు యాజ్ఞవల్క్యుడు. “సుఖసాధనాలు పుష్కలంగా ఉన్నవాళ్ళ జీవితం ఎలా ఉంటుందో నీ జీవితమూ అలాగే ఉంటుంది. కానీ ధనం వల్ల అమృతత్వం వస్తుందనే ఆశే లేదు.”"],
   ["p", "Notice how honest he is. He does not say wealth is bad, or that comfort is a sin. He says it will give her a comfortable life — and nothing more. It cannot touch the one thing she has asked about: death.", "ఆయన ఎంత నిజాయితీగా మాట్లాడుతున్నాడో చూడండి. ధనం చెడ్డదనీ, సుఖం పాపమనీ ఆయన అనలేదు. అది ఆమెకు సుఖమైన జీవితాన్ని ఇస్తుంది — అంతకుమించి ఏమీ ఇవ్వదు అన్నాడు. ఆమె అడిగిన ఆ ఒక్క విషయాన్ని — మరణాన్ని — అది తాకనే తాకదు."]
  ],
  [
   ["h", "Her Answer", "ఆమె జవాబు"],
   ["sloka", ["యేనాహం నామృతా స్యాం", "కిమహం తేన కుర్యామ్"], ["yenāhaṃ nāmṛtā syāṃ", "kim ahaṃ tena kuryām"], "“That by which I would not become immortal — what would I do with it?”", "“దేని వల్ల నేను అమృతురాలిని కానో — దాన్ని నేనేం చేసుకోను?”"],
   ["p", "And she went on: “Whatever you, sir, know — tell me that.” She did not ask for a bigger share. She did not ask him to stay. She asked for the one thing that he could not divide, could not leave behind, and could give her whole without having less of it himself.", "ఇంకా అంది: “మీకు ఏది తెలుసో — అదే నాకు చెప్పండి.” ఆమె పెద్ద వాటా అడగలేదు. ఆయనను ఉండిపొమ్మని అడగలేదు. ఆయన పంచలేనిది, వెనక వదిలి వెళ్ళలేనిది, తనకు తగ్గకుండానే ఆమెకు పూర్తిగా ఇవ్వగలిగిన ఆ ఒక్కదాన్నే అడిగింది."],
   ["dyk", "🏠", "Indian tradition counts four stages of life: student, householder, forest-dweller and renunciant. Yājñavalkya's leaving is one of the oldest stories of a man going from the second stage to the last.", "మన సంప్రదాయం జీవితానికి నాలుగు ఆశ్రమాలు చెబుతుంది: బ్రహ్మచర్యం, గృహస్థం, వానప్రస్థం, సన్యాసం. గృహస్థాశ్రమం నుండి సన్యాసానికి వెళ్ళిన మనిషి కథలలో యాజ్ఞవల్క్యుని నిష్క్రమణ అతి ప్రాచీనమైనవాటిలో ఒకటి."],
   ["src", "Bṛhadāraṇyaka Upaniṣad 2.4.1–3 and 4.5.1–3 (“I am about to go away from this place”; the settlement with Kātyāyanī; “if this whole earth full of wealth were mine”; “no hope of immortality through wealth”; “yenāhaṃ nāmṛtā syāṃ kim ahaṃ tena kuryām”). The thousand cows: Bṛhadāraṇyaka Upaniṣad 3.1.", "బృహదారణ్యక ఉపనిషత్తు 2.4.1–3, 4.5.1–3 (“నేను ఈ స్థానం నుండి వెళ్ళబోతున్నాను”; కాత్యాయనితో పంపకం; “సంపదతో నిండిన ఈ భూమంతా నాదైతే”; “ధనం వల్ల అమృతత్వ ఆశ లేదు”; “యేనాహం నామృతా స్యాం కిమహం తేన కుర్యామ్”). వెయ్యి ఆవులు: బృహదారణ్యక ఉపనిషత్తు 3.1."]
  ]
 ],
 remember: [
  ["{yajnavalkya|Yājñavalkya} was leaving home as a renunciant and offered to divide his wealth.", "{yajnavalkya|యాజ్ఞవల్క్యుడు} సన్యాసిగా ఇల్లు విడుస్తూ తన సంపదను పంచబోయాడు."],
  ["He told {maitreyi|Maitreyī} honestly: wealth gives comfort, but no hope of immortality.", "ధనం సుఖాన్ని ఇస్తుంది కానీ అమృతత్వ ఆశ ఇవ్వదని {maitreyi|మైత్రేయికి} నిజాయితీగా చెప్పాడు."],
  ["She asked: what would I do with what cannot make me immortal? Tell me what you know.", "“అమృతురాలిని చేయనిదాన్ని నేనేం చేసుకోను? మీకు తెలిసినది చెప్పండి” అని అడిగింది."]
 ],
 think: ["Maitreyī asked for the one thing that could be given away without the giver having less. Can you think of other things like that?", "ఇచ్చేవారికి ఏమీ తగ్గకుండానే ఇవ్వగలిగిన దాన్ని మైత్రేయి అడిగింది. అలాంటివి ఇంకా ఏమేమి ఉన్నాయో ఆలోచించగలరా?"]
},
{
 id: "mtr-3", sage: "maitreyi", n: 3, order: 8003, date: "2026-12-23",
 title: "Dear for the Sake of the Self", titleTe: "ఆత్మ కోసమే ప్రియం",
 src: "Bṛhadāraṇyaka Upaniṣad 2.4.4–5",
 who: ["maitreyi", "yajnavalkya"],
 pages: [
  [
   ["p", "{yajnavalkya|Yājñavalkya} was moved. “Ah,” he said, “you were always dear to me, and now you say what is dear to me. Come, sit down. I will explain it to you. And as I explain, reflect deeply on what I say.” A husband who was leaving now sat down with his wife as a teacher with a pupil — and the pupil had chosen the lesson herself.", "{yajnavalkya|యాజ్ఞవల్క్యుని} మనసు కరిగింది. “అయ్యో, నువ్వు ఎప్పుడూ నాకు ప్రియమైనదానివే; ఇప్పుడు నాకు ప్రియమైన మాటే చెబుతున్నావు. రా, కూర్చో. నీకు వివరిస్తాను. నేను వివరిస్తుండగా నా మాటలను లోతుగా ధ్యానించు” అన్నాడు. వెళ్ళిపోతున్న భర్త ఇప్పుడు గురువుగా, భార్య శిష్యురాలిగా కూర్చున్నారు — ఆ పాఠాన్ని ఎంచుకున్నదీ శిష్యురాలే."]
  ],
  [
   ["h", "Not for the Husband's Sake", "భర్త కోసం కాదు"],
   ["sloka", ["న వా అరే పత్యుః కామాయ పతిః ప్రియో భవతి", "ఆత్మనస్తు కామాయ పతిః ప్రియో భవతి"], ["na vā are patyuḥ kāmāya patiḥ priyo bhavati", "ātmanas tu kāmāya patiḥ priyo bhavati"], "“It is not for the husband's sake, my dear, that a husband is dear; it is for the sake of the Self that a husband is dear.”", "“ప్రియురాలా, భర్త కోసం భర్త ప్రియుడు కాడు; ఆత్మ కోసమే భర్త ప్రియుడవుతాడు.”"],
   ["p", "He went on in the same pattern, line after line. Not for the wife's sake is a wife dear, but for the Self. Not for the sons' sake are sons dear; not for wealth's sake is wealth dear; not for their own sake are the priestly class and the warrior class dear, nor the worlds, nor the gods, nor living beings — nor anything at all. Everything is dear for the sake of the Self.", "అదే రీతిలో వరుసగా చెప్పుకుంటూ పోయాడు. భార్య కోసం భార్య ప్రియురాలు కాదు, ఆత్మ కోసమే. కుమారుల కోసం కుమారులు ప్రియులు కారు; ధనం కోసం ధనం ప్రియం కాదు; బ్రాహ్మణత్వం, క్షత్రియత్వం, లోకాలు, దేవతలు, ప్రాణులు — ఏదీ దాని కోసం అది ప్రియం కాదు. అన్నీ ఆత్మ కోసమే ప్రియమైనవి."],
   ["p", "Notice where he begins: with the husband — with himself. He is telling Maitreyī that even her love for him was never really about the man who is now walking away. That might sound harsh on the day he leaves. But it is also a comfort: what she truly loved in him, she will not lose.", "ఆయన ఎక్కడ మొదలుపెట్టాడో గమనించండి: భర్తతో — అంటే తనతోనే. ఇప్పుడు వెళ్ళిపోతున్న ఈ మనిషి కోసం ఆమె ప్రేమ ఎప్పుడూ లేదని మైత్రేయికి చెబుతున్నాడు. ఆయన వెళ్ళిపోతున్న రోజున అది కఠినంగా వినిపించవచ్చు. కానీ అది ఓదార్పు కూడా: ఆయనలో ఆమె నిజంగా ప్రేమించినదాన్ని ఆమె పోగొట్టుకోదు."]
  ],
  [
   ["h", "What Does It Mean?", "దీని అర్థం ఏమిటి?"],
   ["p", "The teachers of Vedānta have read these words in two ways, and both are worth knowing. The first, simpler reading: we love others because they give us joy — so our deepest love is always for our own self. The second, deeper reading, the one Śaṅkara gives: the Self is not the little “me” at all. It is the one Self in everyone. When you love your mother or your friend, what you are truly drawn to is that same Self shining in them.", "వేదాంత ఆచార్యులు ఈ మాటలను రెండు విధాలుగా అర్థం చేసుకున్నారు; రెండూ తెలుసుకోదగినవే. మొదటిది, సులభమైనది: ఇతరులు మనకు ఆనందం ఇస్తారు కాబట్టి వారిని ప్రేమిస్తాం — కాబట్టి మన లోతైన ప్రేమ ఎప్పుడూ మన మీదే. రెండవది, శంకరాచార్యులు చెప్పిన లోతైన అర్థం: ఆత్మ అంటే ఈ చిన్న “నేను” కానే కాదు. అందరిలో ఉన్న ఒకే ఆత్మ. అమ్మనో స్నేహితుడినో ప్రేమించినప్పుడు, మనల్ని నిజంగా ఆకర్షించేది వారిలో ప్రకాశించే అదే ఆత్మ."],
   ["sloka", ["ఆత్మా వా అరే ద్రష్టవ్యః శ్రోతవ్యో", "మంతవ్యో నిదిధ్యాసితవ్యో మైత్రేయి"], ["ātmā vā are draṣṭavyaḥ śrotavyo", "mantavyo nididhyāsitavyo maitreyi"], "“It is the Self, my dear, that is to be seen — to be heard of, reflected on and deeply meditated upon, Maitreyī.”", "“ప్రియురాలా మైత్రేయీ, చూడవలసినది ఆత్మనే — దాని గురించే వినాలి, మననం చేయాలి, నిదిధ్యాసనం (లోతైన ధ్యానం) చేయాలి.”"],
   ["p", "And he added: when the Self is seen, heard, thought on and known, all this is known. Those three steps — hearing (śravaṇa), reflecting (manana) and deep meditation (nididhyāsana) — became the plan of study for the whole Vedānta tradition. They were first spoken to a woman sitting with her husband on the day he left home.", "ఇంకా అన్నాడు: ఆత్మను చూసి, విని, మననం చేసి, తెలుసుకుంటే ఇదంతా తెలిసిపోతుంది. ఆ మూడు మెట్లు — శ్రవణం, మననం, నిదిధ్యాసనం — వేదాంత సంప్రదాయమంతటికీ అధ్యయన పద్ధతి అయ్యాయి. అవి మొదట పలకబడింది, భర్త ఇల్లు విడిచిన రోజున ఆయనతో కూర్చున్న ఒక స్త్రీకే."],
   ["src", "Bṛhadāraṇyaka Upaniṣad 2.4.4–5 (“you were dear to us and speak what is dear”; “not for the husband's sake is the husband dear”; the list of wife, sons, wealth, priesthood, kingship, worlds, gods, beings and all; “ātmā vā are draṣṭavyaḥ…”). The two readings: Śaṅkara's commentary on the passage and later Vedānta teachers.", "బృహదారణ్యక ఉపనిషత్తు 2.4.4–5 (“నువ్వు మాకు ప్రియమైనదానివి, ప్రియమైన మాట చెబుతున్నావు”; “భర్త కోసం భర్త ప్రియుడు కాడు”; భార్య, కుమారులు, ధనం, బ్రాహ్మణత్వం, క్షత్రియత్వం, లోకాలు, దేవతలు, ప్రాణులు, సర్వమూ అనే వరుస; “ఆత్మా వా అరే ద్రష్టవ్యః…”). రెండు అర్థాలు: ఈ భాగంపై శంకరాచార్యుల భాష్యం, తర్వాతి వేదాంత ఆచార్యులు."]
  ]
 ],
 remember: [
  ["Everything — husband, wife, children, wealth, the gods — is dear for the sake of the Self.", "భర్త, భార్య, పిల్లలు, ధనం, దేవతలు — అన్నీ ఆత్మ కోసమే ప్రియమైనవి."],
  ["The Self is to be heard of, reflected on and meditated upon: śravaṇa, manana, nididhyāsana.", "ఆత్మ గురించి వినాలి, మననం చేయాలి, ధ్యానించాలి: శ్రవణం, మననం, నిదిధ్యాసనం."],
  ["When the Self is known, {yajnavalkya|Yājñavalkya} said, all this is known.", "ఆత్మ తెలిస్తే ఇదంతా తెలుస్తుందని {yajnavalkya|యాజ్ఞవల్క్యుడు} చెప్పాడు."]
 ],
 think: ["Think of someone you love. Is it their face, their kindness, the way they make you feel — or something deeper that you can't quite name?", "మీరు ప్రేమించే ఒకరిని తలచుకోండి. మీరు ప్రేమించేది వారి ముఖాన్నా, వారి దయనా, వారు మీకు కలిగించే భావాన్నా — లేక పేరు పెట్టలేని ఇంకా లోతైనదాన్నా?"]
},
{
 id: "mtr-4", sage: "maitreyi", n: 4, order: 8004, date: "2026-12-23",
 title: "The Drum, the Conch and the Vīṇā", titleTe: "దుందుభి, శంఖం, వీణ",
 src: "Bṛhadāraṇyaka Upaniṣad 2.4.6–10",
 who: ["maitreyi", "yajnavalkya"],
 pages: [
  [
   ["p", "Next {yajnavalkya|Yājñavalkya} gave {maitreyi|Maitreyī} a warning. The priestly class turns away from the one who thinks it is something apart from the Self. So does the warrior class, so do the worlds, the gods, living beings — everything turns away from the one who sees it as separate from the Self. “This priesthood, this kingship, these worlds, these gods, these beings, all this — is this Self.”", "తర్వాత {yajnavalkya|యాజ్ఞవల్క్యుడు} {maitreyi|మైత్రేయికి} ఒక హెచ్చరిక చేశాడు. బ్రాహ్మణత్వాన్ని ఆత్మకు వేరైనదని భావించేవాణ్ణి బ్రాహ్మణత్వమే విడిచిపెడుతుంది. క్షత్రియత్వం, లోకాలు, దేవతలు, ప్రాణులు — దేన్ని ఆత్మకు వేరుగా చూస్తే అదే అతణ్ణి విడిచిపోతుంది. “ఈ బ్రాహ్మణత్వం, ఈ క్షత్రియత్వం, ఈ లోకాలు, ఈ దేవతలు, ఈ ప్రాణులు, ఇదంతా — ఈ ఆత్మే.”"],
   ["p", "It was a bold thing to say in a world that took pride in rank and family. Even the highest birth, he was saying, is nothing to hold on to if it is held apart from the Self.", "కులాన్నీ హోదానూ గర్వంగా చూసుకునే లోకంలో అది సాహసమైన మాట. ఎంత గొప్ప పుట్టుకైనా, దాన్ని ఆత్మకు వేరుగా పట్టుకుంటే అది పట్టుకోవలసినది కాదని ఆయన చెబుతున్నాడు."]
  ],
  [
   ["h", "Three Instruments", "మూడు వాద్యాలు"],
   ["p", "Then he gave three pictures, one after another, all from music. When a drum is being beaten, you cannot catch hold of the sounds flying out of it one by one. But if you take hold of the drum, or of the drummer, the sounds are held too. It is the same with a conch being blown, and with a vīṇā being played: grasp the instrument or the player, and all its notes are grasped.", "తర్వాత సంగీతం నుండి మూడు ఉపమానాలు ఒకదాని తర్వాత ఒకటి చెప్పాడు. దుందుభిని (నగారాను) మోగిస్తుండగా దాని నుండి వెలువడే శబ్దాలను ఒక్కొక్కటిగా పట్టుకోలేం. కానీ దుందుభినో, మోగించేవాణ్ణో పట్టుకుంటే, ఆ శబ్దాలన్నీ పట్టుబడతాయి. ఊదుతున్న శంఖమూ అంతే, వాయిస్తున్న వీణా అంతే: వాద్యాన్నో వాయించేవాణ్ణో పట్టుకుంటే దాని స్వరాలన్నీ పట్టుబడతాయి."],
   ["p", "The world is like the sounds — countless, quick, impossible to chase one by one. The Self is like the drum and the drummer. You do not have to know every single thing to know everything. Know the source, and you hold it all.", "ప్రపంచం ఆ శబ్దాల లాంటిది — లెక్కలేనన్ని, వేగంగా దూసుకుపోయేవి, ఒక్కొక్కటిగా వెంటాడలేనివి. ఆత్మ దుందుభి, దాన్ని మోగించేవాడి లాంటిది. అన్నీ తెలుసుకోవడానికి ప్రతి ఒక్కదాన్నీ విడివిడిగా తెలుసుకోనక్కర్లేదు. మూలాన్ని తెలుసుకుంటే, అంతా చేతికి చిక్కుతుంది."],
   ["dyk", "🥁", "The same idea — know the one thing by which everything is known — is taught by Uddālaka to his son Śvetaketu in the Chāndogya Upaniṣad, with clay, copper and iron instead of musical instruments.", "ఒక్కదాన్ని తెలుసుకుంటే అంతా తెలుస్తుంది అనే ఇదే భావాన్ని ఛాందోగ్య ఉపనిషత్తులో ఉద్దాలకుడు తన కుమారుడు శ్వేతకేతువుకు బోధిస్తాడు — సంగీత వాద్యాలకు బదులు మట్టి, రాగి, ఇనుము ఉదాహరణలతో."]
  ],
  [
   ["h", "Smoke from a Damp Fire", "తడి కట్టెల నిప్పు నుండి పొగ"],
   ["p", "His fourth picture was from the household fire. When a fire is lit with damp wood, clouds of smoke pour out of it in all directions. “In just this way, my dear, the Ṛgveda, the Yajurveda, the Sāmaveda, the Atharvaveda, the old stories and the Purāṇas, the sciences, the Upaniṣads, the verses, the sūtras, the explanations and commentaries — all these are the breath of this great Being. They were breathed out by it.”", "ఆయన నాలుగో ఉపమానం ఇంట్లోని అగ్ని నుండి. తడి కట్టెలతో నిప్పు రాజేసినప్పుడు దాని నుండి పొగ మేఘాలు అన్ని దిక్కులకూ వెలువడతాయి. “ప్రియురాలా, సరిగ్గా అలాగే ఋగ్వేదం, యజుర్వేదం, సామవేదం, అథర్వవేదం, ఇతిహాసాలు, పురాణాలు, విద్యలు, ఉపనిషత్తులు, శ్లోకాలు, సూత్రాలు, వ్యాఖ్యానాలు — ఇవన్నీ ఈ మహాభూతానికి ఉచ్ఛ్వాస నిశ్వాసాలు. అదే వాటిని బయటికి శ్వాసించింది.”"],
   ["p", "Think of what that meant to Maitreyī. Her husband was perhaps the most learned man alive. And he was telling her that all his learning, even the Veda itself, was only the breath of the Self — easy as breathing for it, and nothing to be proud of beside it.", "మైత్రేయికి అది ఏమి అర్థం చెప్పిందో ఊహించండి. ఆమె భర్త బహుశా ఆ కాలంలో జీవించి ఉన్నవారిలో అందరికంటే గొప్ప పండితుడు. తన విద్య అంతా, చివరికి వేదం కూడా, ఆత్మకు కేవలం ఊపిరి లాంటిదేనని — దానికి శ్వాస తీసినంత సులభమని, దాని ముందు గర్వించదగినది ఏమీ కాదని — ఆయన ఆమెకు చెబుతున్నాడు."],
   ["src", "Bṛhadāraṇyaka Upaniṣad 2.4.6 (priesthood and kingship forsake the one who sees them apart from the Self; “all this is this Self”); 2.4.7–9 (the drum, the conch and the vīṇā); 2.4.10 (the smoke of damp fuel; the Vedas and other learning as the breath of the great Being). Compare Chāndogya Upaniṣad 6.1.", "బృహదారణ్యక ఉపనిషత్తు 2.4.6 (ఆత్మకు వేరుగా చూసేవాణ్ణి బ్రాహ్మణత్వ క్షత్రియత్వాలు విడిచిపెడతాయి; “ఇదంతా ఈ ఆత్మే”); 2.4.7–9 (దుందుభి, శంఖం, వీణ); 2.4.10 (తడి కట్టెల పొగ; వేదాలూ ఇతర విద్యలూ మహాభూతపు శ్వాస). పోల్చండి: ఛాందోగ్య ఉపనిషత్తు 6.1."]
  ]
 ],
 remember: [
  ["Everything turns away from the one who sees it as apart from the Self.", "దేన్ని ఆత్మకు వేరుగా చూస్తే అదే మనల్ని విడిచిపోతుంది."],
  ["Grasp the drum or the drummer, and all its sounds are grasped — so with the Self.", "దుందుభినో వాయించేవాణ్ణో పట్టుకుంటే శబ్దాలన్నీ పట్టుబడతాయి — ఆత్మ విషయమూ అంతే."],
  ["The Vedas and all learning are the breath of the great Being, like smoke from a damp fire.", "తడి కట్టెల నిప్పు నుండి పొగలాగా, వేదాలూ సకల విద్యలూ మహాభూతపు శ్వాస."]
 ],
 think: ["Yājñavalkya used a drum, a conch and a vīṇā to explain the Self. If you had to explain “one thing behind many things” to a friend, what picture would you use?", "ఆత్మను వివరించడానికి యాజ్ఞవల్క్యుడు దుందుభి, శంఖం, వీణలను వాడాడు. “ఎన్నో వాటి వెనక ఉన్న ఒక్కటి” అనే భావాన్ని మీరు స్నేహితుడికి వివరించాలంటే ఏ ఉదాహరణ వాడతారు?"]
},
{
 id: "mtr-5", sage: "maitreyi", n: 5, order: 8005, date: "2026-12-23",
 title: "The Ocean and the Lump of Salt", titleTe: "సముద్రం, ఉప్పు గడ్డ",
 src: "Bṛhadāraṇyaka Upaniṣad 2.4.11–12",
 who: ["maitreyi", "yajnavalkya"],
 pages: [
  [
   ["p", "“As the ocean is the one meeting-place of all waters,” {yajnavalkya|Yājñavalkya} went on, “so the skin is the meeting-place of all touches, the nose of all smells, the tongue of all tastes, the eye of all forms, the ear of all sounds, the mind of all intentions, the heart of all knowing, the hands of all work, the organ of generation of all pleasure, the organ of excretion of all that is let go, the feet of all walking, and speech of all the Vedas.”", "“అన్ని నీళ్ళూ కలిసే ఒకే చోటు సముద్రం అయినట్టే,” అని {yajnavalkya|యాజ్ఞవల్క్యుడు} కొనసాగించాడు, “అన్ని స్పర్శలకూ చర్మం, అన్ని వాసనలకూ ముక్కు, అన్ని రుచులకూ నాలుక, అన్ని రూపాలకూ కన్ను, అన్ని శబ్దాలకూ చెవి, అన్ని సంకల్పాలకూ మనస్సు, అన్ని విద్యలకూ హృదయం, అన్ని పనులకూ చేతులు, సుఖానికి జననేంద్రియం, విసర్జనకు విసర్జనేంద్రియం, అన్ని నడకలకూ పాదాలు, అన్ని వేదాలకూ వాక్కు కలిసే చోటు.”"],
   ["p", "He named every part of the body plainly, as the Upaniṣad does, without shame. Each sense is like a river, and each has its own sea where its waters gather. But all those seas, he was about to say, run into one great ocean.", "ఉపనిషత్తు చెప్పినట్టే, ఆయన శరీరంలోని ప్రతి అవయవాన్నీ సిగ్గుపడకుండా సూటిగా పేర్కొన్నాడు. ప్రతి ఇంద్రియమూ ఒక నది లాంటిది; ప్రతిదానికీ తన నీళ్ళు చేరే ఒక సముద్రం ఉంది. కానీ ఆ సముద్రాలన్నీ ఒకే మహాసముద్రంలో కలుస్తాయని ఆయన చెప్పబోతున్నాడు."]
  ],
  [
   ["h", "Salt in Water", "నీటిలో ఉప్పు"],
   ["p", "“A lump of salt dropped into water dissolves into that very water, and no one can pick it out again. Yet wherever you take a sip, it is salty. In the same way, my dear, this great Being, endless and without a far shore, is nothing but a mass of awareness. Rising out of these elements, it vanishes again into them.”", "“ఉప్పు గడ్డను నీటిలో వేస్తే అది ఆ నీటిలోనే కరిగిపోతుంది; దాన్ని మళ్ళీ ఎవరూ బయటికి తీయలేరు. అయినా ఎక్కడ నుండి గుక్క తీసుకున్నా ఉప్పగానే ఉంటుంది. ప్రియురాలా, అలాగే ఈ మహాభూతం — అనంతమైనది, ఆవలి తీరం లేనిది — కేవలం చైతన్య ఘనమే. ఈ భూతాల నుండి లేచి, మళ్ళీ వాటిలోనే అదృశ్యమవుతుంది.”"],
   ["p", "The salt is not destroyed. It is everywhere in the water — only it can no longer be held in the hand as a separate lump. That is the Upaniṣad's picture of what the self becomes when it knows it is one with the whole.", "ఉప్పు నాశనం కాలేదు. నీటి అంతటా ఉంది — కాకపోతే వేరైన గడ్డగా చేతిలో పట్టుకోలేం. తాను సమస్తంతో ఒకటేనని తెలుసుకున్నప్పుడు జీవుడు ఏమవుతాడో చెప్పడానికి ఉపనిషత్తు ఇచ్చిన చిత్రం అదే."],
   ["dyk", "🧂", "Salt dissolved in water is also the picture Uddālaka uses for his son Śvetaketu in the Chāndogya Upaniṣad — he asks the boy to put salt in water overnight and then find it in the morning.", "నీటిలో కరిగిన ఉప్పు ఉపమానాన్నే ఛాందోగ్య ఉపనిషత్తులో ఉద్దాలకుడు తన కుమారుడు శ్వేతకేతువుకు వాడతాడు — రాత్రి ఉప్పును నీటిలో వేసి, ఉదయం దాన్ని వెతకమంటాడు."],
   ["sglink", "Uddālaka's lesson of the salt", "ఉద్దాలకుని ఉప్పు పాఠం", "ar-5"]
  ],
  [
   ["h", "“After Death There Is No Awareness”", "“మరణం తర్వాత సంజ్ఞ ఉండదు”"],
   ["p", "And then Yājñavalkya said the sentence that would trouble his wife: “Having departed, there is no more awareness. This is what I say, my dear.”", "అప్పుడు యాజ్ఞవల్క్యుడు భార్యను కలవరపెట్టిన ఆ వాక్యం చెప్పాడు: “దేహం విడిచిన తర్వాత సంజ్ఞ (స్పృహ) ఉండదు. ప్రియురాలా, నేను చెప్పేది ఇదే.”"],
   ["sloka", ["న ప్రేత్య సంజ్ఞాస్తి"], ["na pretya saṃjñāsti"], "“After departing, there is no awareness.”", "“దేహం విడిచాక సంజ్ఞ లేదు.”"],
   ["p", "Imagine hearing that from your husband on the morning he leaves you for ever, when you have just given up all his wealth for the sake of immortality. Did he mean that everything simply ends? Maitreyī did not pretend to understand. In the next chapter, she says so.", "భర్త శాశ్వతంగా విడిచి వెళ్ళే ఉదయమే, అమృతత్వం కోసం ఆయన సంపదనంతా వదులుకున్న మీకు ఆయన ఈ మాట చెబితే ఎలా ఉంటుందో ఊహించండి. అంతా అలా ముగిసిపోతుందనా ఆయన అర్థం? తనకు అర్థమైనట్టు మైత్రేయి నటించలేదు. తర్వాతి అధ్యాయంలో ఆ మాటే చెబుతుంది."],
   ["src", "Bṛhadāraṇyaka Upaniṣad 2.4.11 (the ocean as the meeting-place of all waters, and each sense as the meeting-place of its objects); 2.4.12 (the lump of salt; “this great Being, endless, without a far shore, a mass of awareness”; “na pretya saṃjñāsti”). Compare Chāndogya Upaniṣad 6.13.", "బృహదారణ్యక ఉపనిషత్తు 2.4.11 (అన్ని నీళ్ళకూ సముద్రం; ప్రతి ఇంద్రియమూ తన విషయాలకు చేరే చోటు); 2.4.12 (ఉప్పు గడ్డ; “అనంతమైన, ఆవలి తీరం లేని, చైతన్య ఘనమైన మహాభూతం”; “న ప్రేత్య సంజ్ఞాస్తి”). పోల్చండి: ఛాందోగ్య ఉపనిషత్తు 6.13."]
  ]
 ],
 remember: [
  ["As all waters meet in the ocean, every sense gathers its own objects.", "అన్ని నీళ్ళూ సముద్రంలో కలిసినట్టే, ప్రతి ఇంద్రియమూ తన విషయాలను కూడగట్టుకుంటుంది."],
  ["Salt dissolved in water cannot be picked out, yet every sip is salty.", "నీటిలో కరిగిన ఉప్పును తీయలేం, అయినా ప్రతి గుక్కా ఉప్పగానే ఉంటుంది."],
  ["{yajnavalkya|Yājñavalkya} said, “After departing there is no awareness” — and {maitreyi|Maitreyī} was troubled.", "“దేహం విడిచాక సంజ్ఞ లేదు” అని {yajnavalkya|యాజ్ఞవల్క్యుడు} అనగానే {maitreyi|మైత్రేయి} కలవరపడింది."]
 ],
 think: ["The salt is gone from sight but is everywhere in the water. Is something you can no longer see really gone?", "ఉప్పు కంటికి కనబడదు, కానీ నీళ్ళంతా ఉంది. కంటికి కనిపించనిది నిజంగా లేనట్టేనా?"]
},
{
 id: "mtr-6", sage: "maitreyi", n: 6, order: 8006, date: "2026-12-23",
 title: "“Here You Have Bewildered Me”", titleTe: "“ఇక్కడే నన్ను తికమకపెట్టారు”",
 src: "Bṛhadāraṇyaka Upaniṣad 2.4.13–14",
 who: ["maitreyi", "yajnavalkya", "shankara"],
 pages: [
  [
   ["p", "{maitreyi|Maitreyī} spoke up at once. “Right here, sir, you have bewildered me — by saying that after departing there is no awareness.” She had come for immortality, and the answer sounded like its opposite. She did not nod politely. She told her teacher, to his face, that he had confused her.", "{maitreyi|మైత్రేయి} వెంటనే అంది: “స్వామీ, దేహం విడిచాక సంజ్ఞ లేదని చెప్పి — ఇక్కడే మీరు నన్ను తికమకపెట్టారు.” ఆమె అమృతత్వం కోసం వచ్చింది; జవాబు దానికి వ్యతిరేకంలా వినిపించింది. ఆమె మర్యాదకోసం తల ఊపలేదు. తన గురువుకే, ఆయన ముఖం మీదే, ఆయన తనను గందరగోళపరిచాడని చెప్పింది."],
   ["p", "This is one of the bravest moments in the Upaniṣads. Many who heard {yajnavalkya|Yājñavalkya} were too afraid to say they did not understand. Maitreyī, about to lose him for ever, cared more about the truth than about seeming clever.", "ఉపనిషత్తులలోని అత్యంత ధైర్యవంతమైన సన్నివేశాలలో ఇది ఒకటి. {yajnavalkya|యాజ్ఞవల్క్యుని} మాటలు విన్న ఎందరో తమకు అర్థం కాలేదని చెప్పడానికే భయపడ్డారు. ఆయనను శాశ్వతంగా పోగొట్టుకోబోతున్న మైత్రేయి, తెలివైనదానిలా కనిపించడం కంటే సత్యాన్నే ఎక్కువగా పట్టించుకుంది."]
  ],
  [
   ["h", "“I Am Not Saying Anything Confusing”", "“నేను గందరగోళంగా ఏమీ చెప్పడం లేదు”"],
   ["p", "Yājñavalkya answered gently: “I am not saying anything bewildering, my dear. This is quite enough for understanding.” Then he explained what he had meant.", "యాజ్ఞవల్క్యుడు మృదువుగా జవాబిచ్చాడు: “ప్రియురాలా, నేను తికమకపెట్టే మాట ఏదీ చెప్పడం లేదు. అర్థం చేసుకోవడానికి ఇది చాలు.” తర్వాత తన మాటలకు అర్థం వివరించాడు."],
   ["p", "“Where there is something like two, there one smells another, one sees another, one hears another, one speaks to another, one thinks of another, one knows another. But where everything has become one's own Self — then by what, and whom, would one smell? By what, and whom, would one see, hear, speak to, think of, or know? By what would one know That by which one knows all this?”", "“ద్వైతం (రెండు) ఉన్నట్టు ఉన్నచోట, ఒకరు మరొకరిని వాసన చూస్తారు, చూస్తారు, వింటారు, మాట్లాడతారు, తలుస్తారు, తెలుసుకుంటారు. కానీ అంతా తన ఆత్మే అయిపోయినచోట — దేనితో, ఎవరిని వాసన చూస్తారు? దేనితో ఎవరిని చూస్తారు, వింటారు, ఎవరితో మాట్లాడతారు, ఎవరిని తలుస్తారు, తెలుసుకుంటారు? దేని వల్ల ఇదంతా తెలుస్తుందో, దాన్ని దేనితో తెలుసుకోగలరు?”"],
   ["sloka", ["విజ్ఞాతారమరే కేన విజానీయాత్"], ["vijñātāram are kena vijānīyāt"], "“By what, my dear, would one know the knower?”", "“ప్రియురాలా, తెలుసుకునేవాణ్ణి దేనితో తెలుసుకోగలరు?”"]
  ],
  [
   ["h", "What “No Awareness” Meant", "“సంజ్ఞ లేదు” అంటే"],
   ["p", "So the “awareness” that ends is not awareness itself — the Self is pure awareness, a “mass of awareness,” as he had just said. What ends is the kind of knowing that needs two: a knower here and a thing known over there. When the salt has become one with the sea, there is no second thing for it to look at. Nothing is lost; only the separation is gone.", "కాబట్టి అంతమయ్యే “సంజ్ఞ” చైతన్యం కాదు — ఆత్మ స్వయంగా శుద్ధ చైతన్యమే; ఆయన ఇప్పుడే “చైతన్య ఘనం” అన్నాడు కదా. అంతమయ్యేది ఇద్దరు అవసరమైన తెలివి: ఇక్కడ తెలుసుకునేవాడు, అక్కడ తెలియబడేది. ఉప్పు సముద్రంతో ఒకటైపోయాక, అది చూడడానికి రెండవది లేదు. ఏదీ పోలేదు; వేర్పాటు మాత్రమే పోయింది."],
   ["p", "{shankara|Śaṅkara}, in his commentary, explains it in just this way: the eye cannot see itself, and the knower cannot be made into one more object of knowing. It is not that the knower is absent — it is that there is nothing other than it.", "{shankara|శంకరాచార్యులు} తమ భాష్యంలో సరిగ్గా ఇలాగే వివరిస్తారు: కన్ను తనను తాను చూసుకోలేదు; తెలుసుకునేవాణ్ణి తెలియబడే మరో వస్తువుగా మార్చలేం. తెలుసుకునేవాడు లేడని కాదు — వాడికి వేరైనది ఏదీ లేదని అర్థం."],
   ["dyk", "❓", "In the first telling (2.4) the conversation ends right here, on this question. The Upaniṣad does not even record whether Maitreyī replied — the question itself is the lesson.", "మొదటి కథనంలో (2.4) సంభాషణ సరిగ్గా ఈ ప్రశ్నతోనే ముగుస్తుంది. మైత్రేయి ఏమైనా జవాబు చెప్పిందో లేదో కూడా ఉపనిషత్తు నమోదు చేయదు — ఆ ప్రశ్నే పాఠం."],
   ["src", "Bṛhadāraṇyaka Upaniṣad 2.4.13 (“right here you have bewildered me”; “I am not saying anything bewildering; this is enough for understanding”); 2.4.14 (where there is duality one sees another; where all has become the Self, by what would one see?; “vijñātāram are kena vijānīyāt”). Śaṅkara's commentary on these sections.", "బృహదారణ్యక ఉపనిషత్తు 2.4.13 (“ఇక్కడే మీరు నన్ను తికమకపెట్టారు”; “నేను తికమకపెట్టే మాట చెప్పలేదు; అర్థానికి ఇది చాలు”); 2.4.14 (ద్వైతం ఉన్నచోట ఒకరు మరొకరిని చూస్తారు; అంతా ఆత్మే అయినచోట దేనితో చూస్తారు?; “విజ్ఞాతారమరే కేన విజానీయాత్”). ఈ భాగాలపై శంకరాచార్యుల భాష్యం."]
  ]
 ],
 remember: [
  ["{maitreyi|Maitreyī} told her teacher plainly, “Here you have bewildered me.”", "“ఇక్కడే మీరు నన్ను తికమకపెట్టారు” అని {maitreyi|మైత్రేయి} గురువుకు సూటిగా చెప్పింది."],
  ["Where there are two, one sees another; where all is the Self, there is no second to see.", "రెండు ఉన్నచోట ఒకరు మరొకరిని చూస్తారు; అంతా ఆత్మే అయినచోట చూడడానికి రెండవది లేదు."],
  ["“By what would one know the knower?” — the knower cannot be made an object.", "“తెలుసుకునేవాణ్ణి దేనితో తెలుసుకోగలరు?” — తెలుసుకునేవాడు తెలియబడే వస్తువు కాలేడు."]
 ],
 think: ["Maitreyī said “I don't understand” to the greatest teacher of her time. Why is it sometimes hard to say that, and why does it matter?", "తన కాలపు గొప్ప గురువుతో మైత్రేయి “నాకు అర్థం కాలేదు” అని చెప్పింది. ఆ మాట చెప్పడం ఒక్కోసారి ఎందుకు కష్టం? అది ఎందుకు ముఖ్యం?"]
},
{
 id: "mtr-7", sage: "maitreyi", n: 7, order: 8007, date: "2026-12-23",
 title: "Told a Second Time — and the Parting", titleTe: "రెండోసారి చెప్పిన కథ — వీడ్కోలు",
 src: "Bṛhadāraṇyaka Upaniṣad 4.5 · Śatapatha Brāhmaṇa, last book",
 who: ["maitreyi", "yajnavalkya", "janaka_up", "shankara"],
 pages: [
  [
   ["p", "The Bṛhadāraṇyaka Upaniṣad is made of three parts. The conversation of {maitreyi|Maitreyī} closes the first part (2.4). Then comes the long story of {yajnavalkya|Yājñavalkya}'s debates in {janaka_up|Janaka}'s hall and his private teachings to the king. And at the very end of that second part (4.5), the Upaniṣad tells Maitreyī's conversation all over again. Her question is the last word of Yājñavalkya's whole teaching.", "బృహదారణ్యక ఉపనిషత్తులో మూడు భాగాలు ఉన్నాయి. {maitreyi|మైత్రేయి} సంభాషణ మొదటి భాగాన్ని (2.4) ముగిస్తుంది. తర్వాత {janaka_up|జనకుని} సభలో {yajnavalkya|యాజ్ఞవల్క్యుని} వాదాలు, రాజుకు ఆయన ఏకాంతంగా చేసిన బోధలు అనే పెద్ద కథ వస్తుంది. ఆ రెండవ భాగం చివరలో (4.5) ఉపనిషత్తు మైత్రేయి సంభాషణను మళ్ళీ మొదటి నుండి చెబుతుంది. యాజ్ఞవల్క్యుని బోధ మొత్తానికీ ఆమె ప్రశ్నే చివరి మాట."],
   ["p", "The Upaniṣad itself is the closing book of the Śatapatha Brāhmaṇa, the great prose work of the White Yajurveda, so the two tellings stand in that Brāhmaṇa too. Commentators explain the repetition this way: the first time, the teaching is given as revealed truth; the second time it comes as the conclusion of all of Yājñavalkya's reasoning — the same truth, now proven.", "ఈ ఉపనిషత్తు శుక్ల యజుర్వేదపు గొప్ప గద్య గ్రంథమైన శతపథ బ్రాహ్మణంలోని చివరి భాగమే; కాబట్టి ఈ రెండు కథనాలూ ఆ బ్రాహ్మణంలోనూ ఉన్నాయి. ఈ పునరుక్తిని భాష్యకారులు ఇలా వివరిస్తారు: మొదటిసారి బోధ శ్రుతి వాక్యంగా ఇవ్వబడింది; రెండోసారి యాజ్ఞవల్క్యుని తర్కమంతటి ముగింపుగా వస్తుంది — అదే సత్యం, ఇప్పుడు నిరూపించబడి."]
  ],
  [
   ["h", "What Is Different", "తేడాలు ఏమిటి"],
   ["p", "The second telling adds the opening lines we met in Chapter 1 — that Maitreyī was a brahmavādinī — and says plainly that Yājñavalkya was about to take up another way of life. His list of things dear for the Self grows longer: cattle are added, and the Vedas too. His picture of the Being's breath grows larger: sacrifice and offering, food and drink, this world and the next, and all beings are breathed out by it.", "రెండవ కథనం మొదటి అధ్యాయంలో చూసిన ప్రారంభ వాక్యాలను — మైత్రేయి బ్రహ్మవాదిని అని — చేరుస్తుంది; యాజ్ఞవల్క్యుడు మరో జీవన విధానాన్ని చేపట్టబోతున్నాడని స్పష్టంగా చెబుతుంది. ఆత్మ కోసం ప్రియమైనవాటి జాబితా పెరుగుతుంది: పశువులూ, వేదాలూ చేరతాయి. మహాభూతపు శ్వాస చిత్రం విస్తరిస్తుంది: యజ్ఞం, హోమం, అన్నపానాలు, ఈ లోకం, పరలోకం, సకల ప్రాణులూ దాని నుండే వెలువడతాయి."],
   ["p", "Maitreyī's protest is stronger too. Now she says: “Right here, sir, you have led me into the very depth of bewilderment.” And Yājñavalkya's answer is fuller: “This Self, my dear, is imperishable; its nature is never to be cut off.” Only its contact with the elements ends — the Self itself does not.", "మైత్రేయి అభ్యంతరం కూడా బలంగా ఉంటుంది. ఇప్పుడు ఆమె అంటుంది: “స్వామీ, ఇక్కడే మీరు నన్ను తికమక యొక్క అంచులకే తీసుకెళ్ళారు.” యాజ్ఞవల్క్యుని జవాబు కూడా పూర్తిగా ఉంటుంది: “ప్రియురాలా, ఈ ఆత్మ అవినాశి; దాని స్వభావం ఎప్పటికీ తెగిపోకపోవడమే.” భూతాలతో దాని సంబంధం మాత్రమే అంతమవుతుంది — ఆత్మ కాదు."]
  ],
  [
   ["h", "“Not This, Not This”", "“నేతి నేతి”"],
   ["p", "In the second telling he adds one more thing before the end. “This Self is ‘not this, not this.’ It cannot be grasped, for it is never grasped. It does not decay, for it never decays. It does not cling, for it never clings. It is unbound; it does not tremble; it is not harmed.” These are the same words he had taught King Janaka — now given to his wife.", "రెండవ కథనంలో ముగింపుకు ముందు ఆయన ఇంకొక మాట చేరుస్తాడు. “ఈ ఆత్మ ‘ఇది కాదు, ఇది కాదు’ (నేతి నేతి). దాన్ని పట్టుకోలేం, ఎందుకంటే అది ఎప్పుడూ పట్టుబడదు. అది క్షీణించదు, ఎందుకంటే ఎప్పుడూ క్షీణించదు. అది దేనికీ అంటుకోదు. అది బంధం లేనిది; చలించదు; దానికి హాని జరగదు.” ఇవే మాటలు ఆయన జనక మహారాజుకు బోధించాడు — ఇప్పుడు తన భార్యకు ఇచ్చాడు."],
   ["sglink", "“Not this, not this” in Janaka's hall", "జనకుని సభలో “నేతి నేతి”", "yj-5"]
  ],
  [
   ["h", "The Parting", "వీడ్కోలు"],
   ["p", "Then he closed the lesson: “You have now been given the teaching, Maitreyī.”", "తర్వాత పాఠాన్ని ముగించాడు: “మైత్రేయీ, నీకు ఉపదేశం అయిపోయింది.”"],
   ["sloka", ["ఏతావదరే ఖల్వమృతత్వమ్"], ["etāvad are khalv amṛtatvam"], "“This much, my dear, is immortality.”", "“ప్రియురాలా, అమృతత్వం అంటే ఇంతే.”"],
   ["p", "And having said this, Yājñavalkya went away. The Upaniṣad says no more. It does not tell us whether she wept, or followed him, or lived on in the house; it does not tell us where he went or how he died. The last thing we hear between them is the answer to her own first question. She had asked for immortality instead of wealth, and he told her, “This is it.”", "ఇలా చెప్పి యాజ్ఞవల్క్యుడు వెళ్ళిపోయాడు. ఉపనిషత్తు అంతకుమించి ఏమీ చెప్పదు. ఆమె కన్నీరు పెట్టిందో, ఆయన వెంట వెళ్ళిందో, ఇంట్లోనే ఉండిపోయిందో చెప్పదు; ఆయన ఎక్కడికి వెళ్ళాడో, ఎలా మరణించాడో చెప్పదు. వారిద్దరి మధ్య మనం విన్న చివరి మాట, ఆమె మొదటి ప్రశ్నకే జవాబు. ధనానికి బదులు అమృతత్వం అడిగింది; “ఇదే అది” అని ఆయన చెప్పాడు."],
   ["src", "Bṛhadāraṇyaka Upaniṣad 4.5.1–15 (the second telling: the brahmavādinī line; “about to take up another way of life”; cattle and the Vedas added; sacrifice, food, this world and the next added to the breath; “you have led me to the depth of bewilderment”; “this Self is imperishable”; “neti neti”; “etāvad are khalv amṛtatvam”; Yājñavalkya departs). The Upaniṣad forms the last book of the Śatapatha Brāhmaṇa. On the repetition: Śaṅkara and other commentators.", "బృహదారణ్యక ఉపనిషత్తు 4.5.1–15 (రెండవ కథనం: బ్రహ్మవాదిని వాక్యం; “మరో జీవన విధానాన్ని చేపట్టబోతున్నాడు”; పశువులు, వేదాలు చేరడం; యజ్ఞం, అన్నం, ఇహపరలోకాలు శ్వాసలో చేరడం; “తికమక అంచులకే తీసుకెళ్ళారు”; “ఈ ఆత్మ అవినాశి”; “నేతి నేతి”; “ఏతావదరే ఖల్వమృతత్వమ్”; యాజ్ఞవల్క్యుని నిష్క్రమణ). ఈ ఉపనిషత్తు శతపథ బ్రాహ్మణంలో చివరి భాగం. పునరుక్తి గురించి: శంకరాచార్యులు, ఇతర భాష్యకారులు."]
  ]
 ],
 remember: [
  ["The Upaniṣad tells {maitreyi|Maitreyī}'s conversation twice: in 2.4 and again at the end of {yajnavalkya|Yājñavalkya}'s teaching in 4.5.", "ఉపనిషత్తు {maitreyi|మైత్రేయి} సంభాషణను రెండుసార్లు చెబుతుంది: 2.4లో, మళ్ళీ {yajnavalkya|యాజ్ఞవల్క్యుని} బోధ చివరలో 4.5లో."],
  ["The second time he tells her the Self is imperishable — “not this, not this.”", "రెండోసారి ఆత్మ అవినాశి అని — “నేతి నేతి” అని — ఆమెకు చెబుతాడు."],
  ["“This much is immortality,” he said — and went away.", "“అమృతత్వం అంటే ఇంతే” అని చెప్పి ఆయన వెళ్ళిపోయాడు."]
 ],
 think: ["The Upaniṣad tells us nothing about how Maitreyī felt when her husband left. Why do you think it stops exactly where it does?", "భర్త వెళ్ళిపోయినప్పుడు మైత్రేయి ఎలా భావించిందో ఉపనిషత్తు ఏమీ చెప్పదు. అది సరిగ్గా అక్కడే ఎందుకు ఆగిపోయిందని మీరు అనుకుంటున్నారు?"]
},
{
 id: "mtr-8", sage: "maitreyi", n: 8, order: 8008, date: "2026-12-23",
 title: "Kātyāyanī, Who Stayed", titleTe: "ఉండిపోయిన కాత్యాయని",
 src: "Bṛhadāraṇyaka Upaniṣad 2.4.1, 4.5.1–2",
 who: ["katyayani", "maitreyi", "yajnavalkya"],
 pages: [
  [
   ["p", "Every telling of this story has a second woman in it who never speaks. {katyayani|Kātyāyanī} is named in the first line, and the whole conversation begins because {yajnavalkya|Yājñavalkya} wants to settle his property between her and {maitreyi|Maitreyī}. After that she disappears from the text.", "ఈ కథ ప్రతి కథనంలోనూ ఒక్క మాటా మాట్లాడని మరో స్త్రీ ఉంది. {katyayani|కాత్యాయని} పేరు మొదటి వాక్యంలోనే వస్తుంది; ఆమెకూ {maitreyi|మైత్రేయికీ} మధ్య ఆస్తి పంపకం చేయాలని {yajnavalkya|యాజ్ఞవల్క్యుడు} అనుకోవడంతోనే సంభాషణ మొత్తం మొదలవుతుంది. ఆ తర్వాత ఆమె గ్రంథం నుండి మాయమవుతుంది."],
   ["p", "We are told only one thing about her character: that at that time she had the understanding ordinary women had. Read simply, she was the one who kept the house — and when Yājñavalkya left, it was presumably she who kept the cows, the grain, the home, and whatever duties came with them.", "ఆమె స్వభావం గురించి మనకు చెప్పబడింది ఒక్కటే: ఆ సమయంలో ఆమెకు సామాన్య స్త్రీలకు ఉండే అవగాహన ఉండేది అని. సూటిగా చదివితే, ఇల్లు చూసుకున్నది ఆమే — యాజ్ఞవల్క్యుడు వెళ్ళిపోయాక ఆవులూ, ధాన్యమూ, ఇల్లూ, వాటితో వచ్చే బాధ్యతలూ బహుశా ఆమే నిలబెట్టి ఉండాలి."]
  ],
  [
   ["h", "Two Ways, Both Needed", "రెండు దారులు, రెండూ అవసరమే"],
   ["p", "It would be easy to make this a story of a “good” wife and a “lesser” one. The Upaniṣad does praise Maitreyī's choice — that is its whole point. But it never blames Kātyāyanī, and Yājñavalkya himself took care to provide for her. The tradition that keeps this story also taught that the householder's life is the support of all the other stages of life; without the house, there would be no one to feed the student, the hermit or the wandering monk.", "దీన్ని “మంచి” భార్య, “తక్కువ” భార్య కథగా చేయడం సులభం. ఉపనిషత్తు మైత్రేయి ఎంపికను మెచ్చుకుంటుంది — అదే దాని ముఖ్యోద్దేశం. కానీ అది కాత్యాయనిని ఎక్కడా నిందించదు; యాజ్ఞవల్క్యుడే ఆమెకు లోటు లేకుండా చూశాడు. ఈ కథను భద్రపరచిన సంప్రదాయమే గృహస్థాశ్రమం మిగతా ఆశ్రమాలన్నిటికీ ఆధారమని కూడా బోధించింది; ఇల్లు లేకపోతే విద్యార్థికీ, వానప్రస్థునికీ, సంచార సన్యాసికీ అన్నం పెట్టేవారే ఉండరు."],
   ["p", "And remember the small words “at that time.” Nothing in the text says Kātyāyanī never asked Maitreyī's question herself, later, in her own way.", "“ఆ సమయంలో” అనే చిన్న మాటలు గుర్తుంచుకోండి. కాత్యాయని తర్వాత ఎప్పుడో, తనదైన రీతిలో, మైత్రేయి అడిగిన ప్రశ్నే అడగలేదని గ్రంథంలో ఎక్కడా లేదు."]
  ],
  [
   ["h", "The Hard Parts, Plainly", "కష్టమైన విషయాలు, సూటిగా"],
   ["p", "The story has hard edges, and they should be seen clearly. A husband with two wives leaves them both for ever. One is given property, the other a teaching, and then both are left behind. The text describes one wife's mind in words that sound dismissive. These things are as the Upaniṣad tells them; we do not soften them, and we do not add anything to them.", "ఈ కథలో కఠినమైన అంచులు ఉన్నాయి; వాటిని స్పష్టంగా చూడాలి. ఇద్దరు భార్యలున్న భర్త వాళ్ళిద్దరినీ శాశ్వతంగా వదిలి వెళ్ళిపోతాడు. ఒకరికి ఆస్తి, మరొకరికి ఉపదేశం ఇచ్చి, ఇద్దరినీ వెనక వదిలేస్తాడు. ఒక భార్య బుద్ధిని గ్రంథం చిన్నచూపులా వినిపించే మాటలతో వర్ణిస్తుంది. ఉపనిషత్తు ఎలా చెప్పిందో అవి అలాగే ఉన్నాయి; మనం వాటిని మెత్తబరచం, వాటికి ఏమీ చేర్చం."],
   ["p", "What the Upaniṣad does make clear is who got the better gift. Kātyāyanī received what could be counted. Maitreyī received what, as she herself said, was the only thing worth having — and she received it because she had the courage to ask.", "ఎవరికి గొప్ప కానుక దక్కిందో మాత్రం ఉపనిషత్తు స్పష్టంగా చెబుతుంది. కాత్యాయనికి లెక్కపెట్టగలిగినది దక్కింది. మైత్రేయికి, ఆమె స్వయంగా అన్నట్టు, విలువైనది అదొక్కటే అనిపించినది దక్కింది — అడిగే ధైర్యం ఉంది కాబట్టే అది దక్కింది."],
   ["src", "Bṛhadāraṇyaka Upaniṣad 2.4.1 and 4.5.1–2 (Kātyāyanī named; the settlement of property; “Kātyāyanī had at that time only the understanding of women”). On the householder as the support of the other stages of life: the dharma literature, e.g. the Manusmṛti on the four āśramas.", "బృహదారణ్యక ఉపనిషత్తు 2.4.1, 4.5.1–2 (కాత్యాయని పేరు; ఆస్తి పంపకం; “ఆ సమయంలో కాత్యాయనికి సామాన్య స్త్రీల అవగాహన మాత్రమే”). గృహస్థాశ్రమం మిగతా ఆశ్రమాలకు ఆధారం అనే విషయం: ధర్మశాస్త్ర గ్రంథాలు, ఉదాహరణకు నాలుగు ఆశ్రమాలపై మనుస్మృతి."]
  ]
 ],
 remember: [
  ["{katyayani|Kātyāyanī} is named but never speaks; she received the household and its wealth.", "{katyayani|కాత్యాయని} పేరు వస్తుంది కానీ ఒక్క మాటా మాట్లాడదు; ఇల్లూ సంపదా ఆమెకు దక్కాయి."],
  ["The Upaniṣad praises {maitreyi|Maitreyī}'s choice but never blames Kātyāyanī.", "ఉపనిషత్తు {maitreyi|మైత్రేయి} ఎంపికను మెచ్చుకుంటుంది, కానీ కాత్యాయనిని నిందించదు."],
  ["The householder's life, the tradition says, supports all the other stages of life.", "గృహస్థాశ్రమమే మిగతా ఆశ్రమాలన్నిటికీ ఆధారమని సంప్రదాయం చెబుతుంది."]
 ],
 think: ["If Kātyāyanī could tell her side of the story, what do you think she would say?", "కాత్యాయని తన వైపు కథ చెప్పగలిగితే ఏమి చెబుతుందని మీరు అనుకుంటున్నారు?"]
},
{
 id: "mtr-9", sage: "maitreyi", n: 9, order: 8009, date: "2026-12-23",
 title: "What Later Teachers Heard in Her Question", titleTe: "ఆమె ప్రశ్నలో తర్వాతి ఆచార్యులు విన్నది",
 src: "Brahma Sūtra 1.4 with Śaṅkara · Āśvalāyana Gṛhya Sūtra",
 who: ["maitreyi", "yajnavalkya", "vyasa", "ashmarathya", "audulomi", "kashakritsna", "shankara", "gargi", "vadava", "sulabha"],
 pages: [
  [
   ["p", "Long after the morning of the parting, {maitreyi|Maitreyī}'s conversation became one of the most argued-over passages in all Indian philosophy. The Brahma Sūtra — the short verses on Vedānta that tradition ascribes to Bādarāyaṇa, often identified with {vyasa|Vyāsa} — takes it up in its first chapter. The question was: when Yājñavalkya says “the Self is to be seen,” which self does he mean — the individual person, or the Supreme?", "విడిపోయిన ఆ ఉదయానికి చాలా కాలం తర్వాత, {maitreyi|మైత్రేయి} సంభాషణ భారతీయ తత్త్వశాస్త్రమంతటిలో ఎక్కువగా చర్చించబడిన భాగాలలో ఒకటైంది. వేదాంతంపై చిన్న సూత్రాలైన బ్రహ్మసూత్రాలు — సంప్రదాయం వాటిని బాదరాయణునివిగా చెబుతుంది, ఆయనను తరచుగా {vyasa|వ్యాసునిగా} గుర్తిస్తుంది — మొదటి అధ్యాయంలోనే దీన్ని చేపడతాయి. ప్రశ్న ఏమిటంటే: “ఆత్మను చూడాలి” అని యాజ్ఞవల్క్యుడు అన్నప్పుడు ఆయన ఉద్దేశించిన ఆత్మ ఏది — వ్యక్తిగత జీవుడా, పరమాత్మా?"],
   ["p", "After all, he began with “a husband is dear for the sake of the Self” — that sounds like one's own little self. But he ended with a Self by which everything is known — that sounds like the Supreme. The Sūtra answers that the whole passage, read together, is about the Supreme.", "ఎంతైనా, “ఆత్మ కోసమే భర్త ప్రియుడు” అని ఆయన మొదలుపెట్టాడు — అది మన చిన్న ఆత్మలా వినిపిస్తుంది. కానీ దేని వల్ల అంతా తెలుస్తుందో ఆ ఆత్మతో ముగించాడు — అది పరమాత్మలా వినిపిస్తుంది. మొత్తం భాగాన్ని కలిపి చదివితే అది పరమాత్మ గురించేనని సూత్రం జవాబిస్తుంది."]
  ],
  [
   ["h", "Three Old Teachers", "ముగ్గురు ప్రాచీన ఆచార్యులు"],
   ["p", "Then the Sūtra names three earlier teachers who explained why the passage seems to speak of the individual self at all. {ashmarathya|Āśmarathya} said it is to show the promise “know one, know all” is true — the individual and the Supreme are not wholly different. {audulomi|Auḍulomi} said it speaks of the self that, at departure, becomes one with the Supreme — which fits “after departing there is no awareness.” {kashakritsna|Kāśakṛtsna} said it is because the Supreme itself abides as the individual self.", "తర్వాత, ఈ భాగం జీవాత్మ గురించి మాట్లాడినట్టు ఎందుకు కనిపిస్తుందో వివరించిన ముగ్గురు పూర్వ ఆచార్యుల పేర్లను సూత్రం చెబుతుంది. “ఒక్కటి తెలిస్తే అంతా తెలుస్తుంది” అనే ప్రతిజ్ఞ నిజమని చూపడానికే — జీవుడు, పరమాత్మ పూర్తిగా వేరు కారు — అని {ashmarathya|ఆశ్మరథ్యుడు} అన్నాడు. దేహం విడిచేటప్పుడు పరమాత్మతో ఒకటయ్యే జీవుని గురించి అది చెబుతోందని {audulomi|ఔడులోమి} అన్నాడు — “దేహం విడిచాక సంజ్ఞ లేదు” అనే మాటకు అది సరిపోతుంది. పరమాత్మే జీవాత్మగా ఉన్నాడు కాబట్టి అని {kashakritsna|కాశకృత్స్నుడు} అన్నాడు."],
   ["p", "{shankara|Śaṅkara}, commenting on the Sūtra, accepts Kāśakṛtsna's view as the right one: there was never a separate little self to begin with. Later schools of Vedānta read the same lines in their own ways. A question a wife asked her husband became a meeting-ground for centuries of thinkers.", "సూత్రంపై భాష్యం రాసిన {shankara|శంకరాచార్యులు} కాశకృత్స్నుని మతాన్నే సరైనదిగా స్వీకరిస్తారు: మొదటి నుండీ వేరైన చిన్న ఆత్మ అంటూ ఏదీ లేదు. తర్వాతి వేదాంత సంప్రదాయాలు అవే వాక్యాలను తమదైన రీతిలో చదివాయి. ఒక భార్య తన భర్తను అడిగిన ప్రశ్న, శతాబ్దాల ఆలోచనాపరులు కలుసుకునే వేదిక అయింది."],
   ["dyk", "🧘", "Śaṅkara also reads this story as teaching that renunciation goes hand in hand with the search for the Self — which is why it begins with Yājñavalkya leaving home.", "శంకరాచార్యులు ఈ కథను, ఆత్మాన్వేషణతో సన్యాసం కలిసి సాగుతుందనే బోధగా కూడా చదువుతారు — అందుకే కథ యాజ్ఞవల్క్యుడు ఇల్లు విడవడంతో మొదలవుతుంది."]
  ],
  [
   ["h", "Remembered Among the Teachers", "గురువులలో స్మరణ"],
   ["p", "The Āśvalāyana Gṛhya Sūtra, a manual of household rites of the Ṛgveda, lists the teachers to whom a student offers water at the end of his study. Among them it names women: {gargi|Gārgī Vācaknavī}, {vadava|Vaḍavā Prātītheyī}, and Sulabhā Maitreyī. Some read “Sulabhā Maitreyī” as one woman, others as two; the text does not say whether this Maitreyī is Yājñavalkya's wife. What it does show is that women teachers of the Veda were honoured by name in daily rites.", "ఋగ్వేదపు గృహ్యకర్మల గ్రంథమైన ఆశ్వలాయన గృహ్యసూత్రం, అధ్యయనం ముగింపులో విద్యార్థి తర్పణం (నీరు) సమర్పించే గురువుల జాబితా ఇస్తుంది. వారిలో స్త్రీల పేర్లూ ఉన్నాయి: {gargi|గార్గి వాచక్నవి}, {vadava|వడవా ప్రాతీథేయి}, సులభా మైత్రేయి. “సులభా మైత్రేయి”ని కొందరు ఒకే స్త్రీగా, మరికొందరు ఇద్దరిగా చదువుతారు; ఈ మైత్రేయి యాజ్ఞవల్క్యుని భార్యేనా అని గ్రంథం చెప్పదు. కానీ వేదం బోధించిన స్త్రీ గురువులను నిత్యకర్మలలో పేరుపేరునా గౌరవించేవారని అది చూపిస్తుంది."],
   ["p", "In the same Upaniṣad, Gārgī questioned Yājñavalkya in public and won the assembly's respect; Maitreyī questioned him in private and won his last teaching. Between them, the two women draw out the best of the greatest teacher of their age.", "ఇదే ఉపనిషత్తులో గార్గి యాజ్ఞవల్క్యుణ్ణి బహిరంగ సభలో ప్రశ్నించి సభ గౌరవాన్ని పొందింది; మైత్రేయి ఏకాంతంలో ప్రశ్నించి ఆయన చివరి ఉపదేశాన్ని పొందింది. ఈ ఇద్దరు స్త్రీలూ కలిసి, తమ కాలపు గొప్ప గురువులోని అత్యుత్తమమైనదాన్ని బయటికి తెచ్చారు."],
   ["sglink", "Gārgī among the teachers", "గురువులలో గార్గి", "gv-8"]
  ],
  [
   ["h", "Her Gift to Us", "మనకు ఆమె ఇచ్చిన కానుక"],
   ["p", "Maitreyī left no hymn, no book, no school. What she left is a question that anyone can ask on any day: Will this make me free? Will this last? When someone is offered a bigger house, a higher post, more money, and stops to ask, “What would I do with something that will not make me immortal?” — Maitreyī is speaking again.", "మైత్రేయి ఏ సూక్తాన్నీ, గ్రంథాన్నీ, సంప్రదాయాన్నీ వదిలి వెళ్ళలేదు. ఆమె వదిలిపోయింది, ఎవరైనా ఏ రోజైనా అడగగలిగిన ఒక ప్రశ్న: ఇది నన్ను ముక్తుణ్ణి చేస్తుందా? ఇది నిలుస్తుందా? పెద్ద ఇల్లో, పెద్ద పదవో, ఎక్కువ డబ్బో ఎదురైనప్పుడు ఎవరైనా ఆగి “నన్ను అమృతుణ్ణి చేయనిదాన్ని నేనేం చేసుకోను?” అని అడిగితే — మైత్రేయి మళ్ళీ మాట్లాడుతున్నట్టే."],
   ["src", "Brahma Sūtra 1.4.19–22 with Śaṅkara's commentary (the Maitreyī passage is about the Supreme; the views of Āśmarathya, Auḍulomi and Kāśakṛtsna; Śaṅkara accepts Kāśakṛtsna). Śaṅkara's commentary on Bṛhadāraṇyaka Upaniṣad 2.4 (renunciation and Self-knowledge). Āśvalāyana Gṛhya Sūtra, the list of teachers honoured at the end of Vedic study (Gārgī Vācaknavī, Vaḍavā Prātītheyī, Sulabhā Maitreyī).", "బ్రహ్మసూత్రాలు 1.4.19–22, శంకర భాష్యంతో (మైత్రేయి భాగం పరమాత్మ గురించే; ఆశ్మరథ్య, ఔడులోమి, కాశకృత్స్నుల మతాలు; శంకరులు కాశకృత్స్నుని మతాన్ని స్వీకరించడం). బృహదారణ్యక ఉపనిషత్తు 2.4పై శంకర భాష్యం (సన్యాసం, ఆత్మజ్ఞానం). ఆశ్వలాయన గృహ్యసూత్రం, వేదాధ్యయన ముగింపులో గౌరవించే గురువుల జాబితా (గార్గి వాచక్నవి, వడవా ప్రాతీథేయి, సులభా మైత్రేయి)."]
  ]
 ],
 remember: [
  ["The Brahma Sūtra discusses {maitreyi|Maitreyī}'s lesson and says it is about the Supreme Self.", "{maitreyi|మైత్రేయి} బోధను చర్చించిన బ్రహ్మసూత్రాలు, అది పరమాత్మ గురించేనని చెబుతాయి."],
  ["{shankara|Śaṅkara} accepts {kashakritsna|Kāśakṛtsna}'s view: the Supreme itself abides as the individual self.", "పరమాత్మే జీవాత్మగా ఉన్నాడనే {kashakritsna|కాశకృత్స్నుని} మతాన్ని {shankara|శంకరాచార్యులు} స్వీకరించారు."],
  ["The Āśvalāyana Gṛhya Sūtra honours women teachers by name, among them a Maitreyī.", "ఆశ్వలాయన గృహ్యసూత్రం స్త్రీ గురువులను పేరుపేరునా గౌరవిస్తుంది — వారిలో ఒక మైత్రేయి కూడా."]
 ],
 think: ["What is one thing in your own life you might ask Maitreyī's question about: “Will this make me free?”", "మీ జీవితంలో ఏ విషయం గురించి మైత్రేయి ప్రశ్న — “ఇది నన్ను ముక్తుణ్ణి చేస్తుందా?” — అడగాలనిపిస్తుంది?"]
}
]);
