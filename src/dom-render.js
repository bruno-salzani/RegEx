import { escapeHtml } from './regex-core.js';

export function renderGroups(host, matches) {
  if (!matches.length) {
    host.innerHTML = '<p class="status neutral">Nenhuma captura encontrada.</p>';
    return;
  }

  const cards = matches.map((match, idx) => {
    const groups = match.slice(1);
    const groupsHtml = groups.length
      ? groups
          .map((group, i) => `<li>Grupo ${i + 1}: <strong>${escapeHtml(group ?? 'null')}</strong></li>`)
          .join('')
      : '<li>Sem grupos de captura para este match.</li>';

    return `
      <div class="group-card">
        <div><strong>Match ${idx + 1}</strong> — índice ${match.index}</div>
        <div>Valor: <strong>${escapeHtml(match[0]) || '∅'}</strong></div>
        <ul>${groupsHtml}</ul>
      </div>
    `;
  });

  host.innerHTML = cards.join('');
}
