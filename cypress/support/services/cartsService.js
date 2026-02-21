const { request } = require("./apiClient");

module.exports = {
  getAll(params = {}) {
    return request({ method: "GET", url: "/carts", qs: params });
  },
  getById(id) {
    return request({ method: "GET", url: `/carts/${id}` });
  },
  getByUser(userId) {
    return request({ method: "GET", url: `/carts/user/${userId}` });
  }
};