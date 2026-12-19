# NOIR 8 BALL

This repository contains the NOIR 8 BALL Godot project and a GitHub Actions pipeline for Android and Windows builds.

## Verified build workflow

Open the [latest GitHub Actions run](https://github.com/taha191094/semsarigold/actions). A successful `Build NOIR 8 BALL` run publishes the `NOIR-8-BALL-builds` artifact with:
- Android ARM64 debug APK for sideload/testing.
- Windows x86_64 executable package.
- Complete editable Godot source ZIP.
- A screenshot from the automated 3D render smoke test.

The CI pipeline imports the project, checks GDScript parsing, runs the rule/physics/AI smoke tests, starts the 3D game under a virtual display, verifies that the pool felt is rendered in the actual viewport, and only then exports Android and Windows.

## Engine and game scope

- Godot 4.8-stable, GDScript, GL Compatibility renderer.
- Procedurally generated 3D pool table, balls, cue, lighting, materials and sound.
- Local two-player and player-versus-AI with four decision profiles.
- Fixed-step table simulation and a documented casual 8-ball ruleset.
- Online multiplayer is not implemented.

## Install and release notes

The Android output is a debug APK for sideloading and testing, not a Play Store-signed release. Manual testing on real Android and Windows hardware is still required. The automated visual test is a desktop GL Compatibility render check and does not replace device-specific acceptance testing.

The source snapshot is stored as fragments under `source_parts/` and reconstructed by the CI workflow. The complete, patched editable source is included in each successful build artifact.
