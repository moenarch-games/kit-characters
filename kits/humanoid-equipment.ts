// Build and release the things people hold and wear on the head (kits/humanoid-equipment.md):
//   ASSET_TOOLING_BLENDER=<blender> bun kits/humanoid-equipment.ts [--textures full|half]
// asset-tooling's figures wear the same things, so the script and the recipes are there: scripts/build-humanoid-equipment.ts.
import { buildHumanoidEquipment, EQUIPMENT_RELEASE } from "asset-tooling/scripts/build-humanoid-equipment.ts";
import { useSharedGenerationCache } from "asset-tooling/scripts/generation-cache.ts";
import { packDownloads } from "asset-tooling/scripts/pack-downloads.ts";
import { releaseKit } from "./release.ts";

/** What the kit may cost. Held things load one at a time on a hand, so each keeps its own material. */
export const BUDGET = { materials: 36, textureMemoryMB: 28, downloadMB: 5.7 };

if (import.meta.main) await releaseKit({
  name: EQUIPMENT_RELEASE, budget: BUDGET,
  build: async ({ outDir, log }) => {
    useSharedGenerationCache();
    const built = await buildHumanoidEquipment({ outDir, log });
    await packDownloads({ bundleDir: built.bundleDir, outDir, name: EQUIPMENT_RELEASE, log });
    return built;
  },
});
