const { test } = require("node:test");
const assert = require("node:assert/strict");
const request = require("supertest");
const app = require("./server");

// Test 1: Verify frontend availability
test("GET / should return HTTP 200", async () => {
    const response = await request(app).get("/");

    assert.equal(response.status, 200);
});

// Test 2: Verify health endpoint
test("GET /api/health should return healthy status", async () => {
    const response = await request(app).get("/api/health");

    assert.equal(response.status, 200);
    assert.equal(response.body.status, "healthy");
});

// Test 3: Verify application information
test("GET /api/info should return application details", async () => {
    const response = await request(app).get("/api/info");

    assert.equal(response.status, 200);
    assert.equal(
        response.body.application,
        "Lab 7 CI/CD Application"
    );
    assert.equal(response.body.status, "Running");
});

// Test 4: Verify application version
test("Application version should be valid", async () => {
    const response = await request(app).get("/api/health");

    assert.match(response.body.version, /^\d+\.\d+\.\d+$/);
});

// Test 5: Verify invalid route handling
test("Invalid endpoint should return HTTP 404", async () => {
    const response = await request(app).get("/invalid");

    assert.equal(response.status, 404);
});
