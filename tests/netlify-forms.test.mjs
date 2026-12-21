import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { postNetlifyForm } from "../shared/netlify-forms.mjs";

const formData = new FormData();
formData.set("form-name", "jay2x-booking");
formData.set("name", "Test & Sample");
formData.set("budget", "500");
formData.set("eventDetails", "A + B");

test("posts the complete form data to Netlify as URL-encoded fields", async () => {
  await postNetlifyForm(formData, async (url, options) => {
    assert.equal(url, "/");
    assert.equal(options.method, "POST");
    assert.equal(options.headers["Content-Type"], "application/x-www-form-urlencoded");
    assert.deepEqual([...new URLSearchParams(options.body)], [...formData]);
    return { ok: true, status: 200 };
  });
});

test("rejects unsuccessful responses without altering form data", async () => {
  for (const status of [400, 404, 500]) {
    await assert.rejects(postNetlifyForm(formData, async () => ({ ok: false, status })), new RegExp(String(status)));
  }
  assert.equal(formData.get("name"), "Test & Sample");
  assert.equal(formData.get("budget"), "500");
});

test("propagates network failures", async () => {
  await assert.rejects(postNetlifyForm(formData, async () => { throw new Error("offline"); }), /offline/);
});

const fields = (markup) => [...markup.matchAll(/<(?:input|select|textarea)\b[^>]*\bname="([^"]+)"/g)].map(match => match[1]).sort();
const html = await readFile(new URL("../index.html", import.meta.url), "utf8");
for (const [name, path] of [
  ["karson-booking", "KarsonBlu.jsx"],
  ["kt-mello-booking", "KTMello.jsx"],
  ["jay2x-booking", "Jay2X.jsx"],
  ["j74l-booking", "J74L.jsx"],
  ["general-contact", "../App.jsx"],
  ["standard-guest-list", "../App.jsx"],
]) {
  test(`${name} registration matches all visible submission fields`, async () => {
    const source = await readFile(new URL(`../src/components/${path}`, import.meta.url), "utf8");
    const registered = html.match(new RegExp(`<form name="${name}"[^>]*>([\\s\\S]*?)</form>`));
    const visible = source.match(new RegExp(`<NetlifyForm[^>]*name="${name}"[^>]*>([\\s\\S]*?)</NetlifyForm>`));
    assert.ok(registered, "hidden Netlify form exists");
    assert.ok(visible, "visible form uses shared handler");
    assert.deepEqual(fields(registered[1]), [...fields(visible[1]), "form-name"].sort());
  });
}

test("Maintain is the canonical profile, with redirects from the old address", async () => {
  const redirects = await readFile(new URL("../public/_redirects", import.meta.url), "utf8");
  const sitemap = await readFile(new URL("../public/sitemap.xml", import.meta.url), "utf8");
  const app = await readFile(new URL("../src/App.jsx", import.meta.url), "utf8");
  assert.match(redirects, /^\/duke\/ \/maintain\/ 301!$/m);
  assert.match(sitemap, /https:\/\/bluskrew\.media\/maintain\//);
  assert.doesNotMatch(sitemap, /\/duke\//);
  assert.match(app, /"\/maintain": "maintain"/);
  assert.doesNotMatch(app, /lonnie808|gotdamnlonnie/i);
});
