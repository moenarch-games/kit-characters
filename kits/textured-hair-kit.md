# Textured hair

Curly, coily and braided hairstyles for the heads of the shared figures: short coils, a rounded afro, cornrows, box braids loose and tied back, loose curls and a curly bun. Straight hair and beards are in [`hair-kit`](hair-kit.md).

Each entry is `hair.<style>` with the variants `male` and `female`. A piece goes under the figure's `head.hair` socket, and braids and curls bring their own chains of joints. The `textured-hair-descriptor` attachment lists them, and how they fit young heads.

It fits the heads asset-tooling builds its figures from, so what defines it is there: the full guide is [`textured-hair-kit.md`](https://github.com/moritzbrantner/asset-tooling/blob/main/docs/textured-hair-kit.md).

- **Build:** `git lfs pull --include="assets/canonical/quaternius.universal-base-characters-standard.superhero-*-fullbody-*/**"` in asset-tooling, then `ASSET_TOOLING_BLENDER=<blender> bun kits/textured-hair-kit.ts`.
- **Release:** `textured-hair-kit` in this repository, and a numbered copy of each build.
- **Sources:** our own.
