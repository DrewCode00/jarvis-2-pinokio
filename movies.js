module.exports = {
  run: [
    // The script collector: https://github.com/Aveek-Saha/Movie-Script-Database
    {
      when: "{{!exists('movie-db')}}",
      method: "shell.run",
      params: {
        message: [
          "git clone https://github.com/Aveek-Saha/Movie-Script-Database movie-db",
        ]
      }
    },
    // Its scrapers' dependencies. textract (pinned in its requirements) no longer
    // installs, so movies/shim provides the one call they use, built on pdfminer.six.
    {
      method: "shell.run",
      params: {
        venv: "env",
        path: "movie-db",
        message: [
          "uv pip install tqdm fuzzywuzzy unidecode beautifulsoup4 numpy pdfminer.six",
        ]
      }
    },
    // Download the scripts. args.sources: "imsdb" (about 30 min) or "all" (9 sites, 4+ hours).
    // Re-running only fetches what is still missing.
    {
      method: "shell.run",
      params: {
        venv: "env",
        path: "movie-db",
        env: {
          PYTHONPATH: "{{path.resolve(cwd, 'movies', 'shim')}}",
          PYTHONUNBUFFERED: "1"
        },
        message: [
          "python ../movies/fetch.py {{args.sources || 'imsdb'}}",
        ]
      }
    },
    // Split scripts into character => dialogue with the repo's parser and index them for JARVIS
    {
      method: "shell.run",
      params: {
        venv: "env",
        path: "movie-db",
        env: {
          PYTHONPATH: "{{path.resolve(cwd, 'movies', 'shim')}}",
          PYTHONUNBUFFERED: "1"
        },
        message: [
          "python ../movies/build.py",
        ]
      }
    },
    {
      method: "notify",
      params: {
        html: "JARVIS's film library is ready. Ask him about any movie."
      }
    }
  ]
}
