// Build and release the humanoid animation kit (kits/humanoid-animations.md):
//   ASSET_TOOLING_PROCESSOR_CHECKOUT_3DLAB=<3d-lab checkout> ASSET_TOOLING_BLENDER=<blender> bun kits/humanoid-animations.ts
// Its clips are those of the figures that asset-tooling builds, so the script and the recipes are there: scripts/build-humanoid-animations.ts.
import path from "node:path";
import { writeFile } from "node:fs/promises";
import { buildHumanoidAnimations } from "asset-tooling/scripts/build-humanoid-animations.ts";
import { releaseKit } from "./release.ts";

/** What the kit may cost: a material for the mannequins, and the clips. */
export const BUDGET = { materials: 1, textureMemoryMB: 0, downloadMB: 30 };

if (import.meta.main) await releaseKit({
  name: "humanoid-animations", budget: BUDGET,
  build: async ({ outDir, log }) => {
    const built = await buildHumanoidAnimations({ outDir, log });
    await writeFile(path.join(outDir, "descriptor.json"), `${JSON.stringify(built.descriptor, null, 2)}\n`);
    return built;
  },
});
