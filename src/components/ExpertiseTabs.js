import { claimText } from './html.js';

export default function ExpertiseTabs(equipment, activeTab = 'beginnerExplanation') {
  const tabs = [
    ['beginnerExplanation', 'Beginner'],
    ['intermediateExplanation', 'Intermediate'],
    ['advancedExplanation', 'Advanced']
  ];

  return `
    <section class="panel">
      <h3>Teaching levels</h3>
      <div class="tabs" role="tablist" aria-label="Expertise level explanations">
        ${tabs.map(([key, label]) => `
          <button data-tab-key="${key}" role="tab" aria-selected="${activeTab === key}" class="${activeTab === key ? 'selected' : ''}">${label}</button>
        `).join('')}
      </div>
      ${claimText(equipment[activeTab])}
    </section>
  `;
}
