export const TILE_TYPES = {
  EMPTY: 0,
  GRASS: 1,
};

export const ENTITY_TYPES = {
  TREE: 1,
  APPLE: 2,
  PERSON: 3,
};

export const EVENT_TYPES = {
  INIT: "init",
  SPAWN: "spawn",
  SELECT_TILE: "select-tile",
  SELECT_ENTITY: "select-entity",
};

export const EVENT_ACTIONS = {
  SPAWN: 1,
  FUNCTION: 2,
  ATTRIBUTE: 3,
  WORLD_ATTRIBUTE: 4,
  ATTRIBUTE_ICON: 5,
};

export const RARITY = [
  {
    name: "Common",
    color: "#ffcdb2",
  },
  {
    name: "Uncommon",
    color: "#1eff00",
  },
  {
    name: "Rare",
    color: "#4da6ff",
  },
  {
    name: "Epic",
    color: "#a335ee",
  },
  {
    name: "Legendary",
    color: "#ff8000",
  },
];
