const fs = require("fs");
const path = require("path");

const outDir = path.join(__dirname, "..", "out");

// Internal pages that need link rewriting
const internalPages = ["chicago", "naples", "private-events", "contact"];

function fixFile(filePath) {
  let content = fs.readFileSync(filePath, "utf-8");

  const relPath = path.relative(outDir, filePath);
  const depth = relPath.split(path.sep).length - 1;
  const prefix = depth > 0 ? "../".repeat(depth) : "./";

  // Determine locale context from file path
  const fileName = path.basename(filePath, ".html");
  const parentDir = path.basename(path.dirname(filePath));
  let locale = "sr"; // default
  if (parentDir === "en" || fileName === "en") locale = "en";

  // --- Fix asset paths ---
  if (depth > 0) {
    // For nested pages, replace ./ references to _next and images
    content = content.replace(/"\.\/_next\//g, `"${prefix}_next/`);
    content = content.replace(/'\.\/_next\//g, `'${prefix}_next/`);
    content = content.replace(/"\.\/images\//g, `"${prefix}images/`);
    content = content.replace(/'\.\/images\//g, `'${prefix}images/`);
  }

  // Fix any remaining absolute /images/ paths in attributes
  content = content.replace(/src="\/images\//g, `src="${prefix}images/`);
  content = content.replace(/href="\/images\//g, `href="${prefix}images/`);

  // --- Fix internal page links ---
  // These appear in HTML attributes AND in RSC/JSON payloads

  for (const page of internalPages) {
    if (depth === 0) {
      // Root level files (sr.html, en.html, index.html)
      // /chicago -> sr/chicago.html (or en/chicago.html)
      const replacement = `${locale}/${page}.html`;

      // HTML attributes: href="/chicago"
      content = content.replace(
        new RegExp(`href="/${page}"`, "g"),
        `href="${replacement}"`,
      );
      // RSC payload JSON: "href":"/chicago" or "/chicago"
      content = content.replace(
        new RegExp(`"/${page}"`, "g"),
        `"${replacement}"`,
      );
    } else {
      // Nested files (sr/chicago.html, en/naples.html, etc.)
      // /chicago -> chicago.html (same directory)
      const replacement = `${page}.html`;

      content = content.replace(
        new RegExp(`href="/${page}"`, "g"),
        `href="${replacement}"`,
      );
      content = content.replace(
        new RegExp(`"/${page}"`, "g"),
        `"${replacement}"`,
      );
    }
  }

  // Fix home link: "/" -> index.html or ../index.html
  if (depth === 0) {
    // Root: href="/" -> href="index.html"
    content = content.replace(/href="\/"/g, 'href="index.html"');
    // RSC payload
    content = content.replace(/"\/"/g, '"index.html"');
  } else {
    // Nested: href="/" -> href="../index.html"
    content = content.replace(/href="\/"/g, 'href="../index.html"');
    content = content.replace(/"\/"/g, '"../index.html"');
  }

  fs.writeFileSync(filePath, content, "utf-8");
  console.log(
    "Fixed:",
    path.relative(outDir, filePath),
    `(depth: ${depth}, locale: ${locale})`,
  );
}

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (entry.name.endsWith(".html")) fixFile(full);
  }
}

walk(outDir);
console.log("All paths fixed for static deployment.");
