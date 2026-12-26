const assert = require("node:assert/strict");
const test = require("node:test");
function checkRoomReadiness(cleaningStatus, criticalMaintenanceIssue, bedIsMade) {
    if (cleaningStatus === "Completed" &&
        criticalMaintenanceIssue === false &&
        bedIsMade === true
    ) {
        return "Ready";
    } else {
        return "Not Ready";
    }

}


test("Room is ready when all conditions are satisfied", function () {
    assert.strictEqual(
        checkRoomReadiness("Completed", false, true),
        "Ready"
    );
});

test("Room is not ready when cleaning is pending", function () {
    assert.strictEqual(
        checkRoomReadiness("Pending", false, true),
        "Not Ready"
    );
});

test("Room is not ready when a critical maintenance issue exists", function () {
    assert.strictEqual(
        checkRoomReadiness("Completed", true, true),
        "Not Ready"
    );
});

test("Room is not ready when the bed is not made", function () {
    assert.strictEqual(
        checkRoomReadiness("Completed", false, false),
        "Not Ready"
    );
});

test("Room is not ready when all three readiness conditions fail", function () {
    assert.strictEqual(
        checkRoomReadiness("Pending", true, false),
        "Not Ready"
    );
});