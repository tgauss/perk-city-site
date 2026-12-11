import test from "node:test";
import assert from "node:assert/strict";
import { handleInquiry } from "../lib/inquiry.ts";
const data = {
  firstName: "Demo",
  lastName: "Person",
  email: "demo@example.invalid",
  organization: "Synthetic Chamber",
  organizationType: "chamber",
  city: "Example",
  state: "CO",
  message: "Please show us the guide.",
  isWaceMember: true,
  website: "",
};
const env = {
  POSTMARK_API_KEY: "test-key-not-real",
  FROM_EMAIL: "sender@example.invalid",
  NOTIFICATION_EMAIL: "recipient@example.invalid",
};
const request = (body = data) =>
  new Request("http://localhost/api/pilot-signup", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
const noDelivery = async () => {
  assert.fail("Must not dispatch email");
};
test("delivery acceptance is required for success; expected recipient and reply-to", async () => {
  let calls = 0;
  const response = await handleInquiry(request(), {
    env,
    deliver: async (url, opts) => {
      calls++;
      assert.equal(url, "https://api.postmarkapp.com/email");
      const p = JSON.parse(opts.body);
      assert.equal(p.To, env.NOTIFICATION_EMAIL);
      assert.equal(p.ReplyTo, data.email);
      assert.equal(p.HtmlBody, undefined);
      assert.match(p.TextBody, /Synthetic Chamber/);
      return Response.json({ ErrorCode: 0, MessageID: "synthetic-receipt" });
    },
  });
  assert.equal(response.status, 200);
  assert.equal((await response.json()).success, true);
  assert.equal(calls, 1);
});
test("missing configuration returns 503 without logging or sending", async () => {
  const r = await handleInquiry(request(), { env: {}, deliver: noDelivery });
  assert.equal(r.status, 503);
  assert.equal((await r.json()).success, undefined);
});
test("provider HTTP failure is surfaced and is not retried", async () => {
  let calls = 0;
  const r = await handleInquiry(request(), {
    env,
    deliver: async () => {
      calls++;
      return new Response("", { status: 500 });
    },
  });
  assert.equal(r.status, 503);
  assert.equal(calls, 1);
});
test("provider rejection inside a 200 response is not success", async () => {
  const r = await handleInquiry(request(), {
    env,
    deliver: async () =>
      Response.json({ ErrorCode: 300, Message: "Invalid sender" }),
  });
  assert.equal(r.status, 503);
});
test("ambiguous network failure is not automatically retried", async () => {
  let calls = 0;
  const r = await handleInquiry(request(), {
    env,
    deliver: async () => {
      calls++;
      throw new Error("connection lost");
    },
  });
  assert.equal(r.status, 503);
  assert.equal(calls, 1);
});
test("honeypot does not deliver", async () => {
  const r = await handleInquiry(request({ ...data, website: "bot.example" }), {
    env,
    deliver: noDelivery,
  });
  assert.equal(r.status, 200);
});
for (const [name, change] of Object.entries({
  missing: { firstName: "" },
  wrongType: { email: {} },
  invalidEmail: { email: "not-email" },
  headerInjection: { organization: "Test\r\nBcc:bad@example.invalid" },
  badOrg: { organizationType: "prototype" },
  longMessage: { message: "x".repeat(2001) },
}))
  test(`rejects ${name} before delivery`, async () => {
    const r = await handleInquiry(request({ ...data, ...change }), {
      env,
      deliver: noDelivery,
    });
    assert.equal(r.status, 400);
  });
test("rejects malformed JSON and unsupported types", async () => {
  const r = await handleInquiry(
    new Request("http://localhost", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{",
    }),
    { env, deliver: noDelivery },
  );
  assert.equal(r.status, 400);
  const s = await handleInquiry(
    new Request("http://localhost", { method: "POST", body: "not json" }),
    { env, deliver: noDelivery },
  );
  assert.equal(s.status, 415);
});
