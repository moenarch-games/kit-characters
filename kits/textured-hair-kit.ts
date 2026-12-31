// Build and release curly, coily and braided hair for the shared heads (kits/textured-hair-kit.md):
//   ASSET_TOOLING_BLENDER=<blender> bun kits/textured-hair-kit.ts [--textures full|half]
// It fits the heads and the skeleton that asset-tooling's figures are built from, so the script and the recipe are there: scripts/build-textured-hair-kit.ts.
import path from "node:path";
import { writeFile } from "node:fs/promises";
import { buildTexturedHairKit } from "asset-tooling/scripts/build-textured-hair-kit.ts";
import { useSharedGenerationCache } from "asset-tooling/scripts/generation-cache.ts";
import { releaseKit } from "./release.ts";

export const BUDGET = { materials: 2, textureMemoryMB: 2, downloadMB: 3 };

if (import.meta.main) await releaseKit({
  name: "textured-hair-kit", budget: BUDGET,
  build: async ({ outDir, log }) => {
    useSharedGenerationCache();
    const built = await buildTexturedHairKit({ outDir, log });
    await writeFile(path.join(outDir, "descriptor.json"), `${JSON.stringify(built.descriptor, null, 2)}\n`);
    return built;
  },
});
