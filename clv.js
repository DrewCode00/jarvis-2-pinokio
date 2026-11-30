module.exports = {
  run: [
    // R + BTYDplus (https://github.com/mplatzer/BTYDplus) in a private conda env at r-env.
    // JARVIS's customer-lifetime abilities call its Rscript; start.js points them here.
    {
      method: "shell.run",
      params: {
        conda: "r-env",
        message: [
          "conda install -y -c conda-forge r-base r-btyd r-rcpp r-data.table r-mvtnorm r-bayesm r-coda r-remotes r-jsonlite",
          "Rscript -e \"remotes::install_github('mplatzer/BTYDplus', upgrade = 'never')\"",
          "Rscript -e \"library(BTYDplus); cat('BTYDplus', format(packageVersion('BTYDplus')), 'ready\\n')\"",
        ]
      }
    },
    {
      method: "notify",
      params: {
        html: "Customer lifetime models (BTYDplus) are installed. Restart JARVIS to use them."
      }
    }
  ]
}
