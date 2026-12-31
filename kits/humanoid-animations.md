# Humanoid animation kit

Movement for people, without a game's character: 448 clips on a man's, a woman's and a simple rigid figure's skeleton, with a light mannequin of each to see them on. One catalogue says what every clip is, how fast it goes and when its feet and hands do something.

The clips are sorted into families, such as `locomotion`, `work`, `farm`, `social` and `sword`. A family is one file per skeleton beside the archive, listed in `humanoid-animations.index.json`, so a game loads only what it plays. `descriptor.json` is the catalogue.

[The Animation kit page](https://moritzbrantner.github.io/asset-tooling/animations/) plays them all. The clips are those of asset-tooling's figures, so the full guide is there: [`humanoid-animations.md`](https://github.com/moritzbrantner/asset-tooling/blob/main/docs/humanoid-animations.md) says how to play them, blend them by speed and put them on a figure of your own.

- **Build:** `ASSET_TOOLING_PROCESSOR_CHECKOUT_3DLAB=<3d-lab checkout> ASSET_TOOLING_BLENDER=<blender> bun kits/humanoid-animations.ts`. It takes hours, since it makes every clip.
- **Release:** `humanoid-animations` in this repository, and a numbered copy of each build.
- **Sources:** Quaternius' Universal Animation Library 1 and 2, CC0. 55 everyday clips are recordings of people from the CMU motion capture database, see below. The other clips are our own.

## The recordings

The catalogue marks each clip's `source`. Those with `cmu-mocap` are made from recordings of the CMU Graphics Lab Motion Capture Database. They are **not under this repository's licence**: [CMU's terms](../README.md#recorded-movements) apply to them. You may use them in games, also in games that you sell, but may not sell the recordings themselves.
