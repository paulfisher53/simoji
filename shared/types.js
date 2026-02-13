/**
 * @typedef {Object} SimEntity
 * @property {string} id
 * @property {number} x
 * @property {number} y
 * @property {number} type
 * @property {Object<string, any>} [attributes]
 * @property {Object<string, string>} [attributeIcons]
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
 * @property {number} [chance]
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
