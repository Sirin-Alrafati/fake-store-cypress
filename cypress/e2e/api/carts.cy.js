const carts = require("../../support/services/cartsService");
const {
  expectStatus,
  expectNonEmptyArray,
  expectDescendingByNumericKey
} = require("../../support/utils/assertions");

// ✅ you were missing this
const cartSchema = require("../../fixtures/schemas/cart.schema.json");

// ✅ robust import: works whether schemaValidator exports { validateSchema } OR exports the function directly
const schemaValidator = require("../../support/utils/schemaValidator");
const validateSchema = schemaValidator.validateSchema || schemaValidator;

describe("Carts API", () => {
  it("GET /carts returns 200 and non-empty array", () => {
    carts.getAll().then((res) => {
      expectStatus(res, 200);
      expectNonEmptyArray(res.body);
    });
  });



  it("GET /carts/1 returns cart with id=1", () => {
    carts.getById(1).then((res) => {
      expectStatus(res, 200);
      expect(res.body.id).to.eq(1);
    });
  });

  it("GET /carts?limit=2 returns max 2 carts", () => {
    carts.getAll({ limit: 2 }).then((res) => {
      expectStatus(res, 200);
      expect(res.body).to.be.an("array");
      expect(res.body.length).to.be.at.most(2);
    });
  });

  it("GET /carts?sort=desc returns descending id", () => {
    carts.getAll({ sort: "desc" }).then((res) => {
      expectStatus(res, 200);
      expectNonEmptyArray(res.body);
      expectDescendingByNumericKey(res.body, "id");
    });
  });

  it("GET /carts/user/2 returns only userId=2 carts", () => {
    carts.getByUser(2).then((res) => {
      expectStatus(res, 200);
      expect(res.body).to.be.an("array");
      res.body.forEach((c) => expect(c.userId).to.eq(2));
    });
  });

  it("GET /carts date range returns array", () => {
    carts.getAll({ startdate: "2019-12-10", enddate: "2020-10-10" }).then((res) => {
      expectStatus(res, 200);
      expect(res.body).to.be.an("array");
    });
  });

  it("Cart products line has productId + quantity", () => {
    carts.getById(1).then((res) => {
      expectStatus(res, 200);
      expectNonEmptyArray(res.body.products);
      expect(res.body.products[0]).to.have.property("productId");
      expect(res.body.products[0]).to.have.property("quantity");
    });
  });

  it("GET /carts/user/9999 returns array (edge)", () => {
    carts.getByUser(9999).then((res) => {
      expectStatus(res, 200);
      expect(res.body).to.be.an("array");
    });
  });

  it("GET /carts?sort=invalid still returns array (edge)", () => {
    carts.getAll({ sort: "invalid_sort" }).then((res) => {
      expectStatus(res, 200);
      expect(res.body).to.be.an("array");
    });
  });
});