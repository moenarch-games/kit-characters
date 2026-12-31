# Hair and beards

Straight hairstyles and beards as pieces for the heads of the shared figures: 15 hairstyles, from buzzed to a crown braid, most of them fitted to the man's and the woman's head, and 14 beards that follow the face. Colours are tints the game sets. Curly, coily and braided hair is in [`textured-hair-kit`](textured-hair-kit.md).

Each entry is `hair.<style>` or `beard.<style>`; its variants `hair-1` and `hair-2` fit the man, `female` the woman. A piece goes under the figure's `head.hair` or `head.armor` socket, and long hair brings its own chain of joints. The `hair-descriptor` attachment lists them.

It fits the heads asset-tooling builds its figures from, so what defines it is there: the full guide with every style, its fits and how to attach it is [`hair-kit.md`](https://github.com/moritzbrantner/asset-tooling/blob/main/docs/hair-kit.md).

- **Build:** `git lfs pull --include="assets/authored/hair-kit.blend,assets/canonical/quaternius.universal-base-characters-standard.*/**,assets/canonical/quaternius.modular-character-outfits-fantasy-standard.*/**"` in asset-tooling, then `ASSET_TOOLING_BLENDER=<blender> bun kits/hair-kit.ts`.
- **Release:** `hair-kit` in this repository, and a numbered copy of each build.
- **Sources:** our own, and three hairstyles from Quaternius (CC0).
