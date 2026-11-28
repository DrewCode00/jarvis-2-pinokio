module.exports = {
  run: [
    // Clone the app (private repo: uses your GitHub login via `gh auth login`)
    {
      when: "{{!exists('app')}}",
      method: "shell.run",
      params: {
        message: [
          "git clone https://github.com/DrewCode00/jarvis-2 app",
        ]
      }
    },
    // Install brain server + voice client dependencies
    {
      method: "shell.run",
      params: {
        venv: "env",
        path: "app",
        message: [
          "uv pip install -r requirements.txt",
        ]
      }
    },
    // Pre-download the wake-word models so the first "Talk" session starts quickly
    {
      method: "shell.run",
      params: {
        venv: "env",
        path: "app",
        message: [
          "python -c \"import openwakeword.utils as u; u.download_models()\"",
        ]
      }
    }
  ]
}
