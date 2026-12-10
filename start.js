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
  }, {
    key: "JEV_API_KEY",
    title: "Jev API Key",
    description: "Jev (TypeSafe AI) decision model: a hosted jv_live_ key from https://jevtypesafeai.com/pricing or an official key from https://console.typesafe.ai"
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
          JARVIS_R_ENV: "{{path.resolve(cwd, 'r-env')}}",
          // Offline brain (llama.cpp + a small local model), installed by offline.js
          JARVIS_LLM_ENV: "{{path.resolve(cwd, 'llm-env')}}",
          JARVIS_LLM_MODEL: "{{path.resolve(cwd, 'llm')}}",
          // last30days research engine, installed by last30days.js
          JARVIS_LAST30DAYS: "{{path.resolve(cwd, 'last30days')}}"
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
