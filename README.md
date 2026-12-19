# NOIR 8 BALL

The former Semsarigold website source has been replaced, as requested, with the NOIR 8 BALL game project. The full editable Godot source is stored as ordered Base64 fragments under `source_parts/` so GitHub can reconstruct the archive during CI.

## Get the source

A successful GitHub Actions run publishes a `NOIR-8-BALL-builds` artifact containing:
- `NOIR_8_BALL-debug.apk` — Android ARM64 debug APK for sideload/testing.
- `NOIR_8_BALL-Windows-x86_64.zip` — Windows executable and data files.
- `NOIR_8_BALL_SOURCE.zip` — complete editable Godot project.

Open the **Actions** tab and select the latest successful **Build NOIR 8 BALL** run to download the artifact.

## Engine and features

- Godot 4.8-stable, GDScript, GL Compatibility renderer.
- Procedurally generated 3D table, balls, cue, materials, lighting and sound effects.
- Local two-player and player-versus-AI with four decision profiles.
- Fixed-step table simulation and a documented casual 8-ball ruleset.
- Online multiplayer is not implemented and is not advertised as functional.

## Build and QA

The workflow reconstructs the source ZIP, imports/parses the project, runs the headless gameplay smoke suite, then exports Android and Windows builds. Read the included project README and QA_REPORT for controls, architecture, build steps and unverified manual acceptance checks.

The Android output is a debug/sideload APK, not a Play Store-signed release. Install it on a real Android device and complete the manual checklist before calling the game hardware-certified.

The CI workflow uses the Android SDK preinstalled on GitHub-hosted runners and installs the required platform/build-tools packages directly.
