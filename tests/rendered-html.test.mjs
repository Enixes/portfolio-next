import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import test from "node:test";

async function render(path = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(new Request(new URL(path, "http://localhost"), { headers: { accept: "text/html" } }), {
    ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) },
  }, { waitUntil() {}, passThroughOnException() {} });
}

function assertChime(html) {
  assert.equal((html.match(/class="furin-button"/g) ?? []).length, 1);
  assert.match(html, /<header class="preview-header floating-header"[^>]*>.*?class="furin-button"[^>]*aria-pressed="false".*?class="furin-bell"/s);
}

test("renders the afternoon board, contact channels, and section routes", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  const html = await response.text();
  assert.match(html, /An afternoon at the board/);
  assert.match(html, /room\/afternoon-studio\.webp/);
  assert.doesNotMatch(html, /war-room-silhouettes-hires\.png|war-room-environment-anime\.jpg|Systems war room/);
  assert.doesNotMatch(html, /hero-interaction-guide|Click once|Double click|Explore board/);
  assert.match(html, /TailCache articles/);
  assert.doesNotMatch(html, /Field Notes · WIP/);
  for (const id of ["profile-board", "work-board", "blog-board", "life-board", "contact-board"]) {
    assert.match(html, new RegExp(`id="${id}"`));
  }
  assert.match(html, /href="https:\/\/drive\.google\.com\/file\/d\/1GbsD52GUO9m29iac8QobkqERYq1ABE1d\/view\?usp=sharing"/);
  assert.match(html, /class="contact-form-loading"/);
  assert.doesNotMatch(html, /name="email"/);
  for (const id of ["contact-email-chit", "contact-linkedin-chit", "contact-github-chit"]) {
    assert.match(html, new RegExp(`id="${id}"`));
  }
});

test("keeps the board story and expandable case content grounded", async () => {
  const [hero, controller, work, workPolish, room] = await Promise.all([
    readFile(new URL("../components/HeroPreview.tsx", import.meta.url), "utf8"),
    readFile(new URL("../components/BoardScrollController.tsx", import.meta.url), "utf8"),
    readFile(new URL("../components/WorkCvBoardPortal.tsx", import.meta.url), "utf8"),
    readFile(new URL("../components/WorkCaseBoardPolish.tsx", import.meta.url), "utf8"),
    stat(new URL("../public/room/afternoon-studio.webp", import.meta.url)),
  ]);
  assert.ok(room.size > 0 && room.size < 500_000);
  assert.match(hero, /HeroChitExperience/);
  assert.match(controller, /boardGeometry/);
  assert.match(controller, /root\.dataset\.introComplete = "true"/);
  assert.match(work, /20× trade throughput/);
  assert.match(work, /35%/);
  assert.match(work, /Proprietary work/);
  assert.match(work, /EvidenceStage/);
  assert.doesNotMatch(work, /Academic CV account/);
  assert.match(work, /aria-expanded=\{open\}/);
  assert.doesNotMatch(work, /work-skills-section|work-recognition-section|work-principles-section|This portfolio/);
  assert.match(workPolish, /window\.addEventListener\("wheel", onWheel/);
  assert.match(workPolish, /window\.addEventListener\("touchmove", onTouchMove/);
  assert.doesNotMatch(workPolish, /onPointerDown|is-dragging/);
});

test("the full profile is the default board and Journey is opt-in on both routes", async () => {
  const home = await (await render()).text();
  const resume = home.match(/<nav class="resume-file"[^>]*>(.*?)<\/nav>/s)?.[1] ?? "";
  assert.match(resume, /href="https:\/\/drive\.google\.com[^"]+"[^>]*>Résumé/);
  assert.match(resume, /href="\/profile"[^>]*>Academic CV<\/a>/);
  for (const name of ["dock-links", "dock-paper-map"]) {
    const menu = home.match(new RegExp('<nav [^>]*class="' + name + '"[^>]*>(.*?)</nav>', "s"))?.[1];
    assert.ok(menu);
    assert.doesNotMatch(menu, /href="\/profile"/);
  }
  assert.match(home, /class="board-zone board-zone-profile" href="#profile-board"/);
  assert.doesNotMatch(home, /class="profile-zone-link"|chime\.svg/);
  assert.match(home, /id="profile-board-story-title"/);
  const dock = home.match(/<div class="floating-dock">(.*?)<\/header>/s)?.[1] ?? "";
  assert.match(dock, /class="dock-journey" hidden/);
  assert.doesNotMatch(home, /profile-playback-bar/);
  const response = await render("/profile");
  assert.equal(response.status, 200);
  const profile = await response.text();
  assert.match(profile, /<h1[^>]*>Asu Singh<\/h1>/);
  assert.match(profile, /class="journey-start" href="\/#journey"/);
  assert.match(home, /class="journey-start" href="#journey"/);
  assert.match(home, /<h2 class="profile-name">Asu Singh<\/h2>/);
  assert.match(profile, /class="floating-dock"/);
  assert.match(profile, /href="\/#work-board"/);
  for (const page of [home, profile]) {
    assertChime(page);
    assert.match(page, /Watch Journey/);
    assert.doesNotMatch(page, /profile-chit-toggle|class="academic-nav"/);
    assert.equal((page.match(/<dialog class="profile-photo-view"/g) ?? []).length, 3);
  }
  assert.match(profile, /Current research question/);
  assert.match(profile, /10\.5281\/zenodo\.24565888/);
  assert.match(profile, /Journal submission planned/);
  assert.match(profile, /10\.1007\/s12559-021-09848-3/);
  assert.match(profile, /Maharaja Agrasen[\s\S]+Holisol Logistics[\s\S]+ION Group[\s\S]+Independent research/);
  for (const text of [
    "8.25/10", "Boxy Buildcon", "Alazium", "IONathon XTP 1.0", "top three", "Player of the Tournament",
    "HackBMU", "JEE Advanced", "DST INSPIRE", "Certificate of Merit", "Technical skills", "JMH",
    "PL/SQL", "Metaheuristic optimization", "Codeforces", "ICPC", "230 members",
  ]) assert.ok(profile.includes(text) && home.includes(text), text);
  for (const id of ["research", "experience", "awards", "skills", "activities"]) {
    assert.ok(profile.includes(`href="#${id}"`) && profile.includes(`id="${id}"`), id);
  }
  assert.doesNotMatch(profile, /chime\.svg/);
  assert.doesNotMatch(profile, /war-room-intro|data-board-panel|profile-playback-control|profile-chit-toggle/);
});

test("each linked TailCache milestone renders an article at its own URL", async () => {
  const home = await (await render()).text();
  const paths = new Set(Array.from(home.matchAll(/href="(\/field-notes\/tailcache\/[^"]+)"/g), match => match[1]));
  assert.equal(paths.size, 6);
  const archive = await (await render("/field-notes")).text();
  assertChime(archive);
  assert.match(archive, /<h1[^>]*>Field Notes<\/h1>/);
  const dates = [...archive.matchAll(/<time dateTime="([^"]+)"/gi)].map(match => match[1]);
  assert.deepEqual(dates, ["2026-06-05", "2026-08-15", "2026-09-05", "2026-09-19", "2026-11-10", "2026-11-23"]);
  for (const path of paths) {
    const response = await render(path);
    assert.equal(response.status, 200);
    const html = await response.text();
    assert.match(html, /<h1[^>]*>[^<]+<\/h1>/);
    assertChime(html);
    assert.match(html, /From the lab notebook/);
    assert.match(html, /aria-label="Series navigation"/);
    assert.match(html, /href="\/field-notes"/);
    const schema = JSON.parse(html.match(/<script type="application\/ld\+json">(.*?)<\/script>/s)[1]);
    assert.equal(schema["@type"], "BlogPosting");
    assert.equal(schema.mainEntityOfPage, new URL(path, "https://enixes.dev").href);
  }
  assert.equal((await render("/field-notes/tailcache/missing-note")).status, 404);
});
