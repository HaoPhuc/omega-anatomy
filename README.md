# OMEGA anatomy

An interactive 3D study of OMEGA, the 60-beam laser at the Laboratory for Laser Energetics, University of Rochester. It runs in a browser and needs no build step.

Reference only. The model is made from public documents. It cannot establish dimensions or maintenance procedures.

## What it shows

OMEGA's beams hit the fuel capsule itself, evenly from all sides. This is direct drive. NIF's main scheme heats a small metal can around the capsule instead. The page has four drawings, because the laser hall is 67 m long and the capsule is under 1 mm across.

| View | Shows | Scale |
| --- | --- | --- |
| Beam path | One of 60 beams, from the driver to the lens | None |
| Chamber | The 3.3 m sphere, 60 beams, final optics, mirrors, support cage, target systems and diagnostics | True |
| Target | The capsule with its layers and the direction of every beam | True, except the width of the thin beams |
| Direct or indirect | OMEGA's capsule and NIF's can side by side | One scale for both |

OMEGA EP is a separate laser. None of its values are used.

## Published and schematic

**Published:** the number and directions of the beams, chamber diameter and wall, lens and mirror distances, sizes of the final optics, amplifier stages and filters, layers of one example capsule, focal spot radius, and the NIF can and capsule of shot N221204.

**Schematic:** housings, mounts, the support cage and legs, instruments, the cryogenic system and everything in the beam path apart from beam widths. Beam and diagnostic ports use the sizes of the 1989 design, because no as-built sizes were found.

**Derived:** the match between beam names and angles. The angles are published without names. They were matched by position to the port map in the operations manual. All 30 opposing pairs then agree with the manual's own table.

Every value on the page carries a source, or one of the tags Derived, Assumed or Awaiting. The research notes with links are in [`research/`](research/).

## Lawson chart

The chart uses shot 104949 of 14 July 2022: 4.6 keV and a triple product of 1.7 × 10²¹ keV s m⁻³, from Table III of [arXiv:2505.03834](https://arxiv.org/abs/2505.03834). OMEGA is a pulsed machine, so its time is the burn duration, 7 × 10⁻¹¹ s. The first edition of that paper (arXiv:2105.10954) counts a third of this time for some shots. Do not mix points from the two editions.

## Run it

Open `index.html`, or serve the folder with any static server. `node checks/pack.mjs` makes `OMEGA.html`, one file that works offline.

## Files

| File | Contents |
| --- | --- |
| `index.html` | Page, camera, shaders and interaction |
| `data.js` | Sources, parts, sheets, run guide, chart and install list |
| `ports.js` | Direction of every beam and port |
| `machine.js`, `sphere.js` | Geometry |
| `workspace.css`, `omega.css`, `fonts.css` | Shared layout, this machine's styles, fonts |
| `checks/` | Automatic checks |
| `hub/` | Transparent renders and the entry for the hub |

## Checks

You need Node 22 or newer and Chrome, Edge or Chromium. Run one browser suite at a time. On Windows, `CHECK_FLAGS=--use-angle=d3d11` uses the graphics card and is much faster.

```sh
node checks/check-data.mjs ports.js data.js --cite-file index.html --cite-file data.js --release
node checks/sphere.mjs
node checks/geometry.mjs
node checks/lawson.mjs
node checks/check.mjs . checks/smoke.json out/smoke
node checks/check.mjs . checks/parity.json out/parity
node checks/input.mjs > out/input.json
node checks/check.mjs . out/input.json out/input
node checks/gate/matrix.mjs --themes lab,greyscale,blueprint,dark --states checks/states.json --numbered-ok > out/gate.json
node checks/check.mjs . out/gate.json out/gate
node checks/pack.mjs
node checks/check.mjs . checks/offline.json out/offline
```

`--numbered-ok` is there because the beams have numbers as names. In Windows PowerShell 5.1, `>` can add a byte order mark that breaks the JSON files. Run those lines in Git Bash or PowerShell 7.

`node hub/render.mjs` recreates the images in `hub/`. It also needs Python with Pillow.

## Credits

Three.js: MIT. Fonts: Archivo and Red Hat Mono, OFL. See [THIRD-PARTY.md](THIRD-PARTY.md). No photograph, drawing or CAD file from any source is included. This project is independent of the Laboratory for Laser Energetics and LLNL.
