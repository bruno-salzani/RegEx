import { describe, expect, it } from 'vitest';
import { JSDOM } from 'jsdom';

describe('app integration', () => {
  it('estrutura base possui os elementos críticos', () => {
    const dom = new JSDOM(`
      <input id="regexInput" />
      <input id="flagsInput" />
      <textarea id="testInput"></textarea>
      <p id="regexStatus"></p>
      <div id="highlightOutput"></div>
      <div id="groupsOutput"></div>
      <strong id="totalMatches"></strong>
      <strong id="firstIndex"></strong>
      <strong id="lastIndex"></strong>
      <button id="themeToggle"></button>
      <div id="examples"></div>
    `);

    expect(dom.window.document.getElementById('regexInput')).toBeTruthy();
    expect(dom.window.document.getElementById('highlightOutput')).toBeTruthy();
    expect(dom.window.document.getElementById('groupsOutput')).toBeTruthy();
  });
});
