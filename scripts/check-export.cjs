const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const root = path.resolve(__dirname, "../out");
const prefix = process.env.NEXT_PUBLIC_BASE_PATH || "";
let checked = 0;
const pages = [
  "index.html",
  "blog/index.html",
  "privacy/index.html",
  "terms/index.html",
  "contact/index.html",
  "delete-account/index.html",
];
const blogDir = path.join(root, "blog");
if (fs.existsSync(blogDir)) {
  for (const entry of fs.readdirSync(blogDir, { withFileTypes: true })) {
    if (entry.isDirectory() && fs.existsSync(path.join(blogDir, entry.name, "index.html"))) {
      pages.push(`blog/${entry.name}/index.html`);
    }
  }
}
for (const page of pages) {
  const html = fs.readFileSync(path.join(root, page), "utf8");
  for (const match of html.matchAll(/(?:src|href)="(\/[^"#?]*)(?:[?#][^"]*)?"/g)) {
    const url = match[1];
    if (url.startsWith("//")) continue;
    assert(!prefix || url.startsWith(prefix + "/"), "Missing deployment base path: " + url);
    const file = path.join(root, decodeURIComponent(url.slice(prefix.length)));
    assert(fs.existsSync(file), "Missing exported asset or page: " + url);
    checked++;
  }
}
const landing = fs.readFileSync(path.join(root, "index.html"), "utf8");
assert(landing.includes('src="' + prefix + '/images/pouch-animation-base.png"'), "Pouch URL must include the deployment base path");
assert(fs.existsSync(path.join(root, "images/pouch-animation-base.png")), "Pouch artwork must be exported");
const manifest = JSON.parse(fs.readFileSync(path.join(root, "manifest.webmanifest"), "utf8"));
for (const icon of manifest.icons) {
  const file = icon.src.startsWith(prefix + "/") ? icon.src.slice(prefix.length) : icon.src;
  assert(fs.existsSync(path.join(root, file)), "Missing manifest icon");
}
for (const gallery of ["index.html", "brand-assets.html", "charts.html", "prototypes.html"]) assert(fs.existsSync(path.join(root, "branding", gallery)));
console.log("Passed: " + checked + " exported links/assets, manifest icons and branding galleries.");
