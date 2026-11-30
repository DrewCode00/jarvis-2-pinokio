module.exports = {
  run: [{
    method: "fs.rm",
    params: {
      path: "app"
    }
  }, {
    method: "fs.rm",
    params: {
      path: "r-env"
    }
  }, {
    method: "fs.rm",
    params: {
      path: "llm-env"
    }
  }, {
    method: "fs.rm",
    params: {
      path: "llm"
    }
  }, {
    method: "fs.rm",
    params: {
      path: "last30days"
    }
  }]
}
