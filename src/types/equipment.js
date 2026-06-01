/**
 * Equipment records are the contract between the research vault and the UI.
 * Technical copy should remain placeholder or needs verification until a source packet is approved.
 *
 * @typedef {import('./source.js').Claim} Claim
 * @typedef {import('./source.js').ImageSource} ImageSource
 * @typedef {import('./source.js').Source} Source
 *
 * @typedef {Object} EquipmentRecord
 * @property {string} id
 * @property {string} name
 * @property {string[]} acronyms
 * @property {string} category
 * @property {Claim} purpose
 * @property {Claim} whereInstalled
 * @property {{description: Claim, imageSources: ImageSource[]}} whatItLooksLike
 * @property {Claim[]} inputs
 * @property {Claim[]} outputs
 * @property {{upstream: string[], downstream: string[], controls: string[], utilities: string[]}} connectedEquipment
 * @property {{cooling?: Claim, heating?: Claim, ventilation?: Claim, economizer?: Claim, faults?: Claim}} operatingSequence
 * @property {Claim[]} commonApplications
 * @property {Claim[]} sizingTerms
 * @property {Claim[]} performanceTerms
 * @property {Claim[]} maintenanceConcerns
 * @property {Claim[]} safetyCodeConcerns
 * @property {Claim} beginnerExplanation
 * @property {Claim} intermediateExplanation
 * @property {Claim} advancedExplanation
 * @property {Claim[]} simulationIdeas
 * @property {string[]} systemExamples
 * @property {Source[]} sources
 */

export const equipmentSchemaVersion = '0.1.0';
