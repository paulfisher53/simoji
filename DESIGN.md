# SIMOJI — Design Document

**SIMOJI** is a simulator game where all graphics are made of emojis. The player acts as a "god" who spends **God Points** to unlock **Systems** that shape how the world and its **Objects** behave. The game starts minimal and becomes highly customisable based on which systems the player adds.

---

## 1. Core Concept

- **Visual style**: Everything is rendered with emojis (tiles, objects, UI where appropriate).
- **World**: A grid of **tiles** that form the playable space.
- **Objects**: Things that can sit on tiles (trees, carrots, people, etc.). Each has a **type** and a **priority** for display.
- **Systems**: Optional mechanics (Time, Energy, Weather, etc.) that the player unlocks with **God Points**. Systems affect objects and tiles.
- **Blueprints**: Definitions for both **Objects** and **Systems**. The game starts with no systems; the player buys them via blueprints.

---

## 2. World & Tiles

### 2.1 Tiles

- The world is a grid of **tiles**.
- Each tile has **properties**, including:
  - **Biome** (e.g. grass, desert, water, forest). This drives the tile’s **background colour** on the world map.
- A tile can contain **zero or more objects**. Only one object is shown per tile on the map (see Object priority below).

### 2.2 Tile display

- **Background**: Determined by the tile’s biome (e.g. green for grass, tan for desert, blue for water).
- **Foreground**: The single **object** with the highest **display priority** on that tile (see Objects).

---

## 3. Objects

### 3.1 Object types

- Every object has a **type** (e.g. `tree`, `carrot`, `person`).
- Types are used by **Systems** to apply behaviour (e.g. Energy only applies to `person`; Time might affect all objects).

### 3.2 Object priority & map display

- Each object has a **priority** (e.g. tree &gt; carrot).
- On the world map, **only the object with the highest priority** on a tile is shown.
- Example: If a tile has both a tree and a carrot, the **tree** is shown (higher priority). The tile’s **bgcolor** still comes from the biome.

### 3.3 Blueprints

- Objects are defined by **blueprints** (name, type, emoji, priority, and any type-specific data).
- New object types can be introduced via blueprints as the game expands.

---

## 4. God Points & Systems

### 4.1 God Points

- The player earns or is granted **God Points** (economy TBD).
- God Points are spent to **add Systems** to the game. Once added, a system is active for that playthrough.

### 4.2 Systems

- **Systems** are optional mechanics that affect the simulation (objects and/or tiles).
- Each system is purchased with God Points (e.g. **Time** = 1 God Point, **Energy** = 1 God Point).
- The game **starts with no systems**; the player chooses which to add. This makes each run customisable.

### 4.3 Example systems

| System   | Cost (God Points) | Effect |
|----------|-------------------|--------|
| **Time** | 1                 | Player can step through time; time steps can trigger events on objects and tiles (growth, decay, day/night, etc.). |
| **Energy** | 1              | Adds an **energy** stat to **Person**-type objects. Energy must be managed (eating food, sleeping, etc.). |

Other systems (e.g. Weather, Hunger, Reproduction) can follow the same pattern: cost in God Points, target object types or tiles, and behaviour defined in blueprints/code.

---

## 5. Blueprints

- **Object blueprints**: Define object types (emoji, type name, priority, and any stats or tags).
- **System blueprints**: Define systems (name, cost in God Points, which object types or tiles they affect, and their rules).

All **Objects** and **Systems** are added via blueprints. The initial game state has:
- A world of tiles (with biomes).
- Object blueprints available (or starting objects placed from blueprints).
- **No systems** until the player spends God Points to add them.

This keeps the game minimal by default and highly customisable: different runs can enable different systems (e.g. Time only, or Time + Energy, or many more).

---

## 6. Summary

| Concept      | Description |
|-------------|-------------|
| **World**   | Grid of tiles; each tile has a biome (→ bgcolor) and can hold multiple objects. |
| **Tile**    | Properties (e.g. biome); bgcolor from biome; one object shown per tile (highest priority). |
| **Object**  | Has type (tree, carrot, person, …) and priority; defined by blueprints. |
| **Display** | Per tile: biome bgcolor + emoji of the highest-priority object. |
| **God Points** | Currency to unlock Systems. |
| **Systems** | Optional mechanics (Time, Energy, …) that affect objects/tiles; each has a God Point cost. |
| **Blueprints** | Define both Objects and Systems; game starts with no systems, all added via blueprints. |

---

## 7. Tech stack (current)

- **Runtime**: Bun  
- **Server**: Hono (static files + HTML template)  
- **Frontend**: JS bundle via esbuild, served from `public/`  
- **Styles**: `public/styles/index.css`  

The design doc is implementation-agnostic; the above can be used as reference for where the world, objects, systems, and blueprints will live (client, server, or both).
