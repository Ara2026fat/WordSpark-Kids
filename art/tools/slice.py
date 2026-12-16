#!/usr/bin/env python3
"""
يقطع لوح توليد إلى كائنات مفردة، يعزل الخلفية، ويُطبّع الأحجام.

    python3 art/tools/slice.py art/sheets/fruits-01.png 3 3 apple banana ...

الخلفية تُلتقط من زاوية الصورة، فلا يهمّ لونها — المهمّ أن تكون موحّدة.
ARAFAT ALRAJHI © 2026
"""
import sys, os
from PIL import Image
import numpy as np

SIDE = 512          # الضلع الأطول للكائن بعد التطبيع
PAD  = 0.06         # هامش حول الكائن

def isolate(im):
    a = np.asarray(im.convert('RGB')).astype(np.int16)
    bg = np.median(np.vstack([a[:4].reshape(-1,3), a[-4:].reshape(-1,3),
                              a[:,:4].reshape(-1,3), a[:,-4:].reshape(-1,3)]), axis=0)
    d = np.abs(a-bg).sum(axis=2)
    alpha = np.clip((d-18)/(55-18), 0, 1)        # تدرّج ناعم يحفظ الحواف والظلال
    return Image.fromarray(np.dstack([a.astype(np.uint8), (alpha*255).astype(np.uint8)]), 'RGBA')

def despeckle(img, min_frac=0.05):
    """يُسقط القطع المنفصلة الصغيرة — شظايا يُخرجها النموذج أحياناً.
    الورقة والتاج متّصلان بالجسم فلا يُمسّان؛ ما دون ٥٪ من الجسم يُحذف."""
    try:
        from scipy import ndimage
    except ImportError:
        return img
    a = np.asarray(img).copy()
    m = a[...,3] > 40
    lab, cnt = ndimage.label(m)
    if cnt <= 1:
        return img
    sizes = ndimage.sum(m, lab, range(1, cnt+1))
    keep = np.zeros(cnt+1, bool)
    keep[1:] = sizes >= sizes.max()*min_frac
    dropped = (~keep[1:]).sum()
    if dropped:
        a[...,3] = np.where(keep[lab], a[...,3], 0)
        print(f'      (أُسقطت {dropped} شظيّة)')
    return Image.fromarray(a, 'RGBA')

def main():
    path, cols, rows = sys.argv[1], int(sys.argv[2]), int(sys.argv[3])
    names = sys.argv[4:]
    sheet = isolate(Image.open(path))
    W, H = sheet.size
    out = os.path.join(os.path.dirname(os.path.dirname(path)), 'objects')
    os.makedirs(out, exist_ok=True)
    i = 0
    for r in range(rows):
        for c in range(cols):
            cell = sheet.crop((c*W//cols, r*H//rows, (c+1)*W//cols, (r+1)*H//rows))
            cell = despeckle(cell)
            box = cell.getbbox()
            if not box:
                print(f'  ✗ مربّع فارغ عند {r},{c}'); i += 1; continue
            obj = cell.crop(box)
            s = SIDE / max(obj.size)
            obj = obj.resize((max(1,int(obj.width*s)), max(1,int(obj.height*s))), Image.LANCZOS)
            pad = int(SIDE*PAD)
            canvas = Image.new('RGBA', (SIDE+pad*2, SIDE+pad*2), (0,0,0,0))
            canvas.paste(obj, ((canvas.width-obj.width)//2, (canvas.height-obj.height)//2), obj)
            name = names[i] if i < len(names) else f'item{i+1}'
            canvas.save(os.path.join(out, f'{name}.png'))
            # نسخة التطبيق
            app = os.path.join(os.path.dirname(out), 'app')
            os.makedirs(app, exist_ok=True)
            canvas.resize((256,256), Image.LANCZOS).save(
                os.path.join(app, f'{name}.webp'), 'WEBP', quality=88, method=6)
            print(f'  ✓ {name:14} {obj.size[0]}×{obj.size[1]}')
            i += 1

if __name__ == '__main__':
    main()
