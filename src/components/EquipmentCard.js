import { escapeHtml, statusBadge } from './html.js';

export default function EquipmentCard(equipment, isSelected) {
  return `
    <button class="equipment-card ${isSelected ? 'selected' : ''}" data-equipment-id="${escapeHtml(equipment.id)}">
      <span class="equipment-category">${escapeHtml(equipment.category)}</span>
      <strong>${escapeHtml(equipment.name)}</strong>
      <span>${escapeHtml(equipment.acronyms.join(' · '))}</span>
      ${statusBadge(equipment.purpose.verificationStatus)}
    </button>
  `;
}
