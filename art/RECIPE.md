# وصفة توليد فنّ ورد سبارك كيدز

> كل صورة في التطبيق تُولَّد بهذه الوصفة. لا تُولَّد صورة خارجها،
> وإن غُيّرت الوصفة تُسجَّل النسخة الجديدة هنا بتاريخها.

## المرجع الملزم
- **أسلوب التطبيق:** `art/raw/style-ref.png` — ثماني جزر من رسم عرفات المتّجه
- **لوح الأسلوب المعتمَد:** `art/sheets/` (أوّل لوح ناجح يصير المرجع لكل ما بعده)
- **لا يُستعار أسلوب تطبيق أثر** — ريشة واحدة، عالَمان مختلفان

## النموذج
- `nano_banana` عبر Higgsfield
- `aspect_ratio: 1:1` · `use_case: info_ui`
- **١ كريدت للصورة الواحدة** مهما كان عدد الكائنات فيها

## الخطّ الفاصل
| مولَّد (نقطيّ) | مرسوم باليد (متّجه) |
|---|---|
| المفردات · الجزر · الخلفيات · الفصول · الكواكب | الأزرار · الأقفال · الأوسمة · شريط التنقّل · **سبارك** |

سبارك تبقى متّجهة: لها سبعة تعابير تتغيّر حيّةً، ولا يُولَّد ذلك.

## التجميع
| | في اللوح | السبب |
|---|---|---|
| المفردات | **٩** (٣×٣) | ٣٤١ بكسل للكائن — أربعة أضعاف حاجة التطبيق |
| بوّابات الجزر | ٤ | مشاهد فيها عمق، تحتاج مساحة |
| الكواكب | ٤ | تحتاج دقّة علمية |
| الفصول · الخريطة | **١** | مشهد يملأ الشاشة، لا كائن في مربّع |

لا تتجاوز ٩ في اللوح: الخطأ في واحد يُعيد اللوح كلّه، و١٦ تجعل الإعادة أغلى.

## معيار القبول — لا «هل أعجبتني»
صغّر الكائن إلى **٨٠ بكسل** وانظر إليه.
عُرف في نصف ثانية ← مقبول. ذاب أو التبس ← مرفوض مهما كان جميلاً عند ألف بكسل.

الطفل يرى المفردة بين ٥٦ و٨٠ بكسل، لا بحجم ما تراه على الشاشة.

## الفرز قبل الاعتماد
كل صورة تُراجَع بالعين قبل دخولها `objects/`:
- لا آلات موسيقية · لا زينة أعياد · لا صلبان ولا رموز دينية غير إسلامية
- لا لباس غير محتشم · لا خنزير
- لا نصّ ولا حروف ولا أرقام داخل الصورة

المولّدات تُدخل هذه تلقائياً وبلا طلب. **الفرز ليس اختيارياً.**

## القيود الثابتة في كل أمر
- خلفية **موحّدة تماماً** — لونها لا يهمّ (تُقصّ آلياً)؛ المهمّ ألّا يكون فيها تدرّج
- بلا ظلّ على الخلفية — الصحن داخل التطبيق هو الأرض
- `simple silhouettes` · `no busy detail` · `no depth of field` — التفصيل عدوّ القراءة عند ٨٠ بكسل

## الأمر المعتمَد — المفردات
```
A 3x3 grid of nine <CATEGORY> illustrations for a premium
children's English-learning app: <ITEM 1>, <ITEM 2>, ... <ITEM 9>.

Style: polished soft 3D render. Smooth rounded forms with gentle
volume, matte surfaces with a soft satin highlight, warm key light
from the upper left and soft ambient fill. Rich color. Clean and
friendly, not cartoonish, not photorealistic. High-end mobile game
asset quality.

Each subject centered in its own cell, all nine the same visual
size, generous even padding, viewed straight on at a slight
three-quarter angle. Simple silhouettes - the shape must stay
instantly recognizable when shrunk to a thumbnail.

Background: flat warm cream #FFF7EC, completely uniform, no
texture, no gradient, no cast shadow on the background.

No text, no letters, no numbers, no frames, no borders, no busy
detail, no depth of field blur.

Square 1:1, highest resolution available.
```

## المجلّدات
```
raw/      الأصل كما خرج من التوليد — لا يُحذف ولا يُعدَّل
sheets/   الألواح المعتمَدة قبل التقطيع
objects/  مقطوعة ومعزولة الخلفية
app/      webp مضغوطة بحجم التطبيق
```

## السجلّ
| التاريخ | ما وُلّد | كريدت | الحال |
|---|---|---|---|
| ٢٠٢٦-١٢-١٦ | لوح اختبار: تفّاح · موز · فراولة · عنب | ١ | معتمَد — الوصفة تعمل |
| ٢٠٢٦-١٢-١٧ | `fruits-01` — ٩ فواكه | ١ | **معتمَد** |
| ٢٠٢٦-١٢-١٧ | `animals-01` — ٩ حيوانات | ١ | **معتمَد** |
| ٢٠٢٦-١٢-١٧ | `ocean-01` — ٩ كائنات بحرية (مرجع: fruits-01) | ١ | **معتمَد** من أوّل توليد |
| ٢٠٢٦-١٢-١٧ | `transport-01` — ٩ مركبات | ١ | **معتمَد** (بلا Taxi) |
| ٢٠٢٦-١٢-١٧ | `school-01` — ٩ أدوات مدرسية | ١ | **معتمَد** (بلا Chair) |
| ٢٠٢٦-١٢-١٧ | `nature-01` — ٩ عناصر طبيعة | ١ | ٨ معتمَدة · **Sun مرفوضة** (كرة صفراء تلتبس بالكرة) |
| ٢٠٢٦-١٢-١٧ | `food-01` — ٩ أطعمة | ١ | ٨ معتمَدة · **Egg مرفوضة** (العزل أكل لمعة البيضة) |
| ٢٠٢٦-١٢-١٧ | `space-01` — ٩ عناصر فضاء | ١ | ٨ معتمَدة · **Galaxy مرفوضة** (حواف مشوَّشة) |

## ما تعلّمناه من اللوح الأوّل
- **اختبار ٨٠ بكسل:** الأربعة تُقرأ فوراً ✓
- **العزل الآليّ:** ٠٫٧٪ فقط منطقة رمادية — بلا هالة ✓
- **لون الخلفية لا يهمّ** ما دام موحّداً؛ خرج `#FBEDD5` لا `#FFF7EC` ولم يضرّ
- **الأحجام تتفاوت** (١٨–٢٤٪ تغطية) — `slice.py` يُطبّعها
- **صحّح في الأمر:** اطلب المفرد صراحةً (`a single strawberry`)، والموزة **غير مقشورة**

## خطّ الإنتاج
```
توليد لوح (١ كريدت)
  ↓
python3 art/tools/slice.py art/sheets/<اللوح>.png 3 3 <الأسماء...>
  ↓
objects/*.png  (512px معزولة)   +   app/*.webp  (256px · ~12 ك.ب)
```

---
ARAFAT ALRAJHI © 2026


## دروس اللوحين الثاني والثالث

**١ · النموذج يُضيف ظلّ أرض رغم النهي عنه.** الفاكهة بلا ظلّ تقريباً؛ الحيوانات
كلّها بظلال. و`deshadow` في `slice.py` يمسحها ببصمتها: الظلّ تعتيمٌ موحّد
للخلفية (انحراف القنوات ~0.02) والجسم له لونه (~0.13).

**٢ · اللون وحده لا يكفي.** الفرو الفاتح — أذن الأرنب وريش البطّة — يحمل
البصمة نفسها. فالبحث عن الظلّ **في أسفل ٤٥٪ من الخليّة فقط**: الظلّ تحت
الكائن دائماً والأذن فوقه دائماً. وتُطبَّق **على كل خليّة بحدودها هي**،
لا على اللوح كلّه (خطأ وقعتُ فيه أوّلاً: فمُسحت ظلال الصفّ الأخير وحده).

**٣ · الشظايا أكثر في الحيوانات:** ١–٩ شظيّة لكل كائن مقابل ٠–٤ في الفاكهة.
`despeckle` يتكفّل بها.

**٤ · انحراف الأسلوب بين الألواح.** الفاكهة خرجت ناعمة مسطّحة، والحيوانات
أقرب إلى الواقعية بقوام فرو. **العلاج: أرفق اللوح المعتمَد صورةً مرجعية
مع كل توليد لاحق** — لا بالأمر النصّي وحده.

## قيود إضافية للكائنات الحيّة
- جسم كامل · جانبيّ بزاوية ثلاثة أرباع · متّجه يساراً
- بلا ملابس ولا إكسسوار ولا وقوف بشريّ
- بالغ لا صغير · نسب وألوان طبيعية


## درس: الأجسام الفاتحة والشفّافة
البيضة وحواف المجرّة تُفسدها خوارزمية العزل لقُرب لونها من الخلفية. للأجسام الفاتحة جدّاً: خلفية **داكنة** موحّدة في الأمر بدل الكريمية، أو تُرسم SVG.

## Round 3 — weather / places / extras (3 credits)
- weather-01 (navy bg): sunny rainy windy hot cold snowy stormy foggy icy — all pass. `rainy` re-cut by hand (despeckle had removed the raindrops; keep components >150 px).
- places-01 (cream bg): park store library farm market bank bakery kept. Dropped `zoo` (bare arch, ambiguous) and `restaurant` (baked-in "cafe" text). Hospital intentionally skipped.
- extras-01 (navy bg): tiger peach cherry egg ship chair door lamp window — all pass; `egg` kept only its largest component (neighbour sliver removed). Navy bg fixed the pale-egg damage seen earlier.

## Round 4 — sports (1 credit)
- sports-01 (navy bg): football basketball tennis volleyball rope goggles shoe skate trophy — all pass. Boxing left as emoji; trophy unused for now. Cycling reuses `bike`.

## Round 5 — home (1 credit)
- home-01 (navy bg): sofa bed stove bathtub tv wardrobe table fridge bookshelf. The sheet had baked-in soft shadows and neighbour overlap, so objects were re-cut with a custom mask (shadow = darker-than-bg, keep component nearest cell centre). TV bezel recovered by growing neutral-dark pixels only. table/fridge/bookshelf unused yet. Bedroom -> wardrobe (the sleeping-person emoji clashed).

## Round 6 — alphabet vocabulary (7 credits)
Sheets: animalsA-01, animalsB-01, objectsC-01, objectsD-01, foodE-01, miscF-01, placesG-01 (3x2). Prompt adds "objects float with NO shadow of any kind" (home-01 had baked-in shadows).
- Kept 52: ant alligator bird cow frog goat kangaroo snake fox elk iguana mouse otter parrot panda worm zebra bee beachball cap kite key ring socks jacket vase envelope gift pen umbrella box yarn zipper net nest juice milk onion nut leaf icecream vegetables water house robot van volcano yacht ufo yoyo igloo lighthouse zoo restaurant school mosque supermarket.
- Rejected: pizza (pepperoni = pork), airport (crescent on the tower), jar (glass shows the navy bg).
- objectsC had a radial vignette: re-cut with a local background estimate (median-filtered 1/8 downscale). ring/key cut without hole-filling. zoo cut by brightness (stone is lighter than the shadow).
- Letter lessons: 85 of 104 vocab words now have a picture via WS_IMG_WORDS. Left as emoji: Fire Garden Heart Insect Ink Jar King Nose Pizza Queen Question Mark Quilt Quiet Unicorn Up Arrow X-ray Yellow Zero Zigzag.
- Unused so far: school, mosque, supermarket, table, fridge, bookshelf, trophy, beachball.

## Spark mascot trials (3 credits) — NOT used in the app
Reference = crop of the splash screen. All three trials drifted from the real silhouette (five-pointed star instead of the 4-lobed blob), added glow halos, and trial 1 was flat 2D with extra limbs in poses. Decision: keep the existing recolorable SVG Spark (6 aura presets via CSS vars) and animate/extend it in code. Files in art/spark-trials/.

## Release notes
- sw.js: service worker (shell network-first, art precached). Bump VERSION in sw.js whenever art/app changes or the shell changes; regenerate the ART list (ls art/app).

## Round 7 — 3D floating islands (14)
- One island per generation (nano_banana_pro, 2k, 1:1, 2 credits each = 28 total), references: style sheet + first approved island (Alphabet) for a consistent base shape. Navy #1E1A4A background, no shadow, no text, no people, no religious symbols.
- Raw 2048px PNGs: `art/islands/<name>-raw.png`. Cut with `python3 art/tools/cut_island.py art/islands/<n>-raw.png <n>` (add a 3rd arg `nofill` for islands with see-through gaps, e.g. shapes pavilion) → `art/app/island-<n>.webp` (1024px tall, alpha).
- Wired via `ISLAND_IMG` / `islandArtHtml()` / `setHeroIsland()` in index.html; `.world.island-art` CSS. SW bumped to ws-v2 (183 art files).
- Colors and Body were regenerated (4 credits): v1 kept as `art/islands/*-v1-raw.png` (rainbow / face statue); new Color Village has no rainbow (cut with `nofill` for the palette hole), Body Kingdom is a crowned teddy bear before a toy castle.

## Round 8 — Season islands (4)
- summer / spring / autumn / winter: nano_banana_pro 2k, 2 credits each (8 total), same references as round 7. Summer and spring cut with `nofill` (sky visible through palm/branches). Wired through `ISLAND_IMG` keys `season_*`; SW bumped to ws-v3 (187 art files).
- No pumpkins / snowman / Christmas items on purpose. Summer came out without the requested sun (scene still reads as summer).

## Round 9 — Solar system planets (9)
- mercury..pluto: nano_banana_pro 2k 1:1, 2 credits each (18) + 4 to redo Mars and Pluto = 22. First batch used the fruits style sheet as reference and it leaked fruit/bands into 6 of 9 images (Mars and Pluto had them touching the planet and could not be cut). Redo used a clean generated planet (Neptune) as the reference and the prompt says "ONLY this one planet, uniform flat navy". LESSON: use a clean single-object image as the style reference, never a multi-object sheet.
- Cut with `cut_island.py <raw> planet-<n> nofill` (largest component drops stray fruit). Uranus: extra alpha clamp to remove a faint halo around the ring. Old Mars/Pluto raws kept in `art/islands/v1/`.
- Venus redone (2 more credits, total 24): first golden version looked like Jupiter; v1 in art/islands/v1.
- Wired through `ISLAND_IMG` (planet keys) + `.world.island-art.planet-art` (104px). SW ws-v4.

## Round 10 — Journey scenes (sea)
- Short scene after finishing each of the 14 islands (once per island, `STATE.scenesSeen`), triggered at the end of `playIslandCelebration`. `playJourneyScene(pack, idx)` in index.html; packs in `JOURNEY_PACKS` (only `sea` so far — add `sky` for seasons and `space` for planets the same way).
- Mode by connection (`journeyMode`): real video (8 Mixkit clips, free licence, cropped 9:16 540x960, CRF 30, no audio, 0.3-1.7 MB each, 8.1 MB total, `art/scenes/video/`) on a good connection; otherwise layered animation (generated reef background + fish + coral cutouts, 0.74 MB, `art/scenes/reef/`). Video that is not playing after 3.5 s falls back to the animation. Skip button always visible. Videos are NOT cached by the service worker (Range requests); SW ws-v5.
- Source clips (Mixkit, assets.mixkit.co/videos/<id>/<id>-720.mp4): 44868 47402 44978 8542 27693 4133 35659 45404. Layered scene cost 6 credits.
- Demos: `demo/reef.html` (layers) and `demo/reef-video.html` (clip picker).

## Round 11 — Sea backdrop + dev buttons
- `#seaBg` (fixed, z-index -1): turquoise gradient + two drifting SVG wave tiles (CSS transform only, paused when invisible). Opacity follows scroll between the Islands banner and the End-of-Islands banner (`updateSeaBg`), stars fade while it shows. Island ambient decorations now use the 3D sea animals from art/app (whale, dolphin, fish, crab, turtle, jellyfish, starfish, octopus).
- Dev-only bar on the map (only when DEV_MODE): "Finish island" passes the next unfinished island and plays celebration + journey scene; "Reset" clears island passed flags and replays scenes. SW ws-v6.


---
**Raw/source art is no longer in `main`** (it was ~175 MB and never used by the app). It lives on the `art-source` branch:
`art/islands`, `art/raw`, `art/sheets`, `art/objects`, `art/spark-trials`.
To regenerate or re-cut: `git checkout art-source -- art/islands` (etc.), work, then commit only the final `art/app/*.webp` to `main`.

## Round 12 — Season islands on the square base (2026-12-28)
- summer/autumn/winter/spring regenerated (nano_banana_pro 2k, refs: island-alphabet + old season island) so all islands share one square platform base. No cone-shaped bases. Cut with cut_island.py.
