import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const OUT = path.join(ROOT, "out");
const CANONICAL_ORIGIN = "https://www.drewmeyer.dev";

const failures = [];
const checks = [];

function check(name, condition, detail = "") {
  if (condition) {
    checks.push(`PASS: ${name}`);
  } else {
    failures.push(`FAIL: ${name}${detail ? ` — ${detail}` : ""}`);
  }
}

function readOut(rel) {
  const full = path.join(OUT, rel);
  if (!fs.existsSync(full)) return null;
  return fs.readFileSync(full, "utf8");
}

function fileSize(rel) {
  const full = path.join(OUT, rel);
  if (!fs.existsSync(full)) return -1;
  return fs.statSync(full).size;
}

// 1. Required exported files
const requiredFiles = [
  "index.html",
  "writing/index.html",
  "404.html",
  "robots.txt",
  "sitemap.xml",
  "rss.xml",
  "sw.js",
  "favicon.ico",
  "icon-192.png",
  "icon-512.png",
  "apple-touch-icon.png",
  "og.jpg",
  "avatar.webp",
  "avatar.jpg",
];

for (const file of requiredFiles) {
  const sz = fileSize(file);
  check(`out/${file} exists`, sz > 0, `missing or empty (${sz}B)`);
}

// 2. HTML metadata, canonical, OG/Twitter, icons, and zero cross-route CSS leaks
const homeHtml = readOut("index.html") ?? "";
const writingHtml = readOut("writing/index.html") ?? "";
const notFoundHtml = readOut("404.html") ?? "";

check(
  "Home canonical URL",
  homeHtml.includes(`<link rel="canonical" href="${CANONICAL_ORIGIN}/"/>`),
  `expected canonical ${CANONICAL_ORIGIN}/`,
);
check(
  "Home og:image + twitter:image",
  homeHtml.includes(`property="og:image" content="${CANONICAL_ORIGIN}/og.jpg"`) &&
    homeHtml.includes(`name="twitter:image" content="${CANONICAL_ORIGIN}/og.jpg"`) &&
    homeHtml.includes(`name="twitter:card" content="summary_large_image"`),
);
check(
  "Home icon suite linked",
  homeHtml.includes(`href="/favicon.ico"`) &&
    homeHtml.includes(`href="/icon-192.png"`) &&
    homeHtml.includes(`href="/icon-512.png"`) &&
    homeHtml.includes(`rel="apple-touch-icon" href="/apple-touch-icon.png"`),
);
check(
  "Home preloads responsive 1280w-3840w AVIF hero",
  homeHtml.includes(`rel="preload" as="image" type="image/avif"`) &&
    homeHtml.includes(`1280.avif 1280w`) &&
    homeHtml.includes(`3840.avif 3840w`),
);

// Verify no duplicate preload links and no /writing/ stylesheet leaking onto /
const homeStylesheets = [...homeHtml.matchAll(/<link rel="stylesheet" href="([^"]+)"/g)].map((m) => m[1]);
const writingStylesheets = [...writingHtml.matchAll(/<link rel="stylesheet" href="([^"]+)"/g)].map((m) => m[1]);
const writingOnlyCss = writingStylesheets.filter((href) => !homeStylesheets.includes(href));
check(
  "Home does not preload /writing/-only CSS",
  writingOnlyCss.every((href) => !homeHtml.includes(href)),
  `found writing CSS referenced in home HTML`,
);

const homePreloads = [...homeHtml.matchAll(/<link rel="preload"[^>]+>/g)].map((m) => m[0]);
check(
  "No duplicate preload tags on /",
  new Set(homePreloads).size === homePreloads.length,
  `found duplicate preload tags`,
);

// Writing metadata must be distinct from homepage
check(
  "Writing canonical URL",
  writingHtml.includes(`<link rel="canonical" href="${CANONICAL_ORIGIN}/writing/"/>`),
);
check(
  "Writing distinct og:title, og:url, and og:image",
  writingHtml.includes(`property="og:title" content="Writing · Drew Meyer"`) &&
    writingHtml.includes(`property="og:url" content="${CANONICAL_ORIGIN}/writing/"`) &&
    writingHtml.includes(`property="og:image" content="${CANONICAL_ORIGIN}/og.jpg"`),
);

// 404 must be noindex
check(
  "404 page is noindex",
  notFoundHtml.includes(`name="robots" content="noindex`),
);

// Privacy guardrail: never expose personal mailto: links
check(
  "No mailto: links leaked on / or /writing/",
  !homeHtml.includes("mailto:") && !writingHtml.includes("mailto:"),
);

// 3. robots.txt & sitemap.xml
const robotsTxt = readOut("robots.txt") ?? "";
const sitemapXml = readOut("sitemap.xml") ?? "";
check(
  "robots.txt points to canonical sitemap",
  robotsTxt.includes(`Sitemap: ${CANONICAL_ORIGIN}/sitemap.xml`),
);
check(
  "sitemap.xml includes canonical root",
  sitemapXml.includes(`<loc>${CANONICAL_ORIGIN}/</loc>`),
);

// 4. Asset completeness & performance budgets
const siteSource = fs.readFileSync(path.join(ROOT, "content/site.ts"), "utf8");
const slugs = [...siteSource.matchAll(/slug:\s*"([^"]+)"/g)].map((m) => m[1]);
check("At least 1 scene defined in content/site.ts", slugs.length > 0);

const requiredVariants = ["1280.avif", "1920.avif", "3840.avif", "1280.webp", "1920.webp", "3840.webp"];
for (const slug of slugs) {
  for (const variant of requiredVariants) {
    const rel = `scenes/${slug}-${variant}`;
    const sz = fileSize(rel);
    check(`Scene variant ${rel} exists`, sz > 0, `missing from out/`);
  }
  const mobileAvifKb = Math.round(fileSize(`scenes/${slug}-1280.avif`) / 1024);
  check(
    `Mobile AVIF budget for ${slug} (${mobileAvifKb} KB <= 250 KB)`,
    mobileAvifKb > 0 && mobileAvifKb <= 250,
    `${mobileAvifKb} KB exceeds 250 KB`,
  );
}

const heroMobileKb = Math.round(fileSize(`scenes/${slugs[0]}-1280.avif`) / 1024);
check(
  `Hero mobile AVIF budget (${heroMobileKb} KB <= 120 KB)`,
  heroMobileKb > 0 && heroMobileKb <= 120,
  `${heroMobileKb} KB exceeds 120 KB`,
);

const avatarKb = Math.round(fileSize("avatar.webp") / 1024);
check(
  `Avatar WebP budget (${avatarKb} KB <= 30 KB)`,
  avatarKb > 0 && avatarKb <= 30,
  `${avatarKb} KB exceeds 30 KB`,
);

const ogKb = Math.round(fileSize("og.jpg") / 1024);
check(
  `OG image budget (${ogKb} KB <= 250 KB)`,
  ogKb > 0 && ogKb <= 250,
  `${ogKb} KB exceeds 250 KB`,
);

// 5. Vercel edge caching config validation
const vercelCfg = JSON.parse(fs.readFileSync(path.join(ROOT, "vercel.json"), "utf8"));
const headers = vercelCfg.headers ?? [];
check(
  "vercel.json sets immutable cache for /scenes/",
  headers.some(
    (h) =>
      h.source?.includes("/scenes/") &&
      h.headers?.some((kv) => kv.key === "Cache-Control" && kv.value.includes("immutable")),
  ),
);
check(
  "vercel.json disables stale caching on /sw.js",
  headers.some(
    (h) =>
      h.source === "/sw.js" &&
      h.headers?.some((kv) => kv.key === "Cache-Control" && kv.value.includes("max-age=0")),
  ),
);

console.log(`Site audit: ${checks.length} passed, ${failures.length} failed.`);
if (failures.length > 0) {
  for (const f of failures) console.error(`  ${f}`);
  process.exit(1);
}
