# Industrial 3D Asset Acquisition & Verification Plan

**Binding Standard**: `docs/GROUND_VISUAL_REFERENCE.md`, `references/industrial-fire-reference.mp4`, and `references/sanket-ui-reference.jpg`.

---

## 1. Asset Evaluation Matrix

| Asset | Source | License | Format | Physical File Path | Purpose | Reference Match | Verdict |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **`modular_factory_facade`** | Poly Haven | CC0 (Public Domain) | glTF 2.0 (Embedded PBR, 192 meshes, 6 materials) | `public/models/industrial/modular_factory_facade/modular_factory_facade.gltf` | Midground primary industrial processing building complex, multi-pane windows, structural trim | High: Exactly matches industrial buildings framing the fire in reference video (00:00, 00:03, 00:13) | **ACCEPTED** |
| **`modular_industrial_pipes_01`** | Poly Haven | CC0 (Public Domain) | glTF 2.0 (PBR, 8 meshes, metal/rust arm) | `public/models/industrial/modular_industrial_pipes_01/modular_industrial_pipes_01.gltf` | Heavy multi-tier structural pipe racks, high-pressure conduits, expansion bends | High: Matches horizontal pipe bridges and elevated failure points in reference video (00:00, 00:08, 00:15) | **ACCEPTED** |
| **`modular_pipes`** | Poly Haven | CC0 (Public Domain) | glTF 2.0 (PBR, 106 meshes, valves & manifolds) | `public/models/industrial/modular_pipes/modular_pipes.gltf` | Dense vertical/horizontal refinery pipe manifolds, valves, flanges, connection junctions | High: Provides intricate mechanical density and pipe junctions across midground/foreground | **ACCEPTED** |
| **`propane_tank`** | Poly Haven | CC0 (Public Domain) | glTF 2.0 (PBR, high-detail pressure vessel) | `public/models/industrial/propane_tank/propane_tank.gltf` | Heavy pressurized storage vessel, perimeter fuel storage tankage | High: Matches perimeter fuel storage vessels seen in reference images and video | **ACCEPTED** |
| **`small_lpg_tank`** | Poly Haven | CC0 (Public Domain) | glTF 2.0 (PBR, industrial cylinder) | `public/models/industrial/small_lpg_tank/small_lpg_tank.gltf` | Auxiliary chemical tankage and storage canisters | High: Adds ground-level operational industrial clutter and realism | **ACCEPTED** |

---

## 2. Hero Smokestack & Distillation Column Strategy

The reference video (`industrial-fire-reference.mp4` at 00:00, 00:10, 00:12) demands an authentic, towering tapered concrete chimney/smokestack with spiral inspection ladders, upper access platforms, and aviation warning bands, as well as vertical fractionating distillation towers:

1. **Smokestack Structure**: Requires a dedicated towering concrete industrial chimney with realistic PBR weathering, external spiral ladder railing, and upper observation/flare platform.
2. **Hero Fire Zone Planning**: The failure point is reserved at the elevated structural junction between the `modular_factory_facade` roofline and the heavy `modular_industrial_pipes_01` manifold bridge directly adjacent to the hero stack base (`x: 0, y: 18m, z: -55m`).

---

## 3. Physical Verification on Local Disk

All downloaded asset folders and dependencies have been verified on local disk:
- `public/models/industrial/modular_factory_facade/`: `.gltf`, `.bin`, 16 PBR texture maps (diffuse, normal, ARM).
- `public/models/industrial/modular_industrial_pipes_01/`: `.gltf`, `.bin`, 6 PBR texture maps.
- `public/models/industrial/modular_pipes/`: `.gltf`, `.bin`, 6 PBR texture maps.
- `public/models/industrial/propane_tank/`: `.gltf`, `.bin`, 3 PBR texture maps.
- `public/models/industrial/small_lpg_tank/`: `.gltf`, `.bin`, 3 PBR texture maps.

**Total Verified Meshes**: 308 realistic PBR mesh components.
**Primitives Used**: NONE.
