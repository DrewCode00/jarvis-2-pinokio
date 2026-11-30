module.exports = {
  run: [
    // last30days (https://github.com/mvanhorn/last30days-skill): what people said about a topic
    // in the last 30 days on Reddit, Hacker News, Polymarket, GitHub, YouTube and more.
    {
      when: "{{!exists('last30days')}}",
      method: "shell.run",
      params: {
        message: [
          "git clone https://github.com/mvanhorn/last30days-skill last30days",
        ]
      }
    },
    // The engine is plain Python 3.12 with no dependencies; it just needs that interpreter
    {
      method: "shell.run",
      params: {
        path: "last30days",
        message: [
          "uv venv --python 3.12 --allow-existing env",
        ]
      }
    },
    {
      method: "notify",
      params: {
        html: "last30days is installed. Restart JARVIS, then ask him what people are saying about anything."
      }
    }
  ]
}
