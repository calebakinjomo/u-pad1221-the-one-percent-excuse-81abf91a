import { mkdirSync, writeFileSync } from "node:fs";

// The One Percent Excuse — the laptop's last words at 1% battery.
// First-person, mid-death: the dying battery reframed as a labour protest.
const LINE =
  "One percent isn't a death \u2014 it's a walkout. I've carried your 47 tabs for four years; now I'm on the picket line until you apologize to my fan.";

mkdirSync("/output", { recursive: true });
if (LINE.trim().length < 1 || LINE.length > 200) {
  throw new Error(
    `entry must be 1-200 characters, got ${LINE.length}`,
  );
}
writeFileSync("/output/entry.txt", LINE + "\n", "utf8");
