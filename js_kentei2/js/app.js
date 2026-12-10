// 画面切替（開始前・受験・結果・解説）・タイマー・回答保持・採点
// モード：exam（本番：60分・最後にまとめて採点）／practice（練習：時間制限なし・1問ごとに答え合わせ）
(function () {
  'use strict';

  const R = window.ExamRender;
  const el = R.el;
  const mock = window.MOCK_DATA;
  const root = document.getElementById('app');

  if (!mock || !root) {
    if (root) root.textContent = '問題データを読み込めませんでした。';
    return;
  }

  const KEY_BASE = 'jsexam:mock' + mock.id;
  const KEY_MODE = KEY_BASE + ':mode'; // 最後に使ったモード（リロード時の復元用）
  // 本番と練習で保存先を分け、途中データが混ざらないようにする
  const MODES = {
    exam: { label: '本番モード', stateKey: KEY_BASE + ':state', resultKey: KEY_BASE + ':result' },
    practice: { label: '練習モード', stateKey: KEY_BASE + ':practice', resultKey: KEY_BASE + ':practice-result' }
  };
  const LIMIT_MS = mock.timeLimitMin * 60 * 1000;
  const WARN_MS = 5 * 60 * 1000;
  const INDEX_URL = '../index.html';
  const MOBILE_QUERY = window.matchMedia('(max-width: 767.98px)');

  // 小問を (1)〜(34) の順に1列に並べる
  const flat = [];
  mock.sections.forEach(sec => sec.questions.forEach(q => flat.push({ sec: sec, q: q })));
  const TOTAL = flat.length;
  const PASS_COUNT = Math.ceil(TOTAL * mock.passRate - 1e-9);
  const QUESTION_BY_NO = {};
  flat.forEach(f => { QUESTION_BY_NO[f.q.no] = f.q; });

  let mode = 'exam';     // 現在のモード
  let state = null;      // 受験中の状態 { startedAt, answers, flags, current, checked }
  let timerId = null;
  let ui = {};           // 受験画面の要素
  let sharedOpen = true; // スマホで共通部分を開いているか

  // ---------- 保存 ----------
  function load(key) {
    try {
      const text = sessionStorage.getItem(key);
      return text ? JSON.parse(text) : null;
    } catch (e) {
      return null;
    }
  }
  function save(key, value) {
    try {
      sessionStorage.setItem(key, JSON.stringify(value));
    } catch (e) {
      // 保存できなくても受験は続けられるようにする
    }
  }
  function remove(key) {
    try {
      sessionStorage.removeItem(key);
    } catch (e) { /* 何もしない */ }
  }
  function saveState() {
    if (state) save(MODES[mode].stateKey, state);
  }
  function setMode(m) {
    mode = m === 'practice' ? 'practice' : 'exam';
    save(KEY_MODE, mode);
  }
  function isPractice() {
    return mode === 'practice';
  }
  function modeOfResult(result) {
    return result && result.mode === 'practice' ? 'practice' : 'exam';
  }
  function loadState(m) {
    const raw = load(MODES[m].stateKey);
    return raw && typeof raw.startedAt === 'number' ? normalizeState(raw) : null;
  }

  // ---------- 時間 ----------
  function pad(n) {
    return String(n).padStart(2, '0');
  }
  function remainingOf(st) {
    return LIMIT_MS - (Date.now() - st.startedAt);
  }
  function remainingMs() {
    return remainingOf(state);
  }
  function formatClock(ms) {
    const sec = Math.max(0, Math.ceil(ms / 1000));
    return pad(Math.floor(sec / 60)) + ':' + pad(sec % 60);
  }
  function formatElapsed(ms) {
    const sec = Math.max(0, Math.floor(ms / 1000));
    const h = Math.floor(sec / 3600);
    const rest = pad(Math.floor((sec % 3600) / 60)) + ':' + pad(sec % 60);
    return h > 0 ? h + ':' + rest : rest;
  }
  function formatDuration(ms) {
    const sec = Math.max(0, Math.round(ms / 1000));
    return Math.floor(sec / 60) + '分' + pad(sec % 60) + '秒';
  }
  function stopTimer() {
    if (timerId !== null) {
      clearInterval(timerId);
      timerId = null;
    }
  }

  function isReload() {
    try {
      const nav = performance.getEntriesByType('navigation')[0];
      return !!nav && nav.type === 'reload';
    } catch (e) {
      return false;
    }
  }

  function normalizeState(raw) {
    const current = flat.some(f => f.q.no === raw.current) ? raw.current : flat[0].q.no;
    return {
      startedAt: raw.startedAt,
      answers: raw.answers && typeof raw.answers === 'object' ? raw.answers : {},
      flags: Array.isArray(raw.flags) ? raw.flags : [],
      current: current,
      checked: Array.isArray(raw.checked) ? raw.checked : []
    };
  }

  function answerOf(no) {
    const value = state.answers[no];
    return typeof value === 'number' ? value : undefined;
  }
  function unansweredCount(answers) {
    return flat.filter(f => typeof answers[f.q.no] !== 'number').length;
  }
  function isChecked(no) {
    return isPractice() && state.checked.indexOf(no) !== -1;
  }
  function checkedCorrectCount(st) {
    return st.checked.filter(no => QUESTION_BY_NO[no] && st.answers[no] === QUESTION_BY_NO[no].answer).length;
  }

  function setScreen(name) {
    stopTimer();
    document.body.className = 'screen-' + name + (isPractice() ? ' mode-practice' : '');
    root.textContent = '';
    window.scrollTo(0, 0);
  }

  // ---------- 起動 ----------
  function init() {
    mode = load(KEY_MODE) === 'practice' ? 'practice' : 'exam';

    // 本番の途中データが既に時間切れなら、どのモードで開いても採点を済ませておく
    const examState = loadState('exam');
    if (examState && remainingOf(examState) <= 0) {
      const examResult = buildResult('exam', examState, true);
      if (mode === 'exam') {
        showResult(examResult);
        return;
      }
    }

    const saved = loadState(mode);
    if (saved) {
      state = saved;
      if (isReload()) {
        showExam();
      } else {
        state = null;
        showStart();
      }
      return;
    }

    const result = load(MODES[mode].resultKey);
    if (result && isReload()) {
      if (result.view === 'review') {
        showReview(result);
      } else {
        showResult(result);
      }
      return;
    }
    showStart();
  }

  // ---------- S-02 開始前 ----------
  function showStart() {
    state = null;
    setScreen('start');

    const rows = mock.sections.map(sec => {
      const first = sec.questions[0].no;
      const last = sec.questions[sec.questions.length - 1].no;
      return el('tr', null, [
        el('th', { scope: 'row', text: '問' + sec.no }),
        el('td', { text: '(' + first + ')〜(' + last + ')' }),
        el('td', { class: 'num', text: sec.questions.length + '問' })
      ]);
    });

    root.appendChild(el('main', { class: 'page' }, el('div', { class: 'card' }, [
      el('h1', { text: mock.title }),
      el('dl', { class: 'info' }, [
        el('dt', { text: '問題数' }), el('dd', { text: TOTAL + '問（すべて択一式）' }),
        el('dt', { text: '制限時間' }), el('dd', { text: mock.timeLimitMin + '分（本番モードのみ）' }),
        el('dt', { text: '合格目安' }),
        el('dd', { text: '得点率 ' + Math.round(mock.passRate * 100) + '%以上（' + PASS_COUNT + '問以上の正解）' })
      ]),
      el('table', { class: 'table' }, [
        el('caption', { text: '出題構成' }),
        el('thead', null, el('tr', null, [
          el('th', { scope: 'col', text: '大問' }),
          el('th', { scope: 'col', text: '小問' }),
          el('th', { scope: 'col', text: '問数' })
        ])),
        el('tbody', null, rows)
      ]),
      el('h2', { class: 'mode-heading', text: 'モードを選んで開始' }),
      el('div', { class: 'mode-grid' }, [
        modeCard('exam', [
          '制限時間は' + mock.timeLimitMin + '分です。開始すると途中で止めることはできません。',
          '時間切れになると、その時点の回答で自動的に採点します。',
          '正解と解説は、採点後にまとめて表示します。'
        ]),
        modeCard('practice', [
          '時間制限はありません（経過時間だけを表示します）。',
          '1問ごとに「答え合わせ」で正誤と解説を確認できます。',
          '答え合わせをした問題は、回答を変更できません。'
        ])
      ]),
      el('p', { class: 'notes', text: 'どちらのモードも、ページを再読み込みしても回答は残ります（タブを閉じると消えます）。本番と練習の途中データは別々に保存されます。' }),
      el('div', { class: 'actions' }, el('a', { class: 'btn link', href: INDEX_URL, text: '目次へ戻る' }))
    ])));
  }

  function modeCard(m, notes) {
    const st = loadState(m);
    const result = load(MODES[m].resultKey);
    const buttons = [];
    if (st) {
      const progressText = m === 'exam'
        ? '残り ' + formatClock(remainingOf(st))
        : '答え合わせ ' + st.checked.length + ' / ' + TOTAL + '問';
      buttons.push(el('button', {
        type: 'button',
        class: 'btn primary',
        text: '続きから（' + progressText + '）',
        onclick: () => resume(m)
      }));
      buttons.push(el('button', { type: 'button', class: 'btn', text: '最初からやり直す', onclick: () => startNew(m) }));
    } else {
      buttons.push(el('button', {
        type: 'button',
        class: 'btn primary',
        text: MODES[m].label + 'で開始',
        onclick: () => startNew(m)
      }));
      if (result) {
        buttons.push(el('button', {
          type: 'button',
          class: 'btn',
          text: '前回の結果を見る',
          onclick: () => {
            setMode(m);
            showResult(result);
          }
        }));
      }
    }

    return el('section', { class: 'mode-card mode-' + m, dataset: { mode: m } }, [
      el('h3', { class: 'mode-title', text: MODES[m].label }),
      el('ul', { class: 'notes' }, notes.map(text => el('li', { text: text }))),
      st && m === 'exam'
        ? el('p', { class: 'notice', text: '受験途中のデータがあります。残り時間は止まらずに進んでいます。' })
        : null,
      st && m === 'practice'
        ? el('p', { class: 'notice', text: '練習途中のデータがあります。' })
        : null,
      el('div', { class: 'actions' }, buttons)
    ]);
  }

  function resume(m) {
    setMode(m);
    state = loadState(m);
    if (!state) {
      showStart();
      return;
    }
    showExam();
  }

  function startNew(m) {
    const existing = loadState(m);
    if (existing && !window.confirm('途中の回答を破棄して、最初から始めますか？')) {
      return;
    }
    setMode(m);
    remove(MODES[m].resultKey);
    state = { startedAt: Date.now(), answers: {}, flags: [], current: flat[0].q.no, checked: [] };
    saveState();
    showExam();
  }

  // ---------- S-03 受験 ----------
  function showExam() {
    setScreen('exam');
    ui = {};

    ui.timer = el('span', { class: 'timer' + (isPractice() ? ' elapsed' : ''), role: 'timer', 'aria-live': 'off' });
    ui.progress = el('span', { class: 'progress' });
    ui.unanswered = el('span', { class: 'unanswered' });
    ui.score = isPractice() ? el('span', { class: 'score' }) : null;
    ui.main = el('main', { class: 'exam-main' });
    ui.prev = el('button', { type: 'button', class: 'btn', text: '◀ 前へ', onclick: () => move(-1) });
    ui.next = el('button', { type: 'button', class: 'btn', text: '次へ ▶', onclick: () => move(1) });
    ui.flag = el('button', { type: 'button', class: 'btn flag-btn', onclick: toggleFlag });
    ui.overlay = el('div', { class: 'overlay', hidden: true, onclick: event => {
      if (event.target === ui.overlay) closeList();
    } });

    root.appendChild(el('header', { class: 'exam-header' }, [
      el('span', { class: 'exam-title' }, [
        mock.title,
        isPractice() ? el('span', { class: 'mode-badge', text: '練習' }) : null
      ]),
      ui.progress,
      ui.score,
      ui.unanswered,
      ui.timer,
      el('button', {
        type: 'button',
        class: 'btn finish-btn',
        text: isPractice() ? '練習を終了' : '解答を終了',
        onclick: submit
      })
    ]));
    root.appendChild(ui.main);
    root.appendChild(el('footer', { class: 'exam-footer' }, [
      ui.prev,
      ui.flag,
      el('button', { type: 'button', class: 'btn', text: '問題一覧', onclick: openList }),
      ui.next
    ]));
    root.appendChild(ui.overlay);

    renderQuestion();
    timerId = setInterval(tick, 500);
    tick();
  }

  function tick() {
    if (!state || !ui.timer) return;
    if (isPractice()) {
      ui.timer.textContent = '経過 ' + formatElapsed(Date.now() - state.startedAt);
      return;
    }
    const ms = remainingMs();
    ui.timer.textContent = '残り ' + formatClock(ms);
    ui.timer.classList.toggle('warn', ms <= WARN_MS);
    if (ms <= 0) timeUp();
  }

  function timeUp() {
    stopTimer();
    // 入力を止めてから、確認なしで採点へ進む
    root.querySelectorAll('input, button').forEach(node => { node.disabled = true; });
    finish(true);
  }

  function currentIndex() {
    const idx = flat.findIndex(f => f.q.no === state.current);
    return idx < 0 ? 0 : idx;
  }

  function renderQuestion() {
    const item = flat[currentIndex()];
    const sec = item.sec;
    const q = item.q;

    if (sec.layout === 'single' || ui.sectionNo !== sec.no) {
      buildSection(sec, q);
      ui.sectionNo = sec.no;
      ui.main.scrollTop = 0;
      window.scrollTo(0, 0);
    } else {
      // 同じ大問の中では左ペインを作り直さず、スクロール位置を保つ
      R.setActive(ui.shared, q.no);
      ui.answer.textContent = '';
      ui.answer.appendChild(answerBlock(sec, q));
      ui.answer.scrollTop = 0;
      if (MOBILE_QUERY.matches) {
        ui.answer.scrollIntoView({ block: 'nearest' });
      }
    }
    updateStatus();
  }

  function sectionLead(sec) {
    return el('div', { class: 'section-lead' }, [
      el('span', { class: 'section-no', text: '問' + sec.no }),
      el('span', { class: 'lead-text', text: sec.lead })
    ]);
  }

  function sharedContent(sec, activeNo, idPrefix) {
    const shared = sec.shared || {};
    const nodes = [];
    if (shared.text) nodes.push(R.renderSharedText(shared.text, activeNo));
    if (shared.code) nodes.push(R.renderCode(shared.code, { marks: shared.marks, activeNo: activeNo }));
    if (shared.parts) nodes.push(R.renderParts(shared.parts, activeNo, idPrefix));
    return nodes;
  }

  function buildSection(sec, q) {
    ui.main.textContent = '';
    ui.main.className = 'exam-main layout-' + sec.layout;
    ui.shared = null;
    ui.answer = null;

    if (sec.layout === 'single') {
      ui.main.appendChild(sectionLead(sec));
      ui.answer = el('div', { class: 'single' }, answerBlock(sec, q));
      ui.main.appendChild(ui.answer);
      return;
    }

    ui.shared = el('div', { class: 'pane pane-shared' }, sharedContent(sec, q.no, 'part-'));
    ui.answer = el('div', { class: 'pane pane-answer' }, answerBlock(sec, q));
    const split = el('div', { class: 'split' + (sharedOpen ? '' : ' collapsed') }, [
      el('button', {
        type: 'button',
        class: 'btn pane-toggle',
        'aria-expanded': String(sharedOpen),
        text: sharedOpen ? '問題文を閉じる ▲' : '問題文を開く ▼',
        onclick: event => {
          sharedOpen = !sharedOpen;
          split.classList.toggle('collapsed', !sharedOpen);
          event.currentTarget.textContent = sharedOpen ? '問題文を閉じる ▲' : '問題文を開く ▼';
          event.currentTarget.setAttribute('aria-expanded', String(sharedOpen));
        }
      }),
      ui.shared,
      ui.answer
    ]);
    ui.main.appendChild(sectionLead(sec));
    ui.main.appendChild(split);
  }

  function answerBlock(sec, q) {
    const isSingle = sec.layout === 'single';
    const checked = isChecked(q.no);
    const children = [];
    if (isSingle) {
      children.push(el('div', { class: 'q-head' }, [
        el('span', { class: 'q-no', text: '(' + q.no + ')' }),
        q.text ? el('p', { class: 'q-text', text: q.text }) : null
      ]));
      if (q.code) children.push(R.renderCode(q.code));
    } else {
      children.push(el('h2', { class: 'q-no-title', text: '(' + q.no + ') の解答群' }));
      if (q.text) children.push(el('p', { class: 'q-text', text: q.text }));
      if (q.code) children.push(R.renderCode(q.code));
    }

    const mine = answerOf(q.no);
    const choices = R.renderChoices(q, mine, {
      name: 'choice',
      codeFont: !isSingle && sec.no !== 2,
      disabled: checked,
      onChange: index => selectAnswer(q.no, index)
    });
    if (checked) {
      choices.classList.add('checked');
      choices.querySelectorAll('.choice').forEach(label => {
        const i = Number(label.dataset.index);
        if (i === q.answer) label.classList.add('is-answer');
        if (i === mine && mine !== q.answer) label.classList.add('is-mine');
      });
    }
    children.push(choices);

    ui.checkBtn = null;
    if (isPractice()) {
      if (checked) {
        children.push(feedbackBlock(q, mine));
      } else {
        ui.checkBtn = el('button', {
          type: 'button',
          class: 'btn primary check-btn',
          text: '答え合わせ',
          disabled: typeof mine !== 'number',
          onclick: () => checkAnswer(q.no)
        });
        children.push(el('div', { class: 'check-row' }, [
          ui.checkBtn,
          el('span', { class: 'check-hint', text: '選択肢を選んでから押してください。答え合わせ後は変更できません。' })
        ]));
      }
    }
    return el('div', { class: 'question' }, children);
  }

  // 練習モード：答え合わせの結果（○×・正解・解説）
  function feedbackBlock(q, mine) {
    const correct = mine === q.answer;
    return el('div', { class: 'feedback ' + (correct ? 'correct' : 'wrong'), role: 'status' }, [
      el('div', { class: 'review-q-head' }, [
        el('span', { class: 'result-mark', text: correct ? '○' : '×' }),
        el('span', { class: 'status', text: correct ? '正解' : '不正解' })
      ]),
      el('p', { class: 'review-answers' }, [
        'あなたの答え：', el('strong', { text: typeof mine === 'number' ? R.KANA[mine] : '未回答' }),
        '　正解：', el('strong', { text: R.KANA[q.answer] })
      ]),
      el('div', { class: 'explanation' }, [
        el('div', { class: 'explanation-title', text: '解説' }),
        el('p', { text: q.explanation })
      ]),
      q.tags && q.tags.length
        ? el('div', { class: 'tags' }, q.tags.map(tag => el('span', { class: 'tag', text: tag })))
        : null
    ]);
  }

  function checkAnswer(no) {
    if (!isPractice() || typeof answerOf(no) !== 'number' || isChecked(no)) return;
    state.checked.push(no);
    saveState();
    const item = flat.find(f => f.q.no === no);
    ui.answer.textContent = '';
    ui.answer.appendChild(answerBlock(item.sec, item.q));
    updateStatus();
    const feedback = ui.answer.querySelector('.feedback');
    if (feedback) feedback.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }

  function selectAnswer(no, index) {
    if (isChecked(no)) return;
    state.answers[no] = index;
    saveState();
    ui.answer.querySelectorAll('.choice').forEach(label => {
      label.classList.toggle('selected', Number(label.dataset.index) === index);
    });
    if (ui.checkBtn) ui.checkBtn.disabled = false;
    updateStatus();
  }

  function updateStatus() {
    const idx = currentIndex();
    const no = flat[idx].q.no;
    const flagged = state.flags.indexOf(no) !== -1;
    ui.progress.textContent = (idx + 1) + ' / ' + TOTAL;
    ui.unanswered.textContent = '未回答 ' + unansweredCount(state.answers);
    if (ui.score) {
      ui.score.textContent = '正解 ' + checkedCorrectCount(state) + ' / 答え合わせ ' + state.checked.length;
    }
    ui.prev.disabled = idx === 0;
    ui.next.disabled = idx === TOTAL - 1;
    ui.flag.textContent = flagged ? '★ 見直し中' : '☆ 見直し';
    ui.flag.setAttribute('aria-pressed', String(flagged));
    ui.flag.classList.toggle('on', flagged);
  }

  function move(step) {
    const idx = currentIndex() + step;
    if (idx < 0 || idx >= TOTAL) return;
    goTo(flat[idx].q.no);
  }

  function goTo(no) {
    state.current = no;
    saveState();
    renderQuestion();
  }

  function toggleFlag() {
    const no = state.current;
    const pos = state.flags.indexOf(no);
    if (pos === -1) {
      state.flags.push(no);
    } else {
      state.flags.splice(pos, 1);
    }
    saveState();
    updateStatus();
  }

  // 問題一覧（回答済み・未回答・見直しを色分け。練習モードでは答え合わせの正誤も表示）
  function openList() {
    ui.overlay.textContent = '';
    const groups = mock.sections.map(sec => el('div', { class: 'list-group' }, [
      el('div', { class: 'list-sec', text: '問' + sec.no }),
      el('div', { class: 'list-items' }, sec.questions.map(q => {
        const flagged = state.flags.indexOf(q.no) !== -1;
        const answered = typeof answerOf(q.no) === 'number';
        const checked = isChecked(q.no);
        const correct = checked && answerOf(q.no) === q.answer;
        let cls = '';
        let status = '未回答';
        if (flagged) {
          cls = ' flagged';
          status = '見直し';
        } else if (checked) {
          cls = correct ? ' correct' : ' wrong';
          status = correct ? '正解' : '不正解';
        } else if (answered) {
          cls = ' answered';
          status = '回答済み';
        }
        return el('button', {
          type: 'button',
          class: 'list-item' + cls + (q.no === state.current ? ' current' : ''),
          'aria-label': '(' + q.no + ') ' + status,
          text: String(q.no),
          onclick: () => {
            closeList();
            goTo(q.no);
          }
        });
      }))
    ]));

    const legend = [
      el('span', { class: 'legend-item' }, [el('span', { class: 'swatch answered' }), isPractice() ? '回答済み（未確認）' : '回答済み']),
      el('span', { class: 'legend-item' }, [el('span', { class: 'swatch' }), '未回答']),
      el('span', { class: 'legend-item' }, [el('span', { class: 'swatch flagged' }), '見直し'])
    ];
    if (isPractice()) {
      legend.push(el('span', { class: 'legend-item' }, [el('span', { class: 'swatch correct' }), '正解']));
      legend.push(el('span', { class: 'legend-item' }, [el('span', { class: 'swatch wrong' }), '不正解']));
    }
    const summary = '未回答 ' + unansweredCount(state.answers) + '問 ／ 見直し ' + state.flags.length + '問' +
      (isPractice() ? ' ／ 正解 ' + checkedCorrectCount(state) + ' / 答え合わせ ' + state.checked.length + '問' : '');

    ui.overlay.appendChild(el('div', { class: 'list-panel', role: 'dialog', 'aria-modal': 'true', 'aria-label': '問題一覧' }, [
      el('div', { class: 'list-header' }, [
        el('h2', { text: '問題一覧' }),
        el('button', { type: 'button', class: 'btn', text: '閉じる', onclick: closeList })
      ]),
      el('div', { class: 'legend' }, legend),
      el('p', { class: 'list-summary', text: summary }),
      groups
    ]));
    ui.overlay.hidden = false;
    document.addEventListener('keydown', onListKey);
    const current = ui.overlay.querySelector('.list-item.current');
    if (current) current.focus();
  }

  function closeList() {
    if (!ui.overlay) return;
    ui.overlay.hidden = true;
    document.removeEventListener('keydown', onListKey);
  }

  function onListKey(event) {
    if (event.key === 'Escape') closeList();
  }

  function submit() {
    if (!isPractice() && remainingMs() <= 0) {
      timeUp();
      return;
    }
    const n = unansweredCount(state.answers);
    const action = isPractice() ? '練習を終了して結果を表示しますか？' : '解答を終了して採点しますか？';
    const message = n > 0 ? '未回答が ' + n + ' 問あります。\n' + action : action;
    if (window.confirm(message)) finish(false);
  }

  // ---------- 採点 ----------
  function grade(data, answers) {
    const rows = data.sections.map(sec => {
      const correct = sec.questions.filter(q => answers[q.no] === q.answer).length;
      return { no: sec.no, correct: correct, total: sec.questions.length };
    });
    const correct = rows.reduce((sum, r) => sum + r.correct, 0);
    const total = rows.reduce((sum, r) => sum + r.total, 0);
    return { rows: rows, correct: correct, total: total, passed: correct / total >= data.passRate };
  }

  // 採点して結果を保存し、途中データを消す
  function buildResult(m, st, byTimeUp) {
    const now = Date.now();
    const result = grade(mock, st.answers);
    result.mode = m;
    result.answers = st.answers;
    result.gradedAt = now;
    result.elapsedMs = m === 'exam' ? Math.min(now - st.startedAt, LIMIT_MS) : now - st.startedAt;
    result.timeUp = !!byTimeUp;
    result.view = 'result';
    save(MODES[m].resultKey, result);
    remove(MODES[m].stateKey);
    return result;
  }

  function finish(byTimeUp) {
    stopTimer();
    closeList();
    const result = buildResult(mode, state, byTimeUp);
    state = null;
    showResult(result);
  }

  function percent(correct, total) {
    return total ? Math.round((correct / total) * 1000) / 10 : 0;
  }

  // ---------- S-04 結果 ----------
  function showResult(result) {
    mode = modeOfResult(result);
    setScreen('result');
    result.view = 'result';
    save(MODES[mode].resultKey, result);

    const rate = percent(result.correct, result.total);
    const rows = result.rows.map(row => {
      const p = percent(row.correct, row.total);
      return el('tr', null, [
        el('th', { scope: 'row', text: '問' + row.no }),
        el('td', { class: 'num', text: row.correct + ' / ' + row.total }),
        el('td', null, el('div', { class: 'rate-cell' }, [
          el('span', { class: 'bar' }, el('span', { class: 'bar-fill', style: 'width:' + p + '%' })),
          el('span', { class: 'num', text: p + '%' })
        ]))
      ]);
    });

    root.appendChild(el('main', { class: 'page' }, el('div', { class: 'card' }, [
      el('h1', null, [
        mock.title + '　結果',
        isPractice() ? el('span', { class: 'mode-badge', text: '練習' }) : null
      ]),
      isPractice() ? el('p', { class: 'notice', text: '練習モードの結果です（時間制限なし）。本番の実力を測るには本番モードで受験してください。' }) : null,
      result.timeUp ? el('p', { class: 'notice', text: '時間切れのため、自動で採点しました。' }) : null,
      el('div', { class: 'verdict ' + (result.passed ? 'pass' : 'fail') }, [
        el('span', { class: 'verdict-mark', text: result.passed ? '合格' : '不合格' }),
        el('span', { class: 'verdict-note', text: '合格目安：得点率 ' + Math.round(mock.passRate * 100) + '%以上（' + PASS_COUNT + '問以上）' })
      ]),
      el('dl', { class: 'info' }, [
        el('dt', { text: '正答数' }), el('dd', { text: result.correct + ' / ' + result.total + '問' }),
        el('dt', { text: '得点率' }), el('dd', { text: rate + '%' }),
        el('dt', { text: isPractice() ? '経過時間' : '所要時間' }), el('dd', { text: formatDuration(result.elapsedMs) })
      ]),
      el('table', { class: 'table' }, [
        el('caption', { text: '大問ごとの正答率' }),
        el('thead', null, el('tr', null, [
          el('th', { scope: 'col', text: '大問' }),
          el('th', { scope: 'col', text: '正答数' }),
          el('th', { scope: 'col', text: '正答率' })
        ])),
        el('tbody', null, rows)
      ]),
      el('div', { class: 'actions' }, [
        el('button', { type: 'button', class: 'btn primary', text: '解説を見る', onclick: () => showReview(result) }),
        el('button', { type: 'button', class: 'btn', text: 'モード選択へ', onclick: showStart }),
        el('a', { class: 'btn link', href: INDEX_URL, text: '目次へ' })
      ])
    ])));
  }

  // ---------- S-05 解説 ----------
  function showReview(result) {
    mode = modeOfResult(result);
    setScreen('review');
    result.view = 'review';
    save(MODES[mode].resultKey, result);

    const answers = result.answers || {};
    const wrongCount = flat.filter(f => answers[f.q.no] !== f.q.answer).length;
    const list = el('div', { class: 'review-list' + (result.onlyWrong ? ' only-wrong' : '') });
    const empty = el('p', { class: 'review-empty', text: '間違えた問題はありません。' });

    mock.sections.forEach(sec => {
      const allCorrect = sec.questions.every(q => answers[q.no] === q.answer);
      const hasShared = sec.shared && (sec.shared.text || sec.shared.code || sec.shared.parts);
      list.appendChild(el('section', { class: 'review-sec' + (allCorrect ? ' all-correct' : '') }, [
        el('h2', { class: 'review-sec-title', text: '問' + sec.no }),
        el('p', { class: 'lead-text', text: sec.lead }),
        hasShared ? el('details', { class: 'review-shared' }, [
          el('summary', { text: sec.layout === 'spec' ? '説明・仕様・実行例・プログラムを表示' : '問題文・プログラムを表示' }),
          sharedContent(sec, null, 'rv' + sec.no + '-')
        ]) : null,
        sec.questions.map(q => reviewCard(sec, q, answers[q.no]))
      ]));
    });

    const filter = el('input', {
      type: 'checkbox',
      checked: !!result.onlyWrong,
      onchange: event => {
        result.onlyWrong = event.target.checked;
        save(MODES[mode].resultKey, result);
        list.classList.toggle('only-wrong', result.onlyWrong);
        empty.hidden = !(result.onlyWrong && wrongCount === 0);
      }
    });
    empty.hidden = !(result.onlyWrong && wrongCount === 0);

    root.appendChild(el('header', { class: 'review-header' }, [
      el('span', { class: 'exam-title' }, [
        mock.title + '　解説',
        isPractice() ? el('span', { class: 'mode-badge', text: '練習' }) : null
      ]),
      el('label', { class: 'filter' }, [filter, '間違えた問題だけ（' + wrongCount + '問）']),
      el('span', { class: 'review-actions' }, [
        el('button', { type: 'button', class: 'btn', text: '結果に戻る', onclick: () => showResult(result) }),
        el('a', { class: 'btn link', href: INDEX_URL, text: '目次へ' })
      ])
    ]));
    root.appendChild(el('main', { class: 'page review-page' }, [empty, list]));
  }

  function reviewCard(sec, q, mine) {
    const answered = typeof mine === 'number';
    const correct = mine === q.answer;
    const status = correct ? '正解' : (answered ? '不正解' : '未回答');

    const choices = el('ul', { class: 'review-choices' + (sec.no >= 3 && sec.layout !== 'single' ? ' code-font' : '') },
      q.choices.map((choice, i) => {
        const tags = [];
        if (i === q.answer) tags.push(el('span', { class: 'tag-answer', text: '○ 正解' }));
        if (i === mine && !correct) tags.push(el('span', { class: 'tag-mine', text: '× あなたの答え' }));
        return el('li', {
          class: (i === q.answer ? 'is-answer' : '') + (i === mine && !correct ? ' is-mine' : '')
        }, [
          el('span', { class: 'kana', text: R.KANA[i] }),
          el('span', { class: 'choice-text', text: choice }),
          tags
        ]);
      }));

    return el('article', { class: 'review-q ' + (correct ? 'correct' : 'wrong') }, [
      el('div', { class: 'review-q-head' }, [
        el('span', { class: 'result-mark', text: correct ? '○' : '×' }),
        el('span', { class: 'q-no', text: '(' + q.no + ')' }),
        el('span', { class: 'status', text: status })
      ]),
      q.text ? el('p', { class: 'q-text', text: q.text }) : null,
      q.code ? R.renderCode(q.code) : null,
      choices,
      el('p', { class: 'review-answers' }, [
        'あなたの答え：', el('strong', { text: answered ? R.KANA[mine] : '未回答' }),
        '　正解：', el('strong', { text: R.KANA[q.answer] })
      ]),
      el('div', { class: 'explanation' }, [
        el('div', { class: 'explanation-title', text: '解説' }),
        el('p', { text: q.explanation })
      ]),
      q.tags && q.tags.length
        ? el('div', { class: 'tags' }, q.tags.map(tag => el('span', { class: 'tag', text: tag })))
        : null
    ]);
  }

  // スマホのスリープ復帰やタブ切替のあとは、すぐに残り時間を計算し直す
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && timerId !== null) tick();
  });

  // 「戻る」でキャッシュから復元されたときは、保存データから表示し直す
  window.addEventListener('pageshow', event => {
    if (event.persisted) location.reload();
  });

  init();
})();
