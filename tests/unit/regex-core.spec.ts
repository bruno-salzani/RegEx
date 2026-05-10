import { describe, expect, it } from 'vitest';
import { escapeHtml, highlightText, normalizeFlags } from '../../src/regex-core.js';

describe('regex-core', () => {
  it('normalizeFlags remove duplicados e inválidos', () => {
    expect(normalizeFlags('ggiixz')).toBe('gi');
  });

  it('escapeHtml protege caracteres especiais', () => {
    expect(escapeHtml('<script>"x"</script>')).toContain('&lt;script&gt;');
  });

  it('highlightText destaca matches', () => {
    const regex = /abc/g;
    const matches = Array.from('abc 123 abc'.matchAll(regex));
    const result = highlightText('abc 123 abc', matches);
    expect(result).toContain('<mark>abc</mark>');
  });

  it('highlightText retorna texto escapado quando não há matches', () => {
    const result = highlightText('<b>safe</b>', []);
    expect(result).toBe('&lt;b&gt;safe&lt;/b&gt;');
  });

  it('highlightText trata match vazio com marcador', () => {
    const regex = /^/gm;
    const matches = Array.from('a\nb'.matchAll(regex));
    const result = highlightText('a\nb', matches);
    expect(result).toContain('<mark>∅</mark>');
  });
});
