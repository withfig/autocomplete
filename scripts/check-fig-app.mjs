import { existsSync } from "node:fs";
import { homedir } from "node:os";
import { join } from "node:path";

const candidates = [
  process.env.FIG_APP_PATH,
  "/Applications/Fig.app",
  join(homedir(), "Applications", "Fig.app"),
].filter(Boolean);

if (!candidates.some((path) => existsSync(path))) {
  console.warn(
    "Warning: the Fig desktop app was not found in /Applications or ~/Applications. " +
      "Spec previews need the app installed; download it from https://fig.io."
  );
}
