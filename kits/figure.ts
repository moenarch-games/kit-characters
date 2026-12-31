// The figures of asset-tooling's workshop, as releases of this repository: scripts/build-humanoid-body-release.ts and
// scripts/build-ranger-release.ts there make them, and this only says which one and what it may cost.
//   ASSET_TOOLING_PROCESSOR_CHECKOUT_3DLAB=<3d-lab checkout> ASSET_TOOLING_BLENDER=<blender> bun kits/<figure>.ts [--textures full|half]
import path from "node:path";
import { readFile } from "node:fs/promises";
import { useSharedGenerationCache } from "asset-tooling/scripts/generation-cache.ts";
import { releaseKit } from "./release.ts";

type Figure = { outDir: string; figure: "male" | "female"; processorCheckout: string; log: (line: string) => void };

export function releaseFigure({ name, figure, budget, build }: {
  name: string; figure: Figure["figure"]; budget: Parameters<typeof releaseKit>[0]["budget"]; build: (options: Figure) => Promise<{ exportRefPath: string }>;
}) {
  return releaseKit({
    name, budget,
    build: async ({ outDir, log }) => {
      const processorCheckout = process.env.ASSET_TOOLING_PROCESSOR_CHECKOUT_3DLAB;
      if (!processorCheckout) throw new Error("set ASSET_TOOLING_PROCESSOR_CHECKOUT_3DLAB to a checkout of 3d-lab");
      useSharedGenerationCache();
      const { exportRefPath } = await build({ outDir, figure, processorCheckout, log });
      return { bundleDir: path.join(outDir, "bundle"), exportRefPath, lineage: JSON.parse(await readFile(path.join(outDir, "lineage.json"), "utf8")) };
    },
  });
}
