// What the scripts of this folder share: a kit reads its recipes from recipes/, or asset-tooling's where several of its kits
// use one, and every file its build leaves at the top of its folder is a file of its release: the archive, and beside it the
// models one by one, for a page that loads only what it shows.
import path from "node:path";
import { existsSync, readdirSync } from "node:fs";
import { mkdir, readdir, rm } from "node:fs/promises";
import { readKitRecipe, runGameKit } from "asset-tooling/game-kit.ts";

const RECIPES = path.join(import.meta.dirname, "recipes");
type Options = Parameters<typeof runGameKit>[0];
type Built = Awaited<ReturnType<Options["build"]>>;

export const readRecipe = (name: string) => readKitRecipe(RECIPES, name);
/** Where `readRecipe` finds a recipe, for the lineage. */
export const recipePath = (name: string) => `${existsSync(path.join(RECIPES, name)) ? "kits/recipes" : "adapters/blender"}/${name}`;

/** The command line of a kit whose build writes the files of its release into `outDir`, beside its working folders. */
export function releaseKit({ name, budget, build }: { name: string; budget: NonNullable<Options["budget"]>; build: (options: { outDir: string; log: (line: string) => void }) => Promise<Built> }) {
  let written: string[] = [];
  return runGameKit({
    repository: path.join(import.meta.dirname, ".."), name, budget, files: () => written,
    build: async (options) => {
      // Files of an earlier build must not get into this one's release.
      await mkdir(options.outDir, { recursive: true });
      for (const entry of await readdir(options.outDir, { withFileTypes: true })) if (entry.isFile()) await rm(path.join(options.outDir, entry.name));
      const built = await build(options);
      written = readdirSync(options.outDir, { withFileTypes: true }).filter((entry) => entry.isFile() && entry.name !== "lineage.json").map((entry) => entry.name).sort();
      return built;
    },
  });
}
