import { escapeHtml } from './html.js';

export default function CitationList(sources = []) {
  if (!sources.length) {
    return '<p class="empty-state">No sources attached yet. Add source-vault records before publishing.</p>';
  }

  return `
    <ol class="citation-list">
      ${sources.map((source) => `
        <li>
          <a href="${escapeHtml(source.url)}">${escapeHtml(source.title)}</a>
          <span>${escapeHtml(source.organization)}</span>
          <small>${escapeHtml(source.sourceType)} · accessed ${escapeHtml(source.accessedDate)}</small>
          ${source.notes ? `<p>${escapeHtml(source.notes)}</p>` : ''}
        </li>
      `).join('')}
    </ol>
  `;
}
