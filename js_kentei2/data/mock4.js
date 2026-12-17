// 模擬試験 第4回（オリジナル問題）
// 形式は設計書の「問題データ設計」に準拠。answer は 0 始まり（0=ア, 1=イ, 2=ウ, 3=エ）
window.MOCK_DATA = {
  id: 4,
  title: '模擬試験 第4回',
  timeLimitMin: 60,
  passRate: 0.6,
  sections: [
    {
      no: 1,
      layout: 'single',
      lead: 'JavaScript の特徴に関する次の記述の正誤を、解答群の中から選べ。',
      questions: [
        {
          no: 1,
          text: '"use strict" は単なる文字列式として書かれているため、厳格モードに対応していない古い実行環境では、エラーにならず無視される。',
          choices: ['正しい', '誤り'],
          answer: 0,
          explanation: '"use strict" は文字列だけの文なので、対応していない環境では何も起こらず読み飛ばされる。対応している環境では厳格モードが有効になる。',
          tags: ['JavaScriptの基礎']
        },
        {
          no: 2,
          text: 'let で宣言した変数を、宣言より前の行で参照すると、値は undefined になる。',
          choices: ['正しい', '誤り'],
          answer: 1,
          explanation: 'let や const は宣言より前の行で参照すると ReferenceError になる。宣言前に参照して undefined になるのは var の場合である。',
          tags: ['変数とスコープ']
        },
        {
          no: 3,
          text: '\'10\' - 3 のように、数値以外の文字列と数値を - 演算子で計算すると、文字列が数値に変換されて 7 になる。',
          choices: ['正しい', '誤り'],
          answer: 0,
          explanation: '- 演算子は数値の計算にしか使えないため、文字列 \'10\' は数値 10 に変換される。+ 演算子は文字列があると連結になるので、\'10\' + 3 は \'103\' になる。',
          tags: ['演算子']
        },
        {
          no: 4,
          text: '配列の push メソッドは、要素を追加したあとの配列の要素数（length）を返す。',
          choices: ['正しい', '誤り'],
          answer: 0,
          explanation: 'push は元の配列に要素を追加し、追加後の length を戻り値として返す。新しい配列を返すわけではない。',
          tags: ['配列操作']
        },
        {
          no: 5,
          text: 'for (const x of arr) { } の x には、配列 arr の要素のインデックス（0, 1, 2, …）が順に入る。',
          choices: ['正しい', '誤り'],
          answer: 1,
          explanation: 'for...of では要素の値が順に取り出される。インデックスを順に取り出したい場合は、for...in（キーが文字列で入る）や通常の for 文を使う。',
          tags: ['制御構文']
        },
        {
          no: 6,
          text: 'setTimeout(fn, 0) で登録した関数 fn は、setTimeout を呼び出した行の直後に、すぐ実行される。',
          choices: ['正しい', '誤り'],
          answer: 1,
          explanation: '待ち時間が 0 ミリ秒でも、登録した関数は実行中の同期処理がすべて終わってから呼び出される。',
          tags: ['非同期処理の基礎']
        }
      ]
    },
    {
      no: 2,
      layout: 'split',
      lead: '次の記述は JavaScript の関数や組み込みオブジェクトについて説明したものである。[  ] に入れる適切な字句を、解答群の中から選べ。',
      shared: {
        text: `1. user?.address?.city のように ?. を使い、途中の値が null や undefined のときにエラーにせず undefined を返す構文を [[7]] という。
2. Date オブジェクトの getTime() メソッドは、[[8]] 0時0分0秒からの経過時間をミリ秒で返す。
3. 変数に代入されている値が配列かどうかを調べるには、[[9]] を使う。
4. 関数が、自分が定義されたときの外側の変数を、外側の関数が終了したあとも参照し続けられる仕組みを [[10]] という。
5. 複数の Promise がすべて成功するまで待ち、結果を配列にまとめて返すメソッドは Promise.[[11]] である。`
      },
      questions: [
        {
          no: 7,
          choices: ['Null合体演算子', 'オプショナルチェーン', '論理積演算子', '三項演算子'],
          answer: 1,
          explanation: '?. はオプショナルチェーン。途中が null や undefined なら、その先を評価せずに undefined を返す。Null合体演算子 ?? は、左辺が null / undefined のときに右辺の値を使う演算子。',
          tags: ['オブジェクトの基礎', '演算子']
        },
        {
          no: 8,
          choices: ['1970年1月1日', '2000年1月1日', '1900年1月1日', '1969年12月31日'],
          answer: 0,
          explanation: 'getTime() は 1970年1月1日 0時0分0秒（UTC）を基準にした経過ミリ秒を返す。この基準をエポックという。',
          tags: ['組み込みオブジェクト']
        },
        {
          no: 9,
          choices: ['typeof 演算子', 'Array.isArray()', 'Array.from()', 'Array.of()'],
          answer: 1,
          explanation: 'Array.isArray(値) は、配列のときに true を返す。typeof [] は \'object\' になり、配列かどうかは区別できない。Array.from() と Array.of() は配列を作るメソッド。',
          tags: ['配列操作', '組み込みオブジェクト']
        },
        {
          no: 10,
          choices: ['コールバック', 'ジェネレータ', 'ホイスティング', 'クロージャ'],
          answer: 3,
          explanation: '関数とその関数が定義された場所の変数の組み合わせをクロージャという。カウンターのように、外から直接触れない状態を保持するのに使える。',
          tags: ['関数', '変数とスコープ']
        },
        {
          no: 11,
          choices: ['race', 'any', 'all', 'resolve'],
          answer: 2,
          explanation: 'Promise.all は、すべてが成功したときに結果の配列で成功し、1つでも失敗すると失敗する。race は最初に完了したもの、any は最初に成功したものを返す。',
          tags: ['非同期処理の基礎']
        }
      ]
    },
    {
      no: 3,
      layout: 'split',
      lead: '次のプログラムを実行したとき、console.log によって出力される値を、解答群の中から選べ。',
      shared: {
        code: `const word = 'JavaScript';
console.log(word.length);
console.log(word.slice(-6, -3));
console.log(word.replace('a', '_').indexOf('a'));
console.log(word.split('a').length);
console.log(parseInt('42px') + Number(''));
console.log(Math.round(-2.5) + Math.trunc(-2.5));`,
        marks: [
          {
            line: 2,
            label: '(12)'
          },
          {
            line: 3,
            label: '(13)'
          },
          {
            line: 4,
            label: '(14)'
          },
          {
            line: 5,
            label: '(15)'
          },
          {
            line: 6,
            label: '(16)'
          },
          {
            line: 7,
            label: '(17)'
          }
        ]
      },
      questions: [
        {
          no: 12,
          choices: ['10', '11', '9', 'JavaScript'],
          answer: 0,
          explanation: 'length は文字数を返す。J-a-v-a-S-c-r-i-p-t の10文字。インデックスの最大は 9 になるので、最後の文字の位置と取り違えないこと。',
          tags: ['組み込みオブジェクト']
        },
        {
          no: 13,
          choices: ['cri', 'Scr', 'Scri', 'ipt'],
          answer: 1,
          explanation: 'slice に負の数を指定すると、末尾から数えた位置になる。-6 は先頭から4番目の S、-3 は i（その手前まで）なので、S・c・r の3文字が取り出される。',
          tags: ['組み込みオブジェクト']
        },
        {
          no: 14,
          choices: ['1', '3', '2', '-1'],
          answer: 1,
          explanation: 'replace に文字列を渡すと、最初に見つかった1か所だけが置き換わり、\'J_vaScript\' になる。そのあと indexOf(\'a\') で最初に見つかる a は、インデックス 3。',
          tags: ['組み込みオブジェクト']
        },
        {
          no: 15,
          choices: ['2', '4', '3', '10'],
          answer: 2,
          explanation: 'split(\'a\') は a を区切りにして [\'J\', \'v\', \'Script\'] の配列を作る。区切りの数より1つ多い3要素になる。',
          tags: ['組み込みオブジェクト', '配列操作']
        },
        {
          no: 16,
          choices: ['NaN', '42px0', '0', '42'],
          answer: 3,
          explanation: 'parseInt は先頭から読み取れる整数部分だけを取り出すので 42。Number(\'\') は空文字列を 0 に変換する。42 + 0 = 42。Number(\'42px\') なら NaN になる。',
          tags: ['組み込みオブジェクト', '演算子']
        },
        {
          no: 17,
          choices: ['-5', '-4', '-3', '-2'],
          answer: 1,
          explanation: 'Math.round(-2.5) は 0.5 のとき大きいほう（正の無限大方向）へ丸めるので -2。Math.trunc は小数部分を切り捨てて -2。合計は -4。',
          tags: ['組み込みオブジェクト']
        }
      ]
    },
    {
      no: 4,
      layout: 'single',
      lead: '次のプログラムについて、設問に答えよ。',
      questions: [
        {
          no: 18,
          text: '次のプログラムを実行した結果として、正しいものはどれか。',
          code: `const values = [0, '', 'false', [], null];
let count = 0;
for (const v of values) {
    if (v) {
        count++;
    }
}
console.log(count);`,
          choices: ['「1」が表示される。', '「3」が表示される。', '「2」が表示される。', '「5」が表示される。'],
          answer: 2,
          explanation: 'if の条件では、0、空文字列、null などは false として、それ以外は true として扱われる。文字列 \'false\' と空の配列 [] は true と扱われるため、count は 2。',
          tags: ['演算子', '制御構文']
        },
        {
          no: 19,
          text: '次のプログラムを実行した結果として、正しいものはどれか。',
          code: `const counter = {
    count: 0,
    inc() {
        this.count++;
        return this;
    }
};
counter.inc().inc().inc();
console.log(counter.count);`,
          choices: ['「undefined」が表示される。', '「0」が表示される。', '「1」が表示される。', '「3」が表示される。'],
          answer: 3,
          explanation: 'メソッドの中の this は、そのメソッドを呼び出したオブジェクト（counter）を指す。inc が this を返すので、続けて inc() を呼び出せ、count は3回増える。',
          tags: ['オブジェクトの基礎', '関数']
        },
        {
          no: 20,
          text: '次のプログラムを実行した結果として、正しいものはどれか。',
          code: `const log = [];
function f() {
    try {
        log.push('T');
        return 'R';
    } finally {
        log.push('F');
    }
}
log.push(f());
console.log(log.join(''));`,
          choices: ['「TRF」が表示される。', '「TFR」が表示される。', '「TR」が表示される。', '「FTR」が表示される。'],
          answer: 1,
          explanation: 'try の中で return が実行されても、関数を抜ける前に finally の処理が必ず実行される。T、F の順に追加され、そのあと f() の戻り値 R が追加される。',
          tags: ['制御構文', '関数']
        },
        {
          no: 21,
          text: '次のプログラムを実行した結果として、正しいものはどれか。',
          code: `const base = { a: 1, b: { c: 2 } };
const copy = { ...base };
copy.a = 10;
copy.b.c = 20;
console.log(base.a, base.b.c);`,
          choices: ['「10 20」が表示される。', '「10 2」が表示される。', '「1 2」が表示される。', '「1 20」が表示される。'],
          answer: 3,
          explanation: 'スプレッド構文によるコピーは浅いコピーで、第1階層の値だけが複製される。a は別の値になるが、b は同じオブジェクトを共有するため、copy.b.c の変更が base にも及ぶ。',
          tags: ['オブジェクトの基礎']
        },
        {
          no: 22,
          text: '次のプログラムを実行した結果として、正しいものはどれか。',
          code: `const arr = [1, 2, 3, 4, 5];
const removed = arr.splice(1, 2, 'x');
console.log(arr.join(''), removed.join(''));`,
          choices: ['「1x345 23」が表示される。', '「1x23 45」が表示される。', '「1x45 23」が表示される。', '「145 23」が表示される。'],
          answer: 2,
          explanation: 'splice(1, 2, \'x\') は、インデックス 1 から2個（2 と 3）を取り除き、その場所に \'x\' を挿入する。元の配列は [1, \'x\', 4, 5] になり、戻り値は取り除いた要素の配列 [2, 3]。',
          tags: ['配列操作']
        },
        {
          no: 23,
          text: '次のプログラムを実行した結果として、正しいものはどれか。',
          code: `const log = [];
setTimeout(() => log.push('T'), 0);
(async () => {
    log.push('A');
    await null;
    log.push('B');
})();
log.push('C');
setTimeout(() => console.log(log.join('')), 10);`,
          choices: ['「ABCT」が表示される。', '「ACTB」が表示される。', '「ATCB」が表示される。', '「ACBT」が表示される。'],
          answer: 3,
          explanation: 'async 関数は await に達するまで同期的に実行されるので、A、C の順に追加される。await 以降は Promise の後続処理として、setTimeout のコールバックより先に実行されるため B、最後に T となる。',
          tags: ['非同期処理の基礎']
        },
        {
          no: 24,
          text: '次のプログラムを実行した結果として、正しいものはどれか。',
          code: `const last = new Date(2028, 2, 0);
console.log(last.getMonth() + 1, last.getDate());`,
          choices: ['「2 29」が表示される。', '「3 0」が表示される。', '「2 28」が表示される。', '「3 31」が表示される。'],
          answer: 0,
          explanation: '月は 0 始まりなので 2 は3月。日に 0 を指定すると前の月の末日になり、2028年2月29日（うるう年）になる。表示は getMonth() + 1 で 2月。',
          tags: ['組み込みオブジェクト']
        }
      ]
    },
    {
      no: 5,
      layout: 'split',
      lead: '次のプログラムを実行したとき、console.log によって出力される値を、解答群の中から選べ。',
      shared: {
        code: `const inventory = {
    apple: { price: 120, qty: 3 },
    melon: { price: 800, qty: 0 },
    grape: { price: 450, qty: 2 }
};

const names = Object.keys(inventory);
console.log(names.join('/'));

const total = Object.values(inventory).reduce((sum, { price, qty }) => sum + price * qty, 0);
console.log(total);

const available = Object.entries(inventory).filter(([, item]) => item.qty > 0).map(([name]) => name);
console.log(available);

function makeDiscount(rate) {
    return price => Math.floor(price * (1 - rate));
}
const half = makeDiscount(0.5);
console.log(half(inventory.grape.price), half(inventory.apple.price + 1));

const { melon: { price: melonPrice }, kiwi = { qty: 0 } } = inventory;
console.log(melonPrice, kiwi.qty);`,
        marks: [
          {
            line: 8,
            label: '(25)'
          },
          {
            line: 11,
            label: '(26)'
          },
          {
            line: 14,
            label: '(27)'
          },
          {
            line: 20,
            label: '(28)'
          },
          {
            line: 23,
            label: '(29)'
          }
        ]
      },
      questions: [
        {
          no: 25,
          choices: ['apple,melon,grape', 'apple/grape/melon', 'apple/melon/grape', '3'],
          answer: 2,
          explanation: 'Object.keys はキーを配列で返す。キーは定義した順に並ぶので [apple, melon, grape]。join(\'/\') で / でつないだ文字列になる。',
          tags: ['オブジェクトの基礎', '配列操作']
        },
        {
          no: 26,
          choices: ['1370', '1260', '1710', '900'],
          answer: 1,
          explanation: '各商品の 価格 × 数量 を reduce で合計する。120 × 3 + 800 × 0 + 450 × 2 = 360 + 0 + 900 = 1260。引数で { price, qty } と分割代入している。',
          tags: ['オブジェクトの基礎', '配列操作']
        },
        {
          no: 27,
          choices: ['[ \'melon\' ]', '[ \'apple\', \'melon\', \'grape\' ]', '[ 3, 2 ]', '[ \'apple\', \'grape\' ]'],
          answer: 3,
          explanation: 'Object.entries は [キー, 値] の配列を返す。qty が 0 より大きい apple と grape だけを filter で残し、map でキー（名前）だけを取り出す。',
          tags: ['配列操作', 'オブジェクトの基礎']
        },
        {
          no: 28,
          choices: ['225 61', '225 60', '450 121', '225 60.5'],
          answer: 1,
          explanation: 'makeDiscount(0.5) は、価格を半分にして小数点以下を切り捨てる関数を返す。450 の半分は 225、121 の半分 60.5 は切り捨てて 60。',
          tags: ['関数', '組み込みオブジェクト']
        },
        {
          no: 29,
          choices: ['800 undefined', 'undefined 0', '800 3', '800 0'],
          answer: 3,
          explanation: '入れ子のオブジェクトも分割代入で取り出せる。melon の price を melonPrice に取り出す。inventory には kiwi がないので、既定値 { qty: 0 } が使われ、kiwi.qty は 0。',
          tags: ['オブジェクトの基礎', '変数とスコープ']
        }
      ]
    },
    {
      no: 6,
      layout: 'spec',
      lead: '次のプログラムの説明と仕様を読み、プログラム中の [  ] に入れる適切な字句を、解答群の中から選べ。',
      shared: {
        parts: [
          {
            id: 'overview',
            title: 'プログラムの説明',
            body: '次のプログラムは、コマンドを入力してタスクを管理する ToDo リストプログラムである。各タスクは、タイトルと完了したかどうかを持つオブジェクトとして、配列 tasks で管理する。入力の待ち受けには、Promise と async / await を使う。'
          },
          {
            id: 'spec',
            title: '仕様の詳細',
            body: `・「コマンド（add / done / list / quit）：」と表示してコマンドを入力させ、コマンドの処理が終わるたびに繰り返す。コマンドと引数は半角空白で区切る。
・add タイトル：タスクを追加し、「「（タイトル）」を追加しました。」と表示する。タイトルに空白が含まれていてもよい。タイトルがない場合は「タイトルを指定してください。」と表示する。
・done 番号：その番号（1から始まる）のタスクを完了にし、「（番号）番を完了にしました。」と表示する。番号が整数でない、または存在しない番号の場合は「正しい番号を指定してください。」と表示する。
・list：タスクを「番号. [x] タイトル」の形式で表示する（完了は x、未完了は空白）。タスクが1件もない場合は「タスクはありません。」と表示する。
・quit：「完了 （完了数） / （全件数） 件」と「終了します。」を表示して終了する。
・上記以外のコマンドの場合は「不明なコマンドです。」と表示する。`
          },
          {
            id: 'ex1',
            title: '実行例①',
            body: `コマンド（add / done / list / quit）：list
タスクはありません。
コマンド（add / done / list / quit）：add 牛乳を買う
「牛乳を買う」を追加しました。
コマンド（add / done / list / quit）：add レポートを 提出
「レポートを 提出」を追加しました。
コマンド（add / done / list / quit）：done 1
1番を完了にしました。
コマンド（add / done / list / quit）：list
1. [x] 牛乳を買う
2. [ ] レポートを 提出
コマンド（add / done / list / quit）：quit
完了 1 / 2 件
終了します。`
          },
          {
            id: 'ex2',
            title: '実行例②',
            body: `コマンド（add / done / list / quit）：add
タイトルを指定してください。
コマンド（add / done / list / quit）：add 掃除
「掃除」を追加しました。
コマンド（add / done / list / quit）：done 0
正しい番号を指定してください。
コマンド（add / done / list / quit）：done 2
正しい番号を指定してください。
コマンド（add / done / list / quit）：done 1
1番を完了にしました。
コマンド（add / done / list / quit）：done x
正しい番号を指定してください。
コマンド（add / done / list / quit）：quit
完了 1 / 1 件
終了します。`
          },
          {
            id: 'ex3',
            title: '実行例③',
            body: `コマンド（add / done / list / quit）：hello
不明なコマンドです。
コマンド（add / done / list / quit）：quit
完了 0 / 0 件
終了します。`
          },
          {
            id: 'program',
            title: 'プログラム',
            code: `const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// 質問を表示し、入力された文字列（前後の空白を除く）を返す
function ask(question) {
    return new Promise(resolve => {
        rl.question(question, answer => resolve(answer.trim()));
    });
}

// タスクの一覧を表示する
function showTasks(tasks) {
    if (tasks.length === 0) {
        console.log('タスクはありません。');
        return;
    }
    tasks.forEach((task, i) => {
        console.log(\`\${[[30]]}. [\${task.done ? 'x' : ' '}] \${task.title}\`);
    });
}

async function main() {
    const tasks = [];
    while (true) {
        const input = await ask('コマンド（add / done / list / quit）：');
        const [command, ...args] = [[31]];
        if (command === 'add') {
            const title = [[32]];
            if (title === '') {
                console.log('タイトルを指定してください。');
            } else {
                tasks.push({ title, done: false });
                console.log(\`「\${title}」を追加しました。\`);
            }
        } else if (command === 'done') {
            const n = Number(args[0]);
            if (Number.isInteger(n) && [[33]]) {
                tasks[n - 1].done = true;
                console.log(\`\${n}番を完了にしました。\`);
            } else {
                console.log('正しい番号を指定してください。');
            }
        } else if (command === 'list') {
            showTasks(tasks);
        } else if (command === 'quit') {
            console.log(\`完了 \${[[34]]} / \${tasks.length} 件\`);
            console.log('終了します。');
            rl.close();
            return;
        } else {
            console.log('不明なコマンドです。');
        }
    }
}

main();`
          }
        ]
      },
      questions: [
        {
          no: 30,
          choices: ['i', 'tasks.length', 'task.id', 'i + 1'],
          answer: 3,
          explanation: 'forEach の第2引数 i は 0 から始まるインデックス。画面には 1 から始まる番号を表示するので i + 1 とする（実行例①）。',
          tags: ['配列操作', '演算子']
        },
        {
          no: 31,
          choices: ['input.split(\' \')', 'input.split()', 'input.slice(\' \')', 'input.join(\' \')'],
          answer: 0,
          explanation: 'split(\' \') で半角空白ごとに区切った配列にし、先頭をコマンド、残りを残余引数 ...args に分割代入する。split() に引数がないと区切られず、要素1つの配列になる。slice と join は文字列のメソッドではない。',
          tags: ['組み込みオブジェクト', '配列操作']
        },
        {
          no: 32,
          choices: ['args[0]', 'args.join(\' \')', 'args.toString()', 'args.length'],
          answer: 1,
          explanation: 'タイトルに空白が含まれると args は複数要素になるので、join(\' \') で空白をはさんで元の文字列に戻す。args[0] では最初の単語だけになり、toString() はカンマでつながる（実行例①）。',
          tags: ['配列操作', '組み込みオブジェクト']
        },
        {
          no: 33,
          choices: ['n > 0 || n < tasks.length', 'n >= 0 && n < tasks.length', 'n >= 1 && n <= tasks.length', 'n >= 1 && n < tasks.length'],
          answer: 2,
          explanation: '番号は 1 から全件数（tasks.length）までが有効。0 は無効で（実行例②の done 0）、全件数と同じ番号は有効（実行例②の done 1）。n < tasks.length だと最後のタスクを完了にできない。',
          tags: ['演算子', '制御構文']
        },
        {
          no: 34,
          choices: ['tasks.map(t => t.done).length', 'tasks.some(t => t.done)', 'tasks.find(t => t.done).length', 'tasks.filter(t => t.done).length'],
          answer: 3,
          explanation: 'filter で完了済み（done が true）のタスクだけを残し、その length が完了数になる。map は全件数と同じ長さの配列を返すだけで、some は true / false を返す。',
          tags: ['配列操作']
        }
      ]
    }
  ]
};
