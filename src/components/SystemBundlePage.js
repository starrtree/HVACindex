import CitationList from './CitationList.js';
import SimulationPanel from './SimulationPanel.js';
import SystemDiagram from './SystemDiagram.js';
import { claimText, escapeHtml } from './html.js';

export default function SystemBundlePage(system, equipment) {
  const includedEquipment = system.includedEquipmentIds
    .map((id) => equipment.find((item) => item.id === id))
    .filter(Boolean);

  return `
    <article class="system-page">
      <div>
        <h3>${escapeHtml(system.name)}</h3>
        ${claimText(system.description)}
      </div>
      ${SystemDiagram(system.diagramNodes, system.diagramEdges)}
      <section class="panel">
        <h4>Included equipment records</h4>
        ${includedEquipment.length ? `<ul class="pill-list">${includedEquipment.map((item) => `<li>${escapeHtml(item.name)}</li>`).join('')}</ul>` : '<p class="empty-state">Equipment records still need to be created for this bundle.</p>'}
      </section>
      <section class="panel">
        <h4>Sequence summary</h4>
        ${claimText(system.sequenceSummary)}
      </section>
      ${SimulationPanel({ placeholder: system.simulationPlaceholder })}
      <section class="panel">
        <h4>System sources</h4>
        ${CitationList(system.sources)}
      </section>
    </article>
  `;
}
