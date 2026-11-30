"""Turn downloaded scripts into JARVIS's film library.

Run from inside the cloned repo:  python ../movies/build.py
1. Picks one copy of each film (the largest file) across all sources.
2. Splits each script into character => dialogue lines with the repo's own
   parser (parse_files.parse), skipping films already parsed.
3. Writes a full-text index, jarvis_movies.db, that the brain searches.

The repo's own dedupe/metadata steps need a TMDb API key, so this replaces
them with a simpler title-based dedupe.
"""
import os
import re
import sqlite3
import sys
from concurrent.futures import ProcessPoolExecutor, as_completed

sys.path.insert(0, os.getcwd())

SRC = os.path.join("scripts", "unprocessed")
OUT = os.path.join("scripts", "parsed")
CLEAN = os.path.join("scripts", "filtered")
DB = "jarvis_movies.db"
DIRS = {k: os.path.join(OUT, k) for k in ("tagged", "dialogue", "charinfo")}


def title_key(name):
    s = name.lower()
    s = re.sub(r"[-_]+", " ", s)
    s = re.sub(r"\b(script|screenplay|transcript|shooting|draft|final|revised)\b", " ", s)
    s = re.sub(r"\(.*?\)|\b(19|20)\d\d\b", " ", s)
    s = re.sub(r"^the\s+|,\s*the$", "", s.strip())
    return re.sub(r"[^a-z0-9]+", "", s)


def pretty(name):
    return re.sub(r"\s+", " ", re.sub(r"[-_]+", " ", name)).strip()


def pick_files():
    best = {}
    for source in sorted(os.listdir(SRC)) if os.path.isdir(SRC) else []:
        d = os.path.join(SRC, source)
        for f in os.listdir(d):
            p = os.path.join(d, f)
            if not f.endswith(".txt") or os.path.getsize(p) < 3000:
                continue
            k = title_key(f[:-4])
            if k and (k not in best or os.path.getsize(p) > os.path.getsize(best[k][0])):
                best[k] = (p, source, pretty(f[:-4]))
    return best


def clean_copy(key, path):
    """The parser crashes on lines that are only whitespace; the repo's own
    clean_files.py step (which needs TMDb metadata) normally removes them.
    Write a tidied copy to scripts/filtered/, where the repo keeps clean scripts."""
    with open(path, encoding="utf-8", errors="ignore") as fh:
        text = fh.read().replace("\r\n", "\n").replace("\r", "\n").replace("\t", "    ")
    lines = [ln.rstrip() for ln in text.split("\n")]
    lines = [ln for ln in lines if not re.fullmatch(r"\(?\d{1,3}\)?\.?", ln.strip())]  # page numbers
    out = os.path.join(CLEAN, key + ".txt")
    with open(out, "w", encoding="utf-8") as fh:
        fh.write("\n".join(lines))
    return out


def parse_one(key, path):
    from parse_files import parse  # the repo's parser
    name = key + ".txt"
    dialogue = os.path.join(DIRS["dialogue"], key + "_dialogue.txt")
    if os.path.exists(dialogue):
        return key, True, ""
    try:
        path = clean_copy(key, path)
        parse(path, OUT, "on", "off", "on", "off",
              key + "_parsed.txt", key + "_dialogue.txt", None, key + "_charinfo.txt")
        return key, True, ""
    except Exception as e:
        return key, False, f"{name}: {e}"


def main():
    for d in [CLEAN, *DIRS.values()]:
        os.makedirs(d, exist_ok=True)
    films = pick_files()
    if not films:
        sys.exit("No scripts downloaded yet. Run the download step first.")
    print(f"{len(films)} unique films. Parsing dialogue…", flush=True)
    ok = 0
    with ProcessPoolExecutor() as pool:
        futs = [pool.submit(parse_one, k, v[0]) for k, v in films.items()]
        for i, f in enumerate(as_completed(futs), 1):
            _, good, err = f.result()
            ok += good
            if err:
                print("  skipped", err[:160], flush=True)
            if i % 100 == 0 or i == len(futs):
                print(f"  parsed {i}/{len(futs)}", flush=True)

    print("Indexing…", flush=True)
    tmp = DB + ".tmp"
    if os.path.exists(tmp):
        os.remove(tmp)
    db = sqlite3.connect(tmp)
    db.executescript("""
        CREATE TABLE movies(id INTEGER PRIMARY KEY, title TEXT, source TEXT, file TEXT, lines INTEGER);
        CREATE TABLE lines(id INTEGER PRIMARY KEY, movie INTEGER, n INTEGER, character TEXT, text TEXT);
        CREATE VIRTUAL TABLE lines_fts USING fts5(text, character, content='lines', content_rowid='id');
    """)
    total = 0
    for mid, (key, (path, source, title)) in enumerate(sorted(films.items()), 1):
        dpath = os.path.join(DIRS["dialogue"], key + "_dialogue.txt")
        if not os.path.exists(dpath):
            continue
        rows = []
        with open(dpath, encoding="utf-8", errors="ignore") as fh:
            for n, line in enumerate(fh):
                if "=>" not in line:
                    continue
                ch, text = line.rstrip("\n").split("=>", 1)
                ch = re.sub(r"\s*\((V\.?O\.?|O\.?S\.?|O\.?C\.?|CONT'?D|CONT|INTO .*?)\)\s*", " ", ch, flags=re.I)
                ch = re.sub(r"\s+", " ", ch).strip(" .:")
                if ch and text.strip():
                    rows.append((mid, n, ch, text.strip()))
        if not rows:
            continue
        db.execute("INSERT INTO movies VALUES(?,?,?,?,?)", (mid, title, source, os.path.basename(path), len(rows)))
        db.executemany("INSERT INTO lines(movie, n, character, text) VALUES(?,?,?,?)", rows)
        total += len(rows)
    db.execute("INSERT INTO lines_fts(lines_fts) VALUES('rebuild')")
    db.execute("CREATE INDEX lines_movie ON lines(movie, n)")
    db.commit()
    movies = db.execute("SELECT COUNT(*) FROM movies").fetchone()[0]
    db.close()
    os.replace(tmp, DB)
    print(f"Film library ready: {movies} films, {total:,} lines of dialogue. "
          f"({len(films) - ok} scripts couldn't be parsed.)", flush=True)


if __name__ == "__main__":
    main()
