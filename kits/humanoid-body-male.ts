// Build and release the generic male body with its clips (kits/humanoid-body-male.md):
//   ASSET_TOOLING_PROCESSOR_CHECKOUT_3DLAB=<3d-lab checkout> ASSET_TOOLING_BLENDER=<blender> bun kits/humanoid-body-male.ts [--textures full|half]
// It is the body of asset-tooling's Ranger figure, so the script and the recipes are there: scripts/build-humanoid-body-release.ts.
import path from "node:path";
import { readFile } from "node:fs/promises";
import { buildHumanoidBodyRelease } from "asset-tooling/scripts/build-humanoid-body-release.ts";
import { useSharedGenerationCache } from "asset-tooling/scripts/generation-cache.ts";
import { releaseKit } from "./release.ts";

/** What the kit may cost: the body and the faces, skins and hair to choose from. */
export const BUDGET = { materials: 39, textureMemoryMB: 46, downloadMB: 42 };

if (import.meta.main) await releaseKit({
  name: "humanoid-body-male", budget: BUDGET,
  build: async ({ outDir, log }) => {
    const processorCheckout = process.env.ASSET_TOOLING_PROCESSOR_CHECKOUT_3DLAB;
    if (!processorCheckout) throw new Error("set ASSET_TOOLING_PROCESSOR_CHECKOUT_3DLAB to a checkout of 3d-lab");
    useSharedGenerationCache();
    const { exportRefPath } = await buildHumanoidBodyRelease({ outDir, figure: "male", processorCheckout, log });
    return { bundleDir: path.join(outDir, "bundle"), exportRefPath, lineage: JSON.parse(await readFile(path.join(outDir, "lineage.json"), "utf8")) };
  },
});
