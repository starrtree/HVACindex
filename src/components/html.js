export function escapeHtml(value = '') {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

export function statusBadge(status = 'placeholder') {
  const className = `status status-${status.replaceAll(' ', '-')}`;
  return `<span class="${className}">${escapeHtml(status)}</span>`;
}

export function claimText(claim) {
  if (!claim) return '';
  const sources = claim.sourceIds?.length ? `Sources: ${claim.sourceIds.join(', ')}` : 'No source attached yet';
  return `
    <div class="claim">
      <p>${escapeHtml(claim.text)}</p>
      <div class="claim-meta">
        ${statusBadge(claim.verificationStatus)}
        <span>Confidence: ${escapeHtml(claim.confidence ?? 'unknown')}</span>
        <span>${escapeHtml(sources)}</span>
      </div>
    </div>
  `;
}
