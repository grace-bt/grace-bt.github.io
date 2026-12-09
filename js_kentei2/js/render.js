// 問題・コード・選択肢の描画
// データの文字列はすべて textContent で入れる（innerHTML は使わない）。
(function () {
  'use strict';

  const KANA = ['ア', 'イ', 'ウ', 'エ'];

  // 要素を作る小さなヘルパー
  //   props: class / text / dataset / on〜（イベント） / 真偽値はプロパティ / それ以外は属性
  function el(tag, props, children) {
    const node = document.createElement(tag);
    if (props) {
      Object.keys(props).forEach(key => {
        const value = props[key];
        if (value === null || value === undefined) return;
        if (key === 'class') {
          node.className = value;
        } else if (key === 'text') {
          node.textContent = value;
        } else if (key === 'dataset') {
          Object.assign(node.dataset, value);
        } else if (key.startsWith('on') && typeof value === 'function') {
          node.addEventListener(key.slice(2), value);
        } else if (typeof value === 'boolean') {
          node[key] = value;
        } else {
          node.setAttribute(key, value);
        }
      });
    }
    append(node, children);
    return node;
  }

  function append(node, children) {
    if (children === null || children === undefined || children === false) return;
    if (Array.isArray(children)) {
      children.forEach(child => append(node, child));
    } else if (children instanceof Node) {
      node.appendChild(children);
    } else {
      node.appendChild(document.createTextNode(String(children)));
    }
  }

  // 文字列中の [[30]] を枠付きの「(30)」に置き換えたノード列を返す
  function withBlanks(str, activeNo) {
    const pieces = String(str).split(/\[\[(\d+)\]\]/);
    const nodes = [];
    pieces.forEach((piece, i) => {
      if (i % 2 === 0) {
        if (piece) nodes.push(document.createTextNode(piece));
      } else {
        const no = Number(piece);
        nodes.push(el('span', {
          class: 'blank' + (no === activeNo ? ' active' : ''),
          dataset: { no: String(no) },
          text: '(' + no + ')'
        }));
      }
    });
    return nodes;
  }

  function markNo(mark) {
    if (typeof mark.no === 'number') return mark.no;
    return Number(String(mark.label).replace(/\D/g, ''));
  }

  // 行番号付きのコード。1行＝<li>1つ、行番号は CSS のカウンターで付ける
  function renderCode(code, opts) {
    const options = opts || {};
    const marksByLine = {};
    (options.marks || []).forEach(mark => {
      (marksByLine[mark.line] = marksByLine[mark.line] || []).push(mark);
    });

    const ol = el('ol', { class: 'code' });
    String(code).split('\n').forEach((line, i) => {
      const li = el('li', null, el('span', { class: 'code-text' }, withBlanks(line, options.activeNo)));
      (marksByLine[i + 1] || []).forEach(mark => {
        const no = markNo(mark);
        li.appendChild(el('span', {
          class: 'mark' + (no === options.activeNo ? ' active' : ''),
          dataset: { no: String(no) },
          text: '…' + mark.label
        }));
      });
      ol.appendChild(li);
    });
    return el('div', { class: 'code-block' }, ol);
  }

  // 問2のような共通の説明文（[[7]] は穴埋めの枠）
  function renderSharedText(text, activeNo) {
    return el('div', { class: 'shared-text' }, withBlanks(text, activeNo));
  }

  function scrollToId(id) {
    const target = document.getElementById(id);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  // 問6の節（目次・説明・仕様・実行例・プログラム）
  function renderParts(parts, activeNo, idPrefix) {
    const prefix = idPrefix || 'part-';
    const tocId = prefix + 'toc';

    const toc = el('nav', { class: 'toc', id: tocId, 'aria-label': '目次' }, [
      el('div', { class: 'toc-title', text: '目次' }),
      el('ul', null, parts.map(part => el('li', null, el('a', {
        href: '#' + prefix + part.id,
        text: part.title,
        onclick: event => {
          event.preventDefault();
          scrollToId(prefix + part.id);
        }
      }))))
    ]);

    const sections = parts.map(part => {
      const isExample = /^ex/.test(part.id) || /^実行例/.test(part.title);
      let body;
      if (part.code) {
        body = renderCode(part.code, { activeNo: activeNo, marks: part.marks });
      } else {
        body = el('div', { class: 'part-body' + (isExample ? ' example' : '') }, withBlanks(part.body || '', activeNo));
      }
      return el('section', { class: 'part', id: prefix + part.id }, [
        el('h3', { class: 'part-title', text: part.title }),
        body,
        el('a', {
          class: 'back-toc',
          href: '#' + tocId,
          text: '▲目次に戻る',
          onclick: event => {
            event.preventDefault();
            scrollToId(tocId);
          }
        })
      ]);
    });

    return el('div', { class: 'parts' }, [toc].concat(sections));
  }

  // 解答群（ラジオボタン）。行全体がクリック・タップできる
  function renderChoices(question, selected, opts) {
    const options = opts || {};
    return el('div', {
      class: 'choices' + (options.codeFont ? ' code-font' : ''),
      role: 'radiogroup',
      'aria-label': '(' + question.no + ') の解答群'
    }, question.choices.map((choice, i) => el('label', {
      class: 'choice' + (selected === i ? ' selected' : ''),
      dataset: { index: String(i) }
    }, [
      el('input', {
        type: 'radio',
        name: options.name || 'choice-' + question.no,
        value: String(i),
        checked: selected === i,
        disabled: !!options.disabled,
        onchange: () => options.onChange && options.onChange(i)
      }),
      el('span', { class: 'kana', text: KANA[i] }),
      el('span', { class: 'choice-text', text: choice })
    ])));
  }

  // 選択中の小問の枠・印を強調する（左ペインを作り直さずに済ませる）
  function setActive(container, activeNo) {
    if (!container) return;
    container.querySelectorAll('.blank, .mark').forEach(node => {
      node.classList.toggle('active', Number(node.dataset.no) === activeNo);
    });
  }

  window.ExamRender = {
    KANA: KANA,
    el: el,
    renderCode: renderCode,
    renderSharedText: renderSharedText,
    renderParts: renderParts,
    renderChoices: renderChoices,
    setActive: setActive
  };
})();
