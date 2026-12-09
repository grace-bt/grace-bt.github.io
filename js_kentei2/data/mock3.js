// 模擬試験 第3回（オリジナル問題）
// 形式は設計書の「問題データ設計」に準拠。answer は 0 始まり（0=ア, 1=イ, 2=ウ, 3=エ）
window.MOCK_DATA = {
  id: 3,
  title: '模擬試験 第3回',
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
          text: '"use strict" を指定した場合、1つの関数の仮引数に同じ名前を2回使うと構文エラーになる。',
          choices: ['正しい', '誤り'],
          answer: 0,
          explanation: '厳格モードでは function f(a, a) { } のような重複した仮引数名は SyntaxError になる。厳格モードでなければ許されてしまう。',
          tags: ['JavaScriptの基礎']
        },
        {
          no: 2,
          text: 'ブロック { } の中で const を使って宣言した変数は、そのブロックを抜けたあとも参照できる。',
          choices: ['正しい', '誤り'],
          answer: 1,
          explanation: 'const は let と同じくブロックスコープを持つ。ブロックの外から参照すると ReferenceError になる。',
          tags: ['変数とスコープ']
        },
        {
          no: 3,
          text: '三項演算子「条件 ? 式1 : 式2」は、条件が false のときに式1を評価する。',
          choices: ['正しい', '誤り'],
          answer: 1,
          explanation: '条件が true のときに式1、false のときに式2 が評価される。',
          tags: ['演算子']
        },
        {
          no: 4,
          text: '引数を受け取らないアロー関数は、() => 式 のように空の丸かっこを書いて定義する。',
          choices: ['正しい', '誤り'],
          answer: 0,
          explanation: '引数が1つのときは丸かっこを省略できるが、引数がないときや2つ以上のときは丸かっこが必要。',
          tags: ['関数']
        },
        {
          no: 5,
          text: '配列の length プロパティは、最後の要素のインデックスと同じ値を返す。',
          choices: ['正しい', '誤り'],
          answer: 1,
          explanation: 'インデックスは 0 から始まるため、length は最後の要素のインデックスより 1 大きい。最後の要素は arr[arr.length - 1] で取得する。',
          tags: ['配列操作']
        },
        {
          no: 6,
          text: 'function キーワードで宣言した関数（関数宣言）は、宣言より前の行で呼び出すことができる。',
          choices: ['正しい', '誤り'],
          answer: 0,
          explanation: '関数宣言は巻き上げ（ホイスティング）されるため、同じスコープ内であれば宣言より前から呼び出せる。',
          tags: ['関数']
        }
      ]
    },
    {
      no: 2,
      layout: 'split',
      lead: '次の記述は JavaScript の関数や組み込みオブジェクトについて説明したものである。[  ] に入れる適切な字句を、解答群の中から選べ。',
      shared: {
        text: `1. オブジェクトのプロパティを obj.key のように参照する方法を [[7]] という。
2. Date オブジェクトから4桁の西暦を取得するメソッドは [[8]] である。
3. 配列の中で、条件を満たす最初の要素のインデックスを返すメソッドは [[9]] である。
4. Promise が成功したときの処理は [[10]] メソッドに、失敗したときの処理は catch メソッドに登録する。
5. function f(a, b = 10) のように仮引数に値を指定しておくと、引数が省略されたときにその値が使われる。この値を [[11]] という。`
      },
      questions: [
        {
          no: 7,
          choices: ['ブラケット記法', 'ドット記法', '分割代入', 'テンプレート記法'],
          answer: 1,
          explanation: '. でつないでプロパティを参照するのがドット記法。obj[\'key\'] のように角かっこを使うのがブラケット記法。',
          tags: ['オブジェクトの基礎']
        },
        {
          no: 8,
          choices: ['getYear()', 'getDate()', 'getFullYear()', 'getTime()'],
          answer: 2,
          explanation: 'getFullYear() は 2027 のような4桁の年を返す。getDate() は日、getTime() は1970年1月1日からのミリ秒を返す。getYear() は古い仕様で使わない。',
          tags: ['組み込みオブジェクト']
        },
        {
          no: 9,
          choices: ['findIndex', 'find', 'some', 'indexOf'],
          answer: 0,
          explanation: 'findIndex は条件（関数）を満たす最初の要素のインデックスを返す。find は要素そのもの、some は true / false を返す。indexOf は条件ではなく値を指定して探す。',
          tags: ['配列操作']
        },
        {
          no: 10,
          choices: ['finally', 'resolve', 'await', 'then'],
          answer: 3,
          explanation: 'Promise が成功したときは then、失敗したときは catch、どちらの場合も最後に実行したい処理は finally に登録する。',
          tags: ['非同期処理の基礎']
        },
        {
          no: 11,
          choices: ['既定値（デフォルト引数）', '戻り値', '残余引数', '実引数'],
          answer: 0,
          explanation: '仮引数に = で指定した値は、引数が省略された（undefined の）ときに使われる既定値になる。',
          tags: ['関数']
        }
      ]
    },
    {
      no: 3,
      layout: 'split',
      lead: '次のプログラムを実行したとき、console.log によって出力される値を、解答群の中から選べ。',
      shared: {
        code: `const temps = [18, 23, 15, 27, 21];
const [min, max] = [Math.min(...temps), Math.max(...temps)];

console.log(max - min);
console.log(temps.findIndex(t => t > 20));
console.log(temps.slice(1, 3));
console.log(temps.every(t => t > 10) ? 'OK' : 'NG');
console.log([...temps].sort((a, b) => a - b)[2]);
console.log(temps.reduce((acc, t) => t >= 20 ? acc + 1 : acc, 0));`,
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
          choices: ['12', '9', '27', '15'],
          answer: 0,
          explanation: 'Math.min と Math.max にスプレッド構文で配列を展開して渡し、最小 15 と最大 27 を分割代入で受け取る。27 - 15 = 12。',
          tags: ['配列操作', '組み込みオブジェクト']
        },
        {
          no: 13,
          choices: ['3', '-1', '1', '0'],
          answer: 2,
          explanation: 'findIndex は条件を満たす最初の要素のインデックスを返す。20 より大きい最初の要素は 23 で、インデックスは 1。',
          tags: ['配列操作']
        },
        {
          no: 14,
          choices: ['[ 18, 23 ]', '[ 23, 15, 27 ]', '[ 15, 27 ]', '[ 23, 15 ]'],
          answer: 3,
          explanation: 'slice(1, 3) はインデックス 1 から 3 の手前まで（1 と 2）を取り出す。終わりの位置は含まれない。',
          tags: ['配列操作']
        },
        {
          no: 15,
          choices: ['NG', 'OK', 'true', 'undefined'],
          answer: 1,
          explanation: 'every はすべての要素が条件を満たすときに true を返す。すべて 10 より大きいので true で、三項演算子により OK が出力される。',
          tags: ['配列操作', '演算子']
        },
        {
          no: 16,
          choices: ['18', '15', '23', '21'],
          answer: 3,
          explanation: '[...temps] でコピーを作ってから昇順に並べると [15, 18, 21, 23, 27]。インデックス 2 は 21。元の temps の順番は変わらない。',
          tags: ['配列操作']
        },
        {
          no: 17,
          choices: ['2', '3', '4', '71'],
          answer: 1,
          explanation: 'reduce の累計 acc を、20 以上の要素のときだけ 1 増やす。23、27、21 の3つが該当する。',
          tags: ['配列操作', '演算子']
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
          code: `const user = { name: 'Rin', profile: { age: 17 } };
const label = user.profile.age >= 18 ? '大人' : '子ども';
console.log(\`\${user.name}は\${label}\`);`,
          choices: ['「Rinは大人」が表示される。', '「Rinは子ども」が表示される。', '「${user.name}は子ども」が表示される。', '「undefinedは子ども」が表示される。'],
          answer: 1,
          explanation: 'ドット記法をつなげて入れ子のオブジェクトの age（17）を参照する。18 未満なので label は 子ども。テンプレートリテラルの ${ } に変数の値が埋め込まれる。',
          tags: ['オブジェクトの基礎', '演算子']
        },
        {
          no: 19,
          text: '次のプログラムを実行した結果として、正しいものはどれか。',
          code: `let out = '';
for (let i = 1; i <= 3; i++) {
    for (let j = 1; j <= 3; j++) {
        if (j > i) {
            break;
        }
        out += j;
    }
    out += '|';
}
console.log(out);`,
          choices: ['「123|123|123|」が表示される。', '「1|2|3|」が表示される。', '「1|12|123|」が表示される。', '「1|12|」が表示される。'],
          answer: 2,
          explanation: 'break が抜けるのは内側の for だけで、外側のループは続く。i が 1 のとき 1、2 のとき 12、3 のとき 123 が追加され、そのたびに | が付く。',
          tags: ['制御構文']
        },
        {
          no: 20,
          text: '次のプログラムを実行した結果として、正しいものはどれか。',
          code: `let msg = 'global';
function show() {
    console.log(msg);
}
function test() {
    let msg = 'local';
    show();
}
test();`,
          choices: ['「local」が表示される。', '「global」が表示される。', '「undefined」が表示される。', 'ReferenceError が発生する。'],
          answer: 1,
          explanation: '関数が参照する変数は、呼び出した場所ではなく関数を定義した場所で決まる（レキシカルスコープ）。show は外側で定義されているので、test の中の msg ではなく外側の msg を表示する。',
          tags: ['変数とスコープ', '関数']
        },
        {
          no: 21,
          text: '次のプログラムを実行した結果として、正しいものはどれか。',
          code: `let a = 1;
let b = 2;
[a, b] = [b, a];
const [x = 10, y = 20] = [a];
console.log(a, b, x, y);`,
          choices: ['「2 1 10 20」が表示される。', '「1 2 1 20」が表示される。', '「2 1 2 undefined」が表示される。', '「2 1 2 20」が表示される。'],
          answer: 3,
          explanation: '[a, b] = [b, a] は分割代入による値の入れ替えで、a が 2、b が 1 になる。[a] には要素が1つしかないので、x には 2 が入り、y は既定値の 20 になる。',
          tags: ['配列操作']
        },
        {
          no: 22,
          text: '次のプログラムを実行した結果として、正しいものはどれか。',
          code: `const fruits = ['kiwi', 'banana', 'fig', 'melon'];
fruits.sort((p, q) => p.length - q.length);
let text = '';
fruits.forEach((f, i) => {
    if (i % 2 === 0) {
        text += f[0];
    }
});
console.log(text);`,
          choices: ['「kb」が表示される。', '「fkmb」が表示される。', '「fm」が表示される。', '「km」が表示される。'],
          answer: 2,
          explanation: 'sort に比較関数を渡し、文字数の少ない順に [fig, kiwi, melon, banana] と並べ替える。forEach の第2引数 i はインデックス。i が 0 と 2 の要素の先頭文字 f と m がつながる。',
          tags: ['配列操作', '関数']
        },
        {
          no: 23,
          text: '次のプログラムを実行した結果として、正しいものはどれか。',
          code: `let result = '';
result += 'A';
Promise.resolve().then(() => {
    result += 'B';
    console.log(result);
});
result += 'C';`,
          choices: ['「ABC」が表示される。', '「ACB」が表示される。', '「AC」が表示される。', '「BAC」が表示される。'],
          answer: 1,
          explanation: 'then に登録した関数は、今実行中の処理がすべて終わってから呼び出される。先に A と C が追加され、そのあと B が追加されて ACB が表示される。',
          tags: ['非同期処理の基礎']
        },
        {
          no: 24,
          text: '次のプログラムを実行した結果として、正しいものはどれか。',
          code: `const d = new Date(2027, 0, 24);
const names = ['日', '月', '火', '水', '木', '金', '土'];
console.log(names[d.getDay()] + '曜日');`,
          choices: ['「土曜日」が表示される。', '「月曜日」が表示される。', '「金曜日」が表示される。', '「日曜日」が表示される。'],
          answer: 3,
          explanation: '2027年1月24日は日曜日で、getDay() は日曜日を 0 として返す。配列 names のインデックス 0 は 日。',
          tags: ['組み込みオブジェクト', '配列操作']
        }
      ]
    },
    {
      no: 5,
      layout: 'split',
      lead: '次のプログラムを実行したとき、console.log によって出力される値を、解答群の中から選べ。',
      shared: {
        code: `const text = 'the cat and the dog and the bird';
const words = text.split(' ');
console.log(words.length);

const count = {};
for (const w of words) {
    count[w] = (count[w] || 0) + 1;
}
console.log(count.the, count['dog']);

const unique = words.filter((w, i) => words.indexOf(w) === i);
console.log(unique.join(' '));

const longest = words.reduce((a, b) => b.length > a.length ? b : a);
console.log(longest);

const keys = [];
for (const key in count) {
    if (count[key] >= 2) {
        keys.push(key.toUpperCase());
    }
}
console.log(keys);`,
        marks: [
          {
            line: 3,
            label: '(25)'
          },
          {
            line: 9,
            label: '(26)'
          },
          {
            line: 12,
            label: '(27)'
          },
          {
            line: 15,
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
          choices: ['5', '8', '32', '6'],
          answer: 1,
          explanation: 'split(\' \') で空白ごとに区切った配列を作る。単語は8つ。32 は文字列 text の文字数。',
          tags: ['配列操作']
        },
        {
          no: 26,
          choices: ['3 1', '2 1', '3 undefined', '1 1'],
          answer: 0,
          explanation: 'count[w] || 0 で、初めて出た単語は 0 から数え始める。the は3回、dog は1回。ドット記法とブラケット記法のどちらでも同じプロパティを参照できる。',
          tags: ['オブジェクトの基礎']
        },
        {
          no: 27,
          choices: ['cat dog bird', 'the and', 'the cat and dog bird', 'the cat and the dog and the bird'],
          answer: 2,
          explanation: 'indexOf(w) は最初に現れた位置を返す。今のインデックス i と一致するのは初登場のときだけなので、重複を除いた単語が出現順に残る。',
          tags: ['配列操作', '関数']
        },
        {
          no: 28,
          choices: ['the', 'cat', '4', 'bird'],
          answer: 3,
          explanation: 'reduce で、より長い単語を残していく。3文字の単語のあとに4文字の bird が現れて置き換わる。初期値を省略した場合は最初の要素が初期値になる。',
          tags: ['配列操作', '演算子']
        },
        {
          no: 29,
          choices: ['[ \'the\', \'and\' ]', '[ \'THE\', \'AND\' ]', '[ \'THE\', \'AND\', \'CAT\' ]', '[]'],
          answer: 1,
          explanation: 'for...in で count のキーを順に取り出し、2回以上出た the と and を大文字にして追加する。',
          tags: ['制御構文', 'オブジェクトの基礎']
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
            body: '次のプログラムは、合計金額と人数を入力して、1人あたりの支払額を計算する割り勘プログラムである。入力の待ち受けには、Promise と async / await を使う。'
          },
          {
            id: 'spec',
            title: '仕様の詳細',
            body: `・合計金額と人数を順に入力する。どちらも1以上の整数でない場合は「1以上の整数を入力してください。」と表示し、同じ項目の入力に戻る。
・1人あたりの支払額は、合計金額 ÷ 人数 を10円単位に切り上げた金額とする。
・集金額（1人あたりの支払額 × 人数）と、集金額から合計金額を引いた余りもあわせて表示する。
・最後に「続けて計算しますか」と尋ね、y または Y を入力した場合は最初から計算を繰り返す。それ以外の入力では「終了します。」と表示して終了する。`
          },
          {
            id: 'ex1',
            title: '実行例①',
            body: `合計金額を入力してください：3000
人数を入力してください：4
1人あたり 750円（集金額 3000円、余り 0円）
続けて計算しますか（y/n）：Y
合計金額を入力してください：10000
人数を入力してください：3
1人あたり 3340円（集金額 10020円、余り 20円）
続けて計算しますか（y/n）：n
終了します。`
          },
          {
            id: 'ex2',
            title: '実行例②',
            body: `合計金額を入力してください：abc
1以上の整数を入力してください。
合計金額を入力してください：-500
1以上の整数を入力してください。
合計金額を入力してください：5000
人数を入力してください：2.5
1以上の整数を入力してください。
人数を入力してください：0
1以上の整数を入力してください。
人数を入力してください：3
1人あたり 1670円（集金額 5010円、余り 10円）
続けて計算しますか（y/n）：n
終了します。`
          },
          {
            id: 'ex3',
            title: '実行例③',
            body: `合計金額を入力してください：1000
人数を入力してください：1
1人あたり 1000円（集金額 1000円、余り 0円）
続けて計算しますか（y/n）：yes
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

// 1以上の整数ならその数値を、そうでなければ null を返す
function toPositiveInt(text) {
    const n = Number(text);
    return [[30]] ? n : null;
}

// 1以上の整数が入力されるまで繰り返し質問する
async function askNumber(question) {
    while (true) {
        const n = toPositiveInt([[31]]);
        if (n !== null) {
            return n;
        }
        console.log('1以上の整数を入力してください。');
    }
}

async function main() {
    [[32]] {
        const total = await askNumber('合計金額を入力してください：');
        const people = await askNumber('人数を入力してください：');
        const perPerson = [[33]];
        const collected = perPerson * people;
        console.log(\`1人あたり \${perPerson}円（集金額 \${collected}円、余り \${collected - total}円）\`);
    } while ((await ask('続けて計算しますか（y/n）：')).[[34]] === 'y');
    console.log('終了します。');
    rl.close();
}

main();`
          }
        ]
      },
      questions: [
        {
          no: 30,
          choices: ['n > 0', '!Number.isNaN(n)', 'Number.isInteger(n) || n > 0', 'Number.isInteger(n) && n > 0'],
          answer: 3,
          explanation: '整数であり、かつ 1 以上（0 より大きい）という2つの条件を && でつなぐ。n > 0 だけでは 2.5 を、|| では -500 を受け付けてしまう（実行例②）。',
          tags: ['演算子']
        },
        {
          no: 31,
          choices: ['ask(question)', 'await ask(question)', 'await question', 'question'],
          answer: 1,
          explanation: 'ask は Promise を返すため、await を付けて入力された文字列を受け取る。await を付けないと Promise オブジェクトそのものが渡され、数値に変換できない。',
          tags: ['非同期処理の基礎']
        },
        {
          no: 32,
          choices: ['do', 'while (true)', 'if (true)', 'for (;;)'],
          answer: 0,
          explanation: '末尾の } while (条件); と組み合わせる do...while 文。処理を先に1回実行してから、続けるかどうかを判定する。',
          tags: ['制御構文']
        },
        {
          no: 33,
          choices: [
            'Math.round(total / people / 10) * 10',
            'Math.ceil(total / people) * 10',
            'Math.floor(total / people / 10) * 10',
            'Math.ceil(total / people / 10) * 10'
          ],
          answer: 3,
          explanation: '10円単位に切り上げるには、10 で割ってから Math.ceil で切り上げ、10 を掛けて戻す。10000 ÷ 3 = 3333.3… → 333.3… → 334 → 3340。',
          tags: ['組み込みオブジェクト']
        },
        {
          no: 34,
          choices: ['toUpperCase()', 'toLowerCase()', 'trim()', 'length'],
          answer: 1,
          explanation: 'toLowerCase() で小文字にそろえてから \'y\' と比べるので、Y を入力しても続けられる（実行例①）。yes は y と一致しないので終了する（実行例③）。',
          tags: ['組み込みオブジェクト']
        }
      ]
    }
  ]
};
