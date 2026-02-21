const products = require("../../support/services/productsService");
const {
  expectStatus,
  expectNonEmptyArray,
  expectDescendingByNumericKey
} = require("../../support/utils/assertions");

const productSchema = require("../../fixtures/schemas/product.schema.json");
const { validateSchema } = require("../../support/utils/schemaValidator");

describe("Products API", () => {
  it("GET /products returns 200 and non-empty array", () => {
    products.getAll().then((res) => {
      expectStatus(res, 200);
      expectNonEmptyArray(res.body);
    });
  });

  it("GET /products first item has expected fields", () => {
    products.getAll().then((res) => {
      expectStatus(res, 200);
      expectNonEmptyArray(res.body);

      const p = res.body[0];
      expect(p).to.have.property("id");
      expect(p).to.have.property("title");
      expect(p).to.have.property("price");
      expect(p).to.have.property("description");
      expect(p).to.have.property("category");
      expect(p).to.have.property("image");
      expect(p).to.have.property("rating");
    });
  });

  it("GET /products first item matches schema", () => {
    products.getAll().then((res) => {
      expectStatus(res, 200);
      expectNonEmptyArray(res.body);

      const result = validateSchema(productSchema, res.body[0]);
      expect(result.valid, JSON.stringify(result.errors)).to.eq(true);
    });
  });

  it("GET /products/1 returns product with id=1", () => {
    products.getById(1).then((res) => {
      expectStatus(res, 200);
      expect(res.body.id).to.eq(1);
    });
  });

  it("GET /products/2 matches schema", () => {
    products.getById(2).then((res) => {
      expectStatus(res, 200);

      const result = validateSchema(productSchema, res.body);
      expect(result.valid, JSON.stringify(result.errors)).to.eq(true);
    });
  });

  it("GET /products/categories returns non-empty category list", () => {
    products.getCategories().then((res) => {
      expectStatus(res, 200);
      expectNonEmptyArray(res.body);

      res.body.forEach((c) => expect(c).to.be.a("string"));
    });
  });

  it("GET /products/category/electronics returns only electronics", () => {
    products.getByCategory("electronics").then((res) => {
      expectStatus(res, 200);
      expectNonEmptyArray(res.body);

      res.body.forEach((p) => expect(p.category).to.eq("electronics"));
    });
  });

  it("GET /products?limit=5 returns max 5 products", () => {
    products.getAll({ limit: 5 }).then((res) => {
      expectStatus(res, 200);
      expect(res.body).to.be.an("array");
      expect(res.body.length).to.be.at.most(5);
    });
  });

  it("GET /products?sort=desc returns products in descending ID order", () => {
    products.getAll({ sort: "desc" }).then((res) => {
      expectStatus(res, 200);
      expectNonEmptyArray(res.body);
      expectDescendingByNumericKey(res.body, "id");
    });
  });

  it("GET /products?sort=asc returns products in ascending ID order", () => {
    products.getAll({ sort: "asc" }).then((res) => {
      expectStatus(res, 200);
      expectNonEmptyArray(res.body);

      for (let i = 0; i < res.body.length - 1; i += 1) {
        expect(res.body[i].id).to.be.at.most(res.body[i + 1].id);
      }
    });
  });

  it("GET /products/category/men's clothing supports URL encoding", () => {
    products.getByCategory("men's clothing").then((res) => {
      expectStatus(res, 200);
      expect(res.body).to.be.an("array");
    });
  });

  it("GET /products?limit=0 returns array (edge)", () => {
    products.getAll({ limit: 0 }).then((res) => {
      expectStatus(res, 200);
      expect(res.body).to.be.an("array");
    });
  });

  it("GET /products?limit=abc returns array (edge)", () => {
    products.getAll({ limit: "abc" }).then((res) => {
      expectStatus(res, 200);
      expect(res.body).to.be.an("array");
    });
  });

  it("GET /products/9999 returns 200 and empty-ish body (edge)", () => {
    products.getById(9999).then((res) => {
      expectStatus(res, 200);

      const body = res.body;

      const isEmptyObject =
        body &&
        typeof body === "object" &&
        !Array.isArray(body) &&
        Object.keys(body).length === 0;

      const isEmptyish =
        body === undefined || body === null || body === "" || isEmptyObject;

      expect(isEmptyish, `Unexpected body: ${JSON.stringify(body)}`).to.eq(true);
    });
  });
});