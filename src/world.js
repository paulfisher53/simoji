import { EVENT_ACTIONS, EVENT_TYPES, TILE_TYPES } from "@shared/constants";

import { evaluateCode, generateUID, rand } from "./utils";

export class SimWorld {
  /**
   * @param {Object} options
   * @param {number} [options.width=25]
   * @param {number} [options.height=25]
   * @param {Object.<string, SimTile>} [options.tiles={}]
   * @param {import('@components/sim').SimComponent} [options.component]
   */
  constructor({ width = 25, height = 25, tiles = {}, component }) {
    this.component = component;
    this.width = width;
    this.height = height;

    /** @type {SimSystem[]} */
    this.systems = [];

    /** @type {Object.<string, SimTile>} */
    this.tiles = tiles;
    this.tileCount = Object.keys(tiles).length;
    /** @type {SimTile|null} */
    this.selectedTile = null;

    /** @type {Object.<string, SimEntity>} */
    this.entities = {};
    /** @type {SimEntity|null} */
    this.selectedEntity = null;

    /** @type {Object.<string, any>} */
    this.attributes = {};

    if (this.tileCount === 0) {
      this.generateTiles();
    }

    this.selectedTile = this.tileArray[0];
  }

  /**
   * Get an entity by type.
   * @param {number} type
   * @returns {SimEntityType}
   */
  getEntity(type) {
    return this.entityTypes.find((entity) => entity.id === type);
  }

  /**
   * @param {SimTile} tile
   * @returns {SimEntity}
   */
  getHighestPriorityEntity(tile) {
    const entities = this.getTileEntities(tile);
    return entities.reduce((highest, entity) => {
      const entityType = this.getEntity(entity.type);
      const highestType = this.getEntity(highest?.type);
      return entityType?.priority < highestType?.priority ? entity : highest;
    }, entities[0]);
  }

  /**
   * Get the entities for a tile.
   * @param {SimTile} tile
   * @returns {SimEntity[]}
   */
  getTileEntities(tile) {
    return this.entitiesArray.filter(
      (entity) => entity.x === tile.x && entity.y === tile.y
    );
  }

  /**
   * Get the entities array.
   * @returns {SimEntity[]}
   */
  get entitiesArray() {
    return Object.values(this.entities);
  }

  /**
   * Generates the tiles for the world.
   */
  generateTiles() {
    for (let x = 0; x < this.width; x++) {
      for (let y = 0; y < this.height; y++) {
        this.tiles[`${x},${y}`] = { x, y, type: TILE_TYPES.GRASS };
      }
    }
  }

  /**
   * Get the installed systems.
   * @returns {number[]}
   */
  get installedSystems() {
    return this.systems.map((system) => system.id);
  }

  get tileArray() {
    return Object.values(this.tiles).sort((a, b) => a.y - b.y || a.x - b.x);
  }

  /**
   * Get all entity types from all systems.
   * @returns {SimEntityType[]}
   */
  get entityTypes() {
    return this.systems.flatMap((system) => system.entityTypes || []);
  }

  /**
   * Get all events from all systems.
   * @returns {SimEvent[]}
   */
  get events() {
    return this.systems.flatMap((system) => system.events || []);
  }

  /**
   * Get all actions from all systems.
   * @returns {SimAction[]}
   */
  get actions() {
    return this.systems.flatMap((system) => system.actions || []);
  }

  /**
   * Get all displays from all systems.
   * @returns {SimDisplay[]}
   */
  get displays() {
    return this.systems.flatMap((system) => system.displays || []);
  }

  /**
   * Get the value of a display.
   * @param {SimDisplay} display
   * @returns {any}
   */
  getDisplayValue(display) {
    return evaluateCode(
      display?.value,
      this.selectedTile,
      this.selectedEntity,
      this
    );
  }

  /**
   * Spawn an entity on a tile.
   * @param {SimTile} tile
   * @param {number} type
   */
  spawnEntity(tile, type) {
    const entity = {
      id: generateUID(),
      x: tile.x,
      y: tile.y,
      type,
      attributes: {},
      attributeIcons: {},
    };
    this.entities[entity.id] = entity;

    // Run spawn events.
    this.runEvent(EVENT_TYPES.SPAWN, this.events, tile, entity);
  }

  /**
   * Spawn an entity from another entity.
   * @param {SimEntity} entity
   * @param {number} type
   */
  spawnEntityFromEntity(entity, type) {
    const tile = this.tiles[`${entity.x},${entity.y}`];
    this.spawnEntity(tile, type);
  }

  /**
   * Run an event.
   * @param {string} eventType
   * @param {SimEvent[]} events
   * @param {SimTile} [tile]
   * @param {SimEntity} [entity]
   */
  runEvent(eventType, events, tile, entity) {
    if (eventType === EVENT_TYPES.SELECT_TILE) {
      this.selectedTile = tile;
      this.selectedEntity = null;
    }

    if (eventType === EVENT_TYPES.SELECT_ENTITY) {
      this.selectedEntity = entity;
    }

    const eventsToRun = events.filter((event) => event.eventType === eventType);
    for (const event of eventsToRun) {
      if (event.runOnTiles) {
        for (const tile of this.tileArray) {
          this.executeEvent(event, tile, entity);
        }
      } else if (event.runOnEntities) {
        for (const entity of this.entitiesArray) {
          const entityTile = this.tiles[`${entity.x},${entity.y}`];
          this.executeEvent(event, entityTile, entity);
        }
      } else {
        this.executeEvent(event, tile, entity);
      }
    }
    this.component?.requestUpdate();
  }

  /**
   * Execute an event.
   * @param {SimEvent} event
   * @param {SimTile} [tile]
   * @param {SimEntity} [entity]
   */
  executeEvent(event, tile, entity) {
    if (
      (!event.chance || event.chance === 100 || rand(0, 100) < event.chance) &&
      (!event.criteria ||
        evaluateCode(event.criteria, tile, entity, this) === true)
    ) {
      if (event.action === EVENT_ACTIONS.SPAWN && tile) {
        this.spawnEntity(tile, +event.value);
      }
      if (event.action === EVENT_ACTIONS.ATTRIBUTE) {
        const [attribute, value] = event.value.split("=");
        const newVal = evaluateCode(value, tile, entity, this);
        if (newVal !== entity.attributes[attribute]) {
          entity.attributes[attribute] = newVal;
          this.runEvent(`attribute-${attribute}`, this.events, tile, entity);
        }
      }
      if (event.action === EVENT_ACTIONS.ATTRIBUTE_ICON) {
        const [attribute, value] = event.value.split("=");
        entity.attributeIcons[attribute] = evaluateCode(
          value,
          tile,
          entity,
          this
        );
      }
      if (event.action === EVENT_ACTIONS.WORLD_ATTRIBUTE) {
        const [attribute, value] = event.value.split("=");
        this.attributes[attribute] = evaluateCode(value, tile, entity, this);
      }
      if (event.action === EVENT_ACTIONS.FUNCTION) {
        evaluateCode(event.value, tile, entity, this);
      }
    }
  }

  /**
   * Add a system to the world.
   * @param {SimSystem} system
   */
  addSystem(system) {
    this.systems.push(system);

    // Run init world events.
    this.runEvent(EVENT_TYPES.INIT, system.events);
  }

  /**
   * Convert the world to a save file.
   * @returns {string}
   */
  toSaveFile() {
    return JSON.stringify({
      width: this.width,
      height: this.height,
      tiles: this.tiles,
      entities: this.entities,
      systems: this.systems.map((system) => system.id),
    });
  }
}
