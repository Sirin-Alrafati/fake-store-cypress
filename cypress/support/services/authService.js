const { request } = require("./apiClient");

module.exports = {
  login(payload) {
    return request({ method: "POST", url: "/auth/login", body: payload });
  }
};