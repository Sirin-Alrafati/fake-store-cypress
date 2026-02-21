

const auth = require("../../support/services/authService");
const { expectStatusOneOf } = require("../../support/utils/assertions");

describe("Auth API", () => {
  it("POST /auth/login valid returns token", () => {
    auth.login({ username: "mor_2314", password: "83r5^_" }).then((res) => {
      expectStatusOneOf(res, [200, 201]);
      expect(res.body.token).to.be.a("string");
      expect(res.body.token.length).to.be.greaterThan(0);
    });
  });

  it("missing username returns 4xx", () => {
    auth.login({ password: "83r5^_" }).then((res) => {
      expectStatusOneOf(res, [400, 401]);
    });
  });

  it("missing password returns 4xx", () => {
    auth.login({ username: "mor_2314" }).then((res) => {
      expectStatusOneOf(res, [400, 401]);
    });
  });

  it("wrong password returns 4xx", () => {
    auth.login({ username: "mor_2314", password: "wrong" }).then((res) => {
      expectStatusOneOf(res, [400, 401]);
    });
  });

  it("empty body returns 4xx", () => {
    auth.login({}).then((res) => {
      expectStatusOneOf(res, [400, 401]);
    });
  });
});