import { loadEquipmentRecords } from './data/equipment/index.js';
import { loadSystemBundles } from './data/systems/index.js';
import EquipmentCard from './components/EquipmentCard.js';
import EquipmentDetailPage from './components/EquipmentDetailPage.js';
import SystemBundlePage from './components/SystemBundlePage.js';
import { escapeHtml } from './components/html.js';
import './styles.css';

let equipmentRecords = [];
let systemBundles = [];

const state = {
  selectedEquipmentId: null,
  selectedSystemId: null,
  category: 'All',
  query: '',
  activeTab: 'beginnerExplanation'
};

function getCategories() {
  return ['All', ...Array.from(new Set(equipmentRecords.map((item) => item.category)))];
}

function filteredEquipment() {
  const normalizedQuery = state.query.trim().toLowerCase();
  return equipmentRecords.filter((item) => {
    const matchesCategory = state.category === 'All' || item.category === state.category;
    const searchableText = [item.name, item.category, ...(item.acronyms ?? [])].join(' ').toLowerCase();
    return matchesCategory && (!normalizedQuery || searchableText.includes(normalizedQuery));
  });
}

function render() {
  const equipmentList = filteredEquipment();
  const selectedEquipment = equipmentRecords.find((item) => item.id === state.selectedEquipmentId) ?? equipmentList[0] ?? equipmentRecords[0];
  const selectedSystem = systemBundles.find((item) => item.id === state.selectedSystemId) ?? systemBundles[0];

  document.querySelector('#root').innerHTML = `
    <main>
      <section class="hero">
        <p class="eyebrow">Evidence-first prototype</p>
        <h1>Commercial HVAC Equipment Library</h1>
        <p>A data-driven shell for equipment cards, source citations, image provenance, expertise-level tabs, system bundles, and simulation placeholders. Mock content is intentionally marked for verification until the research vault provides approved source packets.</p>
      </section>

      <section class="toolbar" aria-label="Equipment filters">
        <label>
          Search equipment
          <input id="equipment-search" type="search" placeholder="Try RTU, AHU, VAV..." value="${escapeHtml(state.query)}" />
        </label>
        <label>
          Category
          <select id="category-filter">
            ${getCategories().map((item) => `<option ${state.category === item ? 'selected' : ''}>${escapeHtml(item)}</option>`).join('')}
          </select>
        </label>
      </section>

      <section class="layout">
        <aside class="card-grid" aria-label="Equipment cards">
          ${equipmentList.map((item) => EquipmentCard(item, selectedEquipment?.id === item.id)).join('')}
        </aside>
        ${selectedEquipment ? EquipmentDetailPage(selectedEquipment, state.activeTab) : ''}
      </section>

      <section class="systems-section">
        <div class="section-heading">
          <p class="eyebrow">System bundles</p>
          <h2>Connection templates for future interactive diagrams</h2>
        </div>
        <div class="system-tabs" aria-label="System bundle selector">
          ${systemBundles.map((system) => `<button data-system-id="${escapeHtml(system.id)}" class="${selectedSystem?.id === system.id ? 'selected' : ''}">${escapeHtml(system.name)}</button>`).join('')}
        </div>
        ${selectedSystem ? SystemBundlePage(selectedSystem, equipmentRecords) : ''}
      </section>
    </main>
  `;

  bindEvents();
}

function bindEvents() {
  document.querySelector('#equipment-search')?.addEventListener('input', (event) => {
    state.query = event.target.value;
    render();
  });

  document.querySelector('#category-filter')?.addEventListener('change', (event) => {
    state.category = event.target.value;
    render();
  });

  document.querySelectorAll('[data-equipment-id]').forEach((button) => {
    button.addEventListener('click', () => {
      state.selectedEquipmentId = button.dataset.equipmentId;
      state.activeTab = 'beginnerExplanation';
      render();
    });
  });

  document.querySelectorAll('[data-tab-key]').forEach((button) => {
    button.addEventListener('click', () => {
      state.activeTab = button.dataset.tabKey;
      render();
    });
  });

  document.querySelectorAll('[data-system-id]').forEach((button) => {
    button.addEventListener('click', () => {
      state.selectedSystemId = button.dataset.systemId;
      render();
    });
  });
}

async function boot() {
  try {
    [equipmentRecords, systemBundles] = await Promise.all([loadEquipmentRecords(), loadSystemBundles()]);
    state.selectedEquipmentId = equipmentRecords[0]?.id ?? null;
    state.selectedSystemId = systemBundles[0]?.id ?? null;
    render();
  } catch (error) {
    document.querySelector('#root').innerHTML = `<main><section class="panel"><h1>Data load failed</h1><p>${escapeHtml(error.message)}</p></section></main>`;
  }
}

boot();
