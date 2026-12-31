// Build and release the riding horse (kits/mounts.md):
//   ASSET_TOOLING_BLENDER=<blender> bun kits/mounts.ts
// Its seat, reins, stirrups and gaits are the numbers the Rangers' riding clips are made from (asset-tooling's src/mounts.ts),
// so the script and the recipe are there: scripts/build-mounts.ts.
import path from "node:path";
import { writeFile } from "node:fs/promises";
import { MOUNTS_TAR_NAME, buildMounts } from "asset-tooling/scripts/build-mounts.ts";
import { releaseKit } from "./release.ts";

export const BUDGET = { materials: 16, textureMemoryMB: 1, downloadMB: 3 };

if (import.meta.main) await releaseKit({
  name: "mounts", budget: BUDGET,
  build: async ({ outDir, log }) => {
    const built = await buildMounts({ outDir, log });
    await writeFile(`${built.tar}.sha256`, `${built.tarSha256}  ${MOUNTS_TAR_NAME}\n`);
    return { ...built, exportRefPath: path.join(outDir, "export.ref.json") };
  },
});
