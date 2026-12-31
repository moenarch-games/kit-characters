// Build and release the male Ranger, clothed and armed (kits/humanoid-ranger-male.md); see figure.ts.
import { buildRangerRelease } from "asset-tooling/scripts/build-ranger-release.ts";
import { releaseFigure } from "./figure.ts";

/** What the kit may cost: the figure with every skin and all clips; a game loads what it shows. */
export const BUDGET = { materials: 66, textureMemoryMB: 46, downloadMB: 125 };

if (import.meta.main) await releaseFigure({ name: "humanoid-ranger-male", figure: "male", budget: BUDGET, build: buildRangerRelease });
