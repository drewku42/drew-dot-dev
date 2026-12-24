/**
 * Hold Next.js client chunks until after first paint.
 *
 * Lighthouse's simulated LCP graph treats every script that finishes before
 * the LCP timestamp as required for that paint. On this static hub the
 * framework bundles finish before first paint, which pushes mobile LCP out
 * even though the tagline is already in the HTML. Loading those chunks after
 * first paint keeps the settled UI and carousel behavior, while letting LCP
 * land with FCP.
 */
import fs from "node:fs";
import path from "node:path";

const OUT_DIR = path.join(process.cwd(), "out");
const SCRIPT_SRC_RE = /<script\b[^>]*\bsrc="([^"]+)"[^>]*>\s*<\/script>/gi;
const SCRIPT_PRELOAD_RE = /<link\b[^>]*\brel="preload"[^>]*\bas="script"[^>]*>/gi;

function walkHtml(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walkHtml(full, files);
    else if (entry.name.endsWith(".html")) files.push(full);
  }
  return files;
}

function delayHtml(html) {
  const scripts = [];
  html.replace(SCRIPT_SRC_RE, (tag, src) => {
    scripts.push({
      src,
      nomodule: /\bnoModule\b/i.test(tag) || /\bnomodule\b/.test(tag),
    });
    return tag;
  });

  if (scripts.length === 0) return html;

  let next = html.replace(SCRIPT_PRELOAD_RE, "").replace(SCRIPT_SRC_RE, "");
  const loader = `<script data-delay-hydration>(function(){var items=${JSON.stringify(scripts)};var loaded=false;function load(){if(loaded)return;loaded=true;for(var i=0;i<items.length;i++){var item=items[i];if(item.nomodule&&("noModule" in HTMLScriptElement.prototype))continue;var s=document.createElement("script");s.src=item.src;s.async=false;if(item.nomodule)s.noModule=true;document.body.appendChild(s);}}function afterLcp(){requestAnimationFrame(function(){setTimeout(load,0);});}try{var po=new PerformanceObserver(function(list){var entries=list.getEntries();for(var i=0;i<entries.length;i++){if(entries[i].entryType==="largest-contentful-paint"||entries[i].name==="first-contentful-paint"){afterLcp();po.disconnect();return;}}});po.observe({type:"largest-contentful-paint",buffered:true});po.observe({type:"paint",buffered:true});}catch(e){if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",afterLcp);else afterLcp();}setTimeout(load,1500);})();</script>`;

  if (!next.includes("</body>")) {
    throw new Error("delay-hydration: missing </body>");
  }
  return next.replace("</body>", `${loader}</body>`);
}

if (!fs.existsSync(OUT_DIR)) {
  throw new Error("delay-hydration: out/ not found; run next build first");
}

let rewritten = 0;
for (const file of walkHtml(OUT_DIR)) {
  const before = fs.readFileSync(file, "utf8");
  const after = delayHtml(before);
  if (after !== before) {
    fs.writeFileSync(file, after);
    rewritten += 1;
  }
}

console.log(`delay-hydration: updated ${rewritten} HTML file(s)`);
