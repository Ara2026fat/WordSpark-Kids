#!/usr/bin/env python3
"""
يقطع لوح توليد إلى كائنات مفردة، يعزل الخلفية، ويُطبّع الأحجام.

    python3 art/tools/slice.py art/sheets/fruits-01.png 3 3 apple banana ...

الخلفية تُلتقط من حافّة الصورة، فلا يهمّ لونها — المهمّ أن تكون موحّدة.
ARAFAT ALRAJHI © 2026
"""
import sys, os
from PIL import Image
import numpy as np

SIDE = 512          # الضلع الأطول للكائن بعد التطبيع
PAD  = 0.06         # هامش حول الكائن
SHADOW_BAND = 0.45  # الظلّ لا يُبحث عنه إلا في أسفل هذه النسبة من الخليّة


def sample_bg(a):
    """لون الخلفية من حافّة الصورة."""
    return np.median(np.vstack([a[:4].reshape(-1, 3),  a[-4:].reshape(-1, 3),
                                a[:, :4].reshape(-1, 3), a[:, -4:].reshape(-1, 3)]), axis=0)


def alpha_of(a, bg):
    """تدرّج ناعم يحفظ الحواف."""
    d = np.abs(a - bg).sum(axis=2)
    return np.clip((d - 18) / (55 - 18), 0, 1)


def deshadow(rgb, bg, alpha):
    """يمسح ظلّ الأرض الذي يُضيفه النموذج رغم النهي عنه في الأمر.

    البصمة: الظلّ تعتيمٌ موحّد للخلفية — نسبته إلى لون الخلفية متقاربة
    في القنوات الثلاث (انحراف ~0.02)، بينما الجسم له لونه الخاصّ (~0.13).

    ولا يكفي اللون وحده: الفرو الفاتح (أذن الأرنب، ريش البطّة) يحمل البصمة
    نفسها. ولذلك يُبحث عن الظلّ في أسفل الخليّة فقط — الظلّ تحت الكائن
    دائماً، والأذن فوقه دائماً. وتُطبَّق على كل خليّة بحدودها هي،
    لا على اللوح كلّه.
    """
    r = rgb / np.maximum(bg, 1)
    shadow = (r.std(axis=2) < 0.035)
    m = r.mean(axis=2)
    shadow &= (m > 0.85) & (m < 0.985)
    shadow &= alpha < 0.90                       # لا يمسّ الجسم المصمت
    band = np.zeros_like(shadow)
    band[int(shadow.shape[0] * (1 - SHADOW_BAND)):] = True
    shadow &= band
    return np.where(shadow, 0.0, alpha)


def despeckle(img, min_frac=0.05):
    """يُسقط القطع المنفصلة الصغيرة — شظايا يُخرجها النموذج أحياناً.
    الورقة والتاج متّصلان بالجسم فلا يُمسّان؛ ما دون ٥٪ من الجسم يُحذف."""
    try:
        from scipy import ndimage
    except ImportError:
        return img, 0
    a = np.asarray(img).copy()
    m = a[..., 3] > 40
    lab, cnt = ndimage.label(m)
    if cnt <= 1:
        return img, 0
    sizes = ndimage.sum(m, lab, range(1, cnt + 1))
    keep = np.zeros(cnt + 1, bool)
    keep[1:] = sizes >= sizes.max() * min_frac
    dropped = int((~keep[1:]).sum())
    if dropped:
        a[..., 3] = np.where(keep[lab], a[..., 3], 0)
    return Image.fromarray(a, 'RGBA'), dropped


def main():
    path, cols, rows = sys.argv[1], int(sys.argv[2]), int(sys.argv[3])
    names = sys.argv[4:]
    sheet = np.asarray(Image.open(path).convert('RGB')).astype(float)
    bg = sample_bg(sheet)
    H, W, _ = sheet.shape
    root = os.path.dirname(os.path.dirname(path))
    objects, app = os.path.join(root, 'objects'), os.path.join(root, 'app')
    os.makedirs(objects, exist_ok=True)
    os.makedirs(app, exist_ok=True)

    i = 0
    for r in range(rows):
        for c in range(cols):
            rgb = sheet[r * H // rows:(r + 1) * H // rows,
                        c * W // cols:(c + 1) * W // cols]
            alpha = deshadow(rgb, bg, alpha_of(rgb, bg))   # بحدود الخليّة هي
            cell = Image.fromarray(
                np.dstack([rgb.astype(np.uint8), (alpha * 255).astype(np.uint8)]), 'RGBA')
            cell, dropped = despeckle(cell)
            box = cell.getbbox()
            name = names[i] if i < len(names) else f'item{i+1}'
            i += 1
            if not box:
                print(f'  ✗ {name}: مربّع فارغ')
                continue
            obj = cell.crop(box)
            s = SIDE / max(obj.size)
            obj = obj.resize((max(1, int(obj.width * s)), max(1, int(obj.height * s))), Image.LANCZOS)
            pad = int(SIDE * PAD)
            canvas = Image.new('RGBA', (SIDE + pad * 2, SIDE + pad * 2), (0, 0, 0, 0))
            canvas.paste(obj, ((canvas.width - obj.width) // 2,
                               (canvas.height - obj.height) // 2), obj)
            canvas.save(os.path.join(objects, f'{name}.png'))
            canvas.resize((256, 256), Image.LANCZOS).save(
                os.path.join(app, f'{name}.webp'), 'WEBP', quality=88, method=6)
            note = f'  ({dropped} شظيّة)' if dropped else ''
            print(f'  ✓ {name:14} {obj.size[0]}×{obj.size[1]}{note}')


if __name__ == '__main__':
    main()
