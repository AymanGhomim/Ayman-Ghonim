import test from "node:test";
import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { mkdtemp, readFile, readdir, rm } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import os from "node:os";
import path from "node:path";

const root = fileURLToPath(new URL("..", import.meta.url));
const chromePath = "C:/Program Files/Google/Chrome/Application/chrome.exe";

test("all public project detail routes are prerendered with route-specific content", async (t) => {
  const entries = await readdir(path.join(root, "dist", "projects"), { withFileTypes: true });
  const routes = entries.filter((entry) => entry.isDirectory());
  assert.equal(routes.length, 20, "twenty public case-study documents are generated");
  for (const route of routes) {
    await t.test(route.name, async () => {
      const html = await readFile(path.join(root, "dist", "projects", route.name, "index.html"), "utf8");
      assert.match(html, new RegExp(`<title>[^<]*${route.name === "awsali" ? "Awsali" : route.name.split("-")[0]}[^<]*</title>`, "i"));
      assert.match(html, /class="case-study"/);
      assert.match(html, new RegExp(`href="https:\/\/aymanghonim\.vercel\.app\/projects\/${route.name}"`));
    });
  }
});

test("production archive routes hydrate prerendered HTML without browser errors", { timeout: 120_000 }, async (t) => {
  if (!existsSync(chromePath)) {
    t.skip("Google Chrome is required for the production hydration smoke tests");
    return;
  }

  const profile = await mkdtemp(path.join(os.tmpdir(), "portfolio-hydration-test-"));
  const port = 4176;
  const debugPort = 9238;
  const preview = spawn(process.execPath, [path.join(root, "node_modules/vite/bin/vite.js"), "preview", "--host", "127.0.0.1", "--port", String(port), "--strictPort"], { cwd: root, windowsHide: true, stdio: "ignore" });
  const chrome = spawn(chromePath, ["--headless=new", "--no-first-run", "--no-default-browser-check", "--disable-extensions", `--user-data-dir=${profile}`, `--remote-debugging-port=${debugPort}`, "about:blank"], { windowsHide: true, stdio: "ignore" });
  let ws;

  try {
    let target;
    for (let i = 0; i < 100 && !target; i++) {
      try {
        const targets = await (await fetch(`http://127.0.0.1:${debugPort}/json/list`)).json();
        target = targets.find((entry) => entry.type === "page");
      } catch { await new Promise((resolve) => setTimeout(resolve, 100)); }
    }
    assert.ok(target, "Chrome DevTools page target starts");
    for (let i = 0; i < 100; i++) {
      try { if ((await fetch(`http://127.0.0.1:${port}/projects`)).ok) break; }
      catch { await new Promise((resolve) => setTimeout(resolve, 100)); }
    }
    ws = new WebSocket(target.webSocketDebuggerUrl);
    await new Promise((resolve, reject) => { ws.addEventListener("open", resolve, { once: true }); ws.addEventListener("error", reject, { once: true }); });

    let id = 0;
    const pending = new Map();
    const errors = [];
    ws.addEventListener("message", ({ data }) => {
      const message = JSON.parse(data);
      if (message.id && pending.has(message.id)) {
        pending.get(message.id)(message);
        pending.delete(message.id);
      } else if (message.method === "Runtime.consoleAPICalled" && message.params.type === "error") {
        errors.push(message.params.args.map((arg) => arg.value ?? arg.description ?? "").join(" "));
      } else if (message.method === "Runtime.exceptionThrown") {
        const details = message.params.exceptionDetails;
        errors.push(details.exception?.description ?? details.text);
      }
    });
    const cdp = (method, params = {}) => new Promise((resolve) => {
      const requestId = ++id;
      pending.set(requestId, resolve);
      ws.send(JSON.stringify({ id: requestId, method, params }));
    });
    await cdp("Page.enable");
    await cdp("Runtime.enable");
    await cdp("Page.navigate", { url: `http://127.0.0.1:${port}/projects` });

    const cases = [
      ["direct /projects and refresh", "/projects", {}, 9, "en", "dark", "all", "", 1],
      ["page 2", "/projects?page=2", {}, 9, "en", "dark", "all", "", 2],
      ["page 3", "/projects?page=3", {}, 2, "en", "dark", "all", "", 3],
      ["valid web category", "/projects?category=web", {}, 9, "en", "dark", "web", "", 1],
      ["valid mobile category", "/projects?category=mobile", {}, 3, "en", "dark", "mobile", "", 1],
      ["valid search", "/projects?search=awsali", {}, 1, "en", "dark", "all", "awsali", 1],
      ["combined search and category", "/projects?category=mobile&search=unismart", {}, 1, "en", "dark", "mobile", "unismart", 1],
      ["invalid category", "/projects?category=invalid", {}, 9, "en", "dark", "all", "", 1],
      ["invalid pagination", "/projects?page=999", {}, 9, "en", "dark", "all", "", 1],
      ["empty results", "/projects?search=portfolio-no-results-6f42", {}, 0, "en", "dark", "all", "portfolio-no-results-6f42", 1],
      ["saved Arabic and light theme", "/projects", { "portfolio-language": "ar", "portfolio-theme": "light" }, 9, "ar", "light", "all", "", 1],
      ["saved English and dark theme", "/projects", { "portfolio-language": "en", "portfolio-theme": "dark" }, 9, "en", "dark", "all", "", 1],
    ];

    for (const [label, route, preferences, cardCount, language, theme, category, query, page] of cases) {
      await t.test(label, async () => {
        errors.length = 0;
        await cdp("Runtime.evaluate", { expression: `localStorage.clear(); const preferences = ${JSON.stringify(preferences)}; Object.entries(preferences).forEach(([key,value]) => localStorage.setItem(key,value));` });
        await cdp("Page.navigate", { url: `http://127.0.0.1:${port}${route}` });
        let snapshot;
        for (let attempt = 0; attempt < 100; attempt++) {
          const expected = JSON.stringify({ cardCount, language, theme, category, query, page });
          const result = await cdp("Runtime.evaluate", { expression: `(() => { const expected=${expected}; const active=document.querySelector('.projects-filter[aria-pressed="true"]')?.dataset.filter || 'all'; const selectedPage=Number(document.querySelector('.pagination-page[aria-current="page"]')?.textContent || 1); const root=document.querySelector('#project-archive'); const currentQuery=document.querySelector('.archive-search input')?.value || ''; const currentTheme=document.documentElement.dataset.theme || (document.documentElement.classList.contains('dark') ? 'dark' : 'light'); const expectedDir=expected.language === 'ar' ? 'rtl' : 'ltr'; const ready=document.readyState === 'complete' && !!root && document.querySelectorAll('.project-gallery-card').length === expected.cardCount && (!!document.querySelector('.projects-empty') === (expected.cardCount === 0)) && active === expected.category && currentQuery === expected.query && selectedPage === expected.page && document.documentElement.lang === expected.language && root.getAttribute('dir') === expectedDir && currentTheme === expected.theme; return {ready, cardCount:document.querySelectorAll('.project-gallery-card').length, dir:root?.getAttribute('dir'), lang:document.documentElement.lang, theme:currentTheme, active, query:currentQuery, page:selectedPage}; })()` , returnByValue: true });
          snapshot = result.result.result.value;
          if (snapshot?.ready) break;
          await new Promise((resolve) => setTimeout(resolve, 100));
        }
        assert.ok(snapshot?.ready, `archive state settles after hydration: ${JSON.stringify(snapshot)}`);
        assert.equal(snapshot.cardCount, cardCount);
        assert.equal(snapshot.lang, language);
        assert.equal(snapshot.theme, theme);
        if (language === "ar") assert.equal(snapshot.dir, "rtl");
        assert.deepEqual(errors, [], `browser errors: ${errors.join(" | ")}`);
        if (label === "direct /projects and refresh") {
          errors.length = 0;
          await cdp("Page.reload", { ignoreCache: true });
          let refreshed;
          for (let attempt = 0; attempt < 50; attempt++) {
            const result = await cdp("Runtime.evaluate", { expression: `({archive:!!document.querySelector('#project-archive'), cards:document.querySelectorAll('.project-gallery-card').length, ready:document.readyState === 'complete'})`, returnByValue: true });
            refreshed = result.result?.result?.value;
            if (refreshed?.ready && refreshed.archive && refreshed.cards === 9) break;
            await new Promise((resolve) => setTimeout(resolve, 100));
          }
          if (refreshed) delete refreshed.ready;
          assert.deepEqual(refreshed, { archive: true, cards: 9 });
          assert.deepEqual(errors, [], `refresh browser errors: ${errors.join(" | ")}`);
        }
      });
    }

    const detailRoutes = (await readdir(path.join(root, "dist", "projects"), { withFileTypes: true })).filter((entry) => entry.isDirectory()).map((entry) => entry.name);
    await t.test("all twenty case-study documents open directly", async (routeTest) => {
      for (const projectId of detailRoutes) {
        await routeTest.test(projectId, async () => {
          errors.length = 0;
          await cdp("Page.navigate", { url: `http://127.0.0.1:${port}/projects/${projectId}` });
          let snapshot;
          for (let attempt = 0; attempt < 35; attempt++) {
            const result = await cdp("Runtime.evaluate", { expression: `({path:location.pathname,title:document.title,heading:document.querySelector('.case-study h1')?.textContent.trim(),hidden:document.documentElement.classList.contains('detail-entry')})`, returnByValue: true });
            snapshot = result.result.result.value;
            if (snapshot?.heading && !snapshot.hidden) break;
            await new Promise((resolve) => setTimeout(resolve, 100));
          }
          assert.equal(snapshot.path, `/projects/${projectId}`);
          assert.ok(snapshot.heading, `case-study heading renders for ${projectId}`);
          assert.match(snapshot.title, /Project Case Study/);
          assert.deepEqual(errors, [], `browser errors: ${errors.join(" | ")}`);
        });
      }
      await routeTest.test("trailing slash resolves to the same case study", async () => {
        errors.length = 0;
        await cdp("Page.navigate", { url: `http://127.0.0.1:${port}/projects/awsali/` });
        let snapshot;
        for (let attempt = 0; attempt < 35; attempt++) {
          const result = await cdp("Runtime.evaluate", { expression: `({path:location.pathname,title:document.title,heading:document.querySelector('.case-study h1')?.textContent.trim()})`, returnByValue: true });
          snapshot = result.result.result.value;
          if (snapshot?.heading) break;
          await new Promise((resolve) => setTimeout(resolve, 100));
        }
        assert.equal(snapshot.heading, "Awsali — Vehicle QR Platform");
        assert.match(snapshot.title, /Awsali.*Project Case Study/);
        assert.deepEqual(errors, [], `browser errors: ${errors.join(" | ")}`);
      });
    });

    await t.test("mobile navigation opens without browser errors", async () => {
      errors.length = 0;
      await cdp("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
      await cdp("Page.navigate", { url: `http://127.0.0.1:${port}/` });
      await new Promise((resolve) => setTimeout(resolve, 900));
      await cdp("Runtime.evaluate", { expression: `document.querySelector('.menu-toggle')?.click()` });
      const menu = await cdp("Runtime.evaluate", { expression: `({open:document.querySelector('.menu-toggle')?.getAttribute('aria-expanded'),navigation:!!document.querySelector('#mobile-navigation'),links:document.querySelectorAll('#mobile-navigation a').length})`, returnByValue: true });
      assert.equal(menu.result.result.value.open, "true");
      assert.ok(menu.result.result.value.navigation);
      assert.ok(menu.result.result.value.links >= 6);
      assert.deepEqual(errors, [], `browser errors: ${errors.join(" | ")}`);
      await cdp("Emulation.clearDeviceMetricsOverride");
    });

    await t.test("Services render, expand, localize, and fit narrow screens", async () => {
      errors.length = 0;
      await cdp("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
      await cdp("Page.navigate", { url: `http://127.0.0.1:${port}/` });
      await cdp("Runtime.evaluate", { expression: `window.__servicesHydrated = new Promise(resolve => document.addEventListener('portfolio:mounted', resolve, {once:true}))` });
      await cdp("Runtime.evaluate", { expression: `document.querySelector('a[href="#services"]')?.click()` });
      await cdp("Runtime.evaluate", { expression: `window.__servicesHydrated.then(() => true)`, awaitPromise: true });
      let state;
      for (let attempt = 0; attempt < 50; attempt++) {
        const result = await cdp("Runtime.evaluate", { expression: `(() => { const root=document.querySelector('#services'); return {ready:!!root&&root.querySelectorAll('.service-bento-card').length===6,heading:root?.querySelector('.services-intro h2')?.textContent,dir:root?.getAttribute('dir')}; })()`, returnByValue: true });
        state = result.result.result.value;
        if (state?.ready) break;
        await new Promise((resolve) => setTimeout(resolve, 100));
      }
      assert.equal(state.ready, true, JSON.stringify(state));
      assert.equal(state.dir, "ltr");
      assert.match(state.heading, /Engineering solutions\./);
      const cardAction = await cdp("Runtime.evaluate", { expression: `(() => { const card=document.querySelector('#services .service-bento-card'); const summary=card?.querySelector('summary'); summary?.click(); const contact=card?.querySelector('.service-card-details a')?.getAttribute('href'); return {open:card?.open,title:summary?.getAttribute('aria-label'),contact}; })()`, returnByValue: true });
      assert.equal(cardAction.result.result.value.open, true);
      assert.match(cardAction.result.result.value.title, /Web Development/);
      assert.equal(cardAction.result.result.value.contact, "#contact");
      const switched = await cdp("Runtime.evaluate", { expression: `document.querySelector('.language-switch')?.click()` });
      void switched;
      let arabic;
      for (let attempt = 0; attempt < 25; attempt++) {
        const result = await cdp("Runtime.evaluate", { expression: `({lang:document.documentElement.lang,heading:document.querySelector('#services h2')?.innerText,dir:document.querySelector('#services')?.getAttribute('dir')})`, returnByValue: true });
        arabic = result.result.result.value;
        if (arabic.lang === "ar" && arabic.dir === "rtl" && /نُهندس الحلول/.test(arabic.heading ?? "")) break;
        await new Promise((resolve) => setTimeout(resolve, 100));
      }
      assert.equal(arabic.lang, "ar");
      assert.equal(arabic.dir, "rtl");
      assert.match(arabic.heading, /نُهندس الحلول/);
      await new Promise((resolve) => setTimeout(resolve, 250));
      await cdp("Runtime.evaluate", { expression: `document.querySelector('.services-conversion>a')?.click()` });
      await new Promise((resolve) => setTimeout(resolve, 250));
      const contactPath = await cdp("Runtime.evaluate", { expression: `({href:document.querySelector('.services-conversion>a')?.getAttribute('href'),target:!!document.querySelector('#contact')})`, returnByValue: true });
      assert.deepEqual(contactPath.result.result.value, { href: "#contact", target: true });
      await cdp("Runtime.evaluate", { expression: `document.querySelector('.theme-switch')?.click()` });
      await new Promise((resolve) => setTimeout(resolve, 250));
      const theme = await cdp("Runtime.evaluate", { expression: `document.documentElement.dataset.theme`, returnByValue: true });
      assert.equal(theme.result.result.value, "light");
      let narrow;
      for (const width of [390, 320]) {
        await cdp("Emulation.setDeviceMetricsOverride", { width, height: 844, deviceScaleFactor: 1, mobile: true });
        narrow = await cdp("Runtime.evaluate", { expression: `({width:${width},viewport:document.documentElement.clientWidth,scroll:document.documentElement.scrollWidth,cards:document.querySelectorAll('#services .service-bento-card').length,principles:document.querySelectorAll('.engineering-principles li').length})`, returnByValue: true });
        assert.equal(narrow.result.result.value.scroll, narrow.result.result.value.viewport, `horizontal overflow at ${width}px`);
        assert.equal(narrow.result.result.value.cards, 6);
        assert.equal(narrow.result.result.value.principles, 5);
      }
      await cdp("Runtime.evaluate", { expression: `document.querySelector('.language-switch')?.click();document.querySelector('.theme-switch')?.click()` });
      await cdp("Runtime.evaluate", { expression: `new Promise(resolve => setTimeout(resolve, 120))`, awaitPromise: true });
      const restored = await cdp("Runtime.evaluate", { expression: `({lang:document.documentElement.lang,theme:document.documentElement.dataset.theme})`, returnByValue: true });
      assert.deepEqual(restored.result.result.value, { lang: "en", theme: "dark" });
      assert.deepEqual(errors, [], `browser errors: ${errors.join(" | ")}`);
      await cdp("Emulation.clearDeviceMetricsOverride");
    });

    await t.test("project details return path", async () => {
      errors.length = 0;
      await cdp("Page.navigate", { url: `http://127.0.0.1:${port}/projects?page=2` });
      await new Promise((resolve) => setTimeout(resolve, 700));
      await cdp("Page.navigate", { url: `http://127.0.0.1:${port}/projects/awsali?returnTo=%2Fprojects%3Fpage%3D2` });
      await new Promise((resolve) => setTimeout(resolve, 1100));
      const detail = await cdp("Runtime.evaluate", { expression: `({href:document.querySelector('.case-back')?.getAttribute('href'),returnTo:document.querySelector('.case-study')?.dataset.returnTo,search:location.search,title:document.title,heading:document.querySelector('.case-study h1')?.textContent})`, returnByValue: true });
      assert.match(detail.result.result.value.href, /page=2/, JSON.stringify(detail.result.result.value));
      await cdp("Runtime.evaluate", { expression: `document.querySelector('.case-hero-art')?.click()` });
      const lightbox = await cdp("Runtime.evaluate", { expression: `({open:document.querySelector('.case-lightbox')?.open,image:!!document.querySelector('.case-lightbox img')})`, returnByValue: true });
      assert.deepEqual(lightbox.result.result.value, { open: true, image: true });
      await cdp("Runtime.evaluate", { expression: `document.querySelector('.case-lightbox-next')?.click()` });
      const nextImage = await cdp("Runtime.evaluate", { expression: `document.querySelector('.case-lightbox img')?.getAttribute('src')`, returnByValue: true });
      assert.match(nextImage.result.result.value, /awsali-mobile-app\.webp/);
      await cdp("Input.dispatchKeyEvent", { type: "keyDown", key: "Escape", code: "Escape", windowsVirtualKeyCode: 27 });
      await cdp("Input.dispatchKeyEvent", { type: "keyUp", key: "Escape", code: "Escape", windowsVirtualKeyCode: 27 });
      const closed = await cdp("Runtime.evaluate", { expression: `({open:document.querySelector('.case-lightbox')?.open,focusRestored:document.activeElement?.matches('.case-hero-art')})`, returnByValue: true });
      assert.equal(closed.result.result.value.open, false);
      let focusRestored = closed.result.result.value.focusRestored;
      for (let attempt = 0; attempt < 15 && !focusRestored; attempt++) {
        await new Promise((resolve) => setTimeout(resolve, 50));
        const focus = await cdp("Runtime.evaluate", { expression: `document.activeElement?.matches('.case-hero-art')`, returnByValue: true });
        focusRestored = focus.result.result.value;
      }
      assert.equal(focusRestored, true);
      await cdp("Runtime.evaluate", { expression: `document.querySelector('.case-project-nav .case-next')?.click()` });
      let nextProject;
      for (let attempt = 0; attempt < 35; attempt++) {
        const result = await cdp("Runtime.evaluate", { expression: `({path:location.pathname,title:document.title})`, returnByValue: true });
        nextProject = result.result.result.value;
        if (nextProject.path === "/projects/call99" && /CALL99/.test(nextProject.title)) break;
        await new Promise((resolve) => setTimeout(resolve, 100));
      }
      assert.equal(nextProject.path, "/projects/call99");
      assert.match(nextProject.title, /CALL99/);
      await cdp("Runtime.evaluate", { expression: `history.back()` });
      await new Promise((resolve) => setTimeout(resolve, 350));
      await cdp("Runtime.evaluate", { expression: `history.back()` });
      let archive;
      for (let attempt = 0; attempt < 50; attempt++) {
        archive = await cdp("Runtime.evaluate", { expression: `({url:location.pathname+location.search,page:Number(document.querySelector('.pagination-page[aria-current="page"]')?.textContent || 1), cards:document.querySelectorAll('.project-gallery-card').length, root:document.querySelector('#root')?.innerText.slice(0,400), htmlLength:document.querySelector('#root')?.innerHTML.length})`, returnByValue: true });
        if (archive.result.result.value.url === "/projects?page=2" && archive.result.result.value.cards === 9 && archive.result.result.value.page === 2) break;
        await new Promise((resolve) => setTimeout(resolve, 100));
      }
      assert.equal(archive.result.result.value.url, "/projects?page=2");
      assert.equal(archive.result.result.value.page, 2, `returned archive state: ${JSON.stringify(archive.result.result.value)}`);
      assert.equal(archive.result.result.value.cards, 9, `returned archive state: ${JSON.stringify(archive.result.result.value)}`);
      assert.deepEqual(errors, [], `browser errors: ${errors.join(" | ")}`);
    });

    await t.test("unknown project routes fall back without hydration errors", async () => {
      errors.length = 0;
      await cdp("Page.navigate", { url: `http://127.0.0.1:${port}/projects/not-a-public-project` });
      let route;
      for (let attempt = 0; attempt < 50; attempt++) {
        const result = await cdp("Runtime.evaluate", { expression: `({path:location.pathname,archive:!!document.querySelector('#project-archive')})`, returnByValue: true });
        route = result.result.result.value;
        if (route.path === "/projects" && route.archive) break;
        await new Promise((resolve) => setTimeout(resolve, 100));
      }
      assert.deepEqual(route, { path: "/projects", archive: true });
      assert.deepEqual(errors, [], `browser errors: ${errors.join(" | ")}`);
    });

    await t.test("reduced motion preference disables decorative transitions", async () => {
      await cdp("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
      await cdp("Page.navigate", { url: `http://127.0.0.1:${port}/projects/awsali` });
      let motion;
      for (let attempt = 0; attempt < 30; attempt++) {
        motion = await cdp("Runtime.evaluate", { expression: `(() => { const frame=document.querySelector('.case-browser-frame'); return frame ? {matches:matchMedia('(prefers-reduced-motion: reduce)').matches,duration:getComputedStyle(frame).transitionDuration} : null; })()`, returnByValue: true });
        if (motion.result.result.value) break;
        await new Promise((resolve) => setTimeout(resolve, 100));
      }
      assert.equal(motion.result.result.value.matches, true);
      assert.ok(Number.parseFloat(motion.result.result.value.duration) <= 0.001, motion.result.result.value.duration);
      await cdp("Emulation.setEmulatedMedia", { features: [] });
    });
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
