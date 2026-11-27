/* ═══════════════════════════════════════
   研究所英文高頻單字表 & 單字練習區
   ════════════════════════════════════════ */

const VOCAB_MASTERED_KEY = 'vocab_mastered_words';

let vocabState = {
  school: 'all',
  prob: 'all',
  search: '',
  mastered: new Set(JSON.parse(localStorage.getItem(VOCAB_MASTERED_KEY) || '[]'))
};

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
      renderVocabList();
    });
  }

  renderVocabList();
  initVocabPractice();
});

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
  document.querySelectorAll('#vocab-school-tabs .chip').forEach(c => c.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderVocabList();
}

function setVocabProb(prob, btn) {
  vocabState.prob = prob;
  document.querySelectorAll('#vocab-prob-filters .chip').forEach(c => c.classList.remove('active'));
  if (btn) btn.classList.add('active');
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
      if (!item.word.toLowerCase().includes(q) && !item.zh.toLowerCase().includes(q)) {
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

  grid.innerHTML = list.map(item => {
    const isMastered = vocabState.mastered.has(item.word);
    const yearsStr = item.years && item.years.length
      ? item.years.slice(0, 5).map(y => `${y}`).join('、') + (item.years.length > 5 ? '…' : '')
      : '';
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

        <div class="vocab-meta-row">
          <span>出現 ${item.examCount}/${item.totalExams} 份考卷（共 ${item.totalCount} 次）</span>
          ${yearsStr ? `<span class="vocab-years">年份：${yearsStr}</span>` : ''}
        </div>

        ${item.example ? `
          <details class="vocab-example-box">
            <summary>查看考題例句（${escapeHtml(item.exampleSource)}）</summary>
            <p class="vocab-example-text">${highlightWordInSentence(item.example, item.word)}</p>
          </details>
        ` : ''}
      </div>
    `;
  }).join('');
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

  const bucket = VOCAB_DATABASE[school];
  if (!bucket) return;

  let pool = bucket.words.filter(w => {
    if (prob === 'unmastered') return !vocabState.mastered.has(w.word);
    if (prob !== 'all') return w.prob === prob;
    return true;
  });

  if (vpState.mode === 'cloze') {
    pool = pool.filter(w => {
      if (!w.example) return false;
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

function prepareCurrentQuestionOptions() {
  if (vpState.pool.length === 0 || vpState.index >= vpState.pool.length) {
    vpState.currentOptions = [];
    return;
  }
  const target = vpState.pool[vpState.index];
  const allWords = VOCAB_DATABASE[vpState.schoolKey || 'all'].words;
  const distractors = shuffleArray(allWords.filter(w => w.word !== target.word)).slice(0, 3);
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
          ${item.example ? `
            <div class="vp-fc-example">
              <div class="vp-fc-ex-label">考題例句（${escapeHtml(item.exampleSource)}）</div>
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
            ${item.example ? `
              <div class="vp-fb-example">
                <strong>考題原句（${escapeHtml(item.exampleSource)}）：</strong>
                ${highlightWordInSentence(item.example, item.word)}
              </div>
            ` : ''}
            <button class="btn btn-primary vp-next-btn" onclick="nextVocabQuestion()">下一題 →</button>
          </div>
        ` : ''}
      </div>
    `;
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
                <span class="vp-opt-text"><strong>${escapeHtml(opt.word)}</strong> <small>(${escapeHtml(opt.pos)})</small></span>
              </button>
            `;
          }).join('')}
        </div>

        ${vpState.currentAnswered ? `
          <div class="vp-feedback ${vpState.selectedOption === item.word ? 'is-ok' : 'is-err'}">
            <div class="vp-fb-title">
              ${vpState.selectedOption === item.word ? '✅ 答對了！' : `❌ 正確答案是：${escapeHtml(item.word)}`}
              — ${escapeHtml(item.pos)} ${escapeHtml(item.zh)}
            </div>
            <button class="btn btn-primary vp-next-btn" onclick="nextVocabQuestion()">下一題 →</button>
          </div>
        ` : ''}
      </div>
    `;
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
