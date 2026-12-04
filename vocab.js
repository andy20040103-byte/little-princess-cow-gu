/* ═══════════════════════════════════════
   研究所英文高頻單字表 & 單字練習區
   ════════════════════════════════════════ */

const VOCAB_MASTERED_KEY = 'vocab_mastered_words';
const VOCAB_UNFAMILIAR_KEY = 'vocab_unfamiliar_words';

let vocabState = {
  school: 'all',
  prob: 'all',
  search: '',
  visibleLimit: 120,
  mastered: new Set(JSON.parse(localStorage.getItem(VOCAB_MASTERED_KEY) || '[]')),
  unfamiliar: new Map(
    (JSON.parse(localStorage.getItem(VOCAB_UNFAMILIAR_KEY) || '[]')).map(item => [item.word.toLowerCase(), item])
  )
};

let currentPopoverWordData = null;

let vpState = {
  mode: 'quiz', // 'quiz' | 'flashcard' | 'cloze'
  pool: [],
  index: 0,
  score: 0,
  answered: 0,
  streak: 0,
  maxStreak: 0,
  flipped: false,
  currentAnswered: false,
  selectedOption: null,
  currentOptions: []
};

const PROB_LABELS = {
  high: '高',
  medium: '中',
  low: '低'
};

document.addEventListener('DOMContentLoaded', () => {
  if (typeof VOCAB_DATABASE === 'undefined') {
    console.warn('VOCAB_DATABASE 未載入');
    return;
  }

  const searchEl = document.getElementById('vocab-search-input');
  if (searchEl) {
    searchEl.addEventListener('input', (e) => {
      vocabState.search = e.target.value.trim().toLowerCase();
      vocabState.visibleLimit = 120;
      renderVocabList();
    });
  }

  // Sync practice school selector word counts with VOCAB_DATABASE
  const schoolSel = document.getElementById('vp-school-select');
  if (schoolSel) {
    Array.from(schoolSel.options).forEach(opt => {
      const bucket = VOCAB_DATABASE[opt.value];
      if (bucket) {
        opt.textContent = `${bucket.label} (${bucket.words.length}字)`;
      }
    });
  }

  renderVocabList();
  renderUnfamiliarSection();
  initVocabPractice();
});

function saveUnfamiliar() {
  localStorage.setItem(VOCAB_UNFAMILIAR_KEY, JSON.stringify([...vocabState.unfamiliar.values()]));
}

function isUnfamiliarWord(word) {
  if (!word) return false;
  return vocabState.unfamiliar.has(word.toLowerCase());
}

function buildUnfamiliarPayload(word, pos, zh, antonyms, example, exampleSource, exampleIsOriginal) {
  return {
    word: String(word).trim(),
    pos: pos || '',
    zh: zh || '',
    antonyms: Array.isArray(antonyms) ? antonyms : [],
    example: example || '',
    exampleSource: exampleSource || '',
    exampleIsOriginal: Boolean(exampleIsOriginal),
    examCount: 1,
    totalExams: VOCAB_DATABASE?.all?.totalExams || 33,
    totalCount: 1,
    years: [],
    prob: 'high'
  };
}

function toggleUnfamiliarFromPopover(btn) {
  if (!currentPopoverWordData) return;
  const key = currentPopoverWordData.word.toLowerCase();
  if (vocabState.unfamiliar.has(key)) {
    vocabState.unfamiliar.delete(key);
  } else {
    vocabState.unfamiliar.set(key, currentPopoverWordData);
  }
  saveUnfamiliar();
  renderUnfamiliarSection();
  if (btn) {
    const isU = vocabState.unfamiliar.has(key);
    btn.classList.toggle('is-unfamiliar', isU);
    btn.textContent = isU ? '📌 已加入不熟單字' : '➕ 加入不熟單字';
  }
}

function removeUnfamiliarWord(word, event) {
  if (event) event.stopPropagation();
  vocabState.unfamiliar.delete(word.toLowerCase());
  saveUnfamiliar();
  renderUnfamiliarSection();
  if (vpState.schoolKey === 'unfamiliar') {
    initVocabPractice();
  }
}

function clearUnfamiliarWords() {
  if (vocabState.unfamiliar.size === 0) return;
  vocabState.unfamiliar.clear();
  saveUnfamiliar();
  renderUnfamiliarSection();
  if (vpState.schoolKey === 'unfamiliar') {
    initVocabPractice();
  }
}

function practiceUnfamiliarWords() {
  const schoolSel = document.getElementById('vp-school-select');
  if (schoolSel) {
    schoolSel.value = 'unfamiliar';
  }
  initVocabPractice();
  const sec = document.getElementById('vocab-practice');
  if (sec) sec.scrollIntoView({ behavior: 'smooth' });
}

function renderUnfamiliarSection() {
  const list = [...vocabState.unfamiliar.values()].reverse();
  const count = list.length;

  const navBadge = document.getElementById('nav-unfamiliar-count');
  if (navBadge) {
    navBadge.textContent = count;
    navBadge.classList.toggle('hidden', count === 0);
  }

  const schoolSel = document.getElementById('vp-school-select');
  if (schoolSel) {
    const unfOpt = Array.from(schoolSel.options).find(o => o.value === 'unfamiliar');
    if (unfOpt) {
      unfOpt.textContent = `📌 我的不熟單字本 (${count}字)`;
    }
  }

  const toolbar = document.getElementById('unfamiliar-toolbar');
  if (toolbar) {
    toolbar.innerHTML = `
      <div class="unfamiliar-toolbar-left">
        已收集 <strong>${count}</strong> 個不熟單字／片語
      </div>
      <div class="unfamiliar-toolbar-actions">
        <button class="btn btn-primary" onclick="practiceUnfamiliarWords()" ${count === 0 ? 'disabled' : ''}>🎯 專攻不熟單字測驗</button>
        <button class="btn btn-outline" onclick="clearUnfamiliarWords()" ${count === 0 ? 'disabled' : ''}>🗑️ 清空全部</button>
      </div>
    `;
  }

  const grid = document.getElementById('unfamiliar-grid');
  if (!grid) return;

  if (count === 0) {
    grid.innerHTML = `
      <div class="unfamiliar-empty">
        目前還沒有儲存任何不熟單字。閱讀考題、例句或反義詞時，點擊任一英文單字並按下「➕ 加入不熟單字」，就會自動收錄到這裡！
      </div>
    `;
    return;
  }

  grid.innerHTML = list.map(item => {
    const ants = Array.isArray(item.antonyms) ? item.antonyms : [];
    const exSummary = item.exampleSource && !item.exampleIsOriginal
      ? `查看考題例句（${escapeHtml(item.exampleSource)}）`
      : '查看例句';
    return `
      <div class="vocab-card is-unfamiliar">
        <div class="vocab-card-top">
          <div class="vocab-word-row">
            <span class="vocab-word">${escapeHtml(item.word)}</span>
            ${item.pos ? `<span class="vocab-pos">${escapeHtml(item.pos)}</span>` : ''}
            <button class="vocab-speak-btn" onclick="speakWord('${escapeHtml(item.word)}', event)" title="聆聽發音">🔊</button>
          </div>
          <div class="vocab-badges">
            <button class="vocab-master-toggle active" onclick="removeUnfamiliarWord('${escapeHtml(item.word)}', event)" title="已學會，從不熟單字本移除">
              ✓
            </button>
          </div>
        </div>

        <div class="vocab-zh">${item.zh ? escapeHtml(item.zh) : '（未取得中文釋義）'}</div>

        ${ants.length ? `
          <div class="vocab-antonyms">
            <span class="vocab-ant-label">反義詞：</span>
            ${renderAntonymChips(ants)}
          </div>
        ` : ''}

        ${item.example ? `
          <details class="vocab-example-box" open>
            <summary>${exSummary}</summary>
            <p class="vocab-example-text">${highlightWordInSentence(item.example, item.word)}</p>
          </details>
        ` : ''}
      </div>
    `;
  }).join('');

  enableWordLookupOnTargets(grid, '.vocab-example-text');
}

function saveMastered() {
  localStorage.setItem(VOCAB_MASTERED_KEY, JSON.stringify([...vocabState.mastered]));
}

function toggleMastered(word, event) {
  if (event) event.stopPropagation();
  if (vocabState.mastered.has(word)) {
    vocabState.mastered.delete(word);
  } else {
    vocabState.mastered.add(word);
  }
  saveMastered();
  renderVocabList();
  // Update flashcard / quiz UI badge if visible
  const btn = document.getElementById('vp-master-btn');
  if (btn && btn.dataset.word === word) {
    const isM = vocabState.mastered.has(word);
    btn.classList.toggle('is-mastered', isM);
    btn.textContent = isM ? '✓ 已熟練' : '☆ 標記熟練';
  }
}

function speakWord(word, event) {
  if (event) event.stopPropagation();
  if (!('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(word);
  utter.lang = 'en-US';
  utter.rate = 0.92;
  window.speechSynthesis.speak(utter);
}

function setVocabSchool(school, btn) {
  vocabState.school = school;
  vocabState.visibleLimit = 120;
  document.querySelectorAll('#vocab-school-tabs .chip').forEach(c => c.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderVocabList();
}

function setVocabProb(prob, btn) {
  vocabState.prob = prob;
  vocabState.visibleLimit = 120;
  document.querySelectorAll('#vocab-prob-filters .chip').forEach(c => c.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderVocabList();
}

function loadMoreVocab() {
  vocabState.visibleLimit += 120;
  renderVocabList();
}

function getFilteredVocab() {
  const bucket = VOCAB_DATABASE[vocabState.school];
  if (!bucket) return [];
  return bucket.words.filter(item => {
    if (vocabState.prob === 'unmastered') {
      if (vocabState.mastered.has(item.word)) return false;
    } else if (vocabState.prob !== 'all') {
      if (item.prob !== vocabState.prob) return false;
    }
    if (vocabState.search) {
      const q = vocabState.search;
      const inAnt = item.antonyms && item.antonyms.some(a => a.toLowerCase().includes(q));
      if (!item.word.toLowerCase().includes(q) && !item.zh.toLowerCase().includes(q) && !inAnt) {
        return false;
      }
    }
    return true;
  });
}

function highlightWordInSentence(sentence, word) {
  if (!sentence) return '';
  const escaped = word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const regex = new RegExp(`\\b(${escaped}[a-z]*)\\b`, 'gi');
  return escapeHtml(sentence).replace(regex, '<mark class="vocab-mark">$1</mark>');
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderAntonymChips(antonyms) {
  if (!Array.isArray(antonyms) || antonyms.length === 0) return '';
  return antonyms.map(a =>
    `<button type="button" class="vocab-ant-chip" onclick="lookupAntonym('${escapeHtml(a)}', this, event)" title="點擊查看 ${escapeHtml(a)} 單字介紹">${escapeHtml(a)}</button>`
  ).join('');
}

function lookupAntonym(word, el, event) {
  if (event) {
    event.stopPropagation();
    event.preventDefault();
  }
  showWordPopover(word, el);
}

function renderVocabList() {
  const grid = document.getElementById('vocab-grid');
  const summaryBar = document.getElementById('vocab-summary-bar');
  const bucket = VOCAB_DATABASE[vocabState.school];
  if (!grid || !bucket) return;

  const list = getFilteredVocab();
  const totalInBucket = bucket.words.length;
  const masteredCount = bucket.words.filter(w => vocabState.mastered.has(w.word)).length;

  if (summaryBar) {
    summaryBar.innerHTML = `
      <div class="vocab-summary-left">
        <strong>${bucket.label}</strong>（共 ${bucket.totalExams} 份英文考卷）· 顯示 <strong>${list.length}</strong> / ${totalInBucket} 個單字
      </div>
      <div class="vocab-summary-right">
        <span>已熟練進度：<strong>${masteredCount}</strong> / ${totalInBucket}</span>
        <div class="vocab-progress-mini">
          <div class="vocab-progress-fill" style="width:${totalInBucket ? Math.round((masteredCount / totalInBucket) * 100) : 0}%"></div>
        </div>
      </div>
    `;
  }

  if (list.length === 0) {
    grid.innerHTML = `
      <div class="vocab-empty">
        <p>找不到符合條件的單字，請調整篩選條件或搜尋關鍵字。</p>
      </div>
    `;
    return;
  }

  const visibleList = list.slice(0, vocabState.visibleLimit);
  grid.innerHTML = visibleList.map(item => {
    const isMastered = vocabState.mastered.has(item.word);
    const yearsStr = item.years && item.years.length
      ? item.years.slice(0, 5).map(y => `${y}`).join('、') + (item.years.length > 5 ? '…' : '')
      : '';
    const ants = Array.isArray(item.antonyms) ? item.antonyms : [];
    const exSummary = item.exampleIsOriginal
      ? '查看自造例句'
      : `查看考題例句（${escapeHtml(item.exampleSource)}）`;
    return `
      <div class="vocab-card ${isMastered ? 'is-mastered' : ''}">
        <div class="vocab-card-top">
          <div class="vocab-word-row">
            <span class="vocab-word">${escapeHtml(item.word)}</span>
            <span class="vocab-pos">${escapeHtml(item.pos)}</span>
            <button class="vocab-speak-btn" onclick="speakWord('${item.word}', event)" title="聆聽發音">🔊</button>
          </div>
          <div class="vocab-badges">
            <span class="prob-badge prob-${item.prob}" title="出現機率：${PROB_LABELS[item.prob]}">機率:${PROB_LABELS[item.prob]}</span>
            <button class="vocab-master-toggle ${isMastered ? 'active' : ''}" onclick="toggleMastered('${item.word}', event)" title="${isMastered ? '取消熟練標記' : '標記為已熟練'}">
              ${isMastered ? '✓' : '☆'}
            </button>
          </div>
        </div>

        <div class="vocab-zh">${escapeHtml(item.zh)}</div>

        ${ants.length ? `
          <div class="vocab-antonyms">
            <span class="vocab-ant-label">反義詞：</span>
            ${renderAntonymChips(ants)}
          </div>
        ` : ''}

        <div class="vocab-meta-row">
          <span>出現 ${item.examCount}/${item.totalExams} 份考卷（共 ${item.totalCount} 次）</span>
          ${yearsStr ? `<span class="vocab-years">年份：${yearsStr}</span>` : ''}
        </div>

        ${item.example ? `
          <details class="vocab-example-box">
            <summary>${exSummary}</summary>
            <p class="vocab-example-text">${highlightWordInSentence(item.example, item.word)}</p>
          </details>
        ` : ''}
      </div>
    `;
  }).join('') + (list.length > vocabState.visibleLimit ? `
    <div class="vocab-load-more-wrap">
      <button class="btn btn-outline" onclick="loadMoreVocab()">顯示更多單字（剩餘 ${list.length - vocabState.visibleLimit} 個）</button>
    </div>
  ` : '');

  enableWordLookupOnTargets(grid, '.vocab-example-text');
}

/* ═══════════ 單字練習區 ═══════════ */

function setVocabPracticeMode(mode, btn) {
  vpState.mode = mode;
  document.querySelectorAll('#vp-mode-tabs .vp-mode-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');
  initVocabPractice();
}

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function initVocabPractice() {
  if (typeof VOCAB_DATABASE === 'undefined') return;
  const schoolSel = document.getElementById('vp-school-select');
  const probSel = document.getElementById('vp-prob-select');
  const school = schoolSel ? schoolSel.value : 'all';
  const prob = probSel ? probSel.value : 'all';

  const bucket = school === 'unfamiliar'
    ? { label: '我的不熟單字本', totalExams: VOCAB_DATABASE.all.totalExams, words: [...vocabState.unfamiliar.values()] }
    : VOCAB_DATABASE[school];
  if (!bucket) return;

  let pool = bucket.words.filter(w => {
    if (school === 'unfamiliar') return true;
    if (prob === 'unmastered') return !vocabState.mastered.has(w.word);
    if (prob !== 'all') return w.prob === prob;
    return true;
  });

  if (vpState.mode === 'cloze') {
    pool = pool.filter(w => {
      if (!w.example) return false;
      const wordCount = w.example.trim().split(/\s+/).length;
      if (wordCount < 8) return false;
      if (/what does the word|which of the following|highlighted in the text/i.test(w.example)) return false;
      const regex = new RegExp(`\\b${w.word}\\b`, 'i');
      return regex.test(w.example);
    });
  }

  vpState.pool = shuffleArray(pool);
  vpState.index = 0;
  vpState.score = 0;
  vpState.answered = 0;
  vpState.streak = 0;
  vpState.maxStreak = 0;
  vpState.flipped = false;
  vpState.currentAnswered = false;
  vpState.selectedOption = null;
  vpState.schoolKey = school;

  prepareCurrentQuestionOptions();
  renderVocabPractice();
}

function parsePosSet(posStr) {
  const tags = (posStr || '').match(/[a-z]+\./gi) || [];
  return new Set(tags.map(t => t.toLowerCase()));
}

function posToZhLabel(posStr) {
  const map = { 'v.': '動詞', 'adj.': '形容詞', 'n.': '名詞', 'adv.': '副詞', 'conj.': '連接詞', 'pl.': '複數名詞' };
  const tags = Array.from(parsePosSet(posStr));
  if (tags.length === 0) return posStr || '詞彙';
  return tags.map(t => map[t] || t).join('／');
}

function hasPosOverlap(posA, posB) {
  const setA = parsePosSet(posA);
  const setB = parsePosSet(posB);
  if (setA.size === 0 || setB.size === 0) return true;
  for (const t of setA) {
    if (setB.has(t)) return true;
  }
  return false;
}

function detectClozeSignal(sentence) {
  if (!sentence) return null;
  const rules = [
    { re: /\b(because|since|due to|as a result|therefore|consequently|so that)\b/i, type: '因果邏輯線索' },
    { re: /\b(although|though|even though|despite|in spite of|however|whereas|rather than|instead of|unlike|while|yet|but)\b/i, type: '轉折對比線索' },
    { re: /\b(in order to|to avoid|to ensure|to prevent|unless|without)\b/i, type: '目的／條件線索' },
    { re: /\b(such\s+\w+\s+that|so\s+\w+\s+that|too\s+\w+\s+to)\b/i, type: '程度／結果線索' }
  ];
  for (const r of rules) {
    const m = sentence.match(r.re);
    if (m) return { word: m[0], type: r.type };
  }
  return null;
}

function buildClozeOptionReason(opt, item, isChosenWrong) {
  const targetPosZh = posToZhLabel(item.pos);
  const optPosZh = posToZhLabel(opt.pos);
  const antSet = new Set((item.antonyms || []).map(a => a.toLowerCase()));

  if (opt.word === item.word) {
    return `正解：詞性（${targetPosZh}）與語意（${opt.zh}）完全貼合句中情境與邏輯。`;
  }
  if (antSet.has(opt.word.toLowerCase())) {
    return `不選（語意相反）：「${opt.word}」意為「${opt.zh}」，與正解「${item.word}」互為反義詞，填入後句意將完全顛倒。`;
  }
  if (!hasPosOverlap(opt.pos, item.pos)) {
    return `不選（詞性與語意皆不符）：本題空格需要「${targetPosZh}」，但「${opt.word}」是${optPosZh}（${opt.zh}），文法結構與句意皆無法搭配。`;
  }
  const prefix = isChosenWrong ? '你選了此項，但不合適（語意不符）' : '不選（語意不符）';
  return `${prefix}：雖然「${opt.word}」詞性同為${optPosZh}，但其字義為「${opt.zh}」，代入原句會造成語意不通或與前後文情境矛盾。`;
}

function prepareCurrentQuestionOptions() {
  if (vpState.pool.length === 0 || vpState.index >= vpState.pool.length) {
    vpState.currentOptions = [];
    return;
  }
  const target = vpState.pool[vpState.index];
  const srcBucket = vpState.schoolKey === 'unfamiliar' ? VOCAB_DATABASE.all : VOCAB_DATABASE[vpState.schoolKey || 'all'];
  const others = srcBucket.words.filter(w => w.word.toLowerCase() !== target.word.toLowerCase());

  let distractors;
  if (vpState.mode === 'cloze') {
    const samePos = shuffleArray(others.filter(w => hasPosOverlap(w.pos, target.pos)));
    const diffPos = shuffleArray(others.filter(w => !hasPosOverlap(w.pos, target.pos)));
    distractors = [...samePos.slice(0, 2), ...diffPos.slice(0, 1)];
    if (distractors.length < 3) {
      const used = new Set(distractors.map(d => d.word.toLowerCase()));
      const extra = shuffleArray(others.filter(w => !used.has(w.word.toLowerCase())));
      distractors = [...distractors, ...extra].slice(0, 3);
    }
  } else {
    distractors = shuffleArray(others).slice(0, 3);
  }
  vpState.currentOptions = shuffleArray([target, ...distractors]);
}

function renderVocabPractice() {
  const stage = document.getElementById('vp-stage');
  if (!stage) return;

  if (vpState.pool.length === 0) {
    stage.innerHTML = `
      <div class="vp-empty-card">
        <div class="vp-empty-icon">🎉</div>
        <h3>目前篩選條件沒有可練習的單字</h3>
        <p>若你選擇了「僅練尚未熟練單字」，代表這組單字你都已經標記熟練囉！可以切換其他範圍或機率繼續挑戰。</p>
      </div>
    `;
    return;
  }

  if (vpState.index >= vpState.pool.length) {
    const acc = vpState.answered ? Math.round((vpState.score / vpState.answered) * 100) : 100;
    stage.innerHTML = `
      <div class="vp-complete-card">
        <div class="vp-empty-icon">🏆</div>
        <h3>本輪單字練習完成！</h3>
        ${vpState.mode !== 'flashcard' ? `
          <div class="vp-final-stats">
            <div class="vp-stat-box"><span>答對題數</span><strong>${vpState.score} / ${vpState.answered}</strong></div>
            <div class="vp-stat-box"><span>正確率</span><strong>${acc}%</strong></div>
            <div class="vp-stat-box"><span>最高連勝</span><strong>${vpState.maxStreak} 🔥</strong></div>
          </div>
        ` : `<p>你已完成全部 ${vpState.pool.length} 張單字卡的複習！</p>`}
        <button class="btn btn-primary" onclick="initVocabPractice()">🔄 再練一輪（重新洗牌）</button>
      </div>
    `;
    return;
  }

  const item = vpState.pool[vpState.index];
  const isMastered = vocabState.mastered.has(item.word);
  const progressPct = Math.round(((vpState.index + 1) / vpState.pool.length) * 100);

  const headerHTML = `
    <div class="vp-hud">
      <div class="vp-hud-progress">
        <span>第 <strong>${vpState.index + 1}</strong> / ${vpState.pool.length} 題</span>
        <div class="vp-progress-bar"><div class="vp-progress-fill" style="width:${progressPct}%"></div></div>
      </div>
      <div class="vp-hud-stats">
        ${vpState.mode !== 'flashcard' ? `
          <span class="vp-pill">得分 ${vpState.score}/${vpState.answered}</span>
          <span class="vp-pill streak">連勝 ${vpState.streak} 🔥</span>
        ` : ''}
        <button id="vp-master-btn" data-word="${item.word}" class="vp-master-btn ${isMastered ? 'is-mastered' : ''}" onclick="toggleMastered('${item.word}')">
          ${isMastered ? '✓ 已熟練' : '☆ 標記熟練'}
        </button>
      </div>
    </div>
  `;

  if (vpState.mode === 'flashcard') {
    stage.innerHTML = `
      ${headerHTML}
      <div class="vp-flashcard ${vpState.flipped ? 'is-flipped' : ''}" onclick="flipFlashcard()">
        <div class="vp-fc-front">
          <div class="vp-fc-badges">
            <span class="prob-badge prob-${item.prob}">機率:${PROB_LABELS[item.prob]}</span>
            <span class="vp-fc-freq">出現 ${item.examCount}/${item.totalExams} 份考卷</span>
          </div>
          <div class="vp-fc-word-wrap">
            <div class="vp-fc-word">${escapeHtml(item.word)}</div>
            <div class="vp-fc-pos">${escapeHtml(item.pos)}</div>
          </div>
          <button class="vp-speak-lg" onclick="speakWord('${item.word}', event)">🔊 發音</button>
          <div class="vp-fc-hint">點擊卡片翻面查看中文解釋與考題例句</div>
        </div>

        <div class="vp-fc-back">
          <div class="vp-fc-back-word">${escapeHtml(item.word)} <small>${escapeHtml(item.pos)}</small></div>
          <div class="vp-fc-zh">${escapeHtml(item.zh)}</div>
          ${item.antonyms && item.antonyms.length ? `
            <div class="vp-antonyms">
              <span class="vocab-ant-label">反義詞：</span>
              ${renderAntonymChips(item.antonyms)}
            </div>
          ` : ''}
          ${item.example ? `
            <div class="vp-fc-example">
              <div class="vp-fc-ex-label">${item.exampleIsOriginal ? '自造例句' : `考題例句（${escapeHtml(item.exampleSource)}）`}</div>
              <p>${highlightWordInSentence(item.example, item.word)}</p>
            </div>
          ` : ''}
        </div>
      </div>
      <div class="vp-fc-actions">
        <button class="btn btn-outline" onclick="prevVocabCard()" ${vpState.index === 0 ? 'disabled' : ''}>← 上一張</button>
        <button class="btn btn-outline vp-btn-review" onclick="markCardAndNext(false)">還不熟，跳下一張</button>
        <button class="btn btn-primary vp-btn-know" onclick="markCardAndNext(true)">已熟練 ✓ 下一張</button>
      </div>
    `;
    enableWordLookupOnTargets(stage, '.vp-fc-example p');
    return;
  }

  if (vpState.mode === 'quiz') {
    stage.innerHTML = `
      ${headerHTML}
      <div class="vp-quiz-card">
        <div class="vp-quiz-prompt">
          <div class="vp-fc-badges">
            <span class="prob-badge prob-${item.prob}">機率:${PROB_LABELS[item.prob]}</span>
            <span class="vp-fc-freq">出現 ${item.examCount}/${item.totalExams} 份考卷</span>
          </div>
          <div class="vp-quiz-word-row">
            <span class="vp-quiz-word">${escapeHtml(item.word)}</span>
            <span class="vp-quiz-pos">${escapeHtml(item.pos)}</span>
            <button class="vp-speak-lg" onclick="speakWord('${item.word}', event)">🔊</button>
          </div>
          <p class="vp-quiz-sub">請選出最符合的中文釋義：</p>
        </div>

        <div class="vp-options-grid">
          ${vpState.currentOptions.map((opt, idx) => {
            let cls = 'vp-option-btn';
            if (vpState.currentAnswered) {
              if (opt.word === item.word) cls += ' is-correct';
              else if (opt.word === vpState.selectedOption) cls += ' is-wrong';
            }
            const label = ['A', 'B', 'C', 'D'][idx];
            return `
              <button class="${cls}" onclick="answerVocabQuiz('${opt.word}')" ${vpState.currentAnswered ? 'disabled' : ''}>
                <span class="vp-opt-label">${label}</span>
                <span class="vp-opt-text">${escapeHtml(opt.zh)}</span>
              </button>
            `;
          }).join('')}
        </div>

        ${vpState.currentAnswered ? `
          <div class="vp-feedback ${vpState.selectedOption === item.word ? 'is-ok' : 'is-err'}">
            <div class="vp-fb-title">
              ${vpState.selectedOption === item.word ? '✅ 答對了！' : `❌ 答錯了，正確釋義為：${escapeHtml(item.zh)}`}
            </div>
            ${item.antonyms && item.antonyms.length ? `
              <div class="vp-fb-antonyms">
                <span class="vocab-ant-label">反義詞：</span>
                ${renderAntonymChips(item.antonyms)}
              </div>
            ` : ''}
            ${item.example ? `
              <div class="vp-fb-example">
                <strong>${item.exampleIsOriginal ? '自造例句：' : `考題原句（${escapeHtml(item.exampleSource)}）：`}</strong>
                ${highlightWordInSentence(item.example, item.word)}
              </div>
            ` : ''}
            <button class="btn btn-primary vp-next-btn" onclick="nextVocabQuestion()">下一題 →</button>
          </div>
        ` : ''}
      </div>
    `;
    enableWordLookupOnTargets(stage, '.vp-fb-example');
    return;
  }

  if (vpState.mode === 'cloze') {
    const regex = new RegExp(`\\b(${item.word})\\b`, 'gi');
    const blankedSentence = escapeHtml(item.example).replace(regex, '<span class="vp-cloze-blank">______</span>');
    stage.innerHTML = `
      ${headerHTML}
      <div class="vp-quiz-card">
        <div class="vp-quiz-prompt">
          <div class="vp-fc-badges">
            <span class="prob-badge prob-${item.prob}">機率:${PROB_LABELS[item.prob]}</span>
            <span class="vp-fc-freq">出處：${escapeHtml(item.exampleSource)}</span>
          </div>
          <div class="vp-cloze-sentence">${blankedSentence}</div>
          <p class="vp-quiz-sub">請選出最適合填入空格的單字：</p>
        </div>

        <div class="vp-options-grid">
          ${vpState.currentOptions.map((opt, idx) => {
            let cls = 'vp-option-btn';
            if (vpState.currentAnswered) {
              if (opt.word === item.word) cls += ' is-correct';
              else if (opt.word === vpState.selectedOption) cls += ' is-wrong';
            }
            const label = ['A', 'B', 'C', 'D'][idx];
            return `
              <button class="${cls}" onclick="answerVocabQuiz('${opt.word}')" ${vpState.currentAnswered ? 'disabled' : ''}>
                <span class="vp-opt-label">${label}</span>
                <span class="vp-opt-text">
                  <strong>${escapeHtml(opt.word)}</strong> <small>(${escapeHtml(opt.pos)})</small>
                  ${vpState.currentAnswered ? `<span class="vp-opt-zh-inline"> — ${escapeHtml(opt.zh)}</span>` : ''}
                </span>
              </button>
            `;
          }).join('')}
        </div>

        ${vpState.currentAnswered ? (() => {
          const signal = detectClozeSignal(item.example);
          const targetPosZh = posToZhLabel(item.pos);
          const signalNote = signal
            ? `句中出現${signal.type}「<strong>${escapeHtml(signal.word)}</strong>」，可藉此判斷前後語意方向；`
            : '';
          return `
          <div class="vp-feedback ${vpState.selectedOption === item.word ? 'is-ok' : 'is-err'}">
            <div class="vp-fb-title">
              ${vpState.selectedOption === item.word ? '✅ 答對了！' : `❌ 正確答案是：${escapeHtml(item.word)}`}
              — ${escapeHtml(item.pos)} ${escapeHtml(item.zh)}
            </div>
            <div class="vp-fb-example">
              <strong>完整例句：</strong>
              ${highlightWordInSentence(item.example, item.word)}
            </div>
            <div class="vp-cloze-why-box">
              <div class="vp-cloze-exp-heading">💡 為什麼選 <strong>${escapeHtml(item.word)}</strong>？</div>
              <p class="vp-cloze-why-text">
                此空格在文法上需要「<strong>${escapeHtml(targetPosZh)}</strong>」，${signalNote}配合句中情境描述，填入意為「<strong>${escapeHtml(item.zh)}</strong>」的 <strong>${escapeHtml(item.word)}</strong> 最能使語意完整且邏輯通順。
              </p>
            </div>
            <div class="vp-cloze-options-explain">
              <div class="vp-cloze-exp-heading">📖 逐項解析（為何選它／不選其他選項）：</div>
              <div class="vp-cloze-exp-list vp-cloze-exp-list-col">
                ${vpState.currentOptions.map((opt, idx) => {
                  const label = ['A', 'B', 'C', 'D'][idx];
                  const isTarget = opt.word === item.word;
                  const isChosenWrong = !isTarget && opt.word === vpState.selectedOption;
                  const rowCls = isTarget ? 'is-target' : (isChosenWrong ? 'is-chosen-wrong' : '');
                  const tagText = isTarget ? '正解' : (isChosenWrong ? '你的選擇' : '干擾選項');
                  const reasonText = buildClozeOptionReason(opt, item, isChosenWrong);
                  return `
                    <div class="vp-cloze-exp-item ${rowCls}">
                      <span class="vp-cloze-exp-letter">${label}</span>
                      <div class="vp-cloze-exp-body">
                        <div class="vp-cloze-exp-word">
                          <strong>${escapeHtml(opt.word)}</strong>
                          <small>(${escapeHtml(opt.pos)})</small>
                          <span class="vp-cloze-exp-zh-inline">${escapeHtml(opt.zh)}</span>
                          <span class="vp-cloze-exp-tag">${tagText}</span>
                        </div>
                        <div class="vp-cloze-exp-reason">${escapeHtml(reasonText)}</div>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
            ${item.antonyms && item.antonyms.length ? `
              <div class="vp-fb-antonyms">
                <span class="vocab-ant-label">反義詞：</span>
                ${renderAntonymChips(item.antonyms)}
              </div>
            ` : ''}
            <button class="btn btn-primary vp-next-btn" onclick="nextVocabQuestion()">下一題 →</button>
          </div>
          `;
        })() : ''}
      </div>
    `;
    enableWordLookupOnTargets(stage, '.vp-cloze-sentence, .vp-fb-example');
  }
}

function flipFlashcard() {
  vpState.flipped = !vpState.flipped;
  renderVocabPractice();
}

function prevVocabCard() {
  if (vpState.index > 0) {
    vpState.index--;
    vpState.flipped = false;
    renderVocabPractice();
  }
}

function markCardAndNext(markMastered) {
  const item = vpState.pool[vpState.index];
  if (markMastered && !vocabState.mastered.has(item.word)) {
    vocabState.mastered.add(item.word);
    saveMastered();
    renderVocabList();
  }
  vpState.index++;
  vpState.flipped = false;
  renderVocabPractice();
}

function answerVocabQuiz(chosenWord) {
  if (vpState.currentAnswered) return;
  const target = vpState.pool[vpState.index];
  vpState.currentAnswered = true;
  vpState.selectedOption = chosenWord;
  vpState.answered++;
  if (chosenWord === target.word) {
    vpState.score++;
    vpState.streak++;
    if (vpState.streak > vpState.maxStreak) vpState.maxStreak = vpState.streak;
  } else {
    vpState.streak = 0;
  }
  renderVocabPractice();
}

function nextVocabQuestion() {
  vpState.index++;
  vpState.currentAnswered = false;
  vpState.selectedOption = null;
  prepareCurrentQuestionOptions();
  renderVocabPractice();
}


/* ═══════════ 題目點字查義 Popover ═══════════ */

const wordLookupCache = {};
let vocabLookupMap = null;

function getVocabLookupMap() {
  if (vocabLookupMap) return vocabLookupMap;
  vocabLookupMap = new Map();
  if (typeof VOCAB_DATABASE !== 'undefined' && VOCAB_DATABASE.all) {
    VOCAB_DATABASE.all.words.forEach(item => {
      vocabLookupMap.set(item.word.toLowerCase(), item);
    });
  }
  return vocabLookupMap;
}

function findVocabEntry(rawWord) {
  const map = getVocabLookupMap();
  const w = rawWord.toLowerCase();
  if (map.has(w)) return map.get(w);
  // Simple inflection fallback (s, es, ed, ing, ly)
  const candidates = [
    w.replace(/s$/, ''),
    w.replace(/es$/, ''),
    w.replace(/ies$/, 'y'),
    w.replace(/ed$/, ''),
    w.replace(/ed$/, 'e'),
    w.replace(/ing$/, ''),
    w.replace(/ing$/, 'e'),
    w.replace(/ly$/, '')
  ];
  for (const c of candidates) {
    if (c.length >= 4 && map.has(c)) return map.get(c);
  }
  return null;
}

let cachedWordTokenRegex = null;

function getWordTokenRegex() {
  if (cachedWordTokenRegex) return cachedWordTokenRegex;
  const phraseKeys = Object.keys(PHRASE_DICT).sort((a, b) => b.length - a.length);
  const phrasePattern = phraseKeys.map(k => k.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/\s+/g, '\\s+')).join('|');
  cachedWordTokenRegex = new RegExp(`(\\b(?:${phrasePattern})\\b|[a-zA-Z]{2,}(?:-[a-zA-Z]{2,})+|[a-zA-Z]{2,})`, 'gi');
  return cachedWordTokenRegex;
}

function enableWordLookupOnTargets(rootEl, selector) {
  if (!rootEl) return;
  const tokenRegex = getWordTokenRegex();
  const targets = rootEl.querySelectorAll(selector);
  targets.forEach(target => {
    const walker = document.createTreeWalker(target, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.nodeValue || !/[a-zA-Z]{2,}/.test(node.nodeValue)) {
          return NodeFilter.FILTER_REJECT;
        }
        const parent = node.parentElement;
        if (!parent || parent.closest('.clickable-word, .katex, script, style, strong')) {
          // Allow <mark class="vocab-mark"> inside examples, only skip strong labels like "考題原句："
          if (parent && parent.tagName === 'STRONG' && /[\u4e00-\u9fff]/.test(parent.textContent)) {
            return NodeFilter.FILTER_REJECT;
          }
          if (!parent || parent.closest('.clickable-word, .katex, script, style')) {
            return NodeFilter.FILTER_REJECT;
          }
        }
        return NodeFilter.FILTER_ACCEPT;
      }
    });

    const textNodes = [];
    while (walker.nextNode()) {
      textNodes.push(walker.currentNode);
    }

    textNodes.forEach(node => {
      const frag = document.createDocumentFragment();
      const parts = node.nodeValue.split(tokenRegex);
      parts.forEach(part => {
        if (!part) return;
        const norm = part.replace(/\s+/g, ' ').toLowerCase();
        const isPhrase = PHRASE_DICT[norm] !== undefined;
        const isWordOrCompound = /^[a-zA-Z]{2,}(?:-[a-zA-Z]{2,})*$/.test(part);
        if (isPhrase || isWordOrCompound) {
          const span = document.createElement('span');
          span.className = isPhrase ? 'clickable-word clickable-phrase' : 'clickable-word';
          span.textContent = part;
          span.addEventListener('click', (e) => {
            e.stopPropagation();
            e.preventDefault();
            showWordPopover(part.replace(/\s+/g, ' '), span);
          });
          frag.appendChild(span);
        } else {
          frag.appendChild(document.createTextNode(part));
        }
      });
      node.parentNode.replaceChild(frag, node);
    });
  });
}

function enableWordLookup(cardEl) {
  if (!cardEl || cardEl.dataset.wordLookupEnabled === '1') return;
  cardEl.dataset.wordLookupEnabled = '1';

  enableWordLookupOnTargets(cardEl, '.q-text, .option-text');

  // Add subtle hint badge inside card body if not already present
  const body = cardEl.querySelector('.q-card-body');
  if (body && !body.querySelector('.word-lookup-hint')) {
    const hint = document.createElement('div');
    hint.className = 'word-lookup-hint';
    hint.innerHTML = '💡 <strong>點字查義已啟用</strong>：點擊題目或選項中的任意英文單字即可查看解釋';
    body.appendChild(hint);
  }
}

function ensureWordPopover() {
  let pop = document.getElementById('word-lookup-popover');
  if (pop) return pop;
  pop = document.createElement('div');
  pop.id = 'word-lookup-popover';
  pop.className = 'word-lookup-popover hidden';
  pop.addEventListener('click', (e) => e.stopPropagation());
  document.body.appendChild(pop);

  document.addEventListener('click', () => {
    closeWordPopover();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeWordPopover();
  });
  return pop;
}

function closeWordPopover() {
  const pop = document.getElementById('word-lookup-popover');
  if (pop) pop.classList.add('hidden');
}

function positionPopover(pop, anchorRect) {
  const popW = Math.min(340, window.innerWidth - 24);
  pop.style.width = popW + 'px';
  pop.classList.remove('hidden');

  const popH = pop.offsetHeight || 180;
  let left;
  let top;

  if (!anchorRect) {
    // Keep current position when navigating inside the popover, clamped to viewport
    const curLeft = parseFloat(pop.style.left);
    const curTop = parseFloat(pop.style.top);
    left = Number.isFinite(curLeft) ? curLeft : 12;
    top = Number.isFinite(curTop) ? curTop : 12;
  } else {
    left = anchorRect.left;
    top = anchorRect.bottom + 8;
    if (anchorRect.bottom + popH + 16 > window.innerHeight && anchorRect.top > popH + 16) {
      top = anchorRect.top - popH - 8;
    }
  }

  if (left + popW > window.innerWidth - 12) {
    left = window.innerWidth - popW - 12;
  }
  if (left < 12) left = 12;

  if (top + popH > window.innerHeight - 12) {
    top = window.innerHeight - popH - 12;
  }
  if (top < 12) top = 12;

  pop.style.left = left + 'px';
  pop.style.top = top + 'px';
}

function renderUnfamiliarBtn(word) {
  const isU = isUnfamiliarWord(word);
  return `
    <button type="button" class="vp-unfamiliar-btn ${isU ? 'is-unfamiliar' : ''}" onclick="toggleUnfamiliarFromPopover(this)">
      ${isU ? '📌 已加入不熟單字' : '➕ 加入不熟單字'}
    </button>
  `;
}

const PHRASE_DICT = {
  'on the other hand': 'phr. 另一方面；相對而言',
  'on the contrary': 'phr. 恰恰相反',
  'as a result of': 'phr. 由於；作為…的結果',
  'as a result': 'phr. 因此；結果',
  'in addition to': 'phr. 除…之外（還）',
  'in addition': 'phr. 此外；另外',
  'in spite of': 'phr. 儘管；不管',
  'in terms of': 'phr. 就…而言；在…方面',
  'in order to': 'phr. 為了…',
  'so as to': 'phr. 以便；為了',
  'in light of': 'phr. 鑑於；考慮到',
  'in contrast to': 'phr. 與…形成對比',
  'in contrast': 'phr. 相比之下；與此相反',
  'in particular': 'phr. 尤其；特別是',
  'in general': 'phr. 一般而言；大體上',
  'in fact': 'phr. 事實上；其實',
  'for instance': 'phr. 例如',
  'for example': 'phr. 例如',
  'according to': 'phr. 根據；依照',
  'due to': 'phr. 由於；歸因於',
  'owing to': 'phr. 由於；因為',
  'prior to': 'phr. 在…之前',
  'regardless of': 'phr. 不管；不顧',
  'instead of': 'phr. 而不是；代替',
  'apart from': 'phr. 除了…之外',
  'aside from': 'phr. 除了…之外',
  'contrary to': 'phr. 與…相反',
  'with regard to': 'phr. 關於；至於',
  'with respect to': 'phr. 關於；就…而言',
  'on behalf of': 'phr. 代表…',
  'by means of': 'phr. 藉由；透過…方式',
  'for the sake of': 'phr. 為了…的緣故',
  'as well as': 'phr. 以及；和…一樣',
  'rather than': 'phr. 而不是；寧願…而不',
  'even though': 'conj. 即使；雖然',
  'even if': 'conj. 即使；縱然',
  'as long as': 'conj. 只要',
  'provided that': 'conj. 倘若；只要',
  'take into account': 'phr. 將…納入考量',
  'take advantage of': 'phr. 利用；佔…的便宜',
  'pay attention to': 'phr. 注意；關注',
  'make use of': 'phr. 利用；使用',
  'keep in mind': 'phr. 牢記在心',
  'get rid of': 'phr. 擺脫；消除',
  'come up with': 'phr. 想出（點子/計畫）',
  'put up with': 'phr. 忍受；容忍',
  'run out of': 'phr. 用完；耗盡',
  'look forward to': 'phr. 期待；盼望',
  'play a role': 'phr. 扮演角色；發揮作用',
  'take place': 'phr. 發生；舉行',
  'carry out': 'phr. 執行；實施',
  'bring about': 'phr. 引起；導致',
  'point out': 'phr. 指出；點出',
  'figure out': 'phr. 弄清楚；想出',
  'turn out': 'phr. 結果是；證明是',
  'end up': 'phr. 最終成為；結果落得',
  'lead to': 'phr. 導致；通往',
  'result in': 'phr. 導致；造成（結果）',
  'result from': 'phr. 起因於；由…引起',
  'contribute to': 'phr. 促成；有助於；貢獻',
  'object to': 'phr. 反對（+ V-ing / 名詞）',
  'refer to': 'phr. 指的是；提及；參考',
  'devote to': 'phr. 奉獻；致力於',
  'subject to': 'phr. 受…支配；易受…影響的',
  'prone to': 'phr. 容易…的；有…傾向的',
  'bound to': 'phr. 必然會；一定會',
  'depend on': 'phr. 依賴；取決於',
  'rely on': 'phr. 依賴；信賴',
  'focus on': 'phr. 專注於；聚焦於',
  'deal with': 'phr. 處理；應對',
  'cope with': 'phr. 應付；妥善處理',
  'account for': 'phr. 解釋；佔（比例）',
  'stem from': 'phr. 源自於；由…造成',
  'suffer from': 'phr. 遭受；患有',
  'refrain from': 'phr. 克制；戒除；避免',
  'prevent from': 'phr. 阻止…做某事',
  'consist of': 'phr. 由…組成',
  'dispose of': 'phr. 處理掉；丟棄',
  'give up': 'phr. 放棄',
  'make up': 'phr. 組成；編造；彌補',
  'set up': 'phr. 建立；設立',
  'cut down': 'phr. 削減；減少',
  'break down': 'phr. 故障；崩潰；分解',
  'slow down': 'phr. 放慢；減速',
  'speed up': 'phr. 加速',
  'stand out': 'phr. 脫穎而出；顯眼',
  'at least': 'phr. 至少',
  'at most': 'phr. 至多；頂多',
  'so far': 'phr. 到目前為止',
  'by far': 'phr. 到目前為止（最…）'
};

const BASIC_FUNCTION_WORDS = {
  'on': 'prep. 在…之上；關於',
  'the': 'art. 這；那（定冠詞）',
  'a': 'art. 一（不定冠詞）',
  'an': 'art. 一（不定冠詞）',
  'in': 'prep. 在…裡面；在…方面',
  'of': 'prep. …的；屬於',
  'to': 'prep./inf. 向；對；為了',
  'for': 'prep. 為了；對於；因為',
  'with': 'prep. 與…一起；用',
  'from': 'prep. 從…；來自',
  'by': 'prep. 藉由；透過；被',
  'as': 'prep./conj. 作為；如同；因為',
  'at': 'prep. 在（時間/地點）',
  'up': 'adv./prep. 向上；完全地',
  'out': 'adv. 向外；出來',
  'off': 'adv./prep. 離開；關閉',
  'over': 'prep./adv. 越過；超過',
  'into': 'prep. 進入；成為',
  'other': 'adj./pron. 其他的；另一個',
  'hand': 'n. 手；【片語】方面／協助',
  'long': 'adj./adv. 長的；長久地',
  'term': 'n. 期間；期限；術語',
  'short': 'adj. 短的；短缺的',
  'well': 'adv./adj. 很好地；健康的',
  'known': 'adj. 已知的；知名的',
  'result': 'n./v. 結果；導致',
  'spite': 'n. 惡意（in spite of = 儘管）',
  'order': 'n./v. 順序；命令；點餐',
  'light': 'n./adj. 光；觀點／輕的',
  'least': 'adj./adv. 最少；最小',
  'most': 'adj./adv. 最多；大部分',
  'far': 'adv./adj. 遠；程度大地',
  'fact': 'n. 事實',
  'take': 'v. 拿；採取；花費',
  'make': 'v. 製造；使；做出',
  'put': 'v. 放；表達',
  'get': 'v. 取得；變得',
  'come': 'v. 來；成為',
  'look': 'v./n. 看；看起來',
  'run': 'v. 跑；經營；耗盡',
  'play': 'v./n. 玩；扮演；發揮',
  'role': 'n. 角色；作用',
  'place': 'n./v. 地方；發生（take place）',
  'keep': 'v. 保持；維持',
  'mind': 'n./v. 心智；介意',
  'rid': 'v./adj. 擺脫；去除',
  'even': 'adv. 甚至；即使',
  'though': 'conj. 雖然；儘管',
  'rather': 'adv. 寧願；相當',
  'than': 'conj./prep. 比',
  'such': 'adj./pron. 這樣的'
};

const COMPOUND_DICT = {
  'long-term': 'adj./n. 長期的；長遠的',
  'short-term': 'adj./n. 短期的；眼前的',
  'medium-term': 'adj. 中期的',
  'decision-making': 'n./adj. 決策（的）',
  'problem-solving': 'n./adj. 解決問題（的）',
  'cost-effective': 'adj. 具成本效益的；划算的',
  'time-consuming': 'adj. 耗時的；費時的',
  'well-known': 'adj. 眾所周知的；著名的',
  'real-time': 'adj./n. 即時的；實時的',
  'up-to-date': 'adj. 最新的；現代化的',
  'state-of-the-art': 'adj. 最先進的；頂尖水準的',
  'large-scale': 'adj. 大規模的',
  'small-scale': 'adj. 小規模的',
  'high-profile': 'adj. 高調的；備受矚目的',
  'low-income': 'adj. 低收入的',
  'high-income': 'adj. 高收入的',
  'evidence-based': 'adj. 基於實證的',
  'data-driven': 'adj. 數據驅動的',
  'self-esteem': 'n. 自尊；自信',
  'non-profit': 'adj./n. 非營利的',
  'for-profit': 'adj. 營利性的',
  'socio-economic': 'adj. 社會經濟的',
  'cross-cultural': 'adj. 跨文化的',
  'first-year': 'adj. 一年級的；第一年的',
  'full-time': 'adj./adv. 全職的；專職地',
  'part-time': 'adj./adv. 兼職的',
  'hand-in-hand': 'adv. 攜手並進地；密切相關地',
  'face-to-face': 'adj./adv. 面對面的',
  'on-site': 'adj./adv. 現場的；實地的',
  'in-depth': 'adj. 深入的；徹底的',
  'far-reaching': 'adj. 影響深遠的',
  'ground-breaking': 'adj. 開創性的；突破性的',
  'thought-provoking': 'adj. 發人深省的',
  'double-edged': 'adj. 雙面刃的',
  'eco-friendly': 'adj. 環保的；對生態友善的',
  'human-made': 'adj. 人造的；人為的',
  'man-made': 'adj. 人造的'
};

async function lookupSingleToken(rawToken) {
  const w = rawToken.toLowerCase();
  const localEntry = findVocabEntry(w);
  if (localEntry) {
    return {
      token: rawToken,
      local: localEntry,
      zh: localEntry.zh,
      pos: localEntry.pos,
      phonetic: '',
      defs: []
    };
  }
  if (typeof ANTONYM_DICT !== 'undefined' && ANTONYM_DICT[w]) {
    const antEntry = ANTONYM_DICT[w];
    return {
      token: rawToken,
      local: null,
      zh: antEntry.zh,
      pos: antEntry.pos,
      phonetic: '',
      defs: antEntry.def ? [{ pos: antEntry.pos, def: antEntry.def }] : []
    };
  }
  if (typeof LOCAL_WORD_DICT !== 'undefined' && LOCAL_WORD_DICT[w]) {
    const ld = LOCAL_WORD_DICT[w];
    return {
      token: rawToken,
      local: null,
      zh: ld.zh,
      pos: ld.pos || '',
      phonetic: '',
      defs: []
    };
  }
  if (COMPOUND_DICT[w]) {
    return {
      token: rawToken,
      local: null,
      zh: COMPOUND_DICT[w],
      pos: '',
      phonetic: '',
      defs: []
    };
  }
  if (PHRASE_DICT[w]) {
    return {
      token: rawToken,
      local: null,
      zh: PHRASE_DICT[w],
      pos: '',
      phonetic: '',
      defs: []
    };
  }
  if (BASIC_FUNCTION_WORDS[w]) {
    return {
      token: rawToken,
      local: null,
      zh: BASIC_FUNCTION_WORDS[w],
      pos: '',
      phonetic: '',
      defs: []
    };
  }
  if (wordLookupCache[w]) {
    return { token: rawToken, local: null, ...wordLookupCache[w] };
  }
  const queryText = w.includes('-') ? w.replace(/-/g, ' ') : w;
  const [zhRes, enRes] = await Promise.allSettled([
    fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(queryText)}&langpair=en|zh-TW`).then(r => r.json()),
    fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(w)}`).then(r => r.ok ? r.json() : null)
  ]);

  let zhText = '';
  if (zhRes.status === 'fulfilled' && zhRes.value && zhRes.value.responseData) {
    zhText = zhRes.value.responseData.translatedText || '';
  }
  let phonetic = '';
  let defs = [];
  if (enRes.status === 'fulfilled' && Array.isArray(enRes.value) && enRes.value[0]) {
    const entry = enRes.value[0];
    phonetic = entry.phonetic || (entry.phonetics && entry.phonetics.find(p => p.text)?.text) || '';
    if (Array.isArray(entry.meanings)) {
      entry.meanings.slice(0, 2).forEach(m => {
        const d = m.definitions && m.definitions[0] ? m.definitions[0].definition : '';
        if (d) defs.push({ pos: m.partOfSpeech, def: d });
      });
    }
  }
  const result = { zh: zhText, phonetic, defs };
  wordLookupCache[w] = result;
  return { token: rawToken, local: null, ...result };
}

async function showWordPopover(rawWord, anchorEl) {
  const pop = ensureWordPopover();
  const word = rawWord.toLowerCase();
  const isInsidePopover = anchorEl && pop.contains(anchorEl);
  const anchorRect = (!isInsidePopover && anchorEl && typeof anchorEl.getBoundingClientRect === 'function')
    ? anchorEl.getBoundingClientRect()
    : null;

  // 連字號複合詞或片語（如 long-term、on the other hand）：先給整體意思，再拆解各單字
  if (word.includes('-') || word.includes(' ') || PHRASE_DICT[word]) {
    const subParts = rawWord.split(/[-\s]+/).filter(Boolean);
    const speakText = rawWord.replace(/-/g, ' ');
    const kindLabel = word.includes('-') ? '複合詞／片語' : '片語／固定用法';
    pop.innerHTML = `
      <div class="wlp-header">
        <div class="wlp-title">
          <span class="wlp-word">${escapeHtml(rawWord)}</span>
          <span class="wlp-pos">${kindLabel}</span>
          <button class="vocab-speak-btn" onclick="speakWord('${escapeHtml(speakText)}', event)" title="發音">🔊</button>
        </div>
        <button class="wlp-close" onclick="closeWordPopover()">✕</button>
      </div>
      <div class="wlp-loading">查詢片語與拆解單字釋義中…</div>
    `;
    positionPopover(pop, anchorRect);

    try {
      const [wholeData, ...partsData] = await Promise.all([
        lookupSingleToken(rawWord),
        ...subParts.map(p => lookupSingleToken(p))
      ]);

      currentPopoverWordData = buildUnfamiliarPayload(rawWord, kindLabel, wholeData.zh || '', [], '', '', true);

      const partsHTML = partsData.map(p => `
        <div class="wlp-sub-item">
          <div class="wlp-sub-head">
            <strong>${escapeHtml(p.token)}</strong>
            ${p.pos ? `<span class="wlp-pos">${escapeHtml(p.pos)}</span>` : ''}
            ${p.local ? `<span class="prob-badge prob-${p.local.prob}">機率:${PROB_LABELS[p.local.prob]}</span>` : ''}
            <button class="vocab-speak-btn" onclick="speakWord('${escapeHtml(p.token)}', event)" title="發音">🔊</button>
          </div>
          <div class="wlp-sub-zh">${p.zh ? escapeHtml(p.zh) : '（未取得中文翻譯）'}</div>
        </div>
      `).join('');

      pop.innerHTML = `
        <div class="wlp-header">
          <div class="wlp-title">
            <span class="wlp-word">${escapeHtml(rawWord)}</span>
            <span class="wlp-pos">${kindLabel}</span>
            <button class="vocab-speak-btn" onclick="speakWord('${escapeHtml(speakText)}', event)" title="發音">🔊</button>
          </div>
          <button class="wlp-close" onclick="closeWordPopover()">✕</button>
        </div>
        <div class="wlp-zh">${wholeData.zh ? escapeHtml(wholeData.zh) : '（未取得整體翻譯）'}</div>
        <div class="wlp-sub-section">
          <div class="wlp-sub-title">單字拆解</div>
          ${partsHTML}
        </div>
        <div class="wlp-actions">
          ${renderUnfamiliarBtn(rawWord)}
        </div>
      `;
      positionPopover(pop, anchorRect);
    } catch (err) {
      pop.querySelector('.wlp-loading').textContent = '暫時無法連線查詢，請確認網路連線。';
    }
    return;
  }

  const localEntry = findVocabEntry(word);

  if (localEntry) {
    const isM = vocabState.mastered.has(localEntry.word);
    currentPopoverWordData = buildUnfamiliarPayload(
      localEntry.word,
      localEntry.pos,
      localEntry.zh,
      localEntry.antonyms,
      localEntry.example,
      localEntry.exampleSource,
      localEntry.exampleIsOriginal
    );
    pop.innerHTML = `
      <div class="wlp-header">
        <div class="wlp-title">
          <span class="wlp-word">${escapeHtml(rawWord)}</span>
          ${localEntry.word !== word ? `<span class="wlp-base">(${escapeHtml(localEntry.word)})</span>` : ''}
          <span class="wlp-pos">${escapeHtml(localEntry.pos)}</span>
          <button class="vocab-speak-btn" onclick="speakWord('${escapeHtml(rawWord)}', event)" title="發音">🔊</button>
        </div>
        <button class="wlp-close" onclick="closeWordPopover()">✕</button>
      </div>
      <div class="wlp-badges">
        <span class="prob-badge prob-${localEntry.prob}">考點機率:${PROB_LABELS[localEntry.prob]}</span>
        <span class="wlp-freq">歷屆出現 ${localEntry.examCount}/${localEntry.totalExams} 份</span>
      </div>
      <div class="wlp-zh">${escapeHtml(localEntry.zh)}</div>
      ${localEntry.antonyms && localEntry.antonyms.length ? `
        <div class="wlp-antonyms">
          <span class="vocab-ant-label">反義詞：</span>
          ${renderAntonymChips(localEntry.antonyms)}
        </div>
      ` : ''}
      ${localEntry.example ? `
        <div class="wlp-example">
          <div class="wlp-ex-label">${localEntry.exampleIsOriginal ? '例句' : `考題例句（${escapeHtml(localEntry.exampleSource)}）`}</div>
          <p>${highlightWordInSentence(localEntry.example, localEntry.word)}</p>
        </div>
      ` : ''}
      <div class="wlp-actions">
        ${renderUnfamiliarBtn(localEntry.word)}
        <button class="vp-master-btn ${isM ? 'is-mastered' : ''}" onclick="toggleMasteredFromPopover('${escapeHtml(localEntry.word)}', this)">
          ${isM ? '✓ 已熟練' : '☆ 標記熟練'}
        </button>
      </div>
    `;
    enableWordLookupOnTargets(pop, '.wlp-example p');
    positionPopover(pop, anchorRect);
    return;
  }

  // Check local ANTONYM_DICT (instant offline lookup for antonyms not in VOCAB_DATABASE)
  if (typeof ANTONYM_DICT !== 'undefined' && ANTONYM_DICT[word]) {
    const antEntry = ANTONYM_DICT[word];
    currentPopoverWordData = buildUnfamiliarPayload(word, antEntry.pos, antEntry.zh, [], antEntry.ex || '', '自造例句', true);
    pop.innerHTML = `
      <div class="wlp-header">
        <div class="wlp-title">
          <span class="wlp-word">${escapeHtml(rawWord)}</span>
          ${antEntry.pos ? `<span class="wlp-pos">${escapeHtml(antEntry.pos)}</span>` : ''}
          <button class="vocab-speak-btn" onclick="speakWord('${escapeHtml(rawWord)}', event)" title="發音">🔊</button>
        </div>
        <button class="wlp-close" onclick="closeWordPopover()">✕</button>
      </div>
      <div class="wlp-zh">${escapeHtml(antEntry.zh)}</div>
      ${antEntry.def ? `<div class="wlp-defs"><div><em>${escapeHtml(antEntry.pos || '')}</em> ${escapeHtml(antEntry.def)}</div></div>` : ''}
      ${antEntry.ex ? `
        <div class="wlp-example" style="margin-top:8px;">
          <div class="wlp-ex-label">例句</div>
          <p>${highlightWordInSentence(antEntry.ex, rawWord)}</p>
        </div>
      ` : ''}
      <div class="wlp-actions">
        ${renderUnfamiliarBtn(word)}
      </div>
    `;
    enableWordLookupOnTargets(pop, '.wlp-example p');
    positionPopover(pop, anchorRect);
    return;
  }

  // Check offline LOCAL_WORD_DICT and BASIC_FUNCTION_WORDS (instant, works offline on GitHub Pages)
  const offlineEntry = (typeof LOCAL_WORD_DICT !== 'undefined' && LOCAL_WORD_DICT[word])
    ? LOCAL_WORD_DICT[word]
    : (BASIC_FUNCTION_WORDS[word] ? { zh: BASIC_FUNCTION_WORDS[word], pos: '' } : null);
  if (offlineEntry) {
    currentPopoverWordData = buildUnfamiliarPayload(word, offlineEntry.pos || '', offlineEntry.zh, [], '', '', true);
    pop.innerHTML = `
      <div class="wlp-header">
        <div class="wlp-title">
          <span class="wlp-word">${escapeHtml(rawWord)}</span>
          ${offlineEntry.pos ? `<span class="wlp-pos">${escapeHtml(offlineEntry.pos)}</span>` : ''}
          <button class="vocab-speak-btn" onclick="speakWord('${escapeHtml(rawWord)}', event)" title="發音">🔊</button>
        </div>
        <button class="wlp-close" onclick="closeWordPopover()">✕</button>
      </div>
      <div class="wlp-zh">${escapeHtml(offlineEntry.zh)}</div>
      <div class="wlp-actions">
        ${renderUnfamiliarBtn(word)}
      </div>
    `;
    positionPopover(pop, anchorRect);
    return;
  }

  // Check cache or fetch online
  if (wordLookupCache[word]) {
    renderOnlinePopover(pop, rawWord, wordLookupCache[word], anchorRect);
    return;
  }

  pop.innerHTML = `
    <div class="wlp-header">
      <div class="wlp-title">
        <span class="wlp-word">${escapeHtml(rawWord)}</span>
        <button class="vocab-speak-btn" onclick="speakWord('${escapeHtml(rawWord)}', event)" title="發音">🔊</button>
      </div>
      <button class="wlp-close" onclick="closeWordPopover()">✕</button>
    </div>
    <div class="wlp-loading">查詢釋義中…</div>
  `;
  positionPopover(pop, anchorRect);

  try {
    const [zhRes, enRes] = await Promise.allSettled([
      fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(word)}&langpair=en|zh-TW`).then(r => r.json()),
      fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`).then(r => r.ok ? r.json() : null)
    ]);

    let zhText = '';
    if (zhRes.status === 'fulfilled' && zhRes.value && zhRes.value.responseData) {
      zhText = zhRes.value.responseData.translatedText || '';
    }

    let phonetic = '';
    let defs = [];
    if (enRes.status === 'fulfilled' && Array.isArray(enRes.value) && enRes.value[0]) {
      const entry = enRes.value[0];
      phonetic = entry.phonetic || (entry.phonetics && entry.phonetics.find(p => p.text)?.text) || '';
      if (Array.isArray(entry.meanings)) {
        entry.meanings.slice(0, 2).forEach(m => {
          const d = m.definitions && m.definitions[0] ? m.definitions[0].definition : '';
          if (d) defs.push({ pos: m.partOfSpeech, def: d });
        });
      }
    }

    const result = { zh: zhText, phonetic, defs };
    wordLookupCache[word] = result;
    renderOnlinePopover(pop, rawWord, result, anchorRect);
  } catch (err) {
    pop.querySelector('.wlp-loading').textContent = '暫時無法連線查詢，請確認網路連線。';
  }
}

function renderOnlinePopover(pop, rawWord, data, anchorRect) {
  const posText = data.defs && data.defs[0] ? data.defs[0].pos : '';
  currentPopoverWordData = buildUnfamiliarPayload(rawWord, posText, data.zh || '', [], '', '', true);
  const defsHTML = data.defs && data.defs.length
    ? `<div class="wlp-defs">${data.defs.map(d => `<div><em>${escapeHtml(d.pos)}</em> ${escapeHtml(d.def)}</div>`).join('')}</div>`
    : '';
  pop.innerHTML = `
    <div class="wlp-header">
      <div class="wlp-title">
        <span class="wlp-word">${escapeHtml(rawWord)}</span>
        ${data.phonetic ? `<span class="wlp-pos">${escapeHtml(data.phonetic)}</span>` : ''}
        <button class="vocab-speak-btn" onclick="speakWord('${escapeHtml(rawWord)}', event)" title="發音">🔊</button>
      </div>
      <button class="wlp-close" onclick="closeWordPopover()">✕</button>
    </div>
    <div class="wlp-zh">${data.zh ? escapeHtml(data.zh) : '（未取得中文翻譯）'}</div>
    ${defsHTML}
    <div class="wlp-actions">
      ${renderUnfamiliarBtn(rawWord)}
    </div>
  `;
  positionPopover(pop, anchorRect);
}

function toggleMasteredFromPopover(word, btn) {
  toggleMastered(word);
  const isM = vocabState.mastered.has(word);
  btn.classList.toggle('is-mastered', isM);
  btn.textContent = isM ? '✓ 已熟練' : '☆ 標記熟練';
}
