import { ENTITY_TYPES, EVENT_ACTIONS, EVENT_TYPES } from "@shared/constants";

/** @type {SimSystem} */
export const sysEnergy = {
  id: 3,
  name: "Energy",
  icon: "🔋",
  description: "Energy is the life force of the world.",
  events: [
    {
      name: "Person Energy",
      eventType: EVENT_TYPES.SPAWN,
      criteria: `entity.type === ${ENTITY_TYPES.PERSON}`,
      action: EVENT_ACTIONS.ATTRIBUTE,
      value: "energy=100",
    },
    {
      name: "Person Energy Icon",
      eventType: EVENT_TYPES.SPAWN,
      criteria: `entity.type === ${ENTITY_TYPES.PERSON}`,
      action: EVENT_ACTIONS.ATTRIBUTE_ICON,
      value: "energy='⚡'",
    },
    {
      name: "Person Energy Decrement",
      eventType: "time-increment",
      runOnEntities: true,
      criteria: `entity.type === ${ENTITY_TYPES.PERSON} && entity.attributes.status !== 'asleep'`,
      chance: 80,
      action: EVENT_ACTIONS.ATTRIBUTE,
      value: "energy=Math.max(entity.attributes.energy-10, 0)",
    },
    {
      name: "Person Sleepy",
      eventType: "attribute-energy",
      criteria: `entity.type === ${ENTITY_TYPES.PERSON} && entity.attributes.energy === 0`,
      action: EVENT_ACTIONS.ATTRIBUTE,
      value: "status='asleep'",
    },
    {
      name: "Increase Energy",
      eventType: "time-increment",
      runOnEntities: true,
      criteria: `entity.type === ${ENTITY_TYPES.PERSON} && entity.attributes.status === 'asleep'`,
      chance: 75,
      action: EVENT_ACTIONS.ATTRIBUTE,
      value: "energy=Math.min(entity.attributes.energy+10, 100)",
    },
    {
      name: "Wake Up",
      eventType: "attribute-energy",
      criteria: `entity.type === ${ENTITY_TYPES.PERSON} && entity.attributes.status === 'asleep' && entity.attributes.energy === 100`,
      action: EVENT_ACTIONS.ATTRIBUTE,
      value: "status='awake'",
    },
  ],
};
