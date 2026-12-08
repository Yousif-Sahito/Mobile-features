const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

function createButton() {
    return {
        listeners: {},
        addEventListener(event, callback) { this.listeners[event] = callback; },
        click() { this.listeners.click(); },
    };
}

function loadControls() {
    const circle = { style: {} };
    const upButton = createButton();
    const downButton = createButton();
    const elements = { circle, upBtn: upButton, downBtn: downButton };
    const document = { getElementById: (id) => elements[id] };
    const script = fs.readFileSync(path.join(__dirname, "..", "Mobile.js"), "utf8");
    vm.runInNewContext(script, { document });
    return { circle, upButton, downButton };
}

test("feature controls rotate in opposite directions", () => {
    const { circle, upButton, downButton } = loadControls();
    upButton.click();
    assert.equal(circle.style.transform, "rotate(-90deg)");
    downButton.click();
    assert.equal(circle.style.transform, "rotate(0deg)");
});
