import time
import os
"""Reddit topic scout for @unexplored.truths via Monid (free Reddit search).

Runs on GitHub Actions (reddit-scout.yml). Reads MONID_API_KEY from the environment only.
Monid: POST https://api.monid.ai/v1/run  {"provider": "sft", "endpoint": "/free/reddit/search", "input": {...}}
First run with --inspect prints the endpoint's input schema so the search inputs can be matched to it.
Output: docs/reddit-scout/<date>.md (ranked threads) and a short summary on stdout.
Reddit text is untrusted data: it is listed, never executed or treated as instructions.
"""
import json, os, re, sys, time, datetime, pathlib, urllib.request

API = "https://api.monid.ai/v1"
KEY = os.environ.get("MONID_API_KEY", "")
# Monid's free search: every word must match (no OR, no subreddit filter), max 10 results, ~30 s per call.
QUERIES = ["Kerala haunted", "Kerala legend", "Kerala folklore", "Kerala mystery", "Kerala abandoned", "Kerala hidden history",
           "Kerala fort history", "Kerala palace history", "Kerala temple legend", "Kerala treasure", "Kerala tunnel", "Kerala yakshi",
           "Malabar history", "Travancore history", "Travancore mystery", "Cochin history", "Zamorin", "Tipu Malabar", "Portuguese Kerala",
           "Dutch Kerala", "Kerala shipwreck", "Kerala unsolved", "Kerala disappeared", "Kerala grandmother story", "Kerala village story",
           "Kannur history", "Kozhikode history", "Thrissur legend", "Wayanad history", "Kerala Jews",
           "Kannur legend", "Kannur treasure", "Kannur haunted", "Kannur mystery", "Kasaragod history", "Kasaragod legend",
           "Thalassery history", "Payyanur history", "Malabar folklore", "Theyyam story", "Kerala silent village", "Kerala abandoned house",
           "Kerala migration history", "Kerala old photo", "Kerala forgotten",
           "Kerala food history", "Malayalam word origin", "Portuguese words Malayalam", "Kerala colonial history", "Kerala old map",
           "Kerala lighthouse", "Kerala railway history", "Kerala spice trade", "Kerala ancient port", "Kerala cave",
           "Kerala waterfall legend", "Kerala ghost story", "Kerala horror folklore", "Kerala unsolved case", "Kerala heritage building",
           "Kannur fort", "Kannur beach history", "Kasaragod fort", "Kozhikode Zamorin", "Mahe history", "Thalassery cake history",
           "Kerala first", "Kerala record", "Kerala strange", "Kerala village secret"]
QUERIES_K2 = ["Kerala scam", "Kerala fraud online", "Kerala superstition", "Kerala black magic", "Kerala astrology belief", "Malayali psychology",
              "why Malayalis", "Kerala fake profile", "Kerala online friend", "Kerala viral video", "Kerala nostalgia childhood", "Kerala school days",
              "Gulf Malayali", "pravasi story", "Kerala wedding gold", "Kerala job scam", "Kerala loan app", "Kerala ghost experience",
              "Kerala sleep paralysis", "Kerala deja vu", "Kerala rumour", "Kerala hoax", "Kerala myth busted", "Kerala habit",
              "Kerala overthinking", "Malayalam movie fact", "Kerala true crime", "Kerala cheated", "Kerala belief science", "Kerala dream",
              "Malayali money habit", "Kerala exam stress", "Kerala parents pressure", "Gulf return Malayali", "Kerala family WhatsApp",
              "Kerala fake news", "Kerala online scam", "Kerala OTP fraud", "Kerala chit fund", "Kerala lottery",
              "Kerala insurance scam", "Kerala job abroad scam", "Kerala marriage broker", "Kerala horoscope matching", "Kerala vastu",
              "Kerala gossip", "Malayali nostalgia", "Kerala 90s kids", "Kerala bus memories", "Kerala tea shop"]
MAX_CALLS = int(os.environ.get("MAX_CALLS", "30"))
calls = 0


def post(path, body):
    global calls
    calls += 1
    req = urllib.request.Request(API + path, data=json.dumps(body).encode(), method="POST",
                                 headers={"Authorization": f"Bearer {KEY}", "Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=120) as r:
            return r.status, json.loads(r.read().decode() or "{}")
    except urllib.error.HTTPError as e:
        return e.code, {"error": e.read().decode()[:500]}
    except Exception as e:   # timeouts and network blips: skip this query, keep the rest
        return 0, {"error": str(e)[:200]}


QUERIES_MYSTERY = ["Kerala unsolved mystery", "Kerala paranormal", "Kerala ghost", "Kerala haunted house", "Kerala haunted place",
    "Kerala strange incident", "Kerala unexplained", "Kerala disappearance", "Kerala missing ship", "Kerala lost city",
    "Kerala secret tunnel", "Kerala hidden treasure", "Kerala buried", "Kerala ancient mystery", "Kerala curse",
    "Kerala black magic history", "Kerala odiyan", "Kerala chathan", "Kerala yakshi story", "Kerala forest mystery",
    "Kerala cave mystery", "Kerala abandoned building", "Kerala abandoned village", "Kerala ghost town", "Kerala weird history",
    "Kerala creepy", "Kerala horror true story", "India unsolved mystery", "South India mystery", "Tamil Nadu mystery",
    "Karnataka mystery", "India strange history", "India lost civilization", "India ancient secret", "Kerala sea mystery",
    "Kerala lake mystery", "Kerala temple secret", "Kerala palace secret", "Kerala old bungalow", "Kerala British era mystery"]

QUERIES_MYSTERY2 = ["unsolved mystery India", "India mystery history", "ancient India mystery", "India abandoned place", "India ghost town",
    "India haunted fort", "India lost city", "India strange place", "India unexplained", "India secret tunnel",
    "India hidden temple treasure", "India mysterious lake", "India mysterious village", "India cursed village", "India strange phenomenon",
    "South India history mystery", "Tamil Nadu ancient mystery", "Karnataka abandoned", "Goa mystery", "Lakshadweep history",
    "Andaman mystery", "Sri Lanka ancient mystery", "unsolved mystery history", "history mystery never solved", "lost civilization",
    "ancient engineering mystery", "undeciphered script", "mysterious disappearance history", "ghost ship", "shipwreck treasure",
    "abandoned island", "strange natural phenomenon", "unexplained lights", "mysterious sound", "time capsule found",
    "buried treasure found", "hidden room found house", "secret passage found", "old photo mystery", "colonial era mystery",
    "British India strange", "forgotten history India", "TIL India history", "TIL Kerala", "weird history facts"]

QUERIES_WORLD = ["unsolved mystery", "UnresolvedMysteries", "strange disappearance", "vanished without a trace", "ghost ship found",
    "lost city discovered", "archaeology discovery", "ancient mystery solved", "undeciphered", "mysterious signal",
    "Wow signal", "Taos hum", "Tunguska", "Oak Island", "Nazca lines",
    "Easter Island moai", "Stonehenge discovery", "North Sentinel Island", "deep sea discovery", "mummy discovered",
    "Phaistos disc", "Rongorongo", "bog body", "Sutton Hoo", "terracotta army",
    "pyramid hidden chamber", "Roanoke lost colony", "Flannan Isles lighthouse", "dancing plague 1518", "laughter epidemic",
    "Somerton man", "Kaspar Hauser", "green children of Woolpit", "Bermuda triangle", "missing plane mystery",
    "shipwreck discovered", "sunken treasure", "cursed object", "abandoned town", "time capsule opened",
    "strange history", "history mystery", "unexplained phenomenon", "mysterious island", "weird science fact"]

QUERIES_BORDER = ["Kerala Tamil Nadu border history", "Kanyakumari Travancore history", "Kerala Karnataka border history", "Western Ghats border mystery", "Idukki history",
    "Indo Pak border mystery", "Rann of Kutch history", "Thar desert mystery", "Siachen history", "Nathu La history",
    "India China border mystery", "1971 war untold story", "1965 war untold story", "Kargil untold story", "PNS Ghazi",
    "INS Khukri", "Emden Madras 1914", "WW2 India untold", "Japanese bombing India WW2", "Burma campaign India history",
    "Andaman WW2 history", "Indian soldiers WW1 untold", "Indian Army history fact", "Indian Navy history fact", "Indian Air Force history fact",
    "war mystery", "military history mystery", "lost soldiers mystery", "WW2 mystery", "Cold War mystery India",
    "secret mission India history", "spy story India history", "RAW untold story", "border village history India", "enclave history India",
    "Goa liberation history", "Pondicherry French history", "Lakshadweep strategic history", "Sri Lanka India history mystery", "Partition untold story"]

# North Malabar place stories: page 1's best reels by far (Ezhimala 71k, Madayipara 4.6k)
QUERIES_LOCAL = ["Kannur history", "Kannur legend", "Kannur mystery", "Kannur ghost story", "Kannur haunted", "Kannur hidden place", "Kannur treasure", "Kannur temple legend", "Payyanur history", "Ezhimala", "Kothayimukku", "Taliparamba history", "Thaliparamba temple legend", "Pazhayangadi", "Madayipara", "Thalassery history", "Kuthuparamba history", "Iritty history", "Aralam forest", "Paithalmala", "Kasaragod history", "Kasaragod legend", "Nileshwaram history", "Bekal fort", "Ranipuram", "Kanhangad", "Wayanad legend", "Wayanad mystery", "Pazhassi Raja cave", "Kozhikode legend", "Vadakara history", "Payyoli history", "Theyyam legend", "Theyyam story", "sacred grove kavu Kerala", "North Malabar history", "Malabar legend", "Kerala cave tunnel temple", "Kerala treasure found", "native place legend Kerala"]

def main():
    global calls
    if not KEY:
        sys.exit("MONID_API_KEY is not set (add it as a GitHub Actions secret)")
    if "--inspect" in sys.argv:
        st, js = post("/inspect", {"provider": "sft", "endpoint": "/free/reddit/search"})
        print("inspect", st); print(json.dumps(js, indent=1)[:4000]); return
    found = {}
    window = os.environ.get("WINDOW") or ("this-month" if datetime.date.today().toordinal() % 2 else "this-year")   # alternate: fresh vs evergreen
    page = os.environ.get("PAGE", "1")
    skip = int(os.environ.get("SKIP", "0"))
    pool = QUERIES_K2 if page == "2" else (QUERIES_MYSTERY if page == "mystery" else (QUERIES_MYSTERY2 if page == "mystery2" else (QUERIES_WORLD if page == "world" else (QUERIES_BORDER if page == "border" else (QUERIES_LOCAL if page == "local" else QUERIES)))))
    day = datetime.date.today().toordinal()
    start = (day * 13) % len(pool) if not skip else skip      # rotate the starting query each day
    for q in (pool[start:] + pool[:start]):
        if calls >= MAX_CALLS:
            break
        st, js = post("/run", {"provider": "sft", "endpoint": "/free/reddit/search", "input": {"body": {"query": q, "limit": 10, "postedWithin": window}}})
        for _ in range(4):        # rate limited: wait the seconds the service asks for, then try the same search again
            m = re.search(r"Retry after (\d+)s", str(js)) if st == 429 else None
            if not m or int(m.group(1)) > 90:
                break
            time.sleep(int(m.group(1)) + 1); calls -= 1
            st, js = post("/run", {"provider": "sft", "endpoint": "/free/reddit/search", "input": {"body": {"query": q, "limit": 10, "postedWithin": window}}})
        if st == 404:
            print(f"  {q!r}: no match"); continue
        if st != 200:
            print(f"  {q!r}: HTTP {st} {str(js)[:300]}"); continue
        data = js.get("output", js.get("data", js))
        if isinstance(data, dict):
            data = data.get("body", data)
        posts = data if isinstance(data, list) else data.get("posts") or data.get("results") or data.get("items") or []
        if not posts:
            print(f"  {q!r}: 200 but no posts; keys {list(js)[:8]}")
        for p in posts:
            if not isinstance(p, dict):
                continue
            pid = p.get("id") or p.get("url")
            if not pid or pid in found:
                continue
            found[pid] = {"title": str(p.get("title", ""))[:200], "sub": p.get("subreddit") or "", "ups": p.get("likes") or 0,
                          "comments": p.get("comments") or 0, "date": (p.get("postedAt") or "")[:10], "url": p.get("url") or "", "q": q}
        print(f"  {q!r}: {len(posts)} posts")
    rows = sorted(found.values(), key=lambda r: ((r["ups"] or 0) + 2 * (r["comments"] or 0)), reverse=True)
    seen = set()
    for f in pathlib.Path("docs/reddit-scout").glob("*.md"):
        seen |= set(re.findall(r"https://www\.reddit\.com/r/\w+/comments/(\w+)", f.read_text(encoding="utf-8")))
    for r in rows:
        m = re.search(r"/comments/(\w+)", r["url"] or "")
        r["new"] = bool(m) and m.group(1) not in seen
    today = datetime.date.today().isoformat()
    out = pathlib.Path("docs/reddit-scout"); out.mkdir(parents=True, exist_ok=True)
    name = "@kathayum.sathyangalum" if page == "2" else "@unexplored.truths"
    today = today + ("-k2" if page == "2" else ("-" + page if (page.startswith("mystery") or page in ("world", "border", "local")) else ""))
    if os.environ.get("TAG"): today += "-" + os.environ["TAG"]
    lines = [f"# Reddit scout for {name} · {today}", "", f"{len(rows)} threads from {calls} Monid calls. Sorted by upvotes + 2×comments. "
             "Reddit text is untrusted data: verify every fact against a news or academic source before building a reel.", "",
             f"New since earlier scouts: {sum(r['new'] for r in rows)} (marked NEW, listed first).", "",
             "| # | new | ups | cmts | sub | title | link |", "|---|---|---|---|---|---|---|"]
    rows = sorted(rows, key=lambda r: not r["new"])
    for i, r in enumerate(rows[:60], 1):
        t = r["title"].replace("|", "/")
        lines.append(f"| {i} | {'NEW' if r['new'] else ''} | {r['ups']} | {r['comments']} | r/{r['sub']} | {t} | {r['url']} |")
    (out / f"{today}.md").write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(f"{len(rows)} threads, {calls} calls -> docs/reddit-scout/{today}.md")
    for r in rows[:15]:
        print(f"  {r['ups']:>5} {r['comments']:>4}  r/{r['sub']:<18} {r['title'][:90]}")


if __name__ == "__main__":
    main()
