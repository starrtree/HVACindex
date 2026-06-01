import CitationList from './CitationList.js';
import ExpertiseTabs from './ExpertiseTabs.js';
import ImageGallery from './ImageGallery.js';
import SimulationPanel from './SimulationPanel.js';
import { claimText, escapeHtml } from './html.js';

function claimList(title, claims = []) {
  return `
    <section class="panel compact-panel">
      <h3>${escapeHtml(title)}</h3>
      ${claims.length ? `<ul>${claims.map((claim) => `<li>${claimText(claim)}</li>`).join('')}</ul>` : '<p class="empty-state">No records yet.</p>'}
    </section>
  `;
}

function connectionList(connectedEquipment) {
  return `
    <section class="panel compact-panel">
      <h3>Connections</h3>
      ${Object.entries(connectedEquipment).map(([group, values]) => `
        <div class="connection-group">
          <strong>${escapeHtml(group)}</strong>
          <span>${escapeHtml(values.length ? values.join(', ') : 'Not mapped yet')}</span>
        </div>
      `).join('')}
    </section>
  `;
}

function sequenceSummary(sequence) {
  return `
    <section class="panel">
      <h3>Operating sequence placeholders</h3>
      <div class="sequence-grid">
        ${Object.entries(sequence).map(([mode, claim]) => `
          <article>
            <h4>${escapeHtml(mode)}</h4>
            ${claimText(claim)}
          </article>
        `).join('')}
      </div>
    </section>
  `;
}

export default function EquipmentDetailPage(equipment, activeTab) {
  return `
    <article class="detail-page">
      <header>
        <p class="eyebrow">Equipment detail</p>
        <h2>${escapeHtml(equipment.name)}</h2>
        <p class="aliases">${escapeHtml(equipment.acronyms.join(' · '))}</p>
      </header>

      <section class="panel">
        <h3>Purpose</h3>
        ${claimText(equipment.purpose)}
        <h3>Typical location</h3>
        ${claimText(equipment.whereInstalled)}
      </section>

      ${ExpertiseTabs(equipment, activeTab)}
      ${ImageGallery(equipment.whatItLooksLike.imageSources)}

      <div class="two-column">
        ${claimList('Inputs', equipment.inputs)}
        ${claimList('Outputs', equipment.outputs)}
      </div>

      ${connectionList(equipment.connectedEquipment)}
      ${sequenceSummary(equipment.operatingSequence)}

      <div class="two-column">
        ${claimList('Sizing terms', equipment.sizingTerms)}
        ${claimList('Performance terms', equipment.performanceTerms)}
        ${claimList('Maintenance concerns', equipment.maintenanceConcerns)}
        ${claimList('Safety/code concerns', equipment.safetyCodeConcerns)}
      </div>

      ${SimulationPanel({ ideas: equipment.simulationIdeas })}

      <section class="panel">
        <h3>Sources</h3>
        ${CitationList(equipment.sources)}
      </section>
    </article>
  `;
}
