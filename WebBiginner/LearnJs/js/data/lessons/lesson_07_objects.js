/* ── Lesson 07: オブジェクト ── */
const LESSON_07 = {
  id: 'objects', label: 'オブジェクト', icon: '🗂️',
  chapter: 3, chapterName: '第3章 関数と構造',
  terms: ['オブジェクト (Object)', 'null と undefined', 'typeof'],
  slides: [
    {
      title: 'オブジェクトの基本',
      html: `
          <p>キー（名前）と値のペアでデータを構造化する。</p>
          <div class="ls-code"><span style="color:#c792ea;">const</span> user = {
  name: <span style="color:#c3e88d;">"Alice"</span>,
  age: <span style="color:#f78c6c;">25</span>,
  isAdmin: <span style="color:#c792ea;">false</span>
};

<span style="color:#c792ea;">console</span>.log(user.name);    <span style="color:#546e7a;">// Alice</span>
<span style="color:#c792ea;">console</span>.log(user.age);     <span style="color:#546e7a;">// 25</span>
<span style="color:#c792ea;">console</span>.log(user.isAdmin); <span style="color:#546e7a;">// false</span></div>`
    },
    {
      title: 'プロパティの追加と変更',
      html: `
          <p>作成後もプロパティを追加・変更できる。</p>
          <div class="ls-code"><span style="color:#c792ea;">const</span> cat = { name: <span style="color:#c3e88d;">"たま"</span> };

cat.age = <span style="color:#f78c6c;">3</span>;          <span style="color:#546e7a;">// 追加</span>
cat.name = <span style="color:#c3e88d;">"みけ"</span>;   <span style="color:#546e7a;">// 変更</span>

<span style="color:#c792ea;">console</span>.log(cat.name); <span style="color:#546e7a;">// みけ</span>
<span style="color:#c792ea;">console</span>.log(cat.age);  <span style="color:#546e7a;">// 3</span></div>
          <div class="ls-note">💡 const でもプロパティは変更できる。変数の参照先を変えるのが NG なだけ。</div>`
    },
    {
      title: 'メソッド（オブジェクト内の関数）',
      html: `
          <p>オブジェクトに関数（メソッド）を持たせることもできる。</p>
          <div class="ls-code"><span style="color:#c792ea;">const</span> calc = {
  add: (a, b) => a + b,
  mul: (a, b) => a * b
};

<span style="color:#c792ea;">console</span>.log(calc.add(<span style="color:#f78c6c;">3</span>, <span style="color:#f78c6c;">4</span>)); <span style="color:#546e7a;">// 7</span>
<span style="color:#c792ea;">console</span>.log(calc.mul(<span style="color:#f78c6c;">3</span>, <span style="color:#f78c6c;">4</span>)); <span style="color:#546e7a;">// 12</span></div>
          <div class="ls-note">✅ オブジェクトのメソッドは <code>オブジェクト名.メソッド名()</code> で呼び出す。</div>`
    }
  ],
  challenge: {
    type: 'console',
    taskTitle: '🎯 商品オブジェクトを作ろう',
    taskDesc: 'name="りんご", price=150, stock=30 を持つ product オブジェクトを作って、"りんご" と "150円" と "在庫: 30" を出力しよう！',
    useConcepts: ['const', 'オブジェクト', 'console.log'],
    expected: 'りんご\n150円\n在庫: 30',
    requirements: [
      { desc: '1行目が "りんご"',  line: 0, value: 'りんご',  pts: 33 },
      { desc: '2行目が "150円"',   line: 1, value: '150円',   pts: 34 },
      { desc: '3行目が "在庫: 30"', line: 2, value: '在庫: 30', pts: 33 },
    ],
    hint: 'const product = {\n  name: "りんご",\n  price: 150,\n  stock: 30\n};\nconsole.log(product.name);\nconsole.log(product.price + "円");\nconsole.log("在庫: " + product.stock);',
    answer: 'const product = {\n  name: "りんご",\n  price: 150,\n  stock: 30\n};\nconsole.log(product.name);\nconsole.log(product.price + "円");\nconsole.log("在庫: " + product.stock);',
    starter: '// product オブジェクトを定義しよう\n\n// 3つの情報を出力しよう\n'
  }
};
