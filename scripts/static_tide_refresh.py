#!/usr/bin/env python3
"""Fill static weekly tide rows so crawlers/AI without JS can read times.

Updates mulgyeol/index.html (Incheon) and mulgyeol/<region>/index.html:
<span id="weekDate"> and <tbody id="weekRows"> for today (KST) + 6 days,
using the same data files and sunrise formula as mulgyeol/app.js.
"""
import json, math, re, sys
from datetime import date, datetime, timedelta, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
COORDS = {
    "incheon": (37.473, 126.596), "masian": (37.428, 126.417),
    "sihwa": (37.31, 126.61), "daebudo": (37.24, 126.58), "jebudo": (37.17, 126.62),
    "anmyeondo": (36.50, 126.32), "ganghwa": (37.60, 126.46),
    "busan": (35.153, 129.119), "haeundae": (35.159, 129.162),
    "sokcho": (38.19, 128.604), "yeosu": (34.73, 127.745),
    "mokpo": (34.78, 126.38), "jeju": (33.522, 126.538),
}
WEEKDAY = "월화수목금토일"  # date.weekday(): Mon=0
NAMES = {
    "incheon": "인천 월미도", "masian": "인천 마시안", "sihwa": "안산 시화방조제",
    "daebudo": "안산 대부도", "jebudo": "화성 제부도", "anmyeondo": "태안 안면도",
    "ganghwa": "강화 동막", "busan": "부산 광안리", "haeundae": "부산 해운대",
    "sokcho": "속초", "yeosu": "여수", "mokpo": "목포", "jeju": "제주",
}

def hhmm(m):
    m %= 1440
    return f"{m//60:02d}:{m%60:02d}"

def sun(d, lat, lon):
    # Same approximation as app.js Ma()
    year_start = date(d.year, 1, 1)
    frac = 2 * math.pi * (d - year_start).days / ((date(d.year + 1, 1, 1) - year_start).days)
    s = math.pi / 180
    eqtime = 229.18 * (0.000075 + 0.001868 * math.cos(frac) - 0.032077 * math.sin(frac)
                       - 0.014615 * math.cos(2 * frac) - 0.040849 * math.sin(2 * frac))
    decl = (0.006918 - 0.399912 * math.cos(frac) + 0.070257 * math.sin(frac)
            - 0.006758 * math.cos(2 * frac) + 0.000907 * math.sin(2 * frac)
            - 0.002697 * math.cos(3 * frac) + 0.00148 * math.sin(3 * frac))
    ha = 4 * math.acos(math.cos(90.833 * s) / (math.cos(lat * s) * math.cos(decl))
                       - math.tan(lat * s) * math.tan(decl)) / s
    noon = 1260 - 4 * lon - eqtime  # KST meridian 135E = 1260 min offset basis in app.js
    return round(noon - ha), round(noon + ha)

def rows(region, start):
    station = "daebudo" if region == "sihwa" else region  # Both use the Ansan station.
    data = json.loads((ROOT / "mulgyeol/data" / f"{station}.json").read_text())
    out = []
    for i in range(7):
        d = start + timedelta(days=i)
        key = d.isoformat()
        events = (data.get(key) or [None])[0]
        if not events:
            continue
        def cell(kind):
            btns = "".join(
                f'<button data-date="{key}" data-minute="{m}">{hhmm(m)} <small>{h}cm</small></button>'
                for m, h, k in events if k == kind)
            return btns or "—"
        rise, set_ = sun(d, *COORDS[region])
        out.append(
            f'<tr><th scope="row">{d.month:02d}/{d.day:02d} <small>{WEEKDAY[d.weekday()]}</small></th>'
            f'<td>{cell(0)}</td><td>{cell(1)}</td><td>{hhmm(rise)}<br>{hhmm(set_)}</td></tr>')
    return "".join(out)

def summary(region, start):
    """One plain-text sentence with today's low/high tide for crawlers."""
    station = "daebudo" if region == "sihwa" else region
    data = json.loads((ROOT / "mulgyeol/data" / f"{station}.json").read_text())
    events = (data.get(start.isoformat()) or [None])[0]
    if not events:
        raise SystemExit(f"{region}: no tide events for {start}")
    def part(kind, label):
        items = [f"{hhmm(m)}({h}cm)" for m, h, k in events if k == kind]
        return f"{label} " + (", ".join(items) if items else "없음")
    return (f"{start.year}년 {start.month}월 {start.day}일 {NAMES[region]} 물때: "
            f"{part(0, '간조')} · {part(1, '만조')}")

def refresh_sitemap(start):
    path = ROOT / "sitemap.xml"
    if not path.exists():
        return
    xml = path.read_text()
    def repl(m):
        loc = m.group(1)
        if "/mulgyeol/" in loc or loc.endswith("/mulgyeol") :
            return f"<url><loc>{loc}</loc><lastmod>{start.isoformat()}</lastmod></url>"
        return m.group(0)
    new = re.sub(r"<url><loc>([^<]+)</loc>(?:<lastmod>[^<]*</lastmod>)?</url>", repl, xml)
    if new != xml:
        path.write_text(new)

def main():
    start = datetime.now(timezone(timedelta(hours=9))).date()
    if len(sys.argv) > 1:
        start = date.fromisoformat(sys.argv[1])
    pages = {"incheon": [ROOT / "mulgyeol/index.html", ROOT / "mulgyeol/incheon/index.html"]}
    for region in COORDS:
        if region != "incheon":
            pages[region] = [ROOT / "mulgyeol" / region / "index.html"]
    changed = []
    for region, paths in pages.items():
        body = rows(region, start)
        if body.count("<tr>") != 7:
            raise SystemExit(f"{region}: expected 7 rows, got {body.count('<tr>')}")
        for path in paths:
            html = path.read_text()
            new = re.sub(r'(<span id="weekDate">)[^<]*(</span>)',
                         rf'\g<1>{start.isoformat()}\g<2>', html)
            new, n = re.subn(r'(<tbody id="weekRows">).*?(</tbody>)',
                             lambda m: m.group(1) + body + m.group(2), new, flags=re.S)
            if n != 1:
                raise SystemExit(f"{path}: weekRows tbody not found")
            text = summary(region, start)
            if 'id="tideSummary"' in new:
                new = re.sub(r'(<p class="tideSummary" id="tideSummary">)[^<]*(</p>)',
                             rf'\g<1>{text}\g<2>', new)
            else:
                new, n = re.subn(r'(<p class="reference">.*?</p>)',
                                 rf'\g<1><p class="tideSummary" id="tideSummary">{text}</p>',
                                 new, count=1, flags=re.S)
                if n != 1:
                    raise SystemExit(f"{path}: reference paragraph not found")
            if new != html:
                path.write_text(new)
                changed.append(str(path.relative_to(ROOT)))
    refresh_sitemap(start)
    print(f"static tide rows from {start}: {len(changed)} files updated")
    for c in changed:
        print(" ", c)

if __name__ == "__main__":
    main()
