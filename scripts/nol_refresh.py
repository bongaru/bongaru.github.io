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
        p=re.search(r"([0-9][0-9,]*)원",h)
        if p: x["price"]=p.group(1)+"원"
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
print("refreshed",len(items))
