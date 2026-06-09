#!/usr/bin/env node
import { isKnownCommand, renderCommand } from "./core.js";

declare const process: {
  argv: string[];
  exitCode?: number;
};

const command = process.argv[2];
console.log(renderCommand(command));

if (!isKnownCommand(command)) {
  process.exitCode = 1;
}
