// Mirror source edits into the separate Windows development runtime.
const fs = require("node:fs");
const path = require("node:path");
const source = path.resolve(__dirname, "..");
const runtime = path.resolve(process.argv[2] || ".");
if (path.basename(runtime) !== "RoboBuddy-runtime" || runtime === source) {
  throw new Error("Pass the separate RoboBuddy-runtime directory.");
}
if (!fs.existsSync(path.join(runtime, "package.json"))) {
  throw new Error("Runtime directory does not contain the project.");
}
const directories = ["app", "components", "content", "lib", "prisma", "public", "services", "types"];
const configs = new Set(["middleware.ts", "next.config.ts", "tailwind.config.ts", "postcss.config.mjs", "tsconfig.json"]);
const pending = new Map();
function schedule(relative) {
  if (!relative || path.isAbsolute(relative) || relative.split(/[\\/]/).includes("..")) return;
  clearTimeout(pending.get(relative));
  pending.set(relative, setTimeout(() => {
    pending.delete(relative);
    try {
      const from = path.join(source, relative);
      const to = path.join(runtime, relative);
      if (!fs.existsSync(from)) return;
      if (fs.statSync(from).isDirectory()) {
        fs.cpSync(from, to, { recursive: true });
      } else {
        fs.mkdirSync(path.dirname(to), { recursive: true });
        fs.copyFileSync(from, to);
      }
      console.log("Synced", relative);
    } catch (error) {
      console.error("Sync failed", relative, error.message);
    }
  }, 300));
}
for (const dir of directories) {
  fs.watch(path.join(source, dir), { recursive: true }, (_, filename) => {
    if (filename) schedule(path.join(dir, filename.toString()));
  });
}
fs.watch(source, (_, filename) => {
  if (filename && configs.has(filename.toString())) schedule(filename.toString());
});
console.log("Watching RoboBuddy source:", source);
