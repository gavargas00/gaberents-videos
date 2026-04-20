import path from "path";
import fs from "fs";
import { bundle } from "@remotion/bundler";
import { renderMedia, selectComposition } from "@remotion/renderer";

const TEMPLATE_MAP: Record<string, string> = {
  "weekly-scam-report": "WeeklyScamReport",
};

async function main() {
  const args = process.argv.slice(2);
  const templateFlag = args.indexOf("--template");
  const templateSlug = templateFlag !== -1 ? args[templateFlag + 1] : null;

  if (!templateSlug || !TEMPLATE_MAP[templateSlug]) {
    console.error(
      `Usage: npx ts-node src/scripts/render.ts --template <name>\n` +
        `Available templates: ${Object.keys(TEMPLATE_MAP).join(", ")}`
    );
    process.exit(1);
  }

  const compositionId = TEMPLATE_MAP[templateSlug];
  const today = new Date().toISOString().slice(0, 10);
  const outputDir = path.join(process.cwd(), "output");
  const outputFile = path.join(outputDir, `${templateSlug}-${today}.mp4`);

  if (!fs.existsSync(outputDir)) fs.mkdirSync(outputDir, { recursive: true });

  console.log(`Bundling ${compositionId}...`);
  const bundled = await bundle({
    entryPoint: path.join(process.cwd(), "src/index.ts"),
    webpackOverride: (config) => config,
  });

  console.log(`Selecting composition "${compositionId}"...`);
  const composition = await selectComposition({
    serveUrl: bundled,
    id: compositionId,
    inputProps: {},
  });

  console.log(`Rendering to ${outputFile}...`);
  await renderMedia({
    composition,
    serveUrl: bundled,
    codec: "h264",
    outputLocation: outputFile,
    inputProps: {},
    onProgress: ({ progress }) => {
      process.stdout.write(`\rRendering: ${Math.round(progress * 100)}%`);
    },
  });

  console.log(`\nDone → ${outputFile}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
