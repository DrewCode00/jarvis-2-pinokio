"""Download movie scripts with the Movie-Script-Database scrapers.

Run from inside the cloned repo:  python ../movies/fetch.py imsdb dailyscript
or `all` for every source. Runs the repo's own per-site scrapers, one thread
per site (its get_scripts.py uses multiprocessing in a way that fails on
macOS and Windows) and adds a network timeout. Re-running only downloads
what is still missing.
"""
import os
import socket
import sys
import threading
import time

# The scrapers call urlopen() with no timeout, so one stalled page would hang
# a whole site forever. With a default timeout it fails, the scraper skips
# that film, and the next run picks it up.
socket.setdefaulttimeout(45)

sys.path.insert(0, os.getcwd())
import sources  # noqa: E402  (the repo's scrapers)

ALL = ["imsdb", "screenplays", "scriptsavant", "dailyscript", "awesomefilm",
       "sfy", "scriptslug", "actorpoint", "scriptpdf"]

wanted = [a for arg in sys.argv[1:] for a in arg.replace(",", " ").split()] or ["imsdb"]
if "all" in wanted:
    wanted = ALL
bad = [w for w in wanted if w not in ALL]
if bad:
    sys.exit(f"Unknown source(s): {', '.join(bad)}. Choose from: {', '.join(ALL)} or all")

os.makedirs(os.path.join("scripts", "temp"), exist_ok=True)
failed = []


def run(name):
    try:
        sources.get_scripts(name)
    except Exception as e:  # one dead site shouldn't stop the others
        failed.append(name)
        print(f"\n[{name}] stopped: {e.__class__.__name__}: {e}", flush=True)


start = time.time()
print(f"Downloading scripts from: {', '.join(wanted)}", flush=True)
threads = [threading.Thread(target=run, args=(n,), daemon=True) for n in wanted]
for t in threads:
    t.start()
for t in threads:
    t.join()

count = sum(len(fs) for _, _, fs in os.walk(os.path.join("scripts", "unprocessed")))
print(f"\nDone in {(time.time() - start) / 60:.1f} min. {count} script files on disk.", flush=True)
if failed:
    print(f"Sources that failed (re-run to retry): {', '.join(failed)}", flush=True)
