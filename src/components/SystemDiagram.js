import { escapeHtml } from './html.js';

export default function SystemDiagram(nodes = [], edges = []) {
  const lines = edges.map((edge) => {
    const from = nodes.find((node) => node.id === edge.from);
    const to = nodes.find((node) => node.id === edge.to);
    if (!from || !to) return '';
    return `<line x1="${from.x}" y1="${from.y}" x2="${to.x}" y2="${to.y}"></line>`;
  }).join('');

  const nodeMarkup = nodes.map((node) => `
    <div class="diagram-node" style="left: ${node.x}%; top: ${node.y}%">${escapeHtml(node.label)}</div>
  `).join('');

  const labels = edges.map((edge) => {
    const from = nodes.find((node) => node.id === edge.from);
    const to = nodes.find((node) => node.id === edge.to);
    if (!from || !to) return '';
    return `<span class="diagram-label" style="left: ${(from.x + to.x) / 2}%; top: ${(from.y + to.y) / 2}%">${escapeHtml(edge.label)}</span>`;
  }).join('');

  return `
    <div class="diagram" role="img" aria-label="Placeholder system connection diagram">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${lines}</svg>
      ${nodeMarkup}
      ${labels}
    </div>
  `;
}
