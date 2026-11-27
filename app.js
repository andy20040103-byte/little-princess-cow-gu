/* ═══════════════════════════════════════
   研所考古題練習平台 — 核心 JavaScript 邏輯
   (互動式題目卡片版)
   ════════════════════════════════════════ */

// ── 全域狀態 ──
let currentFilters = {
  school: 'all',
  subject: 'all',
  year: 'all'
};
let searchKeyword = '';
let activeTab = 'practice';
let bookmarkedQuestions = JSON.parse(localStorage.getItem('bookmarked_questions') || '[]');
let userAnswerHistory = JSON.parse(localStorage.getItem('user_answer_history') || '{}');
let answerAttemptHistory = JSON.parse(localStorage.getItem('answer_attempt_history') || '{}');
let historyFilters = { status: 'all', school: 'all', subject: 'all' };

// 模擬考試狀態
let mockExamState = {
  isRunning: false,
  questions: [],
  answers: {},
  duration: 60,
  timeLeft: 0,
  timerInterval: null,
  currentQuestionIndex: 0,
  school: '',
  subject: '',
  year: ''
};

// 分頁
let currentPage = 1;
const ITEMS_PER_PAGE = 15;

// ── 初始化 ──
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initDatabase();
  initBookmarks();
  renderHistory();

  window.addEventListener('scroll', () => {
    const nav = document.getElementById('navbar');
    if (window.scrollY > 50) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');
  });

  const searchInput = document.getElementById('search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchKeyword = e.target.value.trim();
      currentPage = 1;
      renderQuestionsList();
    });
  }

  showTab('practice');
});

// ── 資料庫處理 ──
let allQuestionsList = []; // 平坦化的「逐題」列表
let allExamsList = [];     // 平坦化的考試列表（保留 for 模擬考試用）

function initDatabase() {
  if (typeof EXAM_DATABASE === 'undefined') {
    console.error('EXAM_DATABASE 未載入');
    return;
  }

  allQuestionsList = [];
  allExamsList = [];

  EXAM_DATABASE.schools.forEach(school => {
    school.exams.forEach(exam => {
      // 保留考試級列表
      allExamsList.push({
        schoolId: school.id,
        schoolName: school.name,
        schoolShort: school.shortName,
        schoolColor: school.color,
        year: exam.year,
        subject: exam.subject,
        filename: exam.filename,
        pdfUrl: exam.pdfUrl,
        text: exam.text || '',
        questions: exam.questions || []
      });

      // 展開為逐題列表
      if (exam.questions && exam.questions.length > 0) {
        exam.questions.forEach(q => {
          allQuestionsList.push({
            // 考卷信息
            schoolId: school.id,
            schoolName: school.name,
            schoolShort: school.shortName,
            schoolColor: school.color,
            year: exam.year,
            subject: exam.subject,
            filename: exam.filename,
            pdfUrl: exam.pdfUrl,
            // 題目信息
            qNumber: q.number,
            question: q.question,
            type: q.type || 'choice',
            options: q.options || [],
            answer: q.answer || '',
            explanation: q.explanation || '',
            // 唯一 ID
            uid: `${school.id}_${exam.year}_${exam.subject}_${q.number}`
          });
        });
      }

      // 微積分考卷（若無結構化題目則備用 PDF 瀏覽）
      if (exam.subject === '微積分' && (!exam.questions || exam.questions.length === 0) && exam.pdfUrl) {
        allQuestionsList.push({
          schoolId: school.id,
          schoolName: school.name,
          schoolShort: school.shortName,
          schoolColor: school.color,
          year: exam.year,
          subject: exam.subject,
          filename: exam.filename,
          pdfUrl: exam.pdfUrl,
          qNumber: 0,
          question: `${exam.year} 學年度 ${school.shortName} 微積分試題`,
          type: 'pdf',
          options: [],
          answer: '',
          explanation: '',
          uid: `${school.id}_${exam.year}_微積分_pdf`
        });
      }
    });
  });

  // 動態填入年份篩選
  const years = [...new Set(allQuestionsList.map(e => e.year))].sort((a, b) => b - a);
  const yearContainer = document.getElementById('filter-year');
  const mockYearSelect = document.getElementById('mock-year');

  if (yearContainer) {
    yearContainer.innerHTML = '<button class="chip active" data-value="all" onclick="setFilter(\'year\',\'all\',this)">全部</button>';
    years.forEach(yr => {
      yearContainer.innerHTML += `<button class="chip" data-value="${yr}" onclick="setFilter('year',${yr},this)">${yr}年</button>`;
    });
  }
  if (mockYearSelect) {
    mockYearSelect.innerHTML = '<option value="all">全部年份</option>';
    years.forEach(yr => {
      mockYearSelect.innerHTML += `<option value="${yr}">${yr} 學年度</option>`;
    });
  }
  const resetYearSelect = document.getElementById('reset-year');
  if (resetYearSelect) {
    resetYearSelect.innerHTML = '<option value="all">全部年份</option>';
    years.forEach(yr => {
      resetYearSelect.innerHTML += `<option value="${yr}">${yr} 學年度</option>`;
    });
  }

  updateStats();
  renderQuestionsList();
}

function updateStats() {
  const totalEl = document.getElementById('total-questions');
  const yearsEl = document.getElementById('total-years');

  if (totalEl) {
    const validCount = allQuestionsList.filter(q => q.type !== 'pdf').length;
    totalEl.textContent = validCount + ' 題';
  }

  if (yearsEl) {
    const years = [...new Set(allQuestionsList.map(e => e.year))];
    if (years.length > 0) {
      yearsEl.textContent = `${Math.min(...years)} - ${Math.max(...years)} 年`;
    }
  }

  const breakdownGrid = document.getElementById('school-breakdown-grid');
  if (breakdownGrid) {
    breakdownGrid.innerHTML = '';
    EXAM_DATABASE.schools.forEach(school => {
      let totalQ = 0;
      school.exams.forEach(e => { totalQ += (e.questions || []).length; });
      const subjectsStr = school.subjects ? school.subjects.join(' · ') : '';
      breakdownGrid.innerHTML += `
        <div class="breakdown-card" style="border-left-color: ${school.color}">
          <div>
            <div class="breakdown-name">${school.name}</div>
            <div class="breakdown-subjects">${subjectsStr}</div>
          </div>
          <div class="breakdown-count" style="color: ${school.color}">${totalQ} 題</div>
        </div>
      `;
    });
  }
}

// ── 篩選與搜尋 ──
function setFilter(type, value, element) {
  currentFilters[type] = value;
  const parent = element.parentElement;
  parent.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
  element.classList.add('active');
  currentPage = 1;
  renderQuestionsList();
}

function clearSearch() {
  const searchInput = document.getElementById('search-input');
  if (searchInput) searchInput.value = '';
  searchKeyword = '';
  currentPage = 1;
  renderQuestionsList();
}

function getFilteredQuestions() {
  return allQuestionsList.filter(q => {
    if (currentFilters.school !== 'all' && q.schoolId !== currentFilters.school) return false;
    if (currentFilters.subject !== 'all' && q.subject !== currentFilters.subject) return false;
    if (currentFilters.year !== 'all' && q.year !== parseInt(currentFilters.year)) return false;

    if (searchKeyword) {
      const matchText = (q.schoolName + ' ' + q.year + ' ' + q.subject + ' ' + q.question + ' ' +
        q.options.map(o => o.text).join(' ')).toLowerCase();
      if (!matchText.includes(searchKeyword.toLowerCase())) return false;
    }
    return true;
  });
}

// ═══════════════════════════════════════════
//   核心：互動式題目卡片渲染
// ═══════════════════════════════════════════

function renderQuestionsList() {
  const filtered = getFilteredQuestions();
  const listContainer = document.getElementById('question-list');
  const countLabel = document.getElementById('result-count');
  const paginationEl = document.getElementById('pagination');

  if (countLabel) {
    countLabel.textContent = `找到 ${filtered.length} 道題目`;
  }

  if (!listContainer) return;

  if (filtered.length === 0) {
    listContainer.innerHTML = `
      <div class="empty-state">
        <span class="empty-icon">🔍</span>
        <p>沒有符合條件的題目</p>
        <p class="empty-hint">請嘗試清除搜尋或更換篩選條件</p>
      </div>
    `;
    if (paginationEl) paginationEl.innerHTML = '';
    return;
  }

  // 分頁計算
  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  if (currentPage > totalPages) currentPage = totalPages;
  const startIdx = (currentPage - 1) * ITEMS_PER_PAGE;
  const pageItems = filtered.slice(startIdx, startIdx + ITEMS_PER_PAGE);

  listContainer.innerHTML = '';
  pageItems.forEach(q => {
    const card = createQuestionCard(q, 'practice');
    listContainer.appendChild(card);
  });

  // 渲染分頁
  renderPagination(paginationEl, totalPages);

  // 渲染數學公式 (KaTeX)
  triggerMathRender(listContainer);
}

function triggerMathRender(element) {
  if (typeof renderMathInElement !== 'undefined' && element) {
    try {
      renderMathInElement(element, {
        delimiters: [
          { left: '$$', right: '$$', display: true },
          { left: '$', right: '$', display: false },
          { left: '\\(', right: '\\)', display: false },
          { left: '\\[', right: '\\]', display: true }
        ],
        throwOnError: false
      });
    } catch (e) {
      console.warn('Math render warning:', e);
    }
  }
}

function createQuestionCard(q, mode) {
  const card = document.createElement('div');
  card.className = 'q-card';
  card.id = `qcard-${q.uid}`;

  const isBookmarked = bookmarkedQuestions.includes(q.uid);
  const previousAnswer = userAnswerHistory[q.uid];
  const hasAnswer = q.answer && q.answer.trim() !== '';

  // 判斷之前是否已作答
  const wasAnswered = previousAnswer !== undefined;
  const wasCorrect = wasAnswered && previousAnswer === q.answer;

  let subjectClass = q.subject === '經濟學' ? 'econ' : q.subject === '英文' ? 'eng' : 'calc';

  // --- Header ---
  let headerHTML = `
    <div class="q-card-header">
      <div class="q-card-tags">
        <span class="tag tag-school" style="background: ${q.schoolColor}">${q.schoolShort}</span>
        <span class="tag tag-subject tag-${subjectClass}">${q.subject}</span>
        <span class="tag tag-year">${q.year}年</span>
        <span class="q-number">第${q.qNumber}題</span>
      </div>
      <button class="btn-bookmark ${isBookmarked ? 'active' : ''}" onclick="toggleBookmark(event, '${q.uid}')" title="${isBookmarked ? '取消收藏' : '收藏題目'}">
        ${isBookmarked ? '★' : '☆'}
      </button>
    </div>
  `;

  // --- Question Body ---
  let bodyHTML = '';

  if (q.type === 'pdf') {
    // 微積分 PDF 模式
    let embedUrl = q.pdfUrl;
    if (embedUrl && embedUrl.includes('drive.google.com')) {
      embedUrl = embedUrl.replace('/view?usp=sharing', '/preview').replace('/view', '/preview');
    }
    bodyHTML = `
      <div class="q-card-body">
        <div class="q-text">${q.question}</div>
        <div class="q-pdf-embed">
          <div class="pdf-notice">📄 微積分科目以原始 PDF 方式呈現，暫不提供互動式選項</div>
          <a href="${q.pdfUrl}" target="_blank" class="btn btn-outline btn-sm">在新視窗開啟 PDF</a>
        </div>
      </div>
    `;
  } else if (q.type === 'choice' && q.options.length > 0) {
    // 選擇題：互動式選項
    let optionsHTML = q.options.map(opt => {
      let optionClass = 'q-option';
      let statusIcon = '';

      if (wasAnswered) {
        if (opt.label === q.answer) {
          optionClass += ' correct';
          statusIcon = '<span class="option-status">✓</span>';
        } else if (opt.label === previousAnswer && previousAnswer !== q.answer) {
          optionClass += ' wrong';
          statusIcon = '<span class="option-status">✗</span>';
        }
      }

      return `
        <button class="${optionClass}${wasAnswered && q.subject === '英文' ? ' is-locked' : ''}" data-label="${opt.label}" data-uid="${q.uid}"
                onclick="selectOption(this, '${q.uid}')" ${wasAnswered && q.subject !== '英文' ? 'disabled' : ''}>
          <span class="option-label">${opt.label}</span>
          <span class="option-text">${formatQuestionText(opt.text)}</span>
          ${statusIcon}
        </button>
      `;
    }).join('');

    bodyHTML = `
      <div class="q-card-body">
        <div class="q-text">${formatQuestionText(q.question)}</div>
        <div class="q-options" id="opts-${q.uid}">
          ${optionsHTML}
        </div>
        <div class="q-submit-area" id="submit-${q.uid}" ${wasAnswered ? 'style="display:none"' : ''}>
          <button class="btn btn-primary btn-submit" onclick="submitAnswer('${q.uid}')" id="submitBtn-${q.uid}" disabled>
            確認答案
          </button>
        </div>
      </div>
    `;

    // 如果之前已作答且有詳解，直接顯示
    if (wasAnswered) {
      bodyHTML += buildExplanationHTML(q, previousAnswer);
    }
  } else if (q.type === 'essay') {
    // 簡答/填充/計算題
    const hasRefAnswer = (q.answer && q.answer.trim() !== '') || (q.explanation && q.explanation.trim() !== '');
    bodyHTML = `
      <div class="q-card-body">
        <div class="q-text">${formatQuestionText(q.question)}</div>
        <div class="q-essay-notice">
          <span>📝</span> 本題為填充／計算／證明題，請先自行演算後再展開參考答案與詳解
        </div>
        ${hasRefAnswer ? `
          <details class="q-essay-answer">
            <summary class="btn btn-outline btn-sm">查看參考答案與詳解</summary>
            <div class="q-explanation-content">
              ${q.answer ? `<div style="margin-bottom:8px;"><strong>🎯 參考答案：</strong>${formatQuestionText(q.answer)}</div>` : ''}
              ${q.explanation ? `<div>${formatExplanation(q.explanation)}</div>` : ''}
            </div>
          </details>
        ` : ''}
      </div>
    `;
  }

  card.innerHTML = headerHTML + bodyHTML;
  if (wasAnswered && q.subject === '英文' && typeof enableWordLookup === 'function') {
    enableWordLookup(card);
  }
  return card;
}

function buildExplanationHTML(q, selectedAnswer) {
  const isCorrect = selectedAnswer === q.answer;
  const hasExplanation = q.explanation && q.explanation.trim() !== '';

  let resultText = '';
  if (q.answer) {
    resultText = isCorrect
      ? '<div class="q-result correct"><span>✅</span> 回答正確！</div>'
      : `<div class="q-result wrong"><span>❌</span> 答錯了！正確答案是 <strong>${q.answer}</strong></div>`;
  }

  return `
    <div class="q-explanation" id="expl-${q.uid}">
      ${resultText}
      ${hasExplanation ? `
        <div class="q-explanation-box">
          <div class="q-explanation-title">📖 詳解</div>
          <div class="q-explanation-content">${formatExplanation(q.explanation)}</div>
        </div>
      ` : (q.answer ? '' : '<div class="q-no-answer">本題暫無參考答案，建議對照原始 PDF 試卷</div>')}
    </div>
  `;
}

// 將題目/選項文字中的 \$ (貨幣符號) 與換行安全轉換，同時完整保留 $...$ 與 $$...$$ 數學公式供 KaTeX 渲染
function formatQuestionText(text) {
  if (!text) return '';
  // 切割出 $$...$$、$...$、<table>...</table>、<svg>...</svg> 區塊
  const tokenRegex = /(\$\$[\s\S]*?\$\$|(?<!\\)\$(?:\\.|[^$\\])+\$|<table[\s\S]*?<\/table>|<svg[\s\S]*?<\/svg>)/gi;
  return text.split(tokenRegex).map(part => {
    if (!part) return '';
    if (part.startsWith('$$') || (part.startsWith('$') && part.endsWith('$'))) {
      return part; // 保持 LaTeX 區塊原樣交給 KaTeX
    }
    if (/^<(table|svg)/i.test(part)) {
      // 表格或 SVG 內部只將 \$ 轉為安全貨幣符號，不把 \n 轉成 <br>
      return part.replace(/\\\$/g, '<span class="currency-sign">$</span>');
    }
    return part
      .replace(/\\\$/g, '<span class="currency-sign">$</span>')
      .replace(/(?!<br\s*\/?>)\n(?!\s*<br\s*\/?>)/gi, '<br>');
  }).join('');
}

function formatExplanation(text) {
  if (!text) return '';
  const tokenRegex = /(\$\$[\s\S]*?\$\$|(?<!\\)\$(?:\\.|[^$\\])+\$|<table[\s\S]*?<\/table>|<svg[\s\S]*?<\/svg>)/gi;
  return text.split(tokenRegex).map(part => {
    if (!part) return '';
    if (part.startsWith('$$') || (part.startsWith('$') && part.endsWith('$'))) {
      return part;
    }
    if (/^<(table|svg)/i.test(part)) {
      return part.replace(/\\\$/g, '<span class="currency-sign">$</span>');
    }
    return part
      .replace(/\\\$/g, '<span class="currency-sign">$</span>')
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/(?!<br\s*\/?>)\n(?!\s*<br\s*\/?>)/gi, '<br>')
      .replace(/`([^`]+)`/g, '<code>$1</code>');
  }).join('');
}

// ── 選項互動 ──
function selectOption(btn, uid) {
  if (userAnswerHistory[uid] !== undefined) return;
  // 反白選取的選項
  const container = document.getElementById(`opts-${uid}`);
  container.querySelectorAll('.q-option').forEach(o => o.classList.remove('selected'));
  btn.classList.add('selected');

  // 啟用送出按鈕
  const submitBtn = document.getElementById(`submitBtn-${uid}`);
  if (submitBtn) submitBtn.disabled = false;
}

function submitAnswer(uid) {
  const container = document.getElementById(`opts-${uid}`);
  const selected = container.querySelector('.q-option.selected');
  if (!selected) return;

  const selectedLabel = selected.dataset.label;
  const q = allQuestionsList.find(x => x.uid === uid);
  if (!q) return;

  // 儲存作答紀錄
  userAnswerHistory[uid] = selectedLabel;
  localStorage.setItem('user_answer_history', JSON.stringify(userAnswerHistory));
  recordAttempt(q, selectedLabel, '練習');

  // 禁用所有選項（英文題保留子元素點字查義）
  container.querySelectorAll('.q-option').forEach(opt => {
    if (q.subject === '英文') {
      opt.classList.add('is-locked');
    } else {
      opt.disabled = true;
    }
    if (opt.dataset.label === q.answer) {
      opt.classList.add('correct');
      opt.innerHTML += '<span class="option-status">✓</span>';
    } else if (opt.dataset.label === selectedLabel && selectedLabel !== q.answer) {
      opt.classList.add('wrong');
      opt.innerHTML += '<span class="option-status">✗</span>';
    }
  });

  // 隱藏送出按鈕
  const submitArea = document.getElementById(`submit-${uid}`);
  if (submitArea) submitArea.style.display = 'none';

  // 顯示詳解
  const card = document.getElementById(`qcard-${uid}`);
  const explHTML = buildExplanationHTML(q, selectedLabel);
  card.querySelector('.q-card-body').insertAdjacentHTML('beforeend', explHTML);
  triggerMathRender(card);
  if (q.subject === '英文' && typeof enableWordLookup === 'function') {
    enableWordLookup(card);
  }

  // 動畫顯示
  const explEl = document.getElementById(`expl-${uid}`);
  if (explEl) {
    explEl.style.animation = 'slideUp 0.4s ease-out';
  }
}

// ── 收藏機制 ──
function toggleBookmark(event, uid) {
  event.stopPropagation();
  const idx = bookmarkedQuestions.indexOf(uid);
  if (idx >= 0) {
    bookmarkedQuestions.splice(idx, 1);
  } else {
    bookmarkedQuestions.push(uid);
  }
  localStorage.setItem('bookmarked_questions', JSON.stringify(bookmarkedQuestions));

  // 更新按鈕狀態
  const btn = event.currentTarget;
  const isNowBookmarked = bookmarkedQuestions.includes(uid);
  btn.className = `btn-bookmark ${isNowBookmarked ? 'active' : ''}`;
  btn.textContent = isNowBookmarked ? '★' : '☆';
  btn.title = isNowBookmarked ? '取消收藏' : '收藏題目';

  // 更新收藏頁面
  initBookmarks();
}

function initBookmarks() {
  const container = document.getElementById('bookmarks-list');
  if (!container) return;

  if (bookmarkedQuestions.length === 0) {
    container.innerHTML = `
      <div class="empty-state">
        <span class="empty-icon">🔖</span>
        <p>還沒有收藏的題目</p>
        <p class="empty-hint">在練習時點擊 ☆ 來收藏重要題目</p>
      </div>
    `;
    return;
  }

  container.innerHTML = '';
  bookmarkedQuestions.forEach(uid => {
    const q = allQuestionsList.find(x => x.uid === uid);
    if (q) {
      const card = createQuestionCard(q, 'bookmark');
      container.appendChild(card);
    }
  });
  triggerMathRender(container);
}

// ── 分頁 ──
function renderPagination(container, totalPages) {
  if (!container) return;
  if (totalPages <= 1) {
    container.innerHTML = '';
    return;
  }

  let html = '';

  // Previous
  html += `<button class="page-btn ${currentPage === 1 ? 'disabled' : ''}" onclick="goToPage(${currentPage - 1})" ${currentPage === 1 ? 'disabled' : ''}>‹</button>`;

  // Page numbers
  const range = 2;
  for (let i = 1; i <= totalPages; i++) {
    if (i === 1 || i === totalPages || (i >= currentPage - range && i <= currentPage + range)) {
      html += `<button class="page-btn ${i === currentPage ? 'active' : ''}" onclick="goToPage(${i})">${i}</button>`;
    } else if (i === currentPage - range - 1 || i === currentPage + range + 1) {
      html += '<span class="page-dots">…</span>';
    }
  }

  // Next
  html += `<button class="page-btn ${currentPage === totalPages ? 'disabled' : ''}" onclick="goToPage(${currentPage + 1})" ${currentPage === totalPages ? 'disabled' : ''}>›</button>`;

  container.innerHTML = html;
}

function goToPage(page) {
  const filtered = getFilteredQuestions();
  const totalPages = Math.ceil(filtered.length / ITEMS_PER_PAGE);
  if (page < 1 || page > totalPages) return;
  currentPage = page;
  renderQuestionsList();
  document.getElementById('practice').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ── 導覽列 ──
function showTab(tabId) {
  activeTab = tabId;
  // 滾動式不需要隱藏，全部顯示
  // 只在需要時隱藏模擬考試相關的動態元素
}

function initNavbar() {
  document.querySelectorAll('.nav-link').forEach(link => {
    const href = link.getAttribute('href');
    if (href && href.startsWith('#')) {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = href.substring(1);
        const targetEl = document.getElementById(targetId);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }
  });
}

// ── 彈性重置作答紀錄（支援單校/單科/單年度） ──
function openResetModal() {
  const modal = document.getElementById('reset-modal');
  if (!modal) return;
  const sEl = document.getElementById('reset-school');
  const subEl = document.getElementById('reset-subject');
  const yEl = document.getElementById('reset-year');
  if (sEl) sEl.value = currentFilters.school || 'all';
  if (subEl) subEl.value = currentFilters.subject || 'all';
  if (yEl) yEl.value = currentFilters.year !== undefined ? String(currentFilters.year) : 'all';
  updateResetPreview();
  modal.classList.remove('hidden');
}

function closeResetModal(event) {
  if (event && event.target && event.target.id !== 'reset-modal') return;
  const modal = document.getElementById('reset-modal');
  if (modal) modal.classList.add('hidden');
}

function getScopedResetUids() {
  const school = document.getElementById('reset-school')?.value || 'all';
  const subject = document.getElementById('reset-subject')?.value || 'all';
  const year = document.getElementById('reset-year')?.value || 'all';

  return Object.keys(userAnswerHistory).filter(uid => {
    const q = allQuestionsList.find(x => x.uid === uid);
    if (!q) return school === 'all' && subject === 'all' && year === 'all';
    if (school !== 'all' && q.schoolId !== school) return false;
    if (subject !== 'all' && q.subject !== subject) return false;
    if (year !== 'all' && String(q.year) !== String(year)) return false;
    return true;
  });
}

function updateResetPreview() {
  const box = document.getElementById('reset-preview-box');
  const btn = document.getElementById('confirm-reset-btn');
  const matched = getScopedResetUids();
  if (box) {
    box.textContent = matched.length > 0
      ? `將重置 ${matched.length} 題的目前作答狀態（歷史答題軌跡仍會保留）`
      : '此範圍目前沒有任何作答紀錄';
  }
  if (btn) btn.disabled = matched.length === 0;
}

function confirmScopedReset() {
  const matched = getScopedResetUids();
  if (matched.length === 0) return;
  matched.forEach(uid => {
    delete userAnswerHistory[uid];
  });
  localStorage.setItem('user_answer_history', JSON.stringify(userAnswerHistory));
  closeResetModal();
  renderQuestionsList();
  initBookmarks();
}

// ── 歷史答題記錄 ──
function recordAttempt(q, chosenLabel, mode) {
  if (!q || !q.uid) return;
  const hasAnswer = Boolean(q.answer && q.answer.trim() !== '');
  const isCorrect = hasAnswer ? (chosenLabel === q.answer) : null;
  if (!answerAttemptHistory[q.uid]) {
    answerAttemptHistory[q.uid] = [];
  }
  answerAttemptHistory[q.uid].push({
    chosen: chosenLabel,
    isCorrect,
    mode: mode || '練習',
    time: Date.now()
  });
  localStorage.setItem('answer_attempt_history', JSON.stringify(answerAttemptHistory));
  renderHistory();
}

function setHistoryFilter(type, value, btn) {
  historyFilters[type] = value;
  if (type === 'status' && btn) {
    document.querySelectorAll('#history-status-tabs .chip').forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
  }
  renderHistory();
}

function formatAttemptTime(ts) {
  const d = new Date(ts);
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  const hh = String(d.getHours()).padStart(2, '0');
  const mi = String(d.getMinutes()).padStart(2, '0');
  return `${mm}/${dd} ${hh}:${mi}`;
}

function renderHistory() {
  const listEl = document.getElementById('history-list');
  const statsEl = document.getElementById('history-stats-row');
  if (!listEl || !statsEl) return;

  const entries = Object.keys(answerAttemptHistory)
    .map(uid => {
      const q = allQuestionsList.find(x => x.uid === uid);
      const attempts = answerAttemptHistory[uid] || [];
      if (!q || attempts.length === 0) return null;
      const everWrong = attempts.some(a => a.isCorrect === false);
      const latest = attempts[attempts.length - 1];
      const stillWrong = latest.isCorrect === false;
      const fixed = everWrong && latest.isCorrect === true;
      return { uid, q, attempts, everWrong, stillWrong, fixed, latest };
    })
    .filter(Boolean)
    .sort((a, b) => b.latest.time - a.latest.time);

  const totalTried = entries.length;
  const everWrongCount = entries.filter(e => e.everWrong).length;
  const stillWrongCount = entries.filter(e => e.stillWrong).length;
  const fixedCount = entries.filter(e => e.fixed).length;

  statsEl.innerHTML = `
    <div class="history-stat-card"><span>累計作答題數</span><strong>${totalTried}</strong></div>
    <div class="history-stat-card is-warn"><span>曾經答錯</span><strong>${everWrongCount}</strong></div>
    <div class="history-stat-card is-err"><span>重做後仍錯</span><strong>${stillWrongCount}</strong></div>
    <div class="history-stat-card is-ok"><span>已訂正（錯→對）</span><strong>${fixedCount}</strong></div>
  `;

  const filtered = entries.filter(e => {
    if (historyFilters.school !== 'all' && e.q.schoolId !== historyFilters.school) return false;
    if (historyFilters.subject !== 'all' && e.q.subject !== historyFilters.subject) return false;
    if (historyFilters.status === 'ever-wrong' && !e.everWrong) return false;
    if (historyFilters.status === 'still-wrong' && !e.stillWrong) return false;
    if (historyFilters.status === 'fixed' && !e.fixed) return false;
    return true;
  });

  if (filtered.length === 0) {
    listEl.innerHTML = `
      <div class="empty-state">
        <span class="empty-icon">📜</span>
        <p>${totalTried === 0 ? '目前還沒有歷史答題紀錄' : '目前篩選條件沒有符合的歷史紀錄'}</p>
        <p class="empty-hint">開始練習或模擬考後，每次作答與重做對錯都會自動記錄在這裡</p>
      </div>
    `;
    return;
  }

  listEl.innerHTML = filtered.slice(0, 60).map(item => {
    const { uid, q, attempts, fixed, stillWrong } = item;
    let statusBadge = '<span class="hist-badge hist-ok">答對</span>';
    if (fixed) statusBadge = '<span class="hist-badge hist-fixed">已訂正 ✓</span>';
    else if (stillWrong) statusBadge = '<span class="hist-badge hist-err">仍需加強 ✗</span>';
    else if (item.latest.isCorrect === null) statusBadge = '<span class="hist-badge hist-neutral">已作答（無標準答案）</span>';

    const timelineHTML = attempts.map((a, idx) => {
      const icon = a.isCorrect === true ? '✓' : a.isCorrect === false ? '✗' : '•';
      const cls = a.isCorrect === true ? 'att-ok' : a.isCorrect === false ? 'att-err' : 'att-neutral';
      return `<span class="hist-attempt ${cls}">第${idx + 1}次 ${icon} 選 ${a.chosen} <small>(${a.mode} ${formatAttemptTime(a.time)})</small></span>`;
    }).join('<span class="hist-arrow">→</span>');

    const preview = (q.question || '').replace(/\s+/g, ' ').slice(0, 130);
    return `
      <div class="history-card">
        <div class="history-card-top">
          <div class="q-card-tags">
            <span class="tag tag-school" style="background:${q.schoolColor}">${q.schoolShort}</span>
            <span class="tag tag-subject">${q.subject}</span>
            <span class="tag tag-year">${q.year}年 第${q.qNumber}題</span>
            ${statusBadge}
          </div>
          <button class="btn btn-outline btn-sm" onclick="redoQuestionFromHistory('${uid}')">🔄 重做此題</button>
        </div>
        <div class="history-q-preview">${preview}${q.question && q.question.length > 130 ? '…' : ''}</div>
        <div class="history-meta-ans">
          標準答案：<strong>${q.answer || '無提供'}</strong>
        </div>
        <div class="history-timeline">${timelineHTML}</div>
      </div>
    `;
  }).join('');
}

function redoQuestionFromHistory(uid) {
  const q = allQuestionsList.find(x => x.uid === uid);
  if (!q) return;

  // 清除該題目前作答狀態以便重新作答，但保留歷史軌跡
  delete userAnswerHistory[uid];
  localStorage.setItem('user_answer_history', JSON.stringify(userAnswerHistory));

  // 重設篩選為全部並跳轉到該題所在分頁
  currentFilters = { school: 'all', subject: 'all', year: 'all' };
  searchKeyword = '';
  const searchInput = document.getElementById('search-input');
  if (searchInput) searchInput.value = '';
  document.querySelectorAll('#filter-school .chip, #filter-subject .chip, #filter-year .chip').forEach(c => {
    c.classList.toggle('active', c.dataset.value === 'all');
  });

  const idx = allQuestionsList.findIndex(x => x.uid === uid);
  currentPage = idx >= 0 ? Math.floor(idx / ITEMS_PER_PAGE) + 1 : 1;
  renderQuestionsList();

  setTimeout(() => {
    const card = document.getElementById(`qcard-${uid}`);
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      card.classList.add('highlight-flash');
      setTimeout(() => card.classList.remove('highlight-flash'), 1800);
    }
  }, 80);
}

function clearAttemptHistory() {
  if (confirm('確定要清除所有「歷史答題記錄」嗎？這不會影響你目前的題庫作答狀態。')) {
    answerAttemptHistory = {};
    localStorage.setItem('answer_attempt_history', JSON.stringify(answerAttemptHistory));
    renderHistory();
  }
}

// ═══════════════════════════════════════
//   模擬考試系統
// ═══════════════════════════════════════

function startMockExam() {
  const schoolSelect = document.getElementById('mock-school').value;
  const subjectSelect = document.getElementById('mock-subject').value;
  const yearSelect = document.getElementById('mock-year').value;
  const durationInput = parseInt(document.getElementById('mock-duration').value) || 60;

  // 篩選可用的選擇題
  let available = allQuestionsList.filter(q => q.type === 'choice');
  if (schoolSelect !== 'all') available = available.filter(q => q.schoolId === schoolSelect);
  if (subjectSelect !== 'all') available = available.filter(q => q.subject === subjectSelect);
  if (yearSelect !== 'all') available = available.filter(q => q.year === parseInt(yearSelect));

  if (available.length === 0) {
    alert('找不到符合條件的選擇題！請更換篩選條件。');
    return;
  }

  // 隨機選取（最多 25 題）
  const shuffled = available.sort(() => Math.random() - 0.5);
  const examQuestions = shuffled.slice(0, Math.min(25, available.length));

  mockExamState = {
    isRunning: true,
    questions: examQuestions,
    answers: {},
    duration: durationInput,
    timeLeft: durationInput * 60,
    timerInterval: null,
    currentQuestionIndex: 0,
    school: schoolSelect,
    subject: subjectSelect,
    year: yearSelect
  };

  // UI 切換
  document.getElementById('mock-setup').classList.add('hidden');
  document.getElementById('mock-exam').classList.remove('hidden');
  document.getElementById('mock-results').classList.add('hidden');

  document.getElementById('exam-title').textContent = `✍️ 模擬考試 (${examQuestions.length} 題)`;

  startMockTimer();
  renderMockQuestion();
  renderMockNav();
}

function startMockTimer() {
  clearInterval(mockExamState.timerInterval);
  updateTimerDisplay();

  mockExamState.timerInterval = setInterval(() => {
    mockExamState.timeLeft--;
    updateTimerDisplay();

    if (mockExamState.timeLeft <= 0) {
      clearInterval(mockExamState.timerInterval);
      alert('考試時間到！系統將自動交卷。');
      submitMockExam();
    }
  }, 1000);
}

function updateTimerDisplay() {
  const mins = Math.floor(mockExamState.timeLeft / 60);
  const secs = mockExamState.timeLeft % 60;
  const display = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;

  const displaySpan = document.getElementById('timer-display');
  if (displaySpan) displaySpan.textContent = display;

  const timerDiv = document.getElementById('exam-timer');
  if (timerDiv) {
    if (mockExamState.timeLeft < 300) timerDiv.className = 'exam-timer danger';
    else if (mockExamState.timeLeft < 900) timerDiv.className = 'exam-timer warning';
    else timerDiv.className = 'exam-timer';
  }
}

function renderMockNav() {
  const navContainer = document.getElementById('question-nav');
  if (!navContainer) return;

  navContainer.innerHTML = '<h4>題目導覽</h4>';
  const grid = document.createElement('div');
  grid.className = 'nav-grid';

  mockExamState.questions.forEach((q, idx) => {
    const btn = document.createElement('button');
    btn.className = 'nav-btn';
    if (idx === mockExamState.currentQuestionIndex) btn.classList.add('current');
    if (mockExamState.answers[idx] !== undefined) btn.classList.add('answered');
    btn.textContent = idx + 1;
    btn.onclick = () => {
      mockExamState.currentQuestionIndex = idx;
      renderMockQuestion();
      renderMockNav();
    };
    grid.appendChild(btn);
  });

  navContainer.appendChild(grid);
}

function renderMockQuestion() {
  const area = document.getElementById('exam-question-area');
  if (!area) return;

  const idx = mockExamState.currentQuestionIndex;
  const q = mockExamState.questions[idx];
  const totalQs = mockExamState.questions.length;

  document.getElementById('exam-progress').textContent = `${idx + 1} / ${totalQs}`;

  const isBookmarked = bookmarkedQuestions.includes(q.uid);
  const savedAnswer = mockExamState.answers[idx];

  let optionsHTML = q.options.map(opt => {
    const isSelected = savedAnswer === opt.label;
    return `
      <button class="q-option ${isSelected ? 'selected' : ''}" data-label="${opt.label}"
              onclick="selectMockOption(this, ${idx})">
        <span class="option-label">${opt.label}</span>
        <span class="option-text">${formatQuestionText(opt.text)}</span>
      </button>
    `;
  }).join('');

  area.innerHTML = `
    <div class="mock-q-card">
      <div class="q-card-header">
        <div class="q-card-tags">
          <span class="tag tag-school" style="background: ${q.schoolColor}">${q.schoolShort}</span>
          <span class="tag tag-subject">${q.subject}</span>
          <span class="tag tag-year">${q.year}年</span>
          <span class="q-number">第${q.qNumber}題</span>
        </div>
        <button class="btn-bookmark ${isBookmarked ? 'active' : ''}" onclick="toggleBookmark(event, '${q.uid}')">
          ${isBookmarked ? '★' : '☆'}
        </button>
      </div>
      <div class="q-card-body">
        <div class="q-text">${formatQuestionText(q.question)}</div>
        <div class="q-options">
          ${optionsHTML}
        </div>
      </div>
      <div class="exam-nav-btns">
        <button class="btn btn-outline" onclick="prevMockQuestion()" ${idx === 0 ? 'disabled' : ''}>上一題</button>
        <button class="btn btn-primary" onclick="nextMockQuestion()">${idx === totalQs - 1 ? '前往交卷' : '下一題'}</button>
      </div>
    </div>
  `;
  triggerMathRender(area);
}

function selectMockOption(btn, qIdx) {
  const parent = btn.parentElement;
  parent.querySelectorAll('.q-option').forEach(o => o.classList.remove('selected'));
  btn.classList.add('selected');
  mockExamState.answers[qIdx] = btn.dataset.label;
  renderMockNav();
}

function prevMockQuestion() {
  if (mockExamState.currentQuestionIndex > 0) {
    mockExamState.currentQuestionIndex--;
    renderMockQuestion();
    renderMockNav();
  }
}

function nextMockQuestion() {
  const total = mockExamState.questions.length;
  if (mockExamState.currentQuestionIndex < total - 1) {
    mockExamState.currentQuestionIndex++;
    renderMockQuestion();
    renderMockNav();
  } else {
    if (confirm('已經是最後一題，確定要交卷嗎？')) {
      submitMockExam();
    }
  }
}

function submitMockExam() {
  clearInterval(mockExamState.timerInterval);
  mockExamState.isRunning = false;

  document.getElementById('mock-exam').classList.add('hidden');
  document.getElementById('mock-results').classList.remove('hidden');

  const questions = mockExamState.questions;
  const answers = mockExamState.answers;
  let correct = 0;
  let total = questions.length;
  let answeredCount = Object.keys(answers).length;

  // 計算分數並記錄歷史軌跡
  questions.forEach((q, idx) => {
    if (answers[idx]) {
      if (answers[idx] === q.answer) correct++;
      recordAttempt(q, answers[idx], '模擬考');
    }
  });

  const score = total > 0 ? Math.round((correct / total) * 100) : 0;

  document.getElementById('score-number').textContent = score;
  document.getElementById('results-summary').textContent =
    `共 ${total} 題，作答 ${answeredCount} 題，答對 ${correct} 題`;

  // 逐題結果
  const resBody = document.getElementById('results-body');
  let resultsHTML = '';

  questions.forEach((q, idx) => {
    const userAns = answers[idx] || '未作答';
    const isCorrect = answers[idx] === q.answer;
    const statusClass = !answers[idx] ? 'skipped' : (isCorrect ? 'correct' : 'wrong');
    const statusText = !answers[idx] ? '⚪ 未作答' : (isCorrect ? '✅ 正確' : '❌ 錯誤');

    resultsHTML += `
      <div class="result-item ${statusClass}">
        <div class="result-header">
          <span class="result-q-num">${idx + 1}. [${q.schoolShort} ${q.year}年 第${q.qNumber}題]</span>
          <span class="result-status">${statusText}</span>
        </div>
        <div class="result-question">${formatQuestionText(q.question)}</div>
        <div class="result-answers">
          ${q.options.map(opt => {
            let cls = 'result-option';
            if (opt.label === q.answer) cls += ' is-correct';
            if (opt.label === userAns && userAns !== q.answer) cls += ' is-wrong';
            return `<div class="${cls}"><span>${opt.label}.</span> ${formatQuestionText(opt.text)}</div>`;
          }).join('')}
        </div>
        <div class="result-meta">
          你的答案：<strong>${userAns}</strong> ｜ 正確答案：<strong>${q.answer || '無提供'}</strong>
        </div>
        ${q.explanation ? `
          <details class="result-explanation">
            <summary>查看詳解</summary>
            <div class="q-explanation-content">${formatExplanation(q.explanation)}</div>
          </details>
        ` : ''}
      </div>
    `;
  });

  resBody.innerHTML = resultsHTML;
  triggerMathRender(resBody);
}

function resetMockExam() {
  document.getElementById('mock-setup').classList.remove('hidden');
  document.getElementById('mock-exam').classList.add('hidden');
  document.getElementById('mock-results').classList.add('hidden');
}

function reviewAnswers() {
  document.getElementById('results-body').scrollIntoView({ behavior: 'smooth' });
}

// ── 排序 ──
function sortQuestions(sortBy) {
  // 排序重新渲染（通過改變 allQuestionsList 的排列）
  switch (sortBy) {
    case 'year-desc':
      allQuestionsList.sort((a, b) => b.year - a.year || a.qNumber - b.qNumber);
      break;
    case 'year-asc':
      allQuestionsList.sort((a, b) => a.year - b.year || a.qNumber - b.qNumber);
      break;
    case 'school':
      allQuestionsList.sort((a, b) => a.schoolId.localeCompare(b.schoolId) || b.year - a.year);
      break;
    case 'subject':
      allQuestionsList.sort((a, b) => a.subject.localeCompare(b.subject) || b.year - a.year);
      break;
  }
  currentPage = 1;
  renderQuestionsList();
}

function highlightKeyword(text) {
  if (!searchKeyword) return text;
  const regex = new RegExp(`(${escapeRegExp(searchKeyword)})`, 'gi');
  return text.replace(regex, '<mark class="highlight">$1</mark>');
}

function escapeRegExp(string) {
  return string.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}
