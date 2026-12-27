// Great Kings — Prolaya Vema Reddi, founder of the Reddi kingdom of Addanki and Koṇḍavīḍu. Retold by Hari Pokkuluri.
// Told from Prolaya Vema's Mallavaram inscription (1325) and other Reddi records, the Kaluvacheru grant of the Reddi
// princess Anitalli (1423), the dedications of the poet Erraṇa (Harivaṃśamu, Nṛsiṃhapurāṇamu), the Persian histories
// of Ẓiyāʾ al-Dīn Baranī and Firishta, and later Reddi family histories and Telugu traditions — legends and later
// tellings marked, in fresh original wording. Block format: see the top of ramayana.js and kings.js.
window.KING_PLAN = Object.assign(window.KING_PLAN || {}, { vemareddi: [
  ["After Orugallu Fell", "Baranī · Mallavaram inscription (1325) · Erraṇa's dedications"],
  ["The Mallavaram Stone — Giving Back the Villages", "Mallavaram inscription (1325) · Reddi records · Addanki inscription of Paṇḍaraṅga"],
  ["Free of Delhi — the Telugu Chiefs Together", "Baranī · Firishta · Kaluvacheru grant (1423) · Musunūri records"],
  ["Lord of the Kṛṣṇā Country", "Reddi inscriptions · Telugu records of the age · later family histories"],
  ["Steps to the Mountain — Śrīśailam and Ahobilam", "Reddi records · Erraṇa's Nṛsiṃhapurāṇamu · temple tradition"],
  ["Erraṇa — the Third of the Three Poets", "Erraṇa's Harivaṃśamu, Āraṇyaparva and Nṛsiṃhapurāṇamu · literary tradition"],
  ["Koṇḍavīḍu and the Last Years", "Reddi inscriptions · later family histories · the Koṇḍavīḍu fort"],
  ["Sons, Poets and the End of the House", "Reddi grants · Śrīnātha's works · Kaluvacheru grant · Vijayanagara and Gajapati records"]
] });
window.RMY_WHO = Object.assign({
  "anavota": { "av": "🏰", "en": "Anavōta Reddi", "te": "అనవోతారెడ్డి", "d": "Son and successor of Prolaya Vema Reddi (ruled about 1353–1364). Most historians say the Reddi seat moved from Addanki to the hill fort of Koṇḍavīḍu in his time.", "dt": "ప్రోలయ వేమారెడ్డి కుమారుడు, వారసుడు (సుమారు 1353–1364). ఆయన కాలంలోనే రెడ్డి రాజధాని అద్దంకి నుండి కొండవీడు కోటకు మారిందని చాలామంది చరిత్రకారులు అంటారు." },
  "anavema": { "av": "🌸", "en": "Anavema Reddi", "te": "అనవేమారెడ్డి", "d": "Another son of Prolaya Vema Reddi, who ruled after his brother Anavōta (about 1364–1386) and carried Reddi power north towards the Godāvarī; a builder and giver at Śrīśailam.", "dt": "ప్రోలయ వేమారెడ్డి మరో కుమారుడు; అన్న అనవోతారెడ్డి తర్వాత పాలించి (సుమారు 1364–1386) రెడ్డి అధికారాన్ని గోదావరి వైపు విస్తరించాడు; శ్రీశైలంలో నిర్మాణాలు, దానాలు చేశాడు." },
  "kumaragiri": { "av": "💃", "en": "Kumāragiri Reddi", "te": "కుమారగిరిరెడ్డి", "d": "Son of Anavōta Reddi, ruler of Koṇḍavīḍu (about 1386–1402), famous for his spring festivals. A work on dance, the Vasantarājīyam, now lost, is credited to him.", "dt": "అనవోతారెడ్డి కుమారుడు, కొండవీడు పాలకుడు (సుమారు 1386–1402); వసంతోత్సవాలకు ప్రసిద్ధుడు. ఇప్పుడు దొరకని వసంతరాజీయం అనే నాట్య గ్రంథం ఆయనదని చెబుతారు." },
  "katayavema": { "av": "📜", "en": "Kāṭaya Vema", "te": "కాటయవేముడు", "d": "Kumāragiri Reddi's brother-in-law and minister, who governed the Godāvarī lands from Rājamahendravaram and wrote Sanskrit commentaries on Kālidāsa's plays.", "dt": "కుమారగిరిరెడ్డి సోదరి భర్త, మంత్రి; రాజమహేంద్రవరం నుండి గోదావరి సీమను ఏలాడు; కాళిదాసు నాటకాలకు సంస్కృత వ్యాఖ్యలు రాశాడు." },
  "komativema": { "av": "🎼", "en": "Peda Kōmaṭi Vema Reddi", "te": "పెదకోమటి వేమారెడ్డి", "d": "Ruler of Koṇḍavīḍu (about 1402–1420) from another branch of the Reddi family; a scholar-king to whom the Saṅgītacintāmaṇi, a work on music, is credited. The poet Śrīnātha served at his court.", "dt": "రెడ్డి వంశపు మరో శాఖకు చెందిన కొండవీడు పాలకుడు (సుమారు 1402–1420); పండిత రాజు; సంగీతచింతామణి అనే సంగీత గ్రంథం ఆయనదని చెబుతారు. కవి శ్రీనాథుడు ఆయన ఆస్థానంలో ఉన్నాడు." },
  "vemana": { "av": "🧘", "en": "Vemana", "te": "వేమన", "d": "The Telugu poet of short, sharp verses ending ‘Viśvadābhirāma, vinura Vema’. Folk tradition links him with the Reddi royal house of Koṇḍavīḍu, but his dates are much debated — scholars place him anywhere from the fourteenth to the seventeenth century.", "dt": "‘విశ్వదాభిరామ వినుర వేమ’ అని ముగిసే చిన్న, పదునైన పద్యాల తెలుగు కవి. జానపద సంప్రదాయం ఆయనను కొండవీటి రెడ్డి రాజవంశంతో కలుపుతుంది; కానీ ఆయన కాలం గురించి గట్టి చర్చ ఉంది — పండితులు పధ్నాలుగో శతాబ్దం నుండి పదిహేడో శతాబ్దం వరకు ఎక్కడైనా ఉంచుతారు." },
  "pandaranga": { "av": "🪨", "en": "Paṇḍaraṅga", "te": "పండరంగడు", "d": "A general of the Eastern Cālukya king Guṇaga Vijayāditya III in the ninth century. His inscription at Addanki holds one of the oldest known verses in Telugu.", "dt": "తొమ్మిదో శతాబ్దంలో తూర్పు చాళుక్య రాజు గుణగ విజయాదిత్యుని సేనాని. అద్దంకిలోని ఆయన శాసనంలో తెలుగులో తెలిసిన అతి పురాతన పద్యాలలో ఒకటి ఉంది." }
}, window.RMY_WHO || {});
window.KING_CHAPTERS = (window.KING_CHAPTERS || []).concat([
{
 id: "pvr-1", king: "vemareddi", n: 1, order: 6401, date: "2026-12-27",
 title: "After Orugallu Fell", titleTe: "ఓరుగల్లు పతనం తర్వాత",
 src: "Baranī · Mallavaram inscription (1325) · Erraṇa's dedications",
 who: ["prolayavema", "prataparudra", "mbtughluq", "prolaya", "errana"],
 pages: [
  [
   ["p", "In the year 1323 the great city of Orugallu — Warangal — fell to the army of Ulugh Khān, the Delhi prince who two years later became Sultan {mbtughluq|Muḥammad bin Tughluq}. {prataparudra|Pratāparudra}, the last Kākatīya king, was taken prisoner and died on the way north. For about two hundred years the Kākatīyas had held the Telugu country together under one roof. Now that roof had fallen in, and Delhi's officers began to govern the land from Warangal.", "1323వ సంవత్సరంలో మహానగరం ఓరుగల్లు — వరంగల్ — ఉలుగ్ ఖాన్ సైన్యం చేతిలో పడిపోయింది. ఈ ఢిల్లీ యువరాజే రెండేళ్ళ తర్వాత సుల్తాన్ {mbtughluq|మహమ్మద్ బిన్ తుగ్లక్} అయ్యాడు. చివరి కాకతీయ రాజు {prataparudra|ప్రతాపరుద్రుడు} బందీగా పట్టుబడి, ఉత్తరానికి తీసుకుపోతుండగా దారిలోనే కన్నుమూశాడు. దాదాపు రెండు వందల ఏళ్ళపాటు కాకతీయులు తెలుగు దేశాన్నంతా ఒకే గొడుగు కింద నిలిపారు. ఇప్పుడు ఆ గొడుగు కూలిపోయింది; ఢిల్లీ అధికారులు వరంగల్ నుండి దేశాన్ని ఏలడం మొదలుపెట్టారు."],
   ["p", "Yet only about two years later, a stone set up in a village of the country between the Kṛṣṇā and the Guṇḍlakamma rivers spoke in a very different voice. It was cut in 1325 for a Telugu chief named {prolayavema|Prolaya Vema Reddi}, and it said that he had given back to brāhmaṇa families the gift-villages that had been taken from them. A new Telugu kingdom was being born. This is the story of the man who founded it.", "అయినా దాదాపు రెండేళ్ళకే, కృష్ణా గుండ్లకమ్మ నదుల మధ్య సీమలోని ఒక గ్రామంలో నిలిపిన ఒక శిల పూర్తిగా వేరే గొంతుతో మాట్లాడింది. 1325లో {prolayavema|ప్రోలయ వేమారెడ్డి} అనే తెలుగు నాయకుని పేరిట చెక్కిన ఆ శాసనం, బ్రాహ్మణ కుటుంబాల నుండి లాక్కున్న దాన గ్రామాలను ఆయన వారికి తిరిగి ఇచ్చాడని చెబుతుంది. ఒక కొత్త తెలుగు రాజ్యం పుడుతోంది. దాన్ని స్థాపించిన మనిషి కథ ఇది."]
  ],
  [
   ["h", "Who Was He?", "ఆయన ఎవరు?"],
   ["p", "Little is known of his early life. His name is usually explained in the Telugu way, with the father's name first: Vema, son of Prolaya. He belonged to the Panta family of the Reddis. The word *reḍḍi* comes from an old title for a village headman, and many Reddi families of that time were landholders and farmers who had also served the Kākatīyas as officers and soldiers. No record tells us where Vema was born, or how old he was in 1323.", "ఆయన చిన్ననాటి జీవితం గురించి మనకు తెలిసింది చాలా తక్కువ. ఆయన పేరును సాధారణంగా తెలుగు పద్ధతిలో — తండ్రి పేరు ముందు పెట్టి — వివరిస్తారు: ప్రోలయ కుమారుడు వేముడు. ఆయన రెడ్లలో పంట వంశానికి చెందినవాడు. *రెడ్డి* అనే మాట గ్రామ పెద్దకు ఉండే ఒక పాత బిరుదు నుండి వచ్చింది. ఆ కాలంలో చాలా రెడ్డి కుటుంబాలు భూస్వాములు, రైతులు; వారిలో చాలామంది కాకతీయుల దగ్గర అధికారులుగా, సైనికులుగా కూడా పనిచేశారు. వేముడు ఎక్కడ పుట్టాడో, 1323 నాటికి ఆయన వయసెంతో ఏ శాసనమూ చెప్పదు."],
   ["p", "What we do know comes mainly from three kinds of evidence: the stone and copper-plate records of Vema and his sons; the poems of {errana|Erraṇa}, the poet of his court, whose dedications praise him; and the Persian histories of Delhi, which describe the revolts in the Telugu country but name few of the Telugu chiefs. Family histories written much later fill some gaps, but they must be used with care.", "మనకు తెలిసింది ముఖ్యంగా మూడు రకాల ఆధారాల నుండి వస్తుంది: వేముడు, ఆయన కొడుకులు వేయించిన శిలా శాసనాలు, తామ్రశాసనాలు; ఆయన ఆస్థాన కవి {errana|ఎఱ్ఱన} తన కావ్యాలలో ఆయనకు చేసిన అంకితాలు, ప్రశంసలు; తెలుగు దేశంలోని తిరుగుబాట్లను వర్ణించినా తెలుగు నాయకుల పేర్లు అంతగా చెప్పని ఢిల్లీ పారసీక చరిత్రలు. చాలా కాలం తర్వాత రాసిన వంశ చరిత్రలు కొన్ని ఖాళీలను నింపుతాయి, కానీ వాటిని జాగ్రత్తగా వాడుకోవాలి."]
  ],
  [
   ["h", "Many Chiefs, One Moment", "ఎందరో నాయకులు, ఒకే సమయం"],
   ["p", "Vema was not alone. In those same years {prolaya|Prolaya Nāyaka} of the Musunūri family was gathering chiefs in the Godāvarī country, and others were rising in the hills and in the delta. Each began as a local leader. Each found that the Sultanate, far away in Delhi and soon troubled by revolts and famine elsewhere, could not hold the whole Telugu coast. Vema made himself master of the country around Addanki, near the Guṇḍlakamma river, in today's Prakāśam district.", "వేముడు ఒంటరివాడు కాడు. అవే సంవత్సరాలలో ముసునూరి వంశపు {prolaya|ప్రోలయ నాయకుడు} గోదావరి సీమలో నాయకులను కూడగడుతున్నాడు; కొండల్లో, డెల్టాలో ఇంకా ఎందరో తలెత్తుతున్నారు. ప్రతి ఒక్కరూ ఒక స్థానిక నాయకునిగానే మొదలుపెట్టారు. దూరాన ఢిల్లీలో ఉండి, త్వరలోనే ఇతర చోట్ల తిరుగుబాట్లతో, కరువులతో సతమతమైన సుల్తానుల రాజ్యం తెలుగు తీరాన్నంతా పట్టుకోలేదని అందరూ గ్రహించారు. నేటి ప్రకాశం జిల్లాలో, గుండ్లకమ్మ నది దగ్గరి అద్దంకి సీమకు వేముడు ఏలికయ్యాడు."],
   ["kglink", "When Orugallu fell — from the life of the Musunūri Nāyakas", "ఓరుగల్లు పతనం — ముసునూరి నాయకుల జీవితం నుండి", "mn-1"],
   ["dyk", "🪨", "For this age, stones are often our best witnesses. The Mallavaram inscription of 1325 is the earliest dated record of Prolaya Vema, and it already shows him acting as a king.", "ఈ కాలానికి శాసనాలే చాలాసార్లు మనకు అత్యుత్తమ సాక్షులు. 1325 నాటి మల్లవరం శాసనమే ప్రోలయ వేమారెడ్డి తొలి తేదీ గల శాసనం; అందులోనే ఆయన ఒక రాజులా వ్యవహరిస్తున్నట్టు కనిపిస్తుంది."],
   ["src", "Ẓiyāʾ al-Dīn Baranī, Tārīkh-i Fīrūz Shāhī (the taking of Warangal, 1323). Mallavaram inscription of Prolaya Vema Reddi (1325: the return of agrahāras). Erraṇa's dedication of the Harivaṃśamu (praise of Prolaya Vema). Reddi family histories are much later and are used with care.", "జియావుద్దీన్ బరనీ, తారీఖ్-ఎ-ఫిరోజ్ షాహీ (1323లో వరంగల్ పతనం). ప్రోలయ వేమారెడ్డి మల్లవరం శాసనం (1325: అగ్రహారాలను తిరిగి ఇవ్వడం). ఎఱ్ఱన హరివంశము అంకితం (ప్రోలయ వేముని ప్రశంస). రెడ్డి వంశ చరిత్రలు చాలా తరువాతివి; వాటిని జాగ్రత్తగా వాడాం."]
  ]
 ],
 remember: [
  ["Orugallu fell to the Delhi army in 1323, and the Kākatīya kingdom ended.", "1323లో ఓరుగల్లు ఢిల్లీ సేనకు లొంగిపోయింది; కాకతీయ రాజ్యం ముగిసింది."],
  ["By 1325 {prolayavema|Prolaya Vema Reddi} was ruling the Addanki country as a Telugu king.", "1325 నాటికే {prolayavema|ప్రోలయ వేమారెడ్డి} అద్దంకి సీమను తెలుగు రాజుగా ఏలుతున్నాడు."],
  ["His story comes from his inscriptions, the poet {errana|Erraṇa}, and the Persian histories.", "ఆయన కథ ఆయన శాసనాల నుండి, కవి {errana|ఎఱ్ఱన} నుండి, పారసీక చరిత్రల నుండి తెలుస్తుంది."]
 ],
 think: ["When a great kingdom falls, some people give up and others start again. What do you think a man needed to start a new kingdom only two years after Orugallu fell?", "ఒక గొప్ప రాజ్యం కూలిపోయినప్పుడు కొందరు ఆశ వదులుకుంటారు, మరికొందరు మళ్ళీ మొదలుపెడతారు. ఓరుగల్లు పడిపోయిన రెండేళ్ళకే కొత్త రాజ్యం మొదలుపెట్టడానికి ఒక మనిషికి ఏమేం కావాలని మీరనుకుంటున్నారు?"]
},
{
 id: "pvr-2", king: "vemareddi", n: 2, order: 6402, date: "2026-12-27",
 title: "The Mallavaram Stone — Giving Back the Villages", titleTe: "మల్లవరం శిల — గ్రామాలను తిరిగి ఇవ్వడం",
 src: "Mallavaram inscription (1325) · Reddi records · Addanki inscription of Paṇḍaraṅga",
 who: ["prolayavema", "pandaranga"],
 pages: [
  [
   ["h", "What Is an Agrahāra?", "అగ్రహారం అంటే ఏమిటి?"],
   ["p", "For many centuries Indian kings had given whole villages, or the revenue of villages, to families of learned brāhmaṇas. Such a gift-village was called an *agrahāra*. The families who lived there were expected to study and teach the Vedas and the śāstras, perform rites, and keep learning alive from generation to generation. The gift was usually written on copper plates, so that no later officer could take it away.", "అనేక శతాబ్దాలుగా భారతీయ రాజులు విద్వాంసులైన బ్రాహ్మణ కుటుంబాలకు గ్రామాలను గాని, గ్రామాల శిస్తును గాని దానంగా ఇచ్చేవారు. అలాంటి దాన గ్రామాన్ని *అగ్రహారం* అంటారు. అక్కడ నివసించే కుటుంబాలు వేదాలనూ శాస్త్రాలనూ చదివి, బోధించి, క్రతువులు చేసి, తరతరాలుగా విద్యను నిలబెట్టాలని ఆశించేవారు. తర్వాత వచ్చే ఏ అధికారీ దాన్ని లాక్కోకుండా ఆ దానాన్ని సాధారణంగా రాగిరేకుల మీద రాసేవారు."],
   ["p", "In the confusion after 1323 many such grants were lost. The kings who had made them were gone; new officers collected the land revenue as they pleased; some families fled. Prolaya Vema's stone at Mallavaram says that he restored the agrahāras that had been taken away. It is a short record, but it tells us a great deal: within two years of Orugallu's fall, a Telugu ruler was strong enough to give land, and wanted everyone to know it.", "1323 తర్వాతి అల్లకల్లోలంలో అలాంటి ఎన్నో దానాలు పోయాయి. వాటిని ఇచ్చిన రాజులు లేరు; కొత్త అధికారులు తమకు తోచినట్టు శిస్తు వసూలు చేశారు; కొన్ని కుటుంబాలు ఊళ్ళు వదిలి పారిపోయాయి. తీసుకుపోయిన అగ్రహారాలను తాను తిరిగి నిలిపానని ప్రోలయ వేముని మల్లవరం శిల చెబుతుంది. ఇది చిన్న శాసనమే, కానీ చాలా విషయాలు చెబుతుంది: ఓరుగల్లు పడిన రెండేళ్ళలోనే ఒక తెలుగు పాలకుడు భూదానం చేయగలిగేంత బలంగా ఉన్నాడు; ఆ సంగతి అందరికీ తెలియాలని కోరుకున్నాడు."]
  ],
  [
   ["h", "A King's Way of Saying “I Am Here”", "“నేను ఉన్నాను” అని ఒక రాజు చెప్పే విధానం"],
   ["p", "Giving land to learned families and to temples was an old way for an Indian ruler to show that he ruled by dharma. When Vema gave back the lost villages, he was doing more than a kindness. He was telling the people of the Kṛṣṇā country that the old order — the order of the Kākatīyas — had a new protector, and that grants made in his name would be honoured.", "విద్వాంసుల కుటుంబాలకూ ఆలయాలకూ భూమి ఇవ్వడం, తాను ధర్మంగా పాలిస్తున్నానని ఒక భారతీయ రాజు చూపించుకునే పాత పద్ధతి. పోయిన గ్రామాలను వేముడు తిరిగి ఇచ్చినప్పుడు అది కేవలం దయ కాదు. పాత వ్యవస్థకు — కాకతీయుల వ్యవస్థకు — ఇప్పుడు ఒక కొత్త రక్షకుడు వచ్చాడనీ, తన పేరు మీద ఇచ్చే దానాలు గౌరవించబడతాయనీ కృష్ణా సీమ ప్రజలకు ఆయన చెబుతున్నాడు."],
   ["p", "Records of the Telugu chiefs in this age often speak bitterly of the Sultanate's soldiers, calling them by old, harsh words for foreigners. Such words show the fear and anger of those years, and the Persian histories, for their part, speak just as harshly of the Telugu rebels. In this story we tell what each side says was done, and leave the insults out.", "ఈ కాలపు తెలుగు నాయకుల శాసనాలు సుల్తానుల సైనికుల గురించి తరచుగా కటువుగా, విదేశీయులకు వాడే పాత కఠిన పదాలతో మాట్లాడతాయి. ఆ మాటలు ఆ సంవత్సరాల భయాన్నీ కోపాన్నీ చూపిస్తాయి. పారసీక చరిత్రలు కూడా తమ వైపు నుండి తెలుగు తిరుగుబాటుదారుల గురించి అంతే కఠినంగా మాట్లాడతాయి. ఈ కథలో ఏ పక్షం ఏం జరిగిందని చెబుతుందో అదే చెబుతాం; తిట్లను వదిలేస్తాం."]
  ],
  [
   ["h", "Addanki", "అద్దంకి"],
   ["p", "Addanki, Vema's first seat, stands on the Guṇḍlakamma in a country of black soil, cotton and millet, with roads running east to the sea and west to the Nallamala hills. It was already an old town. Five hundred years before Vema, {pandaranga|Paṇḍaraṅga}, a general of the Eastern Cālukya kings of Veṅgī, set up an inscription there, and in it are some of the oldest Telugu verses known anywhere.", "వేముని తొలి రాజధాని అద్దంకి గుండ్లకమ్మ ఒడ్డున, నల్లరేగడి నేలలు, పత్తి, జొన్న పండే సీమలో ఉంది. దాని నుండి తూర్పున సముద్రానికి, పడమట నల్లమల కొండలకు దారులు ఉండేవి. అప్పటికే అది పాత ఊరు. వేమునికి ఐదు వందల ఏళ్ళ ముందే, వేంగీ తూర్పు చాళుక్య రాజుల సేనాని {pandaranga|పండరంగడు} అక్కడ ఒక శాసనం వేయించాడు; తెలుగులో ఎక్కడైనా తెలిసిన అతి పురాతన పద్యాలలో కొన్ని అందులోనే ఉన్నాయి."],
   ["p", "So it is fitting that the new kingdom began here. In the years to come, its kings would hold the coast down to the old port of Motupalli, where the Kākatīyas had once promised merchants safety at sea, and their court would become one of the great homes of Telugu poetry.", "కాబట్టి కొత్త రాజ్యం ఇక్కడే మొదలవడం సముచితమే. రాబోయే సంవత్సరాలలో ఈ రాజులు, ఒకప్పుడు కాకతీయులు వ్యాపారులకు సముద్రం మీద రక్షణ వాగ్దానం చేసిన పాత రేవు మోటుపల్లి వరకు తీరాన్ని ఏలారు; వారి ఆస్థానం తెలుగు కవిత్వానికి గొప్ప నెలవుల్లో ఒకటయింది."],
   ["kglink", "Safety at sea — the Motupalli charter, from the Kākatīya story", "సముద్రం మీద రక్షణ — మోటుపల్లి శాసనం, కాకతీయుల కథ నుండి", "kk-4"],
   ["dyk", "📜", "Paṇḍaraṅga's Addanki inscription, of the ninth century, is written in a Telugu metre called *taruvōja*, and is often named as the first Telugu verse inscription.", "తొమ్మిదో శతాబ్దపు పండరంగని అద్దంకి శాసనం *తరువోజ* అనే తెలుగు ఛందస్సులో ఉంది; దాన్ని తరచుగా తొలి తెలుగు పద్య శాసనం అంటారు."],
   ["src", "Mallavaram inscription of Prolaya Vema Reddi (1325: restoration of agrahārās). Reddi and Musunūri records of the age (their language about the Sultanate's men). Addanki inscription of Paṇḍaraṅga (ninth century, verses in taruvōja). The Motupalli charter of Gaṇapatideva (1244–45).", "ప్రోలయ వేమారెడ్డి మల్లవరం శాసనం (1325: అగ్రహారాల పునరుద్ధరణ). ఆ కాలపు రెడ్డి, ముసునూరి శాసనాలు (సుల్తానుల సైనికుల గురించి వాటి భాష). పండరంగని అద్దంకి శాసనం (తొమ్మిదో శతాబ్దం, తరువోజ పద్యాలు). గణపతిదేవుని మోటుపల్లి అభయ శాసనం (1244–45)."]
  ]
 ],
 remember: [
  ["An *agrahāra* was a village given to learned brāhmaṇa families.", "విద్వాంసులైన బ్రాహ్మణ కుటుంబాలకు దానంగా ఇచ్చిన గ్రామమే *అగ్రహారం*."],
  ["In 1325 {prolayavema|Prolaya Vema} gave back the agrahāras lost after 1323.", "1323 తర్వాత పోయిన అగ్రహారాలను 1325లో {prolayavema|ప్రోలయ వేముడు} తిరిగి ఇచ్చాడు."],
  ["Addanki, his first seat, also holds {pandaranga|Paṇḍaraṅga}'s very old Telugu verses.", "ఆయన తొలి రాజధాని అద్దంకిలోనే {pandaranga|పండరంగని} అతి పురాతన తెలుగు పద్యాలు కూడా ఉన్నాయి."]
 ],
 think: ["Prolaya Vema chose to announce his rule by giving land back rather than by boasting of battles. What does that tell you about what people of his time wanted from a king?", "ప్రోలయ వేముడు యుద్ధాల గురించి గొప్పలు చెప్పుకోకుండా, భూమిని తిరిగి ఇచ్చి తన పాలనను ప్రకటించాడు. ఆ కాలపు ప్రజలు రాజు నుండి ఏం కోరుకున్నారో దీని నుండి ఏం తెలుస్తుంది?"]
},
{
 id: "pvr-3", king: "vemareddi", n: 3, order: 6403, date: "2026-12-27",
 title: "Free of Delhi — the Telugu Chiefs Together", titleTe: "ఢిల్లీ నుండి విముక్తి — తెలుగు నాయకుల ఐక్యత",
 src: "Baranī · Firishta · Kaluvacheru grant (1423) · Musunūri records",
 who: ["prolayavema", "prolaya", "kapaya", "mbtughluq", "barani", "bahmanshah"],
 pages: [
  [
   ["h", "A Sultan with Too Many Fronts", "ఎన్నో రణరంగాలున్న సుల్తాను"],
   ["p", "{mbtughluq|Muḥammad bin Tughluq}, who had taken Warangal as a prince, became Sultan of Delhi in 1325. He was learned and full of bold plans, but many of them went badly: he moved much of Delhi's people for a time to Daulatābād in the Deccan, tried a token copper coinage that failed, and faced famine and revolt in many provinces. The Delhi historian {barani|Baranī}, who knew him, tells all this with sorrow and some bitterness.", "యువరాజుగా వరంగల్‌ను పట్టుకున్న {mbtughluq|మహమ్మద్ బిన్ తుగ్లక్} 1325లో ఢిల్లీ సుల్తాను అయ్యాడు. ఆయన పండితుడు, సాహసమైన ప్రణాళికలు గలవాడు; కానీ వాటిలో చాలా వికటించాయి. ఢిల్లీ ప్రజలను చాలామందిని కొంతకాలం దక్కనులోని దౌలతాబాదుకు తరలించాడు; రాగి నాణేలను వెండి నాణేలకు బదులుగా చలామణీ చేయబోయి విఫలమయ్యాడు; ఎన్నో రాష్ట్రాల్లో కరువులూ తిరుగుబాట్లూ ఎదుర్కొన్నాడు. ఆయనను దగ్గరగా ఎరిగిన ఢిల్లీ చరిత్రకారుడు {barani|బరనీ} ఇదంతా బాధతో, కొంత నిష్ఠూరంతో చెబుతాడు."],
   ["p", "In such a time, a distant province like Telangana and the Telugu coast was hard to hold. Baranī names Tilang — the Telugu country — among the lands that slipped from the Sultan's hands in the 1330s. He gives the Sultanate's side. For the Telugu side, we must turn to the Telugu records.", "అలాంటి సమయంలో తెలంగాణ, తెలుగు తీరం వంటి దూర రాష్ట్రాన్ని పట్టి ఉంచడం కష్టం. 1330లలో సుల్తాను చేజారిన దేశాలలో తిలంగ్ — అంటే తెలుగు దేశం — పేరును బరనీ చెబుతాడు. ఆయన సుల్తానుల వైపు కథ చెబుతాడు. తెలుగు వైపు కథ కోసం తెలుగు శాసనాల దగ్గరకు వెళ్ళాలి."]
  ],
  [
   ["h", "What the Kaluvacheru Grant Remembers", "కలువచేరు శాసనం గుర్తుచేసేది"],
   ["p", "About a hundred years later, in 1423, a Reddi princess named Anitalli issued a copper-plate grant at Kaluvacheru in the Godāvarī country. Looking back, it tells how after the fall of the Kākatīyas the land suffered, and how {prolaya|Prolaya Nāyaka} and then his cousin {kapaya|Kāpaya Nāyaka}, with many other Telugu chiefs, rose and drove out the Sultan's officers. Kāpaya freed Warangal itself in about the mid-1330s.", "దాదాపు వంద సంవత్సరాల తర్వాత, 1423లో, అనితల్లి అనే రెడ్డి రాకుమారి గోదావరి సీమలోని కలువచేరులో ఒక తామ్రశాసనం ఇచ్చింది. అది వెనక్కి తిరిగి చూస్తూ — కాకతీయుల పతనం తర్వాత దేశం ఎలా బాధపడిందో, {prolaya|ప్రోలయ నాయకుడు}, ఆ తర్వాత ఆయన దాయాది {kapaya|కాపయ నాయకుడు} మరెందరో తెలుగు నాయకులతో కలిసి ఎలా లేచి సుల్తాను అధికారులను వెళ్ళగొట్టారో చెబుతుంది. సుమారు 1330ల మధ్యలో కాపయ నాయకుడు వరంగల్‌నే విడిపించాడు."],
   ["p", "Where did Prolaya Vema stand? The records show him ruling on his own in the south of the coast while the Musunūris led the struggle further north. Most historians see the Reddis and the Musunūris as allies in those years — partners against Delhi, though each kept his own land. Exactly how much fighting Vema himself did against the Sultanate's garrisons, the sources do not tell clearly.", "ఆ సమయంలో ప్రోలయ వేముడు ఎక్కడ ఉన్నాడు? ఉత్తరాన ముసునూరి నాయకులు పోరాటాన్ని నడుపుతుండగా, దక్షిణ తీరంలో ఆయన తనంతట తాను పాలిస్తున్నట్టు శాసనాలు చూపిస్తాయి. ఆ సంవత్సరాలలో రెడ్లు, ముసునూరివారు మిత్రులని — ఎవరి నేల వారిదే అయినా ఢిల్లీకి వ్యతిరేకంగా భాగస్వాములని — చాలామంది చరిత్రకారులు భావిస్తారు. సుల్తాను సైనిక స్థావరాలతో వేముడు స్వయంగా ఎంత యుద్ధం చేశాడో ఆధారాలు స్పష్టంగా చెప్పవు."],
   ["kglink", "Orugallu free again — from the life of the Musunūri Nāyakas", "మళ్ళీ స్వతంత్రమైన ఓరుగల్లు — ముసునూరి నాయకుల జీవితం నుండి", "mn-5"]
  ],
  [
   ["h", "New Powers on Every Side", "నలువైపులా కొత్త శక్తులు"],
   ["p", "The 1330s and 1340s changed the whole map of the South. On the Tuṅgabhadrā, the Saṅgama brothers founded Vijayanagara. In 1347, in the western Deccan, Sultanate officers led by {bahmanshah|Ḥasan Bahman Shāh} rebelled against Delhi and founded the Bahmanī kingdom at Gulbarga. Between these two rising powers and the sea lay the small Telugu kingdoms — the Musunūris, the Recherlas, and Vema's Reddi state.", "1330లు, 1340లు దక్షిణాపథ పటాన్నే మార్చేశాయి. తుంగభద్ర ఒడ్డున సంగమ సోదరులు విజయనగరాన్ని స్థాపించారు. 1347లో పశ్చిమ దక్కనులో {bahmanshah|హసన్ బహమన్ షా} నాయకత్వంలో సుల్తానుల అధికారులు ఢిల్లీపై తిరగబడి గుల్బర్గాలో బహమనీ రాజ్యాన్ని స్థాపించారు. పెరుగుతున్న ఈ రెండు శక్తులకూ సముద్రానికీ మధ్య చిన్న తెలుగు రాజ్యాలు ఉన్నాయి — ముసునూరివారు, రేచర్లవారు, వేముని రెడ్డి రాజ్యం."],
   ["p", "For the rest of Vema's life, Delhi was no longer the danger. The danger now came from neighbours. His sons and grandsons would spend a hundred years fighting and making treaties with Vijayanagara, the Bahmanīs, the Recherla Velamas of Telangana and, later, the Gajapatis of Odisha.", "వేముని మిగిలిన జీవితంలో ఢిల్లీ ఇక ప్రమాదం కాదు. ఇప్పుడు ప్రమాదం పొరుగువారి నుండి వచ్చింది. ఆయన కొడుకులు, మనవలు వంద సంవత్సరాలు విజయనగరంతో, బహమనీలతో, తెలంగాణ రేచర్ల వెలమలతో, తర్వాత ఒడిశా గజపతులతో యుద్ధాలు చేస్తూ, సంధులు చేసుకుంటూ గడిపారు."],
   ["kglink", "A rebel helps a rebel — the Bahmanīs are born", "తిరుగుబాటుదారునికి తిరుగుబాటుదారుని సాయం — బహమనీల పుట్టుక", "mn-6"],
   ["src", "Ẓiyāʾ al-Dīn Baranī, Tārīkh-i Fīrūz Shāhī (Muḥammad bin Tughluq's reign; the loss of Tilang). Firishta's history (the founding of the Bahmanī kingdom, 1347). Kaluvacheru grant of Anitalli (1423: the Telugu chiefs' rising). Musunūri and Reddi inscriptions. That the Reddis and Musunūris acted as allies is the usual reading of historians.", "జియావుద్దీన్ బరనీ, తారీఖ్-ఎ-ఫిరోజ్ షాహీ (మహమ్మద్ బిన్ తుగ్లక్ పాలన; తిలంగ్ చేజారడం). ఫెరిష్తా చరిత్ర (1347లో బహమనీ రాజ్య స్థాపన). అనితల్లి కలువచేరు శాసనం (1423: తెలుగు నాయకుల తిరుగుబాటు). ముసునూరి, రెడ్డి శాసనాలు. రెడ్లు, ముసునూరివారు మిత్రులుగా వ్యవహరించారన్నది చరిత్రకారుల సాధారణ అభిప్రాయం."]
  ]
 ],
 remember: [
  ["{mbtughluq|Muḥammad bin Tughluq}'s troubles helped the Telugu chiefs win their freedom.", "{mbtughluq|మహమ్మద్ బిన్ తుగ్లక్} కష్టాలు తెలుగు నాయకులు స్వాతంత్ర్యం సాధించడానికి తోడ్పడ్డాయి."],
  ["The Kaluvacheru grant of 1423 remembers the rising led by {prolaya|Prolaya} and {kapaya|Kāpaya Nāyaka}.", "{prolaya|ప్రోలయ}, {kapaya|కాపయ నాయకుల} తిరుగుబాటును 1423 నాటి కలువచేరు శాసనం గుర్తుచేస్తుంది."],
  ["Vijayanagara and the Bahmanīs rose in the same years as Vema's kingdom.", "వేముని రాజ్యం పుట్టిన సంవత్సరాలలోనే విజయనగరం, బహమనీ రాజ్యం కూడా పుట్టాయి."]
 ],
 think: ["The Telugu chiefs were rivals, yet for a time they worked together against Delhi. What makes rivals become partners, and what makes them rivals again?", "తెలుగు నాయకులు ఒకరికొకరు ప్రత్యర్థులే, అయినా కొంతకాలం ఢిల్లీకి వ్యతిరేకంగా కలిసి పనిచేశారు. ప్రత్యర్థులను భాగస్వాములుగా ఏది చేస్తుంది, మళ్ళీ ప్రత్యర్థులుగా ఏది మారుస్తుంది?"]
},
{
 id: "pvr-4", king: "vemareddi", n: 4, order: 6404, date: "2026-12-27",
 title: "Lord of the Kṛṣṇā Country", titleTe: "కృష్ణా సీమకు ఏలిక",
 src: "Reddi inscriptions · Telugu records of the age · later family histories",
 who: ["prolayavema", "ganapatideva"],
 pages: [
  [
   ["h", "How Far Did He Rule?", "ఆయన రాజ్యం ఎంత దూరం?"],
   ["p", "Vema's inscriptions are found across the country between the Guṇḍlakamma and the Kṛṣṇā, and his gifts reach up into the Nallamala hills as far as Śrīśailam. Historians usually picture his kingdom as running from the hills in the west to the sea in the east, with Addanki at its heart. Its northern and southern edges moved with the fortunes of war, and the records do not draw them sharply.", "గుండ్లకమ్మ, కృష్ణా నదుల మధ్య సీమ అంతటా వేముని శాసనాలు దొరుకుతాయి; ఆయన దానాలు నల్లమల కొండల్లో శ్రీశైలం దాకా చేరుకుంటాయి. పడమట కొండల నుండి తూర్పున సముద్రం దాకా, మధ్యలో అద్దంకితో ఆయన రాజ్యం ఉండేదని చరిత్రకారులు సాధారణంగా ఊహిస్తారు. దాని ఉత్తర, దక్షిణ సరిహద్దులు యుద్ధాల గెలుపోటములతో మారుతూ ఉండేవి; శాసనాలు వాటిని స్పష్టంగా గీయవు."],
   ["p", "Reddi family records name Vema's brothers as his helpers in building the kingdom; among them a Malla Reddi is remembered. In this the Reddis were like many Telugu ruling houses of the time: the kingdom was a family enterprise, with brothers, sons and in-laws holding forts and districts.", "రాజ్య నిర్మాణంలో వేముని తమ్ముళ్ళు ఆయనకు తోడుగా ఉన్నారని రెడ్డి వంశ చరిత్రలు చెబుతాయి; వారిలో మల్లారెడ్డి పేరు గుర్తుంది. ఇందులో రెడ్లు ఆ కాలపు చాలా తెలుగు రాజవంశాల్లాగే ఉన్నారు: రాజ్యం ఒక కుటుంబ వ్యవహారం; అన్నదమ్ములు, కొడుకులు, బంధువులు కోటలనూ సీమలనూ ఏలేవారు."]
  ],
  [
   ["h", "Kākatīya Ways in a New Kingdom", "కొత్త రాజ్యంలో కాకతీయ పద్ధతులు"],
   ["p", "The Reddis did not invent a new way of ruling. They carried on the Kākatīya pattern they had grown up in: chiefs holding land in return for service with soldiers; village tanks dug and repaired for farming; temples given lamps, land and cattle; and grants recorded in Telugu and Sanskrit on stone and copper. Many of the same families who had served {ganapatideva|Gaṇapatideva} and Pratāparudra now served the Reddis.", "రెడ్లు కొత్త పాలనా పద్ధతి ఏదీ కనిపెట్టలేదు. తాము పెరిగిన కాకతీయ విధానాన్నే కొనసాగించారు: సైన్యంతో సేవ చేసినందుకు నాయకులకు భూమి; వ్యవసాయం కోసం ఊరి చెరువులు తవ్వడం, బాగుచేయడం; ఆలయాలకు దీపాలు, భూమి, పశువుల దానాలు; తెలుగులో, సంస్కృతంలో శిలల మీదా రాగిరేకుల మీదా దానాల నమోదు. {ganapatideva|గణపతిదేవునికి}, ప్రతాపరుద్రునికి సేవ చేసిన కుటుంబాలే చాలా ఇప్పుడు రెడ్లకు సేవ చేశాయి."],
   ["p", "Some Telugu records of this age, of the Reddis and of other chiefs, speak with open pride of the families' place as the fourth varṇa, comparing it with the Gaṅgā, which also flows from Viṣṇu's feet. In the old order kings were expected to be kṣatriyas; these new rulers did not pretend to be what they were not, and said that their birth too was pure.", "ఈ కాలపు కొన్ని తెలుగు శాసనాలు — రెడ్లవి, ఇతర నాయకులవి — తమ వంశాలు నాలుగో వర్ణానికి చెందినవని బహిరంగంగా గర్వంగా చెబుతాయి; విష్ణుపాదాల నుండే పుట్టిన గంగతో దాన్ని పోలుస్తాయి. పాత వ్యవస్థలో రాజులు క్షత్రియులు కావాలని ఆశించేవారు; ఈ కొత్త పాలకులు తాము కానిదానిలా నటించలేదు — తమ పుట్టుక కూడా పవిత్రమైనదే అని చెప్పుకున్నారు."]
  ],
  [
   ["h", "What We Do Not Know", "మనకు తెలియనిది"],
   ["p", "It would be easy to fill Vema's life with battles. But his own records say little about wars, and the later family histories, written centuries afterwards, add stories that cannot be checked. We know he held his land for nearly thirty years at a dangerous time, that he was strong enough to give generously, and that his sons inherited a working kingdom. That is already a great deal.", "వేముని జీవితాన్ని యుద్ధాలతో నింపేయడం సులువే. కానీ ఆయన సొంత శాసనాలు యుద్ధాల గురించి పెద్దగా చెప్పవు; శతాబ్దాల తర్వాత రాసిన వంశ చరిత్రలు సరిచూడలేని కథలను జోడిస్తాయి. ప్రమాదకరమైన కాలంలో దాదాపు ముప్పై ఏళ్ళు ఆయన తన నేలను నిలబెట్టుకున్నాడనీ, ఉదారంగా దానాలు చేయగలిగేంత బలంగా ఉన్నాడనీ, ఆయన కొడుకులకు చక్కగా నడుస్తున్న రాజ్యం దక్కిందనీ మనకు తెలుసు. అదే చాలా గొప్ప విషయం."],
   ["dyk", "🌾", "*Reḍḍi* is related to the old Kannaḍa and Telugu word *raṭṭa* or *raṭṭaguḍi*, a village headman. The same root may lie behind the name of the Rāṣṭrakūṭas.", "*రెడ్డి* అనే మాట గ్రామ పెద్దను సూచించే పాత కన్నడ, తెలుగు పదాలు *రట్ట*, *రట్టగుడి*లకు సంబంధించినది. రాష్ట్రకూటుల పేరు వెనకా ఇదే మూలం ఉండవచ్చు."],
   ["src", "Inscriptions of Prolaya Vema Reddi in the Guṇḍlakamma–Kṛṣṇā country and at Śrīśailam. Reddi and other Telugu chiefs' records of the fourteenth century (the fourth varṇa likened to the Gaṅgā). Later Reddi family histories (his brothers, among them Malla Reddi), used with care. The link between *reḍḍi*, *raṭṭaguḍi* and *Rāṣṭrakūṭa* is a common view of historians, not certain.", "గుండ్లకమ్మ–కృష్ణా సీమలో, శ్రీశైలంలో ప్రోలయ వేమారెడ్డి శాసనాలు. పధ్నాలుగో శతాబ్దపు రెడ్డి, ఇతర తెలుగు నాయకుల శాసనాలు (నాలుగో వర్ణాన్ని గంగతో పోల్చడం). తరువాతి రెడ్డి వంశ చరిత్రలు (ఆయన తమ్ముళ్ళు, మల్లారెడ్డి) — జాగ్రత్తగా వాడాం. *రెడ్డి*, *రట్టగుడి*, *రాష్ట్రకూట* మధ్య సంబంధం చరిత్రకారుల సాధారణ అభిప్రాయం, నిశ్చితం కాదు."]
  ]
 ],
 remember: [
  ["{prolayavema|Vema}'s kingdom ran from the Nallamala hills to the sea, with Addanki at its heart.", "{prolayavema|వేముని} రాజ్యం నల్లమల కొండల నుండి సముద్రం దాకా, మధ్యలో అద్దంకితో ఉండేది."],
  ["The Reddis ruled in the old Kākatīya way, with family members holding forts.", "కుటుంబ సభ్యులు కోటలను ఏలుతూ, రెడ్లు పాత కాకతీయ పద్ధతిలోనే పాలించారు."],
  ["His own records say little about his wars; later stories must be used with care.", "ఆయన సొంత శాసనాలు యుద్ధాల గురించి తక్కువే చెబుతాయి; తరువాతి కథలను జాగ్రత్తగా చూడాలి."]
 ],
 think: ["Historians could make Vema's life more exciting by using stories that cannot be checked. Why is it better to say “we do not know”?", "సరిచూడలేని కథలు వాడి చరిత్రకారులు వేముని జీవితాన్ని మరింత ఉత్కంఠగా చెప్పవచ్చు. “మనకు తెలియదు” అని చెప్పడమే ఎందుకు మేలు?"]
},
{
 id: "pvr-5", king: "vemareddi", n: 5, order: 6405, date: "2026-12-27",
 title: "Steps to the Mountain — Śrīśailam and Ahobilam", titleTe: "కొండకు మెట్లు — శ్రీశైలం, అహోబిలం",
 src: "Reddi records · Erraṇa's Nṛsiṃhapurāṇamu · temple tradition",
 who: ["prolayavema", "errana", "anavema"],
 pages: [
  [
   ["h", "The Hard Road to Śrīśailam", "శ్రీశైలానికి కఠినమైన దారి"],
   ["p", "High in the Nallamala hills, above a deep gorge of the Kṛṣṇā, stands the temple of Mallikārjuna and Bhramarāmbā at Śrīśailam, one of the twelve jyotirliṅgas of Śiva. For centuries pilgrims came from all over India. But the way was hard: through thick forest, and, for those who came up from the river, a steep climb from the bathing place at Pātāḷagaṅga to the temple on the plateau.", "నల్లమల కొండల పైన, కృష్ణా నది లోతైన లోయకు ఎగువన, శ్రీశైలంలో మల్లికార్జున స్వామి, భ్రమరాంబ ఆలయం ఉంది — శివుని పన్నెండు జ్యోతిర్లింగాలలో ఒకటి. శతాబ్దాలుగా దేశం నలుమూలల నుండి యాత్రికులు వచ్చేవారు. కానీ దారి కష్టం: దట్టమైన అడవిలో ప్రయాణం; నది నుండి వచ్చేవారికి పాతాళగంగ స్నానఘట్టం నుండి పీఠభూమి మీది ఆలయం దాకా నిటారుగా ఎక్కడం."],
   ["p", "Reddi records, as historians of the dynasty read them, credit Prolaya Vema with building a flight of stone steps from Pātāḷagaṅga up to the temple, so that pilgrims could climb from the holy river to the god in safety. Later visitors to Śrīśailam would still speak of the Reddis' steps.", "రెడ్డి వంశ చరిత్రకారులు శాసనాలను చదివిన ప్రకారం, పవిత్ర నది నుండి దేవుని దగ్గరకు యాత్రికులు సురక్షితంగా ఎక్కేలా పాతాళగంగ నుండి ఆలయం దాకా రాతి మెట్లు కట్టించిన ఘనత ప్రోలయ వేమునిదే. తర్వాత శ్రీశైలానికి వచ్చినవారు కూడా రెడ్ల మెట్ల గురించి చెప్పుకునేవారు."]
  ],
  [
   ["h", "Ahobilam, the Lion's Hill", "అహోబిలం, నరసింహుని కొండ"],
   ["p", "Further south in the same hills lies Ahobilam, sacred to Narasiṃha, the Man-Lion form of Viṣṇu, with shrines scattered along a rocky valley. Here too Prolaya Vema is remembered as a builder of steps for pilgrims. So the founder of the Reddi house is linked with two great shrines of the Nallamala — one of Śiva, one of Viṣṇu. Like most Telugu kings of his age, he honoured both.", "అదే కొండల్లో ఇంకా దక్షిణాన అహోబిలం ఉంది — విష్ణువు నరసింహ రూపానికి పవిత్ర క్షేత్రం; రాతి లోయ పొడవునా అక్కడక్కడ గుడులు. ఇక్కడ కూడా యాత్రికుల కోసం మెట్లు కట్టించినవాడిగా ప్రోలయ వేముడు గుర్తుండిపోయాడు. అలా రెడ్డి వంశ స్థాపకుడు నల్లమలలోని రెండు మహా క్షేత్రాలతో ముడిపడి ఉన్నాడు — ఒకటి శివునిది, ఒకటి విష్ణువుది. ఆ కాలపు చాలా తెలుగు రాజుల్లాగే ఆయన ఇద్దరినీ పూజించాడు."],
   ["p", "His court poet {errana|Erraṇa} wrote a Telugu Purāṇa of Narasiṃha, the Nṛsiṃhapurāṇamu, and offered it to the god of Ahobilam. It tells the story of Prahlāda and of how Narasiṃha came out of the pillar to save him — a story every Telugu child still knows.", "ఆయన ఆస్థాన కవి {errana|ఎఱ్ఱన} నృసింహపురాణము అనే తెలుగు కావ్యం రాసి అహోబిల నరసింహస్వామికే అంకితం ఇచ్చాడు. ప్రహ్లాదుని కథ, అతన్ని కాపాడటానికి స్తంభం నుండి నరసింహుడు బయటికి వచ్చిన కథ అందులో ఉంది — ప్రతి తెలుగు పిల్లవాడికీ ఇప్పటికీ తెలిసిన కథ."]
  ],
  [
   ["h", "Why Steps?", "మెట్లే ఎందుకు?"],
   ["p", "A flight of steps is not a grand thing like a tall tower. But it says something about the king who builds it: that he cared about the ordinary pilgrim, climbing with a bundle of food and a pot of river water, more than about his own name in gold. The Reddi kings after him kept building at Śrīśailam. {anavema|Anavema Reddi}, Vema's son, is especially remembered there for his gifts and halls.", "మెట్ల వరుస ఎత్తైన గోపురం లాంటి గొప్ప కట్టడం కాదు. కానీ అది కట్టించిన రాజు గురించి ఒక విషయం చెబుతుంది: బంగారంతో తన పేరు చెక్కించుకోవడం కంటే, సద్దిమూట, నదీ జలం కుండ పట్టుకుని ఎక్కే సాధారణ యాత్రికుని గురించి ఆయన ఎక్కువగా పట్టించుకున్నాడని. ఆయన తర్వాతి రెడ్డి రాజులూ శ్రీశైలంలో నిర్మాణాలు కొనసాగించారు. వేముని కుమారుడు {anavema|అనవేమారెడ్డి} అక్కడి దానాలకూ మండపాలకూ ప్రత్యేకంగా గుర్తుండిపోయాడు."],
   ["dyk", "🪜", "Pātāḷagaṅga means “the Gaṅgā of the underworld” — the name pilgrims gave to the Kṛṣṇā far below the Śrīśailam plateau.", "పాతాళగంగ అంటే “పాతాళంలోని గంగ” — శ్రీశైలం పీఠభూమికి చాలా కిందుగా ప్రవహించే కృష్ణా నదికి యాత్రికులు పెట్టిన పేరు."],
   ["src", "Reddi inscriptions and records at and about Śrīśailam and Ahobilam, as read by historians of the dynasty (the steps from Pātāḷagaṅga; the Ahobilam steps); the details of these records are discussed by scholars. Erraṇa, Nṛsiṃhapurāṇamu (dedicated to the god of Ahobilam; the story of Prahlāda). Later Reddi records at Śrīśailam (Anavema's gifts).", "శ్రీశైలం, అహోబిలం గురించిన రెడ్డి శాసనాలు, రికార్డులు — వంశ చరిత్రకారులు చదివిన ప్రకారం (పాతాళగంగ నుండి మెట్లు; అహోబిలం మెట్లు); వాటి వివరాలపై పండితుల మధ్య చర్చ ఉంది. ఎఱ్ఱన నృసింహపురాణము (అహోబిల స్వామికి అంకితం; ప్రహ్లాదుని కథ). శ్రీశైలంలో తరువాతి రెడ్డి శాసనాలు (అనవేముని దానాలు)."]
  ]
 ],
 remember: [
  ["{prolayavema|Prolaya Vema} is credited with stone steps from Pātāḷagaṅga up to Śrīśailam.", "పాతాళగంగ నుండి శ్రీశైలం దాకా రాతి మెట్లు కట్టించిన ఘనత {prolayavema|ప్రోలయ వేమునిదే}."],
  ["He is also remembered as a builder of steps at Ahobilam, the Narasiṃha shrine.", "నరసింహ క్షేత్రమైన అహోబిలంలో కూడా మెట్లు కట్టించినవాడిగా ఆయన గుర్తుండిపోయాడు."],
  ["{errana|Erraṇa} offered his Nṛsiṃhapurāṇamu to the god of Ahobilam.", "{errana|ఎఱ్ఱన} తన నృసింహపురాణాన్ని అహోబిల స్వామికి అంకితం ఇచ్చాడు."]
 ],
 think: ["Some kings built tall towers; Prolaya Vema is remembered for steps. If you were a king, what would you build for ordinary people, and why?", "కొందరు రాజులు ఎత్తైన గోపురాలు కట్టించారు; ప్రోలయ వేముడు మెట్ల కోసం గుర్తుండిపోయాడు. మీరు రాజైతే సాధారణ ప్రజల కోసం ఏం కట్టిస్తారు, ఎందుకు?"]
},
{
 id: "pvr-6", king: "vemareddi", n: 6, order: 6406, date: "2026-12-27",
 title: "Erraṇa — the Third of the Three Poets", titleTe: "ఎఱ్ఱన — కవిత్రయంలో మూడవ కవి",
 src: "Erraṇa's Harivaṃśamu, Āraṇyaparva and Nṛsiṃhapurāṇamu · literary tradition",
 who: ["errana", "nannaya", "tikkana", "prolayavema"],
 pages: [
  [
   ["h", "A Gap in the Telugu Mahābhārata", "తెలుగు భారతంలో ఒక ఖాళీ"],
   ["p", "Three hundred years before Vema, the poet {nannaya|Nannaya} had begun to retell the Mahābhārata in Telugu at the court of Rājarāja Narendra in Rājamahendravaram. He finished the first two parvas and part of the third, the Āraṇya Parva — the forest years of the Pāṇḍavas — and then stopped. Tradition says a verse describing bright autumn nights was the last he wrote.", "వేమునికి మూడు వందల ఏళ్ళ ముందు, రాజమహేంద్రవరంలో రాజరాజ నరేంద్రుని ఆస్థానంలో కవి {nannaya|నన్నయ} మహాభారతాన్ని తెలుగులో చెప్పడం మొదలుపెట్టాడు. మొదటి రెండు పర్వాలు, మూడవదైన అరణ్యపర్వంలో — పాండవుల వనవాస కాలంలో — కొంత భాగం పూర్తిచేసి ఆగిపోయాడు. శరదృతువు వెన్నెల రాత్రులను వర్ణించే ఒక పద్యమే ఆయన రాసిన చివరి పద్యమని సంప్రదాయం."],
   ["p", "In the thirteenth century {tikkana|Tikkana} took up the work, but he began with the Virāṭa Parva and went on to the end. Perhaps he felt the forest book belonged to Nannaya. So the Telugu Mahābhārata stood almost complete, with a hole in the middle: the rest of the Āraṇya Parva.", "పదమూడో శతాబ్దంలో {tikkana|తిక్కన} ఆ పని చేపట్టాడు; కానీ ఆయన విరాటపర్వం నుండి మొదలుపెట్టి చివరిదాకా రాశాడు. అరణ్యపర్వం నన్నయదే అని ఆయన భావించాడేమో. అలా తెలుగు భారతం దాదాపు పూర్తయింది, కానీ మధ్యలో ఒక ఖాళీతో: అరణ్యపర్వంలో మిగిలిన భాగం."],
   ["kglink", "Nannaya begins the Telugu Mahābhārata — from the life of Rājarāja Narendra", "నన్నయ తెలుగు భారతాన్ని మొదలుపెట్టడం — రాజరాజ నరేంద్రుని జీవితం నుండి", "rrn-7"]
  ],
  [
   ["h", "The Poet Who Filled It", "ఆ ఖాళీని నింపిన కవి"],
   ["p", "That gap was filled in Prolaya Vema's time by {errana|Erraṇa}, also called Errāpragaḍa. He was a devotee of Śiva who called himself Śambhudāsa, and later poets gave him the title Prabandhaparameśvara, “lord of the narrative poem.” A well-loved tradition says that he wrote the rest of the Āraṇya Parva so that its beginning sounds like Nannaya and its end like Tikkana, joining the two masters without a seam.", "ఆ ఖాళీని ప్రోలయ వేముని కాలంలో {errana|ఎఱ్ఱన} — ఎఱ్ఱాప్రగడ — నింపాడు. ఆయన శివభక్తుడు; తనను శంభుదాసుడని చెప్పుకున్నాడు. తరువాతి కవులు ఆయనకు “ప్రబంధ పరమేశ్వరుడు” అనే బిరుదు ఇచ్చారు. ఆయన అరణ్యపర్వ శేషాన్ని, మొదలు నన్నయలాగా, ముగింపు తిక్కనలాగా వినిపించేలా రాసి, ఆ ఇద్దరు మహాకవులనూ అతుకు కనిపించకుండా కలిపాడని ఎంతో ప్రియమైన సంప్రదాయం చెబుతుంది."],
   ["p", "With Erraṇa's part, the Telugu Mahābhārata was at last whole. Nannaya, Tikkana and Erraṇa are together called the *Kavitrayam*, the Three Poets, and every Telugu student learns their names.", "ఎఱ్ఱన భాగంతో తెలుగు మహాభారతం చివరికి సంపూర్ణమైంది. నన్నయ, తిక్కన, ఎఱ్ఱన ముగ్గురినీ కలిపి *కవిత్రయం* అంటారు; ప్రతి తెలుగు విద్యార్థీ వారి పేర్లు నేర్చుకుంటాడు."]
  ],
  [
   ["h", "Poems for the King and for the God", "రాజుకూ దేవునికీ కావ్యాలు"],
   ["p", "Erraṇa also wrote a Telugu Harivaṃśamu — the story of Kṛṣṇa's family, which completes the Mahābhārata — and dedicated it to {prolayavema|Prolaya Vema Reddi}. In its opening verses he praises his patron's family and generosity; these verses are one of our main witnesses to Vema's reign. His Nṛsiṃhapurāṇamu, as we saw, he offered to the god of Ahobilam.", "ఎఱ్ఱన తెలుగులో హరివంశము కూడా రాశాడు — మహాభారతానికి పూర్తి భాగమైన కృష్ణుని వంశ కథ — దాన్ని {prolayavema|ప్రోలయ వేమారెడ్డికి} అంకితం ఇచ్చాడు. దాని ప్రారంభ పద్యాలలో తన పోషకుని వంశాన్నీ దాతృత్వాన్నీ పొగుడుతాడు; వేముని పాలనకు ఈ పద్యాలే మనకు ముఖ్య సాక్ష్యాలలో ఒకటి. నృసింహపురాణాన్ని, మనం చూసినట్టు, అహోబిల స్వామికి అంకితం చేశాడు."],
   ["p", "So the founder of a small new kingdom, born in hard times, became the patron of the poet who finished the Telugu Mahābhārata. Scholars still discuss the exact order of Erraṇa's works and how much of each was done under Vema himself; but that his court was Erraṇa's home is not in doubt.", "అలా కష్టకాలంలో పుట్టిన ఒక చిన్న కొత్త రాజ్య స్థాపకుడు, తెలుగు మహాభారతాన్ని పూర్తిచేసిన కవికి పోషకుడయ్యాడు. ఎఱ్ఱన కావ్యాల ఖచ్చితమైన క్రమం గురించి, వాటిలో ఎంత వేముని కాలంలోనే పూర్తయిందో అన్న దాని గురించి పండితులు ఇంకా చర్చిస్తారు; కానీ ఎఱ్ఱనకు వేముని ఆస్థానమే నెలవన్నది సందేహం లేని విషయం."],
   ["dyk", "🪶", "The Telugu Mahābhārata took about three hundred years and three poets to complete — from Nannaya in the eleventh century to Erraṇa in the fourteenth.", "తెలుగు మహాభారతం పూర్తి కావడానికి దాదాపు మూడు వందల ఏళ్ళు, ముగ్గురు కవులు పట్టారు — పదకొండో శతాబ్దపు నన్నయ నుండి పధ్నాలుగో శతాబ్దపు ఎఱ్ఱన దాకా."],
   ["src", "Erraṇa, Āndhra Mahābhāratamu, Āraṇya Parva (the part after Nannaya); Harivaṃśamu (dedicated to Prolaya Vema Reddi; praise of his family in the opening); Nṛsiṃhapurāṇamu (offered to the god of Ahobilam). Nannaya's last verse and Erraṇa's blending of styles are literary tradition. The order and dates of Erraṇa's works are discussed by scholars.", "ఎఱ్ఱన, ఆంధ్ర మహాభారతం, అరణ్యపర్వ శేషం (నన్నయ తర్వాతి భాగం); హరివంశము (ప్రోలయ వేమారెడ్డికి అంకితం; ప్రారంభంలో ఆయన వంశ ప్రశంస); నృసింహపురాణము (అహోబిల స్వామికి అంకితం). నన్నయ చివరి పద్యం, ఎఱ్ఱన శైలుల కలయిక — ఇవి సాహిత్య సంప్రదాయం. ఎఱ్ఱన కావ్యాల క్రమం, కాలం గురించి పండితుల చర్చ ఉంది."]
  ]
 ],
 remember: [
  ["{nannaya|Nannaya} stopped in the Āraṇya Parva; {tikkana|Tikkana} wrote from the Virāṭa Parva to the end.", "{nannaya|నన్నయ} అరణ్యపర్వంలో ఆగిపోయాడు; {tikkana|తిక్కన} విరాటపర్వం నుండి చివరిదాకా రాశాడు."],
  ["{errana|Erraṇa} filled the gap and completed the Telugu Mahābhārata.", "{errana|ఎఱ్ఱన} ఆ ఖాళీని నింపి తెలుగు మహాభారతాన్ని పూర్తిచేశాడు."],
  ["Erraṇa dedicated his Harivaṃśamu to {prolayavema|Prolaya Vema Reddi}.", "ఎఱ్ఱన తన హరివంశాన్ని {prolayavema|ప్రోలయ వేమారెడ్డికి} అంకితం ఇచ్చాడు."]
 ],
 think: ["Erraṇa is said to have made his writing sound like the two poets before him, instead of showing off his own style. Why might a great poet choose to do that?", "ఎఱ్ఱన తన సొంత శైలిని ప్రదర్శించకుండా, తనకు ముందున్న ఇద్దరు కవుల్లా వినిపించేలా రాశాడని చెబుతారు. ఒక గొప్ప కవి అలా ఎందుకు చేయాలనుకుంటాడు?"]
},
{
 id: "pvr-7", king: "vemareddi", n: 7, order: 6407, date: "2026-12-27",
 title: "Koṇḍavīḍu and the Last Years", titleTe: "కొండవీడు, చివరి సంవత్సరాలు",
 src: "Reddi inscriptions · later family histories · the Koṇḍavīḍu fort",
 who: ["prolayavema", "anavota", "anavema"],
 pages: [
  [
   ["h", "The Hill Fort", "కొండ మీది కోట"],
   ["p", "About twenty kilometres from today's Guṇṭūru, a long ridge of hills rises out of the coastal plain. On it stand the ruins of Koṇḍavīḍu — walls, gates, granaries, tanks and temples spread across the hilltop. For a hundred years this was the seat of the Reddi kings, and the whole dynasty is often called after it: the Reddis of Koṇḍavīḍu, *Koṇḍavīṭi Reḍḍi rājulu*.", "నేటి గుంటూరుకు దాదాపు ఇరవై కిలోమీటర్ల దూరంలో, తీర మైదానం నుండి ఒక పొడవాటి కొండల వరుస లేస్తుంది. దాని మీద కొండవీడు శిథిలాలు ఉన్నాయి — కొండ పైభాగమంతా ప్రాకారాలు, ద్వారాలు, ధాన్యాగారాలు, చెరువులు, గుడులు. వంద సంవత్సరాలు ఇది రెడ్డి రాజుల రాజధాని; అందుకే ఆ వంశాన్నంతా దీని పేరుతోనే పిలుస్తారు: *కొండవీటి రెడ్డి రాజులు*."],
   ["p", "When did Koṇḍavīḍu become their capital? Most historians say the move from Addanki came under Vema's son {anavota|Anavōta Reddi}. Some later accounts give Vema himself the first fort on the hill. The evidence does not settle the question, and here it is enough to know that Koṇḍavīḍu grew out of the kingdom Vema built.", "కొండవీడు ఎప్పుడు రాజధాని అయింది? అద్దంకి నుండి మార్పు వేముని కుమారుడు {anavota|అనవోతారెడ్డి} కాలంలో జరిగిందని చాలామంది చరిత్రకారులు అంటారు. కొండ మీద తొలి కోట వేమునిదే అని కొన్ని తరువాతి కథనాలు చెబుతాయి. ఆధారాలు ఈ ప్రశ్నను తేల్చవు; వేముడు కట్టిన రాజ్యం నుండే కొండవీడు ఎదిగిందని తెలుసుకుంటే చాలు."]
  ],
  [
   ["h", "A Long Reign Ends", "ఒక సుదీర్ఘ పాలన ముగింపు"],
   ["p", "Prolaya Vema ruled for close to thirty years, from about 1325 until about 1353. We do not know how he died, or how old he was. No record describes a last battle or a deathbed scene, and it is better to say so than to invent one.", "ప్రోలయ వేముడు దాదాపు ముప్పై ఏళ్ళు — సుమారు 1325 నుండి సుమారు 1353 దాకా — పాలించాడు. ఆయన ఎలా కన్నుమూశాడో, అప్పుడు ఆయన వయసెంతో మనకు తెలియదు. చివరి యుద్ధం గాని, మరణశయ్య దృశ్యం గాని ఏ శాసనమూ వర్ణించదు; ఒకటి కల్పించడం కంటే ఆ మాట చెప్పడమే మేలు."],
   ["p", "In those thirty years the Telugu world around him had changed completely. When he began, Delhi's officers sat in Warangal. When he died, Warangal was in Telugu hands again, Vijayanagara was growing strong on the Tuṅgabhadrā, and the Bahmanī sultans ruled from Gulbarga. His small state had survived it all.", "ఆ ముప్పై ఏళ్ళలో ఆయన చుట్టూ ఉన్న తెలుగు ప్రపంచం పూర్తిగా మారిపోయింది. ఆయన మొదలుపెట్టినప్పుడు ఢిల్లీ అధికారులు వరంగల్‌లో ఉన్నారు. ఆయన కన్నుమూసేనాటికి వరంగల్ మళ్ళీ తెలుగువారి చేతుల్లో ఉంది; తుంగభద్ర ఒడ్డున విజయనగరం బలపడుతోంది; బహమనీ సుల్తానులు గుల్బర్గా నుండి పాలిస్తున్నారు. ఆయన చిన్న రాజ్యం వీటన్నిటినీ తట్టుకుని నిలిచింది."]
  ],
  [
   ["h", "Two Sons", "ఇద్దరు కొడుకులు"],
   ["p", "Vema left the kingdom to his son {anavota|Anavōta Reddi}, who ruled for about ten years. After him came Vema's other son {anavema|Anavema Reddi}, who pushed Reddi power north towards the Godāvarī. The two brothers had to face the Recherla Velamas of Telangana, who had overthrown the Musunūris, and the Bahmanī sultans, who wanted the rich coast.", "వేముడు రాజ్యాన్ని కుమారుడు {anavota|అనవోతారెడ్డికి} అప్పగించాడు; ఆయన దాదాపు పదేళ్ళు పాలించాడు. ఆయన తర్వాత వేముని మరో కుమారుడు {anavema|అనవేమారెడ్డి} వచ్చి రెడ్డి అధికారాన్ని ఉత్తరాన గోదావరి వైపు విస్తరించాడు. ముసునూరివారిని పడగొట్టిన తెలంగాణ రేచర్ల వెలమలనూ, సంపన్నమైన తీరాన్ని కోరుకున్న బహమనీ సుల్తానులనూ ఈ అన్నదమ్ములిద్దరూ ఎదుర్కోవలసి వచ్చింది."],
   ["kglink", "Bhīmavaram — the end of the Musunūris and what followed", "భీమవరం — ముసునూరివారి ముగింపు, ఆ తర్వాత", "mn-8"],
   ["dyk", "🏯", "Koṇḍavīḍu was held after the Reddis by Vijayanagara, the Gajapatis and the Qutb Shāhī sultans of Golconda in turn — each added to its walls.", "రెడ్ల తర్వాత కొండవీడును వరుసగా విజయనగరం, గజపతులు, గోల్కొండ కుతుబ్ షాహీ సుల్తానులు ఏలారు — ప్రతి ఒక్కరూ దాని ప్రాకారాలకు ఏదో జోడించారు."],
   ["src", "Reddi inscriptions (Prolaya Vema's reign, about 1325–1353; the succession of Anavōta and Anavema). Later Reddi family histories (the first fort at Koṇḍavīḍu), used with care. The ruins of Koṇḍavīḍu fort, near Guṇṭūru. The date of the move from Addanki to Koṇḍavīḍu is discussed by historians.", "రెడ్డి శాసనాలు (ప్రోలయ వేముని పాలన, సుమారు 1325–1353; అనవోత, అనవేముల వారసత్వం). తరువాతి రెడ్డి వంశ చరిత్రలు (కొండవీడులో తొలి కోట) — జాగ్రత్తగా వాడాం. గుంటూరు దగ్గరి కొండవీడు కోట శిథిలాలు. అద్దంకి నుండి కొండవీడుకు రాజధాని మారిన కాలం గురించి చరిత్రకారుల చర్చ ఉంది."]
  ]
 ],
 remember: [
  ["The Reddi dynasty is named after the hill fort of Koṇḍavīḍu near Guṇṭūru.", "గుంటూరు దగ్గరి కొండవీడు కోట పేరుతోనే రెడ్డి వంశాన్ని పిలుస్తారు."],
  ["{prolayavema|Prolaya Vema} ruled from about 1325 to about 1353.", "{prolayavema|ప్రోలయ వేముడు} సుమారు 1325 నుండి సుమారు 1353 దాకా పాలించాడు."],
  ["His sons {anavota|Anavōta} and {anavema|Anavema} ruled after him, one after the other.", "ఆయన తర్వాత కొడుకులు {anavota|అనవోతుడు}, {anavema|అనవేముడు} ఒకరి తర్వాత ఒకరు పాలించారు."]
 ],
 think: ["We do not know how Prolaya Vema died. Why do you think the people of his time recorded his gifts so carefully, but not the end of his life?", "ప్రోలయ వేముడు ఎలా కన్నుమూశాడో మనకు తెలియదు. ఆ కాలపు ప్రజలు ఆయన దానాలను అంత జాగ్రత్తగా నమోదు చేసి, ఆయన జీవిత ముగింపును ఎందుకు రాయలేదని మీరనుకుంటున్నారు?"]
},
{
 id: "pvr-8", king: "vemareddi", n: 8, order: 6408, date: "2026-12-27",
 title: "Sons, Poets and the End of the House", titleTe: "కొడుకులు, కవులు, వంశం ముగింపు",
 src: "Reddi grants · Śrīnātha's works · Kaluvacheru grant · Vijayanagara and Gajapati records",
 who: ["kumaragiri", "katayavema", "komativema", "srinatha", "virabhadrareddi", "vemana"],
 pages: [
  [
   ["h", "Spring Festivals at Koṇḍavīḍu", "కొండవీటిలో వసంతోత్సవాలు"],
   ["p", "Vema's grandson {kumaragiri|Kumāragiri Reddi} (about 1386–1402) was remembered for his love of music, dance and the spring festival, *vasantotsavam*. A work on dance, the Vasantarājīyam, is credited to him, though it has not survived. His brother-in-law and minister {katayavema|Kāṭaya Vema} governed the Godāvarī lands from Rājamahendravaram and wrote learned Sanskrit commentaries on the plays of Kālidāsa.", "వేముని మనవడు {kumaragiri|కుమారగిరిరెడ్డి} (సుమారు 1386–1402) సంగీతం, నాట్యం, వసంతోత్సవాల మీద మక్కువకు ప్రసిద్ధుడు. వసంతరాజీయం అనే నాట్య గ్రంథం ఆయనదని చెబుతారు, కానీ అది మనకు దక్కలేదు. ఆయన సోదరి భర్త, మంత్రి అయిన {katayavema|కాటయవేముడు} రాజమహేంద్రవరం నుండి గోదావరి సీమను ఏలుతూ, కాళిదాసు నాటకాలకు పాండిత్యపూర్ణమైన సంస్కృత వ్యాఖ్యలు రాశాడు."],
   ["p", "After Kumāragiri, the Reddi family split. {komativema|Peda Kōmaṭi Vema Reddi}, from another branch, took Koṇḍavīḍu (about 1402–1420), while Kāṭaya Vema's line held Rājamahendravaram. The two branches sometimes quarrelled, and their neighbours used those quarrels.", "కుమారగిరి తర్వాత రెడ్డి వంశం రెండుగా చీలింది. మరో శాఖకు చెందిన {komativema|పెదకోమటి వేమారెడ్డి} కొండవీడును చేపట్టాడు (సుమారు 1402–1420); కాటయవేముని వంశం రాజమహేంద్రవరాన్ని ఏలింది. రెండు శాఖలూ అప్పుడప్పుడు గొడవపడ్డాయి; పొరుగువారు ఆ గొడవలను తమకు అనుకూలంగా వాడుకున్నారు."]
  ],
  [
   ["h", "The Age of Śrīnātha", "శ్రీనాథుని యుగం"],
   ["p", "Peda Kōmaṭi Vema was himself a scholar; a work on music, the Saṅgītacintāmaṇi, is credited to him. At his court lived {srinatha|Śrīnātha}, one of the greatest poets in the Telugu language. Tradition says he was the king's officer of learning. Śrīnātha also wrote for the Rājamahendravaram Reddis, and dedicated his Kāśīkhaṇḍamu to {virabhadrareddi|Vīrabhadra Reddi}. From Erraṇa to Śrīnātha, the Reddi century was a golden age of Telugu poetry.", "పెదకోమటి వేముడు స్వయంగా పండితుడు; సంగీతచింతామణి అనే సంగీత గ్రంథం ఆయనదని చెబుతారు. తెలుగు భాషలోని గొప్ప కవులలో ఒకడైన {srinatha|శ్రీనాథుడు} ఆయన ఆస్థానంలో ఉన్నాడు. ఆయన రాజుకు విద్యాధికారి అని సంప్రదాయం. శ్రీనాథుడు రాజమహేంద్రవరం రెడ్ల కోసం కూడా రాశాడు; తన కాశీఖండాన్ని {virabhadrareddi|వీరభద్రారెడ్డికి} అంకితం ఇచ్చాడు. ఎఱ్ఱన నుండి శ్రీనాథుని దాకా — రెడ్ల శతాబ్దం తెలుగు కవిత్వానికి స్వర్ణయుగం."],
   ["p", "Telugu folk tradition also links {vemana|Vemana}, the poet of sharp, simple verses, with the Reddi house — some tellings make him a brother or relative of one of the Koṇḍavīḍu kings. But scholars disagree widely on when Vemana lived, and this link is a tradition, not a fact proved by records.", "పదునైన, సరళమైన పద్యాల కవి {vemana|వేమనను} కూడా తెలుగు జానపద సంప్రదాయం రెడ్డి వంశంతో కలుపుతుంది — కొన్ని కథనాలు ఆయనను కొండవీటి రాజులలో ఒకరికి తమ్ముడిగా, బంధువుగా చెబుతాయి. కానీ వేమన ఏ కాలంవాడో పండితుల మధ్య పెద్ద భేదాభిప్రాయం ఉంది; ఈ సంబంధం సంప్రదాయమే, శాసనాలతో నిరూపితమైన సత్యం కాదు."]
  ],
  [
   ["h", "The End of the House", "వంశం ముగింపు"],
   ["p", "The last ruler of Koṇḍavīḍu, Rāca Vema, held the throne only a few years, and by about 1424 the kingdom had passed to Vijayanagara. The Rājamahendravaram branch lasted a little longer, leaning on Vijayanagara's help, until the Gajapati Kapilendra of Odisha took the Godāvarī country in the 1440s. After about a hundred and twenty years, the house that Prolaya Vema founded was gone.", "కొండవీటి చివరి పాలకుడు రాచవేముడు కొద్ది సంవత్సరాలే సింహాసనం మీద ఉన్నాడు; సుమారు 1424 నాటికి రాజ్యం విజయనగరానికి చేరింది. రాజమహేంద్రవరం శాఖ విజయనగరం సహాయంతో ఇంకొంచెం కాలం నిలిచింది; 1440లలో ఒడిశా గజపతి కపిలేంద్రుడు గోదావరి సీమను పట్టుకునేదాకా. దాదాపు నూట ఇరవై ఏళ్ళ తర్వాత, ప్రోలయ వేముడు స్థాపించిన వంశం అంతరించింది."],
   ["p", "What remained? The steps at Śrīśailam, the walls of Koṇḍavīḍu, the restored agrahāras, and above all the poems — Erraṇa's Mahābhārata and Harivaṃśamu, Śrīnātha's great works. Prolaya Vema began as one chief among many in the ruins of Orugallu. He left behind a kingdom that gave the Telugu language a century of its finest writing.", "మిగిలిందేమిటి? శ్రీశైలంలో మెట్లు, కొండవీటి ప్రాకారాలు, తిరిగి నిలిపిన అగ్రహారాలు — అన్నిటికంటే ముఖ్యంగా కావ్యాలు: ఎఱ్ఱన భారతం, హరివంశం; శ్రీనాథుని మహా కావ్యాలు. ఓరుగల్లు శిథిలాల మధ్య ఎందరో నాయకులలో ఒకడిగా ప్రోలయ వేముడు మొదలుపెట్టాడు. తెలుగు భాషకు ఒక శతాబ్దం పాటు అత్యుత్తమ సాహిత్యాన్నిచ్చిన రాజ్యాన్ని ఆయన మిగిల్చి వెళ్ళాడు."],
   ["kglink", "Rājamahendravaram and Koṇḍavīḍu — from the life of Kapilendra", "రాజమహేంద్రవరం, కొండవీడు — కపిలేంద్రుని జీవితం నుండి", "kpl-5"],
   ["src", "Reddi grants of Kumāragiri, Kāṭaya Vema, Peda Kōmaṭi Vema and the Rājamahendravaram branch. Kāṭaya Vema's commentaries on Kālidāsa. Śrīnātha, Kāśīkhaṇḍamu (dedicated to Vīrabhadra Reddi) and other works. Kaluvacheru grant of Anitalli (1423). Vijayanagara and Gajapati records (the end of Koṇḍavīḍu, about 1424, and of Rājamahendravaram, 1440s). Vemana's link with the Reddis is folk tradition; his date is debated. The Vasantarājīyam is lost and known from later citations.", "కుమారగిరి, కాటయవేముడు, పెదకోమటి వేముడు, రాజమహేంద్రవరం శాఖ రెడ్డి దాన శాసనాలు. కాళిదాసు నాటకాలపై కాటయవేముని వ్యాఖ్యలు. శ్రీనాథుని కాశీఖండము (వీరభద్రారెడ్డికి అంకితం), ఇతర కావ్యాలు. అనితల్లి కలువచేరు శాసనం (1423). విజయనగర, గజపతి శాసనాలు (సుమారు 1424లో కొండవీడు, 1440లలో రాజమహేంద్రవరం ముగింపు). వేమనకు రెడ్లతో సంబంధం జానపద సంప్రదాయం; ఆయన కాలం చర్చనీయం. వసంతరాజీయం దొరకదు; తరువాతి ఉదాహరణల ద్వారా మాత్రమే తెలుసు."]
  ]
 ],
 remember: [
  ["{kumaragiri|Kumāragiri} loved dance and music; {katayavema|Kāṭaya Vema} wrote on Kālidāsa.", "{kumaragiri|కుమారగిరి}కి నాట్యం, సంగీతం అంటే మక్కువ; {katayavema|కాటయవేముడు} కాళిదాసుపై వ్యాఖ్యలు రాశాడు."],
  ["{srinatha|Śrīnātha} served the Reddi courts of Koṇḍavīḍu and Rājamahendravaram.", "{srinatha|శ్రీనాథుడు} కొండవీడు, రాజమహేంద్రవరం రెడ్డి ఆస్థానాలలో ఉన్నాడు."],
  ["Koṇḍavīḍu passed to Vijayanagara about 1424; Rājamahendravaram fell to the Gajapati in the 1440s.", "సుమారు 1424లో కొండవీడు విజయనగరానికి చేరింది; 1440లలో రాజమహేంద్రవరం గజపతి వశమైంది."]
 ],
 think: ["The Reddi kingdom lasted only about 120 years, but its poems are still read 600 years later. Which lasts longer — a kingdom or a book? Why?", "రెడ్డి రాజ్యం దాదాపు 120 ఏళ్ళే నిలిచింది, కానీ దాని కావ్యాలను 600 ఏళ్ళ తర్వాత కూడా చదువుతున్నారు. ఏది ఎక్కువ కాలం నిలుస్తుంది — రాజ్యమా, గ్రంథమా? ఎందుకు?"]
}
]);
