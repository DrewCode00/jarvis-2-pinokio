module.exports = {
  run: [
    // llama.cpp (llama-server) in a private conda env: the local brain JARVIS falls back to without internet
    {
      method: "shell.run",
      params: {
        conda: "llm-env",
        message: [
          "conda install -y -c conda-forge llama.cpp",
        ]
      }
    },
    // A small instruction model that can call tools (~2 GB)
    {
      method: "hf.download",
      params: {
        path: "llm",
        "_": ["Qwen/Qwen2.5-3B-Instruct-GGUF", "qwen2.5-3b-instruct-q4_k_m.gguf"],
        "local-dir": "."
      }
    },
    {
      method: "notify",
      params: {
        html: "Offline brain installed. Restart JARVIS; he'll use it whenever Claude can't be reached."
      }
    }
  ]
}
