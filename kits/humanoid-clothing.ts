// Build and release the clothes for the humanoid bodies (kits/humanoid-clothing.md):
//   ASSET_TOOLING_BLENDER=<blender> bun kits/humanoid-clothing.ts [--textures full|half]
// asset-tooling's figures wear the same garments, so the script and the recipes are there: scripts/build-humanoid-clothing.ts.
import path from "node:path";
import { writeFile } from "node:fs/promises";
import { buildHumanoidClothing } from "asset-tooling/scripts/build-humanoid-clothing.ts";
import { releaseKit } from "./release.ts";

/** What the kit may cost. The download is the whole library; a game loads what is worn. */
export const BUDGET = { materials: 18, textureMemoryMB: 8.5, downloadMB: 100 };

if (import.meta.main) await releaseKit({
  name: "humanoid-clothing", budget: BUDGET,
  build: async (options) => {
    const built = await buildHumanoidClothing(options);
    await writeFile(path.join(options.outDir, "descriptor.json"), `${JSON.stringify(built.descriptor, null, 2)}\n`);
    return built;
  },
});
