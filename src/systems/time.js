import { EVENT_ACTIONS, EVENT_TYPES } from "@shared/constants";

import { SimWorld } from "../world";

/** @type {SimSystem} */
export const sysTime = {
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
      action: EVENT_ACTIONS.WORLD_ATTRIBUTE,
      value: "time=0",
    },
    {
      name: "Increment Time",
      eventType: "time-increment",
      criteria: "",
      action: EVENT_ACTIONS.WORLD_ATTRIBUTE,
      value: "time=world.attributes.time + 1",
    },
    {
      name: "Process Time",
      eventType: "time-increment",
      criteria: "",
      action: EVENT_ACTIONS.FUNCTION,
      value: "simFunctions.processTime(world);",
    },
    {
      name: "Toggle Timer",
      eventType: "time-toggle-timer",
      criteria: "",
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
 * @param {import('../world').SimWorld} world
 */
export function processTime(world) {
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

/**
 * Get the time display value.
 * @param {SimWorld} world
 * @returns {string}
 */
export function timeDisplay(world) {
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

/**
 * Toggle the worldtimer.
 * @param {SimWorld} world
 */
export function toggleTimer(world) {
  if (world.attributes.timer) {
    clearInterval(world.attributes.timer);
    world.attributes.timer = null;
  } else {
    world.attributes.timer = setInterval(() => {
      world.runEvent("time-increment", world.events);
    }, 1000);
  }
}
