# ironbrew1 deobfuscator

6k lines of pure js poetry.
supports luau, roblox and universal runtime mode 

usage: node devert/src/devirt.js <obfuscated.luau> <out.luau>

On Linux or macOS, the bundled `.exe` tools require Wine. Install Wine and run
with `WINE=wine node devert/src/devirt.js <obfuscated.luau> <out.luau>` (use
the Wine executable's path in `WINE` if it is not on `PATH`).
Wine runs cap fallback closure probing and capture time (24 calls, 8192 work
units, 120 seconds by default). Tune them with `DEVIRT_PROBE_CALLS`,
`DEVIRT_PROBE_WORK`, and `DEVIRT_CAPTURE_SECONDS`. Set
`DEVIRT_FULL_PROBES=1` to restore the native limits. Raising these
limits can make captures take significantly longer for trusted inputs.

To run on Windows in GitHub Actions, dispatch `Devirtualize Luau (Windows)`
from the Actions tab and set `source_path` to a `.luau` file committed on the
selected branch. The result is uploaded as the `devirt-output` artifact.

credits: <br>,
custom-luau-cli : really good cli <br> [semantic-lifter](https://github.com/luawl/semantic-lifter) : really good lifter
