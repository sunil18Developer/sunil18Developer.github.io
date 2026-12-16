// Regression checks for the DevWidget privacy policy. Run after `npm run build`.
import { existsSync, readFileSync } from "node:fs";
import { test } from "node:test";
import assert from "node:assert/strict";

const URL_PATH = "/devwidget/privacy-policy/";
const EMAIL = "otalesunil@gmail.com";
const html = readFileSync(`dist${URL_PATH}index.html`, "utf8");
const main = html.slice(html.indexOf("<main"), html.indexOf("</main>"));
const text = main
  .replace(/<[^>]+>/g, " ")
  .replace(/&larr;/g, "<")
  .replace(/&rarr;|→/g, ">")
  .replace(/&#39;|&apos;/g, "'")
  .replace(/&quot;|&#34;/g, '"')
  .replace(/\s+/g, " ");

test("keeps the published URL as its canonical address", () => {
  assert.ok(html.includes(`rel="canonical" href="https://sunil18developer.github.io${URL_PATH}"`));
  assert.ok(readFileSync("dist/sitemap.xml", "utf8").includes(URL_PATH));
});

test("is responsive and dated", () => {
  assert.match(html, /name="viewport" content="width=device-width/);
  assert.match(text, /Effective date: \d{1,2} \w+ \d{4}/);
  assert.match(text, /Last updated: \d{1,2} \w+ \d{4}/);
  // Long identifiers such as com.google.android.gms.permission.AD_ID must wrap
  // instead of pushing the page sideways on 320 px screens.
  assert.match(readFileSync("src/styles/global.css", "utf8"), /\.prose code \{[^}]*overflow-wrap: anywhere/);
});

test("does not publish the draft Terms page", () => {
  assert.ok(!existsSync("dist/devwidget/terms/index.html"));
  assert.ok(!html.includes('href="/devwidget/terms/"'));
  assert.ok(!readFileSync("dist/sitemap.xml", "utf8").includes("/devwidget/terms/"));
});

test("identifies the app and has a clickable contact address", () => {
  assert.ok(text.includes("com.devwidget"));
  assert.ok(text.includes("Sunil Otale"));
  assert.ok(main.includes(`href="mailto:${EMAIL}"`));
});

test("has no draft or placeholder language", () => {
  assert.doesNotMatch(text, /\bdraft\b|placeholder|\bTODO\b|\bTBD\b|\{\{|REPLACE_|\bpending\b|to be (verified|confirmed)/i);
});

test("makes no unsupported promises", () => {
  assert.doesNotMatch(text, /(do not|does not|never) collect (any|no) (data|information)\b/i);
  assert.doesNotMatch(text, /do not share your information with anyone/i);
  assert.doesNotMatch(text, /(GDPR|CCPA)[- ]compliant|certified|100% secure/i);
});

test("discloses what the ads and consent SDKs do", () => {
  for (const phrase of [
    "IP address", "general location", "app launches, taps and video views", "crash logs",
    "advertising ID", "app set ID", "publisher first-party ID", "TLS", "User Messaging Platform",
    "is sent from your device to Google", "device-to-device transfer",
    "A copy of the chosen photo", "QR code image",
  ]) {
    assert.ok(text.includes(phrase), `missing: ${phrase}`);
  }
});

test("keeps every required section", () => {
  const headings = [...main.matchAll(/<h2[^>]*>(.*?)<\/h2>/g)].map((m) => m[1]);
  for (const word of [
    "Summary", "About", "you enter", "stored on your device", "Advertising", "Consent", "Third-party",
    "Permissions", "sharing", "retention", "Deleting", "Contacting", "Security", "Children",
    "International", "choices", "Changes", "Contact",
  ]) {
    assert.ok(headings.some((h) => h.includes(word)), `missing section: ${word}`);
  }
});

test("has no broken internal links and offers a way back to DevWidget", () => {
  assert.ok(main.includes('href="/devwidget/"'));
  for (const [, href] of html.matchAll(/<a[^>]+href="(\/[^"#?]*)"/g)) {
    assert.ok(existsSync(`dist${href.endsWith("/") ? `${href}index.html` : href}`), `broken link: ${href}`);
  }
});

test("loads nothing from another origin", () => {
  assert.doesNotMatch(html, /<(script|img|iframe)[^>]+src="https?:/);
  assert.doesNotMatch(html, /<link[^>]+rel="stylesheet"[^>]+href="https?:/);
});
