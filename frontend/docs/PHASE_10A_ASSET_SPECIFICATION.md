# Phase 10A — Professional Industrial Asset Specification & Lock

**Reference Standard**: `docs/GROUND_VISUAL_REFERENCE.md`, `references/industrial-fire-reference.mp4`, and `references/sanket-ui-reference.jpg`.

---

## 1. Required Asset Kit Breakdown

To accurately recreate the cinematography from the video reference without primitive geometry, the industrial complex requires a coherent kit of realistic PBR assets:

### A. Hero Smokestack / Main Concrete Chimney
- **Visual Role**: Primary vertical anchor towering through midground into the overcast storm deck (seen in video at 00:00, 00:10, 00:12).
- **Features**: Fluted or tapered concrete/masonry chimney stack, external spiral access ladder / inspection platforms, red/white aviation ring bands, platform railings at 1/2 and full height.
- **Placement**: Midground right / center (`z = -60m to -90m`, height ~45–60m).

### B. Industrial Distillation Columns & Flare Stacks
- **Visual Role**: Vertical refinery processing elements flanking the central fire sector (video 00:00, 00:05, 00:16, 00:18).
- **Features**: Cylindrical vertical fractionating columns with circumferential catwalks, external vertical feed pipes, and lattice truss flare stacks.
- **Placement**: Clustered in midground sectors (`z = -40m to -80m`).

### C. Multi-Tier Pipe Racks & Gantries (Structural Bridges)
- **Visual Role**: Essential horizontal layered density that provides depth parallax between camera and fire source (video 00:00, 00:08, 00:15, 00:16).
- **Features**: 2-level and 3-level structural steel frames carrying parallel runs of insulated piping (various diameters), 90-degree elbows, expansion loops, and valve stations.
- **Placement**: Foreground / midground crossing (`z = -20m to -50m`).

### D. Industrial Process Buildings & Warehouse Structures
- **Visual Role**: Physical buildings framing the combustion origin (video 00:00, 00:03, 00:10, 00:13).
- **Features**: Corrugated weathered steel siding, pitched/gable roofs, multi-pane industrial grid windows (capable of emitting internal fiery illumination for Phase 11), external ductwork, access roll doors.
- **Placement**: Midground center and flanks (`z = -35m to -70m`).

### E. Storage Tanks & Pressure Vessels (Spherical / Cylindrical)
- **Visual Role**: Perimeter industrial infrastructure grounding the facility footprint (video 00:00, 00:10, 00:18, and aerial image `c7c27c44`).
- **Features**: Large vertical oil storage tanks with floating roof stairways and spherical pressurized gas vessels.
- **Placement**: Midground flanks and deep background (`z = -60m to -120m`).

### F. Foreground Perimeter & Roadway
- **Visual Role**: Wet reflective asphalt, industrial curb/fencing, low boundary barriers, giving the camera a grounded vantage point (video 00:01, 00:10, 00:16).
- **Features**: High-roughness / subtle specular PBR asphalt, drainage ditches, chain-link boundary.

---

## 2. Technical Asset Quality Constraints

1. **Format**: Single or modular `.glb` / `.gltf` binary formats with embedded or cleanly referenced PBR textures (BaseColor, MetallicRoughness, Normal, Emissive).
2. **Polycount Budget**: Under 250,000 total triangles across the entire ground environment to maintain smooth 60fps alongside post-processing and particle simulations.
3. **Texture Resolution**: 2K (2048x2048) PBR texture atlases with BC7/DXT or optimized JPEG/PNG compression.
4. **PBR Material Response**:
   - Steel & Pipes: `roughness = 0.35–0.6`, `metalness = 0.7–0.95`.
   - Concrete Chimney: `roughness = 0.85–0.95`, `metalness = 0.05`.
   - Wet Asphalt: `roughness = 0.25–0.5` with high specular response to catch warm flame reflections.
5. **No Synthetic Primitives**: Every visible element must feature authentic bevels, flanges, brackets, structural trusses, and architectural details.

---

## 3. Strict Prohibitions (Binding)
- ❌ NO BoxGeometry or CylinderGeometry as final structures.
- ❌ NO wireframe or debug floor grids.
- ❌ NO generic sci-fi/cyberpunk greebles or neon textures.
- ❌ NO low-poly flat-shaded mobile game models.
- ❌ NO cartoonish or stylized asset packs.
