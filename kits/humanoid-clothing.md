# Humanoid clothing

A library of clothes for the generic human bodies, in three independent parts:

- **Meshes:** garments fitted to the shared skeleton and to both bodies. Each has material zones and says which parts of the body it hides.
- **Textures:** seamless wool, linen, leather, metal and so on. Any zone of a family can wear any texture of that family.
- **Colours:** a palette of tints.

What a character wears is a combination, and that is the game's own data: the library holds no outfits.

asset-tooling's figures wear the same garments, so what defines them is there: the full guide with every garment, zone and texture is [`humanoid-clothing.md`](https://github.com/moritzbrantner/asset-tooling/blob/main/docs/humanoid-clothing.md), beside the build script and the recipes.

- **Build:** `ASSET_TOOLING_BLENDER=<blender> bun kits/humanoid-clothing.ts`. In asset-tooling, first run `git lfs pull --include="assets/canonical/quaternius.*/**"`.
- **Release:** `humanoid-clothing` in this repository, and a numbered copy of each build.
- **Sources:** garments of Quaternius' Modular Character Outfits and Universal Base Characters, CC0, and our own.
