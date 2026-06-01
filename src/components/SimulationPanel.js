import { claimText } from './html.js';

export default function SimulationPanel({ ideas = [], placeholder } = {}) {
  const ideaList = ideas.length ? `<ul>${ideas.map((idea) => `<li>${claimText(idea)}</li>`).join('')}</ul>` : '';
  return `
    <section class="panel simulation-panel">
      <h3>Simulation placeholder</h3>
      ${placeholder ? claimText(placeholder) : ''}
      ${ideaList}
      ${!placeholder && !ideas.length ? '<p class="empty-state">No simulation notes yet.</p>' : ''}
    </section>
  `;
}
