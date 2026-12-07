import assert from "node:assert/strict";
import fs from "node:fs";

const functionSource = fs.readFileSync("netlify/functions/what-if.mjs", "utf8")
  .replace("export default async function whatIf(request)", "async function whatIf(request)");
const functionFactory = new Function(
  "process", "fetch", "Buffer", "AbortSignal", "Response", "console",
  `${functionSource}\nreturn whatIf;`
);
const secret = "mock-key-in-process-only";
const payload = {
  scenario: "Mock future scenario",
  horizon: "Near term · 1–2 years",
  focus: "Personal",
  factors: "time"
};
const logLines = [];
const mockConsole = Object.fromEntries(["info", "warn", "error"].map((level) => [level, (...args) => logLines.push(args.join(" "))]));
const makeFunction = (fetcher) => functionFactory(
  { env: { GEMINI_API_KEY: secret } }, fetcher, Buffer, AbortSignal, Response, mockConsole
);
const makeRequest = () => new Request("https://local.test/.netlify/functions/what-if", {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify(payload)
});
const eventData = (text) => `data: ${JSON.stringify({ candidates: [{ content: { parts: [{ text }] } }] })}\n\n`;

// UI harness executes the actual WHAT IF handler and client SSE parser from app.js.
const appSource = fs.readFileSync("app.js", "utf8");
const workspaceStart = appSource.indexOf("async function handleWorkspaceSubmit(");
const accountStart = appSource.indexOf("\nfunction accountNotice()", workspaceStart);
assert(workspaceStart >= 0 && accountStart > workspaceStart, "could not locate WHAT IF UI code");
const uiFactory = new Function("document", "fetch", "AbortSignal", "icon", `${appSource.slice(workspaceStart, accountStart)}\nreturn handleWorkspaceSubmit;`);
function makeUi(fetcher) {
  const classes = new Set();
  const status = {
    hidden: true,
    innerHTML: "",
    textContent: "",
    classList: { add: (value) => classes.add(value), remove: (value) => classes.delete(value) },
    querySelector: () => null
  };
  const result = { hidden: true };
  const empty = { hidden: false };
  const footnote = { textContent: "" };
  const waiting = { innerHTML: "" };
  let textValue = "";
  let resolveFirstText;
  let firstResolved = false;
  const firstText = new Promise((resolve) => { resolveFirstText = resolve; });
  const resultText = {};
  Object.defineProperty(resultText, "textContent", {
    get: () => textValue,
    set: (value) => {
      textValue = value;
      if (value && !firstResolved) {
        firstResolved = true;
        resolveFirstText(value);
      }
    }
  });
  const fields = {
    scenario: { value: payload.scenario, disabled: false },
    horizon: { value: payload.horizon, disabled: false },
    focus: { value: payload.focus, disabled: false },
    variables: { value: payload.factors, disabled: false }
  };
  const button = { innerHTML: "Run", textContent: "", disabled: false, setAttribute() {}, removeAttribute() {} };
  const elements = [...Object.values(fields), button];
  elements.namedItem = (name) => fields[name];
  const form = {
    elements,
    isConnected: true,
    querySelector: () => button,
    querySelectorAll: () => [],
    reportValidity: () => true,
    setAttribute() {},
    removeAttribute() {}
  };
  const nodes = {
    "connection-status": status,
    "what-if-generated-result": result,
    "what-if-result-text": resultText,
    "what-if-empty-categories": empty,
    "what-if-panel-footnote": footnote,
    "what-if-waiting-tag": waiting
  };
  const doc = { getElementById: (id) => nodes[id] };
  const handler = uiFactory(doc, fetcher, AbortSignal, () => "<icon>");
  const run = handler({ preventDefault() {}, currentTarget: form }, { id: "what-if" });
  return { run, status, result, resultText, classes, firstText, getText: () => textValue };
}
const frontendFetch = (backend) => async (url, options) => backend(new Request(`https://local.test${url}`, {
  method: options.method,
  headers: options.headers,
  body: options.body
}));

// Root-cause regression: Gemini headers are withheld, but the function must return HTTP 200
// and an SSE status event before that upstream promise resolves.
let releaseHeaders;
let outbound;
const delayedHeaderFunction = makeFunction((url, options) => {
  outbound = { url, options };
  return new Promise((resolve) => { releaseHeaders = resolve; });
});
const immediateResponse = await Promise.race([
  delayedHeaderFunction(makeRequest()),
  new Promise((_, reject) => setTimeout(() => reject(new Error("function waited for Gemini headers")), 500))
]);
assert.equal(immediateResponse.status, 200);
assert.match(immediateResponse.headers.get("content-type"), /text\/event-stream/);
const immediateReader = immediateResponse.body.getReader();
const firstStatus = await immediateReader.read();
assert.match(new TextDecoder().decode(firstStatus.value), /event: status/);
assert.equal(outbound.url, "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.8-flash:streamGenerateContent?alt=sse");
assert.equal(outbound.options.headers["x-goog-api-key"], secret);
assert.equal(JSON.parse(outbound.options.body).generationConfig.maxOutputTokens, 420);
releaseHeaders(new Response(eventData("Delayed provider response."), { status: 200, headers: { "content-type": "text/event-stream" } }));
const delayedTail = await new Response(new ReadableStream({
  async pull(controller) {
    const item = await immediateReader.read();
    if (item.done) controller.close();
    else controller.enqueue(item.value);
  },
  cancel() { immediateReader.cancel(); }
})).text();
assert.match(delayedTail, /Delayed provider response/);
assert.match(delayedTail, /event: done/);

// End-to-end success: first token reaches the UI while Gemini's second chunk is still gated.
let releaseSecond;
let chunkIndex = 0;
const secondChunkGate = new Promise((resolve) => { releaseSecond = resolve; });
const successfulUpstream = new ReadableStream({
  async pull(controller) {
    if (chunkIndex++ === 0) controller.enqueue(new TextEncoder().encode(eventData("First streamed part. ")));
    else if (chunkIndex === 2) {
      await secondChunkGate;
      controller.enqueue(new TextEncoder().encode(eventData("Second streamed part.")));
    } else if (chunkIndex === 3) controller.enqueue(new TextEncoder().encode("data: [DONE]\n\n"));
    else controller.close();
  }
});
const successLogsStart = logLines.length;
const successUi = makeUi(frontendFetch(makeFunction(async () => new Response(successfulUpstream, { status: 200 }))));
const firstVisibleText = await Promise.race([
  successUi.firstText,
  new Promise((_, reject) => setTimeout(() => reject(new Error("first token did not reach UI")), 1000))
]);
assert.match(firstVisibleText, /First streamed part/);
assert.equal(successUi.getText(), firstVisibleText);
releaseSecond();
await successUi.run;
assert.match(successUi.getText(), /First streamed part\. Second streamed part/);
assert.equal(successUi.classes.size, 0);
assert(logLines.slice(successLogsStart).some((line) => line.includes("Gemini stream completed") && line.includes('"elapsedMs":')));

// Stream interruption after a token preserves partial output and emits an explicit SSE error.
const brokenUpstream = new ReadableStream({
  pull(controller) {
    if (!this.sent) {
      this.sent = true;
      controller.enqueue(new TextEncoder().encode(eventData("Partial analysis text.")));
    } else {
      const error = new Error("controlled timeout");
      error.name = "TimeoutError";
      controller.error(error);
    }
  }
});
const partialUi = makeUi(frontendFetch(makeFunction(async () => new Response(brokenUpstream, { status: 200 }))));
await partialUi.run;
assert.match(partialUi.getText(), /Partial analysis text/);
assert.match(partialUi.status.textContent, /timed out while generating/i);
assert.match(partialUi.status.textContent, /partial text is incomplete/i);

// Provider errors after the SSE response starts arrive as clear SSE errors (e.g. Gemini quota response).
const providerFunction = makeFunction(async () => new Response(JSON.stringify({
  error: { code: 429, status: "RESOURCE_EXHAUSTED", message: "Quota exceeded" }
}), { status: 429 }));
const providerResponse = await providerFunction(makeRequest());
assert.equal(providerResponse.status, 200);
assert.match(providerResponse.headers.get("content-type"), /text\/event-stream/);
const providerEvents = await providerResponse.text();
assert.match(providerEvents, /event: error/);
assert.match(providerEvents, /quota or rate limit/i);
const providerUi = makeUi(frontendFetch(makeFunction(async () => new Response(JSON.stringify({
  error: { code: 429, status: "RESOURCE_EXHAUSTED", message: "Quota exceeded" }
}), { status: 429 }))));
await providerUi.run;
assert.match(providerUi.status.textContent, /quota or rate limit/i);
const gatewayTimeoutUi = makeUi(async () => new Response("Gateway Timeout", { status: 504 }));
await gatewayTimeoutUi.run;
assert.match(gatewayTimeoutUi.status.textContent, /function gateway timed out before its response stream reached the browser/i);
assert.match(gatewayTimeoutUi.status.textContent, /increasing the browser timeout will not fix this/i);
assert(!logLines.join("\n").includes(secret));
assert(!logLines.join("\n").includes(payload.scenario));

console.log("PASS: immediate SSE response before delayed Gemini headers; Gemini SSE frames parsed and forwarded; first token reaches UI before provider completion; partial text retained on interruption; provider 429 is clearly delivered through SSE; HTTP 504 points to streaming deployment rather than timeout inflation; existing model, endpoint, output cap and API-key environment variable preserved; logs redact key and scenario.");
