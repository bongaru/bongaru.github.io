import json,re,random,urllib.request,concurrent.futures
d=json.load(open("mulgyeol/nol.json"))
def upd(x):
    pid=x.get("id")
    if not pid: return x
    try:
        req=urllib.request.Request(f"https://nol.yanolja.com/stay/domestic/{pid}",headers={"User-Agent":"Mozilla/5.0"})
        h=urllib.request.urlopen(req,timeout=25).read().decode("utf-8","ignore")
        m=re.search(r'property="og:image" content="([^"]+)"',h)
        if m: x["img"]=m.group(1)
        p=re.search(r'"priceRange":"숙박 ([0-9][0-9,]*)원부터"',h)
        if p: x["price"]=int(p.group(1).replace(",",""))
        r=re.search(r'"aggregateRating":\{[^}]*"ratingValue":([0-9.]+)[^}]*"reviewCount":([0-9]+)',h)
        if r and float(r.group(1))>0 and int(r.group(2))>0:
            x["rating"]=round(float(r.group(1)),2)
            x["reviews"]=int(r.group(2))
        else:
            x.pop("rating",None)
            x.pop("reviews",None)
    except Exception:
        pass
    return x
items=[x for v in d.values() for x in v]
with concurrent.futures.ThreadPoolExecutor(10) as ex:
    list(ex.map(upd,items))
for k,v in d.items():
    head,tail=v[:1],v[1:]
    random.shuffle(tail)
    d[k]=head+tail
json.dump(d,open("mulgyeol/nol.json","w"),ensure_ascii=False)
print("refreshed",len(items),"with rating",sum(1 for x in items if x.get("rating")))
