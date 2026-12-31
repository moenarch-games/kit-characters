# Redbrand bandits

The clothes of mmorpg's Redbrand bandits, on the shared male figure: a long oxblood coat over brown trousers, a mantle in the band's colour with a hanging end, a leather belt and bracers. The mantle's material `faction` can be tinted.

| Entry | Variant | What |
| --- | --- | --- |
| `redbrand.kit.outfit` | `default`, `skin.light` | the whole figure in dark or light skin |
| `redbrand.kit.armor` | `default` | belt and bracers, each at its joint's socket |

The figure has the joints and the rest pose of [`humanoid-ranger-male`](humanoid-ranger-male.md) and no movements of its own: it plays that figure's by joint name. The `redbrand-descriptor` attachment holds the outfit record.

It is built from the parts asset-tooling makes its figures from, so what defines it is there: the full guide with the descriptor and how the garments were shaped is [`redbrand-kit.md`](https://github.com/moritzbrantner/asset-tooling/blob/main/docs/redbrand-kit.md).

- **Build:** `git lfs pull --include="assets/authored/redbrand-kit.blend,assets/canonical/quaternius.universal-base-characters-standard.*/**,assets/canonical/quaternius.modular-character-outfits-fantasy-standard.*/**"` in asset-tooling, then `ASSET_TOOLING_BLENDER=<blender> bun kits/redbrand-kit.ts`.
- **Release:** `redbrand-kit` in this repository, and a numbered copy of each build.
- **Sources:** the garments and plates are our own; the head, hands and boots are Quaternius's (CC0).
