import { VERSION, type ExtensionAPI } from "@earendil-works/pi-coding-agent";
import { truncateToWidth } from "@earendil-works/pi-tui";

const LOGO = [
  "  ██████████████",
  "    ███    ███",
  "    ███    ███",
  "    ███    ███",
  "   ███      ████",
];

export default function (pi: ExtensionAPI) {
  pi.on("session_start", (_event, ctx) => {
    if (ctx.mode !== "tui") return;

    ctx.ui.setHeader((_tui, theme) => ({
      render(width: number) {
        const lines = LOGO.map((line) => theme.fg("accent", line));
        lines[lines.length - 1] += theme.fg("dim", `   pi v${VERSION}`);
        return ["", ...lines, ""].map((line) => truncateToWidth(line, width));
      },
      invalidate() {},
    }));
  });
}
