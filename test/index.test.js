const test = require("node:test");
const assert = require("node:assert/strict");
const { greet } = require("../src/index");

test("greets the default name", () => {
    assert.equal(greet(), "Hello, World!");
});

test("greets a custom name", () => {
    assert.equal(greet("Copilot"), "Hello, Copilot!");
});
