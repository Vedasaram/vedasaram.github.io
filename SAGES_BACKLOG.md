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

- [ ] Nara and Nārāyaṇa (naranarayana) — the twin sages of Badarī, Urvaśī born from Nārāyaṇa's thigh to shame Indra's apsarases, the humbling of King Dambhodbhava, and their return as Arjuna and Kṛṣṇa (MBh Udyoga and Śānti; Bhāgavata 11.4).
- [ ] Viśravas (vishravas) — son of Pulastya, father of Kubera by Devavarṇinī and of Rāvaṇa, Kumbhakarṇa, Śūrpaṇakhā and Vibhīṣaṇa by Kaikasī, and his warning about the evening hour (Rāmāyaṇa, Uttara; MBh Āraṇyaka).
- [ ] Śarabhaṅga and Sutīkṣṇa (sharabhanga) — the sage who turned away Indra's chariot to wait for Rāma and then entered the fire, and his pupil Sutīkṣṇa who sent Rāma to Agastya (Rāmāyaṇa, Araṇya; later Adhyātma Rāmāyaṇa).
- [ ] Romaharṣaṇa and Ugraśravas (sutas) — Vyāsa's pupil who kept the Purāṇas, killed by Balarāma at Naimiṣa for not rising, and his son who told the Mahābhārata and Bhāgavata to Śaunaka (MBh Ādi; Bhāgavata 1 and 10.78; Vāyu Purāṇa).
- [ ] Ruru (ruru) — Bhṛgu's great-grandson whose bride Pramadvarā died of a snake-bite, who gave half his life to bring her back, his rage against snakes and the ḍuṇḍubha who taught him non-violence (MBh Ādi, Pauloma and Āstīka sections).
- [ ] Śunaḥśepa (shunahshepa) — the boy sold by his father Ajīgarta to be the victim in Hariścandra's sacrifice, freed by his hymns to Varuṇa and the gods, adopted by Viśvāmitra (Aitareya Brāhmaṇa 7; Ṛgveda 1.24–30; Rāmāyaṇa, Bāla).
- [ ] Maitreya (maitreya) — pupil of Parāśara, who heard the Viṣṇu Purāṇa, met Vidura and told him the Bhāgavata's third book, and cursed Duryodhana in the forest (Viṣṇu Purāṇa; Bhāgavata 3; MBh Āraṇyaka).
- [ ] Jājali and Tulādhāra (jajali) — the ascetic in whose matted hair birds nested, his pride, and the merchant of Kāśī who taught him dharma (MBh Śānti).
- [ ] Maṅkaṇaka (mankanaka) — the sage who danced when vegetable sap flowed from his cut finger, and Śiva who showed him ash (MBh Śalya, the Sarasvatī tīrthas; Vāmana Purāṇa).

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
