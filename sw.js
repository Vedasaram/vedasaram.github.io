// Vedasaram service worker — makes the app open without an internet connection.
//
// The app page is fetched from the network first (so new versions arrive as soon
// as you are online) and falls back to the saved copy when offline or slow.
// Fonts and icons are served from the saved copy.
const CACHE = 'vedasaram-v250';
const PAGE = './index.html';
const SHELL = ['./', PAGE, './kids.js', './ramayana.js', './mahabharata.js', './mahabharata/adi.js', './mahabharata/sabha.js', './mahabharata/vana.js', './mahabharata/virata.js', './mahabharata/udyoga.js', './mahabharata/bhishma.js', './mahabharata/drona.js', './mahabharata/karna.js', './mahabharata/shalya.js', './mahabharata/sauptika.js', './mahabharata/stri.js', './mahabharata/shanti.js', './mahabharata/anushasana.js', './mahabharata/ashvamedhika.js', './mahabharata/ashramavasika.js', './mahabharata/mausala.js', './mahabharata/mahaprasthanika.js', './mahabharata/svargarohana.js', './mahabharata/harivamsha.js', './ramayana/bala.js', './ramayana/ayodhya.js', './ramayana/aranya.js', './ramayana/kishkindha.js', './ramayana/sundara.js', './ramayana/yuddha.js', './ramayana/uttara.js', './splash.js', './festivals.js', './sages.js', './kings.js', './kings/chandragupta.js', './kings/ashoka.js', './kings/shatakarni.js', './kings/kharavela.js', './kings/samudragupta.js', './kings/vikramaditya.js', './kings/skandagupta.js', './kings/harsha.js', './kings/pulakeshin.js', './kings/narasimhavarman.js', './kings/lalitaditya.js', './kings/rajaraja.js', './kings/rajendra.js', './kings/bhoja.js', './kings/kakatiya.js', './kings/prithviraj.js', './kings/vijayanagara.js', './kings/krishnadevaraya.js', './kings/sanga.js', './kings/pratap.js', './kings/shivaji.js', './kings/kumbha.js', './kings/ahilya.js', './kings/amoghavarsha.js', './kings/mihirabhoja.js', './kings/lakshmibai.js', './kings/vikramanka.js', './kings/vishnuvardhana.js', './kings/musunuri.js', './kings/chhatrasal.js', './kings/bajirao.js', './kings/pushyamitra.js', './kings/yashodharman.js', './kings/dharmapala.js', './kings/mahadji.js', './kings/ranjit.js', './kings/shashanka.js', './kings/kannara.js', './kings/kumaragupta.js', './kings/hemu.js', './kings/durgavati.js', './kings/mansingh.js', './kings/prataparudra.js', './kings/abbakka.js', './kings/chennamma.js', './kings/marthandavarma.js', './kings/rajarajanarendra.js', './kings/pulumavi.js', './kings/chennabhairadevi.js', './kings/kapilendra.js', './kings/mangammal.js', './kings/kulottunga.js', './vedas.js', './bookmarks.js', './vedas/intro.js', './vedas/rig.js', './vedas/yajur.js', './vedas/sama.js', './vedas/atharva.js', './vedas/life.js', './vedas/vedanta.js', './vedas/upanishads.js', './vedas/acharyas.js', './sages/vishvamitra.js', './sages/vasishtha.js', './sages/shukracharya.js', './sages/angiras.js', './sages/agastya.js', './sages/bhrigu.js', './sages/narada.js', './sages/vyasa.js', './sages/valmiki.js', './sages/durvasa.js', './sages/atri.js', './sages/gautama.js', './sages/bharadvaja.js', './sages/markandeya.js', './sages/dadhichi.js', './sages/kapila.js', './sages/jamadagni.js', './sages/yajnavalkya.js', './sages/brihaspati.js', './sages/kashyapa.js', './sages/ashtavakra.js', './sages/rishyashringa.js', './sages/cyavana.js', './sages/uttanka.js', './sages/shuka.js', './sages/kanva.js', './sages/mandavya.js', './sages/pulastya.js', './sages/lomasha.js', './sages/dhaumya.js', './sages/upamanyu.js', './sages/sandipani.js', './sages/kumaras.js', './sages/aruni.js', './sages/jaimini.js', './sages/garga.js', './sages/shandilya.js', './sages/valakhilyas.js', './sages/parashara.js', './sages/mudgala.js', './sages/ribhu.js', './sages/vamadeva.js', './sages/raikva.js', './sages/saubhari.js', './sages/dirghatamas.js', './sages/pippalada.js', './sages/devala.js', './sages/marici.js', './sages/galava.js', './sages/ricika.js', './sages/shamika.js', './sages/matanga.js', './sages/jaratkaru.js', './sages/kandu.js', './sages/jadabharata.js', './sages/shvetaketu.js', './sages/naciketas.js', './sages/trita.js', './sages/satyakama.js', './sages/kaushika.js', './sages/rishabha.js', './sages/gritsamada.js', './sages/shaunaka.js', './sages/dattatreya.js', './sages/vaishampayana.js', './sages/aurva.js', './sages/kakshivan.js', './sages/yavakrita.js', './sages/kardama.js', './sages/naranarayana.js', './sages/vishravas.js', './sages/sharabhanga.js', './hi/hi.js', './hi/files.js', './hi/ui.js', './hi/sages/raikva.js', './hi/vedas/acharyas.js', './hi/vedas/upanishads.js', './hi/vedas/vedanta.js', './hi/vedas/life.js', './hi/vedas/atharva.js', './hi/vedas/sama.js', './hi/vedas/yajur.js', './hi/vedas/rig.js', './hi/vedas/intro.js', './hi/mahabharata/harivamsha.js', './hi/mahabharata/svargarohana.js', './hi/mahabharata/mahaprasthanika.js', './hi/mahabharata/mausala.js', './hi/mahabharata/ashramavasika.js', './hi/mahabharata/ashvamedhika.js', './hi/mahabharata/anushasana.js', './hi/mahabharata/shanti.js', './hi/mahabharata/stri.js', './hi/mahabharata/sauptika.js', './hi/mahabharata/shalya.js', './hi/mahabharata/karna.js', './hi/mahabharata/drona.js', './hi/mahabharata/bhishma.js', './hi/mahabharata/udyoga.js', './hi/mahabharata/virata.js', './hi/stories/kaikeyi-drives-dasharathas-chariot.js', './hi/stories/viduras-night-of-good-advice.js', './hi/stories/kusha-and-the-serpent-princess.js', './hi/stories/abhimanyu-and-uttaras-wedding.js', './hi/stories/rama-asks-bharata-how-he-rules.js', './hi/stories/karna-and-the-sandalwood-door.js', './hi/stories/hanuman-brings-bharata-the-good-news.js', './hi/stories/yudhishthira-asks-elders-blessings.js', './hi/stories/sugriva-leaps-at-ravana.js', './hi/stories/hanuman-and-ahiravana.js', './hi/stories/arjuna-captures-drupada.js', './hi/stories/jayadratha-and-draupadi.js', './hi/stories/bharata-meets-guha.js', './hi/stories/matali-finds-a-bridegroom.js', './hi/stories/rama-gives-hanuman-his-ring.js', './hi/stories/yavakrita-learning-without-study.js', './hi/stories/vedavatis-vow.js', './hi/stories/bhishma-and-his-guru-parashurama.js', './hi/stories/draupadis-advice-to-satyabhama.js', './hi/stories/rama-fights-khara-and-dushana.js', './hi/stories/indra-and-the-loyal-parrot.js', './hi/stories/king-nimi-and-the-blink-of-an-eye.js', './hi/stories/trijatas-dream.js', './hi/stories/mudgala-and-the-handful-of-grain.js', './hi/stories/hanuman-and-lankini.js', './hi/stories/arjuna-and-the-gandharva-chitraratha.js', './hi/stories/vali-and-the-buffalo-demon-dundubhi.js', './hi/stories/rama-and-the-seven-sala-trees.js', './hi/stories/bhima-and-the-demon-kirmira.js', './hi/stories/rama-promises-to-protect-the-sages.js', './hi/stories/agastya-drinks-the-ocean.js', './hi/stories/king-shibi-and-the-dove.js', './hi/stories/arjuna-saves-drona-from-the-crocodile.js', './hi/stories/viradha-the-forest-giant.js', './hi/stories/nahusha-the-serpent.js', './hi/stories/lava-and-kusha-catch-the-royal-horse.js', './hi/stories/ashvatthama-and-the-cup-of-rice-milk.js', './hi/stories/shatrughna-and-the-demon-lavana.js', './hi/stories/subhadra-and-arjuna.js', './hi/stories/ravana-meets-kartavirya-arjuna.js', './hi/stories/maya-builds-the-magic-hall.js', './hi/stories/how-vali-caught-ravana.js', './hi/stories/arjuna-krishna-and-the-khandava-forest.js', './hi/stories/sarama-comforts-sita.js', './hi/stories/karna-at-the-tournament.js', './hi/stories/bharatas-bad-dream.js', './hi/stories/mainaka-the-mountain-who-rose.js', './hi/stories/svayamprabhas-magic-cave.js', './hi/stories/pandu-and-the-deer-sages-curse.js', './hi/stories/sutikshna-waits-for-rama.js', './hi/stories/kaca-and-devayani.js', './hi/stories/anasuya-blesses-sita.js', './hi/stories/shunahshepa-saved-by-vishvamitra.js', './hi/stories/shakuntala-and-brave-little-bharata.js', './hi/stories/trishankus-own-heaven.js', './hi/stories/yayati-and-purus-gift.js', './hi/stories/gandharis-hundred-sons.js', './hi/stories/aruni-the-student-who-became-a-dam.js', './hi/stories/monkeys-raid-the-honey-garden.js', './hi/stories/rishyashringa-brings-the-rain.js', './hi/stories/parikshit-the-baby-saved-by-krishna.js', './hi/stories/arjuna-and-the-five-crocodiles.js', './hi/stories/shishupalas-hundred-mistakes.js', './hi/stories/hanuman-in-the-ashoka-garden.js', './hi/stories/kichaka-and-the-brave-sairandhri.js', './hi/stories/lakshmana-learns-from-ravana.js', './hi/stories/sita-in-valmikis-ashrama.js', './hi/stories/garuda-brings-the-nectar.js', './hi/stories/rama-meets-parashurama.js', './hi/stories/jarasandha-and-bhimas-great-wrestle.js', './hi/stories/the-crow-and-sita-at-chitrakuta.js', './hi/stories/duryodhana-in-the-hall-of-illusions.js', './hi/stories/ashtavakra-wins-the-debate.js', './hi/stories/vishvamitra-becomes-brahmarshi.js', './hi/stories/ganga-and-king-santanu.js', './hi/stories/nala-and-damayanti.js', './hi/stories/mandavi-and-shrutakirti.js', './hi/stories/bhagiratha-brings-down-the-ganga.js', './hi/mahabharata/vana.js', './hi/mahabharata/sabha.js', './hi/mahabharata/adi.js', './hi/ramayana/uttara.js', './hi/ramayana/yuddha.js', './hi/ramayana/sundara.js', './hi/ramayana/kishkindha.js', './hi/ramayana/aranya.js', './hi/ramayana/ayodhya.js', './hi/ramayana/bala.js', './hi/kings/kumbha.js', './hi/kings/shivaji.js', './hi/kings/pratap.js', './hi/kings/sanga.js', './hi/kings/krishnadevaraya.js', './hi/kings/vijayanagara.js', './hi/kings/prithviraj.js', './hi/kings/kakatiya.js', './hi/kings/bhoja.js', './hi/kings/rajendra.js', './hi/kings/rajaraja.js', './hi/kings/lalitaditya.js', './hi/kings/narasimhavarman.js', './hi/kings/pulakeshin.js', './hi/kings/harsha.js', './hi/kings/skandagupta.js', './hi/kings/vikramaditya.js', './hi/kings/samudragupta.js', './hi/kings/kharavela.js', './hi/kings/shatakarni.js', './hi/kings/ashoka.js', './hi/kings/chandragupta.js', './hi/sages/vamadeva.js', './hi/sages/ribhu.js', './hi/sages/mudgala.js', './hi/sages/parashara.js', './hi/sages/valakhilyas.js', './hi/sages/shandilya.js', './hi/sages/garga.js', './hi/sages/jaimini.js', './hi/sages/aruni.js', './hi/sages/kumaras.js', './hi/sages/sandipani.js', './hi/sages/upamanyu.js', './hi/sages/dhaumya.js', './hi/sages/lomasha.js', './hi/sages/pulastya.js', './hi/sages/mandavya.js', './hi/sages/kanva.js', './hi/sages/shuka.js', './hi/sages/uttanka.js', './hi/sages/cyavana.js', './hi/sages/rishyashringa.js', './hi/sages/ashtavakra.js', './hi/sages/kashyapa.js', './hi/sages/angiras.js', './hi/sages/yajnavalkya.js', './hi/sages/jamadagni.js', './hi/sages/kapila.js', './hi/sages/dadhichi.js', './hi/sages/markandeya.js', './hi/sages/bharadvaja.js', './hi/sages/gautama.js', './hi/sages/atri.js', './hi/sages/durvasa.js', './hi/sages/valmiki.js', './hi/sages/vyasa.js', './hi/sages/narada.js', './hi/sages/brihaspati.js', './hi/sages/bhrigu.js', './hi/sages/agastya.js', './hi/sages/shukracharya.js', './hi/sages/vasishtha.js', './hi/sages/vishvamitra.js', './hi/stories/ravana-lifts-mount-kailasa.js', './hi/stories/savitri-and-satyavan.js', './hi/stories/hanuman-finds-sitas-jewels.js', './hi/stories/uttanka-and-the-queens-earrings.js', './hi/stories/sugriva-forgets-his-promise.js', './hi/stories/vidura-born-to-be-wise.js', './hi/stories/bharadvajas-feast-for-bharata.js', './hi/stories/kripa-and-kripi-the-twins.js', './hi/stories/shatananda-welcomes-rama.js', './hi/stories/bhima-and-the-poisoned-sweets.js', './hi/stories/agastyas-gift-of-weapons.js', './hi/stories/drona-and-his-friend-drupada.js', './hi/stories/kabandha-the-headless-giant.js', './hi/stories/satyavati-and-vyasas-birth.js', './hi/stories/babhruvahana-meets-his-father.js', './hi/stories/kausalya-waits-for-rama.js', './hi/stories/hanuman-tests-arjunas-arrow-bridge.js', './hi/stories/ulupi-and-arjunas-journey.js', './hi/stories/ramas-bridge-is-blessed-rameshvaram.js', './hi/stories/ashvatthama-and-the-jewel.js', './hi/stories/sita-is-found-in-the-furrow.js', './hi/stories/sanjaya-who-saw-the-war-from-afar.js', './hi/stories/hanuman-and-surasa.js', './hi/stories/gandharis-blindfold.js', './hi/stories/nala-and-nila-the-floating-stone-engineers.js', './hi/stories/draupadis-endless-sari.js', './hi/stories/jambavan-the-oldest-bear.js', './hi/stories/shakuni-and-the-game-of-dice.js', './hi/stories/taras-wise-words.js', './hi/stories/nakula-the-most-handsome-pandava.js', './hi/stories/mandodaris-advice.js', './hi/stories/sahadeva-the-wise-youngest-brother.js', './hi/stories/urmilas-long-sleep.js', './hi/stories/shikhandis-story.js', './hi/stories/sumitras-blessing-to-lakshmana.js', './hi/stories/krishna-and-sudamas-handful-of-rice.js', './hi/stories/shurpanakha-comes-to-panchavati.js', './hi/stories/yudhishthira-and-the-faithful-dog.js', './hi/stories/hanuman-and-kalanemi.js', './hi/stories/the-mongoose-with-the-golden-side.js', './hi/stories/shravana-kumara-and-dasharatha.js', './hi/stories/ghatotkacha-saves-the-pandavas.js', './hi/stories/how-valmiki-became-a-poet.js', './hi/stories/bhishma-on-the-bed-of-arrows.js', './hi/stories/lava-and-kusha-sing-the-ramayana.js', './hi/stories/abhimanyu-and-the-chakravyuha.js', './hi/stories/hanuman-opens-his-heart.js', './hi/stories/abhimanyu-learns-in-the-womb.js', './hi/stories/ramas-coronation.js', './hi/stories/barbarika-the-boy-with-three-arrows.js', './hi/stories/the-pushpaka-flight-home.js', './hi/stories/krishnas-song-the-gita.js', './hi/stories/sitas-return-and-the-fire.js', './hi/stories/arjuna-chooses-krishna.js', './hi/stories/the-victory-at-lanka.js', './hi/stories/kunti-meets-karna-by-the-river.js', './hi/scripture.js', './hi/stories/ravanas-ten-heads-and-brahmas-boon.js', './hi/stories/viduras-simple-meal-for-krishna.js', './hi/stories/indrajit-the-cloud-warrior.js', './hi/stories/krishna-the-peace-messenger.js', './hi/stories/hanuman-carries-the-mountain.js', './hi/stories/prince-uttaras-brave-ride.js', './hi/stories/angadas-foot-in-ravanas-court.js', './hi/stories/pandavas-in-disguise-at-viratas-court.js', './hi/stories/samudra-shows-the-way.js', './hi/stories/bhima-and-the-saugandhika-flowers.js', './hi/stories/vibhishana-joins-rama.js', './hi/stories/arjuna-and-urvashi.js', './hi/stories/hanuman-sets-lanka-on-fire.js', './hi/stories/arjuna-and-shiva-the-hunter.js', './hi/stories/hanuman-meets-sita.js', './hi/stories/yakshas-questions-at-the-lake.js', './hi/stories/sampati-jatayus-brother.js', './hi/stories/krishna-eats-a-single-leaf.js', './hi/stories/vali-and-sugriva.js', './hi/stories/the-akshaya-patra.js', './hi/stories/rama-meets-hanuman-and-sugriva.js', './hi/stories/draupadi-born-from-the-fire.js', './hi/stories/lakshmanas-line.js', './hi/stories/arjuna-wins-draupadi.js', './hi/stories/the-golden-deer.js', './hi/stories/hidimba-and-ghatotkacha.js', './hi/stories/guha-the-boatman.js', './hi/stories/bhima-and-bakasura.js', './hi/stories/kaikeyis-two-boons.js', './hi/stories/pandavas-escape-the-house-of-lac.js', './hi/stories/ahalya-is-freed.js', './hi/stories/dronas-ring-in-the-well.js', './hi/stories/vishvamitra-and-tataka.js', './hi/stories/how-the-pandavas-were-born.js', './hi/stories/dasharathas-four-sons.js', './hi/stories/karna-and-parashurama.js', './hi/stories/hanuman-and-the-sun.js', './hi/stories/bharata-and-ramas-sandals.js', './hi/stories/kumbhakarna-the-sleeping-giant.js', './hi/stories/jatayu-the-brave-bird.js', './hi/stories/shabaris-berries.js', './hi/stories/rama-breaks-shivas-bow.js', './hi/stories/bhima-meets-hanuman.js', './hi/stories/bhishmas-promise.js', './hi/stories/ganesha-writes-the-mahabharata.js', './hi/stories/ekalavyas-guru-dakshina.js', './hi/stories/karna-gives-away-his-armour.js', './hi/stories/karna-the-son-of-the-sun.js', './hi/stories/hanumans-great-leap.js', './hi/stories/arjuna-and-the-birds-eye.js', './hi/stories/squirrel-and-the-bridge.js', './meanings/gita.js', './meanings/vsn.js', './meanings/gita-simple.js', './meanings/vsn-simple.js', './stories.js', './audio/index.js', './manifest.json', './icons/icon-180.png', './icons/icon-192.png', './icons/icon-512.png', './icons/tile-ramayana.jpg', './icons/tile-mahabharata.jpg', './icons/cover-mahabharata.jpg', './icons/tile-rama.jpg', './icons/tile-nrsimha.jpg', './icons/tile-prarthana.jpg', './icons/tile-kings.jpg', './icons/tile-vedas.jpg', './icons/tile-sages.jpg'];
const FONT_CSS = [
  'https://fonts.googleapis.com/css2?family=Crimson+Text:ital,wght@0,400;0,600;0,700;1,400&display=swap',
  'https://fonts.googleapis.com/css2?family=Noto+Sans+Telugu:wght@400;600&display=swap',
];
const NETWORK_TIMEOUT_MS = 4000;

// Save the font stylesheets and the font files they point to (best effort).
async function cacheFonts(cache) {
  for (const cssUrl of FONT_CSS) {
    try {
      const res = await fetch(cssUrl);
      if (!res.ok) continue;
      const css = await res.clone().text();
      await cache.put(cssUrl, res);
      const files = [...css.matchAll(/url\((https:\/\/fonts\.gstatic\.com\/[^)]+)\)/g)].map(m => m[1]);
      await Promise.all([...new Set(files)].map(u =>
        fetch(u).then(r => r.ok ? cache.put(u, r) : null).catch(() => null)));
    } catch (e) { /* offline or blocked — fonts fall back to the device's own */ }
  }
}

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(SHELL.map(u => new Request(u, { cache: 'reload' })));
    await cacheFonts(cache);
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(n => n !== CACHE).map(n => caches.delete(n)));
    await self.clients.claim();
  })());
});

function isAppPage(request, url) {
  if (url.origin !== self.location.origin) return false;
  if (request.mode === 'navigate') return true;
  const scope = new URL('./', self.location).pathname;
  return url.pathname === scope || url.pathname === scope + 'index.html';
}
// The app's own scripts (e.g. stories.js, updated daily) — also network first
function isAppScript(url) {
  return url.origin === self.location.origin && url.pathname.endsWith('.js') && !url.pathname.endsWith('/sw.js');
}

// Network first, saved copy if the network fails or takes too long.
async function pageFromNetworkFirst(request, key = PAGE) {
  const cache = await caches.open(CACHE);
  const saved = await cache.match(key, { ignoreSearch: true });
  const fromNetwork = fetch(request).then(res => {
    if (res && res.ok) cache.put(key, res.clone());
    return res;
  });
  if (!saved) return fromNetwork;
  const timeout = new Promise(resolve => setTimeout(() => resolve(null), NETWORK_TIMEOUT_MS));
  try {
    const res = await Promise.race([fromNetwork, timeout]);
    if (res && res.ok) return res;
  } catch (e) { /* offline */ }
  fromNetwork.catch(() => {});
  return saved;
}

// Saved copy first; otherwise fetch and save.
async function cacheFirst(request) {
  const cache = await caches.open(CACHE);
  const saved = await cache.match(request, { ignoreVary: true });
  if (saved) return saved;
  const res = await fetch(request);
  if (res && (res.ok || res.type === 'opaque')) cache.put(request, res.clone());
  return res;
}

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;            // update checks (HEAD) go straight to the network
  if (request.cache === 'no-store') return;        // explicit "check for updates" requests
  const url = new URL(request.url);
  if (isAppPage(request, url)) {
    event.respondWith(pageFromNetworkFirst(request));
  } else if (isAppScript(url)) {
    event.respondWith(pageFromNetworkFirst(request, url.origin + url.pathname));
  } else if (url.origin === self.location.origin ||
             url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    event.respondWith(cacheFirst(request).catch(() => Response.error()));
  }
});
