// SPDX-License-Identifier: AGPL-3.0-only
import { execSync } from "node:child_process";
import { cpSync, readFileSync, rmSync, writeFileSync } from "node:fs";

const BROWSERS = ["firefox", "chrome"];

const readJson = (path) => JSON.parse(readFileSync(path, "utf8"));
const writeJson = (path, data) => writeFileSync(path, JSON.stringify(data, null, 4) + "\n");

function copyFiles(browser, outputDir) {
    rmSync(outputDir, { recursive: true, force: true });
    cpSync("shared", outputDir, { recursive: true });
    cpSync(browser, outputDir, { recursive: true });
}

function mergeManifests(browser, outputDir) {
    const manifest = { ...readJson("shared/manifest.json"), ...readJson(`${browser}/manifest.json`) };
    writeJson(`${outputDir}/manifest.json`, manifest);
    return manifest;
}

function createZip(browser, outputDir, version) {
    const filename = `youtube-tv-${browser}-${version}.zip`;
    execSync(`pnpm exec web-ext build --overwrite-dest --source-dir ${outputDir} --artifacts-dir dist --filename ${filename}`, { stdio: "inherit" });
}

for (const browser of BROWSERS) {
    const outputDir = `dist/${browser}`;

    copyFiles(browser, outputDir);
    const { version } = mergeManifests(browser, outputDir);
    createZip(browser, outputDir, version);
}
