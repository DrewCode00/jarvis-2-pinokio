# JARVIS (Pinokio launcher)
[![Install with Pinokio](https://badges.pinokio.co/install.svg)](https://pinokio.co/resolve?url=https://github.com/DrewCode00/jarvis-2-pinokio)


1-click launcher for [JARVIS](https://github.com/DrewCode00/jarvis-2): a voice-driven personal assistant with a Claude-powered, tool-calling brain.

- **Brain server**: the agent loop, SQLite memory and a scheduler for proactive messages such as the 07:30 morning brief. It's a FastAPI websocket server.
- **HUD**: the web interface the brain serves. It has a live view of JARVIS's reasoning, memory, schedule and abilities, two visual themes, and two ways to talk.
- **Voice client**: listens for the "hey jarvis" wake word, transcribes your speech with faster-whisper, sends it to the brain, and speaks the reply with pyttsx3.

> The app repository is currently **private**. Installing it requires a GitHub login that has access to it (`gh auth login`).

## How to use

1. **Install**: clones the app into `app/`, creates a Python venv, installs the requirements, and downloads the wake-word models.
2. **Start**: on first run Pinokio asks for your **Anthropic API key**, the **model** to use and your **Jev API key** (for the Decisions region, see below), and stores them in `ENVIRONMENT` (edit them later in the *Configure* tab). It then starts the brain server on a free local port.
3. Once the brain is running, the menu shows:
   - **Open JARVIS** (opens automatically): the HUD, described below.
   - **Chat (text)**: type to JARVIS in a terminal. This is the quickest way to check that the brain and its tools work.
   - **Talk (voice)**: say "hey jarvis", then speak. The first run downloads the Whisper model. macOS will ask for microphone permission.
   - **Brain Server**: the server's terminal and logs.
4. **Update**: pulls the latest launcher and app code.
5. **Reset**: deletes `app/` (code, venv and the `jarvis.db` memory) plus `r-env/`, `llm-env/`, `llm/` and `last30days/` (the optional installs) so you can reinstall from scratch.

## The brain: 93 abilities in 19 regions

Every ability is a working tool, grouped by the brain region it belongs to:

| Region | Abilities |
|---|---|
| **Senses** (10) | `watch_video` (frames + transcript of a file or YouTube link, answered by Claude), `last30days` (what people said this month on Reddit, Hacker News, Polymarket, GitHub and YouTube), current time, look at your screen (macOS, needs Screen Recording permission), read a web page, search the web, check the weather, where am I, read the clipboard, sense the computer's battery/disk/load |
| **Memory** (8) | remember, recall, list and forget facts, search memory, search past conversations, write and read a dated journal |
| **Reasoning** (4) | exact calculation, date maths, step-by-step thinking shown on the HUD, weighing options against weighted criteria |
| **Language** (4) | dictionary definitions, synonyms/antonyms/rhymes/"a word that means…", `list_voices` and `set_voice` (Voicebox voices, including ones you clone) |
| **Emotion** (3) | notice and log your mood, look back at your mood history, JARVIS's own mood (shown on the HUD, colours how it speaks) |
| **Planning** (9) | add/list/complete tasks, set and cancel spoken reminders (they survive restarts), list scheduled jobs, set/update/list goals with progress |
| **Social** (3) | remember people in your life (relationship, notes, birthday), recall a person, list everyone with upcoming birthdays |
| **Creativity** (3) | save ideas with tags, browse ideas, pick at random / flip a coin / roll dice |
| **Learning** (3) | learn a lesson (it's added to JARVIS's instructions for every future reply), list lessons, unlearn one |
| **Self-awareness** (6) | reflect on itself (abilities, memory, mood, uptime), put a panel on the HUD, `self_check` (a full self-diagnosis: which brain it's thinking with and why, key, offline fallback, memory, voice, installs, disk, CPU, which abilities failed since it woke), `inspect_own_code` (reads its own source to explain how it works), `replicate_self` and `list_replicas` (see *Self-replication* below) |
| **Action** (6) | open a link, open an app, write to the clipboard, desktop notification, speak aloud through the computer's speakers, set the volume (macOS) |
| **Cinema** (5) | find who said a line and in which film, list films in the library, a film's main characters, a character's lines (optionally on a topic), recall a scene by what's said in it |
| **Mind mastery** (8) | `think_about_thinking` (metacognition: known vs assumed, calibration, blind spot, the key question); `craft_persuasion` (honest persuasion with ethos/pathos/logos and Cialdini's principles, writes the message); `spot_biases` (finds cognitive biases in reasoning from a catalogue of 24, with a counter-move for each, or explains one bias instantly); `plan_negotiation` (computes the zone of agreement and anchor from your numbers, then BATNA, interests, concessions, trades and tactical-empathy lines); `beat_procrastination` (scores the procrastination equation, finds the weakest lever, gives a 2-minute start and an if-then plan); `decide_well` (one-way vs two-way door, exact weighted ranking, expected value, regret, 10/10/10, pre-mortem, recommendation); `rewire_brain` (a neuroplasticity-based week-by-week plan to learn a skill or change a habit); `sales_coach` (prospecting, SPIN discovery, presentation, objection handling, closing and follow-up, with the actual lines). They use Claude when it is reachable and the offline brain when it isn't |
| **Hyper-intelligence** (3) | `deep_reason`: four parallel reasoning branches (first principles, numbers, contrarian, lateral) at maximum thinking effort, then a judge that reconciles them into one answer with a confidence; `stress_test`: a pre-mortem of a plan with a go/no-go verdict; `simulate_futures`: best/likely/worst outcomes with probabilities and the robust move |

| **Prediction** (7) | `forecast_series`: forecast any numbers over time (given directly or from a CSV/Excel column), choosing between exponential smoothing, SARIMA and a naive baseline by holdout error, with 80% ranges; `train_predictor`: learn from a CSV of past cases (classification or regression detected automatically), cross-validate logistic/ridge, random forest and gradient boosting, keep the best, report accuracy and the biggest drivers; `predict_with`: use a trained predictor on a new case; `list_predictors`; `log_forecast` / `resolve_forecast` / `forecast_track_record`: commit to probabilities and get scored with the Brier score |
| **Neural forecasting** (2) | `neural_forecast`: NeuralProphet neural-network forecast for dated series (hourly to monthly) with trend, daily/weekly/yearly cycles, a country's public holidays and optional autoregression, scored on recent history against a naive guess, with 80% ranges; `explain_patterns`: what drives the series (trend pace, best/worst weekday, month and hour, holiday effects) |
| **Finance** (6) | `market_snapshot`: live prices, moves, volatility and drawdowns (Yahoo Finance tickers, including crypto, FX and Dubai stocks like `EMAAR.AE`); `portfolio_risk`: Pyfolio-style tear sheet (Sharpe, Sortino, drawdown, VaR/CVaR, beta, each holding's share of the risk); `optimize_portfolio`: PyPortfolioOpt max-Sharpe, min-volatility or Hierarchical Risk Parity weights, with whole-share amounts for a budget; `backtest_strategy`: moving-average cross, momentum or mean reversion vs buy-and-hold with costs and no look-ahead; `ml_market_signal`: gradient-boosted direction model tested walk-forward with a purge gap; `simulate_wealth`: Monte Carlo of future wealth with contributions and the chance of hitting a goal |
| **Customer lifetime** (2) | `customer_lifetime_value`: BTYDplus buy-'til-you-die models (Pareto/NBD, BG/NBD, MBG/CNBD-k) fitted to a transaction log, tested on a holdout period, with each customer's chance of still being active, expected purchases, and expected value (Gamma-Gamma spend model) when amounts are given; `customer_outlook`: one customer from a saved analysis |
| **Decisions (Jev)** (1) | `jev_decide`: hands a situation to Jev, TypeSafe AI's calibrated decision model, and asks any number of typed questions in one call: *choice* (pick one of up to 255 labelled options, with a probability for each), *score* (place it on a 2–10 level scale) and *noul* (probability of yes). Needs `JEV_API_KEY`; a hosted `jv_live_` key goes to `jevtypesafeai.com/api/v1/decide`, an official TypeSafe key to `api.typesafe.ai/v1/systemone` (`JEV_API_URL` and `JEV_MODEL` override) |

Hyper-intelligence isn't quantum computing. The "quantum lobe" holds several lines of thought at once before collapsing them into one answer. `deep_reason` makes five model calls, so JARVIS keeps it for questions that deserve it.

Web search uses Anthropic's server-side web search through your API key. Weather, location, dictionary and word lookups use free keyless services (Open-Meteo, ipwho.is, dictionaryapi.dev, Datamuse). Tasks, goals, people, ideas, moods, journal, reminders and lessons are stored in `app/jarvis.db`. To add your own ability, add a `@tool(..., faculty="...")` function in `app/jarvis/abilities.py`; it appears on the globe automatically.

## Memory and token use

JARVIS's memory lives in `app/jarvis.db` (SQLite), so it survives restarts. Each request sends only what it needs, so a long conversation doesn't cost more with every reply:

- **The recent turns, word for word.** That's the last 10 messages.
- **A running summary of everything older.** Once more than 24 messages pile up past the summary, a background call to the cheap memory model (Claude Haiku 5.5) folds the older ones into a short bullet-point summary of facts, decisions, results and open threads. The summary is stored per conversation and sent in place of the full log. You never wait for it; while Claude is out of reach (no credit, offline), the offline brain writes the summary instead; if that fails too, the raw messages are kept and capped.
- **Your newest stored facts**, so JARVIS doesn't spend a tool call to recall them. Anything older is still reachable with `recall` and `search_memory`.
- **Prompt caching.** The 93 tool definitions (about 10,000 tokens), the persona, the lessons and the memory are sent in a fixed order with cache markers. After the first call, those parts are read from cache at about a tenth of the price. Each step of a multi-tool answer also re-reads the conversation so far from cache. Only the time, the mood and the new turn are paid in full.

Every reply in the HUD shows what it cost underneath: which brain answered, prompt tokens (and how many came from cache), tokens written, tool steps and time. The **Self** panel shows a bar per recent reply (cached part in violet, offline replies in amber), the last day's totals, and the conversation summary itself, with how many messages it covers and when it was last updated. The same data is at `GET /api/turns` and `GET /api/digest`. Optional settings in `ENVIRONMENT`: `JARVIS_MEMORY_MODEL` (default `claude-haiku-5-5`; JARVIS falls back to the main model if your key can't use it), `JARVIS_MEMORY_KEEP` (default 10) and `JARVIS_MEMORY_FOLD_AT` (default 24).

## Prediction

The Prediction region uses the techniques the most popular projects under GitHub's [predictive-analytics topic](https://github.com/topics/predictive-analytics) are built on: AutoML-style model selection on tabular data (as in AlphaPy), seasonal time-series forecasting (as in the SARIMA dashboard), and scored probability forecasts. It runs locally with scikit-learn, statsmodels and pandas; no data leaves your machine.

Examples:
- "Here are my monthly sales for the last 3 years: … Forecast the next 6 months." (Give `season_length` 12 for monthly data with a yearly cycle.)
- "Train a predictor on ~/Downloads/leads.csv to predict `converted`, call it leads." Then: "Will a lead from Dubai with budget 50k convert?"
- "Log a forecast: 70% the project ships by 15 January." Later: "It shipped. How's your track record?"

Trained predictors are saved in `app/models/` (one `.joblib` and a readable `.json` each). Treat predictions as estimates: each answer includes the model's measured accuracy, and the track record shows how well-calibrated the judgement forecasts have been.

## Neural forecasting

Built on [NeuralProphet](https://github.com/ourownstory/neural_prophet) (PyTorch). Give JARVIS dated data, inline or as a CSV/Excel file (it finds the date and value columns itself), and a country code for holidays:

- "Forecast the next 14 days of visitors from ~/Downloads/visits.csv, with UAE holidays."
- "When are my sales highest, and does Eid change them?"

A forecast takes 10–60 seconds (it trains twice: once on older data to score itself on the most recent stretch, once on everything). Yearly patterns need about two years of data. For a short list of numbers without dates, JARVIS uses the faster `forecast_series` instead.

## Finance

Built from the most-used tools in [firmai/financial-machine-learning](https://github.com/firmai/financial-machine-learning), a curated list of about 1,100 financial ML projects: [PyPortfolioOpt](https://github.com/robertmartin8/PyPortfolioOpt) for optimisation (including Hierarchical Risk Parity from López de Prado's *Advances in Financial Machine Learning*), Pyfolio-style risk analytics, walk-forward validation with a purge gap for the ML signal, and [yfinance](https://github.com/ranaroussi/yfinance) for prices.

- "How risky is 40% AAPL, 30% MSFT, 20% TLT, 10% GLD?"
- "Build a hierarchical risk parity portfolio from SPY, TLT, GLD and QQQ for 10,000."
- "Does a 50/200 moving average cross beat holding SPY?"
- "If I invest 50,000 plus 1,000 a month in 60/40 for 10 years, what's the chance I reach 250,000?"

All of it is based on past data and every answer says so: it's analysis, not investment advice. The optimiser's numbers are in-sample and flatter the result, and the ML signal usually shows no reliable edge on major indices; JARVIS says so instead of hiding it.

## Customer lifetime

Built on [BTYDplus](https://github.com/mplatzer/BTYDplus), Michael Platzer's R package of "buy 'til you die" models for businesses where customers leave without telling you (shops, e-commerce, repeat clients). It's in R, so it installs separately: click **Customer Lifetime: install BTYDplus** in JARVIS's menu once (about 5 minutes: R and the package go into `r-env/`), then restart JARVIS.

Give JARVIS a CSV or Excel file with one row per purchase: a customer id, a date and, optionally, an amount. It finds the columns itself.

- "Analyse ~/Downloads/orders.csv. Which customers are we losing?"
- "How much will our customers spend over the next year?"
- "What's the outlook for customer 1042?"

JARVIS keeps back the last part of the history (about a third, up to a year), fits Pareto/NBD, BG/NBD and MBG/CNBD-k on the rest, and keeps the one that predicted the held-back purchases best. It then refits that model on everything and reports:
- the base's expected purchases (and value) over the horizon, and how many customers are likely still active,
- the most valuable customers ahead,
- regulars who have gone quiet and have probably churned,
- how regular buying is (k near 1: random timing; k of 2 or more: clockwork-like, which MBG/CNBD-k uses).

Every customer's numbers are saved to `app/models/clv_<name>.csv`. The models need at least 20 customers and 50 purchases, and work best with a few hundred customers and a year of history. They assume customers can lapse at any time without cancelling; for subscriptions with explicit cancellations, use `train_predictor` instead.

## Decisions (Jev)

[Jev](https://jevtypesafeai.com) is TypeSafe AI's "System One" model. It doesn't chat. It takes a situation and returns typed decisions with probabilities. JARVIS (Claude) frames the questions, Jev makes the call, and JARVIS tells you the answer and how sure Jev is.

Paste your key into **JEV_API_KEY** when Pinokio asks on Start, or later in the *Configure* tab, then restart JARVIS. A hosted `jv_live_…` key (from jevtypesafeai.com) and an official TypeSafe key (from console.typesafe.ai) both work; JARVIS picks the endpoint from the key. Jev bills per input token, roughly $0.001 per decision.

- "Here are three offers for the villa: … Which should I take, and how sure are you?"
- "Triage this email: is it sales, support or spam, how urgent is it, and should I reply today?"
- "Rate this pitch from weak to outstanding."

Each request can ask several questions at once: `choice` picks one labelled option, `score` places the situation on a 2–10 level scale, and `noul` gives the probability of yes.

To call Jev directly, outside JARVIS:

```bash
curl https://jevtypesafeai.com/api/v1/decide \
  -H "Authorization: Bearer $JEV_API_KEY" -H "Content-Type: application/json" \
  -d '{"state": "Customer: I was charged twice.", "questions": {"escalate": {"type": "noul", "instructions": "Escalate to a human now?"}}}'
```

## Voice (Voicebox)

Click **Voice: install Voicebox** once. It installs the latest [Voicebox](https://github.com/jamiepine/voicebox) desktop app, a free local voice studio. While the app is running, JARVIS speaks with a natural British voice (Kokoro "George"; the first reply downloads the ~350 MB voice model), in the HUD and in hands-free mode. When it isn't running, he uses the computer's voice as before.

To give JARVIS another voice, clone one in Voicebox (a few seconds of audio), name the profile, and say "use the <name> voice". Say "use the default voice" to switch back. On a Mac without Apple Silicon, cloned voices take a few seconds per sentence; Kokoro is close to real time. In the HUD, the voice menu has Voicebox at the top and the browser's voices below it.

## Offline brain

Click **Offline brain: install (~2 GB)** once. It installs [llama.cpp](https://github.com/ggml-org/llama.cpp) and a small local model (Qwen2.5-3B-Instruct). Whenever Claude can't be reached (no internet, no API key, a rejected key or no credits), JARVIS answers with it instead, using the everyday abilities that work offline: time, maths, memory, tasks, reminders, opening apps and links, notifications and volume. Wake word, speech recognition and the Voicebox voice already run offline, so the whole loop works without a connection.

**Always online.** JARVIS falls back on every kind of Claude failure: no credit, no key, a rejected key, a model your key can't use, no connection, rate limits and Anthropic outages. After a failure it skips Claude for a while (10 minutes for credit or key problems, about a minute for network or overload), so each reply doesn't wait on a call that will fail. Then it tries Claude again, and Claude takes over as soon as it answers. The local model is loaded in the background when JARVIS starts, so the first fallback reply doesn't also wait for it to load. The HUD's **Brain** chip turns amber when the offline brain is answering, and the Self panel says why and when Claude will be tried again.

It's much less capable than Claude, and slow on an Intel Mac's CPU: about 10 to 40 seconds a reply (the persona and tools are cached between turns, so short replies are quickest). Optional settings in `ENVIRONMENT`: `JARVIS_BRAIN=local` to always use it, `JARVIS_BRAIN=claude` to never fall back, `JARVIS_LLM_WARM=0` to load the model only when first needed (saves ~2 GB of memory), and `JARVIS_LLM_THREADS` (default: half the logical cores).

## Self-replication

Ask "make a copy of yourself" (or click **make a replica** in the HUD's Self panel). JARVIS copies its code, its memory (facts, conversations, summaries, lessons, everything in `jarvis.db`) and any predictors it has trained to `replicas/<name>-<time>/`, plus a zip of it. Each replica has a `replica.json` recording its parent and generation, and a `REPLICA.md` saying how to run it. Before reporting, JARVIS checks that every module compiles and that no API key ended up in the copy; keys are never copied. Ask for "a fresh copy without your memory" for a clean mind. A replica knows what it is ("I am replica X, generation 1, made from the original") and can make replicas of its own. Copies only run when you start them: JARVIS never starts or sends one anywhere. Set `JARVIS_REPLICAS_DIR` to put them elsewhere.

## Video understanding

Ask "watch ~/Movies/talk.mp4 and tell me the three main points" or "what happens at the end of <YouTube link>?". JARVIS samples frames evenly across the whole video with ffmpeg (16 by default, up to 32), transcribes the soundtrack with Whisper, and has Claude read both together, citing times. Links are downloaded at 480p with yt-dlp; only the frames and transcript are kept (in the system temp folder), so follow-up questions are quick. The first look at a long video takes a few minutes, most of it transcription. This replaces NVlabs' Long-RL/LongVILA-R1, which needs NVIDIA data-centre GPUs.

## The pulse (last30days)

Click **last30days: install** once. It clones [last30days](https://github.com/mvanhorn/last30days-skill) into `last30days/` with its own Python 3.12. Then ask "what are people saying about the new iPhone?", "brief me on <person> before my meeting" or "Cursor vs Claude Code, what's the consensus?". It searches Reddit, Hacker News, Polymarket, GitHub and YouTube (through JARVIS's yt-dlp) for the last 30 days, ranks by upvotes, points and comments, and JARVIS summarises it with the numbers and sources. Say "deep" for a wider search (slower) or give a different number of days.

It never reads your browser's cookies. Reddit and keyless web search sometimes refuse automated requests ("throttled" in the output); last30days' optional keys add X, TikTok and paid search (see its [CONFIGURATION.md](https://github.com/mvanhorn/last30days-skill/blob/main/CONFIGURATION.md); they go in `~/.config/last30days/.env`).

## Movie Knowledge (film library)

The Cinema region searches scripts collected with [Movie-Script-Database](https://github.com/Aveek-Saha/Movie-Script-Database). From JARVIS's menu:

- **Movie Knowledge: IMSDb (~30 min)**: about 1,200 scripts from IMSDb.
- **Movie Knowledge: all 9 sites (4+ h)**: every source the repo supports, about 2,500 films after duplicates are merged.

Either one clones the repo into `movie-db/`, downloads the scripts with the repo's own scrapers, splits each script into character and dialogue lines with the repo's parser, and indexes them in `movie-db/jarvis_movies.db`. Run it while JARVIS is running or not; JARVIS picks up the new library on the next question. Re-running only downloads what's missing.

If the library includes the Iron Man or Avengers scripts, JARVIS's own lines from them are given to the model as a reference for his tone.

How the launcher uses the repo (files in `movies/`):
- `fetch.py` runs the repo's per-site scrapers in threads with a network timeout. The repo's `get_scripts.py` uses multiprocessing in a way that fails on macOS and Windows, and a stalled page could hang it.
- `shim/textract.py` stands in for `textract`, which no longer installs; PDF scripts are read with pdfminer.six and Word `.doc` scripts are skipped.
- `build.py` replaces the repo's TMDb-based dedupe (it needs a TMDb API key) with a title match, cleans each script, then runs the repo's `parse_files.parse`.

The scripts are copyrighted works collected from public script sites. Keep the library for your own use.

## The HUD

- **The globe**: JARVIS's mind as a planet. Every ability is a small brain, clustered and colour-coded by brain region. When JARVIS uses an ability, the globe turns to it and a synapse fires from the core. Drag to spin, hover a brain to see what it does, click one (or a region chip below the globe) to focus it in the *Abilities* panel.
- **Two themes**: **HUD** is a holographic heads-up display. **Dashboard** is a clean grid with every panel open. Switch with the buttons in the top bar, or link straight to one with `?theme=hud` or `?theme=dash`.
- **Two ways to talk**, and the reactor in the middle shows which one is active (listening, thinking or speaking):
  - **Talk / hold Space**: records in the page. The brain transcribes it with Whisper, and the page reads the reply aloud with a browser voice (pick one in *System*; a British voice such as Daniel is preferred). Recording stops on its own after a pause.
  - **Hands-free**: starts the "hey jarvis" wake-word engine from the page. It listens and speaks through the Python voice client, and the page mirrors everything it hears and says. Use either this switch or the **Talk (voice)** menu item, not both, or you get two listeners.
  - You can also type, or use the quick buttons.
- **Brain and memory open themselves based on what you ask**:
  - Asking about memory, your schedule, JARVIS's abilities or the conversation history opens that panel.
  - When JARVIS uses a memory tool, the *Memory* panel opens and highlights the fact it read or wrote.
  - *Brain* shows every step live: what JARVIS heard, each tool call with its input and result, and the reply.
  - JARVIS also has an `open_panel` tool, so "pull up your memory" or "show me your brain" works by voice.
- **Faults are shown, not swallowed**: if the brain can't think (for example *credit balance too low*), the reason appears on screen and is spoken.
- The microphone works in Pinokio's window and in any browser at the same address. The first Talk downloads the Whisper model, which takes a few seconds.

Try saying "what time is it", "remember my office wifi is KEA-guest", then "what's my office wifi".

Optional settings go in `ENVIRONMENT` (see `app/.env.example`): `JARVIS_NAME`, `JARVIS_USER`, `JARVIS_MAX_TOKENS`, `JARVIS_WHISPER_MODEL`, `JARVIS_WAKEWORD`, `JARVIS_WAKE_THRESHOLD`, `JARVIS_DB`.

## API

The brain speaks a small JSON protocol over a websocket at `ws://127.0.0.1:<PORT>/ws`. `<PORT>` is the port shown in the Brain Server terminal (`Uvicorn running on http://127.0.0.1:<PORT>`).

| direction | message |
|---|---|
| client → server | `{"type": "utterance", "text": "...", "session": "default"}` |
| server → client | `{"type": "say", "text": "..."}`: the reply to an utterance |
| server → client | `{"type": "proactive", "text": "..."}`: an unprompted message from the scheduler |
| server → client | `{"type": "error", "text": "..."}`: the brain failed (for example, out of API credits) |
| client → server | `{"type": "hello", "client": "hud"}`: optional; subscribes to the live event stream below |
| server → hud | `{"type": "event", "kind": "heard" \| "thinking" \| "tool_call" \| "tool_result" \| "memory" \| "thought" \| "mood" \| "panel" \| "reply" \| "voice_state" \| "error", ...}` |

### HTTP endpoints

| method | path | what it does |
|---|---|---|
| POST | `/api/chat` | `{"text": "...", "session": "default"}` → `{"text": reply}` |
| GET | `/api/state` | name, model, memory stats, jobs, wake-engine status |
| GET / DELETE | `/api/memory`, `/api/memory/{key}` | list stored facts / forget one |
| GET | `/api/history?session=default&limit=50` | stored conversation |
| GET | `/api/tools`, `/api/schedule` | JARVIS's abilities (each with its `faculty`) and scheduled jobs |
| GET | `/api/faculties` | the brain regions, their colours and how many abilities each has |
| POST | `/api/speak` | `{"text": "..."}` → `audio/wav` in JARVIS's Voicebox voice; 503 when Voicebox isn't available |
| GET | `/api/voice` | Voicebox status: profile, engine, ready |
| POST | `/api/transcribe` | raw audio body (webm/ogg/mp4/wav) → `{"text": ...}` |
| GET / POST | `/api/wake`, `/api/wake/start`, `/api/wake/stop` | hands-free engine status and control |

### Python

```python
import asyncio, json, websockets

async def main():
    async with websockets.connect("ws://127.0.0.1:PORT/ws") as ws:
        await ws.send(json.dumps({"type": "utterance", "text": "what time is it", "session": "default"}))
        print(json.loads(await ws.recv())["text"])

asyncio.run(main())
```

### JavaScript

```javascript
const ws = new WebSocket("ws://127.0.0.1:PORT/ws")
ws.onopen = () => ws.send(JSON.stringify({ type: "utterance", text: "what time is it", session: "default" }))
ws.onmessage = (e) => console.log(JSON.parse(e.data).text)
```

### Curl

```bash
curl -s -X POST http://127.0.0.1:PORT/api/chat -H 'content-type: application/json' -d '{"text": "what time is it"}'
curl -s http://127.0.0.1:PORT/api/memory
curl -s -X POST http://127.0.0.1:PORT/api/transcribe -H 'content-type: audio/webm' --data-binary @clip.webm
```
