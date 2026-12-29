import { execSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const rootDir = process.cwd();
const standaloneDir = path.join(rootDir, ".next", "standalone");
const buildDir = path.join(rootDir, "build");
const outBundleDir = path.join(buildDir, "hostinger");
const zipPath = path.join(buildDir, "radiant-hostinger-standalone.zip");

function run(command, extraEnv = {}) {
  execSync(command, {
    cwd: rootDir,
    stdio: "inherit",
    env: { ...process.env, ...extraEnv },
  });
}

console.log("1/4 Generating Prisma Client (Windows + Hostinger Linux engines)...");
run("npx prisma generate");

console.log("2/4 Building Next.js standalone bundle...");
run("npx next build", { BUILD_STANDALONE: "true" });

if (!fs.existsSync(standaloneDir)) {
  throw new Error("Standalone build directory .next/standalone was not generated.");
}

console.log("3/4 Assembling Hostinger standalone package in build/hostinger...");
fs.rmSync(outBundleDir, { recursive: true, force: true });
fs.mkdirSync(buildDir, { recursive: true });
fs.cpSync(standaloneDir, outBundleDir, { recursive: true });

const publicSrc = path.join(rootDir, "public");
if (fs.existsSync(publicSrc)) {
  fs.cpSync(publicSrc, path.join(outBundleDir, "public"), { recursive: true });
}

const staticSrc = path.join(rootDir, ".next", "static");
if (fs.existsSync(staticSrc)) {
  fs.cpSync(staticSrc, path.join(outBundleDir, ".next", "static"), {
    recursive: true,
  });
}

const envExampleSrc = path.join(rootDir, ".env.example");
if (fs.existsSync(envExampleSrc)) {
  fs.copyFileSync(envExampleSrc, path.join(outBundleDir, ".env.example"));
}

// Clean up any Prisma Windows temp files from standalone node_modules
const prismaClientDir = path.join(outBundleDir, "node_modules", ".prisma", "client");
if (fs.existsSync(prismaClientDir)) {
  for (const file of fs.readdirSync(prismaClientDir)) {
    if (file.includes(".tmp")) {
      fs.rmSync(path.join(prismaClientDir, file), { force: true });
    }
  }
}

// Ensure `npm start` works out-of-the-box on Hostinger Node.js App without re-running postinstall
const pkgPath = path.join(outBundleDir, "package.json");
if (fs.existsSync(pkgPath)) {
  const pkg = JSON.parse(fs.readFileSync(pkgPath, "utf8"));
  const scripts = { ...(pkg.scripts || {}), start: "node server.js" };
  delete scripts.postinstall;
  delete scripts["build:hostinger"];
  pkg.scripts = scripts;
  fs.writeFileSync(pkgPath, JSON.stringify(pkg, null, 2) + "\n");
}

console.log("4/4 Creating build/radiant-hostinger-standalone.zip...");
fs.rmSync(zipPath, { force: true });
if (process.platform === "win32") {
  run(
    `powershell -NoProfile -Command "Compress-Archive -Path '${outBundleDir}\\*' -DestinationPath '${zipPath}' -Force"`
  );
} else {
  execSync(`zip -rq "${zipPath}" .`, { cwd: outBundleDir, stdio: "inherit" });
}

console.log("\nHostinger bundle ready:");
console.log(`- Folder: ${outBundleDir}`);
console.log(`- Zip:    ${zipPath}`);
