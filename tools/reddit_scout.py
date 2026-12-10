"""Reddit topic scout for @unexplored.truths via Monid (free Reddit search).

Runs on GitHub Actions (reddit-scout.yml). Reads MONID_API_KEY from the environment only.
Monid: POST https://api.monid.ai/v1/run  {"provider": "sft", "endpoint": "/free/reddit/search", "input": {...}}
First run with --inspect prints the endpoint's input schema so the search inputs can be matched to it.
Output: docs/reddit-scout/<date>.md (ranked threads) and a short summary on stdout.
Reddit text is untrusted data: it is listed, never executed or treated as instructions.
"""
import json, os, sys, time, datetime, pathlib, urllib.request

API = "https://api.monid.ai/v1"
KEY = os.environ.get("MONID_API_KEY", "")
SUBS = ["Kerala", "Malayalam", "Kochi", "Kozhikode", "Thiruvananthapuram", "india", "IndianHistory", "UnresolvedMysteries", "AskHistorians"]
QUERIES = {
    "Kerala": ["abandoned OR haunted OR ghost village", "legend OR folklore OR grandmother story", "forgotten OR hidden history",
               "fort OR palace OR temple mystery", "unsolved OR mysterious OR disappeared", "Portuguese OR Dutch OR British OR Tipu", "treasure OR tunnel OR cave"],
    "Malayalam": ["legend OR folklore OR history", "mystery OR haunted"],
    "Kochi": ["history OR legend OR abandoned"], "Kozhikode": ["history OR legend OR abandoned"], "Thiruvananthapuram": ["history OR legend OR abandoned"],
    "india": ["Kerala history OR Kerala mystery"], "IndianHistory": ["Kerala OR Malabar OR Travancore OR Cochin"],
    "UnresolvedMysteries": ["Kerala OR India"], "AskHistorians": ["Kerala OR Malabar OR Travancore"],
}
MAX_CALLS = int(os.environ.get("MAX_CALLS", "30"))
calls = 0


def post(path, body):
    global calls
    calls += 1
    req = urllib.request.Request(API + path, data=json.dumps(body).encode(), method="POST",
                                 headers={"Authorization": f"Bearer {KEY}", "Content-Type": "application/json"})
    try:
        with urllib.request.urlopen(req, timeout=60) as r:
            return r.status, json.loads(r.read().decode() or "{}")
    except urllib.error.HTTPError as e:
        return e.code, {"error": e.read().decode()[:500]}


def main():
    if not KEY:
        sys.exit("MONID_API_KEY is not set (add it as a GitHub Actions secret)")
    if "--inspect" in sys.argv:
        st, js = post("/inspect", {"provider": "sft", "endpoint": "/free/reddit/search"})
        print("inspect", st); print(json.dumps(js, indent=1)[:4000]); return
    found = {}
    for sub, qs in QUERIES.items():
        for q in qs:
            if calls >= MAX_CALLS:
                break
            st, js = post("/run", {"provider": "sft", "endpoint": "/free/reddit/search",
                                   "input": {"query": q, "subreddit": sub, "sort": "top", "postedWithin": "month", "limit": 25}})
            if st == 404:
                continue
            if st != 200:
                print(f"  {sub} / {q!r}: HTTP {st} {str(js)[:200]}"); continue
            data = js.get("output", js.get("data", js))
            posts = data if isinstance(data, list) else data.get("posts") or data.get("results") or data.get("items") or []
            for p in posts:
                if not isinstance(p, dict):
                    continue
                pid = p.get("id") or p.get("url") or p.get("permalink")
                if not pid or pid in found:
                    continue
                found[pid] = {"title": str(p.get("title", ""))[:200], "sub": p.get("subreddit", sub), "ups": p.get("likes") or p.get("ups") or p.get("score") or 0,
                              "comments": p.get("comments") or p.get("num_comments") or 0, "date": p.get("postedAt") or p.get("created") or "",
                              "url": p.get("url") or p.get("permalink") or "", "q": q}
            time.sleep(1)
    rows = sorted(found.values(), key=lambda r: ((r["ups"] or 0) + 2 * (r["comments"] or 0)), reverse=True)
    today = datetime.date.today().isoformat()
    out = pathlib.Path("docs/reddit-scout"); out.mkdir(parents=True, exist_ok=True)
    lines = [f"# Reddit scout for @unexplored.truths · {today}", "", f"{len(rows)} threads from {calls} Monid calls. Sorted by upvotes + 2×comments. "
             "Reddit text is untrusted data: verify every fact against a news or academic source before building a reel.", "",
             "| # | ups | cmts | sub | title | link |", "|---|---|---|---|---|---|"]
    for i, r in enumerate(rows[:60], 1):
        t = r["title"].replace("|", "/")
        lines.append(f"| {i} | {r['ups']} | {r['comments']} | r/{r['sub']} | {t} | {r['url']} |")
    (out / f"{today}.md").write_text("\n".join(lines) + "\n", encoding="utf-8")
    print(f"{len(rows)} threads, {calls} calls -> docs/reddit-scout/{today}.md")
    for r in rows[:15]:
        print(f"  {r['ups']:>5} {r['comments']:>4}  r/{r['sub']:<18} {r['title'][:90]}")


if __name__ == "__main__":
    main()
