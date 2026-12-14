import assert from "node:assert/strict";
import test from "node:test";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { serviceOfferings } from "../src/data/serviceCatalog.ts";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const chromePath = "C:/Program Files/Google/Chrome/Application/chrome.exe";

test("Contact reuses all six service identifiers and the verified destinations", async () => {
  assert.equal(serviceOfferings.length, 6);
  const contact = await readFile(path.join(root, "src/sections/Contact.tsx"), "utf8");
  const personal = await readFile(path.join(root, "src/data/personal.ts"), "utf8");
  const socials = await readFile(path.join(root, "src/data/social.ts"), "utf8");
  assert.match(contact, /serviceOfferings\.map/);
  assert.match(contact, /personal\.formspreeEndpoint/);
  assert.match(contact, /if \(!response\.ok\) throw/);
  assert.match(personal, /formspree\.io\/f\/xpqwaqkv/);
  assert.match(personal, /aghonim133@gmail\.com/);
  assert.match(socials, /github\.com\/AymanGhomim/);
  assert.match(socials, /linkedin\.com\/in\/aymanghonim200/);
  assert.match(socials, /wa\.me\/201228600736/);
});

test("production Contact flow validates, integrates services, and reports only confirmed responses", { timeout: 120_000 }, async (t) => {
  if (!chromePath || !await import("node:fs/promises").then(({ access }) => access(chromePath).then(() => true, () => false))) {
    t.skip("Google Chrome is required for production browser verification");
    return;
  }

  const profile = await mkdtemp(path.join(os.tmpdir(), "portfolio-contact-test-"));
  const port = 4177;
  const debugPort = 9240;
  const preview = spawn(process.execPath, [path.join(root, "node_modules/vite/bin/vite.js"), "preview", "--host", "127.0.0.1", "--port", String(port), "--strictPort"], { cwd: root, windowsHide: true, stdio: "ignore" });
  const chrome = spawn(chromePath, ["--headless=new", "--no-first-run", "--no-default-browser-check", "--disable-extensions", `--user-data-dir=${profile}`, `--remote-debugging-port=${debugPort}`, "about:blank"], { windowsHide: true, stdio: "ignore" });
  let ws;

  try {
    let target;
    for (let i = 0; i < 100 && !target; i++) {
      try { target = (await (await fetch(`http://127.0.0.1:${debugPort}/json/list`)).json()).find((entry) => entry.type === "page"); }
      catch { await new Promise((resolve) => setTimeout(resolve, 100)); }
    }
    assert.ok(target, "Chrome DevTools target starts");
    for (let i = 0; i < 100; i++) {
      try { if ((await fetch(`http://127.0.0.1:${port}/`)).ok) break; }
      catch { await new Promise((resolve) => setTimeout(resolve, 100)); }
    }
    ws = new WebSocket(target.webSocketDebuggerUrl);
    await new Promise((resolve, reject) => { ws.addEventListener("open", resolve, { once: true }); ws.addEventListener("error", reject, { once: true }); });
    let id = 0;
    const pending = new Map();
    const errors = [];
    ws.addEventListener("message", ({ data }) => {
      const message = JSON.parse(data);
      if (message.id && pending.has(message.id)) { pending.get(message.id)(message); pending.delete(message.id); }
      else if (message.method === "Runtime.consoleAPICalled" && message.params.type === "error") errors.push(message.params.args.map((arg) => arg.value ?? arg.description ?? "").join(" "));
      else if (message.method === "Runtime.exceptionThrown") errors.push(message.params.exceptionDetails.exception?.description ?? message.params.exceptionDetails.text);
    });
    const cdp = (method, params = {}) => new Promise((resolve) => { const callId = ++id; pending.set(callId, resolve); ws.send(JSON.stringify({ id: callId, method, params })); });
    const evaluate = async (expression, awaitPromise = false) => (await cdp("Runtime.evaluate", { expression, awaitPromise, returnByValue: true })).result.result.value;
    const waitUntil = async (expression, predicate = Boolean, attempts = 80) => {
      let value;
      for (let attempt = 0; attempt < attempts; attempt++) {
        value = await evaluate(expression);
        if (predicate(value)) return value;
        await new Promise((resolve) => setTimeout(resolve, 100));
      }
      return value;
    };
    await cdp("Page.enable");
    await cdp("Runtime.enable");
    await cdp("Page.addScriptToEvaluateOnNewDocument", { source: `window.__sectionsReady = new Promise(resolve => document.addEventListener('portfolio:mounted', resolve, { once: true }))` });
    await cdp("Page.navigate", { url: `http://127.0.0.1:${port}/#contact` });
    await evaluate(`window.__sectionsReady`, true);
    const formReady = await waitUntil(`!!document.querySelector('#contact form#contact-inquiry-form')`);
    assert.equal(formReady, true, "Contact renders in production");
    await new Promise((resolve) => setTimeout(resolve, 250));

    const destinations = await evaluate(`({email:document.querySelector('.contact-channel-email')?.getAttribute('href'),whatsapp:document.querySelector('.contact-channel-whatsapp')?.getAttribute('href'),linkedin:document.querySelector('.contact-channel-linkedin')?.getAttribute('href'),github:document.querySelector('.contact-channel-github')?.getAttribute('href'),form:document.querySelector('#contact form')?.getAttribute('action')})`);
    assert.equal(destinations.email, "mailto:aghonim133@gmail.com");
    assert.equal(destinations.whatsapp, "https://wa.me/201228600736");
    assert.equal(destinations.linkedin, "https://www.linkedin.com/in/aymanghonim200/");
    assert.equal(destinations.github, "https://github.com/AymanGhomim");
    assert.equal(destinations.form, null, "submission stays in the existing React/Formspree handler");

    await evaluate(`document.querySelector('#contact button[type="submit"]')?.click()`);
    const invalid = await waitUntil(`({name:document.querySelector('#contact-name')?.getAttribute('aria-invalid'),error:document.querySelector('#contact-name-error')?.textContent,email:document.querySelector('#contact-email')?.getAttribute('aria-invalid'),service:document.querySelector('#contact-service')?.getAttribute('aria-invalid'),message:document.querySelector('#contact-message')?.getAttribute('aria-invalid')})`, (state) => state?.name === "true");
    assert.equal(invalid.email, "true");
    assert.equal(invalid.service, "true");
    assert.equal(invalid.message, "true");
    assert.match(invalid.error, /Enter your name/);

    await evaluate(`(() => { const el=document.querySelector('#contact-email'); const setter=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set; setter.call(el,'not-an-email'); el.dispatchEvent(new Event('input',{bubbles:true})); document.querySelector('#contact button[type="submit"]').click(); })()`);
    const invalidEmail = await waitUntil(`document.querySelector('#contact-email-error')?.textContent`, (value) => /valid email/i.test(value ?? ""));
    assert.match(invalidEmail, /valid email/i);

    await evaluate(`(() => { const a=document.querySelector('#services .service-bento-card summary'); a?.click(); document.querySelector('#services .service-card-details a')?.click(); })()`);
    const serviceChoice = await waitUntil(`({id:document.querySelector('#contact-service')?.value,notice:document.querySelector('#contact-service-selected')?.textContent})`, (state) => state?.id === "web-development");
    assert.match(serviceChoice.notice, /Selected from Services/);

    const filled = await evaluate(`(() => { const put=(selector,value,type)=>{const el=document.querySelector(selector);const proto=type==='select'?HTMLSelectElement.prototype:type==='area'?HTMLTextAreaElement.prototype:HTMLInputElement.prototype;Object.getOwnPropertyDescriptor(proto,'value').set.call(el,value);el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));};put('#contact-name','Test Visitor','input');put('#contact-email','visitor@example.test','input');put('#contact-message','A fictional portfolio inquiry used only in the browser test.','area');return {name:document.querySelector('#contact-name').value,email:document.querySelector('#contact-email').value,service:document.querySelector('#contact-service').value};})()`);
    assert.deepEqual(filled, { name: "Test Visitor", email: "visitor@example.test", service: "web-development" });

    await evaluate(`window.__submitResult='ok';window.__submitPayload=null;window.fetch=async (url,init)=>{window.__submitPayload={url:String(url),method:init.method,fields:[...init.body.entries()]};return {ok:window.__submitResult==='ok'};}`);
    await evaluate(`document.querySelector('#contact button[type="submit"]')?.click()`);
    const success = await waitUntil(`({message:document.querySelector('.contact-feedback-success')?.textContent,error:document.querySelector('.contact-feedback-error')?.textContent,fieldErrors:[...document.querySelectorAll('.contact-field-error')].map(el=>el.textContent),name:document.querySelector('#contact-name')?.value,email:document.querySelector('#contact-email')?.value,service:document.querySelector('#contact-service')?.value,payload:window.__submitPayload})`, (state) => Boolean(state?.message || state?.error));
    assert.match(success.message ?? success.error ?? JSON.stringify(success), /sent successfully/i);
    assert.equal(success.name, "");
    assert.equal(success.email, "");
    assert.equal(success.payload.url, "https://formspree.io/f/xpqwaqkv");
    assert.equal(success.payload.method, "POST");
    assert.ok(success.payload.fields.some(([key, value]) => key === "service" && value === "web-development"));

    await evaluate(`(() => {const put=(selector,value,type)=>{const el=document.querySelector(selector);const proto=type==='area'?HTMLTextAreaElement.prototype:type==='select'?HTMLSelectElement.prototype:HTMLInputElement.prototype;Object.getOwnPropertyDescriptor(proto,'value').set.call(el,value);el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));};put('#contact-name','Another Test','input');put('#contact-email','another@example.test','input');put('#contact-service','web-development','select');put('#contact-message','A second fictional message to verify that rejected requests preserve the form.','area');window.__submitResult='error';document.querySelector('#contact button[type="submit"]').click();})()`);
    const failure = await waitUntil(`({message:document.querySelector('.contact-feedback-error')?.textContent,name:document.querySelector('#contact-name')?.value,email:document.querySelector('#contact-email')?.value})`, (state) => Boolean(state?.message));
    assert.match(failure.message, /could not be sent/i);
    assert.equal(failure.name, "Another Test");
    assert.equal(failure.email, "another@example.test");

    await evaluate(`document.querySelector('.language-switch')?.click()`);
    const arabic = await waitUntil(`({lang:document.documentElement.lang,dir:document.querySelector('#contact')?.dir,title:document.querySelector('#contact-form-title')?.textContent})`, (state) => state?.lang === "ar" && state?.dir === "rtl");
    assert.match(arabic.title, /حدّثني عن مشروعك/);
    const footerReady = await evaluate(`(() => {document.querySelector('#site-footer')?.scrollIntoView({block:'end'});return !!document.querySelector('#site-footer .footer-back-top');})()`);
    assert.equal(footerReady, true);
    await new Promise((resolve) => setTimeout(resolve, 450));
    const footer = await waitUntil(`({identity:document.querySelector('.footer-identity')?.innerText,nav:[...document.querySelectorAll('.footer-navigation a')].map(a=>a.getAttribute('href')),year:document.querySelector('.footer-bottom-row')?.innerText,top:document.querySelector('.footer-back-top')?.innerText})`, (state) => state?.nav?.length === 7);
    assert.match(footer.identity, /أيمن غنيم/);
    assert.ok(footer.nav.includes("/projects"));
    assert.ok(footer.nav.includes("/#contact"));
    assert.match(footer.year, new RegExp(String(new Date().getFullYear())));
    assert.match(footer.top, /العودة للأعلى/);
    await evaluate(`window.scrollTo(0,1200);document.querySelector('.footer-back-top')?.click()`);
    const returnedTop = await waitUntil(`window.scrollY`, (value) => value === 0);
    assert.equal(returnedTop, 0);

    await cdp("Page.navigate", { url: `http://127.0.0.1:${port}/projects` });
    const archiveFooter = await waitUntil(`({footer:!!document.querySelector('#site-footer'),projects:document.querySelector('#site-footer .footer-navigation a[href="/projects"]')?.getAttribute('href')})`, (state) => Boolean(state?.footer));
    assert.equal(archiveFooter.projects, "/projects");
    await cdp("Page.navigate", { url: `http://127.0.0.1:${port}/projects/awsali` });
    const detailFooter = await waitUntil(`({footer:!!document.querySelector('#site-footer'),contact:document.querySelector('#site-footer .footer-navigation a[href="/#contact"]')?.getAttribute('href')})`, (state) => Boolean(state?.footer));
    assert.equal(detailFooter.contact, "/#contact");
    assert.deepEqual(errors, [], `browser errors: ${errors.join(" | ")}`);
  } finally {
    ws?.close();
    chrome.kill();
    preview.kill();
    await Promise.all([chrome, preview].map((child) => new Promise((resolve) => {
      if (child.exitCode !== null) resolve();
      else { child.once("exit", resolve); setTimeout(resolve, 2000).unref(); }
    })));
    await rm(profile, { recursive: true, force: true }).catch(() => {});
  }
});
