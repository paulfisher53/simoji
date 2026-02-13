import { css, html, LitElement } from "lit";

import { EVENT_TYPES } from "@shared/constants";

import { sysEnergy } from "../systems/energy";
import { spawnPerson, sysPeople } from "../systems/people";
import { sysResources } from "../systems/resources";
import {
  processTime,
  sysTime,
  timeDisplay,
  toggleTimer,
} from "../systems/time";
import { entityColor, rand, SIM_FUNCTIONS, tileColor } from "../utils";
import { SimWorld } from "../world";

SIM_FUNCTIONS.spawnPerson = spawnPerson;
SIM_FUNCTIONS.processTime = processTime;
SIM_FUNCTIONS.timeDisplay = timeDisplay;
SIM_FUNCTIONS.toggleTimer = toggleTimer;
SIM_FUNCTIONS.rand = rand;

export class SimComponent extends LitElement {
  constructor() {
    super();
    this.world = new SimWorld({ component: this });

    this.systems = [
      { name: "Resources", sys: sysResources },
      { name: "People", sys: sysPeople },
      { name: "Time", sys: sysTime },
      { name: "Energy", sys: sysEnergy },
    ];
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
    const name = entity?.attributes?.name || entityType?.name;
    const status = entity?.attributes?.status || "";
    return html`<div class="entity-details">
      <p><strong style="color: ${entityColor(entityType)};">${icon} ${name}</strong> ${status ? html`(${status})` : ""}</p>
      <p><strong>ID:</strong> ${entity?.id}</p>
      <p><strong>Type:</strong> ${entityType?.name}</p>
      <p><strong>X:</strong> ${entity?.x}</p>
      <p><strong>Y:</strong> ${entity?.y}</p>
      ${Object.entries(entity?.attributes || {})
        .sort((a, b) => a[0].localeCompare(b[0]))
        .map(([key, value]) => {
          return html`<p><strong>${key}:</strong> ${entity?.attributeIcons?.[key] || ""} ${value}</p>`;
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
        <select @change=${(
          /** @type {{ target: { value: string; }; }} */ e
        ) => {
          this.world.addSystem(
            this.systems.find((system) => system.name === e.target.value)?.sys
          );
          this.requestUpdate();
        }}>
        <option value="">Select a system</option>
          ${this.systems
            .filter(
              (system) => !this.world.installedSystems.includes(system.sys.id)
            )
            .map((system) => {
              return html`<option value="${system.name}">${system.name}</option>`;
            })}
        </select>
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
          ${this.world
            .getTileEntities(this.world.selectedTile)
            ?.map((entity) => {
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
