module.exports = {
  version: "7.0",
  title: "JARVIS",
  description: "Voice-driven personal assistant powered by Claude",
  menu: async (kernel, info) => {
    let installed = info.exists("app/env")
    let running = {
      install: info.running("install.js"),
      start: info.running("start.js"),
      update: info.running("update.js"),
      reset: info.running("reset.js")
    }
    // Film library (Movie-Script-Database): download + index, usable while JARVIS runs
    let films = info.exists("movie-db/jarvis_movies.db")
    let movies = info.running("movies.js") ? [{
      icon: "fa-solid fa-film",
      text: "Building film library",
      href: "movies.js",
    }] : [{
      icon: "fa-solid fa-film",
      text: films ? "Movie Knowledge: refresh IMSDb" : "Movie Knowledge: IMSDb (~30 min)",
      href: "movies.js",
      params: { sources: "imsdb" }
    }, {
      icon: "fa-solid fa-clapperboard",
      text: "Movie Knowledge: all 9 sites (4+ h)",
      href: "movies.js",
      params: { sources: "all" }
    }]
    // Customer lifetime models (BTYDplus, in R): one-time install, then JARVIS uses them
    let clv = info.running("clv.js") ? [{
      icon: "fa-solid fa-users",
      text: "Installing BTYDplus",
      href: "clv.js",
    }] : (info.exists("r-env/lib/R/library/BTYDplus") || info.exists("r-env/Lib/R/library/BTYDplus") ? [] : [{
      icon: "fa-solid fa-users",
      text: "Customer Lifetime: install BTYDplus",
      href: "clv.js",
    }])
    movies = movies.concat(clv)
    // Voicebox voice (desktop app) and the offline brain (llama.cpp + local model)
    const fs = require("fs"), path = require("path")
    let hasVoicebox = [
      "/Applications/Voicebox.app",
      path.join(process.env.ProgramFiles || "C:\\Program Files", "Voicebox"),
      path.join(process.env.LOCALAPPDATA || "", "Voicebox"),
    ].some((p) => fs.existsSync(p))
    if (info.running("voicebox.js")) {
      movies.push({ icon: "fa-solid fa-wave-square", text: "Installing Voicebox", href: "voicebox.js" })
    } else if (!hasVoicebox) {
      movies.push({ icon: "fa-solid fa-wave-square", text: "Voice: install Voicebox", href: "voicebox.js" })
    }
    if (info.running("last30days.js")) {
      movies.push({ icon: "fa-solid fa-fire", text: "Installing last30days", href: "last30days.js" })
    } else if (!info.exists("last30days/env")) {
      movies.push({ icon: "fa-solid fa-fire", text: "last30days: install", href: "last30days.js" })
    }
    if (info.running("offline.js")) {
      movies.push({ icon: "fa-solid fa-plane", text: "Installing offline brain", href: "offline.js" })
    } else if (!info.exists("llm/qwen2.5-3b-instruct-q4_k_m.gguf")) {
      movies.push({ icon: "fa-solid fa-plane", text: "Offline brain: install (~2 GB)", href: "offline.js" })
    }
    if (running.install) {
      return [{
        default: true,
        icon: "fa-solid fa-plug",
        text: "Installing",
        href: "install.js",
      }]
    } else if (installed) {
      if (running.start) {
        let local = info.local("start.js")
        if (local && local.url) {
          return [{
            default: true,
            icon: "fa-solid fa-circle-nodes",
            text: "Open JARVIS",
            href: local.url,
          }, {
            icon: "fa-solid fa-keyboard",
            text: "Chat (text)",
            href: "chat.js",
            params: { url: local.url }
          }, {
            icon: "fa-solid fa-microphone",
            text: "Talk (voice)",
            href: "talk.js",
            params: { url: local.url }
          }, {
            icon: "fa-solid fa-terminal",
            text: "Brain Server",
            href: "start.js",
          }].concat(movies)
        } else {
          return [{
            default: true,
            icon: "fa-solid fa-terminal",
            text: "Brain Server",
            href: "start.js",
          }]
        }
      } else if (running.update) {
        return [{
          default: true,
          icon: "fa-solid fa-terminal",
          text: "Updating",
          href: "update.js",
        }]
      } else if (running.reset) {
        return [{
          default: true,
          icon: "fa-solid fa-terminal",
          text: "Resetting",
          href: "reset.js",
        }]
      } else {
        return [{
          default: true,
          icon: "fa-solid fa-power-off",
          text: "Start",
          href: "start.js",
        }, {
          icon: "fa-solid fa-plug",
          text: "Update",
          href: "update.js",
        }, {
          icon: "fa-solid fa-plug",
          text: "Install",
          href: "install.js",
        }].concat(movies).concat([{
          icon: "fa-regular fa-circle-xmark",
          text: "Reset",
          href: "reset.js",
        }])
      }
    } else {
      return [{
        default: true,
        icon: "fa-solid fa-plug",
        text: "Install",
        href: "install.js",
      }]
    }
  }
}
