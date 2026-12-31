/* WordSpark Kids — service worker.
   - App shell (index.html) : network-first, so a new release always arrives; cache is the offline fallback.
   - 3D art (art/app/*.webp) : precached on install, cache-first.
   - Anything else same-origin / fonts : stale-while-revalidate.
   Bump VERSION on every release that changes the art list or the shell. */
const VERSION = 'ws-v34';
const SHELL = ['./', 'index.html', 'manifest.json', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png', 'studio/ar-voice.js?v=1', 'studio/phonics.js?v=5', 'studio/ph-audio.js?v=1', 'studio/wordstudio.js?v=2', 'audio/ar/ar_door.mp3', 'audio/ar/ar_ear.mp3', 'audio/ar/ar_find_start.mp3', 'audio/ar/ar_find_end.mp3', 'audio/ar/ar_say_sound.mp3', 'audio/ar/ar_mic_off.mp3', 'audio/ar/ar_compare_sound.mp3', 'audio/ar/ar_trace.mp3', 'audio/ar/ar_blend.mp3', 'audio/ar/ar_crystal.mp3', 'audio/ar/ar_which.mp3', 'audio/ar/ar_say_word.mp3', 'audio/ar/ar_say_sentence.mp3', 'audio/ar/ar_mic_off_word.mp3', 'audio/ar/ar_compare_teacher.mp3', 'audio/ar/ar_repeat_teacher.mp3', 'audio/ar/ar_done_words.mp3', 'ui/ui2.css?v=4', 'ui/ui2.js?v=4', 'ui/fonts/baloo2-600.woff2', 'ui/fonts/baloo2-700.woff2', 'ui/fonts/baloo2-800.woff2'];
const ART = ['art/app/alien.webp', 'art/app/alligator.webp', 'art/app/ant.webp', 'art/app/apple.webp', 'art/app/astronaut.webp', 'art/app/bag.webp', 'art/app/bakery.webp', 'art/app/banana.webp', 'art/app/bank.webp', 'art/app/basketball.webp', 'art/app/bathtub.webp', 'art/app/beachball.webp', 'art/app/bear.webp', 'art/app/bed.webp', 'art/app/bee.webp', 'art/app/bike.webp', 'art/app/bird.webp', 'art/app/boat.webp', 'art/app/book.webp', 'art/app/bookshelf.webp', 'art/app/box.webp', 'art/app/bread.webp', 'art/app/bus.webp', 'art/app/cap.webp', 'art/app/car.webp', 'art/app/carrot.webp', 'art/app/cat.webp', 'art/app/chair.webp', 'art/app/cheese.webp', 'art/app/cherry.webp', 'art/app/clock.webp', 'art/app/cloud.webp', 'art/app/cold.webp', 'art/app/comet.webp', 'art/app/cow.webp', 'art/app/crab.webp', 'art/app/crayon.webp', 'art/app/dog.webp', 'art/app/dolphin.webp', 'art/app/door.webp', 'art/app/duck.webp', 'art/app/egg.webp', 'art/app/elephant.webp', 'art/app/elk.webp', 'art/app/envelope.webp', 'art/app/farm.webp', 'art/app/fish.webp', 'art/app/fish2.webp', 'art/app/flower.webp', 'art/app/foggy.webp', 'art/app/football.webp', 'art/app/fox.webp', 'art/app/fridge.webp', 'art/app/frog.webp', 'art/app/gift.webp', 'art/app/goat.webp', 'art/app/goggles.webp', 'art/app/grapes.webp', 'art/app/helicopter.webp', 'art/app/horse.webp', 'art/app/hot.webp', 'art/app/house.webp', 'art/app/icecream.webp', 'art/app/icy.webp', 'art/app/igloo.webp', 'art/app/iguana.webp', 'art/app/island-actions.webp', 'art/app/island-alphabet.webp', 'art/app/island-animals.webp', 'art/app/island-autumn.webp', 'art/app/island-body.webp', 'art/app/island-colors.webp', 'art/app/island-family.webp', 'art/app/island-feelings.webp', 'art/app/island-fruits.webp', 'art/app/island-numbers.webp', 'art/app/island-ocean.webp', 'art/app/island-opposites.webp', 'art/app/island-planet-earth.webp', 'art/app/island-planet-jupiter.webp', 'art/app/island-planet-mars.webp', 'art/app/island-planet-mercury.webp', 'art/app/island-planet-neptune.webp', 'art/app/island-planet-pluto.webp', 'art/app/island-planet-saturn.webp', 'art/app/island-planet-uranus.webp', 'art/app/island-planet-venus.webp', 'art/app/island-school.webp', 'art/app/island-shapes.webp', 'art/app/island-spring.webp', 'art/app/island-summer.webp', 'art/app/island-winter.webp', 'art/app/island-words.webp', 'art/app/jacket.webp', 'art/app/jellyfish.webp', 'art/app/juice.webp', 'art/app/kangaroo.webp', 'art/app/key.webp', 'art/app/kite.webp', 'art/app/lamp.webp', 'art/app/leaf.webp', 'art/app/lemon.webp', 'art/app/library.webp', 'art/app/lighthouse.webp', 'art/app/lion.webp', 'art/app/mango.webp', 'art/app/marker.webp', 'art/app/market.webp', 'art/app/meteor.webp', 'art/app/milk.webp', 'art/app/monkey.webp', 'art/app/moon.webp', 'art/app/mosque.webp', 'art/app/mountain.webp', 'art/app/mouse.webp', 'art/app/nest.webp', 'art/app/net.webp', 'art/app/notebook.webp', 'art/app/nut.webp', 'art/app/octopus.webp', 'art/app/onion.webp', 'art/app/orange.webp', 'art/app/otter.webp', 'art/app/panda.webp', 'art/app/park.webp', 'art/app/parrot.webp', 'art/app/peach.webp', 'art/app/pen.webp', 'art/app/pencil.webp', 'art/app/pine.webp', 'art/app/pineapple.webp', 'art/app/plane.webp', 'art/app/planet.webp', 'art/app/potato.webp', 'art/app/rabbit.webp', 'art/app/rainy.webp', 'art/app/restaurant.webp', 'art/app/rice.webp', 'art/app/ring.webp', 'art/app/river.webp', 'art/app/robot.webp', 'art/app/rocket.webp', 'art/app/rope.webp', 'art/app/ruler.webp', 'art/app/salad.webp', 'art/app/satellite.webp', 'art/app/school.webp', 'art/app/scissors.webp', 'art/app/shark.webp', 'art/app/ship.webp', 'art/app/shoe.webp', 'art/app/skate.webp', 'art/app/snake.webp', 'art/app/snowy.webp', 'art/app/socks.webp', 'art/app/sofa.webp', 'art/app/spaceship.webp', 'art/app/star.webp', 'art/app/starfish.webp', 'art/app/store.webp', 'art/app/stormy.webp', 'art/app/stove.webp', 'art/app/strawberry.webp', 'art/app/sunny.webp', 'art/app/supermarket.webp', 'art/app/table.webp', 'art/app/telescope.webp', 'art/app/tennis.webp', 'art/app/tiger.webp', 'art/app/tomato.webp', 'art/app/train.webp', 'art/app/tree.webp', 'art/app/trophy.webp', 'art/app/truck.webp', 'art/app/turtle.webp', 'art/app/tv.webp', 'art/app/ufo.webp', 'art/app/umbrella.webp', 'art/app/van.webp', 'art/app/vase.webp', 'art/app/vegetables.webp', 'art/app/volcano.webp', 'art/app/volleyball.webp', 'art/app/wardrobe.webp', 'art/app/water.webp', 'art/app/watermelon.webp', 'art/app/whale.webp', 'art/app/window.webp', 'art/app/windy.webp', 'art/app/worm.webp', 'art/app/yacht.webp', 'art/app/yarn.webp', 'art/app/yoyo.webp', 'art/app/zebra.webp', 'art/app/zipper.webp', 'art/app/zoo.webp'];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(VERSION);
    await Promise.all(SHELL.map(u => c.add(u).catch(()=>{})));
    // art is best-effort: one failed file must never block the install
    await Promise.all(ART.filter(u => u.includes('/island-')).map(u => c.add(u).catch(()=>{})));
    self.skipWaiting();
  })());
});
self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    for (const k of await caches.keys()) if (k !== VERSION) await caches.delete(k);
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin === location.origin && url.pathname.includes('/audio/')) {
    e.respondWith(audioResponse(req));
    return;
  }
  const isNav = req.mode === 'navigate' || url.pathname.endsWith('/index.html');
  if (isNav) {
    e.respondWith((async () => {
      try {
        const net = await fetch(req);
        const c = await caches.open(VERSION); c.put('index.html', net.clone()).catch(()=>{});
        return net;
      } catch (_) {
        return (await caches.match('index.html')) || (await caches.match('./')) || Response.error();
      }
    })());
    return;
  }
  if (url.pathname.includes('/art/scenes/video/')) return;   // video: let the browser stream it (Range requests, never cached by us)
  if (url.pathname.includes('/art/app/')) {
    e.respondWith((async () => {
      const hit = await caches.match(req); if (hit) return hit;
      const net = await fetch(req);
      if (net && net.ok) { const c = await caches.open(VERSION); c.put(req, net.clone()).catch(()=>{}); }
      return net;
    })());
    return;
  }
  e.respondWith((async () => {
    const c = await caches.open(VERSION);
    const hit = await c.match(req);
    const refresh = fetch(req).then(r => { if (r && (r.ok || r.type === 'opaque')) c.put(req, r.clone()).catch(()=>{}); return r; }).catch(()=>hit);
    return hit || refresh;
  })());
});

/* Recorded voices: cache-first so they work offline. Safari asks media with Range and needs a 206. */
async function audioResponse(req){
  const c = await caches.open(VERSION);
  let full = await c.match(req.url);
  if (!full) {
    const net = await fetch(req.url);
    if (net.status !== 200) return net;
    c.put(req.url, net.clone()).catch(()=>{});
    full = net;
  }
  const m = /bytes=(\d+)-(\d*)/.exec(req.headers.get('range') || '');
  if (!m) return full;
  const buf = await full.arrayBuffer(), start = +m[1], end = m[2] ? Math.min(+m[2], buf.byteLength-1) : buf.byteLength-1;
  return new Response(buf.slice(start, end+1), {status:206, headers:{
    'Content-Type':'audio/mpeg', 'Accept-Ranges':'bytes',
    'Content-Range':'bytes '+start+'-'+end+'/'+buf.byteLength, 'Content-Length':String(end-start+1)}});
}
