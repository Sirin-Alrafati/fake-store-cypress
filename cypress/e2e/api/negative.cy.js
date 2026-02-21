const { request } = require("../../support/services/apiClient");
const { expectStatus } = require("../../support/utils/assertions");

describe("Negative / Platform", () => {
  it("GET invalid endpoint returns 404", () => {
    request({ method: "GET", url: "/invalid-endpoint" }).then((res) => {
      expectStatus(res, 404);
    });
  });

  it("DELETE /products/1 returns some non-crash response", () => {
    request({ method: "DELETE", url: "/products/1" }).then((res) => {
      expect(res.status).to.be.oneOf([200, 400, 404, 405]);
    });
  });

  it("GET /products with invalid query still returns array", () => {
    request({ method: "GET", url: "/products", qs: { limit: "abc" } }).then((res) => {
      expectStatus(res, 200);
      expect(res.body).to.be.an("array");
    });
  });
});