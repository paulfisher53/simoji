import {
  ENTITY_TYPES,
  EVENT_ACTIONS,
  EVENT_TYPES,
  TILE_TYPES,
} from "@shared/constants";

/** @type {SimSystem} */
export const sysResources = {
  id: 1,
  name: "Resources",
  icon: "🌳",
  description: "Resources are the basic building blocks of the world.",
  entityTypes: [
    {
      id: ENTITY_TYPES.TREE,
      name: "Tree",
      icon: "🌲",
      priority: 1,
      rarity: 0,
    },
    {
      id: ENTITY_TYPES.APPLE,
      name: "Apple",
      icon: "🍎",
      priority: 2,
      rarity: 1,
    },
  ],
  events: [
    {
      name: "Spawn Tree",
      eventType: EVENT_TYPES.INIT,
      runOnTiles: true,
      criteria: `tile.type === ${TILE_TYPES.GRASS}`,
      chance: 10,
      action: EVENT_ACTIONS.SPAWN,
      value: `${ENTITY_TYPES.TREE}`,
    },
    {
      name: "Spawn Apple from Tree",
      eventType: EVENT_TYPES.SPAWN,
      criteria: `entity.type === ${ENTITY_TYPES.TREE}`,
      chance: 30,
      action: EVENT_ACTIONS.SPAWN,
      value: `${ENTITY_TYPES.APPLE}`,
    },
  ],
};
