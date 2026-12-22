# Great Sages — backlog

The Great Sages tile (`sages.js`, one file per sage in `sages/`). A daily scheduled task takes the
**first unchecked** sage under "Next", writes that sage's complete life, publishes it, and moves it to
"Done" in the same commit.

## What Hari asked for

- The **full** life of each sage — "big stories, nothing hidden", for kids and adults alike.
  Include every major episode the sources tell, including hard ones (curses, killings, wrongs done
  to women, the sage's own failures). Tell difficult events plainly and without graphic detail.
  No separate kids' version.
- English and Telugu for every block. Telugu must be natural, grammatical, the way Telugu families
  speak, with the usual Telugu names (రాముడు, సీతాదేవి, వసిష్ఠుడు, …).
- Written fresh in our own words from the original texts (Veda, Brāhmaṇas, Vālmīki Rāmāyaṇa,
  Mahābhārata, Purāṇas, Yoga Vāsiṣṭha, Kālidāsa and other pre-modern works). Never copy or closely
  follow any modern translation, comic, book, film or website.
- Where texts disagree, tell the main version and give the other(s), saying which text says what.
  Mark folk or later tellings as such ("later tellings say…"). Never invent an episode or a source.
  If unsure of a chapter/verse number, name the book and section without the number.
- Credit line "Retold by Hari Pokkuluri" appears automatically on chapter 1.

## How a sage file is built (copy the pattern of `sages/vasishtha.js`)

1. `window.SAGE_PLAN.<key>` — the list of chapter titles and sources (aim for 7–12 chapters).
2. `window.RMY_WHO` — add a name-sheet entry (`av, en, te, d, dt`) for every new person used in
   `who` or in `{key|Name}` links, using `Object.assign({...new}, window.RMY_WHO || {})` so existing
   entries win. Check `ramayana/*.js` and the other `sages/*.js` for keys that already exist.
3. `window.SAGE_CHAPTERS` — one object per chapter: `id` (`<prefix>-<n>`, prefix 2–3 letters and unique),
   `sage`, `n`, `order` (= the sage's position in the SAGES list in `sages.js` × 100 + n), `date`
   (today, America/New_York), `title`, `titleTe`, `src`, `who`, `pages` (3–5 pages of blocks),
   `remember` (3 lines), `think` (one question).
4. Block types (see the top of `ramayana.js` and `sages.js`): `p` paragraph, `h` sub-heading,
   `sloka` (Telugu-script lines, transliteration, meaning EN, meaning TE), `dyk` "Did you know?",
   `src` "Where this is told" (put one on the last page of every chapter), `more` tap-to-open box,
   `link` (opens a Rāmāyaṇa chapter id such as `bala-5`), `sglink` (opens another sage chapter).
   Use `sglink`/`link` where a story is already told in full elsewhere instead of retelling it.
   Only quote a Sanskrit verse when you are certain of its exact text.
5. Wire it in: `<script src="sages/<key>.js"></script>` in `index.html` just before
   `<script src="sages.js"></script>`; add `'./sages/<key>.js'` to `SHELL` in `sw.js` and bump `CACHE`.
6. `node tools/check_sages.js` must print OK.

## Next

- [ ] Maitreyī (maitreyi) — Yājñavalkya's wife who refused wealth and asked for immortality, "the Self is to be seen, heard, reflected on" (Bṛhadāraṇyaka Upaniṣad 2.4 and 4.5); Kātyāyanī; the parting.
- [ ] Śaṅkha and Likhita (shankha) — the two brother sages; Likhita ate fruit from his brother's grove without asking, King Sudyumna had his hands cut off as punishment, and they grew back in the Bāhudā river (MBh Śānti, Rājadharma); the Smṛti named after them.
- [ ] Vipula (vipula) — Devaśarman's pupil who guarded his guru's wife Ruci from Indra by entering her body through yoga, his silence about it, and the vision of the six people on the way home (MBh Anuśāsana).
- [ ] Jābāli (jabali) — priest at Daśaratha's court who argued at Citrakūṭa that Rāma should take the throne and that the other world is a fiction; Rāma's angry reply and Vasiṣṭha's defence of him (Vālmīki Rāmāyaṇa, Ayodhyā).
- [ ] Sulabhā (sulabha) — the woman ascetic who entered King Janaka Dharmadhvaja's mind by yoga to test his claim to be free, and her long speech on freedom and the body in his court (MBh Śānti, Mokṣadharma); named among the teachers in the Āśvalāyana Gṛhya Sūtra.
- [ ] Utathya (utathya) — Bṛhaspati's elder brother, husband of Mamatā and father of Dīrghatamas; Varuṇa carries off his wife Bhadrā and he drinks up the waters until she is returned (MBh Anuśāsana); his teaching to Māndhātṛ on kingship (MBh Śānti).
- [ ] Kaca (kaca) — Bṛhaspati's son who went to learn the Sañjīvanī from Śukra, killed again and again by the asuras and brought back from inside his guru; Devayānī's love, her curse and his (MBh Ādi).
- [ ] Śatānanda (shatananda) — son of Gautama and Ahalyā, priest of Janaka at Mithilā, who asks after his mother and tells Rāma the whole story of Viśvāmitra (Vālmīki Rāmāyaṇa, Bāla); his place at Sītā's wedding.
- [ ] Mahidāsa Aitareya (aitareya) — son of Itarā, seer of the Aitareya Brāhmaṇa, Āraṇyaka and Upaniṣad; “the Self alone was here in the beginning”; the man who lived a hundred and sixteen years by knowing the sacrifice as his own life (Chāndogya Upaniṣad 3.16).

Add more when fewer than five remain: e.g. Pulastya, Kaṇva, Uttaṅka, Dhaumya, Lomaśa, Māṇḍavya,
Śuka, Jaimini, Vālakhilyas, the four Kumāras, Upamanyu, Āruṇi, Sāndīpani, Garga, Śāṇḍilya, Cyavana.
New sages also need a line in the SAGES list in `sages.js` (key, name, Telugu, known-for, Telugu,
icon, gradient) — add it at the end of the list.

## Done
- [x] Viśvāmitra (vishvamitra) — 13 chapters — 2026-10-17
- [x] Vasiṣṭha (vasishtha) — 9 chapters — 2026-10-17
- [x] Śukrācārya (shukracharya) — 9 chapters — 2026-10-17
- [x] Angirasa, with Aamyahavya and Orukshaya (angiras) — 11 chapters — 2026-10-17
- [x] Agastya (agastya) — 12 chapters — 2026-10-18
- [x] Bhṛgu (bhrigu) — 11 chapters — 2026-10-19
- [x] Nārada (narada) — 12 chapters — 2026-10-20
- [x] Vyāsa (vyasa) — 12 chapters — 2026-10-21
- [x] Vālmīki (valmiki) — 10 chapters — 2026-10-22
- [x] Durvāsa (durvasa) — 10 chapters — 2026-10-23
- [x] Atri and Anasūyā (atri) — 10 chapters — 2026-10-23
- [x] Gautama (gautama) — 10 chapters — 2026-10-23
- [x] Bharadvāja (bharadvaja) — 11 chapters — 2026-10-23
- [x] Mārkaṇḍeya (markandeya) — 7 chapters — 2026-10-23
- [x] Dadhīci (dadhichi) — 7 chapters — 2026-10-23
- [x] Kapila (kapila) — 7 chapters — 2026-10-23
- [x] Jamadagni and Paraśurāma (jamadagni) — 10 chapters — 2026-10-23
- [x] Yājñavalkya (yajnavalkya) — 8 chapters — 2026-10-23
- [x] Bṛhaspati (brihaspati) — 8 chapters — 2026-10-23
- [x] Kaśyapa (kashyapa) — 8 chapters — 2026-10-23
- [x] Aṣṭāvakra (ashtavakra) — 7 chapters — 2026-10-23
- [x] Ṛṣyaśṛṅga (rishyashringa) — 6 chapters — 2026-10-23
- [x] Cyavana (cyavana) — 9 chapters — 2026-10-24
- [x] Uttaṅka (uttanka) — 11 chapters — 2026-10-25
- [x] Śuka (shuka) — 12 chapters — 2026-10-26
- [x] Kaṇva (kanva) — 10 chapters — 2026-10-27
- [x] Māṇḍavya (mandavya) — 9 chapters — 2026-10-28
- [x] Pulastya (pulastya) — 10 chapters — 2026-10-29
- [x] Lomaśa (lomasha) — 12 chapters — 2026-10-31
- [x] Dhaumya (dhaumya) — 11 chapters — 2026-11-01
- [x] Upamanyu (upamanyu) — 10 chapters — 2026-11-02
- [x] Sāndīpani (sandipani) — 8 chapters — 2026-11-03
- [x] The four Kumāras (kumaras) — 10 chapters — 2026-11-04
- [x] Uddālaka Āruṇi (aruni) — 11 chapters — 2026-11-05
- [x] Jaimini (jaimini) — 11 chapters — 2026-11-06
- [x] Garga (garga) — 10 chapters — 2026-11-07
- [x] Śāṇḍilya (shandilya) — 10 chapters — 2026-11-08
- [x] The Vālakhilyas (valakhilyas) — 10 chapters — 2026-11-09
- [x] Parāśara (parashara) — 12 chapters — 2026-11-10
- [x] Mudgala (mudgala) — 9 chapters — 2026-11-11
- [x] Ṛbhu and Nidāgha (ribhu) — 9 chapters — 2026-11-12
- [x] Vāmadeva (vamadeva) — 10 chapters — 2026-11-15
- [x] Raikva (raikva) — 10 chapters — 2026-11-16
- [x] Saubhari (saubhari) — 9 chapters — 2026-11-17
- [x] Dīrghatamas (dirghatamas) — 11 chapters — 2026-11-18
- [x] Pippalāda (pippalada) — 10 chapters — 2026-11-19
- [x] Asita Devala (devala) — 11 chapters — 2026-11-20
- [x] Marīci (marici) — 10 chapters — 2026-11-21
- [x] Gālava (galava) — 11 chapters — 2026-11-22
- [x] Ṛcīka (ricika) — 9 chapters — 2026-11-23
- [x] Śamīka and Śṛṅgī (shamika) — 9 chapters — 2026-11-24
- [x] Mataṅga (matanga) — 9 chapters — 2026-11-25
- [x] Jaratkāru (jaratkaru) — 10 chapters — 2026-11-26
- [x] Kaṇḍu (kandu) — 10 chapters — 2026-11-27
- [x] Jaḍabharata (jadabharata) — 12 chapters — 2026-11-28
- [x] Śvetaketu (shvetaketu) — 10 chapters — 2026-11-29
- [x] Nāciketas (naciketas) — 11 chapters — 2026-11-30
- [x] Trita Āptya, with Ekata and Dvita (trita) — 12 chapters — 2026-12-01
- [x] Satyakāma Jābāla (satyakama) — 11 chapters — 2026-12-02
- [x] Kauśika and the Dharmavyādha (kaushika) — 11 chapters — 2026-12-03
- [x] Ṛṣabha (rishabha) — 9 chapters — 2026-12-04
- [x] Gṛtsamada (gritsamada) — 10 chapters — 2026-12-05
- [x] Śaunaka (shaunaka) — 12 chapters — 2026-12-06
- [x] Dattātreya (dattatreya) — 11 chapters — 2026-12-07
- [x] Vaiśampāyana (vaishampayana) — 11 chapters — 2026-12-08
- [x] Aurva (aurva) — 10 chapters — 2026-12-09
- [x] Kakṣīvān (kakshivan) — 8 chapters — 2026-12-10
- [x] Yavakrīta (yavakrita) — 9 chapters — 2026-12-11
- [x] Kardama (kardama) — 9 chapters — 2026-12-12
- [x] Nara and Nārāyaṇa (naranarayana) — 11 chapters — 2026-12-13
- [x] Viśravas (vishravas) — 9 chapters — 2026-12-14
- [x] Śarabhaṅga and Sutīkṣṇa (sharabhanga) — 9 chapters — 2026-12-15
- [x] Romaharṣaṇa and Ugraśravas (sutas) — 10 chapters — 2026-12-16
- [x] Ruru (ruru) — 9 chapters — 2026-12-17
- [x] Śunaḥśepa (shunahshepa) — 11 chapters — 2026-12-18
- [x] Maitreya (maitreya) — 12 chapters — 2026-12-19
- [x] Jājali and Tulādhāra (jajali) — 10 chapters — 2026-12-20
- [x] Maṅkaṇaka (mankanaka) — 9 chapters — 2026-12-21
- [x] Gārgī Vācaknavī (gargi) — 8 chapters — 2026-12-22
