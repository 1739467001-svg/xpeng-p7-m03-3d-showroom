#!/usr/bin/env python3
# 从官网接口存档（dev/api/*.json）生成「官方素材包」：
#   assets/official/<车型>/…      官方色卡 / 官方轮毂图 / 官方内饰图 / 官方选装图（已缩放到合理尺寸）
#   src/models/official.js         官方配色、官方内饰主题、官方轮毂、官方选装包、官方版本与价格
# 用法：python3 scripts/build-official.py   （需要 Pillow；素材已生成后无需重复运行）
# 数据来源：小鹏官网商城配置接口存档（dev/api/M03_2026.json、dev/api/P7N.json），版权归小鹏汽车所有。
import json, os, re, sys
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MANIFEST = os.path.join(ROOT, 'dev/official/manifest.json')
SRC = os.path.join(ROOT, 'dev/official/img')
OUT = os.path.join(ROOT, 'assets/official')

# 官方名称 → 项目里的配色 id（第三项：livery=主题套装涂装 / matte=哑光）
COLOR_ID = {
    'm03': {
        '罗兰紫': ('luolan', False, False), '牛油果绿': ('niuyou', False, False), '微月灰': ('weiyue', False, False),
        '暗夜黑': ('anye', False, False), '星云白': ('xingyun', False, False), '星瀚米': ('xinghan', False, False),
        '樱珞粉': ('yingluo', False, False),
        '樱珞粉主题套装': ('yingluo', True, False), '罗兰紫主题套装': ('luolan', True, False), '牛油果绿主题套装': ('niuyou', True, False),
    },
    'p7n': {
        '新月银': ('xinyue', False, False), '哑光新月银': ('xinyue_matte', False, True), '星暮紫': ('xingmu', False, False),
        '星云白': ('xingyun', False, False), '晨曦粉': ('chenxi', False, False), '暮金灰': ('mujin', False, False),
        '星瀚绿': ('xinghan', False, False), '律动黄': ('lvdon', False, False), '微星灰': ('weixing', False, False),
        '星曜骑士套装': ('xingyao', True, False), '暗夜骑士套装': ('anye', True, False),
    },
}
THEME_ID = {
    'm03': {'晨雾灰': 'chenwu', '夜幕灰': 'yemu', '拂晓紫': 'fuxiao', '气宇灰': 'qiyu'},
    'p7n': {'深空灰': 'shenkong', '气宇灰': 'qiyu', '星球紫': 'xingqiu', '引力红': 'yinli', '橙耀灰': 'chengyao',
            '云境灰': 'yunjing', '熔岩灰': 'rongyan'},
}
MAX = {'icon': 256, 'pc': 1100}


def slug(s):
    s = re.sub(r'[^0-9A-Za-z]+', '_', s).strip('_').lower()
    return s or 'x'


def avg_hex(im):
    """色卡是带明暗的球体，取中间亮度区域的平均色作为车漆 / 皮革的代表色。"""
    im = im.convert('RGBA').resize((48, 48))
    px = [p for p in im.getdata() if p[3] > 200]
    if not px:
        return '#808080'
    px.sort(key=lambda p: 0.2126 * p[0] + 0.7152 * p[1] + 0.0722 * p[2])
    mid = px[len(px) // 5: len(px) * 4 // 5] or px
    n = len(mid)
    r = sum(p[0] for p in mid) // n
    g = sum(p[1] for p in mid) // n
    b = sum(p[2] for p in mid) // n
    return '#%02x%02x%02x' % (r, g, b)


def save(src, dst, max_size):
    im = Image.open(src)
    has_alpha = im.mode in ('RGBA', 'LA') and im.getextrema()[-1][0] < 250
    im = im.convert('RGBA' if has_alpha else 'RGB')
    im.thumbnail((max_size, max_size), Image.LANCZOS)
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    if has_alpha:
        dst = os.path.splitext(dst)[0] + '.png'
        im.save(dst, optimize=True)
    else:
        dst = os.path.splitext(dst)[0] + '.jpg'
        im.save(dst, quality=84, optimize=True, progressive=True)
    return os.path.relpath(dst, ROOT).replace(os.sep, '/')


def strip_html(s):
    s = re.sub(r'<br\s*/?>', '\n', s or '')
    s = re.sub(r'<[^>]+>', '', s)
    s = re.sub(r'&nbsp;', ' ', s)
    lines = [l.strip(' -\u3000') for l in s.split('\n')]
    return ' '.join(l for l in lines if l)[:160]


def main():
    items = json.load(open(MANIFEST, encoding='utf-8'))
    # 官方选装说明（richContent）
    desc = {}
    for mid, f in (('m03', 'dev/api/M03_2026.json'), ('p7n', 'dev/api/P7N.json')):
        j = json.load(open(os.path.join(ROOT, f), encoding='utf-8'))
        for gk, groups in j['data']['carSpecGroupVoMap'].items():
            for g in groups:
                for s in g.get('specList') or []:
                    for rc in s.get('richContentList') or []:
                        d = strip_html(rc.get('richContent'))
                        if d and (mid, s['carSpecificationName']) not in desc:
                            desc[(mid, s['carSpecificationName'])] = d

    out = {}
    seen = set()
    for i, it in enumerate(items):
        mid, kind, group, name = it['model'], it['kind'], it['group'], it['name']
        src = os.path.join(SRC, '%03d.%s' % (i, it['url'].rsplit('.', 1)[-1].lower()))
        if not os.path.exists(src):
            continue
        key = (mid, kind, group, name)
        if key in seen:
            continue
        seen.add(key)
        code = slug(it.get('code') or name)
        base = '%s_%s_%s' % (slug(group), code, kind)
        rel = save(src, os.path.join(OUT, mid, base), MAX[kind])
        entry = {'name': name, 'kind': kind, 'image': rel}
        if it.get('price'):
            entry['price'] = it['price']
        if it.get('origin'):
            entry['origin'] = it['origin']
        if kind == 'icon' and group in ('外观', '内饰'):
            entry['hex'] = avg_hex(Image.open(src))
        if (mid, name) in desc:
            entry['desc'] = desc[(mid, name)]
        bucket = {'外观': 'colors', '内饰': 'interiors', '轮毂': 'wheels', '选装': 'options', '智能包': 'options'}[group]
        d = out.setdefault(mid, {'colors': [], 'interiors': [], 'wheels': [], 'options': []})
        if bucket == 'colors':
            cid, livery, matte = COLOR_ID[mid].get(name, (code, False, False))
            entry.update({'id': cid, 'livery': livery, 'matte': matte})
        if bucket == 'interiors':
            entry['id'] = THEME_ID[mid].get(name, code)
        if bucket == 'options':
            entry['group'] = group
        d[bucket].append(entry)

    # 官方在售版本与价格（取每个年款的第一条在售配置）
    for mid, f in (('m03', 'dev/api/M03_2026.json'), ('p7n', 'dev/api/P7N.json')):
        j = json.load(open(os.path.join(ROOT, f), encoding='utf-8'))
        vers = {}
        for ck, lst in j['data']['carInfoVoMap'].items():
            for c in lst:
                nm = c.get('carYearName') or c.get('carVersionName')
                p = (c.get('pricePackage') or {}).get('salePrice')
                if nm and p and nm not in vers:
                    vers[nm] = {'name': nm, 'price': p, 'msrp': (c.get('pricePackage') or {}).get('msrp')}
        out.setdefault(mid, {})['versions'] = sorted(vers.values(), key=lambda v: v['price'])
        out[mid]['source'] = 'https://www.xiaopeng.com/%s.html' % ('m03' if mid == 'm03' else 'p7n')
        out[mid]['api'] = f

    js = ['// 官方素材与官方配置数据（由 scripts/build-official.py 从官网接口存档生成，请勿手改）。',
          '// 图像版权归小鹏汽车所有，仅用于内部演示；价格以官网实时为准。',
          'export const OFFICIAL = ' + json.dumps(out, ensure_ascii=False, indent=2) + ';',
          '']
    dst = os.path.join(ROOT, 'src/models/official.js')
    open(dst, 'w', encoding='utf-8').write('\n'.join(js))
    for mid, d in out.items():
        print(mid, {k: len(v) for k, v in d.items() if isinstance(v, list)})
    print('written', os.path.relpath(dst, ROOT))


if __name__ == '__main__':
    main()
