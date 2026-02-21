const { request } = require("./apiClient");

module.exports = {
  getAll(params = {}) {
    return request({ method: "GET", url: "/products", qs: params });
  },
  getById(id) {
    return request({ method: "GET", url: `/products/${id}` });
  },
  getCategories() {
    return request({ method: "GET", url: "/products/categories" });
  },
  getByCategory(category) {
    return request({ method: "GET", url: `/products/category/${encodeURIComponent(category)}` });
  }
};

