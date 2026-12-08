import assert from "node:assert/strict";
import test from "node:test";
import { createRequireAuth } from "./auth.js";

function createResponse() {
  return {
    statusCode: 200,
    status(code) {
      this.statusCode = code;
      return this;
    },
    json(body) {
      this.body = body;
      return this;
    },
  };
}

test("rejects requests without a bearer token", async () => {
  const response = createResponse();
  const requireAuth = createRequireAuth({
    auth: {
      getUser() {
        assert.fail("A user lookup should not happen without a token");
      },
    },
  }, () => ({}));

  await requireAuth({ headers: {} }, response, () => {});

  assert.equal(response.statusCode, 401);
});

test("attaches the verified user to the request", async () => {
  const user = { id: "user-1" };
  let tokenReceived;
  let nextCalled = false;
  const database = { rpc() {} };
  const requireAuth = createRequireAuth({
    auth: {
      async getUser(token) {
        tokenReceived = token;
        return { data: { user }, error: null };
      },
    },
  }, (token) => {
    assert.equal(token, "valid-token");
    return database;
  });
  const request = { headers: { authorization: "Bearer valid-token" } };

  await requireAuth(
    request,
    createResponse(),
    () => {
      nextCalled = true;
    },
  );

  assert.equal(tokenReceived, "valid-token");
  assert.equal(nextCalled, true);
  assert.equal(request.supabase, database);
});
