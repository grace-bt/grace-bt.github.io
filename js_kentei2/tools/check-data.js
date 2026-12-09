// 問題データの検査スクリプト（Node.js で実行。ホスティングへのアップロードは不要）
//   使い方：node js_kentei2/tools/check-data.js
// 1. 構成の検査：34問・大問の問数 6/5/6/7/5/5・小問番号 1〜34・answer の範囲・11分野の tags
// 2. 正解の検証：問3・問4・問5のコードを実行し、出力が正解の選択肢と一致するか
//                問6は穴埋めに正解を入れて実行し、実行例①〜③どおりに動くか
//                （誤答の選択肢を入れたときに実行例と食い違うかも確かめる）
'use strict';

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { spawnSync } = require('child_process');

const DATA_DIR = path.join(__dirname, '..', 'data');
const EXPECTED_COUNTS = [6, 5, 6, 7, 5, 5];
const FIELDS = ['JavaScriptの基礎', '変数とスコープ', '演算子', '制御構文', 'オブジェクトの基礎',
  '関数', '配列操作', '非同期処理の基礎', '組み込みオブジェクト'];

let errors = 0;
let warnings = 0;
const fail = (msg) => { errors++; console.log('  NG  ' + msg); };
const warn = (msg) => { warnings++; console.log('  注意 ' + msg); };

function loadMock(file) {
  const sandbox = { window: {} };
  vm.runInNewContext(fs.readFileSync(file, 'utf8'), sandbox, { filename: file });
  return sandbox.window.MOCK_DATA;
}

// 別プロセスで実行して console.log の出力行を集める（無限ループ対策に時間制限つき）
function runCode(code) {
  const harness = `
const util = require('util');
const __lines = [];
const console = { log: (...a) => __lines.push(util.format(...a)) };
process.on('exit', () => process.stdout.write(JSON.stringify(__lines)));
(function () {
${code}
})();`;
  const r = spawnSync(process.execPath, ['-'], { input: harness, encoding: 'utf8', timeout: 5000, env: { ...process.env, TZ: 'Asia/Tokyo' } });
  if (r.status !== 0) return { error: (r.stderr || 'timeout').split('\n').slice(0, 6).join('\n') };
  return { lines: JSON.parse(r.stdout) };
}

// 問6：readline を差し替え、実行例の行を順に照合しながら動かす
function runSpec(program, transcript) {
  const harness = `
const util = require('util');
const expected = ${JSON.stringify(transcript.split('\n'))};
let p = 0;
const bad = (m) => { process.stdout.write('NG:' + m); process.exit(1); };
const rl = {
  question(q, cb) {
    const line = expected[p++];
    if (line === undefined || !line.startsWith(q)) bad('入力待ちの表示が違う: ' + JSON.stringify(q) + ' / 実行例: ' + JSON.stringify(line));
    setTimeout(() => cb(line.slice(q.length)), 0);
  },
  close() {
    if (p !== expected.length) bad('実行例の途中で終了した（' + p + '行目）');
    process.stdout.write('OK');
    process.exit(0);
  }
};
const fakeRequire = (name) => name === 'readline' ? { createInterface: () => rl } : bad('require ' + name);
const fakeConsole = { log: (...a) => {
  const s = util.format(...a);
  const line = expected[p++];
  if (s !== line) bad('出力が違う: ' + JSON.stringify(s) + ' / 実行例: ' + JSON.stringify(line));
} };
(function (require, console) {
${program}
})(fakeRequire, fakeConsole);`;
  const r = spawnSync(process.execPath, ['-'], { input: harness, encoding: 'utf8', timeout: 3000 });
  if (r.stdout === 'OK') return { ok: true };
  return { ok: false, message: r.stdout || (r.error ? 'タイムアウト（無限ループ）' : (r.stderr || '').split('\n').slice(0, 4).join(' ')) };
}

function checkStructure(mock) {
  if (mock.sections.length !== 6) fail('大問の数が ' + mock.sections.length);
  const nos = [];
  const tags = new Set();
  mock.sections.forEach((sec, i) => {
    if (sec.no !== i + 1) fail('大問番号が順番どおりでない: 問' + sec.no);
    if (sec.questions.length !== EXPECTED_COUNTS[i]) fail(`問${sec.no} の問数が ${sec.questions.length}（期待 ${EXPECTED_COUNTS[i]}）`);
    const layout = { 1: 'single', 2: 'split', 3: 'split', 4: 'single', 5: 'split', 6: 'spec' }[sec.no];
    if (sec.layout !== layout) fail(`問${sec.no} の layout が ${sec.layout}`);
    sec.questions.forEach(q => {
      nos.push(q.no);
      const n = sec.no === 1 ? 2 : 4;
      if (!Array.isArray(q.choices) || q.choices.length !== n) fail(`(${q.no}) 選択肢の数が ${q.choices && q.choices.length}`);
      if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= q.choices.length) fail(`(${q.no}) answer が範囲外: ${q.answer}`);
      if (new Set(q.choices).size !== q.choices.length) fail(`(${q.no}) 同じ選択肢がある`);
      if (!q.explanation) fail(`(${q.no}) 解説がない`);
      if (!q.tags || !q.tags.length) fail(`(${q.no}) tags がない`);
      (q.tags || []).forEach(t => {
        if (!FIELDS.includes(t)) fail(`(${q.no}) 不明な分野タグ: ${t}`);
        tags.add(t);
      });
    });
    // 穴埋め・行末の印が小問と対応しているか
    const shared = sec.shared || {};
    const sharedSrc = [shared.text, shared.code].concat((shared.parts || []).map(p => p.code || p.body)).join('\n');
    if (sec.no === 2 || sec.no === 6) {
      sec.questions.forEach(q => {
        const count = sharedSrc.split('[[' + q.no + ']]').length - 1;
        if (count !== 1) fail(`問${sec.no} の [[${q.no}]] が ${count} 個`);
      });
    }
    if (sec.no === 3 || sec.no === 5) {
      const marks = (shared.marks || []).map(m => m.label);
      const want = sec.questions.map(q => '(' + q.no + ')');
      if (marks.join() !== want.join()) fail(`問${sec.no} の marks が小問と一致しない: ${marks.join()}`);
      const lines = shared.code.split('\n');
      (shared.marks || []).forEach(m => {
        if (!/console\.log/.test(lines[m.line - 1] || '')) fail(`問${sec.no} の印 ${m.label} の行（${m.line}行目）が console.log ではない`);
      });
    }
  });
  const sorted = nos.slice().sort((a, b) => a - b);
  if (sorted.length !== 34 || sorted.some((n, i) => n !== i + 1)) fail('小問番号が 1〜34 になっていない: ' + nos.join(','));
  if (new Set(nos).size !== nos.length) fail('小問番号が重複している');
  FIELDS.forEach(f => { if (!tags.has(f)) fail('分野がない: ' + f); });
}

// 出力と選択肢を比べる。正解だけが一致し、誤答は一致しないこと
function compareChoices(q, actual, toText) {
  const matched = q.choices.map((c, i) => i).filter(i => toText(q.choices[i]) === actual);
  if (!matched.includes(q.answer)) {
    fail(`(${q.no}) 実行結果 ${JSON.stringify(actual)} が正解 ${JSON.stringify(q.choices[q.answer])} と一致しない`);
  } else if (matched.length > 1) {
    fail(`(${q.no}) 実行結果に一致する選択肢が複数ある`);
  }
}

function checkCode(mock) {
  mock.sections.forEach(sec => {
    if (sec.no === 3 || sec.no === 5) {
      const r = runCode(sec.shared.code);
      if (r.error) return fail(`問${sec.no} の実行でエラー: ${r.error}`);
      if (r.lines.length !== sec.questions.length) fail(`問${sec.no} の出力行数が ${r.lines.length}`);
      sec.questions.forEach((q, i) => compareChoices(q, r.lines[i], c => c));
    }
    if (sec.no === 4) {
      sec.questions.forEach(q => {
        const r = runCode(q.code);
        if (r.error) return fail(`(${q.no}) 実行でエラー: ${r.error}`);
        const out = r.lines.join('\n');
        compareChoices(q, out, c => {
          const m = c.match(/^「([\s\S]*)」が表示される。$/);
          return m ? m[1] : null;
        });
      });
    }
    if (sec.no === 6) {
      const parts = sec.shared.parts;
      const program = parts.find(p => p.code).code;
      const examples = parts.filter(p => /^ex/.test(p.id));
      const fill = (choiceOf) => program.replace(/\[\[(\d+)\]\]/g, (_, n) => {
        const q = sec.questions.find(x => x.no === Number(n));
        return q.choices[choiceOf(q)];
      });
      const correct = fill(q => q.answer);
      examples.forEach(ex => {
        const r = runSpec(correct, ex.body);
        if (!r.ok) fail(`問6 ${ex.title}：正解を入れたプログラムが実行例どおりに動かない — ${r.message}`);
      });
      // 誤答を1つだけ入れたとき、どれかの実行例と食い違うこと（正解が1つに決まること）
      sec.questions.forEach(q => {
        q.choices.forEach((c, i) => {
          if (i === q.answer) return;
          const variant = fill(x => (x.no === q.no ? i : x.answer));
          const allPass = examples.every(ex => runSpec(variant, ex.body).ok);
          if (allPass) warn(`(${q.no}) 誤答「${c}」でも実行例①〜③がすべて通る（実行例だけでは区別できない）`);
        });
      });
    }
  });
}

const files = fs.readdirSync(DATA_DIR).filter(f => /^mock\d+\.js$/.test(f)).sort();
files.forEach(file => {
  console.log(`■ ${file}`);
  const before = errors;
  const mock = loadMock(path.join(DATA_DIR, file));
  checkStructure(mock);
  checkCode(mock);
  if (errors === before) console.log('  OK  構成・正解の検証をすべて通過');
});
console.log(`\n結果：エラー ${errors} 件、注意 ${warnings} 件`);
process.exit(errors ? 1 : 0);
