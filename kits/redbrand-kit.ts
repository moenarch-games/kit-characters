// Build and release the Redbrand bandits' clothes on the male figure (kits/redbrand-kit.md):
//   ASSET_TOOLING_BLENDER=<blender> bun kits/redbrand-kit.ts [--textures full|half]
// It fits the heads and the skeleton that asset-tooling's figures are built from, so the script and the recipe are there: scripts/build-redbrand-kit.ts.
import path from "node:path";
import { writeFile } from "node:fs/promises";
import { buildRedbrandKit } from "asset-tooling/scripts/build-redbrand-kit.ts";
import { useSharedGenerationCache } from "asset-tooling/scripts/generation-cache.ts";
import { releaseKit } from "./release.ts";

export const BUDGET = { materials: 11, textureMemoryMB: 17, downloadMB: 14 };

if (import.meta.main) await releaseKit({
  name: "redbrand-kit", budget: BUDGET,
  build: async ({ outDir, log }) => {
    useSharedGenerationCache();
    const built = await buildRedbrandKit({ outDir, log });
    await writeFile(path.join(outDir, "descriptor.json"), `${JSON.stringify(built.descriptor, null, 2)}\n`);
    return built;
  },
});
