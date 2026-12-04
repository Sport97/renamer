import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";

const directories = ["test", "test/internals"];

const files = directories.flatMap((directory) =>
  fs
    .readdirSync(directory, { withFileTypes: true })
    .filter((file) => file.isFile() && file.name.endsWith(".js"))
    .map((file) => path.join(directory, file.name)),
);

const result = spawnSync(
  process.execPath,
  ["node_modules/@75lb/nature/bin/cli.js", "test-runner", ...files],
  {
    stdio: "inherit",
  },
);

if (result.error) throw result.error;

process.exitCode = result.status ?? 1;
