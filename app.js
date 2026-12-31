'use strict';

const el = id => document.getElementById(id);
const storageKey = 'jp-noshi-guide.language';
const stateKey = 'jp-noshi-guide.state';
const language = el('language');
const helpDialog = el('helpDialog');
const writeDialog = el('writeDialog');
const toast = el('toast');
let toastTimer = 0;

function showToast(message, durationMs = 1800) {
  if (!toast) return;
  clearTimeout(toastTimer);
  toast.textContent = String(message ?? '');
  if (typeof toast.showPopover === 'function') {
    try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    try { toast.showPopover(); } catch {}
  }
  toast.classList.add('show');
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
    if (typeof toast.hidePopover === 'function') {
      try { if (toast.matches(':popover-open')) toast.hidePopover(); } catch {}
    }
  }, durationMs);
}

const OCCASIONS = {
  wedding: {
    tone: 'celebration',
    noshi: true,
    knotType: 'musubikiri-red',
    usuzumi: false,
    presets: [10000, 20000, 30000, 50000, 70000, 100000],
    relations: [
      { id: 'friend', amount: 30000, ja: '友人・同僚', en: 'Friend / Colleague' },
      { id: 'couple', amount: 50000, ja: '夫婦で出席', en: 'Attending as Couple' },
      { id: 'subordinate', amount: 30000, ja: '部下・後輩へ', en: 'To Junior / Subordinate' },
      { id: 'relative', amount: 50000, ja: '親族・兄弟姉妹', en: 'Relative / Sibling' },
      { id: 'absent', amount: 10000, ja: '欠席・お祝いのみ', en: 'Absent / Gift Only' }
    ],
    sects: [],
    inscription: () => '寿',
    badges: {
      ja: ['紅白10本・結び切り', '濃墨', '新札'],
      en: ['10-strand Red/White Fixed Knot', 'Black Ink', 'New Bills']
    },
    rules: {
      ja: {
        mizuhiki: '紅白（または金銀）10本の「結び切り」／「あわじ結び」（一度きりの意味）',
        bills: '新札を用意。中袋の表に対してお札の肖像が「表・上向き」になるよう入れる',
        fold: '外袋の裏は上側を先に折り、下側を上向きに重ねる（幸せがこぼれない向き）',
        fukusa: '暖色系（赤・朱・えんじ・紫）を使い、右開きになるよう包む'
      },
      en: {
        mizuhiki: '10-strand red & white Musubikiri / Awaji fixed knot (once in a lifetime).',
        bills: 'Use crisp new bills; place portrait facing front & upright toward outer front.',
        fold: 'Fold top back flap first, then overlap bottom flap upward (holds fortune in).',
        fukusa: 'Use warm fukusa cloth (red, vermilion, purple); wrap to open on the right.'
      }
    }
  },
  celebration: {
    tone: 'celebration',
    noshi: true,
    knotType: 'chomusubi-red',
    usuzumi: false,
    presets: [5000, 10000, 20000, 30000, 50000],
    relations: [
      { id: 'baby', amount: 10000, ja: '出産・七五三', en: 'Birth / Child Milestone' },
      { id: 'school', amount: 10000, ja: '入学・卒業', en: 'School Entrance / Graduation' },
      { id: 'promotion', amount: 10000, ja: '昇進・栄転・退職祝', en: 'Promotion / Career' },
      { id: 'longevity', amount: 30000, ja: '長寿祝い（還暦等）', en: 'Longevity (Kanreki, etc.)' },
      { id: 'recovery', amount: 5000, ja: '快気祝・退院祝', en: 'Recovery / Get-Well Return' }
    ],
    sects: [],
    inscription: state => (state.relation === 'recovery' ? '快気祝' : '御祝'),
    badgesFor: state => state.relation === 'recovery'
      ? { ja: ['紅白5本・結び切り', '濃墨', '新札可'], en: ['5-strand Red/White Fixed Knot', 'Black Ink', 'New Bills OK'] }
      : { ja: ['紅白5〜7本・蝶結び', '濃墨', '新札'], en: ['Red/White Bow Knot', 'Black Ink', 'New Bills'] },
    rulesFor: state => state.relation === 'recovery'
      ? {
          ja: {
            mizuhiki: '紅白5本の「結び切り」（病気は繰り返さないよう一度きりの結び）',
            bills: '新札を用意。お札の肖像が「表・上向き」になるよう入れる',
            fold: '外袋の裏は上側を先に折り、下側を上向きに重ねる',
            fukusa: '暖色系または紫を使い、右開きになるよう包む'
          },
          en: {
            mizuhiki: '5-strand red & white Musubikiri fixed knot (illness should not repeat).',
            bills: 'Use new bills; place portrait facing front & upright.',
            fold: 'Fold top back flap first, then overlap bottom flap upward.',
            fukusa: 'Use warm or purple fukusa; wrap to open on the right.'
          }
        }
      : {
          ja: {
            mizuhiki: '紅白5本または7本の「蝶結び（花結び）」（何度あっても良いお祝い）',
            bills: '新札を用意。お札の肖像が「表・上向き」になるよう入れる',
            fold: '外袋の裏は上側を先に折り、下側を上向きに重ねる',
            fukusa: '暖色系（赤・朱・えんじ・紫）を使い、右開きになるよう包む'
          },
          en: {
            mizuhiki: '5 or 7-strand red & white Chomusubi bow knot (repeatable happy events).',
            bills: 'Use crisp new bills; place portrait facing front & upright.',
            fold: 'Fold top back flap first, then overlap bottom flap upward.',
            fukusa: 'Use warm fukusa cloth (red, vermilion, purple); wrap to open on the right.'
          }
        }
  },
  funeral: {
    tone: 'condolence',
    noshi: false,
    knotType: 'musubikiri-bw',
    usuzumi: true,
    presets: [3000, 5000, 10000, 30000, 50000, 100000],
    relations: [
      { id: 'acquaintance', amount: 5000, ja: '友人・知人・同僚', en: 'Friend / Colleague' },
      { id: 'business', amount: 5000, ja: '取引先・ご近所', en: 'Business / Neighbor' },
      { id: 'relative', amount: 10000, ja: '親族（おじ・おば等）', en: 'Relative (Aunt / Uncle)' },
      { id: 'close', amount: 30000, ja: '両親・兄弟姉妹', en: 'Parents / Sibling' }
    ],
    sects: [
      { id: 'buddhist', text: '御霊前', ja: '仏式（一般・通夜・葬儀）', en: 'Buddhist (Standard)' },
      { id: 'jodo', text: '御仏前', ja: '仏式（浄土真宗）', en: 'Buddhist (Jodo Shinshu)' },
      { id: 'shinto', text: '御玉串料', ja: '神道', en: 'Shinto' },
      { id: 'christian', text: '御花料', ja: 'キリスト教', en: 'Christian' },
      { id: 'unsure', text: '御霊前', ja: '宗派不明・無宗教', en: 'Unsure / Non-religious' }
    ],
    inscription: state => {
      const s = OCCASIONS.funeral.sects.find(x => x.id === state.sect);
      return s ? s.text : '御霊前';
    },
    badges: {
      ja: ['黒白・結び切り', '薄墨（表書き）', '旧札・折り目'],
      en: ['Black/White Fixed Knot', 'Pale Gray Ink', 'Creased Bills']
    },
    rules: {
      ja: {
        mizuhiki: '黒白（または双銀）5本の「結び切り」（悲しみを繰り返さない）',
        bills: '新札は避ける（手元に新札のみの場合は一度折って折り目をつける）。肖像は「裏・下向き」',
        fold: '外袋の裏は下側を先に折り、上側を下向きに重ねる（涙が流れ落ちる向き）',
        fukusa: '寒色系（紺・グレー・深緑・紫）を使い、左開きになるよう包む'
      },
      en: {
        mizuhiki: 'Black & white (or double-silver) Musubikiri fixed knot.',
        bills: 'Avoid crisp new bills (crease once if new); place portrait facing back & down.',
        fold: 'Fold bottom back flap first, then overlap top flap downward.',
        fukusa: 'Use cool fukusa cloth (navy, gray, dark green, purple); wrap to open on the left.'
      }
    }
  },
  memorial: {
    tone: 'condolence',
    noshi: false,
    knotType: 'musubikiri-bw',
    usuzumi: false,
    presets: [3000, 5000, 10000, 30000, 50000],
    relations: [
      { id: 'friend', amount: 5000, ja: '友人・知人', en: 'Friend / Acquaintance' },
      { id: 'relative', amount: 10000, ja: '親族', en: 'Relative' },
      { id: 'close', amount: 30000, ja: '近い親族', en: 'Close Family' }
    ],
    sects: [
      { id: 'buddhist', text: '御仏前', ja: '仏式（四十九日・法要）', en: 'Buddhist (49th Day & Later)' },
      { id: 'shinto', text: '御玉串料', ja: '神道（霊祭）', en: 'Shinto Memorial' },
      { id: 'christian', text: '御花料', ja: 'キリスト教（記念式）', en: 'Christian Memorial' }
    ],
    inscription: state => {
      const s = OCCASIONS.memorial.sects.find(x => x.id === state.sect);
      return s ? s.text : '御仏前';
    },
    badges: {
      ja: ['黒白・黄白 結び切り', '濃墨可', '新札可'],
      en: ['Black/White or Yellow/White Fixed', 'Black Ink OK', 'New Bills OK']
    },
    rules: {
      ja: {
        mizuhiki: '黒白または双銀（関西等は黄白）の「結び切り」',
        bills: '法要は予定行事のため新札も可。お札の肖像は「裏・下向き」に入れる',
        fold: '外袋の裏は下側を先に折り、上側を下向きに重ねる',
        fukusa: '寒色系（紺・グレー・深緑・紫）を使い、左開きになるよう包む'
      },
      en: {
        mizuhiki: 'Black/white, double-silver, or yellow/white (Kansai) Musubikiri fixed knot.',
        bills: 'New bills are acceptable for scheduled memorials; portrait faces back & down.',
        fold: 'Fold bottom back flap first, then overlap top flap downward.',
        fukusa: 'Use cool fukusa cloth (navy, gray, purple); wrap to open on the left.'
      }
    }
  }
};

const DAIJI_DIGITS = ['', '壱', '弐', '参', '四', '伍', '六', '七', '八', '九'];
function formatSub10000(n) {
  let out = '';
  const sen = Math.floor(n / 1000);
  const hyaku = Math.floor((n % 1000) / 100);
  const ju = Math.floor((n % 100) / 10);
  const ichi = n % 10;
  if (sen) out += (sen === 1 ? '壱' : DAIJI_DIGITS[sen]) + '阡';
  if (hyaku) out += (hyaku === 1 ? '壱' : DAIJI_DIGITS[hyaku]) + '陌';
  if (ju) out += (ju === 1 ? '' : DAIJI_DIGITS[ju]) + '拾';
  if (ichi) out += DAIJI_DIGITS[ichi];
  return out;
}

function toDaijiChars(amount) {
  const n = Math.max(1, Math.min(999999, Math.round(Number(amount) || 0)));
  const man = Math.floor(n / 10000);
  const rem = n % 10000;
  let body = '';
  if (man) body += formatSub10000(man) + '萬';
  if (rem) body += formatSub10000(rem);
  return ['金', ...body.split(''), '円', '也'];
}

function toDaijiString(amount) {
  const chars = toDaijiChars(amount);
  return chars[0] + ' ' + chars.slice(1).join('');
}

function getAmountWarning(occ, amount, lang) {
  const n = Math.round(Number(amount) || 0);
  const str = String(n);
  const has4or9 = str.includes('4') || str.includes('9');
  if (has4or9) {
    return lang === 'ja'
      ? '注意：4（死）や9（苦）を含む金額は冠婚葬祭では避けるのが一般的です。'
      : 'Note: Amounts containing 4 (death) or 9 (suffering) are generally avoided.';
  }
  if (occ === 'wedding') {
    if (n === 20000) {
      return lang === 'ja'
        ? '補足：2万円は偶数ですが、1万円札1枚＋5千円札2枚（計3枚・奇数）にすると許容されます。'
        : 'Tip: ¥20,000 is an even number; use 3 bills (1×¥10,000 + 2×¥5,000) so the bill count is odd.';
    }
    const manDigit = n >= 10000 ? Math.floor(n / 10000) : 0;
    if (n >= 10000 && n % 10000 === 0 && manDigit % 2 === 0 && manDigit !== 2) {
      return lang === 'ja'
        ? '注意：結婚のご祝儀は割り切れる偶数を避け、奇数（1万・3万・5万・7万）が基本です。'
        : 'Note: Even multiples are avoided for weddings; odd amounts (¥10k, ¥30k, ¥50k, ¥70k) are preferred.';
    }
  }
  return '';
}

function buildMizuhikiSvg(knotType) {
  if (knotType === 'chomusubi-red') {
    return '<svg viewBox="0 0 220 72" aria-hidden="true">' +
      '<path d="M8,36 H212" stroke="#d8d3c8" stroke-width="4" fill="none"/>' +
      '<path d="M8,31 H212" stroke="#9e3b2e" stroke-width="4" fill="none"/>' +
      '<path d="M110,33 C92,8 62,14 78,33 C90,42 104,35 110,33 Z" stroke="#9e3b2e" stroke-width="3.2" fill="#fdfcf7"/>' +
      '<path d="M110,33 C128,8 158,14 142,33 C130,42 116,35 110,33 Z" stroke="#9e3b2e" stroke-width="3.2" fill="#fdfcf7"/>' +
      '<path d="M107,35 L88,60 M113,35 L132,60" stroke="#9e3b2e" stroke-width="3" stroke-linecap="round"/>' +
      '<circle cx="110" cy="33" r="5.5" fill="#9e3b2e"/>' +
      '</svg>';
  }
  const isBw = knotType === 'musubikiri-bw';
  const topColor = isBw ? '#2c2a27' : '#9e3b2e';
  const botColor = isBw ? '#b5b2aa' : '#d8d3c8';
  const arcDir = isBw
    ? 'M86,34 C72,44 68,54 62,58 M134,34 C148,44 152,54 158,58'
    : 'M86,34 C72,24 68,14 62,10 M134,34 C148,24 152,14 158,10';
  return '<svg viewBox="0 0 220 72" aria-hidden="true">' +
    '<path d="M8,37 H212" stroke="' + botColor + '" stroke-width="4" fill="none"/>' +
    '<path d="M8,32 H212" stroke="' + topColor + '" stroke-width="4" fill="none"/>' +
    '<path d="' + arcDir + '" stroke="' + topColor + '" stroke-width="2.6" stroke-linecap="round" fill="none"/>' +
    '<ellipse cx="110" cy="34" rx="16" ry="9" fill="#fdfcf7" stroke="' + topColor + '" stroke-width="3"/>' +
    '<path d="M101,34 Q110,27 119,34 Q110,41 101,34 Z" fill="' + topColor + '"/>' +
    '</svg>';
}

function buildNoshiSvg(show) {
  if (!show) return '';
  return '<svg viewBox="0 0 32 40" aria-hidden="true">' +
    '<polygon points="16,2 30,14 22,38 10,38 2,14" fill="#9e3b2e"/>' +
    '<polygon points="16,6 25,14 19,34 13,34 7,14" fill="#fdfcf7"/>' +
    '<polygon points="16,10 21,16 16,28 11,16" fill="#d9a441"/>' +
    '</svg>';
}

const defaultState = {
  schemaVersion: 1,
  occasion: 'wedding',
  relation: 'friend',
  sect: 'buddhist',
  amount: 30000,
  showGrid: true,
  sheet: 'innerFront'
};

function sanitizeState(raw) {
  const s = { ...defaultState };
  if (!raw || typeof raw !== 'object') return s;
  if (Object.hasOwn(OCCASIONS, raw.occasion)) s.occasion = raw.occasion;
  const occ = OCCASIONS[s.occasion];
  if (occ.relations.some(r => r.id === raw.relation)) s.relation = raw.relation;
  else s.relation = occ.relations[0].id;
  if (occ.sects.length) {
    s.sect = occ.sects.some(x => x.id === raw.sect) ? raw.sect : occ.sects[0].id;
  } else {
    s.sect = 'buddhist';
  }
  const amt = Number(raw.amount);
  if (Number.isFinite(amt) && amt >= 1000 && amt <= 999999) {
    s.amount = Math.round(amt / 1000) * 1000 || 1000;
  } else {
    const rel = occ.relations.find(r => r.id === s.relation);
    s.amount = rel ? rel.amount : 30000;
  }
  if (typeof raw.showGrid === 'boolean') s.showGrid = raw.showGrid;
  if (['outer', 'innerFront', 'innerBack'].includes(raw.sheet)) s.sheet = raw.sheet;
  return s;
}

function loadInitialState() {
  let saved = null;
  try {
    const raw = localStorage.getItem(stateKey);
    if (raw) saved = JSON.parse(raw);
  } catch { saved = null; }
  const params = new URLSearchParams(location.hash.startsWith('#') ? location.hash.slice(1) : '');
  const merged = { ...(saved || {}) };
  if (params.has('occasion')) merged.occasion = params.get('occasion');
  if (params.has('relation')) merged.relation = params.get('relation');
  if (params.has('sect')) merged.sect = params.get('sect');
  if (params.has('amount')) merged.amount = Number(params.get('amount'));
  return sanitizeState(merged);
}

function saveState() {
  try {
    localStorage.setItem(stateKey, JSON.stringify(state));
  } catch {}
}

let state = loadInitialState();
let choice = matchLanguage(new URLSearchParams(location.search).get('lang'));
try { choice ||= matchLanguage(localStorage.getItem(storageKey)); } catch {}

el('version').textContent = RELEASE;
language.add(new Option('', 'auto'));
for (const [code, text] of Object.entries(messages)) language.add(new Option(text.name, code));

function currentLang() {
  return choice || detectLanguage(navigator.languages, navigator.language);
}

function renderAll() {
  const lang = currentLang();
  const occ = OCCASIONS[state.occasion];
  document.documentElement.dataset.tone = occ.tone;

  // Tabs
  for (const btn of el('occasionTabs').querySelectorAll('button[data-occ]')) {
    const active = btn.dataset.occ === state.occasion;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  }

  // Relation options
  const relSelect = el('relation');
  relSelect.innerHTML = '';
  for (const r of occ.relations) {
    relSelect.add(new Option(r[lang] || r.en, r.id));
  }
  relSelect.value = state.relation;

  // Sect options
  const sectField = el('sectField');
  const sectSelect = el('sect');
  if (occ.sects.length) {
    sectField.hidden = false;
    sectSelect.disabled = false;
    sectSelect.innerHTML = '';
    for (const s of occ.sects) sectSelect.add(new Option(s[lang] || s.en, s.id));
    sectSelect.value = state.sect;
  } else {
    sectField.hidden = true;
    sectSelect.disabled = true;
    sectSelect.innerHTML = '';
  }

  // Amount chips + custom input
  const chipsWrap = el('amountChips');
  chipsWrap.innerHTML = '';
  for (const preset of occ.presets) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'chip-btn' + (state.amount === preset ? ' active' : '');
    btn.textContent = '¥' + preset.toLocaleString('en-US');
    btn.onclick = () => {
      state.amount = preset;
      saveState();
      renderAll();
    };
    chipsWrap.appendChild(btn);
  }
  const customInput = el('customAmount');
  if (Number(customInput.value) !== state.amount) customInput.value = String(state.amount);

  // Envelope preview
  const inscription = occ.inscription(state);
  const inscEl = el('previewInscription');
  inscEl.textContent = inscription;
  inscEl.classList.toggle('usuzumi', occ.usuzumi);
  el('previewSender').textContent = lang === 'ja' ? '氏名' : 'Name';
  el('noshiMark').innerHTML = buildNoshiSvg(occ.noshi);
  const knot = (state.occasion === 'celebration' && state.relation === 'recovery')
    ? 'musubikiri-red' : occ.knotType;
  el('mizuhikiSvg').innerHTML = buildMizuhikiSvg(knot);

  // Badges
  const badgesObj = occ.badgesFor ? occ.badgesFor(state) : occ.badges;
  const badgeList = badgesObj[lang] || badgesObj.en;
  const badgeRow = el('etiquetteBadges');
  badgeRow.innerHTML = '';
  for (const b of badgeList) {
    const span = document.createElement('span');
    span.className = 'meta-badge';
    span.textContent = b;
    badgeRow.appendChild(span);
  }

  // Daiji + warning
  const daijiStr = toDaijiString(state.amount);
  el('daijiValue').textContent = daijiStr;
  const warnText = getAmountWarning(state.occasion, state.amount, lang);
  const warnEl = el('amountWarning');
  if (warnText) {
    warnEl.textContent = warnText;
    warnEl.hidden = false;
  } else {
    warnEl.textContent = '';
    warnEl.hidden = true;
  }

  // Etiquette rules
  const rulesObj = occ.rulesFor ? occ.rulesFor(state) : occ.rules;
  const rules = rulesObj[lang] || rulesObj.en;
  const t = messages[lang];
  const dl = el('rulesList');
  dl.innerHTML = '';
  const items = [
    [t.ruleMizuhiki, rules.mizuhiki],
    [t.ruleBills, rules.bills],
    [t.ruleFold, rules.fold],
    [t.ruleFukusa, rules.fukusa]
  ];
  for (const [dtText, ddText] of items) {
    const row = document.createElement('div');
    const dt = document.createElement('dt');
    dt.textContent = dtText;
    const dd = document.createElement('dd');
    dd.textContent = ddText;
    row.append(dt, dd);
    dl.appendChild(row);
  }

  // Update writing guide if open
  renderWriteGuide();
}

function renderWriteGuide() {
  const lang = currentLang();
  const occ = OCCASIONS[state.occasion];
  const inscription = occ.inscription(state);
  const chars = toDaijiChars(state.amount);
  const daijiStr = toDaijiString(state.amount);

  for (const btn of el('sheetTabs').querySelectorAll('button[data-sheet]')) {
    const active = btn.dataset.sheet === state.sheet;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-selected', String(active));
  }

  const toggleBtn = el('toggleGrid');
  toggleBtn.setAttribute('aria-pressed', String(state.showGrid));

  const canvas = el('writeCanvas');
  canvas.classList.toggle('show-grid', state.showGrid);
  canvas.classList.toggle('usuzumi-ink', occ.usuzumi && state.sheet === 'outer');
  canvas.innerHTML = '';

  if (state.sheet === 'outer') {
    const wrap = document.createElement('div');
    wrap.className = 'outer-sheet';
    const main = document.createElement('div');
    main.className = 'outer-main';
    main.textContent = inscription;
    const line = document.createElement('div');
    line.className = 'outer-knot-line';
    const sender = document.createElement('div');
    sender.className = 'outer-sender';
    sender.textContent = lang === 'ja' ? 'ご自身の氏名' : 'Your Full Name';
    wrap.append(main, line, sender);
    canvas.appendChild(wrap);
  } else if (state.sheet === 'innerFront') {
    const col = document.createElement('div');
    col.className = 'kanji-column';
    for (const ch of chars) {
      const cell = document.createElement('div');
      cell.className = 'kanji-cell';
      const span = document.createElement('span');
      span.className = 'kanji-char';
      span.textContent = ch;
      cell.appendChild(span);
      col.appendChild(cell);
    }
    canvas.appendChild(col);
  } else {
    const wrap = document.createElement('div');
    wrap.className = 'inner-back-sheet';
    const left = document.createElement('div');
    left.className = 'back-left';
    const addr = document.createElement('div');
    addr.className = 'back-col';
    addr.textContent = lang === 'ja' ? '〒〇〇〇ー〇〇〇〇　ご住所' : 'Postal Code & Address';
    const name = document.createElement('div');
    name.className = 'back-col';
    name.textContent = lang === 'ja' ? 'お名前' : 'Full Name';
    left.append(addr, name);
    const rightAmt = document.createElement('div');
    rightAmt.className = 'back-right-amt';
    rightAmt.textContent = daijiStr;
    wrap.append(left, rightAmt);
    canvas.appendChild(wrap);
  }

  const inkLabel = occ.usuzumi
    ? (lang === 'ja' ? '薄墨' : 'Pale Ink')
    : (lang === 'ja' ? '濃墨' : 'Black Ink');
  el('writeMeta').textContent = '¥' + state.amount.toLocaleString('en-US') + ' · ' + daijiStr + ' · ' + inkLabel;
}

function translate() {
  const code = currentLang();
  const t = messages[code];
  document.documentElement.lang = code;
  document.documentElement.dir = 'ltr';
  document.title = t.appTitle;
  language.options[0].textContent = t.auto;
  language.value = choice || 'auto';
  for (const id of ['language', 'help', 'close', 'closeWrite']) {
    const node = el(id);
    if (node) node.setAttribute('aria-label', t[id] || t.close);
  }
  for (const node of document.querySelectorAll('[data-text]')) {
    const key = node.dataset.text;
    if (Object.hasOwn(t, key)) node.textContent = t[key];
  }
  const fb = el('feedback');
  if (fb) {
    const ver = typeof RELEASE === 'string' ? RELEASE : '';
    const params = new URLSearchParams({ app: 'jp-noshi-guide', v: ver, lang: code });
    fb.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?' + params.toString());
  }
  renderAll();
}

async function copyText(text, successMsg) {
  const t = messages[currentLang()];
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text);
      showToast(successMsg || t.copiedToast);
      return true;
    }
  } catch {}
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    if (ok) {
      showToast(successMsg || t.copiedToast);
      return true;
    }
  } catch {}
  showToast(t.copyFailed, 2400);
  return false;
}

// Event bindings
language.onchange = () => {
  choice = matchLanguage(language.value);
  try {
    if (choice) localStorage.setItem(storageKey, choice);
    else localStorage.removeItem(storageKey);
  } catch {}
  if (location.protocol !== 'file:') {
    const url = new URL(location.href);
    url.searchParams.delete('lang');
    history.replaceState(null, '', url);
  }
  translate();
};

window.addEventListener('languagechange', () => {
  if (!choice) translate();
});

el('help').onclick = () => helpDialog.showModal();

for (const btn of el('occasionTabs').querySelectorAll('button[data-occ]')) {
  btn.onclick = () => {
    const nextOcc = btn.dataset.occ;
    if (!Object.hasOwn(OCCASIONS, nextOcc)) return;
    state.occasion = nextOcc;
    const occ = OCCASIONS[nextOcc];
    state.relation = occ.relations[0].id;
    state.amount = occ.relations[0].amount;
    state.sect = occ.sects.length ? occ.sects[0].id : 'buddhist';
    saveState();
    renderAll();
  };
}

el('relation').onchange = () => {
  const occ = OCCASIONS[state.occasion];
  state.relation = el('relation').value;
  const rel = occ.relations.find(r => r.id === state.relation);
  if (rel) state.amount = rel.amount;
  saveState();
  renderAll();
};

el('sect').onchange = () => {
  state.sect = el('sect').value;
  saveState();
  renderAll();
};

el('customAmount').oninput = () => {
  const val = Number(el('customAmount').value);
  if (Number.isFinite(val) && val >= 1000 && val <= 999999) {
    state.amount = Math.round(val);
    saveState();
    renderAll();
  }
};

el('copyDaiji').onclick = () => copyText(toDaijiString(state.amount));
el('copyWriteDaiji').onclick = () => copyText(toDaijiString(state.amount));

el('openWriteGuide').onclick = () => {
  renderWriteGuide();
  writeDialog.showModal();
};

el('closeWrite').onclick = () => writeDialog.close();

el('toggleGrid').onclick = () => {
  state.showGrid = !state.showGrid;
  saveState();
  renderWriteGuide();
};

for (const btn of el('sheetTabs').querySelectorAll('button[data-sheet]')) {
  btn.onclick = () => {
    state.sheet = btn.dataset.sheet;
    saveState();
    renderWriteGuide();
  };
}

el('shareGuide').onclick = async () => {
  const lang = currentLang();
  const t = messages[lang];
  const occ = OCCASIONS[state.occasion];
  const insc = occ.inscription(state);
  const daiji = toDaijiString(state.amount);
  const shareUrl = location.protocol === 'file:'
    ? 'https://peterkuo.github.io/jp-noshi-guide/#occasion=' + state.occasion + '&relation=' + state.relation + '&amount=' + state.amount
    : location.origin + location.pathname + '#occasion=' + state.occasion + '&relation=' + state.relation + '&amount=' + state.amount;
  const summary = lang === 'ja'
    ? `${t.appTitle}｜¥${state.amount.toLocaleString('en-US')}（${daiji}）・表書き「${insc}」`
    : `${t.appTitle} | ¥${state.amount.toLocaleString('en-US')} (${daiji}) · Inscription: ${insc}`;

  if (navigator.share) {
    try {
      await navigator.share({ title: t.appTitle, text: summary, url: shareUrl });
      return;
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
  }
  await copyText(summary + '\n' + shareUrl, t.sharedToast);
};

window.addEventListener('keydown', event => {
  if (event.key === '?' && !event.ctrlKey && !event.metaKey && !event.altKey) {
    const activeTag = document.activeElement?.tagName;
    if (activeTag === 'INPUT' || activeTag === 'TEXTAREA' || activeTag === 'SELECT') return;
    if (!helpDialog.open && !writeDialog.open) {
      event.preventDefault();
      helpDialog.showModal();
    }
  }
});

translate();

;(() => {
  const b = typeof document !== 'undefined' && document.getElementById('helpShareApp');
  if (!b || b.dataset.boundShareApp) return;
  b.dataset.boundShareApp = '1';
  b.addEventListener('click', async () => {
    const u = (location.protocol === 'http:' || location.protocol === 'https:') ? (location.origin + location.pathname) : location.href;
    const title = document.title || '';
    try {
      if (navigator.share) { await navigator.share({ title, url: u }); return; }
    } catch (e) { if (e && e.name === 'AbortError') return; }
    try { await navigator.clipboard.writeText(u); } catch { window.prompt('URL', u); }
  });
})();
