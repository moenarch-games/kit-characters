# Female Ranger

A woman in a ranger's clothes on the shared human skeleton, with every movement of mmorpg's classes and residents: walking, fighting with each weapon, casting, work, rest and gestures. The male Ranger is [`humanoid-ranger-male`](humanoid-ranger-male.md).

Only mmorpg uses this figure. It is here and not in the game because it is large and changes with every new movement, which would swell the game's history.

The figure, its variants and each family of clips are single files beside the archive, listed in `humanoid-ranger-female.index.json`, so a game loads what it shows. The things in the hands are [`humanoid-equipment`](humanoid-equipment.md).

asset-tooling's workshop makes the figure, so what defines it is there: the full guide with sockets, clips and measurements is [`humanoid-ranger.md`](https://github.com/moritzbrantner/asset-tooling/blob/main/docs/humanoid-ranger.md).

- **Build:** `ASSET_TOOLING_PROCESSOR_CHECKOUT_3DLAB=<3d-lab checkout> ASSET_TOOLING_BLENDER=<blender> bun kits/humanoid-ranger-female.ts`. It takes long, since it makes every clip.
- **Release:** `humanoid-ranger-female` in this repository, and a numbered copy of each build.
- **Sources:** Quaternius' Modular Character Outfits, Universal Base Characters and Universal Animation Library, CC0. The other clips are our own.
