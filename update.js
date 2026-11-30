module.exports = {
  run: [{
    method: "shell.run",
    params: {
      message: "git pull"
    }
  }, {
    method: "shell.run",
    params: {
      path: "app",
      message: "git pull"
    }
  }, {
    when: "{{exists('movie-db')}}",
    method: "shell.run",
    params: {
      path: "movie-db",
      message: "git pull"
    }
  }, {
    when: "{{exists('last30days')}}",
    method: "shell.run",
    params: {
      path: "last30days",
      message: "git pull"
    }
  }]
}
