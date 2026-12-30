# Great Kings — backlog

The Great Kings tile (`kings.js`, one file per king in `kings/`). It is a sister of Great Sages and uses
the same reader. A daily scheduled task takes the **first unchecked** king under "Next", writes that
king's life, publishes it, and moves it to "Done" in the same commit.

## What Hari asked for

- Great **Hindu** kings of India — historical kings only (from the Mauryas onward); the Purāṇic and epic
  kings are already covered by the Rāmāyaṇa, Mahābhārata and Sages tiles. No Muslim rulers get their own
  life. Kings who were born into or ruled over Hindu society and followed Buddhism or Jainism for part of
  their lives (Aśoka, Candragupta Maurya, Khāravela, Amoghavarṣa…) are included; say their faith plainly.
- Full lives, for kids and adults alike, nothing hidden — wars, failures and hard episodes told plainly
  and without graphic detail. No separate kids' version.
- English and Telugu for every block. Telugu must be natural and grammatical, the way Telugu families
  speak, with the usual Telugu names. Bring out Telugu-land connections where they really exist.
- These are histories, so lean on the strongest evidence: inscriptions, coins, archaeology, contemporary
  writers (court poets, travellers, chronicles), then later traditions. Always say which source tells
  what; mark legends, folk and later tellings as such; give dates as “about/c.” where uncertain and say
  when historians disagree. Never invent an event, a quotation or a source; if unsure of a section or
  verse number, name the work without the number. Quote an original line only when certain of its text.
- Where a king fought Śakas, Huns, Arabs, Turks, Afghans, Mughals, Europeans or other Indian kings, tell
  the wars as the sources tell them: name the opponents plainly and fairly, give both sides' main
  accounts where they differ, and do not insult any community or faith.
- Written fresh in our own words. Never copy or closely follow any modern book, comic, film, TV serial
  or website.
- Credit line "Retold by Hari Pokkuluri" appears automatically on chapter 1.

## How a king file is built (copy the pattern of `kings/chandragupta.js`)

1. `window.KING_PLAN.<key>` — chapter titles and sources (aim for 6–10 chapters).
2. `window.RMY_WHO` — a name-sheet entry (`av, en, te, d, dt`) for every new person used in `who` or in
   `{key|Name}` links, using `Object.assign({...new}, window.RMY_WHO || {})` so existing entries win.
   Check `kings/*.js`, `sages/*.js` and `ramayana/*.js` for keys that already exist — reuse them only if
   they mean the same person (e.g. do not reuse `bharata` for a different Bharata).
3. `window.KING_CHAPTERS` — one object per chapter: `id` (`<prefix>-<n>`, prefix 2–3 letters and unique
   across kings), `king`, `n`, `order` (= the king's position in the KINGS list in `kings.js` × 100 + n),
   `date` (today, America/New_York), `title`, `titleTe`, `src`, `who`, `pages` (3 pages of blocks),
   `remember` (3 lines), `think` (one question).
4. Block types are the same as the Sages (see the top of `ramayana.js` and `sages.js`): `p`, `h`, `sloka`,
   `dyk`, `src` (one on the last page of every chapter), `more`, `link` (Rāmāyaṇa chapter), `sglink`
   (sage chapter), plus `kglink` (another king's chapter).
5. Wire it in: `<script src="kings/<key>.js"></script>` in `index.html` just before
   `<script src="kings.js"></script>`; add `'./kings/<key>.js'` to `SHELL` in `sw.js` and bump `CACHE`.
   A new king also needs a line at the end of the KINGS list in `kings.js` (key, name, Telugu, known-for,
   Telugu, icon, gradient). Keep the tile name short enough for one line (e.g. 'Śātakarṇi', not
   'Gautamīputra Śātakarṇi'); put the rest in the known-for text.
6. `node tools/check_kings.js` must print OK (and `node tools/check_sages.js` must still print OK).

## Next
- [ ] Rāmacandra of Devagiri (ramachandradeva) — last independent Yādava king (c. 1271–1311); Hemādri's works; ʿAlāʾ al-Dīn Khaljī's raid of 1296; years as a tributary; told from Marathi, Sanskrit and Persian sources
- [ ] Hammīra of Raṇthambhor (hammiradeva) — last Cauhān king of Raṇthambhor (1283–1301); Nayacandra's Hammīramahākāvya; the refugees he would not hand over; the siege by ʿAlāʾ al-Dīn Khaljī; Amīr Khusrau's account
- [ ] Rāṇā Hammīr of Mewar (hammir) — recovery of Chitor after the siege of 1303 (c. 1326); the Sisodiyā line begins; bardic tales set against the inscriptions
- [ ] Rājasiṃha of Mewar (rajsingh) — Mahārāṇā (1652–1680); the Rājsamand lake and its Sanskrit praśasti in stone; sheltering the image of Śrīnāthjī; the war with Aurangzeb over the jizya
- [ ] Lakṣmīkarṇa Kalacuri (lakshmikarna) — Kalacuri king of Tripurī (c. 1041–1073); the Karṇameru temple at Vārāṇasī; wars with Bhoja of Dhārā, the Pālas and the Candellas; Kṛṣṇamiśra's Prabodhacandrodaya, set against his defeat by Kīrtivarman
- [ ] Vākpati Muñja (munja) — Paramāra king of Dhārā (c. 973–995), uncle of Bhoja; poet and patron; wars with the Cālukya Tailapa II; his capture and death as told in the Prabandhacintāmaṇi, legend marked
- [ ] Kṛṣṇa of Devagiri (yadavakrishna) — Siṃhaṇa's grandson (c. 1246–1261); wars with Gujarat, Mālava and the Hoysaḷas; Jalhaṇa's Sūktimuktāvalī; the Yādava court in its last strong years
- [ ] Narasiṃha II Hoysaḷa (narasimha2h) — Hoysaḷa king (c. 1220–1235); march to help the Cōḷa king against the Pāṇḍyas and the Kāḍava Kopperuñjiṅga; the Yādava frontier in the north
- [ ] Anavōta and Anapōta Nāyaka (recherla) — Recerla Velama kings of Rācakoṇḍa and Devarakoṇḍa (1300s); Siṃhabhūpāla's Sudhākara and Rasārṇavasudhākara; wars with the Bahmanīs, the Reḍḍis and Vijayanagara

Add more when fewer than five remain: e.g. Puṣyamitra Śuṅga, Rudradāman's rival kings, Kumāragupta,
Yaśodharman, Śaśāṅka, Mihira Bhoja, Dharmapāla, Amoghavarṣa I, Kṛṣṇa III, Vikramāditya VI, Hoysaḷa
Viṣṇuvardhana, Prolaya Nāyaka, Kapaya Nāyaka, Rāṇā Kumbhā, Hemu, Rājā Mān Siṃh, Chhatrasāl,
Mahādajī Śinde, Ahilyābāī Holkar, Ranjīt Siṃh, Rāṇī Lakṣmībāī.

## Done
- [x] Candragupta Maurya (chandragupta) — 9 chapters — 2026-10-24
- [x] Aśoka (ashoka) — 9 chapters — 2026-10-24
- [x] Gautamīputra Śātakarṇi (shatakarni) — 7 chapters — 2026-10-24
- [x] Khāravela (kharavela) — 8 chapters — 2026-10-25
- [x] Samudragupta (samudragupta) — 8 chapters — 2026-10-26
- [x] Candragupta II Vikramāditya (vikramaditya) — 9 chapters — 2026-10-27
- [x] Skandagupta (skandagupta) — 8 chapters — 2026-10-28
- [x] Harṣavardhana (harsha) — 9 chapters — 2026-10-29
- [x] Pulakeśin II (pulakeshin) — 8 chapters — 2026-10-31
- [x] Narasiṃhavarman I Mahāmalla (narasimhavarman) — 8 chapters — 2026-11-01
- [x] Lalitāditya Muktāpīḍa (lalitaditya) — 8 chapters — 2026-11-02
- [x] Rājarāja Cōḷa I (rajaraja) — 9 chapters — 2026-11-03
- [x] Rājendra Cōḷa I (rajendra) — 9 chapters — 2026-11-04
- [x] Bhoja of Dhārā (bhoja) — 9 chapters — 2026-11-05
- [x] Gaṇapatideva and Rudramadevī (kakatiya) — 9 chapters — 2026-11-06
- [x] Pṛthvīrāja III Cauhān (prithviraj) — 9 chapters — 2026-11-07
- [x] Harihara and Bukka (vijayanagara) — 8 chapters — 2026-11-08
- [x] Kṛṣṇadevarāya (krishnadevaraya) — 9 chapters — 2026-11-09
- [x] Rāṇā Sāṅgā (sanga) — 9 chapters — 2026-11-10
- [x] Mahārāṇā Pratāp (pratap) — 8 chapters — 2026-11-11
- [x] Chatrapati Śivājī (shivaji) — 9 chapters — 2026-11-12
- [x] Rāṇā Kumbhā (kumbha) — 9 chapters — 2026-11-15
- [x] Ahilyābāī Holkar (ahilya) — 8 chapters — 2026-11-16
- [x] Amoghavarṣa I (amoghavarsha) — 8 chapters — 2026-11-17
- [x] Mihira Bhoja (mihirabhoja) — 9 chapters — 2026-11-18
- [x] Rāṇī Lakṣmībāī (lakshmibai) — 9 chapters — 2026-11-19
- [x] Vikramāditya VI (vikramanka) — 8 chapters — 2026-11-20
- [x] Hoysaḷa Viṣṇuvardhana (vishnuvardhana) — 8 chapters — 2026-11-21
- [x] Prolaya and Kāpaya Nāyaka (musunuri) — 8 chapters — 2026-11-22
- [x] Chhatrasāl Bundelā (chhatrasal) — 8 chapters — 2026-11-23
- [x] Bājī Rāo I (bajirao) — 9 chapters — 2026-11-24
- [x] Puṣyamitra Śuṅga (pushyamitra) — 8 chapters — 2026-11-25
- [x] Yaśodharman (yashodharman) — 8 chapters — 2026-11-26
- [x] Dharmapāla (dharmapala) — 8 chapters — 2026-11-27
- [x] Mahādajī Śinde (mahadji) — 9 chapters — 2026-11-28
- [x] Ranjīt Siṃh (ranjit) — 9 chapters — 2026-11-29
- [x] Śaśāṅka (shashanka) — 8 chapters — 2026-11-30
- [x] Kṛṣṇa III (kannara) — 8 chapters — 2026-12-01
- [x] Kumāragupta I (kumaragupta) — 8 chapters — 2026-12-02
- [x] Hemu (hemu) — 8 chapters — 2026-12-03
- [x] Rāṇī Durgāvatī (durgavati) — 8 chapters — 2026-12-04
- [x] Rājā Mān Siṃh I (mansingh) — 9 chapters — 2026-12-05
- [x] Pratāparudra (prataparudra) — 9 chapters — 2026-12-06
- [x] Rāṇī Abbakka Cauṭa (abbakka) — 8 chapters — 2026-12-07
- [x] Kittūr Rāṇī Cennamma (chennamma) — 8 chapters — 2026-12-08
- [x] Mārtāṇḍa Varma (marthandavarma) — 8 chapters — 2026-12-09
- [x] Rājarāja Narendra (rajarajanarendra) — 8 chapters — 2026-12-10
- [x] Gautamī Balaśrī and Vāsiṣṭhīputra Puḷumāvi (pulumavi) — 7 chapters — 2026-12-11
- [x] Rāṇī Cennabhairādevī (chennabhairadevi) — 7 chapters — 2026-12-12
- [x] Kapilendra Deva (kapilendra) — 8 chapters — 2026-12-13
- [x] Rāṇī Maṅgammāḷ (mangammal) — 8 chapters — 2026-12-14
- [x] Kulottuṅga I (kulottunga) — 8 chapters — 2026-12-15
- [x] Bhāskaravarman (bhaskaravarman) — 8 chapters — 2026-12-16
- [x] Anantavarman Coḍagaṅga (anantavarman) — 8 chapters — 2026-12-17
- [x] Narasiṃhadeva I (narasimhadeva) — 8 chapters — 2026-12-18
- [x] Rāṇī Vēlu Nācciyār (velunachiyar) — 8 chapters — 2026-12-19
- [x] Siddharāja Jayasiṃha (siddharaja) — 9 chapters — 2026-12-20
- [x] Rāṇī Nāyakīdevī (naikidevi) — 8 chapters — 2026-12-21
- [x] Vīra Ballāla III (viraballala) — 8 chapters — 2026-12-22
- [x] Raghunātha Nāyaka (raghunatha) — 8 chapters — 2026-12-23
- [x] Tirumala Nāyaka (tirumala) — 8 chapters — 2026-12-24
- [x] Kumārapāla (kumarapala) — 8 chapters — 2026-12-25
- [x] Prabhāvatī Guptā (prabhavati) — 9 chapters — 2026-12-26
- [x] Prolaya Vēma Reḍḍi (vemareddi) — 8 chapters — 2026-12-27
- [x] Chatrapati Sambhājī (sambhaji) — 9 chapters — 2026-12-28
- [x] Veṅkaṭapati Rāya II (venkatapati) — 8 chapters — 2026-12-29
- [x] Siṃhaṇa (singhana) — 8 chapters — 2026-12-30
