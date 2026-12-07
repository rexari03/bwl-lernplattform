import { LABS_FOUNDATION } from './labs-foundation.js';
import { LABS_MARKET } from './labs-market.js';
import { LABS_FINANCE } from './labs-finance.js';
import { LABS_HR } from './labs-hr.js';

export const LABS = {
  ...LABS_FOUNDATION,
  ...LABS_MARKET,
  ...LABS_FINANCE,
  ...LABS_HR,
};

export function mountLab(labId, container) {
  const lab = LABS[labId];
  if (!lab) {
    container.innerHTML = `<div class="callout callout-falle">Labor „${labId}“ nicht gefunden.</div>`;
    return;
  }
  container.innerHTML = `
    <div class="lab-card" data-lab-id="${labId}">
      <div class="lab-header">
        <div>
          <div class="lab-kicker">Interaktives Labor</div>
          <h3>${lab.title}</h3>
        </div>
        <a class="btn btn-sm" href="#labs/${labId}">Vollansicht ↗</a>
      </div>
      <p class="lab-desc">${lab.description}</p>
      <div class="lab-mount-body"></div>
    </div>
  `;
  const body = container.querySelector('.lab-mount-body');
  lab.render(body);
}
