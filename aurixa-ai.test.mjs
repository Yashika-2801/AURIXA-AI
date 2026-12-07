import assert from "node:assert/strict";
import { afterEach, beforeEach, test } from "node:test";
import aurixaAi from "../netlify/functions/aurixa-ai.mjs";

const originalKey = process.env.GEMINI_API_KEY;
const originalModel = process.env.GEMINI_MODEL;
const originalFetch = globalThis.fetch;
const originalConsole = { ...console };
const logs = [];
const fakeKey = "test-secret-never-send-to-provider";
const png = Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), Buffer.from("mock-image-data")]).toString("base64");

beforeEach(() => {
  process.env.GEMINI_API_KEY = fakeKey;
  delete process.env.GEMINI_MODEL;
  logs.length = 0;
  console.error = (...args) => logs.push(args.join(" "));
  console.info = (...args) => logs.push(args.join(" "));
  globalThis.fetch = async () => new Response(JSON.stringify({
    candidates: [{ content: { parts: [{ text: "Mock Gemini analysis." }] } }]
  }), { status: 200, headers: { "content-type": "application/json" } });
});

afterEach(() => {
  globalThis.fetch = originalFetch;
  console.error = originalConsole.error;
  console.info = originalConsole.info;
  if (originalKey === undefined) delete process.env.GEMINI_API_KEY;
  else process.env.GEMINI_API_KEY = originalKey;
  if (originalModel === undefined) delete process.env.GEMINI_MODEL;
  else process.env.GEMINI_MODEL = originalModel;
});

function makeRequest(body, options = {}) {
  return new Request("https://aurixa.test/.netlify/functions/aurixa-ai", {
    method: options.method || "POST",
    headers: { "content-type": "application/json", ...(options.headers || {}) },
    body: options.method && options.method !== "POST" ? undefined : typeof body === "string" ? body : JSON.stringify(body)
  });
}

const cases = [
  ["pixel", { module: "pixel", question: "Describe the visible object.", image: { mimeType: "image/png", data: png } }],
  ["mindmate", { module: "mindmate", subject: "Climate systems", level: "New to this", material: "Carbon moves through air, water, soil, and living things." }],
  ["greenmind", { module: "greenmind", region: "Toronto", focus: "Energy", habits: ["home-energy", "travel"], question: "How can I reduce home energy use?" }],
  ["emotion-lens", { module: "emotion-lens", feeling: "Anxious", description: "I feel overwhelmed by a busy week.", message: "", audience: "", goal: "Understand the tone" }],
  ["future-cv", { module: "future-cv", interests: "Ecology and drawing", strengths: "Research and visual communication", focus: "Science & environment" }]
];

test("rejects non-POST requests", async () => {
  const response = await aurixaAi(makeRequest(undefined, { method: "GET" }));
  assert.equal(response.status, 405);
});

test("reports missing Gemini configuration without calling the provider", async () => {
  delete process.env.GEMINI_API_KEY;
  let called = false;
  globalThis.fetch = async () => { called = true; throw new Error("should not run"); };
  const response = await aurixaAi(makeRequest(cases[1][1]));
  assert.equal(response.status, 503);
  assert.match((await response.json()).error, /GEMINI_API_KEY/);
  assert.equal(called, false);
});

test("rejects cross-origin requests before contacting Gemini", async () => {
  let called = false;
  globalThis.fetch = async () => { called = true; throw new Error("should not run"); };
  const response = await aurixaAi(makeRequest(cases[1][1], { headers: { origin: "https://attacker.example", host: "aurixa.test" } }));
  assert.equal(response.status, 403);
  assert.equal(called, false);
});

test("rejects malformed JSON and unsupported modules", async () => {
  const malformed = await aurixaAi(makeRequest("{"));
  assert.equal(malformed.status, 400);
  const unsupported = await aurixaAi(makeRequest({ module: "unknown" }));
  assert.equal(unsupported.status, 400);
});

for (const [module, payload] of cases) {
  test(`validates ${module} input and returns Gemini text`, async () => {
    let outbound;
    globalThis.fetch = async (url, options) => {
      outbound = { url: String(url), options };
      return new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: `Response for ${module}.` }] } }] }), { status: 200 });
    };
    const response = await aurixaAi(makeRequest(payload));
    assert.equal(response.status, 200);
    assert.deepEqual(await response.json(), { text: `Response for ${module}.`, model: "gemini-4-hydrogen" });
    assert.match(outbound.url, /models\/gemini-4-hydrogen:generateContent$/);
    assert.equal(outbound.options.headers["x-goog-api-key"], fakeKey);
    const sent = JSON.parse(outbound.options.body);
    assert.ok(sent.systemInstruction.parts[0].text.includes("untrusted data"));
    assert.ok(sent.contents[0].parts[0].text.includes(`AURIXA module: ${module}`));
    if (module === "pixel") assert.equal(sent.contents[0].parts[1].inline_data.mime_type, "image/png");
  });
}

test("rejects malformed, mislabeled, and overlong PIXEL images", async () => {
  const wrongSignature = await aurixaAi(makeRequest({ ...cases[0][1], image: { mimeType: "image/png", data: Buffer.from("not a png").toString("base64") } }));
  assert.equal(wrongSignature.status, 400);
  const badBase64 = await aurixaAi(makeRequest({ ...cases[0][1], image: { mimeType: "image/png", data: "not base64!" } }));
  assert.equal(badBase64.status, 400);
  const oversized = await aurixaAi(makeRequest({ ...cases[0][1], image: { mimeType: "image/png", data: Buffer.alloc(4 * 1024 * 1024 + 1, 1).toString("base64") } }));
  assert.equal(oversized.status, 413);
});

test("enforces module-specific enums and required fields", async () => {
  const badLevel = await aurixaAi(makeRequest({ ...cases[1][1], level: "Expert++" }));
  assert.equal(badLevel.status, 400);
  const noEmotion = await aurixaAi(makeRequest({ ...cases[3][1], feeling: "", description: "", message: "" }));
  assert.equal(noEmotion.status, 400);
});

test("uses a valid configured model override", async () => {
  process.env.GEMINI_MODEL = "gemini-test-model";
  let calledUrl = "";
  globalThis.fetch = async (url) => { calledUrl = String(url); return new Response(JSON.stringify({ candidates: [{ content: { parts: [{ text: "ok" }] } }] }), { status: 200 }); };
  const response = await aurixaAi(makeRequest(cases[1][1]));
  assert.equal(response.status, 200);
  assert.match(calledUrl, /gemini-test-model:generateContent$/);
});

test("maps quota failures safely and never logs secrets or submitted text", async () => {
  globalThis.fetch = async () => new Response(JSON.stringify({ error: { message: `secret ${fakeKey} user ${cases[1][1].material}` } }), { status: 429 });
  const response = await aurixaAi(makeRequest(cases[1][1]));
  assert.equal(response.status, 429);
  assert.match((await response.json()).error, /quota|rate limit/i);
  assert.equal(logs.join("\n").includes(fakeKey), false);
  assert.equal(logs.join("\n").includes(cases[1][1].material), false);
});

test("returns a safe response for blocked or empty provider output", async () => {
  globalThis.fetch = async () => new Response(JSON.stringify({ promptFeedback: { blockReason: "SAFETY" } }), { status: 200 });
  const response = await aurixaAi(makeRequest(cases[1][1]));
  assert.equal(response.status, 422);
  assert.match((await response.json()).error, /could not process/i);
});
