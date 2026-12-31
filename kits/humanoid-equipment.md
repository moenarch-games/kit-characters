# Humanoid equipment

Weapons, shields, bows, throwables, books, hats and hand tools for the shared human skeleton: swords from the dagger to the great sword, axes, hammers, spears, staffs, bows with string and arrows, a crossbow, bombs and flasks, and the tools of farm and house. Each is one entry, `equipment.<kind>.<name>/default`, with its grip at the origin and the socket it goes on in its `humanoid-item` attachment. Some have levels of detail and material looks.

The things are also single files beside the archive, `equipment.<name>.<variant>.gltf` with its `.bin` and textures, listed in `humanoid-equipment.index.json`, so a page loads only what is worn.

asset-tooling's figures wear the same things, so what defines them is there: the full guide with every item, its size and its grip is [`humanoid-equipment.md`](https://github.com/moritzbrantner/asset-tooling/blob/main/docs/humanoid-equipment.md), beside the build script and the recipes.

- **Build:** `ASSET_TOOLING_BLENDER=<blender> bun kits/humanoid-equipment.ts`.
- **Release:** `humanoid-equipment` in this repository, and a numbered copy of each build.
- **Sources:** our own, with textures from CC0 scans where the guide says so.
