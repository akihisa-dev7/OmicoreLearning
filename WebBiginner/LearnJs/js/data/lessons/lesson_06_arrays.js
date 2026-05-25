/* ── Lesson 06: 配列 ── */
const LESSON_06 = {
  id: 'arrays', label: '配列', icon: '📋',
  chapter: 3, chapterName: '第3章 関数と構造',
  terms: ['配列 (Array)', 'インデックス', 'forEach', 'map', 'filter', 'コールバック関数'],
  slides: [
    {
      title: '配列の基本',
      html: `
          <p>複数の値を1つの変数にまとめて管理できる。</p>
          <div class="ls-code"><span style="color:#c792ea;">const</span> colors = [<span style="color:#c3e88d;">"red"</span>, <span style="color:#c3e88d;">"green"</span>, <span style="color:#c3e88d;">"blue"</span>];

<span style="color:#c792ea;">console</span>.log(colors[<span style="color:#f78c6c;">0</span>]);  <span style="color:#546e7a;">// red（最初は0番）</span>
<span style="color:#c792ea;">console</span>.log(colors[<span style="color:#f78c6c;">2</span>]);  <span style="color:#546e7a;">// blue</span>
<span style="color:#c792ea;">console</span>.log(colors.length); <span style="color:#546e7a;">// 3</span></div>
          <div class="ls-note">💡 インデックスは 0 から始まる！</div>`
    },
    {
      title: '配列の操作',
      html: `
          <p>要素の追加・削除ができる。</p>
          <div class="ls-code"><span style="color:#c792ea;">const</span> nums = [<span style="color:#f78c6c;">1</span>, <span style="color:#f78c6c;">2</span>, <span style="color:#f78c6c;">3</span>];
nums.push(<span style="color:#f78c6c;">4</span>);      <span style="color:#546e7a;">// 末尾に追加 → [1,2,3,4]</span>
nums.pop();       <span style="color:#546e7a;">// 末尾を削除 → [1,2,3]</span>
nums.unshift(<span style="color:#f78c6c;">0</span>); <span style="color:#546e7a;">// 先頭に追加 → [0,1,2,3]</span>
<span style="color:#c792ea;">console</span>.log(nums.length); <span style="color:#546e7a;">// 4</span></div>`
    },
    {
      title: 'forEach で全要素を処理',
      html: `
          <p><code>forEach</code> で各要素に対して処理を行う。</p>
          <div class="ls-code"><span style="color:#c792ea;">const</span> fruits = [<span style="color:#c3e88d;">"apple"</span>, <span style="color:#c3e88d;">"banana"</span>, <span style="color:#c3e88d;">"cherry"</span>];

fruits.forEach(fruit => {
  <span style="color:#c792ea;">console</span>.log(fruit);
});</div>
          <div class="ls-output">apple
banana
cherry</div>
          <div class="ls-note">✅ for ループより短く書ける。コールバック関数が各要素を受け取る。</div>`
    }
  ],
  challenge: {
    type: 'console',
    taskTitle: '🎯 配列の合計を計算しよう',
    taskDesc: '[10, 20, 30, 40, 50] の合計を計算して出力しよう！（期待値: 150）',
    useConcepts: ['const', 'forEach または for', '+='],
    expected: '150',
    requirements: [
      { desc: '"150" が出力される', line: 0, value: '150', pts: 100 },
    ],
    hint: 'const nums = [10, 20, 30, 40, 50];\nlet sum = 0;\nnums.forEach(n => {\n  sum += n;\n});\nconsole.log(sum);',
    answer: 'const nums = [10, 20, 30, 40, 50];\nlet sum = 0;\nnums.forEach(n => {\n  sum += n;\n});\nconsole.log(sum);',
    starter: 'const nums = [10, 20, 30, 40, 50];\n// sum 変数に全要素を足し合わせて出力しよう\n'
  }
};
