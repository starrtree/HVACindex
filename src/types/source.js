/**
 * @typedef {'standard' | 'government' | 'certification' | 'manufacturer' | 'image' | 'internal-note'} SourceType
 * @typedef {'verified' | 'needs verification' | 'placeholder'} VerificationStatus
 * @typedef {'high' | 'medium' | 'low' | 'unknown'} Confidence
 *
 * @typedef {Object} Source
 * @property {string} id Stable source identifier used by claim and image references.
 * @property {string} title Human-readable title.
 * @property {string} organization Publisher or owning organization.
 * @property {string} url Canonical source link.
 * @property {SourceType} sourceType Classification used by the evidence gate.
 * @property {string} accessedDate ISO date when the source was checked.
 * @property {string} notes Usage notes, limitations, or rights reminders.
 *
 * @typedef {Object} Claim
 * @property {string} text Claim or explanatory copy.
 * @property {string[]} sourceIds Source identifiers supporting the claim.
 * @property {Confidence} confidence Confidence level for the current draft.
 * @property {VerificationStatus} verificationStatus Whether the claim is ready for publication.
 *
 * @typedef {Object} ImageSource
 * @property {string} url Direct or future asset URL.
 * @property {string} caption Display caption.
 * @property {string} sourceUrl Original source page or file.
 * @property {string} license License or rights status.
 * @property {string} attribution Required attribution text.
 * @property {string} usageNotes Notes about whether the image can be embedded.
 */

export const verificationStatuses = ['verified', 'needs verification', 'placeholder'];
export const confidenceLevels = ['high', 'medium', 'low', 'unknown'];
