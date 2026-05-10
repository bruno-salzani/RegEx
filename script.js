import { normalizeFlags, highlightText } from './src/regex-core.js';
import { renderGroups } from './src/dom-render.js';

const regexInput = document.getElementById('regexInput');
const flagsInput = document.getElementById('flagsInput');
const testInput = document.getElementById('testInput');
const regexStatus = document.getElementById('regexStatus');
const highlightOutput = document.getElementById('highlightOutput');
const groupsOutput = document.getElementById('groupsOutput');
const totalMatches = document.getElementById('totalMatches');
const firstIndex = document.getElementById('firstIndex');
const lastIndex = document.getElementById('lastIndex');
const themeToggle = document.getElementById('themeToggle');
const examplesHost = document.getElementById('examples');
const flagButtons = Array.from(document.querySelectorAll('.chip-btn'));

const examples = [
  {
    name: 'E-mail',
    regex: '^[a-z0-9._%+-]+@[a-z0-9.-]+\\.[a-z]{2,}$',
    flags: 'i',
    text: 'contato@empresa.com\nemail-invalido@\nfinanceiro@site.org'
  },
  {
    name: 'URL HTTP/HTTPS',
    regex: "https?:\\/\\/[\\w.-]+(?:\\.[\\w.-]+)+(?:[\\w\\-._~:\\/?#[\\]@!$&'()*+,;=.]+)?",
    flags: 'gi',
    text: 'Acesse https://example.com e http://sub.domain.com/path?x=1'
  },
  {
    name: 'CPF (formato)',
    regex: '^\\d{3}\\.\\d{3}\\.\\d{3}-\\d{2}$',
    flags: 'm',
    text: '123.456.789-10\n12345678910'
  },
  {
    name: 'Hashtags',
    regex: '#(\\w+)',
    flags: 'g',
    text: 'Tags: #regex #frontend #ux'
  }
];

function syncFlagButtons(flags) {
  flagButtons.forEach((btn) => {
    const isActive = flags.includes(btn.dataset.flag);
    btn.classList.toggle('active', isActive);
  });
}

function runRegex() {
  const pattern = regexInput.value;
  const rawFlags = normalizeFlags(flagsInput.value);
  flagsInput.value = rawFlags;
  syncFlagButtons(rawFlags);

  if (!pattern) {
    regexStatus.className = 'status neutral';
    regexStatus.textContent = 'Digite uma expressão para começar.';
    highlightOutput.textContent = testInput.value;
    groupsOutput.innerHTML = '<p class="status neutral">Nenhuma captura encontrada.</p>';
    totalMatches.textContent = '0';
    firstIndex.textContent = '-';
    lastIndex.textContent = '-';
    return;
  }

  let regex;
  try {
    regex = new RegExp(pattern, rawFlags.includes('g') ? rawFlags : `${rawFlags}g`);
    regexStatus.className = 'status ok';
    regexStatus.textContent = 'Expressão válida.';
  } catch (error) {
    regexStatus.className = 'status error';
    regexStatus.textContent = `Erro: ${error.message}`;
    highlightOutput.textContent = testInput.value;
    groupsOutput.innerHTML = '<p class="status error">Não foi possível processar os grupos.</p>';
    totalMatches.textContent = '0';
    firstIndex.textContent = '-';
    lastIndex.textContent = '-';
    return;
  }

  const text = testInput.value;
  const matches = Array.from(text.matchAll(regex));

  totalMatches.textContent = String(matches.length);
  firstIndex.textContent = matches.length ? String(matches[0].index) : '-';
  lastIndex.textContent = matches.length ? String(matches[matches.length - 1].index) : '-';
  highlightOutput.innerHTML = highlightText(text, matches);
  renderGroups(groupsOutput, matches);
}

function mountExamples() {
  examplesHost.innerHTML = examples
    .map((example, i) => `<button class="example-btn" data-example="${i}">${example.name}</button>`)
    .join('');

  examplesHost.addEventListener('click', (event) => {
    const button = event.target.closest('button[data-example]');
    if (!button) return;

    const example = examples[Number(button.dataset.example)];
    regexInput.value = example.regex;
    flagsInput.value = example.flags;
    testInput.value = example.text;
    runRegex();
  });
}

function setupTheme() {
  const savedTheme = localStorage.getItem('theme');
  if (savedTheme === 'light') {
    document.documentElement.classList.add('light');
  }

  themeToggle.addEventListener('click', () => {
    document.documentElement.classList.toggle('light');
    const isLight = document.documentElement.classList.contains('light');
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
  });
}

function initAds() {
  const adSlots = document.querySelectorAll('.adsbygoogle');
  adSlots.forEach(() => {
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {}
  });
}

flagButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const current = new Set(normalizeFlags(flagsInput.value).split('').filter(Boolean));
    const flag = btn.dataset.flag;
    if (current.has(flag)) {
      current.delete(flag);
    } else {
      current.add(flag);
    }
    flagsInput.value = Array.from(current).join('');
    runRegex();
  });
});

[regexInput, flagsInput, testInput].forEach((el) => {
  el.addEventListener('input', runRegex);
});

mountExamples();
setupTheme();
runRegex();
initAds();
