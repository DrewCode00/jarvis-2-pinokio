module.exports = {
  daemon: true,
  env: [{
    key: "ANTHROPIC_API_KEY",
    title: "Anthropic API Key",
    description: "Get one at https://console.anthropic.com/settings/keys",
    host: "anthropic.com"
  }, {
    key: "JARVIS_MODEL",
    title: "Model",
    description: "Claude model id your API key has access to",
    default: "claude-sonnet-5-5"
  }],
  run: [
    {
      method: "shell.run",
      params: {
        venv: "env",
        path: "app",
        env: {
          JARVIS_HOST: "127.0.0.1",
          JARVIS_PORT: "{{port}}",
          // R env with BTYDplus, installed by clv.js (customer lifetime abilities)
          JARVIS_R_ENV: "{{path.resolve(cwd, 'r-env')}}"
        },
        message: [
          "python -m jarvis.server",
        ],
        on: [{
          event: "/(http:\\/\\/[0-9.:]+)/",
          done: true
        }]
      }
    },
    {
      method: "local.set",
      params: {
        url: "{{input.event[1]}}"
      }
    }
  ]
}
