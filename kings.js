// ─────────────── GREAT KINGS · మహారాజులు ───────────────
// A sister of the Great Sages tile (sages.js), using the same reader and styles.
// Index of kings (view-kings) → one king's chapters (view-kings, state.kids = 'k:<key>')
// → chapter reader (view-kingread, state.kids = chapter id).
// Each king's text lives in kings/<key>.js and adds to window.KING_CHAPTERS,
// window.KING_PLAN[<key>] and window.RMY_WHO (shared name sheet).
// Chapter blocks use the same format as the Rāmāyaṇa (see the top of ramayana.js), plus
// 'kglink' (opens another king's chapter). 'sglink' and 'link' still open sage / Rāmāyaṇa chapters.
// Styles come from ramayana.js and sages.js, which must load first.
// Reading progress stays on this phone (localStorage 'vedic_kings').
(function () {
  // [key, name, Telugu, known for, Telugu known for, icon, gradient]
  const KINGS = [
    ['chandragupta', 'Candragupta', 'చంద్రగుప్తుడు', 'Maurya · founder of the first empire', 'మౌర్య · తొలి సామ్రాజ్య స్థాపకుడు', '🏰', 'linear-gradient(160deg,#2a1a06,#b0802a)'],
    ['ashoka', 'Aśoka', 'అశోకుడు', 'The emperor who gave up war', 'యుద్ధాన్ని విడిచిన చక్రవర్తి', '☸️', 'linear-gradient(160deg,#0a1a3a,#3a6ab0)'],
    ['shatakarni', 'Śātakarṇi', 'శాతకర్ణి', 'Gautamīputra · greatest Sātavāhana', 'గౌతమీపుత్ర · శాతవాహన శ్రేష్ఠుడు', '🐎', 'linear-gradient(160deg,#3a0a0a,#b03a2a)'],
    ['kharavela', 'Khāravela', 'ఖారవేలుడు', 'Kaliṅga · the Elephant Cave king', 'కళింగ · హాథీగుంఫా రాజు', '🐘', 'linear-gradient(160deg,#0a2a1a,#2a8a6a)'],
    ['samudragupta', 'Samudragupta', 'సముద్రగుప్తుడు', 'Gupta · the poet-king who conquered', 'గుప్త · దిగ్విజయుడైన కవిరాజు', '🪕', 'linear-gradient(160deg,#2a0a3a,#b0702a)'],
    ['vikramaditya', 'Vikramāditya', 'విక్రమాదిత్యుడు', 'Candragupta II · Gupta · the iron pillar', 'రెండవ చంద్రగుప్తుడు · గుప్త · ఇనుప స్తంభం', '🌙', 'linear-gradient(160deg,#0a1a2a,#c09a3a)'],
    ['skandagupta', 'Skandagupta', 'స్కందగుప్తుడు', 'Gupta · the king who held back the Hūṇas', 'గుప్త · హూణులను నిలువరించిన రాజు', '🛡️', 'linear-gradient(160deg,#1a0a0a,#a04a2a)'],
    ['harsha', 'Harṣa', 'హర్షుడు', 'Harṣavardhana · Kanauj · poet-king of the North', 'హర్షవర్ధనుడు · కనౌజ్ · ఉత్తరాపథ కవిరాజు', '🪷', 'linear-gradient(160deg,#2a0a1a,#c06a4a)'],
    ['pulakeshin', 'Pulakeśin II', 'రెండవ పులకేశి', 'Cālukya of Vātāpi · Lord of the South', 'వాతాపి చాళుక్య · దక్షిణాపథ ప్రభువు', '🐗', 'linear-gradient(160deg,#1a1a0a,#8a6a1a)'],
    ['narasimhavarman', 'Narasiṃhavarman', 'నరసింహవర్మ', 'Mahāmalla · Pallava · taker of Vātāpi', 'మహామల్లుడు · పల్లవ · వాతాపికొండ', '🦁', 'linear-gradient(160deg,#0a1a2a,#2a8a8a)'],
    ['lalitaditya', 'Lalitāditya', 'లలితాదిత్యుడు', 'Muktāpīḍa · Kashmir · the Sun temple of Mārtaṇḍa', 'ముక్తాపీడుడు · కాశ్మీరం · మార్తాండ సూర్యాలయం', '☀️', 'linear-gradient(160deg,#0a1a2a,#8a9ab0)'],
    ['rajaraja', 'Rājarāja', 'రాజరాజ చోళుడు', 'Cōḷa · the Great Temple of Thanjavur', 'చోళ · తంజావూరు బృహదీశ్వరాలయం', '🐅', 'linear-gradient(160deg,#2a0a0a,#c0601a)'],
    ['rajendra', 'Rājendra Cōḷa', 'రాజేంద్ర చోళుడు', 'Cōḷa · the march to the Gaṅgā and the sea', 'చోళ · గంగ వరకు, సముద్రం దాటి', '🌊', 'linear-gradient(160deg,#0a1a3a,#c07a1a)'],
    ['bhoja', 'Bhoja', 'భోజరాజు', 'Paramāra · Dhārā · the scholar-king', 'పరమార · ధారా · పండిత రాజు', '📚', 'linear-gradient(160deg,#1a0a2a,#b07a3a)'],
    ['kakatiya', 'Rudramadevī', 'రుద్రమదేవి', 'Gaṇapatideva & Rudramadevī · Kākatīyas of Orugallu', 'గణపతిదేవుడు, రుద్రమదేవి · ఓరుగల్లు కాకతీయులు', '🏯', 'linear-gradient(160deg,#2a0a1a,#c0902a)'],
    ['prithviraj', 'Pṛthvīrāja', 'పృథ్వీరాజ్', 'Cauhān · Ajmer and Delhi · the battles of Tarāin', 'చౌహాన్ · అజ్మీర్, ఢిల్లీ · తరాయిన్ యుద్ధాలు', '🏹', 'linear-gradient(160deg,#1a0a0a,#b0602a)'],
    ['vijayanagara', 'Harihara & Bukka', 'హరిహర బుక్కరాయలు', 'Saṅgama brothers · founders of Vijayanagara', 'సంగమ సోదరులు · విజయనగర స్థాపకులు', '🏛️', 'linear-gradient(160deg,#1a1206,#b08a3a)'],
    ['krishnadevaraya', 'Kṛṣṇadevarāya', 'శ్రీకృష్ణదేవరాయలు', 'Vijayanagara at its height · poet of Āmuktamālyada', 'విజయనగర వైభవం · ఆముక్తమాల్యద కవి', '🏵️', 'linear-gradient(160deg,#2a0a06,#d0a030)'],
    ['sanga', 'Rāṇā Sāṅgā', 'రాణా సాంగా', 'Saṅgrāma Siṃha · Mewar · Khanwa, 1527', 'సంగ్రామ సింహుడు · మేవాడ్ · ఖాన్వా, 1527', '⚔️', 'linear-gradient(160deg,#2a0606,#c0502a)'],
    ['pratap', 'Pratāp', 'మహారాణా ప్రతాప్', 'Mahārāṇā of Mewar · Haldīghāṭī, 1576', 'మేవాడ్ మహారాణా · హల్దీఘాటీ, 1576', '🐴', 'linear-gradient(160deg,#1a0a02,#b07020)'],
    ['shivaji', 'Śivājī', 'ఛత్రపతి శివాజీ', 'Chatrapati · founder of the Maratha kingdom', 'ఛత్రపతి · మరాఠా రాజ్య స్థాపకుడు', '🚩', 'linear-gradient(160deg,#2a0a02,#e07a1a)'],
    ['kumbha', 'Rāṇā Kumbhā', 'రాణా కుంభ', 'Mewar · Kumbhalgarh and the Tower of Victory', 'మేవాడ్ · కుంభల్‌గఢ్, విజయ స్తంభం', '🗼', 'linear-gradient(160deg,#2a1406,#c08a3a)'],
    ['ahilya', 'Ahilyābāī', 'అహల్యాబాయి', 'Holkar ruler of Malwa · Maheshwar and Kāśī', 'మాల్వా హోల్కర్ రాణి · మహేశ్వర్, కాశీ', '🛕', 'linear-gradient(160deg,#2a0a1a,#c07a3a)'],
    ['amoghavarsha', 'Amoghavarṣa', 'అమోఘవర్షుడు', 'Nṛpatuṅga · Rāṣṭrakūṭa · the scholar-king of Mānyakheṭa', 'నృపతుంగుడు · రాష్ట్రకూట · మాన్యఖేట పండిత రాజు', '🪔', 'linear-gradient(160deg,#1a0a2a,#c08a4a)'],
    ['mihirabhoja', 'Mihira Bhoja', 'మిహిర భోజుడు', 'Gurjara-Pratīhāra · Kanauj · the Ādivarāha king', 'గుర్జర-ప్రతీహార · కనౌజ్ · ఆదివరాహ రాజు', '🐗', 'linear-gradient(160deg,#0a1a1a,#b0862a)'],
    ['lakshmibai', 'Lakṣmībāī', 'ఝాన్సీ లక్ష్మీబాయి', 'Rāṇī of Jhansi · 1857–58', 'ఝాన్సీ రాణి · 1857–58', '🗡️', 'linear-gradient(160deg,#2a0a0a,#c0602a)'],
    ['vikramanka', 'Vikramāditya VI', 'ఆరవ విక్రమాదిత్యుడు', 'Kalyāṇa Cālukya · the Cālukya-Vikrama era', 'కళ్యాణి చాళుక్య · చాళుక్య-విక్రమ శకం', '⚖️', 'linear-gradient(160deg,#1a0a1a,#a07a2a)'],
    ['vishnuvardhana', 'Viṣṇuvardhana', 'విష్ణువర్ధనుడు', 'Hoysaḷa · Talakāḍ and the temples of Belur', 'హొయసళ · తలకాడు, బేలూరు ఆలయాలు', '🐅', 'linear-gradient(160deg,#0a1a12,#7a9a5a)'],
    ['musunuri', 'Musunūri', 'ముసునూరి నాయకులు', 'Prolaya & Kāpaya Nāyaka · Orugallu freed', 'ప్రోలయ, కాపయ నాయకులు · ఓరుగల్లు విముక్తి', '🗝️', 'linear-gradient(160deg,#0a1a1a,#b07a3a)'],
    ['chhatrasal', 'Chhatrasāl', 'ఛత్రసాల్', 'Bundelā of Panna · the rising of Bundelkhand', 'పన్నా బుందేలా · బుందేల్‌ఖండ్ తిరుగుబాటు', '💎', 'linear-gradient(160deg,#1a0a1a,#b0702a)'],
    ['bajirao', 'Bājī Rāo', 'బాజీరావ్ పేష్వా', 'Peśvā Bājī Rāo I · Palkhed, Delhi and Bhopal', 'మొదటి బాజీరావ్ పేష్వా · పాల్ఖేడ్, ఢిల్లీ, భోపాల్', '🐎', 'linear-gradient(160deg,#2a0a02,#c07a2a)'],
    ['pushyamitra', 'Puṣyamitra', 'పుష్యమిత్రుడు', 'Śuṅga · the general who ended the Mauryas', 'శుంగ · మౌర్యులను అంతం చేసిన సేనాపతి', '🔥', 'linear-gradient(160deg,#1a0a06,#b0602a)'],
    ['yashodharman', 'Yaśodharman', 'యశోధర్ముడు', 'Daśapura · the king who humbled Mihirakula', 'దశపురం · మిహిరకులుణ్ణి లొంగదీసిన రాజు', '🏛️', 'linear-gradient(160deg,#1a0a1a,#a0703a)'],
    ['dharmapala', 'Dharmapāla', 'ధర్మపాలుడు', 'Pāla of Bengal · Kanauj and Vikramaśīla', 'బెంగాల్ పాల రాజు · కనౌజ్, విక్రమశిల', '☸️', 'linear-gradient(160deg,#0a1a2a,#b0803a)'],
    ['mahadji', 'Mahādajī', 'మహాదజీ శిందే', 'Śinde of Gwalior · Pānipat, Salbai and Delhi', 'గ్వాలియర్ శిందే · పానిపట్, సాల్బాయి, ఢిల్లీ', '🛡️', 'linear-gradient(160deg,#1a0a2a,#c0702a)'],
    ['ranjit', 'Ranjīt Siṃh', 'రంజిత్ సింగ్', 'Sher-e-Panjāb · Lahore, Kashmir and Peshawar', 'షేర్-ఎ-పంజాబ్ · లాహోర్, కాశ్మీరం, పెషావర్', '🦁', 'linear-gradient(160deg,#0a1a2a,#d0a030)'],
    ['shashanka', 'Śaśāṅka', 'శశాంకుడు', 'Gauḍa · Karṇasuvarṇa · rival of Harṣa', 'గౌడ · కర్ణసువర్ణం · హర్షుని ప్రత్యర్థి', '🌙', 'linear-gradient(160deg,#0a0a2a,#8a7ab0)'],
    ['kannara', 'Kṛṣṇa III', 'మూడవ కృష్ణుడు', 'Rāṣṭrakūṭa · Takkōlam and Kāñci', 'రాష్ట్రకూట · తక్కోలం, కంచి', '🐘', 'linear-gradient(160deg,#1a1a3a,#a0702a)'],
    ['kumaragupta', 'Kumāragupta', 'కుమారగుప్తుడు', 'Kumāragupta I · Gupta · peacock coins and Nālandā', 'మొదటి కుమారగుప్తుడు · గుప్త · నెమలి నాణేలు, నలంద', '🦚', 'linear-gradient(160deg,#0a1a2a,#3a8a6a)'],
    ['hemu', 'Hemu', 'హేము', 'Rājā Vikramāditya · Delhi and Pānīpat, 1556', 'రాజా విక్రమాదిత్య · ఢిల్లీ, పానిపట్, 1556', '🐘', 'linear-gradient(160deg,#1a0a06,#b0702a)'],
    ['durgavati', 'Durgāvatī', 'రాణి దుర్గావతి', 'Gond queen of Gaṛhā · Narhī, 1564', 'గఢా గోండు రాణి · నర్హీ, 1564', '🏹', 'linear-gradient(160deg,#1a0a1a,#b04a3a)'],
    ['mansingh', 'Mān Siṃh', 'రాజా మాన్ సింగ్', 'Amber · Akbar\'s general · Govindadeva', 'ఆంబేర్ · అక్బర్ సేనాని · గోవిందదేవ ఆలయం', '🐘', 'linear-gradient(160deg,#2a0a14,#c06a3a)'],
    ['prataparudra', 'Pratāparudra', 'ప్రతాపరుద్రుడు', 'Last Kākatīya of Orugallu · 1289–1323', 'ఓరుగల్లు చివరి కాకతీయ రాజు · 1289–1323', '🏯', 'linear-gradient(160deg,#1a0a1a,#b0803a)'],
    ['abbakka', 'Abbakka', 'రాణి అబ్బక్క', 'Rāṇī of Ullāḷ · against the Portuguese', 'ఉళ్ళాల్ రాణి · పోర్చుగీసువారిని ఎదిరించింది', '🔥', 'linear-gradient(160deg,#06202a,#c0602a)'],
    ['chennamma', 'Kittūr Cennamma', 'కిత్తూరు చెన్నమ్మ', 'Rāṇī of Kittūr · against the Company, 1824', 'కిత్తూరు రాణి · కంపెనీని ఎదిరించింది, 1824', '👑', 'linear-gradient(160deg,#1a0a14,#c0703a)'],
    ['marthandavarma', 'Mārtāṇḍa Varma', 'మార్తాండ వర్మ', 'Travancore · Colachel, 1741 · Padmanābha', 'తిరువితాంకూరు · కొలచెల్, 1741 · పద్మనాభుడు', '🐚', 'linear-gradient(160deg,#06201a,#c09a3a)'],
    ['rajarajanarendra', 'Rājarāja Narendra', 'రాజరాజ నరేంద్రుడు', 'Veṅgī · Rājamahendravaram · patron of Nannaya', 'వేంగీ · రాజమహేంద్రవరం · నన్నయ పోషకుడు', '📖', 'linear-gradient(160deg,#0a1a2a,#c0803a)'],
    ['pulumavi', 'Balaśrī & Puḷumāvi', 'బాలశ్రీ, పులోమావి', 'Sātavāhana queen-mother and her grandson · Nāsik and Amarāvatī', 'శాతవాహన రాజమాత, ఆమె మనవడు · నాసిక్, అమరావతి', '⛵', 'linear-gradient(160deg,#0a1a2a,#3a8ab0)'],
    ['chennabhairadevi', 'Cennabhairādevī', 'చెన్నభైరాదేవి', 'Pepper Queen of Gerusoppa · c. 1552–1606', 'గేరుసొప్ప మిరియాల రాణి · సుమారు 1552–1606', '🌶️', 'linear-gradient(160deg,#0a2a12,#a0302a)'],
    ['kapilendra', 'Kapilendra', 'కపిలేంద్రుడు', 'Gajapati of Odisha · from the Gaṅgā to the Kāverī', 'ఒడిశా గజపతి · గంగ నుండి కావేరి దాకా', '🐘', 'linear-gradient(160deg,#1a0a1a,#c08a2a)'],
    ['mangammal', 'Maṅgammāḷ', 'రాణి మంగమ్మ', 'Nāyaka queen-regent of Madurai · 1689–1704', 'మదురై నాయక రాణి · 1689–1704', '🛤️', 'linear-gradient(160deg,#0a1a14,#b0803a)'],
    ['kulottunga', 'Kulottuṅga', 'కులోత్తుంగుడు', 'Veṅgī-born Cōḷa emperor · 1070–c. 1122', 'వేంగీలో పుట్టిన చోళ చక్రవర్తి · 1070–సు. 1122', '🐯', 'linear-gradient(160deg,#1a0a06,#c0702a)'],
    ['bhaskaravarman', 'Bhāskaravarman', 'భాస్కరవర్మ', 'Kumāra of Kāmarūpa · Harṣa\'s ally, Xuanzang\'s host', 'కామరూప కుమారుడు · హర్షుని మిత్రుడు, హ్యూయెన్ త్సాంగ్ ఆతిథేయుడు', '🐘', 'linear-gradient(160deg,#0a1a14,#3a8a5a)'],
    ['anantavarman', 'Coḍagaṅga', 'చోడగంగుడు', 'Anantavarman · Eastern Gaṅga · Purī\'s Jagannātha temple', 'అనంతవర్మ · తూర్పు గంగ · పూరీ జగన్నాథ ఆలయం', '🛕', 'linear-gradient(160deg,#0a1a2a,#c0702a)'],
    ['narasimhadeva', 'Narasiṃhadeva', 'నరసింహదేవుడు', 'Eastern Gaṅga · the Sun temple of Koṇārka', 'తూర్పు గంగ · కోణార్క సూర్య దేవాలయం', '☀️', 'linear-gradient(160deg,#2a1206,#d08a2a)'],
    ['velunachiyar', 'Vēlu Nācciyār', 'వేలు నాచియార్', 'Rāṇī of Sivagangai · exile and return, 1772–80', 'శివగంగ రాణి · ప్రవాసం, పునరాగమనం, 1772–80', '🪃', 'linear-gradient(160deg,#1a0a0a,#b0502a)'],
    ['siddharaja', 'Siddharāja', 'సిద్ధరాజు', 'Jayasiṃha of Gujarat · Dhārā, the thousand-liṅga lake, Hemacandra', 'గుజరాత్ జయసింహుడు · ధారా విజయం, సహస్రలింగ సరస్సు, హేమచంద్రుడు', '🪔', 'linear-gradient(160deg,#1a0a2a,#c0582a)'],
    ['naikidevi', 'Nāyakīdevī', 'రాణి నాయకీదేవి', 'Caulukya queen-mother of Gujarat · Kāsahrada, 1178', 'గుజరాత్ చౌళుక్య రాజమాత · కాసహ్రదం, 1178', '🛡️', 'linear-gradient(160deg,#0a1a2a,#b0503a)'],
    ['viraballala', 'Ballāla III', 'మూడవ బల్లాలుడు', 'Last great Hoysaḷa · Dvārasamudra to Tiruvaṇṇāmalai', 'చివరి గొప్ప హొయసళ రాజు · ద్వారసముద్రం నుండి తిరువణ్ణామలై దాకా', '⛰️', 'linear-gradient(160deg,#0a1a1a,#a0602a)'],
    ['raghunatha', 'Raghunātha', 'రఘునాథ నాయకుడు', 'Nāyaka of Thanjavur · Topūr, Tranquebar and the vīṇā', 'తంజావూరు నాయకుడు · తోపూరు, తరంగంబాడి, వీణ', '🎶', 'linear-gradient(160deg,#0a1a2a,#b0603a)'],
    ['tirumala', 'Tirumala Nāyaka', 'తిరుమల నాయకుడు', 'Nāyaka of Madurai · the palace and the float-tank', 'మదురై నాయకుడు · మహలు, తెప్పకుళం', '🛶', 'linear-gradient(160deg,#0a1a2a,#c0803a)'],
    ['kumarapala', 'Kumārapāla', 'కుమారపాలుడు', 'Caulukya of Gujarat · Somanātha rebuilt, Hemacandra', 'గుజరాత్ చౌళుక్య · సోమనాథ పునర్నిర్మాణం, హేమచంద్రుడు', '🕊️', 'linear-gradient(160deg,#0a1a2a,#b09a4a)'],
    ['prabhavati', 'Prabhāvatī', 'ప్రభావతీగుప్త', 'Vākāṭaka queen-regent · daughter of Candragupta II', 'వాకాటక రాణి · రెండవ చంద్రగుప్తుని కూతురు', '📜', 'linear-gradient(160deg,#1a0a2a,#b07a5a)'],
    ['vemareddi', 'Vema Reddi', 'వేమారెడ్డి', 'Prolaya Vema · Reḍḍi king of Addanki · Erraṇa\'s patron', 'ప్రోలయ వేమారెడ్డి · అద్దంకి రెడ్డి రాజు · ఎఱ్ఱన పోషకుడు', '🌾', 'linear-gradient(160deg,#0a1a0a,#a08a3a)'],
    ['sambhaji', 'Sambhājī', 'ఛత్రపతి సంభాజీ', 'Chatrapati · Śivājī\'s son · 1680–1689', 'ఛత్రపతి · శివాజీ కొడుకు · 1680–1689', '🗡️', 'linear-gradient(160deg,#2a0606,#c0602a)'],
    ['venkatapati', 'Veṅkaṭapati II', 'వెంకటపతి రాయలు', 'Last strong Vijayanagara emperor · Penukoṇḍa to Vellore', 'చివరి బలమైన విజయనగర చక్రవర్తి · పెనుగొండ నుండి వేలూరు దాకా', '🪷', 'linear-gradient(160deg,#0a1a2a,#c09a4a)'],
    ['singhana', 'Siṃhaṇa', 'యాదవ సింఘణుడు', 'Yādava king of Devagiri · c. 1210–1246', 'దేవగిరి యాదవ రాజు · సు. 1210–1246', '🎼', 'linear-gradient(160deg,#1a0a1a,#b0703a)'],
    ['ramachandradeva', 'Rāmacandra', 'దేవగిరి రామచంద్రుడు', 'Last free Yādava king of Devagiri · c. 1271–1311', 'దేవగిరి చివరి స్వతంత్ర యాదవ రాజు · సు. 1271–1311', '🏰', 'linear-gradient(160deg,#0a1a1a,#a0703a)'],
    ['hammiradeva', 'Hammīra', 'హమ్మీరుడు', 'Last Cauhān of Raṇthambhor · 1283–1301', 'రణథంభోర్ చివరి చౌహాన్ · 1283–1301', '🤝', 'linear-gradient(160deg,#1a0606,#a0502a)'],
    ['hammir', 'Rāṇā Hammīr', 'రాణా హమ్మీర్', 'Won back Chittor · first Sisodiyā Rāṇā · c. 1326', 'చిత్తోడ్‌ను తిరిగి గెలిచాడు · తొలి సిసోదియా రాణా · సు. 1326', '🦁', 'linear-gradient(160deg,#1a0a06,#c0802a)'],
  ];
  const SMETA = k => KINGS.find(x => x[0] === k) || KINGS[0];
  window.KING_META = SMETA;   // used by bookmarks.js
  const NEW_DAYS = 21;
  const FS = ['1.08rem', '1.22rem', '1.38rem', '1.6rem'];

  const chapters = () => (window.KING_CHAPTERS || []).slice().sort((a, b) => a.order - b.order);
  const chap = id => chapters().find(c => c.id === id);
  const plan = k => (window.KING_PLAN || {})[k] || [];
  const WHO = () => window.RMY_WHO || {};

  let S = { done: {}, pos: {}, opened: {}, last: '', fs: 1 };
  try { Object.assign(S, JSON.parse(localStorage.getItem('vedic_kings') || '{}')); } catch (e) {}
  const MODE = () => { const l = (typeof settings !== 'undefined' && settings.language) || 'both'; return l === 'hi' ? 'te' : ['en', 'te', 'both'].includes(l) ? l : 'both'; };   // Hindi: the Telugu column holds the Hindi (or English) text — see hi/hi.js
  const save = () => { try { localStorage.setItem('vedic_kings', JSON.stringify(S)); } catch (e) {} };

  const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const fmt = s => String(s)
    .replace(/\{(\w+)\|([^}]+)\}/g, (m, k, t) => `<span class="nm" onclick="rmyWho('${k}')">${t}</span>`)
    .replace(/\*([^*]+)\*/g, '<i>$1</i>');

  // A king's own picture: sky in his colours, hills, a hill-fort with a banner, and a rising sun
  let SCN = 0;
  function scene(k, uid) {
    const g = `kg${uid}${++SCN}`;
    const cols = (SMETA(k)[6].match(/#[0-9a-f]{6}/gi) || ['#3a1a06', '#c06a2a']);
    return `<svg viewBox="0 0 320 220" preserveAspectRatio="xMidYMid slice">
      <defs><linearGradient id="${g}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${cols[0]}"/><stop offset=".7" stop-color="${cols[1]}"/><stop offset="1" stop-color="#f6c97a"/></linearGradient>
      <radialGradient id="${g}u" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff6d0"/><stop offset=".6" stop-color="#ffd27a" stop-opacity=".9"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient></defs>
      <rect width="320" height="220" fill="url(#${g}s)"/>
      <circle cx="232" cy="96" r="58" fill="url(#${g}u)"/>
      <path d="M0 150 L50 112 L96 140 L150 100 L214 138 L270 108 L320 130 V220 H0Z" fill="#000" opacity=".22"/>
      <path d="M0 178 C60 160 120 170 170 162 C220 156 270 166 320 158 V220 H0Z" fill="#2a1406" opacity=".75"/>
      <g fill="#1a0a02">
        <path d="M78 166 V124 h8 v-8 h8 v8 h8 v-8 h8 v8 h8 v-8 h8 v8 h8 V166Z"/>
        <path d="M96 124 V96 h4 v-6 h4 v6 h4 v-6 h4 v6 h4 V124Z"/>
        <rect x="112" y="60" width="2" height="30"/><path d="M114 60 L136 66 L114 72Z" fill="#ffb02e"/>
        <path d="M140 166 V134 h40 V166Z"/><path d="M136 134 L160 112 L184 134Z"/>
        <path d="M152 166 V150 a8 8 0 0 1 16 0 V166Z" fill="#f6c97a" opacity=".55"/>
      </g>
      <g fill="#fff" opacity=".7"><circle cx="40" cy="30" r="1.2"/><circle cx="90" cy="18" r="1"/><circle cx="170" cy="26" r="1.3"/><circle cx="290" cy="40" r="1"/></g>
    </svg>`;
  }

  // ── blocks → HTML (same block types as the Rāmāyaṇa) ──
  function blocks(list, firstPara) {
    let first = firstPara;
    return list.map(b => {
      const t = b[0];
      if (t === 'p') { const h = `<p class="para${first ? ' first' : ''}">${fmt(b[1])}</p><p class="para-te">${fmt(b[2])}</p>`; first = false; return h; }
      if (t === 'h') return `<div class="chno" style="margin:26px 0 12px"><span class="en">${esc(b[1])}</span><span class="te" style="letter-spacing:0;text-transform:none">${esc(b[2])}</span></div>`;
      if (t === 'sloka') return `<div class="sloka"><div class="sk-te">${b[1].map(esc).join('<br>')}</div><div class="sk-en">${b[2].map(esc).join('<br>')}</div>
        ${b[3] ? `<div class="sk-m"><span class="en">${fmt(b[3])}</span><span class="te">${fmt(b[4] || '')}</span></div>` : ''}</div>`;
      if (t === 'dyk') return `<div class="dyk"><div class="ic">${b[1]}</div><div><b>Did you know?</b><p><span class="en">${fmt(b[2])}</span><span class="te">${fmt(b[3])}</span></p></div></div>`;
      if (t === 'src') return `<div class="dyk sg-src"><div class="ic">📜</div><div><b>Where this is told</b><p><span class="en">${fmt(b[1])}</span><span class="te">${fmt(b[2])}</span></p></div></div>`;
      if (t === 'link') return `<button class="box next sg-link" onclick="openRmyChapter('${b[3]}')"><div><small>Śrī Rāmāyaṇa</small><b><span class="en">${esc(b[1])}</span><span class="te">${esc(b[2])}</span></b></div><span class="go">›</span></button>`;
      if (t === 'kglink') return `<button class="box next sg-link" onclick="openKingChapter('${b[3]}')"><div><small>Great Kings</small><b><span class="en">${esc(b[1])}</span><span class="te">${esc(b[2])}</span></b></div><span class="go">›</span></button>`;
      if (t === 'sglink') return `<button class="box next sg-link" onclick="openSageChapter('${b[3]}')"><div><small>Great Sages</small><b><span class="en">${esc(b[1])}</span><span class="te">${esc(b[2])}</span></b></div><span class="go">›</span></button>`;
      if (t === 'more') return `<details class="sank"><summary><span class="en">${esc(b[1])}<small>${esc(b[3])}</small></span><span class="te">${esc(b[2])}<small>${esc(b[4])}</small></span></summary><div class="sank-body">${blocks(b[5], false)}</div></details>`;
      return '';
    }).join('');
  }
  const words = c => JSON.stringify(c.pages).replace(/<[^>]+>/g, '').split(/[^A-Za-zĀ-ž]+/).length;
  const minutes = c => Math.max(3, Math.round(words(c) / 180));
  const isNew = c => !S.opened[c.id] && c.date && (Date.now() - new Date(c.date + 'T00:00:00').getTime()) < NEW_DAYS * 864e5;

  window.openKings = () => { state.kids = ''; showView('kings'); };
  window.openKing = k => { state.kids = 'k:' + k; showView('kings'); };
  window.openKingChapter = id => { state.kids = id; showView('kingread'); };
  window.kingHasStory = k => chapters().some(c => c.king === k);

  const cover = () => `<div class="cover" style="background:radial-gradient(120% 90% at 80% 0%,#d0601c 0%,#7a2a0a 45%,#2a0a02 100%)">
      <h1>Great Kings</h1><div class="h1te">మహారాజులు</div>
      <p>The lives of the great Hindu kings of India — from their inscriptions, coins, chronicles and the old poets.</p>
      <div class="byline">Retold by <b>Hari Pokkuluri</b><span class="te">కథనం: హరి పొక్కులూరి</span></div>
    </div>`;
  function continueCard() {
    const cont = chap(S.last);
    if (!cont) return '';
    const pct = Math.round(((S.pos[cont.id] || 0) / (cont.pages.length + 1)) * 100);
    return `<div class="continue" onclick="openKingChapter('${cont.id}')">
      <div class="thumb">${scene(cont.king, 't')}</div>
      <div class="ci"><small>Continue reading</small><b>${esc(cont.title)}</b>
      <span>${SMETA(cont.king)[1]} · Chapter ${cont.n}</span><div class="bar"><i style="width:${pct}%"></i></div></div>
      <span class="go">▶</span></div>`;
  }

  window.renderKings = function () {
    const el = document.getElementById('view-kings');
    const sel = (state.kids || '').startsWith('k:') ? state.kids.slice(2) : '';
    if (sel) { renderKing(el, sel); return; }
    const tiles = KINGS.map(([k, n, nt, sub, subTe, icon, grad]) => {
      const list = chapters().filter(c => c.king === k), total = plan(k).length;
      const read = list.filter(c => S.done[c.id]).length, fresh = list.some(isNew);
      const meta = list.length ? `${list.length}${total ? ' of ' + total : ''} chapters${read ? ' · ' + read + ' read' : ''}` : 'Coming soon';
      return `<button class="ktile${list.length ? '' : ' soon'}" onclick="openKing('${k}')">
        <span class="kbg" style="background:${grad}"></span>
        ${fresh ? '<span class="knew">NEW</span>' : ''}
        <span class="kic">${icon}</span>
        <span class="kname">${n}</span><span class="kte">${nt}</span>
        <span class="kmeta">${esc(sub)}</span>
        <span class="kmeta">${meta}</span>
      </button>`;
    }).join('');
    el.innerHTML = `<div class="rmy">${cover()}${continueCard()}
      <div class="sec-t">The Kings · మహారాజులు</div>
      <div class="kgrid">${tiles}</div></div>`;
  };

  function renderKing(el, k) {
    const [key, n, nt, sub, subTe, icon, grad] = SMETA(k);
    const list = chapters().filter(c => c.king === key), pl = plan(key);
    const read = list.filter(c => S.done[c.id]).length;
    const rows = pl.length ? pl.map((p, i) => {
      const c = list.find(x => x.n === i + 1);
      if (!c) return `<div class="ch soon"><span class="n">${i + 1}</span><span class="t"><b>${esc(p[0])}</b><span>${esc(p[1])} · coming soon</span></span></div>`;
      const d = S.done[c.id];
      return `<button class="ch${d ? ' done' : ''}" onclick="openKingChapter('${c.id}')"><span class="n">${d ? '✓' : c.n}</span>
        <span class="t"><b>${esc(c.title)}</b><span class="tt">${esc(c.titleTe)}</span><span>${esc(c.src)} · ${c.pages.length + 2} pages · ~${minutes(c)} min</span></span>
        ${isNew(c) ? '<span class="new">NEW</span>' : ''}</button>`;
    }).join('') : `<div class="kempty">${icon}<p>${n}'s life story is being written.<br><span class="te">ఈ రాజు కథ త్వరలో వస్తుంది.</span></p></div>`;
    el.innerHTML = `<div class="rmy">
      <div class="khead" style="background:${grad}">
        <button class="kback" onclick="openKings()" aria-label="All kings">‹</button>
        <div class="kht"><span class="kic">${icon}</span><h1>${n}</h1><div class="h1te">${nt}</div>
        <p>${esc(sub)} · <span class="te">${esc(subTe)}</span></p>
        ${pl.length ? `<div class="kprog"><div class="bar"><i style="width:${Math.round(read / pl.length * 100)}%"></i></div><span>${read} of ${pl.length} chapters read</span></div>` : ''}</div>
      </div>
      <div class="chlist" style="padding-top:16px">${rows}</div>
    </div>`;
  }

  // ── reader ──
  let page = 0;
  window.renderKingRead = function () {
    const el = document.getElementById('view-kingread');
    const c = chap(state.kids);
    if (!c) { showView('kings'); return; }
    S.last = c.id; S.opened[c.id] = true; save();
    const total = c.pages.length + 2;
    page = Math.min(S.pos[c.id] || 0, total - 1);
    const who = (c.who || []).filter(k => WHO()[k]);
    const opener = `<div class="scene">${scene(c.king, 'o')}</div>
      <div class="chno">${SMETA(c.king)[1]} · Chapter ${c.n}</div>
      <div class="optitle">${esc(c.title)}</div><div class="optitle-te">${esc(c.titleTe)}</div>
      <div class="meta"><span>📜 ${esc(c.src)}</span><span>⏱ ~${minutes(c)} min</span><span>📄 ${total} pages</span></div>
      ${c.n === 1 ? `<div class="opby">Retold by <b>Hari Pokkuluri</b> · <span class="te">కథనం: హరి పొక్కులూరి</span></div>` : ''}
      ${who.length ? `<div class="who-t">In this chapter</div><div class="whos">${who.map(k => `<button class="who" onclick="rmyWho('${k}')"><span class="av">${WHO()[k].av}</span><span class="wn">${esc(WHO()[k].en)}</span></button>`).join('')}</div>` : ''}
      <div class="hint">Swipe to begin →</div>`;
    const nextPlan = plan(c.king)[c.n];
    const nextC = chapters().find(x => x.king === c.king && x.n === c.n + 1);
    const end = `<div class="end-h"><div class="lotus">🪷</div><h2>Chapter complete</h2><p class="te">అధ్యాయం పూర్తయింది</p></div>
      ${c.remember ? `<div class="box"><h3>Remember</h3><ul>${c.remember.map(r => `<li><span><span class="en">${fmt(r[0])}</span><span class="te">${fmt(r[1])}</span></span></li>`).join('')}</ul></div>` : ''}
      ${c.think ? `<div class="box think"><h3>Think about it</h3><p><span class="en">${fmt(c.think[0])}</span><span class="te">${fmt(c.think[1])}</span></p></div>` : ''}
      ${nextPlan ? `<div class="box next"${nextC ? ` onclick="openKingChapter('${nextC.id}')"` : ''}><div><small>Up next · Chapter ${c.n + 1}${nextC ? '' : ' · coming soon'}</small><b>${esc(nextPlan[0])}</b><span>${esc(nextPlan[1])}</span></div>${nextC ? '<span class="go">›</span>' : ''}</div>` : ''}
      <button class="markbtn${S.done[c.id] ? ' did' : ''}" onclick="kgDone('${c.id}', this)">${S.done[c.id] ? '✓ Read' : 'Mark chapter as read'}</button>`;
    const pages = [opener, ...c.pages.map((b, i) => blocks(b, i === 0)), end];
    el.innerHTML = `<div class="rmy rmy-read mode-${MODE()}" id="kg-read" style="--fs:${FS[S.fs] || FS[1]}" data-noswipe>
      <div class="rbar"><button class="x" onclick="openKing('${c.king}')" aria-label="Chapters">☰</button>
        <div class="where"><b>${SMETA(c.king)[1]}</b> · Ch ${c.n}</div>
        <div class="lang">${[['en', 'English'], ['te', 'తెలుగు'], ['both', 'Both']].map(([m, t]) => `<button data-m="${m}" class="${MODE() === m ? 'on' : ''}${m === 'te' ? ' te' : ''}" onclick="kgMode('${m}')">${t}</button>`).join('')}</div>
        <button class="aa" onclick="kgFont()" aria-label="Text size">Aa</button></div>
      <div class="prog"><i id="kg-prog"></i></div>
      <div class="pages" id="kg-pages"><div class="track" id="kg-track">${pages.map(h => `<div class="page">${h}</div>`).join('')}</div></div>
      <div class="rnav"><button class="pb" id="kg-prev" onclick="kgGo(-1)" aria-label="Previous page">‹</button>
        <div class="dots">${pages.map(() => '<i></i>').join('')}</div>
        <button class="pb" id="kg-next" onclick="kgGo(1)" aria-label="Next page">›</button></div>
    </div>`;
    swipe(document.getElementById('kg-pages'));
    kgGo(0, true);
  };
  window.kgGo = function (d, quiet) {
    const c = chap(state.kids); if (!c) return;
    const n = c.pages.length + 2;
    page = Math.max(0, Math.min(n - 1, page + d));
    const tr = document.getElementById('kg-track'); if (!tr) return;
    tr.style.transform = `translateX(${-page * 100}%)`;
    [...tr.children].forEach((pg, i) => pg.classList.toggle('cur', i === page));
    fitHeight();
    document.querySelectorAll('#kg-read .dots i').forEach((x, i) => x.classList.toggle('on', i === page));
    document.getElementById('kg-prev').disabled = page === 0;
    document.getElementById('kg-next').disabled = page === n - 1;
    document.getElementById('kg-prog').style.width = Math.round(page / (n - 1) * 100) + '%';
    S.pos[c.id] = page; save();
    if (!quiet) { const m = document.getElementById('main'); if (m) m.scrollTo({ top: 0, behavior: 'smooth' }); }
  };
  let ro = null;
  function fitHeight() {
    const cur = document.querySelector('#kg-track .page.cur'), box = document.getElementById('kg-pages');
    if (!cur || !box) return;
    box.style.height = cur.offsetHeight + 'px';
    if (window.ResizeObserver) { if (ro) ro.disconnect(); ro = new ResizeObserver(() => { box.style.height = cur.offsetHeight + 'px'; }); ro.observe(cur); }
  }
  function swipe(el) {
    let x0 = null, y0 = 0;
    el.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
    el.addEventListener('touchend', e => {
      if (x0 === null) return;
      const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) kgGo(dx < 0 ? 1 : -1);
      x0 = null;
    }, { passive: true });
  }
  window.kgMode = m => {
    if (typeof settings !== 'undefined') { settings.language = m; if (typeof saveSettings === 'function') saveSettings(); }
    const r = document.getElementById('kg-read');
    r.classList.remove('mode-en', 'mode-te', 'mode-both'); r.classList.add('mode-' + m);
    r.querySelectorAll('.lang button').forEach(b => b.classList.toggle('on', b.dataset.m === m));
  };
  window.kgFont = () => { S.fs = (S.fs + 1) % FS.length; save(); document.getElementById('kg-read').style.setProperty('--fs', FS[S.fs]); };
  window.kgDone = (id, btn) => { S.done[id] = !S.done[id]; save(); btn.classList.toggle('did', !!S.done[id]); btn.textContent = S.done[id] ? '✓ Read' : 'Mark chapter as read'; };

  // (styles shared with sages.js)

  if (typeof state !== 'undefined' && (state.view === 'kings' || state.view === 'kingread')) renderCurrentView();
})();
