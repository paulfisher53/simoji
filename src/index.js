import { css, html, LitElement } from "lit";

const TILE_TYPES = {
  EMPTY: 0,
  GRASS: 1,
};

const ENTITY_TYPES = {
  TREE: 1,
  APPLE: 2,
  PERSON: 3,
};

const EVENT_TYPES = {
  INIT: "init",
  SPAWN: "spawn",
  SELECT_TILE: "select-tile",
  SELECT_ENTITY: "select-entity",
};

const EVENT_ACTIONS = {
  SPAWN: 1,
  FUNCTION: 2,
  ATTRIBUTE: 3,
  WORLD_ATTRIBUTE: 4,
};

/** @typedef {Object<string, (tile: SimTile, entity: SimEntity) => any>} SimFunctions */
const SIM_FUNCTIONS = {};

/**
 * @typedef {Object} SimEntity
 * @property {string} id
 * @property {number} x
 * @property {number} y
 * @property {number} type
 * @property {Object<string, any>} attributes
 */

/**
 * @typedef {Object} SimTile
 * @property {number} x
 * @property {number} y
 * @property {number} type
 */

/**
 * @typedef {Object} SimEntityType
 * @property {number} id
 * @property {string} name
 * @property {string} icon
 * @property {number} priority
 * @property {number} rarity
 */

/**
 * @typedef {Object} SimEvent
 * @property {string} name
 * @property {string} eventType
 * @property {number} chance
 * @property {number} action
 * @property {string} criteria
 * @property {string} value
 * @property {boolean} [runOnTiles=false]
 * @property {boolean} [runOnEntities=false]
 */

/**
 * @typedef {Object} SimAction
 * @property {string} name
 * @property {string} caption
 * @property {string} description
 * @property {string} icon
 */

/**
 * @typedef {Object} SimDisplay
 * @property {string} name
 * @property {string} icon
 * @property {string} description
 * @property {string} color
 * @property {string} value
 */

/**
 * @typedef {Object} SimSystem
 * @property {number} id
 * @property {string} name
 * @property {string} icon
 * @property {string} description
 * @property {SimEntityType[]} [entityTypes]
 * @property {SimEvent[]} [events]
 * @property {SimAction[]} [actions]
 * @property {SimDisplay[]} [displays]
 */

const sysPeople = {
  id: 2,
  name: "People",
  icon: "👤",
  description: "People are the inhabitants of the world.",
  entityTypes: [
    {
      id: ENTITY_TYPES.PERSON,
      name: "Person",
      icon: "👤",
      priority: 0,
      rarity: 0,
    },
  ],
  actions: [
    {
      name: "people-spawn",
      caption: "Spawn Person",
      description: "Spawn a person on the selected tile.",
      icon: "👤",
    },
  ],
  events: [
    {
      name: "Spawn Person",
      eventType: "people-spawn",
      criteria: "",
      chance: 100,
      action: EVENT_ACTIONS.SPAWN,
      value: `${ENTITY_TYPES.PERSON}`,
    },
    {
      name: "Init Person",
      eventType: EVENT_TYPES.SPAWN,
      criteria: `entity.type === ${ENTITY_TYPES.PERSON}`,
      chance: 100,
      action: EVENT_ACTIONS.FUNCTION,
      value: "simFunctions.spawnPerson(entity);",
    },
    {
      name: "Set Person Age",
      eventType: EVENT_TYPES.SPAWN,
      criteria: `entity.type === ${ENTITY_TYPES.PERSON}`,
      chance: 100,
      action: EVENT_ACTIONS.ATTRIBUTE,
      value: "age=simFunctions.rand(18, 25);",
    },
  ],
};

/**
 * Spawn a person.
 * @param {SimEntity} entity
 */
function spawnPerson(entity) {
  const genders = ["male", "female"];
  const faceColors = ["white", "yellow", "tan", "brown", "dark brown", "black"];
  const names = [
    [
      "Albert",
      "Benjamin",
      "Charles",
      "Daniel",
      "Edward",
      "Frank",
      "George",
      "Henry",
      "Isaac",
      "James",
      "John",
      "Kevin",
      "Louis",
      "Matthew",
      "Nathan",
      "Oliver",
      "Paul",
      "Richard",
      "Samuel",
      "Thomas",
      "William",
    ], // Male names (a-z)
    [
      "Abigail",
      "Emily",
      "Hannah",
      "Isabella",
      "Madison",
      "Olivia",
      "Sophia",
      "Victoria",
      "Zoey",
    ], // Female names (a-z)
  ];
  const maleIcons = [
    ["👨🏻", "👨🏻‍🦰", "👨🏻‍🦱", "👨🏻‍🦲"], //white
    ["👨‍🦰", "👨‍🦱", "👨‍🦲"], //yellow
    ["🧔🏼‍♂️", "👨🏼", "👱🏼‍♂️"], //tan
    ["👨🏽", "🧔🏽‍♂️", "👨🏽‍🦰"], //brown
    ["👨🏾‍🦱", "👨🏾‍🦳", "👨🏾‍🦲"], //dark brown
    ["👨🏿", "👨🏿‍🦰", "👨🏿‍🦱", "👨🏿‍🦲"], //black
  ];
  const femaleIcons = [
    ["👩🏻", "👩🏻‍🦰", "👩🏻‍🦱", "👩🏻‍🦲"], //white
    ["👩‍🦰", "👩‍🦱", "👩‍🦲"], //yellow
    ["👩🏼", "👩🏼", "👩🏼‍🦰"], //tan
    ["👩🏽", "🧔🏽‍♀️", "👩🏽‍🦰"], //brown
    ["👩🏾‍🦱", "👩🏾‍🦳", "👩🏾‍🦲"], //dark brown
    ["👩🏿", "👩🏿‍🦰", "👩🏿‍🦱", "👩🏿‍🦲"], //black
  ];

  entity.attributes.age = 0;

  const genderIndex = Math.floor(Math.random() * genders.length);
  const gender = genders[genderIndex];
  entity.attributes.gender = gender;

  const name =
    names[genderIndex][Math.floor(Math.random() * names[genderIndex].length)];
  entity.attributes.name = name;

  const faceColorIndex = Math.floor(Math.random() * faceColors.length);
  const faceColor = faceColors[faceColorIndex];
  entity.attributes.color = faceColor;
  const icons =
    gender === "male" ? maleIcons[faceColorIndex] : femaleIcons[faceColorIndex];
  const icon = icons[Math.floor(Math.random() * icons.length)];
  entity.attributes.icon = icon;
}
SIM_FUNCTIONS.spawnPerson = spawnPerson;

const sysResources = {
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

const sysEnergy = {
  id: 3,
  name: "Energy",
  icon: "🔋",
  description: "Energy is the life force of the world.",
  events: [
    {
      name: "Person Energy",
      eventType: EVENT_TYPES.SPAWN,
      criteria: `entity.type === ${ENTITY_TYPES.PERSON}`,
      chance: 100,
      action: EVENT_ACTIONS.ATTRIBUTE,
      value: "energy=100",
    },
    {
      name: "Person Energy Decrement",
      eventType: "time-increment",
      runOnEntities: true,
      criteria: `entity.type === ${ENTITY_TYPES.PERSON} && entity.attributes.status !== '😴 asleep'`,
      chance: 80,
      action: EVENT_ACTIONS.ATTRIBUTE,
      value: "energy=Math.max(entity.attributes.energy-10, 0)",
    },
    {
      name: "Person Sleepy",
      eventType: "attribute-energy",
      criteria: `entity.type === ${ENTITY_TYPES.PERSON} && entity.attributes.energy === 0`,
      chance: 100,
      action: EVENT_ACTIONS.ATTRIBUTE,
      value: "status='😴 asleep'",
    },
    {
      name: "Increase Energy",
      eventType: "time-increment",
      runOnEntities: true,
      criteria: `entity.type === ${ENTITY_TYPES.PERSON} && entity.attributes.status === '😴 asleep'`,
      chance: 75,
      action: EVENT_ACTIONS.ATTRIBUTE,
      value: "energy=Math.min(entity.attributes.energy+10, 100)",
    },
    {
      name: "Wake Up",
      eventType: "attribute-energy",
      criteria: `entity.type === ${ENTITY_TYPES.PERSON} && entity.attributes.status === '😴 asleep' && entity.attributes.energy === 100`,
      chance: 100,
      action: EVENT_ACTIONS.ATTRIBUTE,
      value: "status='😀 awake'",
    },
  ],
};

const sysTime = {
  id: 4,
  name: "Time",
  icon: "🕒",
  description:
    "Time is the measure of the duration of events and the sequences of events.",
  events: [
    {
      name: "Init World Time",
      eventType: EVENT_TYPES.INIT,
      criteria: "",
      chance: 100,
      action: EVENT_ACTIONS.WORLD_ATTRIBUTE,
      value: "time=0",
    },
    {
      name: "Increment Time",
      eventType: "time-increment",
      criteria: "",
      chance: 100,
      action: EVENT_ACTIONS.WORLD_ATTRIBUTE,
      value: "time=world.attributes.time + 1",
    },
    {
      name: "Process Time",
      eventType: "time-increment",
      criteria: "",
      chance: 100,
      action: EVENT_ACTIONS.FUNCTION,
      value: "simFunctions.processTime(world);",
    },
    {
      name: "Toggle Timer",
      eventType: "time-toggle-timer",
      criteria: "",
      chance: 100,
      action: EVENT_ACTIONS.FUNCTION,
      value: "simFunctions.toggleTimer(world);",
    },
  ],
  actions: [
    {
      name: "time-increment",
      caption: "+ Time",
      description: "Increment the time by 1.",
      icon: "🕒",
    },
    {
      name: "time-toggle-timer",
      caption: "Auto Time",
      description: "Toggle the world timer.",
      icon: "⏯",
    },
  ],
  displays: [
    {
      name: "Time Display",
      icon: "🕒",
      description:
        "Time is the measure of the duration of events and the sequences of events.",
      color: "red",
      value: "simFunctions.timeDisplay(world);",
    },
  ],
};

/**
 * Process the time.
 * @param {SimWorld} world
 */
function processTime(world) {
  const time = world.attributes.time;
  const day = Math.floor(time / 24);
  world.attributes.day = day;
  const year = Math.floor(time / 365);
  world.attributes.year = year;
  const hour = time % 24;
  world.attributes.hour = hour;
  const ampm = hour < 12 ? "AM" : "PM";
  world.attributes.ampm = ampm;
}
SIM_FUNCTIONS.processTime = processTime;

/**
 * Get the time display value.
 * @param {SimWorld} world
 * @returns {string}
 */
function timeDisplay(world) {
  if (!world.attributes.day) {
    processTime(world);
  }
  const day = world.attributes.day;
  const year = world.attributes.year;
  const hour = world.attributes.hour;
  const hourString = (hour % 12 || 12).toString().padStart(2, "0");
  const ampm = world.attributes.ampm;
  return `Day ${day + 1} Year ${year + 1}, ${hourString} ${ampm}${world.attributes.timer ? " (auto)" : ""}`;
}
SIM_FUNCTIONS.timeDisplay = timeDisplay;

/**
 * Toggle the worldtimer.
 * @param {SimWorld} world
 */
function toggleTimer(world) {
  if (world.attributes.timer) {
    clearInterval(world.attributes.timer);
    world.attributes.timer = null;
  } else {
    world.attributes.timer = setInterval(() => {
      world.runEvent("time-increment", world.events);
    }, 1000);
  }
}
SIM_FUNCTIONS.toggleTimer = toggleTimer;

/**
 * Evaludate code.
 * @param {string} code
 * @param {SimTile} [tile]
 * @param {SimEntity} [entity]
 * @param {SimWorld} [world]
 * @returns {any}
 */
function evaluateCode(code, tile, entity, world) {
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
function tileColor(tile) {
  let bgcolor = "white";
  if (tile.type === TILE_TYPES.GRASS) {
    bgcolor = "lightGreen";
  }
  return bgcolor;
}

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

/**
 * Get the color of an entity.
 * @param {SimEntityType} type
 * @returns {string}
 */
function entityColor(type) {
  return RARITY[type?.rarity || 0]?.color || RARITY[0].color;
}

/**
 * Get random number between min and max (inclusive).
 * @param {number} min
 * @param {number} max
 * @returns {number}
 */
function rand(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}
SIM_FUNCTIONS.rand = rand;

/**
 * Generate a unique GUID
 * @returns {string}
 */
function generateUID() {
  return crypto.randomUUID();
}

class SimWorld {
  /**
   * @param {Object} options
   * @param {number} [options.width=25]
   * @param {number} [options.height=25]
   * @param {Object.<string, SimTile>} [options.tiles={}]
   * @param {SimComponent} [options.component]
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
      (event.chance === 100 || rand(0, 100) < event.chance) &&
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

class SimComponent extends LitElement {
  constructor() {
    super();
    this.world = new SimWorld({ component: this });
    this.world.addSystem(sysResources);
    this.world.addSystem(sysPeople);
    this.world.addSystem(sysEnergy);
    this.world.addSystem(sysTime);
  }

  static get styles() {
    return css`
    :host {
      position: relative;
    }
      div.tile {
        display: inline-block;
        width: 20px;
        height: 20px;
        text-align: center;
        line-height: 20px;
        vertical-align: middle;
        margin: 2px;
        padding: 3px;
        border-radius: 5px;
        position: relative;
        cursor: pointer;
        user-select: none;
      }
      div.tile:hover {
        background-color: lightgray !important;
      }
      div.entity-count {
        font-size: 8px;
        color: white;
        background-color: red;
        padding: 2px;
        border-radius: 50%;
        line-height: 10px;
        width: 10px;
        height: 10px;
        text-align: center;
        vertical-align: middle;
        position: absolute;
        top: 0;
        right: 0;
        z-index: 100;
      }
      div.selected-tile {
        position: fixed;
        display: inline-block;
        top: 0;
        right: 0;
        z-index: 100;
        font-size: 12px;
        color: black;
        padding: 10px;
        border-radius: 5px;
        line-height: 10px;
        width: 200px;
        min-height: 200px;
        max-height: 90vh;
        overflow-y: auto;
      }
      div.entity {
        display: inline-block;
        color: white;        
        vertical-align: middle;
        background-color: #333;
        border-radius: 5px;      
        padding: 0 5px;  
        cursor: pointer;    
        line-height: 25px;
        vertical-align: middle;
        user-select: none;
        user-drag: none;
        -webkit-user-drag: none;
        -webkit-user-select: none;
        -webkit-user-select: none;
      }
      div.action {
        display: inline-block;
        font-size: 12px;
        color: white;
        background-color: #333;
        border-radius: 5px;
        padding: 5px;
        cursor: pointer;
        margin: 2px;
        user-select: none;
      }
      div.entity-details {
        padding: 10px;
        border-radius: 5px;
        background-color: #333;
        color: white;
      }
      div.entity-details strong {
        color: #ccc;
      }
      div.entity-details p {
        margin: 0;
        padding: 0;
        line-height: 1.5;
      }
      div.display {
        font-size: 12px;
        font-weight: bold;
        color: black;
        background-color: white;
        border-radius: 5px;
        padding: 2px;
        cursor: pointer;
        margin: 2px;
        text-align: center;
        line-height: 12px;
        border: 1px solid black;
        user-select: none;
      }
    `;
  }

  /**
   * Render an entity.
   * @param {SimEntity} entity
   * @param {string} [styles]
   * @returns {import("lit").TemplateResult}
   */
  renderEntity(entity, styles = "") {
    const entityType = this.world.getEntity(entity?.type);
    const icon = entity?.attributes?.icon || entityType?.icon;
    const name = entity?.attributes?.name || entityType?.name;
    const status = entity?.attributes?.status || "";
    return html`<div class="entity" style="${styles}">${icon} <span style="color: ${entityColor(entityType)};">${name}</span> ${status ? html`(${status})` : ""}</div>`;
  }

  /**
   * Render the details of an entity.
   * @param {SimEntity} entity
   * @returns {import("lit").TemplateResult}
   */
  renderEntityDetails(entity) {
    const entityType = this.world.getEntity(entity?.type);
    const icon = entity?.attributes?.icon || entityType?.icon;
    return html`<div class="entity-details">
    <p><strong style="color: ${entityColor(entityType)};">${icon} ${entityType?.name}</strong></p>
    <p><strong>ID:</strong> ${entity?.id}</p>
    <p><strong>Type:</strong> ${entityType?.name}</p>
    <p><strong>X:</strong> ${entity?.x}</p>
    <p><strong>Y:</strong> ${entity?.y}</p>
    ${Object.entries(entity?.attributes || {}).map(([key, value]) => {
      return html`<p><strong>${key}:</strong> ${value}</p>`;
    })}
    </div>`;
  }

  render() {
    return html`
      <div style="display: flex; flex-direction: row; gap: 5px;">
        ${this.world.displays.map((display) => {
          return html`<div class="display" style="color: ${display?.color};">${display?.icon} ${this.world.getDisplayValue(display)}</div>`;
        })}
      </div>
      <div>
        ${this.world.actions.map((action) => {
          return html`<div class="action" title="${action?.description}" @click=${() => {
            this.world.runEvent(
              action?.name,
              this.world.events,
              this.world.selectedTile,
              this.world.selectedEntity
            );
          }}>${action?.icon} ${action?.caption}</div>`;
        })}
      </div>
      <div>
        ${this.world.tileArray.map((tile) => {
          const bgcolor = tileColor(tile);
          const entity = this.world.getHighestPriorityEntity(tile);
          const entityType = this.world.getEntity(entity?.type);
          const entities = this.world.getTileEntities(tile);
          const icon = entity?.attributes?.icon || entityType?.icon;
          return html`<div class="tile" @click=${() => {
            this.world.runEvent(
              EVENT_TYPES.SELECT_TILE,
              this.world.events,
              tile
            );
          }} style="background-color: ${bgcolor};">${icon}${entities.length > 1 ? html`<div class="entity-count">${entities.length}</div>` : ""}</div>${(tile.x + 1) % this.world.width === 0 ? html`<br>` : ""}`;
        })}
      </div>
      <div class="selected-tile">
      ${
        this.world.selectedTile
          ? html`
        <h3>Tile - ${this.world.selectedTile?.x},${this.world.selectedTile?.y}</h3>        
        ${this.world.getTileEntities(this.world.selectedTile)?.map((entity) => {
          return html`<div class="entity-cont" @click=${() => {
            this.world.runEvent(
              EVENT_TYPES.SELECT_ENTITY,
              this.world.events,
              null,
              entity
            );
          }}>${this.renderEntity(entity, "margin: 2px;")}</div>`;
        })}
      `
          : ""
      }
      <br><br>
      ${
        this.world.selectedEntity
          ? html`${this.renderEntityDetails(this.world.selectedEntity)}`
          : ""
      }
      </div>
    `;
  }
}

customElements.define("sim-component", SimComponent);

const simComponent = document.createElement("sim-component");
document.body.appendChild(simComponent);
