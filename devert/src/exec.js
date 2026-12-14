"use strict";
const childProcess = require("child_process");

function command(exe, args) {
  if (process.platform !== "win32" && /\.exe$/i.test(exe)) {
    return [process.env.WINE || "wine", [exe, ...args]];
  }
  return [exe, args];
}

function spawnSync(exe, args, options) {
  const [cmd, argv] = command(exe, args);
  return childProcess.spawnSync(cmd, argv, options);
}

function execFileSync(exe, args, options) {
  const [cmd, argv] = command(exe, args);
  return childProcess.execFileSync(cmd, argv, options);
}

module.exports = { spawnSync, execFileSync };
