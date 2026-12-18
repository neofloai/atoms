'use strict';

var child_process = require('child_process');
var fs = require('fs');
var path = require('path');

// src/review/vite.ts

// src/review/core/schema.ts
var REVIEW_HOST_TAG = "atoms-review-root";

// src/review/vite.ts
var VIRTUAL_ID = "virtual:atoms-review";
var RESOLVED_ID = `\0${VIRTUAL_ID}`;
function isReviewRequested(mode, env = process.env) {
  return mode === "review" || /^(on|1|true|yes)$/i.test(env.ATOMS_REVIEW ?? "");
}
function commitOf(root) {
  const fromCi = process.env.VERCEL_GIT_COMMIT_SHA ?? process.env.GITHUB_SHA ?? process.env.CODEBUILD_RESOLVED_SOURCE_VERSION ?? process.env.COMMIT_REF;
  if (fromCi) return fromCi.slice(0, 7);
  try {
    return child_process.execSync("git rev-parse --short HEAD", { cwd: root, stdio: ["ignore", "pipe", "ignore"] }).toString().trim() || void 0;
  } catch {
    return void 0;
  }
}
function describeProject(root, options = {}) {
  let pkg = {};
  try {
    pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
  } catch {
  }
  const name = options.name ?? pkg.name ?? root.split(/[\\/]/).pop() ?? "app";
  const project = { name, builtAt: (/* @__PURE__ */ new Date()).toISOString() };
  if (pkg.version && pkg.version !== "0.0.0") project.version = pkg.version;
  const commit = commitOf(root);
  if (commit) project.commit = commit;
  return project;
}
function atomsReview(options = {}) {
  let isOn = false;
  let isBuild = false;
  let mountOptions = { project: { name: "app" } };
  return {
    name: "atoms-review",
    config(_config, env) {
      isOn = options.enabled ?? isReviewRequested(env.mode);
      isBuild = env.command === "build";
      if (!isOn) return void 0;
      return { build: { rolldownOptions: { output: { keepNames: true } } } };
    },
    configResolved(config) {
      if (!isOn) return;
      mountOptions = { project: describeProject(config.root, options), ...options.hosts?.length ? { hosts: options.hosts } : {} };
      config.logger.info(`
  Atoms Review is ON: this ${isBuild ? "build" : "server"} includes review mode. Deploy it as a demo, never as production.
`);
    },
    resolveId(id) {
      return isOn && id === VIRTUAL_ID ? RESOLVED_ID : void 0;
    },
    load(id) {
      if (id !== RESOLVED_ID) return void 0;
      return `import { mountReview } from '@neofloai/atoms/review';
mountReview(${JSON.stringify(mountOptions)});
`;
    },
    transformIndexHtml: {
      // Before Vite reads the page's scripts, so it bundles this one like the app's own.
      order: "pre",
      handler() {
        if (!isOn) return void 0;
        return [{ tag: "script", attrs: { type: "module" }, children: `import '${VIRTUAL_ID}';`, injectTo: "body" }];
      }
    },
    generateBundle(_output, bundle) {
      if (isOn || !isBuild) return;
      for (const file of Object.values(bundle)) {
        const text = file.type === "chunk" ? file.code : typeof file.source === "string" ? file.source : "";
        if (text.includes(REVIEW_HOST_TAG)) {
          this.error(
            `${file.fileName} contains Atoms Review, but this is not a review build. Review mode reaches an app only through atomsReview(): something in the app imports '@neofloai/atoms/review' directly. Remove that import.`
          );
        }
      }
    }
  };
}

exports.atomsReview = atomsReview;
exports.describeProject = describeProject;
exports.isReviewRequested = isReviewRequested;
//# sourceMappingURL=vite.js.map
//# sourceMappingURL=vite.js.map