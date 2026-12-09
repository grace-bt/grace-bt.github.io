// 模擬試験 第2回（オリジナル問題）
// 形式は設計書の「問題データ設計」に準拠。answer は 0 始まり（0=ア, 1=イ, 2=ウ, 3=エ）
window.MOCK_DATA = {
  id: 2,
  title: '模擬試験 第2回',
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
          text: '"use strict" は、スクリプトの先頭または関数本体の先頭に記述することで、その範囲に厳格モードが適用される。',
          choices: ['正しい', '誤り'],
          answer: 0,
          explanation: '"use strict" はスクリプト全体の先頭か、関数本体の先頭に書いたときだけ有効になる。途中の行に書いても厳格モードにはならない。',
          tags: ['JavaScriptの基礎']
        },
        {
          no: 2,
          text: '同じブロックの中で、let を使って同じ名前の変数を2回宣言することができる。',
          choices: ['正しい', '誤り'],
          answer: 1,
          explanation: 'let や const で同じブロック内に同じ名前の変数を再宣言すると SyntaxError になる。var は再宣言できてしまう。',
          tags: ['変数とスコープ']
        },
        {
          no: 3,
          text: '== 演算子は型変換を行わずに値を比較するため、1 == \'1\' の結果は false になる。',
          choices: ['正しい', '誤り'],
          answer: 1,
          explanation: '== は型を変換してから比較するので 1 == \'1\' は true。型変換をせずに比較するのは === で、1 === \'1\' は false になる。',
          tags: ['演算子']
        },
        {
          no: 4,
          text: 'オブジェクトのプロパティ名にハイフンを含む場合は、ドット記法ではなくブラケット記法を使ってアクセスする。',
          choices: ['正しい', '誤り'],
          answer: 0,
          explanation: 'obj.first-name はハイフンが引き算と解釈されるため、obj[\'first-name\'] のようにブラケット記法を使う。',
          tags: ['オブジェクトの基礎']
        },
        {
          no: 5,
          text: 'typeof null の結果は \'null\' である。',
          choices: ['正しい', '誤り'],
          answer: 1,
          explanation: 'typeof null は歴史的な仕様により \'object\' を返す。null かどうかを調べるには value === null を使う。',
          tags: ['JavaScriptの基礎', '演算子']
        },
        {
          no: 6,
          text: 'const で宣言したオブジェクトは、プロパティの値を変更することはできるが、変数に別のオブジェクトを再代入することはできない。',
          choices: ['正しい', '誤り'],
          answer: 0,
          explanation: 'const が禁止するのは変数への再代入だけで、オブジェクトの中身（プロパティ）の変更はできる。',
          tags: ['変数とスコープ', 'オブジェクトの基礎']
        }
      ]
    },
    {
      no: 2,
      layout: 'split',
      lead: '次の記述は JavaScript の関数や組み込みオブジェクトについて説明したものである。[  ] に入れる適切な字句を、解答群の中から選べ。',
      shared: {
        text: `1. 配列の各要素に対して関数を実行するだけで、新しい配列を返さないメソッドは [[7]] である。
2. Date オブジェクトの getDay() メソッドは、日曜日を [[8]] として曜日を数値で返す。
3. 関数を呼び出すときに渡す値を [[9]] といい、関数の定義で値を受け取る変数を仮引数という。
4. ...（ドット3つ）を使い、配列の要素を別の配列の中に展開する構文を [[10]] という。
5. await は、関数の定義に [[11]] キーワードを付けた関数の中で使用する。`
      },
      questions: [
        {
          no: 7,
          choices: ['map', 'forEach', 'filter', 'reduce'],
          answer: 1,
          explanation: 'forEach は各要素に関数を実行するだけで、戻り値は undefined。map と filter は新しい配列を返し、reduce は1つの値にまとめて返す。',
          tags: ['配列操作']
        },
        {
          no: 8,
          choices: ['1', '7', '0', '6'],
          answer: 2,
          explanation: 'getDay() は日曜日を 0、土曜日を 6 として返す。月の getMonth() と同様に 0 から始まる点に注意。',
          tags: ['組み込みオブジェクト']
        },
        {
          no: 9,
          choices: ['実引数', '戻り値', '既定値', '定数'],
          answer: 0,
          explanation: '呼び出し側が渡す値を実引数（引数）、関数の定義側で受け取る変数を仮引数という。',
          tags: ['関数']
        },
        {
          no: 10,
          choices: ['分割代入', 'テンプレートリテラル', 'スプレッド構文', 'オプショナルチェーン'],
          answer: 2,
          explanation: '[...arr1, ...arr2] のように ... で要素を展開するのがスプレッド構文。分割代入は配列やオブジェクトから値を取り出して変数に入れる構文。',
          tags: ['配列操作']
        },
        {
          no: 11,
          choices: ['static', 'async', 'return', 'new'],
          answer: 1,
          explanation: 'await は async を付けた関数（async 関数）の中で使い、Promise が完了するまで待つ。',
          tags: ['非同期処理の基礎']
        }
      ]
    },
    {
      no: 3,
      layout: 'split',
      lead: '次のプログラムを実行したとき、console.log によって出力される値を、解答群の中から選べ。',
      shared: {
        code: `const words = ['apple', 'Banana', 'cherry', 'date'];
const [a, , c] = words;

console.log(words.indexOf('cherry'));
console.log(words.map(w => w.length).join(''));
console.log(c.toUpperCase().slice(0, 3));
console.log(words.filter(w => w.includes('a')).length);
console.log([...a].reverse().join(''));
console.log(words.some(w => w[0] === w[0].toUpperCase()) ? 'yes' : 'no');`,
        marks: [
          {
            line: 4,
            label: '(12)'
          },
          {
            line: 5,
            label: '(13)'
          },
          {
            line: 6,
            label: '(14)'
          },
          {
            line: 7,
            label: '(15)'
          },
          {
            line: 8,
            label: '(16)'
          },
          {
            line: 9,
            label: '(17)'
          }
        ]
      },
      questions: [
        {
          no: 12,
          choices: ['1', '2', '3', '-1'],
          answer: 1,
          explanation: 'indexOf は要素が最初に見つかった位置を 0 始まりで返す。cherry は3番目なので 2。見つからないときは -1。',
          tags: ['配列操作']
        },
        {
          no: 13,
          choices: ['5664', '6564', '4665', '21'],
          answer: 0,
          explanation: 'map で各単語の文字数の配列 [5, 6, 6, 4] を作り、join(\'\') で区切りなしに連結するので 5664。',
          tags: ['配列操作', '関数']
        },
        {
          no: 14,
          choices: ['che', 'Che', 'CHERRY', 'CHE'],
          answer: 3,
          explanation: '分割代入で、空けた位置（Banana）を飛ばして c に cherry が入る。toUpperCase で CHERRY、slice(0, 3) で先頭3文字の CHE。',
          tags: ['配列操作']
        },
        {
          no: 15,
          choices: ['1', '2', '3', '4'],
          answer: 2,
          explanation: 'includes(\'a\') は小文字の a を含むかを調べる。apple、Banana、date の3つが該当し、cherry は含まない。',
          tags: ['配列操作']
        },
        {
          no: 16,
          choices: ['apple', 'a', 'e,l,p,p,a', 'elppa'],
          answer: 3,
          explanation: '[...a] はスプレッド構文で文字列を1文字ずつの配列にする。reverse で逆順にし、join(\'\') でつなぐと elppa。',
          tags: ['配列操作']
        },
        {
          no: 17,
          choices: ['no', 'yes', 'true', 'false'],
          answer: 1,
          explanation: 'some は条件を満たす要素が1つでもあれば true を返す。Banana の先頭 B は大文字なので true になり、三項演算子で yes が出力される。',
          tags: ['演算子', '配列操作']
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
          code: `const x = '5';
const y = 5;
const r1 = x == y ? 'A' : 'B';
const r2 = x === y ? 'C' : 'D';
console.log(r1 + r2);`,
          choices: ['「AC」が表示される。', '「AD」が表示される。', '「BC」が表示される。', '「BD」が表示される。'],
          answer: 1,
          explanation: '== は型変換してから比較するので \'5\' == 5 は true で A。=== は型も比較するので false で D。結果は AD。',
          tags: ['演算子']
        },
        {
          no: 19,
          text: '次のプログラムを実行した結果として、正しいものはどれか。',
          code: `let i = 0;
let s = '';
while (i < 5) {
    i++;
    if (i === 3) {
        continue;
    }
    s += i;
}
console.log(s);`,
          choices: ['「12」が表示される。', '「12345」が表示される。', '「0124」が表示される。', '「1245」が表示される。'],
          answer: 3,
          explanation: 'i を先に1増やしてから判定する。i が 3 のときは continue で連結を飛ばすので、1、2、4、5 が文字列としてつながり 1245。',
          tags: ['制御構文']
        },
        {
          no: 20,
          text: '次のプログラムを実行した結果として、正しいものはどれか。',
          code: `function makeCounter() {
    let count = 0;
    return function () {
        count += 2;
        return count;
    };
}
const next = makeCounter();
next();
next();
console.log(next());`,
          choices: ['「2」が表示される。', '「4」が表示される。', '「6」が表示される。', '「0」が表示される。'],
          answer: 2,
          explanation: '返された関数は、makeCounter の中の変数 count を覚えている（クロージャ）。呼び出すたびに 2 ずつ増え、3回目の戻り値は 6。',
          tags: ['関数', '変数とスコープ']
        },
        {
          no: 21,
          text: '次のプログラムを実行した結果として、正しいものはどれか。',
          code: `const scores = { math: 80, english: 65, science: 90 };
let best = '';
for (const subject in scores) {
    if (best === '' || scores[subject] > scores[best]) {
        best = subject;
    }
}
console.log(best, 'history' in scores);`,
          choices: ['「math false」が表示される。', '「science false」が表示される。', '「science true」が表示される。', '「90 false」が表示される。'],
          answer: 1,
          explanation: 'for...in でキーを順に取り出し、点数が最も高い科目名を best に残す。science（90）が最高。history というプロパティはないので in 演算子は false。',
          tags: ['制御構文', 'オブジェクトの基礎', '演算子']
        },
        {
          no: 22,
          text: '次のプログラムを実行した結果として、正しいものはどれか。',
          code: `const nums = [3, 8, 1, 6];
const result = nums
    .filter(n => n > 2)
    .map(n => n * 10)
    .reduce((acc, n) => acc + n, 0);
console.log(result);`,
          choices: ['「17」が表示される。', '「180」が表示される。', '「170」が表示される。', '「30」が表示される。'],
          answer: 2,
          explanation: 'filter で 2 より大きい [3, 8, 6] を残し、map で [30, 80, 60] にし、reduce で合計して 170。',
          tags: ['配列操作', '関数']
        },
        {
          no: 23,
          text: '次のプログラムを実行した結果として、正しいものはどれか。',
          code: `const rank = 'B';
let point = 0;
switch (rank) {
    case 'A':
        point += 3;
    case 'B':
        point += 2;
    case 'C':
        point += 1;
        break;
    default:
        point = -1;
}
console.log(point);`,
          choices: ['「2」が表示される。', '「3」が表示される。', '「6」が表示される。', '「-1」が表示される。'],
          answer: 1,
          explanation: 'case \'B\' から実行が始まる。case \'B\' に break がないため、続く case \'C\' の処理も実行され（フォールスルー）、2 + 1 = 3 で break する。',
          tags: ['制御構文']
        },
        {
          no: 24,
          text: '次のプログラムを実行した結果として、正しいものはどれか。',
          code: `const start = new Date(2027, 0, 1);
const end = new Date(2027, 0, 24);
const days = (end - start) / (1000 * 60 * 60 * 24);
console.log(days);`,
          choices: ['「23」が表示される。', '「24」が表示される。', '「22」が表示される。', '「NaN」が表示される。'],
          answer: 0,
          explanation: 'Date どうしを引き算するとミリ秒の差になる。1日のミリ秒数で割ると日数になり、1月1日から1月24日までは 23 日。',
          tags: ['組み込みオブジェクト']
        }
      ]
    },
    {
      no: 5,
      layout: 'split',
      lead: '次のプログラムを実行したとき、console.log によって出力される値を、解答群の中から選べ。',
      shared: {
        code: `const products = [
    { id: 1, name: 'pen', price: 100, stock: 5 },
    { id: 2, name: 'note', price: 250, stock: 0 },
    { id: 3, name: 'eraser', price: 80, stock: 12 },
    { id: 4, name: 'ruler', price: 150, stock: 3 }
];

const inStock = products.filter(p => p.stock > 0).length;
console.log(inStock);

const updated = products.map(p => ({ ...p, price: p.price + 20 }));
console.log(products[0].price, updated[0].price);

const { name, ...rest } = products.find(p => p.price > 200);
console.log(name, rest.stock);

const value = products.reduce((sum, { price, stock }) => sum + price * stock, 0);
console.log(value);

const names = [];
for (const p of products) {
    if (p.stock === 0) {
        continue;
    }
    if (p.price < 90) {
        break;
    }
    names.push(p.name);
}
console.log(names);`,
        marks: [
          {
            line: 9,
            label: '(25)'
          },
          {
            line: 12,
            label: '(26)'
          },
          {
            line: 15,
            label: '(27)'
          },
          {
            line: 18,
            label: '(28)'
          },
          {
            line: 30,
            label: '(29)'
          }
        ]
      },
      questions: [
        {
          no: 25,
          choices: ['4', '3', '2', '1'],
          answer: 1,
          explanation: 'stock が 0 より大きいのは pen、eraser、ruler の3つ。note は在庫0なので除かれる。',
          tags: ['配列操作']
        },
        {
          no: 26,
          choices: ['120 120', '100 100', '100 120', '120 100'],
          answer: 2,
          explanation: '{ ...p, price: ... } はスプレッド構文で元のオブジェクトをコピーし、price だけ上書きした新しいオブジェクトを作る。元の products は変わらない。',
          tags: ['オブジェクトの基礎', '配列操作']
        },
        {
          no: 27,
          choices: ['note 0', 'pen 5', 'note undefined', 'undefined 0'],
          answer: 0,
          explanation: 'price が 200 より大きい最初の要素は note。分割代入で name に note が入り、残りのプロパティが rest にまとめられるので rest.stock は 0。',
          tags: ['オブジェクトの基礎', '配列操作']
        },
        {
          no: 28,
          choices: ['580', '1460', '2190', '1910'],
          answer: 3,
          explanation: '引数の分割代入で price と stock を取り出し、価格 × 在庫を合計する。100×5 + 250×0 + 80×12 + 150×3 = 500 + 0 + 960 + 450 = 1910。',
          tags: ['配列操作', '関数']
        },
        {
          no: 29,
          choices: ['[ \'pen\', \'ruler\' ]', '[ \'pen\' ]', '[ \'pen\', \'eraser\', \'ruler\' ]', '[]'],
          answer: 1,
          explanation: 'pen を追加したあと、note は在庫0で continue。eraser は価格が 90 未満なので break し、ループ自体が終わる。ruler は処理されない。',
          tags: ['制御構文']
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
            body: '次のプログラムは、テストの点数を1人ずつ入力し、人数、平均点、最高点、評価ごとの人数を表示する成績集計プログラムである。入力の待ち受けには、Promise と async / await を使う。'
          },
          {
            id: 'spec',
            title: '仕様の詳細',
            body: `・「（n）人目の点数を入力してください」と表示して、点数の入力を求める。
・何も入力せずに Enter を押すと入力を終了する。
・0〜100 の数値でない場合は「0〜100の数値で入力してください。」と表示し、同じ人の入力に戻る。0点は正しい点数として扱う。
・1人も入力されなかった場合は「点数が入力されませんでした。」と表示して終了する。
・平均点は小数第1位まで表示する（第2位を四捨五入）。
・評価は 80点以上を A、60点以上を B、それ未満を C とする。`
          },
          {
            id: 'ex1',
            title: '実行例①',
            body: `1人目の点数を入力してください（終了は何も入力せずEnter）：85
2人目の点数を入力してください（終了は何も入力せずEnter）：72
3人目の点数を入力してください（終了は何も入力せずEnter）：58
4人目の点数を入力してください（終了は何も入力せずEnter）：90
5人目の点数を入力してください（終了は何も入力せずEnter）：
人数：4人
平均点：76.3点
最高点：90点
評価：A 2人 / B 1人 / C 1人`
          },
          {
            id: 'ex2',
            title: '実行例②',
            body: `1人目の点数を入力してください（終了は何も入力せずEnter）：abc
0〜100の数値で入力してください。
1人目の点数を入力してください（終了は何も入力せずEnter）：120
0〜100の数値で入力してください。
1人目の点数を入力してください（終了は何も入力せずEnter）：0
2人目の点数を入力してください（終了は何も入力せずEnter）：80
3人目の点数を入力してください（終了は何も入力せずEnter）：80
4人目の点数を入力してください（終了は何も入力せずEnter）：
人数：3人
平均点：53.3点
最高点：80点
評価：A 2人 / B 0人 / C 1人`
          },
          {
            id: 'ex3',
            title: '実行例③',
            body: `1人目の点数を入力してください（終了は何も入力せずEnter）：
点数が入力されませんでした。`
          },
          {
            id: 'program',
            title: 'プログラム',
            code: `const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// 質問を表示し、入力された文字列を返す
const ask = question => new Promise(resolve => rl.question(question, resolve));

// 点数から評価を求める
function judge(score) {
    if (score >= 80) {
        return 'A';
    } else if (score >= 60) {
        return 'B';
    }
    return 'C';
}

async function main() {
    const scores = [];
    while (true) {
        const text = await ask(\`\${scores.length + 1}人目の点数を入力してください（終了は何も入力せずEnter）：\`);
        if ([[30]]) {
            break;
        }
        const score = Number(text);
        if (Number.isNaN(score) || score < 0 || score > 100) {
            console.log('0〜100の数値で入力してください。');
            continue;
        }
        scores.push(score);
    }

    if (scores.length === 0) {
        console.log('点数が入力されませんでした。');
        rl.close();
        return;
    }

    const average = [[31]] / scores.length;
    const max = Math.max([[32]]);
    const counts = { A: 0, B: 0, C: 0 };
    scores.forEach(score => {
        [[33]]++;
    });

    console.log(\`人数：\${scores.length}人\`);
    console.log(\`平均点：\${[[34]]}点\`);
    console.log(\`最高点：\${max}点\`);
    console.log(\`評価：A \${counts.A}人 / B \${counts.B}人 / C \${counts.C}人\`);
    rl.close();
}

main();`
          }
        ]
      },
      questions: [
        {
          no: 30,
          choices: ['text === \'\'', 'text.length > 0', '!Number(text)', 'text === null'],
          answer: 0,
          explanation: '何も入力せずに Enter を押すと空文字列 \'\' が返る。!Number(text) だと Number(\'0\') が 0（偽）になるため、0点を入力したときにも終了してしまう（実行例②）。',
          tags: ['演算子', '非同期処理の基礎']
        },
        {
          no: 31,
          choices: [
            'scores.map(s => s + 1)',
            'scores.reduce((a, b) => a + b, 0)',
            'scores.join(\'+\')',
            'scores.forEach(s => s)'
          ],
          answer: 1,
          explanation: '平均点は合計 ÷ 人数。reduce で全員の点数を合計する。join は文字列を作るだけで、forEach は undefined を返す。',
          tags: ['配列操作', '関数']
        },
        {
          no: 32,
          choices: ['scores', '[scores]', '...scores', 'scores.length'],
          answer: 2,
          explanation: 'Math.max は引数を1つずつ受け取る。...scores とスプレッド構文で配列を展開して渡す。Math.max(scores) のように配列をそのまま渡すと NaN になる。',
          tags: ['配列操作', '組み込みオブジェクト']
        },
        {
          no: 33,
          choices: ['counts.judge(score)', 'counts[\'judge(score)\']', 'counts[judge(score)]', 'judge(counts[score])'],
          answer: 2,
          explanation: 'judge(score) の戻り値（A、B、C のいずれか）をブラケット記法でプロパティ名に使い、その人数を1増やす。\'judge(score)\' と引用符で囲むと、その文字列自体がプロパティ名になってしまう。',
          tags: ['オブジェクトの基礎']
        },
        {
          no: 34,
          choices: ['Math.round(average)', 'Math.floor(average * 10) / 10', 'String(average)', 'average.toFixed(1)'],
          answer: 3,
          explanation: 'toFixed(1) は小数第1位まで四捨五入した文字列を返す。実行例①の平均 76.25 は 76.3 に、実行例②の 53.333… は 53.3 になる。Math.floor では 76.2 になり、仕様の四捨五入と合わない。',
          tags: ['組み込みオブジェクト']
        }
      ]
    }
  ]
};
