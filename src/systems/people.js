import { ENTITY_TYPES, EVENT_ACTIONS, EVENT_TYPES } from "@shared/constants";

/** @type {SimSystem} */
export const sysPeople = {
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
      action: EVENT_ACTIONS.SPAWN,
      value: `${ENTITY_TYPES.PERSON}`,
    },
    {
      name: "Init Person",
      eventType: EVENT_TYPES.SPAWN,
      criteria: `entity.type === ${ENTITY_TYPES.PERSON}`,
      action: EVENT_ACTIONS.FUNCTION,
      value: "simFunctions.spawnPerson(entity);",
    },
    {
      name: "Set Person Age",
      eventType: EVENT_TYPES.SPAWN,
      criteria: `entity.type === ${ENTITY_TYPES.PERSON}`,
      action: EVENT_ACTIONS.ATTRIBUTE,
      value: "age=simFunctions.rand(18, 25);",
    },
  ],
};

/**
 * Spawn a person.
 * @param {SimEntity} entity
 */
export function spawnPerson(entity) {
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

  entity.attributes.status = "idle";
  entity.attributeIcons.status = "💤";
}
