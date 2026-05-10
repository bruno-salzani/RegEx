export function escapeHtml(text) {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;');
}

export function normalizeFlags(flags) {
  return [...new Set(flags.replace(/[^gimsuy]/g, '').split(''))].join('');
}

export function highlightText(text, matches) {
  if (!matches.length) return escapeHtml(text);

  let result = '';
  let cursor = 0;

  for (const match of matches) {
    const start = match.index;
    const matchText = match[0];
    const end = start + matchText.length;

    if (start > cursor) {
      result += escapeHtml(text.slice(cursor, start));
    }

    if (matchText.length === 0) {
      result += '<mark>∅</mark>';
      cursor = start;
      continue;
    }

    result += `<mark>${escapeHtml(matchText)}</mark>`;
    cursor = end;
  }

  if (cursor < text.length) {
    result += escapeHtml(text.slice(cursor));
  }

  return result;
}
