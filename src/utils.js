import { RARITY, TILE_TYPES } from "@shared/constants";

/** @type {Object<string, Function>} */
export const SIM_FUNCTIONS = {};

/**
 * Evaludate code.
 * @param {string} code
 * @param {SimTile} [tile]
 * @param {SimEntity} [entity]
 * @param {import('./world').SimWorld} [world]
 * @returns {any}
 */
export function evaluateCode(code, tile, entity, world) {
  try {
    // eslint-disable-next-line no-new-func
    return new Function(`const tile=arguments[0];
          const entity=arguments[1];
          const world=arguments[2];
          const simFunctions=arguments[3];
          return ${code};`)(tile, entity, world, SIM_FUNCTIONS);
  } catch (e) {
    console.warn(`Error evaluating code: ${code}`, e);
    return false;
  }
}

/**
 * Get the color of a tile.
 * @param {SimTile} tile
 * @returns {string}
 */
export function tileColor(tile) {
  let bgcolor = "white";
  if (tile.type === TILE_TYPES.GRASS) {
    bgcolor = "lightGreen";
  }
  return bgcolor;
}

/**
 * Get the color of an entity.
 * @param {SimEntityType} type
 * @returns {string}
 */
export function entityColor(type) {
  return RARITY[type?.rarity || 0]?.color || RARITY[0].color;
}

/**
 * Get random number between min and max (inclusive).
 * @param {number} min
 * @param {number} max
 * @returns {number}
 */
export function rand(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/**
 * Generate a unique GUID
 * @returns {string}
 */
export function generateUID() {
  return crypto.randomUUID();
}
