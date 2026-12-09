// 模擬試験 第1回（オリジナル問題）
// 形式は設計書の「問題データ設計」に準拠。answer は 0 始まり（0=ア, 1=イ, 2=ウ, 3=エ）
window.MOCK_DATA = {
  id: 1,
  title: '模擬試験 第1回',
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
          text: '"use strict" を指定したプログラムでは、宣言していない変数に値を代入するとエラーが発生する。',
          choices: ['正しい', '誤り'],
          answer: 0,
          explanation: '厳格モードでは、宣言していない変数への代入は ReferenceError になる。厳格モードでない場合は、暗黙にグローバル変数が作られてしまう。',
          tags: ['JavaScriptの基礎']
        },
        {
          no: 2,
          text: 'let で宣言した変数は、宣言したブロック { } の外からも参照できる。',
          choices: ['正しい', '誤り'],
          answer: 1,
          explanation: 'let と const はブロックスコープを持つ。宣言したブロックの外から参照すると ReferenceError になる。',
          tags: ['変数とスコープ']
        },
        {
          no: 3,
          text: 'var で宣言した変数は関数スコープを持つため、関数内の if ブロックの中で宣言しても、同じ関数内であればブロックの外から参照できる。',
          choices: ['正しい', '誤り'],
          answer: 0,
          explanation: 'var はブロックではなく関数を単位とした有効範囲（関数スコープ）を持つ。if や for のブロックで区切られない。',
          tags: ['変数とスコープ']
        },
        {
          no: 4,
          text: 'JavaScriptでは、文末のセミコロンを省略すると必ず構文エラーが発生する。',
          choices: ['正しい', '誤り'],
          answer: 1,
          explanation: 'JavaScriptには自動セミコロン挿入（ASI）の仕組みがあり、多くの場合セミコロンを省略しても動作する。ただし意図しない解釈を避けるため、付けるのが一般的。',
          tags: ['JavaScriptの基礎']
        },
        {
          no: 5,
          text: 'JavaScriptでは識別子の大文字と小文字が区別されるため、score と Score は別の変数として扱われる。',
          choices: ['正しい', '誤り'],
          answer: 0,
          explanation: 'JavaScriptは大文字と小文字を区別する言語である。score と Score は別の識別子になる。',
          tags: ['JavaScriptの基礎']
        },
        {
          no: 6,
          text: 'const で宣言した変数に代入したアロー関数は、function キーワードによる関数宣言と同様に、宣言より前の行から呼び出すことができる。',
          choices: ['正しい', '誤り'],
          answer: 1,
          explanation: '関数宣言は巻き上げ（ホイスティング）されるため宣言前に呼び出せるが、const に代入した関数式やアロー関数は、宣言より前に参照すると ReferenceError になる。',
          tags: ['関数']
        }
      ]
    },
    {
      no: 2,
      layout: 'split',
      lead: '次の記述は JavaScript の関数や組み込みオブジェクトについて説明したものである。[  ] に入れる適切な字句を、解答群の中から選べ。',
      shared: {
        text: `1. 現在の日時を表す Date オブジェクトは、[[7]] と記述して生成する。
2. Date オブジェクトの getMonth() メソッドは、月を [[8]] の範囲の数値で返す。
3. 関数に別の関数を引数として渡すとき、引数として渡される関数を [[9]] 関数という。
4. 引数が1つで処理が1つの式だけのアロー関数は、x => x * 2 のように [[10]] を省略して記述できる。
5. 関数の中で宣言した変数は、関数の外から参照できない。このような変数の有効範囲を [[11]] という。`
      },
      questions: [
        {
          no: 7,
          choices: ['Date.now()', 'new Date()', 'Date.create()', 'new Date.now()'],
          answer: 1,
          explanation: 'Date オブジェクトは new 演算子で生成する。Date.now() は現在時刻のミリ秒の数値を返すだけで、Date オブジェクトではない。',
          tags: ['組み込みオブジェクト']
        },
        {
          no: 8,
          choices: ['1〜12', '0〜11', '1〜31', '0〜6'],
          answer: 1,
          explanation: 'getMonth() は1月を0、12月を11として返す。画面に表示するときは +1 する。0〜6 は getDay()（曜日）の範囲。',
          tags: ['組み込みオブジェクト']
        },
        {
          no: 9,
          choices: ['コールバック', '再帰', '即時実行', 'コンストラクタ'],
          answer: 0,
          explanation: '引数として渡され、渡された先の関数の中から呼び出される関数をコールバック関数という。forEach や map に渡す関数が代表例。',
          tags: ['関数']
        },
        {
          no: 10,
          choices: ['引数を囲む ( ) と、処理を囲む { } および return', '=>', '引数名', '処理の式'],
          answer: 0,
          explanation: '引数が1つなら ( ) を、処理が1つの式なら { } と return を省略できる。(x) => { return x * 2; } と x => x * 2 は同じ意味になる。',
          tags: ['関数']
        },
        {
          no: 11,
          choices: ['グローバルスコープ', '関数スコープ', 'モジュール', 'プロトタイプ'],
          answer: 1,
          explanation: '関数の中で宣言した変数は、その関数の中だけで有効になる。これを関数スコープという。',
          tags: ['変数とスコープ']
        }
      ]
    },
    {
      no: 3,
      layout: 'split',
      lead: '次のプログラムを実行したとき、console.log によって出力される値を、解答群の中から選べ。',
      shared: {
        code: `const prices = [120, 80, 300, 150, 60];
const [first, second, ...rest] = prices;

console.log(rest.length);
console.log(prices.filter(p => p >= 100).length);
console.log(prices.map(p => p * 2)[2]);
console.log(prices.reduce((sum, p) => sum + p, 0));
console.log(prices.find(p => p < 100));
console.log(first > second ? 'A' : 'B');`,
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
          choices: ['2', '3', '4', '5'],
          answer: 1,
          explanation: '分割代入で first に 120、second に 80 が入り、残りの [300, 150, 60] がスプレッド構文の rest にまとめられる。要素数は 3。',
          tags: ['配列操作']
        },
        {
          no: 13,
          choices: ['2', '4', '3', '5'],
          answer: 2,
          explanation: 'filter は条件を満たす要素だけの新しい配列を返す。100 以上は 120、300、150 の3つ。',
          tags: ['配列操作', '関数']
        },
        {
          no: 14,
          choices: ['300', '160', 'undefined', '600'],
          answer: 3,
          explanation: 'map で各要素を2倍した配列 [240, 160, 600, 300, 120] ができる。インデックス2（3番目）は 600。',
          tags: ['配列操作', '関数']
        },
        {
          no: 15,
          choices: ['590', '650', '710', '770'],
          answer: 2,
          explanation: 'reduce は初期値0から各要素を順に足していく。120 + 80 + 300 + 150 + 60 = 710。',
          tags: ['配列操作']
        },
        {
          no: 16,
          choices: ['80', '60', '[80, 60]', 'undefined'],
          answer: 0,
          explanation: 'find は条件を満たす最初の要素を1つだけ返す。100 未満で最初に現れるのは 80。すべてを配列で返すのは filter。',
          tags: ['配列操作']
        },
        {
          no: 17,
          choices: ['B', 'A', 'true', 'false'],
          answer: 1,
          explanation: '三項演算子「条件 ? 真のときの値 : 偽のときの値」。first（120）> second（80）は true なので A が出力される。',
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
          code: `const user = { name: 'Aki', age: 20 };
user['city'] = 'Osaka';
delete user.age;
console.log('age' in user, 'city' in user);`,
          choices: ['「true true」が表示される。', '「false true」が表示される。', '「true false」が表示される。', '「false false」が表示される。'],
          answer: 1,
          explanation: 'ブラケット記法で city プロパティを追加し、delete で age プロパティを削除している。in 演算子はプロパティが存在するかを true / false で返す。',
          tags: ['オブジェクトの基礎', '演算子']
        },
        {
          no: 19,
          text: '次のプログラムを実行した結果として、正しいものはどれか。',
          code: `const stock = { apple: 3, banana: 0, cherry: 5 };
let result = '';
for (const key in stock) {
    if (stock[key] === 0) {
        continue;
    }
    result += key[0];
}
console.log(result);`,
          choices: ['「abc」が表示される。', '「b」が表示される。', '「ac」が表示される。', '「8」が表示される。'],
          answer: 2,
          explanation: 'for...in はオブジェクトのプロパティ名（キー）を順に取り出す。banana は在庫0なので continue で飛ばされ、apple と cherry の先頭文字 a と c がつながる。',
          tags: ['制御構文', 'オブジェクトの基礎']
        },
        {
          no: 20,
          text: '次のプログラムを実行した結果として、正しいものはどれか。',
          code: `var a = 1;
let b = 1;
if (true) {
    var a = 2;
    let b = 2;
}
console.log(a, b);`,
          choices: ['「1 1」が表示される。', '「1 2」が表示される。', '「2 2」が表示される。', '「2 1」が表示される。'],
          answer: 3,
          explanation: 'var はブロックスコープを持たないため、if の中の var a = 2 は外側の a を上書きする。let b = 2 はブロック内だけの別の変数なので、外側の b は 1 のまま。',
          tags: ['変数とスコープ']
        },
        {
          no: 21,
          text: '次のプログラムを実行した結果として、正しいものはどれか。',
          code: `function apply(arr, fn) {
    const out = [];
    arr.forEach(v => out.push(fn(v)));
    return out;
}
const result = apply([1, 2, 3], n => n * n + 1);
console.log(result.join('-'));`,
          choices: ['「2-5-10」が表示される。', '「1-4-9」が表示される。', '「2-4-6」が表示される。', '「3-6-11」が表示される。'],
          answer: 0,
          explanation: 'apply にコールバック関数 n => n * n + 1 を渡している。1→2、2→5、3→10 となり、join で - をはさんで連結される。',
          tags: ['関数', '配列操作']
        },
        {
          no: 22,
          text: '次のプログラムを実行した結果として、正しいものはどれか。',
          code: `let count = 0;
for (let i = 1; i <= 10; i++) {
    if (i % 2 === 0) {
        continue;
    }
    if (i > 7) {
        break;
    }
    count += i;
}
console.log(count);`,
          choices: ['「25」が表示される。', '「16」が表示される。', '「9」が表示される。', '「15」が表示される。'],
          answer: 1,
          explanation: '偶数は continue で飛ばされる。奇数の 1、3、5、7 を足して 16。i が 9 になったとき i > 7 なので break でループを抜ける。',
          tags: ['制御構文']
        },
        {
          no: 23,
          text: '次のプログラムを実行した結果として、正しいものはどれか。',
          code: `const calc = function (a, b = 3) {
    if (a > b) {
        return a - b;
    }
    return a + b;
};
console.log(calc(2) + calc(10, 4));`,
          choices: ['「9」が表示される。', '「5」が表示される。', '「11」が表示される。', '「NaN」が表示される。'],
          answer: 2,
          explanation: 'calc(2) は b が省略されたので既定値の 3 が使われ、2 > 3 は false なので 2 + 3 = 5。calc(10, 4) は 10 > 4 なので 10 - 4 = 6。合計 11。',
          tags: ['関数']
        },
        {
          no: 24,
          text: '次のプログラムを実行した結果として、正しいものはどれか。',
          code: `const d = new Date(2027, 0, 24);
d.setDate(d.getDate() + 10);
console.log(d.getMonth() + 1, d.getDate());`,
          choices: ['「1 34」が表示される。', '「1 3」が表示される。', '「2 4」が表示される。', '「2 3」が表示される。'],
          answer: 3,
          explanation: 'new Date(2027, 0, 24) は 2027年1月24日（月は0始まり）。10日後の「1月34日」は自動で繰り上がり 2月3日になる。getMonth() は 1 を返すので +1 して 2。',
          tags: ['組み込みオブジェクト']
        }
      ]
    },
    {
      no: 5,
      layout: 'split',
      lead: '次のプログラムを実行したとき、console.log によって出力される値を、解答群の中から選べ。',
      shared: {
        code: `const members = [
    { name: 'Sato', score: 72, team: 'A' },
    { name: 'Ito', score: 88, team: 'B' },
    { name: 'Kato', score: 65, team: 'A' },
    { name: 'Mori', score: 91, team: 'B' }
];

const teamA = members.filter(m => m.team === 'A').map(m => m.name);
console.log(teamA);

const scores = members.map(m => m.score);
const copy = [...scores, 50];
copy.sort((a, b) => b - a);
console.log(copy[1], scores.length);

const top = members.find(m => m.score >= 90);
const { name, ...others } = top;
console.log(others);

const total = {};
members.forEach(m => {
    total[m.team] = (total[m.team] || 0) + m.score;
});
console.log(total);

const labels = members.map(({ name, score }) => score >= 70 ? name : '-');
console.log(labels.join(','));`,
        marks: [
          {
            line: 9,
            label: '(25)'
          },
          {
            line: 14,
            label: '(26)'
          },
          {
            line: 18,
            label: '(27)'
          },
          {
            line: 24,
            label: '(28)'
          },
          {
            line: 27,
            label: '(29)'
          }
        ]
      },
      questions: [
        {
          no: 25,
          choices: ['[ \'Ito\', \'Mori\' ]', '[ \'Sato\', \'Kato\' ]', '[ 72, 65 ]', '[ \'Sato\', \'Ito\', \'Kato\', \'Mori\' ]'],
          answer: 1,
          explanation: 'filter で team が A の要素（Sato と Kato）だけを取り出し、map で name だけの配列にしている。',
          tags: ['配列操作', '関数']
        },
        {
          no: 26,
          choices: ['88 4', '91 4', '88 5', '72 5'],
          answer: 0,
          explanation: 'copy はスプレッド構文で作った別の配列 [72, 88, 65, 91, 50]。降順に並べると [91, 88, 72, 65, 50] で copy[1] は 88。元の scores は変わらず要素数 4。',
          tags: ['配列操作']
        },
        {
          no: 27,
          choices: ['{ name: \'Mori\' }', '\'Mori\'', '{ score: 91, team: \'B\' }', '{ name: \'Mori\', score: 91, team: \'B\' }'],
          answer: 2,
          explanation: 'find で score が 90 以上の最初の要素（Mori）を取り出す。オブジェクトの分割代入で name 以外のプロパティが残余プロパティ others にまとめられる。',
          tags: ['配列操作', 'オブジェクトの基礎']
        },
        {
          no: 28,
          choices: ['{ A: 2, B: 2 }', '{ A: 72, B: 88 }', '{ A: 65, B: 91 }', '{ A: 137, B: 179 }'],
          answer: 3,
          explanation: 'ブラケット記法 total[m.team] でチームごとに合計する。最初は undefined なので || 0 で 0 から足し始める。A は 72 + 65 = 137、B は 88 + 91 = 179。',
          tags: ['オブジェクトの基礎', '配列操作']
        },
        {
          no: 29,
          choices: ['Sato,Ito,-,Mori', 'Sato,Ito,Kato,Mori', '-,-,Kato,-', 'Ito,Mori'],
          answer: 0,
          explanation: '引数の分割代入で name と score を取り出し、三項演算子で 70 以上なら名前、未満なら - にする。Kato（65）だけが - になる。',
          tags: ['関数', '演算子', '配列操作']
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
            body: '次のプログラムは、商品コードと個数を入力して買い物の合計金額を計算するレジプログラムである。商品の情報は、商品コードをキー、商品名と価格を値としたオブジェクト items で管理する。入力の待ち受けには、Promise と async / await を使う。'
          },
          {
            id: 'spec',
            title: '仕様の詳細',
            body: `・最初に商品コードの入力を求める。
・end を入力すると入力を終了し、合計金額、税込金額（税率10%、1円未満切り捨て）、購入点数（個数の合計）を表示する。
・登録されていない商品コードを入力した場合は「登録されていない商品コードです。」と表示し、商品コードの入力に戻る。
・続けて個数の入力を求める。1以上の整数でない場合は「個数は1以上の整数で入力してください。」と表示し、商品コードの入力に戻る。
・正しく入力された場合は、商品をカートに追加して「（商品名） を （個数） 個追加しました。」と表示する。`
          },
          {
            id: 'ex1',
            title: '実行例①',
            body: `商品コードを入力してください（終了は end）：A01
個数を入力してください：2
ノート を 2 個追加しました。
商品コードを入力してください（終了は end）：A02
個数を入力してください：1
ペン を 1 個追加しました。
商品コードを入力してください（終了は end）：end
合計：420円（税込 462円）
購入点数：3点`
          },
          {
            id: 'ex2',
            title: '実行例②',
            body: `商品コードを入力してください（終了は end）：C99
登録されていない商品コードです。
商品コードを入力してください（終了は end）：A01
個数を入力してください：0
個数は1以上の整数で入力してください。
商品コードを入力してください（終了は end）：B01
個数を入力してください：1
ファイル を 1 個追加しました。
商品コードを入力してください（終了は end）：end
合計：300円（税込 330円）
購入点数：1点`
          },
          {
            id: 'ex3',
            title: '実行例③',
            body: `商品コードを入力してください（終了は end）：end
合計：0円（税込 0円）
購入点数：0点`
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
function ask(question) {
    return new Promise(resolve => {
        rl.question(question, answer => {
            [[30]](answer.trim());
        });
    });
}

const items = {
    A01: { name: 'ノート', price: 150 },
    A02: { name: 'ペン', price: 120 },
    B01: { name: 'ファイル', price: 300 }
};

async function main() {
    const cart = [];
    while (true) {
        const code = [[31]] ask('商品コードを入力してください（終了は end）：');
        if (code === 'end') {
            break;
        }
        if (!([[32]])) {
            console.log('登録されていない商品コードです。');
            continue;
        }
        const qty = Number(await ask('個数を入力してください：'));
        if (!Number.isInteger(qty) || qty <= 0) {
            console.log('個数は1以上の整数で入力してください。');
            continue;
        }
        cart.push({ ...items[code], qty });
        console.log(\`\${items[code].name} を \${qty} 個追加しました。\`);
    }

    const total = cart.reduce([[33]], 0);
    const taxIncluded = Math.floor(total * 1.1);
    console.log(\`合計：\${total}円（税込 \${taxIncluded}円）\`);
    console.log(\`購入点数：\${[[34]]}点\`);
    rl.close();
}

main();`
          }
        ]
      },
      questions: [
        {
          no: 30,
          choices: ['return', 'resolve', 'reject', 'answer'],
          answer: 1,
          explanation: 'Promise の中では、処理が終わったら resolve を呼んで結果を渡す。resolve に渡した値が await の結果になる。return ではコールバック関数から戻るだけで、Promise は完了しない。',
          tags: ['非同期処理の基礎']
        },
        {
          no: 31,
          choices: ['async', 'return', 'await', 'new'],
          answer: 2,
          explanation: 'ask は Promise を返す。await を付けると、入力されて resolve されるまで待ち、入力された文字列を受け取れる。await は async 関数の中で使える。',
          tags: ['非同期処理の基礎']
        },
        {
          no: 32,
          choices: ['\'code\' in items', 'code in items', 'items.includes(code)', 'items in code'],
          answer: 1,
          explanation: 'in 演算子で、変数 code の値（例：A01）が items のプロパティ名として存在するかを調べる。\'code\' in items は「code」という名前のプロパティを探してしまう。オブジェクトには includes メソッドはない。',
          tags: ['演算子', 'オブジェクトの基礎']
        },
        {
          no: 33,
          choices: [
            '(sum, item) => sum + item.price',
            '(item, sum) => sum + item.price * item.qty',
            '(sum, item) => sum + item.price * item.qty',
            'sum => sum + price * qty'
          ],
          answer: 2,
          explanation: 'reduce のコールバックは、第1引数が累計、第2引数が各要素。価格 × 個数を累計に足していく。実行例①は 150 × 2 + 120 × 1 = 420。',
          tags: ['配列操作', '関数']
        },
        {
          no: 34,
          choices: ['cart.length', 'Object.keys(items).length', 'items.length', 'cart.reduce((n, item) => n + item.qty, 0)'],
          answer: 3,
          explanation: '購入点数は個数の合計。実行例①ではカートの要素は2つだが、表示は 2 + 1 = 3点。cart.length では 2 になってしまう。',
          tags: ['配列操作']
        }
      ]
    }
  ]
};
