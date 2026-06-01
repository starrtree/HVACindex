/**
 * @typedef {import('./source.js').Claim} Claim
 * @typedef {import('./source.js').Source} Source
 *
 * @typedef {Object} DiagramNode
 * @property {string} id
 * @property {string} label
 * @property {string} equipmentId
 * @property {number} x
 * @property {number} y
 *
 * @typedef {Object} DiagramEdge
 * @property {string} from
 * @property {string} to
 * @property {string} label
 *
 * @typedef {Object} SystemBundle
 * @property {string} id
 * @property {string} name
 * @property {Claim} description
 * @property {string[]} includedEquipmentIds
 * @property {DiagramEdge[]} connections
 * @property {Claim} sequenceSummary
 * @property {DiagramNode[]} diagramNodes
 * @property {DiagramEdge[]} diagramEdges
 * @property {Claim} simulationPlaceholder
 * @property {Source[]} sources
 */

export const systemSchemaVersion = '0.1.0';
