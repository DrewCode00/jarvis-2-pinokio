module.exports = {
  run: [{
    method: "shell.run",
    params: {
      venv: "env",
      path: "app",
      input: true,
      env: {
        JARVIS_SERVER_URL: "{{args.url.replace('http', 'ws')}}/ws"
      },
      message: [
        "python -m jarvis.voice_client --text",
      ]
    }
  }]
}
