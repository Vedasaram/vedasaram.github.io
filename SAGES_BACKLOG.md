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

- [ ] Kauśika and the Dharmavyādha (kaushika) — the angry ascetic who burnt a crane with a glance, the housewife who made him wait, and the meat-seller of Mithilā who taught him dharma (MBh Vana, Pativratā and Vyādha-gītā sections).
- [ ] Ṛṣabha (rishabha) — Nābhi's son, the king who ruled well, taught his hundred sons, then left the throne to wander as a silent avadhūta, father of Bharata (Bhāgavata 5; Viṣṇu Purāṇa 2).
- [ ] Gṛtsamada (gritsamada) — seer of the second maṇḍala of the Ṛgveda, the “sa janāsa indraḥ” hymn, born in Aṅgiras' line and adopted among the Bhṛgus, and his stories in the Mahābhārata (Ṛgveda 2; Bṛhaddevatā; MBh Anuśāsana).
- [ ] Śaunaka (shaunaka) — kulapati of the twelve-year sacrifice in the Naimiṣa forest, the questioner of the Mahābhārata and Bhāgavata, and the Ṛgveda teacher of the Anukramaṇīs (MBh Ādi; Bhāgavata 1; Bṛhaddevatā).
- [ ] Dattātreya (dattatreya) — son of Atri and Anasūyā, the avadhūta who learned from twenty-four teachers in nature, his teaching to King Yadu, boons to Kārtavīrya Arjuna, and his instruction to Alarka (Bhāgavata 11; Mārkaṇḍeya Purāṇa; Viṣṇu Purāṇa).
- [ ] Vaiśampāyana (vaishampayana) — Vyāsa's pupil and keeper of the Black Yajurveda, his quarrel with Yājñavalkya, the sin of killing his nephew, and the Mahābhārata told at Janamejaya's snake sacrifice (MBh Ādi; Viṣṇu Purāṇa 3; Bhāgavata 12).
- [ ] Aurva (aurva) — the Bhārgava born from his mother's thigh whose blaze blinded the Haihaya kings, the fire of his anger placed in the ocean as the mare's-mouth fire, and teacher of King Sagara (MBh Ādi; Viṣṇu Purāṇa 4; Bhāgavata 9).
- [ ] Kakṣīvān (kakshivan) — son of Dīrghatamas and Uśij, Ṛgveda seer of hymns to the Aśvins, the gifts of King Svanaya, and his daughter Ghoṣā (Ṛgveda 1; Bṛhaddevatā).
- [ ] Yavakrīta (yavakrita) — the impatient son of Bharadvāja who tried to win the Vedas by tapas alone, Indra's sand-dam lesson, his wrong to Raibhya's daughter-in-law and his death, and Arvāvasu and Parāvasu (MBh Vana, Lomaśa's tīrtha tales).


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
