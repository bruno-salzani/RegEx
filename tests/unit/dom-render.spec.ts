import { describe, expect, it } from 'vitest';
import { JSDOM } from 'jsdom';
import { renderGroups } from '../../src/dom-render.js';

describe('dom-render', () => {
  it('renderiza estado vazio quando não há matches', () => {
    const dom = new JSDOM('<div id="host"></div>');
    const host = dom.window.document.getElementById('host');

    renderGroups(host, []);

    expect(host.innerHTML).toContain('Nenhuma captura encontrada');
  });

  it('renderiza cards com grupos e escape seguro', () => {
    const dom = new JSDOM('<div id="host"></div>');
    const host = dom.window.document.getElementById('host');
    const matches = [
      Object.assign(['abc<script>', 'abc', undefined], { index: 3 }),
      Object.assign(['xyz', 'x', 'y'], { index: 10 })
    ];

    renderGroups(host, matches);

    expect(host.innerHTML).toContain('Match 1');
    expect(host.innerHTML).toContain('índice 3');
    expect(host.innerHTML).toContain('&lt;script&gt;');
    expect(host.innerHTML).toContain('Grupo 2: <strong>null</strong>');
    expect(host.querySelectorAll('.group-card').length).toBe(2);
  });
});
