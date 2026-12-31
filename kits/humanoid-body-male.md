# Male body

A man in underwear on the shared human skeleton, split into regions that clothes can hide, with faces, skins, hair, builds and a large set of movements. [`humanoid-clothing`](humanoid-clothing.md) dresses him, [`humanoid-equipment`](humanoid-equipment.md) goes on his sockets.

The body, the hair and each family of clips are also single files beside the archive, listed in `humanoid-body-male.index.json`. `humanoid-body-male.lods.json` has the levels of detail.

He is the body of asset-tooling's Ranger figure, so what defines him is there: the full guides are [`humanoid-bodies.md`](https://github.com/moritzbrantner/asset-tooling/blob/main/docs/humanoid-bodies.md) and, for the clips and sockets, [`humanoid-ranger.md`](https://github.com/moritzbrantner/asset-tooling/blob/main/docs/humanoid-ranger.md).

- **Build:** `ASSET_TOOLING_PROCESSOR_CHECKOUT_3DLAB=<3d-lab checkout> ASSET_TOOLING_BLENDER=<blender> bun kits/humanoid-body-male.ts`. It takes long, since it makes every clip.
- **Release:** `humanoid-body-male` in this repository, and a numbered copy of each build.
- **Sources:** Quaternius' Universal Base Characters and Universal Animation Library, CC0. The other clips are our own.
