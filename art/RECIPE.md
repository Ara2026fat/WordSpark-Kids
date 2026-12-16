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
| ٢٠٢٦-١٢-١٦ | لوح اختبار: تفّاح · موز · فراولة · عنب | ١ | **معتمَد** — الوصفة تعمل |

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
