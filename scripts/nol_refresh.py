"""Weekly NOL stay-card refresh with 7-day lowest price.

Runs Mondays 10:00 KST via GitHub Actions (nol-refresh.yml).
For each stay in mulgyeol/nol.json:
  - price = lowest 1-night price over the next 7 check-in dates
    (today .. today+6, KST), via ?checkInDate=&checkOutDate= on the
    product page; priceDate records which check-in date was cheapest.
  - img / rating / reviews from the first (today) page fetch.
  - url (nolmate revenue link) is never touched.
Any fetch failure keeps the previous values for that field/stay.
Only the head of each dated page is read (priceRange sits ~31k chars in),
so 7 dates cost far less than 7 full page downloads.
"""
import concurrent.futures
import datetime
import gzip
import json
import random
import re
import sys
import urllib.request

KST = datetime.timezone(datetime.timedelta(hours=9))
HEAD_CHARS = 70000          # priceRange + aggregateRating live in the head
FULL_CHARS = 450000         # og:image can sit ~300k chars in
UA = {"User-Agent": "Mozilla/5.0", "Accept-Encoding": "gzip"}


def fetch(url, limit_chars):
    req = urllib.request.Request(url, headers=UA)
    with urllib.request.urlopen(req, timeout=25) as r:
        stream = gzip.GzipFile(fileobj=r) if r.headers.get("Content-Encoding") == "gzip" else r
        return stream.read(limit_chars * 3)[: limit_chars * 3].decode("utf-8", "ignore")


def page_price(html):
    # head copy is escaped flight data: \"priceRange\":\"숙박 ...원부터\"
    m = re.search(r'priceRange.{0,60}?숙박 ([0-9][0-9,]*)원부터', html)
    return int(m.group(1).replace(",", "")) if m else None


def upd(x, dates):
    pid = x.get("id")
    if not pid:
        return x
    base = f"https://nol.yanolja.com/stay/domestic/{pid}"
    prices = {}
    for i, d in enumerate(dates):
        url = f"{base}?checkInDate={d}&checkOutDate={d + datetime.timedelta(days=1)}"
        try:
            html = fetch(url, FULL_CHARS if i == 0 else HEAD_CHARS)
        except Exception:
            continue
        p = page_price(html)
        if p:
            prices[d] = p
        if i == 0:
            m = re.search(r'property="og:image" content="([^"]+)"', html)
            if m:
                x["img"] = m.group(1)
            r = re.search(r'aggregateRating\\?":\{[^}]*ratingValue\\?":([0-9.]+)[^}]*reviewCount\\?":([0-9]+)', html)
            if r and float(r.group(1)) > 0 and int(r.group(2)) > 0:
                x["rating"] = round(float(r.group(1)), 2)
                x["reviews"] = int(r.group(2))
            else:
                x.pop("rating", None)
                x.pop("reviews", None)
    if prices:
        best = min(prices, key=prices.get)
        x["price"] = prices[best]
        x["priceDate"] = best.isoformat()
    return x


def main():
    only = sys.argv[1:] or None  # optional region keys, for manual testing
    d = json.load(open("mulgyeol/nol.json"))
    today = datetime.datetime.now(KST).date()
    dates = [today + datetime.timedelta(days=i) for i in range(7)]
    items = [x for k, v in d.items() if not only or k in only for x in v]
    with concurrent.futures.ThreadPoolExecutor(8) as ex:
        list(ex.map(lambda x: upd(x, dates), items))
    for k, v in d.items():
        head, tail = v[:1], v[1:]
        random.shuffle(tail)
        d[k] = head + tail
    json.dump(d, open("mulgyeol/nol.json", "w"), ensure_ascii=False)
    print("refreshed", len(items),
          "with rating", sum(1 for x in items if x.get("rating")),
          "with priceDate", sum(1 for x in items if x.get("priceDate")),
          "window", dates[0], "..", dates[-1])


if __name__ == "__main__":
    main()
