# NOIR 8 BALL — Gameplay Overhaul

This repository contains the editable Godot 4.8 project and automated Android/Windows build pipeline.

## Current work branch

The gameplay overhaul is being built on `noir-gameplay-overhaul`, leaving the default branch's last known successful build intact. The updated workflow applies the reviewable patch to the clean source snapshot, then validates:

- Project import and GDScript parse.
- Rules, rack geometry, collisions, cushion response, spin transfer, scratch and 8-ball edge cases.
- Cue grabbing from the visible shaft, drag distance to power, visible cue retraction, and release-to-shoot.
- Actual 3D viewport rendering before exporting artifacts.
- Android ARM64 debug APK and Windows x86_64 package.

Open [GitHub Actions](https://github.com/taha191094/semsarigold/actions) and choose the latest successful `Build NOIR 8 BALL` run to download the `NOIR-8-BALL-builds` artifact. It contains the Android APK, Windows archive, screenshot from the render/input smoke test, and complete editable Godot source ZIP.

## Game scope

- Local two-player and player-versus-computer, with four AI difficulty profiles.
- Procedural 3D table, cushions, numbered balls, segmented cue, lighting and generated effects.
- Mouse/touch cue drag, keyboard fine aim, power/English/follow-draw controls and pause.
- Core casual 8-ball rules, fixed-step planar simulation and visual ball rolling.
- Online matchmaking, jump/masse play, official referee-level tournament variants and calibrated full 3D rigid-body physics are not yet implemented.

## Release notes

APK output is a debug/sideload build, not a Play Store-signed release. Automated tests do not replace manual testing on target Android phones and Windows PCs. See `QA_REPORT.md` inside the source artifact for the exact checks and outstanding manual acceptance items.
