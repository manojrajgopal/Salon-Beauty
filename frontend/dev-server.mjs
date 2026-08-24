// Dev launcher that guarantees cwd = this frontend directory, so
// Tailwind/PostCSS content globs and config resolution match the
// production build exactly (avoids cwd drift when launched from the
// monorepo root).
import { spawn } from "node:child_process";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const here = dirname(fileURLToPath(import.meta.url));
process.chdir(here);

const port = process.env.PORT || "3000";
const nextBin = join(here, "node_modules", "next", "dist", "bin", "next");

const child = spawn(process.execPath, [nextBin, "dev", "-p", port], {
  cwd: here,
  stdio: "inherit",
});

child.on("exit", (code) => process.exit(code ?? 0));
process.on("SIGTERM", () => child.kill("SIGTERM"));
process.on("SIGINT", () => child.kill("SIGINT"));
