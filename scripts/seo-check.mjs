// SEO/GEO structure check for the prerendered HTML, live or local:
//   node scripts/seo-check.mjs                     -> https://volnekridla.sk
//   node scripts/seo-check.mjs http://localhost:4173
// Prints one row per page and a pass score. Home-made checklist, not a Google
// metric: it only tells whether the markup is what we meant it to be.
const ORIGIN = process.argv[2] ?? "https://volnekridla.sk";
const PAGES = ["/", "/volne-kridla", "/o-mne", "/pre-skoly", "/fotogaleria", "/eshop"];

const strip = (s) => s.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
const count = (s, re) => (s.match(re) ?? []).length;

let passed = 0;
let total = 0;
for (const path of PAGES) {
  const res = await fetch(ORIGIN + path);
  const html = await res.text();
  const head = html.split("</head>")[0];
  const body = html.split('<div id="root">')[1] ?? "";
  const title = strip(head.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? "");
  const desc = head.match(/name="description" content="([^"]*)"/)?.[1] ?? "";
  const levels = [...body.matchAll(/<h([1-6])[\s>]/g)].map((m) => +m[1]);
  const skips = levels.filter((l, i) => i > 0 && l > levels[i - 1] + 1).length;
  const ld = [...html.matchAll(/application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  const types = [...ld.join(" ").matchAll(/"@type":"(\w+)"/g)].map((m) => m[1]);

  const checks = {
    "200": res.status === 200,
    "title 30-60": title.length >= 30 && title.length <= 60,
    "desc 70-160": desc.length >= 70 && desc.length <= 160,
    "1x h1": count(body, /<h1[\s>]/g) === 1,
    "no skips": skips === 0,
    "h2 <= 12": count(body, /<h2[\s>]/g) <= 12,
    "1x main": count(body, /<main[\s>]/g) === 1,
    footer: /<footer[\s>]/.test(body),
    "Person schema": types.includes("Person"),
    "Service schema": types.includes("Service"),
    "no dash in head": !/[—–]/.test(title + desc),
  };
  const ok = Object.values(checks).filter(Boolean).length;
  passed += ok;
  total += Object.keys(checks).length;
  const failed = Object.entries(checks).filter(([, v]) => !v).map(([k]) => k);
  console.log(
    `${path.padEnd(14)} ${ok}/${Object.keys(checks).length}  h2=${count(body, /<h2[\s>]/g)} article=${count(body, /<article[\s>]/g)} words=${strip(body).split(" ").length}` +
      (failed.length ? `  FAIL: ${failed.join(", ")}` : ""),
  );
}
console.log(`\nscore ${passed}/${total} (${Math.round((passed / total) * 100)} %)`);
