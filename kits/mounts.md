# Mounts

A tacked riding horse with its gaits, for a game whose people ride: one entry, `greyhaven.mount.horse/default`, with a saddle, bridle, reins and stirrups, nine clips made in place (standing, walk, trot, canter, gallop, two turns, rearing and halting) and five places for the rider (`saddle.seat`, `reins.l`, `reins.r`, `stirrup.l`, `stirrup.r`). The `mounts-descriptor` attachment, which also lies beside the archive as `greyhaven.mounts.descriptor.json`, gives each gait's speed, stride and footfalls and where the places are.

The Rangers ride it: their `ride` clips ([`humanoid-ranger-male`](humanoid-ranger-male.md), [`humanoid-ranger-female`](humanoid-ranger-female.md)) mount, sit each gait and dismount on exactly these places. The numbers both are made from are in asset-tooling, so what defines the horse is there too: the full guide with the sizes, the clip table and how a game seats a rider is [`mounts.md`](https://github.com/moritzbrantner/asset-tooling/blob/main/docs/mounts.md).

- **Build:** `git lfs pull --include="assets/canonical/quaternius.ultimate-animated-animals-horse-glb/**"` in asset-tooling, then `ASSET_TOOLING_BLENDER=<blender> bun kits/mounts.ts`.
- **Release:** `mounts` in this repository (`greyhaven.mounts.tar`), and a numbered copy of each build. `mounts-v1` is the build asset-tooling published before the kit came here.
- **Sources:** the horse's shape and skeleton are `Horse.glb` of Quaternius' *Ultimate Animated Animals* (CC0 1.0, https://quaternius.com); the tack and every clip are our own.
