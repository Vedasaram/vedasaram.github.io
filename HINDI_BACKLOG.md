# Hindi — backlog

Hindi (हिन्दी) for everything in the app **except the scripture texts Hari supplied himself** — Bhagavad Gītā,
Śrī Rudram / Śiva stotrams, Viṣṇu Sahasranāmam, Hanumān Chālīsā, Lalitā, Nṛsiṃha and Rāma stotrams and the
prayer songs. Never write Hindi for those and never change them.

Hari has since supplied the Devanagari text of Viṣṇu Sahasranāmam, Rudram (Namakam, Chamakam) and Hanumān
Chālīsā himself; with the Gītā (the app's own Gītā, letter for letter — his Gītā PDF uses the old Sanskrit 99
font) they are in `hi/scripture.js` (`window.SCR_HI`) and show in Hindi mode via `HX()/SX()/TX()` in index.html.
That file is his text: the daily run never edits it. The other stotrams and songs stay as they are until he
sends their Hindi.

Already in Hindi before this file: the app screens, library tiles, Panchāṅgam, festivals (`FEST_HI`) and the
Kids Corner screens (`K()/KHI()` in kids.js), via `TT(en, te, hi)` in index.html. This backlog is for the
**book chapters and kids stories**, which are written in English + Telugu.

## Design (keep it exactly like this)

- `hi/hi.js` defines `window.HI`:
  - `HI.hash(s)` — FNV-1a 32-bit over the UTF-16 code units of the **exact** Telugu string, 8 lowercase hex chars.
  - `HI.add(map)` merges `{hash: "हिन्दी"}` into `HI.T`; `HI.addUI(map)` merges `{exactTeluguText: "हिन्दी"}` into `HI.UI`.
  - `HI.on()` — `JSON.parse(localStorage.vedic_settings||'{}').language === 'hi'`.
  - `HI.apply()` — for every entry of `SAGE_CHAPTERS, KING_CHAPTERS, RMY_CHAPTERS, MBH_CHAPTERS, VEDA_CHAPTERS,
    KIDS_STORIES` it deep-walks all Telugu strings (a string is Telugu when it has more Telugu letters than Latin
    ones — English text sometimes quotes a Telugu word). An entry is **complete** when every Telugu string has a
    translation in `HI.T`, except the lines of a `sloka` block's Telugu-lines array (Sanskrit), which are always
    written in Devanagari letter for letter with `te2dev`. Complete → each Telugu string is replaced in place by
    its Hindi. Not complete → each Telugu string is replaced by its English sibling (the nearest preceding
    non-Telugu string in the same array; for object keys `te`→`en`, `dt`→`d`, `xxxTe`→`xxx`), so an
    untranslated chapter reads fully in English — **languages never mix inside a chapter**. The same is done per
    entry for `RMY_WHO` / `MBH_WHO` name cards (te + dt → Hindi only if both are translated) and the `*_PLAN`
    objects. Complete kids stories get `story._hi = true`.
  - Every swap is recorded, so `HI.restore()` puts the Telugu back when the reader leaves Hindi; `HI.watch()`
    wraps `saveSettings` so switching language in the app applies/restores without a reload (`HI.load()` loads
    the overlays on demand).
  - A MutationObserver (started by `HI.apply()`) replaces any text node whose trimmed text is a key of `HI.UI`,
    **only inside the book views (`.rmy`) and never inside `#view-telugu`** (Learn Telugu stays Telugu; scripture
    screens are never touched). It also hides a chapter's Telugu-title line when it only repeats the English title.
- One overlay file per content file, each only calling `HI.add({...})`:
  `hi/stories/<story-id>.js`, `hi/sages/<key>.js`, `hi/kings/<key>.js`, `hi/ramayana/<file>.js`,
  `hi/mahabharata/<file>.js`, `hi/vedas/<file>.js`. A file's overlay also carries the name cards (RMY_WHO /
  MBH_WHO) its chapters use. `hi/files.js` sets `window.HI_FILES` (the list of overlays).
- `hi/ui.js` — `HI.addUI({...})` for Telugu hard-coded in the module code (sage / king / kāṇḍa / parva / book
  names and subtitles in the SAGES / KINGS / KANDAS / PARVAS / BOOKS lists, headings, "కథనం: హరి పొక్కులూరి"…).
  **Add the Hindi for every new sage or king here.**
- index.html: `hi/hi.js`, `hi/files.js`, `hi/ui.js` load before `stories.js`; in Hindi mode a small inline script
  `document.write`s a script tag for each `HI_FILES` entry; after `bookmarks.js`: `if (HI.on()) HI.apply(); HI.watch();`.
  All `hi/` files are in `SHELL` in sw.js.
- In Hindi mode every book renders with MODE `'te'` (its Telugu column now holds Hindi or English) and the
  reader's own EN/తెలుగు/Both buttons are hidden; the kids story reader uses `L = 'te'` and shows the te title in
  the list (the "Hindi coming soon" line shows only for stories without Hindi).

## Tools

- `node tools/hi_extract.js <content file> [chapter-or-story id]` — JSON `{hash: {en, te}}` of the Telugu strings
  still needing Hindi (sloka lines skipped; each paired with its English sibling), plus the overlay path to write.
  Use the id to split a very long file by chapter. Kids stories: `node tools/hi_extract.js stories.js <story-id>`.
- `node tools/hi_write.js hi/<book>/<file>.js map.json` — writes/extends the overlay from `{hash: "हिन्दी"}`,
  adds it to `hi/files.js` and to `SHELL` in sw.js.
- `node tools/hi_check.js` — loads all content + overlays, prints translated/total per book, warns about overlay
  hashes that match nothing (the source text changed — re-extract that file), checks name markup, prints **OK**.

## Quality rules

- Natural, correct, simple Hindi in Devanagari — the way Hindi-speaking families talk to each other and to
  children. Not word-for-word from Telugu; not Sanskrit-heavy.
- Standard Hindi names: राम, सीता, लक्ष्मण, हनुमान, रावण, युधिष्ठिर, अर्जुन, भीम, द्रौपदी, श्रीकृष्ण, कर्ण,
  कुंती, द्रोणाचार्य, भीष्म, दुर्योधन, गांधारी… (not Telugu forms like ధర్మరాజు → use युधिष्ठिर). Sanskrit terms
  in their usual Hindi spelling (धर्म, तपस्या, यज्ञ, आश्रम, वरदान, श्राप).
- Translate from the English and Telugu meaning faithfully — same facts, same tone, nothing added or dropped.
- Keep `{key|Text}` name markup (translate only the Text), `**bold**`, `*italic*` and any other markup exactly
  as in the source string. Keep numbers, verse references and source names.
- Never write Hindi for the scripture texts listed at the top.

## Daily run

1. Add to the end of "## Next" any story or content file that has no complete Hindi overlay and is not yet listed
   (other daily tasks add new kids stories, sages and kings every day — a new sage/king also needs `hi/ui.js`).
2. Translate about 20,000 words of Hindi from the top of "## Next" (whole stories / whole content files; a very
   long file may be split by chapter — note the progress on its line).
3. `node tools/hi_check.js` (must print OK), `node tools/check_stories.js`, `node tools/check_sages.js`,
   `node tools/check_kings.js`. Move finished items to "## Done" as `- [x] <item> — YYYY-MM-DD` (New York date).
   Bump the CACHE version in sw.js by one. Commit "Hindi: <items>" and push.

## Next
- [ ] sages/maitreya.js
- [ ] kings/velunachiyar.js
- [ ] story: young-devavrata-stops-the-ganga
- [ ] story: sumantra-drives-rama-to-the-forest
- [ ] story: astika-stops-the-snake-sacrifice
- [ ] sages/jajali.js
- [ ] kings/siddharaja.js
- [ ] story: how-shivas-bow-came-to-mithila
- [ ] story: little-bhimas-pranks
- [ ] story: angada-made-crown-prince
- [ ] sages/mankanaka.js
- [ ] kings/naikidevi.js
- [ ] sages/gargi.js
- [ ] kings/viraballala.js
- [ ] story: bhishma-tells-his-own-secret
- [ ] story: ravanas-spies-shuka-and-sarana
- [ ] story: draupadis-boons-from-dhritarashtra
- [ ] story: why-hanuman-did-not-carry-sita-home
- [ ] story: pandava-boys-come-to-hastinapura
- [ ] story: dasharatha-plans-ramas-coronation
- [ ] sages/maitreyi.js
- [ ] kings/raghunatha.js
- [ ] story: bhima-and-the-false-brahmin-jatasura
- [ ] story: sita-insists-on-going-to-the-forest
- [ ] story: yudhishthiras-chariot-touches-the-ground
- [ ] sages/shankha.js
- [ ] kings/tirumala.js
- [ ] story: akampana-brings-ravana-the-news
- [ ] story: agastya-and-lopamudra
- [ ] story: bharadvaja-shows-the-way-to-chitrakuta
- [ ] sages/vipula.js
- [ ] kings/kumarapala.js
- [ ] story: the-proud-brahmin-and-the-wise-butcher
- [ ] story: sharabhanga-waits-to-meet-rama
- [ ] story: vidula-wakes-up-her-sons-courage
- [ ] sages/jabali.js
- [ ] kings/prabhavati.js
- [ ] story: ayodhya-follows-rama-to-the-tamasa
- [ ] story: the-proud-silk-cotton-tree-and-the-wind
- [ ] story: ramas-boyhood-with-his-three-brothers
- [ ] sages/sulabha.js
- [ ] kings/vemareddi.js
- [ ] story: the-cat-and-the-mouse-who-became-friends
- [ ] story: hanuman-returns-i-have-seen-sita
- [ ] story: uttankas-strange-drink-of-water
- [ ] sages/utathya.js
- [ ] kings/sambhaji.js
- [ ] story: jabalis-clever-argument
- [ ] story: pandu-the-conquering-prince
- [ ] story: rama-tells-bharata-not-to-blame-kaikeyi
- [ ] sages/kaca.js
- [ ] kings/venkatapati.js
- [ ] story: veda-the-patient-student
- [ ] story: jatayu-offers-to-guard-sita
- [ ] story: honest-jackal-and-the-tiger-king
- [ ] sages/shatananda.js
- [ ] kings/singhana.js
- [ ] story: rama-asks-the-trees-where-sita-has-gone
- [ ] story: bhima-learns-the-mace-from-balarama
- [ ] story: the-rainy-season-on-mount-prasravana
- [ ] sages/aitareya.js
- [ ] kings/ramachandradeva.js
- [ ] story: yudhishthira-made-crown-prince
- [ ] story: hanuman-searches-lanka-by-moonlight
- [ ] story: yudhishthira-learns-the-secret-of-dice
- [ ] sages/panchashikha.js
- [ ] kings/hammiradeva.js

## Done
- [x] Hindi framework (hi/hi.js, hi/ui.js, tools) — 2026-11-12
- [x] story: squirrel-and-the-bridge — 2026-11-12
- [x] story: arjuna-and-the-birds-eye — 2026-11-12
- [x] story: hanumans-great-leap — 2026-11-12
- [x] story: karna-the-son-of-the-sun — 2026-11-12
- [x] story: karna-gives-away-his-armour — 2026-11-12
- [x] story: ekalavyas-guru-dakshina — 2026-11-12
- [x] story: ganesha-writes-the-mahabharata — 2026-11-12
- [x] story: bhishmas-promise — 2026-11-12
- [x] story: bhima-meets-hanuman — 2026-11-12
- [x] story: rama-breaks-shivas-bow — 2026-11-12
- [x] story: shabaris-berries — 2026-11-12
- [x] story: jatayu-the-brave-bird — 2026-11-12
- [x] story: kumbhakarna-the-sleeping-giant — 2026-11-12
- [x] story: bharata-and-ramas-sandals — 2026-11-12
- [x] story: hanuman-and-the-sun — 2026-11-12
- [x] story: karna-and-parashurama — 2026-11-12
- [x] story: dasharathas-four-sons — 2026-11-12
- [x] story: how-the-pandavas-were-born — 2026-11-12
- [x] story: vishvamitra-and-tataka — 2026-11-12
- [x] story: dronas-ring-in-the-well — 2026-11-12
- [x] story: ahalya-is-freed — 2026-11-12
- [x] story: pandavas-escape-the-house-of-lac — 2026-11-12
- [x] story: kaikeyis-two-boons — 2026-11-12
- [x] story: bhima-and-bakasura — 2026-11-12
- [x] story: guha-the-boatman — 2026-11-12
- [x] story: hidimba-and-ghatotkacha — 2026-11-12
- [x] story: the-golden-deer — 2026-11-12
- [x] story: arjuna-wins-draupadi — 2026-11-12
- [x] story: lakshmanas-line — 2026-11-12
- [x] story: draupadi-born-from-the-fire — 2026-11-12
- [x] story: rama-meets-hanuman-and-sugriva — 2026-11-12
- [x] story: the-akshaya-patra — 2026-11-12
- [x] story: vali-and-sugriva — 2026-11-12
- [x] story: krishna-eats-a-single-leaf — 2026-11-12
- [x] story: sampati-jatayus-brother — 2026-11-12
- [x] story: yakshas-questions-at-the-lake — 2026-11-12
- [x] story: hanuman-meets-sita — 2026-11-12
- [x] story: arjuna-and-shiva-the-hunter — 2026-11-12
- [x] story: hanuman-sets-lanka-on-fire — 2026-11-12
- [x] story: arjuna-and-urvashi — 2026-11-12
- [x] story: vibhishana-joins-rama — 2026-11-12
- [x] story: bhima-and-the-saugandhika-flowers — 2026-11-12
- [x] story: samudra-shows-the-way — 2026-11-12
- [x] story: pandavas-in-disguise-at-viratas-court — 2026-11-12
- [x] story: angadas-foot-in-ravanas-court — 2026-11-12
- [x] story: prince-uttaras-brave-ride — 2026-11-12
- [x] story: hanuman-carries-the-mountain — 2026-11-12
- [x] story: krishna-the-peace-messenger — 2026-11-12
- [x] story: indrajit-the-cloud-warrior — 2026-11-12
- [x] story: viduras-simple-meal-for-krishna — 2026-11-12
- [x] story: ravanas-ten-heads-and-brahmas-boon — 2026-11-12
- [x] story: kunti-meets-karna-by-the-river — 2026-11-15
- [x] story: the-victory-at-lanka — 2026-11-15
- [x] story: arjuna-chooses-krishna — 2026-11-15
- [x] story: sitas-return-and-the-fire — 2026-11-15
- [x] story: krishnas-song-the-gita — 2026-11-15
- [x] story: the-pushpaka-flight-home — 2026-11-15
- [x] story: barbarika-the-boy-with-three-arrows — 2026-11-15
- [x] story: ramas-coronation — 2026-11-15
- [x] story: abhimanyu-learns-in-the-womb — 2026-11-15
- [x] story: hanuman-opens-his-heart — 2026-11-15
- [x] story: abhimanyu-and-the-chakravyuha — 2026-11-15
- [x] story: lava-and-kusha-sing-the-ramayana — 2026-11-15
- [x] story: bhishma-on-the-bed-of-arrows — 2026-11-15
- [x] story: how-valmiki-became-a-poet — 2026-11-15
- [x] story: ghatotkacha-saves-the-pandavas — 2026-11-15
- [x] story: shravana-kumara-and-dasharatha — 2026-11-15
- [x] story: the-mongoose-with-the-golden-side — 2026-11-15
- [x] story: hanuman-and-kalanemi — 2026-11-15
- [x] story: yudhishthira-and-the-faithful-dog — 2026-11-15
- [x] story: shurpanakha-comes-to-panchavati — 2026-11-15
- [x] story: krishna-and-sudamas-handful-of-rice — 2026-11-15
- [x] story: sumitras-blessing-to-lakshmana — 2026-11-15
- [x] story: shikhandis-story — 2026-11-15
- [x] story: urmilas-long-sleep — 2026-11-15
- [x] story: sahadeva-the-wise-youngest-brother — 2026-11-15
- [x] story: mandodaris-advice — 2026-11-15
- [x] story: nakula-the-most-handsome-pandava — 2026-11-15
- [x] story: taras-wise-words — 2026-11-15
- [x] story: shakuni-and-the-game-of-dice — 2026-11-15
- [x] story: jambavan-the-oldest-bear — 2026-11-15
- [x] story: draupadis-endless-sari — 2026-11-15
- [x] story: nala-and-nila-the-floating-stone-engineers — 2026-11-15
- [x] story: gandharis-blindfold — 2026-11-15
- [x] story: hanuman-and-surasa — 2026-11-15
- [x] story: sanjaya-who-saw-the-war-from-afar — 2026-11-15
- [x] story: sita-is-found-in-the-furrow — 2026-11-15
- [x] story: ashvatthama-and-the-jewel — 2026-11-15
- [x] story: ramas-bridge-is-blessed-rameshvaram — 2026-11-15
- [x] story: ulupi-and-arjunas-journey — 2026-11-15
- [x] story: hanuman-tests-arjunas-arrow-bridge — 2026-11-15
- [x] story: kausalya-waits-for-rama — 2026-11-15
- [x] story: babhruvahana-meets-his-father — 2026-11-15
- [x] story: satyavati-and-vyasas-birth — 2026-11-15
- [x] story: kabandha-the-headless-giant — 2026-11-15
- [x] story: drona-and-his-friend-drupada — 2026-11-15
- [x] story: agastyas-gift-of-weapons — 2026-11-15
- [x] story: bhima-and-the-poisoned-sweets — 2026-11-15
- [x] story: shatananda-welcomes-rama — 2026-11-15
- [x] story: kripa-and-kripi-the-twins — 2026-11-15
- [x] story: bharadvajas-feast-for-bharata — 2026-11-15
- [x] story: vidura-born-to-be-wise — 2026-11-15
- [x] story: sugriva-forgets-his-promise — 2026-11-15
- [x] story: uttanka-and-the-queens-earrings — 2026-11-15
- [x] story: hanuman-finds-sitas-jewels — 2026-11-15
- [x] story: savitri-and-satyavan — 2026-11-15
- [x] story: ravana-lifts-mount-kailasa — 2026-11-15
- [x] sages/vishvamitra.js — 2026-11-16
- [x] sages/vasishtha.js — 2026-11-16
- [x] sages/shukracharya.js — 2026-11-17
- [x] sages/agastya.js — 2026-11-17
- [x] sages/bhrigu.js — 2026-11-17
- [x] sages/brihaspati.js — 2026-11-18
- [x] sages/narada.js — 2026-11-18
- [x] sages/vyasa.js — 2026-11-18
- [x] sages/valmiki.js — 2026-11-19
- [x] sages/durvasa.js — 2026-11-19
- [x] sages/atri.js — 2026-11-19
- [x] sages/gautama.js — 2026-11-20
- [x] sages/bharadvaja.js — 2026-11-20
- [x] sages/markandeya.js — 2026-11-20
- [x] sages/dadhichi.js — 2026-11-21
- [x] sages/kapila.js — 2026-11-21
- [x] sages/jamadagni.js — 2026-11-21
- [x] sages/yajnavalkya.js — 2026-11-21
- [x] sages/angiras.js — 2026-11-21
- [x] sages/kashyapa.js — 2026-11-22
- [x] sages/ashtavakra.js — 2026-11-22
- [x] sages/rishyashringa.js — 2026-11-22
- [x] sages/cyavana.js — 2026-11-22
- [x] sages/uttanka.js — 2026-11-22
- [x] sages/shuka.js — 2026-11-23
- [x] sages/kanva.js — 2026-11-23
- [x] sages/mandavya.js — 2026-11-23
- [x] sages/pulastya.js — 2026-11-23
- [x] sages/lomasha.js — 2026-11-24
- [x] sages/dhaumya.js — 2026-11-24
- [x] sages/upamanyu.js — 2026-11-24
- [x] sages/sandipani.js — 2026-11-24
- [x] sages/kumaras.js — 2026-11-25
- [x] sages/aruni.js — 2026-11-25
- [x] sages/jaimini.js — 2026-11-25
- [x] sages/garga.js — 2026-11-26
- [x] sages/shandilya.js — 2026-11-26
- [x] sages/valakhilyas.js — 2026-11-26
- [x] sages/parashara.js — 2026-11-27
- [x] sages/mudgala.js — 2026-11-27
- [x] sages/ribhu.js — 2026-11-27
- [x] sages/vamadeva.js — 2026-11-27
- [x] kings/chandragupta.js — 2026-11-28
- [x] kings/ashoka.js — 2026-11-28
- [x] kings/shatakarni.js — 2026-11-28
- [x] kings/kharavela.js — 2026-11-28
- [x] kings/samudragupta.js — 2026-11-28
- [x] kings/vikramaditya.js — 2026-11-29
- [x] kings/skandagupta.js — 2026-11-29
- [x] kings/harsha.js — 2026-11-29
- [x] kings/pulakeshin.js — 2026-11-29
- [x] kings/narasimhavarman.js — 2026-11-30
- [x] kings/lalitaditya.js — 2026-11-30
- [x] kings/rajaraja.js — 2026-11-30
- [x] kings/rajendra.js — 2026-11-30
- [x] kings/bhoja.js — 2026-12-01
- [x] kings/kakatiya.js — 2026-12-01
- [x] kings/prithviraj.js — 2026-12-01
- [x] kings/vijayanagara.js — 2026-12-01
- [x] kings/krishnadevaraya.js — 2026-12-02
- [x] kings/sanga.js — 2026-12-02
- [x] kings/pratap.js — 2026-12-02
- [x] kings/shivaji.js — 2026-12-03
- [x] kings/kumbha.js — 2026-12-03
- [x] ramayana/bala.js bala-1…bala-3 — 2026-12-03
- [x] ramayana/bala.js (bala-4…bala-14, complete) — 2026-12-04
- [x] ramayana/ayodhya.js ayodhya-1…ayodhya-9 — 2026-12-04
- [x] ramayana/ayodhya.js (ayodhya-10…ayodhya-20, complete) — 2026-12-05
- [x] ramayana/aranya.js (complete) — 2026-12-05
- [x] ramayana/kishkindha.js (complete) — 2026-12-06
- [x] ramayana/sundara.js (complete) — 2026-12-06
- [x] ramayana/yuddha.js (complete) — 2026-12-07
- [x] ramayana/uttara.js (uttara-7…16, complete) — 2026-12-08
- [x] mahabharata/adi.js adi-1…adi-19 — 2026-12-08
- [x] mahabharata/adi.js adi-20…adi-43 (complete) — 2026-12-09
- [x] mahabharata/sabha.js sabha-1…sabha-3 — 2026-12-09
- [x] mahabharata/sabha.js sabha-4…sabha-16 (complete) — 2026-12-10
- [x] mahabharata/vana.js vana-1…vana-20 — 2026-12-10
- [x] mahabharata/vana.js vana-21… (complete) — 2026-12-10
- [x] mahabharata/virata.js (complete) — 2026-12-10
- [x] mahabharata/udyoga.js (complete) — 2026-12-10
- [x] mahabharata/bhishma.js (complete) — 2026-12-10
- [x] mahabharata/drona.js drona-1…2 — 2026-12-10
- [x] all remaining kids stories (185/185 complete, incl. the 3 added 2026-12-10) — 2026-12-10
- [x] mahabharata/drona.js drona-3…14 (complete) — 2026-12-11
- [x] mahabharata/karna.js (complete) — 2026-12-11
- [x] mahabharata/shalya.js (complete) — 2026-12-11
- [x] mahabharata/sauptika.js (complete) — 2026-12-11
- [x] mahabharata/stri.js (complete) — 2026-12-11
- [x] mahabharata/shanti.js (complete) — 2026-12-12
- [x] mahabharata/anushasana.js (complete) — 2026-12-12
- [x] mahabharata/ashvamedhika.js (complete) — 2026-12-12
- [x] mahabharata/ashramavasika.js (complete) — 2026-12-12
- [x] mahabharata/mausala.js (complete) — 2026-12-12
- [x] mahabharata/mahaprasthanika.js (complete) — 2026-12-13
- [x] mahabharata/svargarohana.js (complete) — 2026-12-13
- [x] mahabharata/harivamsha.js (complete) — 2026-12-13
- [x] vedas/intro.js (complete) — 2026-12-13
- [x] vedas/rig.js (complete) — 2026-12-13
- [x] vedas/yajur.js (complete) — 2026-12-14
- [x] vedas/sama.js (complete) — 2026-12-14
- [x] vedas/atharva.js (complete) — 2026-12-14
- [x] vedas/life.js (complete) — 2026-12-15
- [x] vedas/vedanta.js (complete) — 2026-12-15
- [x] vedas/upanishads.js (complete) — 2026-12-16
- [x] vedas/acharyas.js (complete) — 2026-12-16
- [x] sages/raikva.js — 2026-12-16
- [x] kings/ahilya.js — 2026-12-17
- [x] sages/saubhari.js — 2026-12-17
- [x] kings/amoghavarsha.js — 2026-12-17
- [x] sages/dirghatamas.js — 2026-12-17
- [x] kings/mihirabhoja.js — 2026-12-18
- [x] sages/pippalada.js — 2026-12-18
- [x] kings/lakshmibai.js — 2026-12-18
- [x] sages/devala.js — 2026-12-18
- [x] kings/vikramanka.js — 2026-12-19
- [x] sages/marici.js — 2026-12-19
- [x] kings/vishnuvardhana.js — 2026-12-19
- [x] sages/galava.js — 2026-12-19
- [x] kings/musunuri.js — 2026-12-20
- [x] sages/ricika.js — 2026-12-20
- [x] kings/chhatrasal.js — 2026-12-20
- [x] sages/shamika.js — 2026-12-20
- [x] kings/bajirao.js — 2026-12-21
- [x] sages/matanga.js — 2026-12-21
- [x] kings/pushyamitra.js — 2026-12-21
- [x] sages/jaratkaru.js — 2026-12-21
- [x] kings/yashodharman.js — 2026-12-22
- [x] sages/kandu.js — 2026-12-22
- [x] kings/dharmapala.js — 2026-12-22
- [x] sages/jadabharata.js — 2026-12-22
- [x] kings/mahadji.js — 2026-12-23
- [x] sages/shvetaketu.js — 2026-12-23
- [x] kings/ranjit.js — 2026-12-23
- [x] sages/naciketas.js — 2026-12-23
- [x] kings/shashanka.js — 2026-12-24
- [x] sages/trita.js — 2026-12-24
- [x] kings/kannara.js — 2026-12-24
- [x] sages/satyakama.js — 2026-12-24
- [x] kings/kumaragupta.js — 2026-12-25
- [x] sages/kaushika.js — 2026-12-25
- [x] kings/hemu.js — 2026-12-25
- [x] sages/rishabha.js — 2026-12-25
- [x] kings/durgavati.js — 2026-12-26
- [x] sages/gritsamada.js — 2026-12-26
- [x] kings/mansingh.js — 2026-12-26
- [x] sages/shaunaka.js — 2026-12-26
- [x] kings/prataparudra.js — 2026-12-27
- [x] sages/dattatreya.js — 2026-12-27
- [x] kings/abbakka.js — 2026-12-27
- [x] sages/vaishampayana.js — 2026-12-27
- [x] kings/chennamma.js — 2026-12-28
- [x] sages/aurva.js — 2026-12-28
- [x] kings/marthandavarma.js — 2026-12-28
- [x] sages/kakshivan.js — 2026-12-28
- [x] story: vishvamitra-teaches-bala-and-atibala — 2026-12-28
- [x] story: arjuna-learns-to-shoot-in-the-dark — 2026-12-28
- [x] story: marica-remembers-ramas-arrow — 2026-12-28
- [x] kings/rajarajanarendra.js — 2026-12-29
- [x] sages/yavakrita.js — 2026-12-29
- [x] kings/pulumavi.js — 2026-12-29
- [x] sages/kardama.js — 2026-12-29
- [x] kings/chennabhairadevi.js — 2026-12-29
- [x] story: mandapala-and-the-baby-birds — 2026-12-30
- [x] story: lakshmana-builds-the-hut-at-panchavati — 2026-12-30
- [x] story: four-brothers-ride-to-four-directions — 2026-12-30
- [x] story: agastya-vatapi-and-ilvala — 2026-12-30
- [x] story: vikarna-speaks-up — 2026-12-30
- [x] story: trijata-throws-his-staff — 2026-12-30
- [x] sages/naranarayana.js — 2026-12-30
- [x] kings/kapilendra.js — 2026-12-30
- [x] story: duryodhana-captured-by-the-gandharvas — 2026-12-30
- [x] story: bharata-rules-from-nandigrama — 2026-12-30
- [x] story: sukanya-and-the-old-sage-cyavana — 2026-12-30
- [x] sages/vishravas.js — 2026-12-30
- [x] kings/mangammal.js — 2026-12-30
- [x] sages/sharabhanga.js — 2026-12-31
- [x] kings/kulottunga.js — 2026-12-31
- [x] story: sugriva-sends-monkeys-to-four-corners — 2026-12-31
- [x] story: upamanyu-and-the-twin-healers — 2026-12-31
- [x] story: sita-gives-hanuman-her-hair-jewel — 2026-12-31
- [x] sages/sutas.js — 2026-12-31
- [x] kings/bhaskaravarman.js — 2027-01-01
- [x] story: ruru-gives-half-his-life — 2027-01-01
- [x] story: nila-and-prahasta — 2027-01-01
- [x] story: markandeya-and-the-banyan-leaf-baby — 2027-01-01
- [x] story: lakshmana-and-atikaya — 2027-01-01
- [x] story: shalya-joins-the-wrong-side — 2027-01-01
- [x] story: iravan-arjunas-brave-son — 2027-01-01
- [x] sages/ruru.js — 2027-01-01
- [x] kings/anantavarman.js — 2027-01-01
- [x] story: vibhishana-crowned-king-of-lanka — 2027-01-02
- [x] story: krishna-and-the-iron-statue-of-bhima — 2027-01-02
- [x] story: dasharatha-visits-from-heaven — 2027-01-02
- [x] sages/shunahshepa.js — 2027-01-02
- [x] kings/narasimhadeva.js — 2027-01-02
- [x] story: arjuna-and-the-brahmins-lost-babies — 2027-01-02
- [x] story: indra-brings-the-monkeys-back — 2027-01-02
- [x] story: the-elders-go-to-the-forest — 2027-01-02
