// Build and release the female Ranger, clothed and armed (kits/humanoid-ranger-female.md); see figure.ts.
import { buildRangerRelease } from "asset-tooling/scripts/build-ranger-release.ts";
import { releaseFigure } from "./figure.ts";

/** What the kit may cost: the figure with all clips; a game loads what it shows. */
export const BUDGET = { materials: 19, textureMemoryMB: 13, downloadMB: 75 };

if (import.meta.main) await releaseFigure({ name: "humanoid-ranger-female", figure: "female", budget: BUDGET, build: buildRangerRelease });
