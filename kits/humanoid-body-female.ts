// Build and release the generic female body with her clips (kits/humanoid-body-female.md); see figure.ts.
import { buildHumanoidBodyRelease } from "asset-tooling/scripts/build-humanoid-body-release.ts";
import { releaseFigure } from "./figure.ts";

/** What the kit may cost: the body, the face and the hair. */
export const BUDGET = { materials: 17, textureMemoryMB: 15, downloadMB: 42 };

if (import.meta.main) await releaseFigure({ name: "humanoid-body-female", figure: "female", budget: BUDGET, build: buildHumanoidBodyRelease });
