# JARVIS (Pinokio launcher)
[![Install with Pinokio](https://badges.pinokio.co/install.svg)](https://pinokio.co/resolve?url=https://github.com/DrewCode00/jarvis-2-pinokio)


1-click launcher for [JARVIS](https://github.com/DrewCode00/jarvis-2): a voice-driven personal assistant with a Claude-powered, tool-calling brain.

- **Brain server**: the agent loop, SQLite memory and a scheduler for proactive messages such as the 07:30 morning brief. It's a FastAPI websocket server.
- **Voice client**: listens for the "hey jarvis" wake word, transcribes your speech with faster-whisper, sends it to the brain, and speaks the reply with pyttsx3.

> The app repository is currently **private**. Installing it requires a GitHub login that has access to it (`gh auth login`).

## How to use

1. **Install**: clones the app into `app/`, creates a Python venv, installs the requirements, and downloads the wake-word models.
2. **Start**: on first run Pinokio asks for your **Anthropic API key** and the **model** to use, and stores them in `ENVIRONMENT` (edit them later in the *Configure* tab). It then starts the brain server on a free local port.
3. Once the brain is running, the menu shows:
   - **Chat (text)**: type to JARVIS in a terminal. This is the quickest way to check that the brain and its tools work.
   - **Talk (voice)**: say "hey jarvis", then speak. The first run downloads the Whisper model. macOS will ask for microphone permission.
   - **Brain Server**: the server's terminal and logs.
4. **Update**: pulls the latest launcher and app code.
5. **Reset**: deletes `app/` (code, venv and the `jarvis.db` memory) so you can reinstall from scratch.

Try saying "what time is it", "remember my office wifi is KEA-guest", then "what's my office wifi".

Optional settings go in `ENVIRONMENT` (see `app/.env.example`): `JARVIS_NAME`, `JARVIS_USER`, `JARVIS_MAX_TOKENS`, `JARVIS_WHISPER_MODEL`, `JARVIS_WAKEWORD`, `JARVIS_WAKE_THRESHOLD`, `JARVIS_DB`.

## API

The brain speaks a small JSON protocol over a websocket at `ws://127.0.0.1:<PORT>/ws`. `<PORT>` is the port shown in the Brain Server terminal (`Uvicorn running on http://127.0.0.1:<PORT>`).

| direction | message |
|---|---|
| client → server | `{"type": "utterance", "text": "...", "session": "default"}` |
| server → client | `{"type": "say", "text": "..."}`: the reply to an utterance |
| server → client | `{"type": "proactive", "text": "..."}`: an unprompted message from the scheduler |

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

The brain has no plain-HTTP chat endpoint. It only talks over the websocket, so use the Python or JavaScript client above. You can use curl to check that the server is up: FastAPI serves its auto-generated docs page:

```bash
curl -s -o /dev/null -w "%{http_code}\n" http://127.0.0.1:PORT/docs   # 200 = brain is running
```
