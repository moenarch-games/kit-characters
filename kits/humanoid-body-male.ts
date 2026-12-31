// Build and release the generic male body with its clips (kits/humanoid-body-male.md); see figure.ts.
import { buildHumanoidBodyRelease } from "asset-tooling/scripts/build-humanoid-body-release.ts";
import { releaseFigure } from "./figure.ts";

/** What the kit may cost: the body and the faces, skins and hair to choose from. */
export const BUDGET = { materials: 39, textureMemoryMB: 46, downloadMB: 42 };

if (import.meta.main) await releaseFigure({ name: "humanoid-body-male", figure: "male", budget: BUDGET, build: buildHumanoidBodyRelease });
