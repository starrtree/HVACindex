import { escapeHtml } from './html.js';

export default function ImageGallery(imageSources = []) {
  if (!imageSources.length) {
    return `
      <section class="panel">
        <h3>Image and diagram provenance</h3>
        <p class="empty-state">No embed-ready images yet. Add licensed images, attribution, and source URLs from the evidence vault.</p>
      </section>
    `;
  }

  return `
    <section class="panel">
      <h3>Image and diagram provenance</h3>
      <div class="image-grid">
        ${imageSources.map((image) => `
          <figure>
            <img src="${escapeHtml(image.url)}" alt="${escapeHtml(image.caption)}" />
            <figcaption>${escapeHtml(image.caption)}</figcaption>
            <small>${escapeHtml(image.license)} · ${escapeHtml(image.attribution)}</small>
          </figure>
        `).join('')}
      </div>
    </section>
  `;
}
