import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const read = path => readFileSync(new URL("../" + path, import.meta.url), "utf8");
const profile = JSON.parse(read("src/profile.json"));

function required(value) {
  assert.equal(typeof value, "string");
  assert.ok(value.trim().length > 0, "Empty profile field");
}

function checkList(list) {
  assert.ok(Array.isArray(list) && list.length);
  list.forEach(required);
  assert.equal(new Set(list).size, list.length, "Duplicate entries");
}

test("contact and site origin are usable", () => {
  required(profile.name);
  assert.match(profile.email, /^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/);
  const url = new URL(profile.url);
  assert.equal(url.protocol, "https:");
  assert.equal(url.origin, profile.url, "Use an HTTPS origin without a trailing slash");
  checkList(profile.skills);
});

for (const locale of ["pt", "en"]) {
  test(locale + " has complete case studies with unique titles", () => {
    const content = profile[locale];
    for (const key of ["role", "headline", "intro"]) required(content[key]);
    assert.ok(Array.isArray(content.projects));
    checkList(content.projects.map(project => project.title));
    for (const project of content.projects) {
      for (const key of ["summary", "problem", "role", "solution", "impact"]) required(project[key]);
      checkList(project.tags);
    }
  });
}

test("the language switch and alternate URLs cover both locales", () => {
  const page = read("src/pages/index.tsx");
  const component = read("src/components/portfolio.tsx");
  for (const locale of ["pt-BR", "en", "x-default"]) {
    assert.ok(page.includes('hrefLang="' + locale + '"'));
  }
  assert.match(component, /locale=\{en \? "pt" : "en"\}/);
  assert.equal(profile.pt.projects.length, profile.en.projects.length);
});

test("release check rejects the demo domain, name and contact", { skip: process.env.CHECK_RELEASE !== "1" }, () => {
  assert.doesNotMatch(profile.url, /\.example\.com$/i);
  assert.doesNotMatch(profile.email, /@example\.com$/i);
  assert.notEqual(profile.name, "Alex Lima");
});
