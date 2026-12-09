var assert = require("assert");
import STATUS_CODES_DEFAULT, * as ESM from "../src/index.esm";
import * as STATUS_CODES from "../src/index";

describe("ESM entry", function () {
  it("Should default-export the same members as the named exports", function () {
    const names = Object.keys(STATUS_CODES).sort();
    assert.deepEqual(Object.keys(STATUS_CODES_DEFAULT).sort(), names);
    for (const name of names) {
      assert.strictEqual(
        (STATUS_CODES_DEFAULT as Record<string, unknown>)[name],
        (STATUS_CODES as Record<string, unknown>)[name],
      );
    }
  });
  it("Should re-export every named export", function () {
    assert.equal(ESM.OK, 200);
    assert.equal(ESM.getStatusName(422), "UNPROCESSABLE_CONTENT");
  });
});
