import json, re, time, urllib.request, concurrent.futures
# Shared weather cache: fetch met.no once for all visitors, commit mulgyeol/weather.json.
# Mapping mirrors Kh() in mulgyeol/app.js so the site can use entries as-is.
REGIONS = {
    "incheon": [37.473, 126.596], "masian": [37.428, 126.417],
    "sihwa": [37.31, 126.61], "daebudo": [37.24, 126.58], "jebudo": [37.17, 126.62],
    "anmyeondo": [36.50, 126.32], "ganghwa": [37.60, 126.46],
    "busan": [35.153, 129.119], "haeundae": [35.159, 129.162],
    "sokcho": [38.19, 128.604], "yeosu": [34.73, 127.745],
    "mokpo": [34.78, 126.38], "jeju": [33.522, 126.538],
    "pangyo": [37.40, 127.10],
}

def entry(i):
    e = i["data"]["instant"]["details"]
    t = i["data"].get("next_1_hours") or {}
    n = (t.get("summary") or {}).get("symbol_code", "")
    r = e.get("cloud_area_fraction", 0)
    # KST wall-clock string, same as Kh(): UTC+9 then ISO slice
    from datetime import datetime, timezone, timedelta
    dt = datetime.fromisoformat(i["time"].replace("Z", "+00:00")) + timedelta(hours=9)
    s = dt.strftime("%Y-%m-%dT%H:%M")
    code = 71 if re.search(r"snow|sleet", n) else 95 if "thunder" in n else \
        61 if "rain" in n else 45 if "fog" in n else \
        3 if r > 85 else 2 if r > 45 else 1 if r > 10 else 0
    out = {
        "time": s,
        "temperature_2m": round(e.get("air_temperature", 0), 1),
        "cloud_cover": r,
        "wind_speed_10m": round(e.get("wind_speed", 0) * 3.6, 1),
        "wind_direction_10m": e.get("wind_from_direction", 0),
        "weather_code": code,
    }
    p = (t.get("details") or {}).get("precipitation_amount")
    if p is not None:
        out["precipitation"] = p
    return out

def fetch(item):
    key, (lat, lon) = item
    req = urllib.request.Request(
        f"https://api.met.no/weatherapi/locationforecast/2.0/compact?lat={lat}&lon={lon}",
        headers={"User-Agent": "mulgyeolmap.com weather cache (bongarus@gmail.com)"})
    with urllib.request.urlopen(req, timeout=25) as resp:
        data = json.load(resp)
    return key, [entry(i) for i in data["properties"]["timeseries"]]

def main():
    try:
        old = json.load(open("mulgyeol/weather.json"))
    except Exception:
        old = {"regions": {}}
    regions = dict(old.get("regions") or {})
    ok = 0
    with concurrent.futures.ThreadPoolExecutor(6) as ex:
        for fut in concurrent.futures.as_completed(
                [ex.submit(fetch, it) for it in REGIONS.items()]):
            try:
                key, entries = fut.result()
                if entries:
                    regions[key] = entries
                    ok += 1
            except Exception as err:
                print("fail", err)
    if ok == 0:
        print("all fetches failed; keeping existing weather.json")
        return
    out = {"updated": int(time.time() * 1000), "regions": regions}
    json.dump(out, open("mulgyeol/weather.json", "w"), ensure_ascii=False,
              separators=(",", ":"))
    print("weather refreshed", ok, "regions")

if __name__ == "__main__":
    main()
