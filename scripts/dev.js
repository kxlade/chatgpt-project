import { spawn } from "node:child_process";
import process from "node:process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const commands = [
    ["Frontend", [path.join(projectRoot, "node_modules/vite/bin/vite.js")]],
    ["Chat API", [path.join(projectRoot, "server/src/server.js")]],
];

let stopping = false;
const children = [];

function stopAll(exitCode = 0) {
    if (stopping) return;
    stopping = true;
    process.exitCode = exitCode;
    for (const child of children) {
        if (child.exitCode === null && child.signalCode === null) child.kill();
    }
}

for (const [name, args] of commands) {
    const child = spawn(process.execPath, args, {
        cwd: projectRoot,
        stdio: "inherit",
    });
    children.push(child);
    child.once("error", (error) => {
        console.error(`${name} failed to start: ${error.message}`);
        stopAll(1);
    });
    child.once("exit", (code) => {
        if (!stopping) {
            console.error(`${name} stopped${code === 0 ? "." : ` with exit code ${code ?? 1}.`}`);
            stopAll(code ?? 1);
        }
    });
}

process.once("SIGINT", () => stopAll(0));
process.once("SIGTERM", () => stopAll(0));
