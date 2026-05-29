/* ── chapters.js  各章のデータ ── */

const CHAPTERS = [

  /* ════════════════════════════════════════
     Chapter 0 — HTML で画面の骨組みを作る
     type: 'html'  ユーザーは HTML を書く
     ════════════════════════════════════════ */
  {
    id: 0,
    type: 'html',
    title: '第1章：HTML で画面の骨組みを作る',
    goal: 'テトリスに必要な HTML の骨格を書こう。Canvas・スコア・レベル・ネクストピースの表示エリアを用意する。',
    steps: [
      {
        num: '01',
        title: 'テトリスに必要な要素',
        body: 'テトリスの画面には <code>#board</code>（ゲームボード）、<code>#score</code>（スコア）、<code>#level</code>（レベル）、<code>#next-canvas</code>（次のピース）の4つが必要です。',
      },
      {
        num: '02',
        title: 'canvas タグ',
        body: '<code>&lt;canvas&gt;</code> は JavaScript で図形を描くための要素。テトリスのブロックはすべてここに描きます。<code>id="board"</code> を付けてJSから参照できるようにしましょう。',
      },
      {
        num: '03',
        title: 'レイアウト構造',
        body: '<code>#app</code> の中を「ゲームボード側」と「情報パネル側」に分けます。<code>.board-wrap</code> の中に canvas とゲームオーバー画面を、<code>#info</code> の中にスコア等を入れます。',
      },
    ],
    starterCode:
`<!-- ゲーム全体を包む div -->
<div id="app">

  <!-- ゲームボード側 -->
  <div class="board-wrap">

    <!-- ゲームボード（Canvas）を書こう -->
    <!-- ここに書こう -->

    <!-- ゲームオーバー画面（最初は非表示） -->
    <div id="gameover-screen" style="display:none;">
      <h2>GAME OVER</h2>
      <button id="restart-btn" onclick="restart()">もう一度</button>
    </div>

  </div><!-- /board-wrap -->

  <!-- 情報パネル -->
  <div id="info">

    <!-- スコア表示 -->
    <div class="info-box">
      <div class="info-label">SCORE</div>
      <!-- ここに書こう：id="score" で中身は 0 -->
    </div>

    <!-- レベル表示 -->
    <div class="info-box">
      <div class="info-label">LEVEL</div>
      <!-- ここに書こう：id="level" で中身は 1 -->
    </div>

    <!-- ネクストピース -->
    <div class="info-box">
      <h3>NEXT</h3>
      <!-- ここに書こう：id="next-canvas", width="90", height="90" の canvas -->
    </div>

  </div><!-- /info -->

</div><!-- /app -->`,

    solution:
`<!-- ゲーム全体を包む div -->
<div id="app">

  <!-- ゲームボード側 -->
  <div class="board-wrap">
    <canvas id="board"></canvas>
    <div id="gameover-screen" style="display:none;">
      <h2>GAME OVER</h2>
      <button id="restart-btn" onclick="restart()">もう一度</button>
    </div>
  </div>

  <!-- 情報パネル -->
  <div id="info">
    <div class="info-box">
      <div class="info-label">SCORE</div>
      <div class="info-value" id="score">0</div>
    </div>
    <div class="info-box">
      <div class="info-label">LEVEL</div>
      <div class="info-value" id="level">1</div>
    </div>
    <div class="info-box">
      <h3>NEXT</h3>
      <canvas id="next-canvas" width="90" height="90"></canvas>
    </div>
  </div>

</div>`,

    hints: [
      '`<canvas id="board"></canvas>` と書くだけでOK。サイズはJavaScriptで設定します。',
      'スコアとレベルは `<div class="info-value" id="score">0</div>` の形で書きます。',
      'ネクストキャンバスは `<canvas id="next-canvas" width="90" height="90"></canvas>` です。',
    ],
  },

  /* ════════════════════════════════════════
     Chapter 1 — 定数を定義する
     ════════════════════════════════════════ */
  {
    id: 1,
    type: 'js',
    title: '第2章：定数を定義しよう',
    goal: 'テトリスで使う基本的な数値・色・ピース形状・スコアを定数として定義しよう。',
    steps: [
      {
        num: '01',
        title: 'なぜ定数を使うの？',
        body: '10×20 のマス目、1マス30px… これを毎回直接書くと変更が大変です。<code>const COLS = 10;</code> のように定数にすると、1か所を直すだけで全体に反映されます。',
      },
      {
        num: '02',
        title: 'PIECES — 2次元配列でピース形状を表現',
        body: 'ピースの形は <code>0</code>（空）と <code>番号</code>（ブロック）の2次元配列で表します。<br>例：I ピース <code>[[1,1,1,1]]</code>、O ピース <code>[[2,2],[2,2]]</code>',
      },
      {
        num: '03',
        title: 'COLORS と SCORES',
        body: '<code>COLORS[id]</code> でピースの色を取得します。<code>null</code> を最初に入れて index 0 は空にします。スコアは同時消去ライン数でボーナスが変わります。',
      },
    ],
    starterCode:
`// ── ゲームの基本定数 ──
const COLS  = /* ここに書こう：横マス数 10 */;
const ROWS  = /* ここに書こう：縦マス数 20 */;
const BLOCK = /* ここに書こう：1マスのピクセル数 30 */;

// ── ピースの色（index 0 は null） ──
const COLORS = [
  null,
  '#00f0f0', // I: シアン
  '#f0a000', // O: オレンジ
  '#a000f0', // T: パープル
  '#00f000', // S: グリーン
  '#f00000', // Z: レッド
  '#0000f0', // J: ブルー
  '#f0f000', // L: イエロー
];

// ── ピース形状（index 0 は null） ──
const PIECES = [
  null,
  /* ここに書こう：I ピース [[1,1,1,1]] */,
  [[2,2],[2,2]],             // O
  [[0,3,0],[3,3,3]],         // T
  [[0,4,4],[4,4,0]],         // S
  [[5,5,0],[0,5,5]],         // Z
  [[6,0,0],[6,6,6]],         // J
  [[0,0,7],[7,7,7]],         // L
];

// ── ライン消去スコア（0〜4ライン同時） ──
const SCORES = [0, 100, 300, /* ここに書こう：3ライン同時 500 */, 800];

// ── canvas の取得とサイズ設定 ──
const canvas = document.getElementById('board');
const ctx    = canvas.getContext('2d');
const nCv    = document.getElementById('next-canvas');
const nCtx   = nCv.getContext('2d');
canvas.width  = /* ここに書こう：COLS * BLOCK */;
canvas.height = /* ここに書こう：ROWS * BLOCK */;`,

    solution:
`const COLS  = 10;
const ROWS  = 20;
const BLOCK = 30;

const COLORS = [
  null,
  '#00f0f0','#f0a000','#a000f0',
  '#00f000','#f00000','#0000f0','#f0f000'
];

const PIECES = [
  null,
  [[1,1,1,1]],
  [[2,2],[2,2]],
  [[0,3,0],[3,3,3]],
  [[0,4,4],[4,4,0]],
  [[5,5,0],[0,5,5]],
  [[6,0,0],[6,6,6]],
  [[0,0,7],[7,7,7]]
];

const SCORES = [0, 100, 300, 500, 800];

const canvas = document.getElementById('board');
const ctx    = canvas.getContext('2d');
const nCv    = document.getElementById('next-canvas');
const nCtx   = nCv.getContext('2d');
canvas.width  = COLS  * BLOCK;
canvas.height = ROWS  * BLOCK;`,

    hints: [
      '`COLS = 10`, `ROWS = 20`, `BLOCK = 30` です。',
      'I ピースは横1列4マスなので `[[1,1,1,1]]` — 外側の `[]` が「行」、内側が「各マス」です。',
      '`canvas.width = COLS * BLOCK` → 10 × 30 = 300px になります。',
    ],
  },

  /* ════════════════════════════════════════
     Chapter 2 — ボードと変数を初期化する
     ════════════════════════════════════════ */
  {
    id: 2,
    type: 'js',
    title: '第3章：ボードと変数を初期化しよう',
    goal: 'ゲームの「盤面（board）」を2次元配列で作る関数と、ランダムなピースを生成する関数を書こう。',
    steps: [
      {
        num: '01',
        title: 'board は 2次元配列',
        body: '盤面は「行×列」の2次元配列。全マスを <code>0</code>（空）で初期化します。<br><code>Array.from({length: ROWS}, () => Array(COLS).fill(0))</code> で作れます。',
      },
      {
        num: '02',
        title: 'ランダムなピースを生成',
        body: '<code>Math.random()</code> で 1〜7 のランダムな index を選び、そのピース形状と初期位置を返します。初期 X は盤面中央、初期 Y は 0（上端）です。',
      },
      {
        num: '03',
        title: 'ゲーム変数を宣言する',
        body: '<code>let board, cur, next, score, level, lines, animId, dropCnt, lastTime, dead;</code> をまとめて宣言します。これらは <code>restart()</code> で毎回初期化されます。',
      },
    ],
    starterCode:
`const COLS  = 10;
const ROWS  = 20;
const BLOCK = 30;
const COLORS = [null,'#00f0f0','#f0a000','#a000f0','#00f000','#f00000','#0000f0','#f0f000'];
const PIECES = [null,[[1,1,1,1]],[[2,2],[2,2]],[[0,3,0],[3,3,3]],[[0,4,4],[4,4,0]],[[5,5,0],[0,5,5]],[[6,0,0],[6,6,6]],[[0,0,7],[7,7,7]]];
const SCORES = [0, 100, 300, 500, 800];
const canvas = document.getElementById('board');
const ctx    = canvas.getContext('2d');
const nCv    = document.getElementById('next-canvas');
const nCtx   = nCv.getContext('2d');
canvas.width  = COLS * BLOCK;
canvas.height = ROWS * BLOCK;

// ── ゲーム変数 ──
let board, cur, next, score, level, lines, animId, dropCnt, lastTime, dead;

// ── 空のボードを作る関数 ──
function newBoard() {
  // ここに書こう：ROWS 行 × COLS 列、全マス 0 の2次元配列を返す
}

// ── ランダムなピースを生成する関数 ──
function randPiece() {
  const idx = Math.floor(Math.random() * (PIECES.length - 1)) + 1;
  return {
    shape: PIECES[idx],
    // ここに書こう：x は盤面中央（Math.floor(COLS/2) - Math.ceil(shape[0].length/2)）
    x: Math.floor(COLS/2) - Math.ceil(/* ここに書こう：PIECES[idx][0].length */ / 2),
    y: 0,
    id: idx
  };
}

// 動作確認：ボードを作って console に表示してみよう
const testBoard = newBoard();
console.log('行数:', testBoard.length, '列数:', testBoard[0].length);`,

    solution:
`const COLS  = 10;
const ROWS  = 20;
const BLOCK = 30;
const COLORS = [null,'#00f0f0','#f0a000','#a000f0','#00f000','#f00000','#0000f0','#f0f000'];
const PIECES = [null,[[1,1,1,1]],[[2,2],[2,2]],[[0,3,0],[3,3,3]],[[0,4,4],[4,4,0]],[[5,5,0],[0,5,5]],[[6,0,0],[6,6,6]],[[0,0,7],[7,7,7]]];
const SCORES = [0, 100, 300, 500, 800];
const canvas = document.getElementById('board');
const ctx    = canvas.getContext('2d');
const nCv    = document.getElementById('next-canvas');
const nCtx   = nCv.getContext('2d');
canvas.width  = COLS * BLOCK;
canvas.height = ROWS * BLOCK;

let board, cur, next, score, level, lines, animId, dropCnt, lastTime, dead;

function newBoard() {
  return Array.from({length: ROWS}, () => Array(COLS).fill(0));
}

function randPiece() {
  const idx = Math.floor(Math.random() * (PIECES.length - 1)) + 1;
  return {
    shape: PIECES[idx],
    x: Math.floor(COLS/2) - Math.ceil(PIECES[idx][0].length / 2),
    y: 0,
    id: idx
  };
}

const testBoard = newBoard();
console.log('行数:', testBoard.length, '列数:', testBoard[0].length);`,

    hints: [
      '`Array.from({length: ROWS}, () => Array(COLS).fill(0))` で20行×10列の配列が作れます。',
      '`PIECES[idx][0].length` はそのピースの「横マス数」です。',
      '`Math.ceil(3 / 2)` は 2 です（切り上げ）。中央に置くための計算です。',
    ],
  },

  /* ════════════════════════════════════════
     Chapter 3 — 衝突判定と回転
     ════════════════════════════════════════ */
  {
    id: 3,
    type: 'js',
    title: '第4章：衝突判定と回転を実装しよう',
    goal: 'ピースが壁・床・他のブロックに当たるか判定する canMove() と、ピースを回転する rotate() を書こう。',
    steps: [
      {
        num: '01',
        title: 'canMove — 移動できるか判定',
        body: 'ピースのすべてのマス <code>(v)</code> について「盤面外か？または他のブロックと重なるか？」を確認します。<code>every()</code> で全マスを順番にチェックします。',
      },
      {
        num: '02',
        title: '判定の条件式',
        body: '移動可能な条件：<br>① <code>nx >= 0 && nx < COLS</code>（左右の壁内）<br>② <code>ny < ROWS</code>（下の壁内）<br>③ <code>ny < 0 || board[ny][nx] === 0</code>（空マスか盤面外上部）',
      },
      {
        num: '03',
        title: 'rotate — 2次元配列を回転する',
        body: '行列の転置（縦横を入れ替え）+逆順で90度回転できます。<br><code>shape[0].map((_, i) => shape.map(r => r[i]).reverse())</code>',
      },
    ],
    starterCode:
`const COLS  = 10;
const ROWS  = 20;
const BLOCK = 30;
const COLORS = [null,'#00f0f0','#f0a000','#a000f0','#00f000','#f00000','#0000f0','#f0f000'];
const PIECES = [null,[[1,1,1,1]],[[2,2],[2,2]],[[0,3,0],[3,3,3]],[[0,4,4],[4,4,0]],[[5,5,0],[0,5,5]],[[6,0,0],[6,6,6]],[[0,0,7],[7,7,7]]];
const SCORES = [0, 100, 300, 500, 800];
const canvas = document.getElementById('board');
const ctx    = canvas.getContext('2d');
const nCv    = document.getElementById('next-canvas');
const nCtx   = nCv.getContext('2d');
canvas.width  = COLS * BLOCK;
canvas.height = ROWS * BLOCK;
let board, cur, next, score, level, lines, animId, dropCnt, lastTime, dead;
function newBoard() { return Array.from({length: ROWS}, () => Array(COLS).fill(0)); }
function randPiece() {
  const idx = Math.floor(Math.random() * (PIECES.length - 1)) + 1;
  return { shape: PIECES[idx], x: Math.floor(COLS/2) - Math.ceil(PIECES[idx][0].length/2), y: 0, id: idx };
}

// ── 衝突判定 ──
function canMove(shape, x, y) {
  return shape.every((row, dy) =>
    row.every((v, dx) => {
      if (!v) return true; // 空マスはスキップ
      const nx = x + dx, ny = y + dy;
      // ここに書こう：左右の壁内、かつ下の壁内、かつ空マスか盤面外上部
      return /* ここに書こう */;
    })
  );
}

// ── 回転（転置 + 逆順） ──
function rotate(shape) {
  // ここに書こう：shape[0].map((_, i) => shape.map(r => r[i]).reverse())
}

// 動作確認
board = newBoard();
const testShape = [[0,1,0],[1,1,1]]; // T ピース
console.log('中央に置ける？', canMove(testShape, 4, 0));
console.log('壁外はNG？', canMove(testShape, -1, 0));
const rotated = rotate(testShape);
console.log('回転後の行数:', rotated.length, '列数:', rotated[0].length);`,

    solution:
`const COLS  = 10;
const ROWS  = 20;
const BLOCK = 30;
const COLORS = [null,'#00f0f0','#f0a000','#a000f0','#00f000','#f00000','#0000f0','#f0f000'];
const PIECES = [null,[[1,1,1,1]],[[2,2],[2,2]],[[0,3,0],[3,3,3]],[[0,4,4],[4,4,0]],[[5,5,0],[0,5,5]],[[6,0,0],[6,6,6]],[[0,0,7],[7,7,7]]];
const SCORES = [0, 100, 300, 500, 800];
const canvas = document.getElementById('board');
const ctx    = canvas.getContext('2d');
const nCv    = document.getElementById('next-canvas');
const nCtx   = nCv.getContext('2d');
canvas.width  = COLS * BLOCK;
canvas.height = ROWS * BLOCK;
let board, cur, next, score, level, lines, animId, dropCnt, lastTime, dead;
function newBoard() { return Array.from({length: ROWS}, () => Array(COLS).fill(0)); }
function randPiece() {
  const idx = Math.floor(Math.random() * (PIECES.length - 1)) + 1;
  return { shape: PIECES[idx], x: Math.floor(COLS/2) - Math.ceil(PIECES[idx][0].length/2), y: 0, id: idx };
}

function canMove(shape, x, y) {
  return shape.every((row, dy) =>
    row.every((v, dx) => {
      if (!v) return true;
      const nx = x + dx, ny = y + dy;
      return nx >= 0 && nx < COLS && ny < ROWS && (ny < 0 || board[ny][nx] === 0);
    })
  );
}

function rotate(shape) {
  return shape[0].map((_, i) => shape.map(r => r[i]).reverse());
}

board = newBoard();
const testShape = [[0,1,0],[1,1,1]];
console.log('中央に置ける？', canMove(testShape, 4, 0));
console.log('壁外はNG？', canMove(testShape, -1, 0));
const rotated = rotate(testShape);
console.log('回転後の行数:', rotated.length, '列数:', rotated[0].length);`,

    hints: [
      '`nx >= 0 && nx < COLS && ny < ROWS && (ny < 0 || board[ny][nx] === 0)` です。',
      '`ny < 0` は「盤面より上」なので通過OK（spawn時）。',
      '`rotate` は `shape[0].map((_, i) => shape.map(r => r[i]).reverse())` です。',
    ],
  },

  /* ════════════════════════════════════════
     Chapter 4 — ブロックを描画する
     ════════════════════════════════════════ */
  {
    id: 4,
    type: 'js',
    title: '第5章：ブロックを描画しよう',
    goal: '1つのブロックを描く drawBlock() と、盤面全体・ゴーストピース・現在ピースを描く draw() を実装しよう。',
    steps: [
      {
        num: '01',
        title: 'drawBlock — 1マスを塗る',
        body: '1マスは「本体色 + 上部のハイライト + 下部のシャドウ」の3層で立体感を出します。<br><code>ctx.fillRect(px, py, sz, sz)</code> で矩形を塗ります。',
      },
      {
        num: '02',
        title: 'draw — 盤面を描く',
        body: '① 背景を塗りつぶす<br>② グリッド線を薄く引く<br>③ board 配列を走査して各マスを描く<br>④ ゴーストピース（落下先）を半透明で描く<br>⑤ 現在ピースを描く',
      },
      {
        num: '03',
        title: 'ゴーストピースの計算',
        body: '現在の X を固定したまま、<code>canMove()</code> で1つ下に移動できる間 gy を増やし続けます。gy が止まった位置がゴーストの Y 座標です。',
      },
    ],
    starterCode:
`const COLS  = 10;
const ROWS  = 20;
const BLOCK = 30;
const COLORS = [null,'#00f0f0','#f0a000','#a000f0','#00f000','#f00000','#0000f0','#f0f000'];
const PIECES = [null,[[1,1,1,1]],[[2,2],[2,2]],[[0,3,0],[3,3,3]],[[0,4,4],[4,4,0]],[[5,5,0],[0,5,5]],[[6,0,0],[6,6,6]],[[0,0,7],[7,7,7]]];
const SCORES = [0, 100, 300, 500, 800];
const canvas = document.getElementById('board');
const ctx    = canvas.getContext('2d');
const nCv    = document.getElementById('next-canvas');
const nCtx   = nCv.getContext('2d');
canvas.width  = COLS * BLOCK;
canvas.height = ROWS * BLOCK;
let board, cur, next, score, level, lines, animId, dropCnt, lastTime, dead;
function newBoard() { return Array.from({length: ROWS}, () => Array(COLS).fill(0)); }
function randPiece() {
  const idx = Math.floor(Math.random() * (PIECES.length - 1)) + 1;
  return { shape: PIECES[idx], x: Math.floor(COLS/2) - Math.ceil(PIECES[idx][0].length/2), y: 0, id: idx };
}
function canMove(shape, x, y) {
  return shape.every((row, dy) => row.every((v, dx) => {
    if (!v) return true;
    const nx = x + dx, ny = y + dy;
    return nx >= 0 && nx < COLS && ny < ROWS && (ny < 0 || board[ny][nx] === 0);
  }));
}
function rotate(shape) { return shape[0].map((_, i) => shape.map(r => r[i]).reverse()); }

// ── 1マスを描く ──
function drawBlock(c, id, y, x, size) {
  c.fillStyle = COLORS[id];
  const px = x * size + 1, py = y * size + 1, sz = size - 2;
  c.fillRect(px, py, sz, sz);
  // ハイライト（上端を少し明るく）
  c.fillStyle = 'rgba(255,255,255,0.2)';
  c.fillRect(px, py, sz, 3);
  // シャドウ（下端を少し暗く）
  /* ここに書こう：c.fillStyle = 'rgba(0,0,0,0.25)' で下端3pxを塗る */
}

// ── 盤面全体を描く ──
function draw() {
  // 背景
  ctx.fillStyle = '#080812';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // グリッド線
  ctx.strokeStyle = 'rgba(99,102,241,0.07)';
  ctx.lineWidth = 1;
  for (let x = 0; x <= COLS; x++) {
    ctx.beginPath(); ctx.moveTo(x*BLOCK, 0); ctx.lineTo(x*BLOCK, canvas.height); ctx.stroke();
  }
  for (let y = 0; y <= ROWS; y++) {
    ctx.beginPath(); ctx.moveTo(0, y*BLOCK); ctx.lineTo(canvas.width, y*BLOCK); ctx.stroke();
  }

  // 盤面のブロックを描く
  board.forEach((row, y) => row.forEach((v, x) => {
    if (v) /* ここに書こう：drawBlock(ctx, v, y, x, BLOCK) */;
  }));

  // ゴーストピース（落下先）
  let gy = cur.y;
  while (canMove(cur.shape, cur.x, gy + 1)) gy++;
  cur.shape.forEach((row, dy) => row.forEach((v, dx) => {
    if (!v) return;
    ctx.fillStyle = 'rgba(255,255,255,0.1)';
    ctx.fillRect((cur.x+dx)*BLOCK+1, (gy+dy)*BLOCK+1, BLOCK-2, BLOCK-2);
  }));

  // 現在のピース
  /* ここに書こう：cur.shape を走査して drawBlock を呼ぶ */
}

// 動作確認
board = newBoard();
cur = randPiece();
next = randPiece();
draw();`,

    solution:
`const COLS  = 10;
const ROWS  = 20;
const BLOCK = 30;
const COLORS = [null,'#00f0f0','#f0a000','#a000f0','#00f000','#f00000','#0000f0','#f0f000'];
const PIECES = [null,[[1,1,1,1]],[[2,2],[2,2]],[[0,3,0],[3,3,3]],[[0,4,4],[4,4,0]],[[5,5,0],[0,5,5]],[[6,0,0],[6,6,6]],[[0,0,7],[7,7,7]]];
const SCORES = [0, 100, 300, 500, 800];
const canvas = document.getElementById('board');
const ctx    = canvas.getContext('2d');
const nCv    = document.getElementById('next-canvas');
const nCtx   = nCv.getContext('2d');
canvas.width  = COLS * BLOCK;
canvas.height = ROWS * BLOCK;
let board, cur, next, score, level, lines, animId, dropCnt, lastTime, dead;
function newBoard() { return Array.from({length: ROWS}, () => Array(COLS).fill(0)); }
function randPiece() {
  const idx = Math.floor(Math.random() * (PIECES.length - 1)) + 1;
  return { shape: PIECES[idx], x: Math.floor(COLS/2) - Math.ceil(PIECES[idx][0].length/2), y: 0, id: idx };
}
function canMove(shape, x, y) {
  return shape.every((row, dy) => row.every((v, dx) => {
    if (!v) return true;
    const nx = x + dx, ny = y + dy;
    return nx >= 0 && nx < COLS && ny < ROWS && (ny < 0 || board[ny][nx] === 0);
  }));
}
function rotate(shape) { return shape[0].map((_, i) => shape.map(r => r[i]).reverse()); }

function drawBlock(c, id, y, x, size) {
  c.fillStyle = COLORS[id];
  const px = x * size + 1, py = y * size + 1, sz = size - 2;
  c.fillRect(px, py, sz, sz);
  c.fillStyle = 'rgba(255,255,255,0.2)';
  c.fillRect(px, py, sz, 3);
  c.fillStyle = 'rgba(0,0,0,0.25)';
  c.fillRect(px, py + sz - 3, sz, 3);
}

function draw() {
  ctx.fillStyle = '#080812';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = 'rgba(99,102,241,0.07)';
  ctx.lineWidth = 1;
  for (let x = 0; x <= COLS; x++) {
    ctx.beginPath(); ctx.moveTo(x*BLOCK,0); ctx.lineTo(x*BLOCK,canvas.height); ctx.stroke();
  }
  for (let y = 0; y <= ROWS; y++) {
    ctx.beginPath(); ctx.moveTo(0,y*BLOCK); ctx.lineTo(canvas.width,y*BLOCK); ctx.stroke();
  }
  board.forEach((row, y) => row.forEach((v, x) => { if (v) drawBlock(ctx, v, y, x, BLOCK); }));
  let gy = cur.y;
  while (canMove(cur.shape, cur.x, gy + 1)) gy++;
  cur.shape.forEach((row, dy) => row.forEach((v, dx) => {
    if (!v) return;
    ctx.fillStyle = 'rgba(255,255,255,0.1)';
    ctx.fillRect((cur.x+dx)*BLOCK+1, (gy+dy)*BLOCK+1, BLOCK-2, BLOCK-2);
  }));
  cur.shape.forEach((row, dy) => row.forEach((v, dx) => {
    if (v) drawBlock(ctx, cur.id, cur.y+dy, cur.x+dx, BLOCK);
  }));
}

board = newBoard();
cur = randPiece();
next = randPiece();
draw();`,

    hints: [
      'シャドウは `c.fillRect(px, py + sz - 3, sz, 3)` で下端3pxを塗ります。',
      '盤面のブロックは `board.forEach((row, y) => row.forEach((v, x) => { if (v) drawBlock(ctx, v, y, x, BLOCK); }))` です。',
      '現在ピースは `cur.shape.forEach((row, dy) => row.forEach((v, dx) => { if (v) drawBlock(ctx, cur.id, cur.y+dy, cur.x+dx, BLOCK); }))` です。',
    ],
  },

  /* ════════════════════════════════════════
     Chapter 5 — ネクストピース描画 + 固定 + ライン消去
     ════════════════════════════════════════ */
  {
    id: 5,
    type: 'js',
    title: '第6章：ピースを固定してライン消去しよう',
    goal: 'ピースを盤面に固定する lock() とネクストピースを描く drawNext() を実装しよう。',
    steps: [
      {
        num: '01',
        title: 'lock — ピースを盤面に書き込む',
        body: 'ピースの各マスを <code>board[y][x] = cur.id</code> で書き込みます。その後、揃ったラインを消去し、スコア・レベルを更新します。',
      },
      {
        num: '02',
        title: 'ライン消去のロジック',
        body: '下から上へ走査して「全マスが埋まっている行」を見つけます。<code>board.splice(y, 1)</code> でその行を削除し、<code>board.unshift(Array(COLS).fill(0))</code> で上に空行を追加します。',
      },
      {
        num: '03',
        title: 'drawNext — ネクストキャンバスに描く',
        body: 'ネクストキャンバス（90×90px）に次のピースを中央揃えで描きます。1マスを <code>18px</code> として描きます。',
      },
    ],
    starterCode:
`const COLS  = 10;
const ROWS  = 20;
const BLOCK = 30;
const COLORS = [null,'#00f0f0','#f0a000','#a000f0','#00f000','#f00000','#0000f0','#f0f000'];
const PIECES = [null,[[1,1,1,1]],[[2,2],[2,2]],[[0,3,0],[3,3,3]],[[0,4,4],[4,4,0]],[[5,5,0],[0,5,5]],[[6,0,0],[6,6,6]],[[0,0,7],[7,7,7]]];
const SCORES = [0, 100, 300, 500, 800];
const canvas = document.getElementById('board');
const ctx    = canvas.getContext('2d');
const nCv    = document.getElementById('next-canvas');
const nCtx   = nCv.getContext('2d');
canvas.width  = COLS * BLOCK;
canvas.height = ROWS * BLOCK;
let board, cur, next, score, level, lines, animId, dropCnt, lastTime, dead;
function newBoard() { return Array.from({length: ROWS}, () => Array(COLS).fill(0)); }
function randPiece() {
  const idx = Math.floor(Math.random() * (PIECES.length - 1)) + 1;
  return { shape: PIECES[idx], x: Math.floor(COLS/2) - Math.ceil(PIECES[idx][0].length/2), y: 0, id: idx };
}
function canMove(shape, x, y) {
  return shape.every((row, dy) => row.every((v, dx) => {
    if (!v) return true;
    const nx = x + dx, ny = y + dy;
    return nx >= 0 && nx < COLS && ny < ROWS && (ny < 0 || board[ny][nx] === 0);
  }));
}
function rotate(shape) { return shape[0].map((_, i) => shape.map(r => r[i]).reverse()); }
function drawBlock(c, id, y, x, size) {
  c.fillStyle = COLORS[id];
  const px = x*size+1, py = y*size+1, sz = size-2;
  c.fillRect(px, py, sz, sz);
  c.fillStyle = 'rgba(255,255,255,0.2)'; c.fillRect(px, py, sz, 3);
  c.fillStyle = 'rgba(0,0,0,0.25)';     c.fillRect(px, py+sz-3, sz, 3);
}
function draw() {
  ctx.fillStyle = '#080812'; ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = 'rgba(99,102,241,0.07)'; ctx.lineWidth = 1;
  for (let x = 0; x <= COLS; x++) { ctx.beginPath(); ctx.moveTo(x*BLOCK,0); ctx.lineTo(x*BLOCK,canvas.height); ctx.stroke(); }
  for (let y = 0; y <= ROWS; y++) { ctx.beginPath(); ctx.moveTo(0,y*BLOCK); ctx.lineTo(canvas.width,y*BLOCK); ctx.stroke(); }
  board.forEach((row, y) => row.forEach((v, x) => { if (v) drawBlock(ctx, v, y, x, BLOCK); }));
  let gy = cur.y;
  while (canMove(cur.shape, cur.x, gy + 1)) gy++;
  cur.shape.forEach((row, dy) => row.forEach((v, dx) => {
    if (!v) return;
    ctx.fillStyle = 'rgba(255,255,255,0.1)';
    ctx.fillRect((cur.x+dx)*BLOCK+1, (gy+dy)*BLOCK+1, BLOCK-2, BLOCK-2);
  }));
  cur.shape.forEach((row, dy) => row.forEach((v, dx) => { if (v) drawBlock(ctx, cur.id, cur.y+dy, cur.x+dx, BLOCK); }));
}

// ── ピースを盤面に固定してラインを消去 ──
function lock() {
  // ピースの各マスを board に書き込む
  cur.shape.forEach((row, dy) =>
    row.forEach((v, dx) => { if (v) /* ここに書こう：board[cur.y+dy][cur.x+dx] = cur.id */; })
  );

  // 揃ったラインを消去
  let cleared = 0;
  for (let y = ROWS - 1; y >= 0; y--) {
    if (board[y].every(v => v)) {
      /* ここに書こう：board.splice(y, 1) でライン削除 */
      board.unshift(Array(COLS).fill(0)); // 上に空行追加
      cleared++;
      y++; // 削除後に同じ行を再チェック
    }
  }

  lines += cleared;
  score += SCORES[cleared] * level;
  level = Math.floor(lines / 10) + 1;
  document.getElementById('score').textContent = score;
  document.getElementById('level').textContent = level;

  // 次のピースへ
  cur  = next;
  next = randPiece();
  if (!canMove(cur.shape, cur.x, cur.y)) { gameOver(); return; }
  drawNext();
}

// ── ネクストキャンバスに次のピースを描く ──
function drawNext() {
  nCtx.fillStyle = '#080812';
  nCtx.fillRect(0, 0, nCv.width, nCv.height);
  const s = next.shape;
  const bk = 18; // ネクスト用の1マスサイズ
  const ox = Math.floor((nCv.width  - s[0].length * bk) / 2);
  const oy = Math.floor((nCv.height - s.length    * bk) / 2);
  s.forEach((row, dy) => row.forEach((v, dx) => {
    if (!v) return;
    /* ここに書こう：nCtx.fillStyle = COLORS[next.id] で色を設定し fillRect で描く */
  }));
}

function gameOver() {
  dead = true;
  cancelAnimationFrame(animId);
  document.getElementById('gameover-screen').style.display = 'flex';
}

// 動作確認
board = newBoard(); score = 0; level = 1; lines = 0;
cur = randPiece(); next = randPiece();
draw(); drawNext();`,

    solution:
`const COLS  = 10;
const ROWS  = 20;
const BLOCK = 30;
const COLORS = [null,'#00f0f0','#f0a000','#a000f0','#00f000','#f00000','#0000f0','#f0f000'];
const PIECES = [null,[[1,1,1,1]],[[2,2],[2,2]],[[0,3,0],[3,3,3]],[[0,4,4],[4,4,0]],[[5,5,0],[0,5,5]],[[6,0,0],[6,6,6]],[[0,0,7],[7,7,7]]];
const SCORES = [0, 100, 300, 500, 800];
const canvas = document.getElementById('board');
const ctx    = canvas.getContext('2d');
const nCv    = document.getElementById('next-canvas');
const nCtx   = nCv.getContext('2d');
canvas.width  = COLS * BLOCK;
canvas.height = ROWS * BLOCK;
let board, cur, next, score, level, lines, animId, dropCnt, lastTime, dead;
function newBoard() { return Array.from({length: ROWS}, () => Array(COLS).fill(0)); }
function randPiece() {
  const idx = Math.floor(Math.random() * (PIECES.length - 1)) + 1;
  return { shape: PIECES[idx], x: Math.floor(COLS/2) - Math.ceil(PIECES[idx][0].length/2), y: 0, id: idx };
}
function canMove(shape, x, y) {
  return shape.every((row, dy) => row.every((v, dx) => {
    if (!v) return true;
    const nx = x + dx, ny = y + dy;
    return nx >= 0 && nx < COLS && ny < ROWS && (ny < 0 || board[ny][nx] === 0);
  }));
}
function rotate(shape) { return shape[0].map((_, i) => shape.map(r => r[i]).reverse()); }
function drawBlock(c, id, y, x, size) {
  c.fillStyle = COLORS[id];
  const px = x*size+1, py = y*size+1, sz = size-2;
  c.fillRect(px, py, sz, sz);
  c.fillStyle = 'rgba(255,255,255,0.2)'; c.fillRect(px, py, sz, 3);
  c.fillStyle = 'rgba(0,0,0,0.25)';     c.fillRect(px, py+sz-3, sz, 3);
}
function draw() {
  ctx.fillStyle = '#080812'; ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.strokeStyle = 'rgba(99,102,241,0.07)'; ctx.lineWidth = 1;
  for (let x = 0; x <= COLS; x++) { ctx.beginPath(); ctx.moveTo(x*BLOCK,0); ctx.lineTo(x*BLOCK,canvas.height); ctx.stroke(); }
  for (let y = 0; y <= ROWS; y++) { ctx.beginPath(); ctx.moveTo(0,y*BLOCK); ctx.lineTo(canvas.width,y*BLOCK); ctx.stroke(); }
  board.forEach((row, y) => row.forEach((v, x) => { if (v) drawBlock(ctx, v, y, x, BLOCK); }));
  let gy = cur.y;
  while (canMove(cur.shape, cur.x, gy + 1)) gy++;
  cur.shape.forEach((row, dy) => row.forEach((v, dx) => {
    if (!v) return;
    ctx.fillStyle = 'rgba(255,255,255,0.1)';
    ctx.fillRect((cur.x+dx)*BLOCK+1, (gy+dy)*BLOCK+1, BLOCK-2, BLOCK-2);
  }));
  cur.shape.forEach((row, dy) => row.forEach((v, dx) => { if (v) drawBlock(ctx, cur.id, cur.y+dy, cur.x+dx, BLOCK); }));
}

function lock() {
  cur.shape.forEach((row, dy) =>
    row.forEach((v, dx) => { if (v) board[cur.y+dy][cur.x+dx] = cur.id; })
  );
  let cleared = 0;
  for (let y = ROWS - 1; y >= 0; y--) {
    if (board[y].every(v => v)) {
      board.splice(y, 1);
      board.unshift(Array(COLS).fill(0));
      cleared++;
      y++;
    }
  }
  lines += cleared;
  score += SCORES[cleared] * level;
  level = Math.floor(lines / 10) + 1;
  document.getElementById('score').textContent = score;
  document.getElementById('level').textContent = level;
  cur  = next;
  next = randPiece();
  if (!canMove(cur.shape, cur.x, cur.y)) { gameOver(); return; }
  drawNext();
}

function drawNext() {
  nCtx.fillStyle = '#080812';
  nCtx.fillRect(0, 0, nCv.width, nCv.height);
  const s = next.shape;
  const bk = 18;
  const ox = Math.floor((nCv.width  - s[0].length * bk) / 2);
  const oy = Math.floor((nCv.height - s.length    * bk) / 2);
  s.forEach((row, dy) => row.forEach((v, dx) => {
    if (!v) return;
    nCtx.fillStyle = COLORS[next.id];
    nCtx.fillRect(ox + dx*bk + 1, oy + dy*bk + 1, bk-2, bk-2);
  }));
}

function gameOver() {
  dead = true;
  cancelAnimationFrame(animId);
  document.getElementById('gameover-screen').style.display = 'flex';
}

board = newBoard(); score = 0; level = 1; lines = 0;
cur = randPiece(); next = randPiece();
draw(); drawNext();`,

    hints: [
      '`board[cur.y+dy][cur.x+dx] = cur.id` でピースを書き込みます。',
      '`board.splice(y, 1)` で行を削除、`board.unshift(Array(COLS).fill(0))` で上に空行を追加します。',
      '`nCtx.fillStyle = COLORS[next.id]` で色設定後、`nCtx.fillRect(ox + dx*bk + 1, oy + dy*bk + 1, bk-2, bk-2)` で描きます。',
    ],
  },

  /* ════════════════════════════════════════
     Chapter 6 — ゲームループ
     ════════════════════════════════════════ */
  {
    id: 6,
    type: 'js',
    title: '第7章：ゲームループを実装しよう',
    goal: 'requestAnimationFrame でゲームループを作り、ピースを自動落下させよう。',
    steps: [
      {
        num: '01',
        title: 'requestAnimationFrame とは',
        body: 'ブラウザのアニメーション更新タイミングに合わせて関数を呼び出す仕組み（約60fps）。<code>requestAnimationFrame(update)</code> を最後に呼ぶことで無限ループになります。',
      },
      {
        num: '02',
        title: '経過時間でドロップを制御',
        body: '<code>dt = t - lastTime</code> で前フレームからの経過時間を計算。<code>dropCnt += dt</code> で累積し、一定間隔（interval）を超えたら1マス落下させます。',
      },
      {
        num: '03',
        title: 'レベルで落下速度を変える',
        body: '<code>Math.max(100, 1000 - (level - 1) * 80)</code> でレベルが上がるほど interval が短くなります。最速100ms（レベル12以上）です。',
      },
    ],
    starterCode:
`const COLS  = 10;
const ROWS  = 20;
const BLOCK = 30;
const COLORS = [null,'#00f0f0','#f0a000','#a000f0','#00f000','#f00000','#0000f0','#f0f000'];
const PIECES = [null,[[1,1,1,1]],[[2,2],[2,2]],[[0,3,0],[3,3,3]],[[0,4,4],[4,4,0]],[[5,5,0],[0,5,5]],[[6,0,0],[6,6,6]],[[0,0,7],[7,7,7]]];
const SCORES = [0, 100, 300, 500, 800];
const canvas = document.getElementById('board');
const ctx    = canvas.getContext('2d');
const nCv    = document.getElementById('next-canvas');
const nCtx   = nCv.getContext('2d');
canvas.width  = COLS * BLOCK;
canvas.height = ROWS * BLOCK;
let board, cur, next, score, level, lines, animId, dropCnt, lastTime, dead;
function newBoard() { return Array.from({length: ROWS}, () => Array(COLS).fill(0)); }
function randPiece() {
  const idx = Math.floor(Math.random() * (PIECES.length - 1)) + 1;
  return { shape: PIECES[idx], x: Math.floor(COLS/2) - Math.ceil(PIECES[idx][0].length/2), y: 0, id: idx };
}
function canMove(shape, x, y) {
  return shape.every((row, dy) => row.every((v, dx) => {
    if (!v) return true;
    const nx = x + dx, ny = y + dy;
    return nx >= 0 && nx < COLS && ny < ROWS && (ny < 0 || board[ny][nx] === 0);
  }));
}
function rotate(shape) { return shape[0].map((_, i) => shape.map(r => r[i]).reverse()); }
function drawBlock(c, id, y, x, size) {
  c.fillStyle = COLORS[id];
  const px = x*size+1, py = y*size+1, sz = size-2;
  c.fillRect(px, py, sz, sz);
  c.fillStyle='rgba(255,255,255,0.2)'; c.fillRect(px,py,sz,3);
  c.fillStyle='rgba(0,0,0,0.25)'; c.fillRect(px,py+sz-3,sz,3);
}
function draw() {
  ctx.fillStyle='#080812'; ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.strokeStyle='rgba(99,102,241,0.07)'; ctx.lineWidth=1;
  for(let x=0;x<=COLS;x++){ctx.beginPath();ctx.moveTo(x*BLOCK,0);ctx.lineTo(x*BLOCK,canvas.height);ctx.stroke();}
  for(let y=0;y<=ROWS;y++){ctx.beginPath();ctx.moveTo(0,y*BLOCK);ctx.lineTo(canvas.width,y*BLOCK);ctx.stroke();}
  board.forEach((row,y)=>row.forEach((v,x)=>{if(v)drawBlock(ctx,v,y,x,BLOCK);}));
  let gy=cur.y; while(canMove(cur.shape,cur.x,gy+1))gy++;
  cur.shape.forEach((row,dy)=>row.forEach((v,dx)=>{if(!v)return;ctx.fillStyle='rgba(255,255,255,0.1)';ctx.fillRect((cur.x+dx)*BLOCK+1,(gy+dy)*BLOCK+1,BLOCK-2,BLOCK-2);}));
  cur.shape.forEach((row,dy)=>row.forEach((v,dx)=>{if(v)drawBlock(ctx,cur.id,cur.y+dy,cur.x+dx,BLOCK);}));
}
function lock() {
  cur.shape.forEach((row,dy)=>row.forEach((v,dx)=>{if(v)board[cur.y+dy][cur.x+dx]=cur.id;}));
  let cleared=0;
  for(let y=ROWS-1;y>=0;y--){if(board[y].every(v=>v)){board.splice(y,1);board.unshift(Array(COLS).fill(0));cleared++;y++;}}
  lines+=cleared; score+=SCORES[cleared]*level; level=Math.floor(lines/10)+1;
  document.getElementById('score').textContent=score;
  document.getElementById('level').textContent=level;
  cur=next; next=randPiece();
  if(!canMove(cur.shape,cur.x,cur.y)){gameOver();return;}
  drawNext();
}
function drawNext() {
  nCtx.fillStyle='#080812'; nCtx.fillRect(0,0,nCv.width,nCv.height);
  const s=next.shape, bk=18;
  const ox=Math.floor((nCv.width-s[0].length*bk)/2), oy=Math.floor((nCv.height-s.length*bk)/2);
  s.forEach((row,dy)=>row.forEach((v,dx)=>{if(!v)return;nCtx.fillStyle=COLORS[next.id];nCtx.fillRect(ox+dx*bk+1,oy+dy*bk+1,bk-2,bk-2);}));
}
function gameOver() {
  dead=true; cancelAnimationFrame(animId);
  document.getElementById('gameover-screen').style.display='flex';
}

// ── ゲームループ ──
function update(t = 0) {
  const dt = t - lastTime;
  lastTime = t;
  /* ここに書こう：dropCnt += dt */

  const interval = Math.max(100, 1000 - (level - 1) * 80);
  if (dropCnt > interval) {
    dropCnt = 0;
    if (canMove(cur.shape, cur.x, cur.y + 1)) {
      /* ここに書こう：cur.y++ で1マス落下 */
    } else {
      lock();
    }
  }
  draw();
  /* ここに書こう：animId = requestAnimationFrame(update) */
}

// ── リスタート ──
function restart() {
  dead = false;
  board = newBoard();
  score = 0; level = 1; lines = 0; dropCnt = 0; lastTime = 0;
  document.getElementById('score').textContent = 0;
  document.getElementById('level').textContent = 1;
  document.getElementById('gameover-screen').style.display = 'none';
  cur  = randPiece();
  next = randPiece();
  drawNext();
  animId = requestAnimationFrame(update);
}

restart();`,

    solution:
`const COLS  = 10;
const ROWS  = 20;
const BLOCK = 30;
const COLORS = [null,'#00f0f0','#f0a000','#a000f0','#00f000','#f00000','#0000f0','#f0f000'];
const PIECES = [null,[[1,1,1,1]],[[2,2],[2,2]],[[0,3,0],[3,3,3]],[[0,4,4],[4,4,0]],[[5,5,0],[0,5,5]],[[6,0,0],[6,6,6]],[[0,0,7],[7,7,7]]];
const SCORES = [0, 100, 300, 500, 800];
const canvas = document.getElementById('board');
const ctx    = canvas.getContext('2d');
const nCv    = document.getElementById('next-canvas');
const nCtx   = nCv.getContext('2d');
canvas.width  = COLS * BLOCK;
canvas.height = ROWS * BLOCK;
let board, cur, next, score, level, lines, animId, dropCnt, lastTime, dead;
function newBoard() { return Array.from({length: ROWS}, () => Array(COLS).fill(0)); }
function randPiece() {
  const idx = Math.floor(Math.random() * (PIECES.length - 1)) + 1;
  return { shape: PIECES[idx], x: Math.floor(COLS/2) - Math.ceil(PIECES[idx][0].length/2), y: 0, id: idx };
}
function canMove(shape, x, y) {
  return shape.every((row, dy) => row.every((v, dx) => {
    if (!v) return true;
    const nx = x + dx, ny = y + dy;
    return nx >= 0 && nx < COLS && ny < ROWS && (ny < 0 || board[ny][nx] === 0);
  }));
}
function rotate(shape) { return shape[0].map((_, i) => shape.map(r => r[i]).reverse()); }
function drawBlock(c, id, y, x, size) {
  c.fillStyle=COLORS[id]; const px=x*size+1,py=y*size+1,sz=size-2;
  c.fillRect(px,py,sz,sz);
  c.fillStyle='rgba(255,255,255,0.2)'; c.fillRect(px,py,sz,3);
  c.fillStyle='rgba(0,0,0,0.25)'; c.fillRect(px,py+sz-3,sz,3);
}
function draw() {
  ctx.fillStyle='#080812'; ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.strokeStyle='rgba(99,102,241,0.07)'; ctx.lineWidth=1;
  for(let x=0;x<=COLS;x++){ctx.beginPath();ctx.moveTo(x*BLOCK,0);ctx.lineTo(x*BLOCK,canvas.height);ctx.stroke();}
  for(let y=0;y<=ROWS;y++){ctx.beginPath();ctx.moveTo(0,y*BLOCK);ctx.lineTo(canvas.width,y*BLOCK);ctx.stroke();}
  board.forEach((row,y)=>row.forEach((v,x)=>{if(v)drawBlock(ctx,v,y,x,BLOCK);}));
  let gy=cur.y; while(canMove(cur.shape,cur.x,gy+1))gy++;
  cur.shape.forEach((row,dy)=>row.forEach((v,dx)=>{if(!v)return;ctx.fillStyle='rgba(255,255,255,0.1)';ctx.fillRect((cur.x+dx)*BLOCK+1,(gy+dy)*BLOCK+1,BLOCK-2,BLOCK-2);}));
  cur.shape.forEach((row,dy)=>row.forEach((v,dx)=>{if(v)drawBlock(ctx,cur.id,cur.y+dy,cur.x+dx,BLOCK);}));
}
function lock() {
  cur.shape.forEach((row,dy)=>row.forEach((v,dx)=>{if(v)board[cur.y+dy][cur.x+dx]=cur.id;}));
  let cleared=0;
  for(let y=ROWS-1;y>=0;y--){if(board[y].every(v=>v)){board.splice(y,1);board.unshift(Array(COLS).fill(0));cleared++;y++;}}
  lines+=cleared; score+=SCORES[cleared]*level; level=Math.floor(lines/10)+1;
  document.getElementById('score').textContent=score;
  document.getElementById('level').textContent=level;
  cur=next; next=randPiece();
  if(!canMove(cur.shape,cur.x,cur.y)){gameOver();return;}
  drawNext();
}
function drawNext() {
  nCtx.fillStyle='#080812'; nCtx.fillRect(0,0,nCv.width,nCv.height);
  const s=next.shape, bk=18;
  const ox=Math.floor((nCv.width-s[0].length*bk)/2), oy=Math.floor((nCv.height-s.length*bk)/2);
  s.forEach((row,dy)=>row.forEach((v,dx)=>{if(!v)return;nCtx.fillStyle=COLORS[next.id];nCtx.fillRect(ox+dx*bk+1,oy+dy*bk+1,bk-2,bk-2);}));
}
function gameOver() {
  dead=true; cancelAnimationFrame(animId);
  document.getElementById('gameover-screen').style.display='flex';
}

function update(t = 0) {
  const dt = t - lastTime;
  lastTime = t;
  dropCnt += dt;
  const interval = Math.max(100, 1000 - (level - 1) * 80);
  if (dropCnt > interval) {
    dropCnt = 0;
    if (canMove(cur.shape, cur.x, cur.y + 1)) cur.y++;
    else lock();
  }
  draw();
  animId = requestAnimationFrame(update);
}

function restart() {
  dead = false;
  board = newBoard();
  score = 0; level = 1; lines = 0; dropCnt = 0; lastTime = 0;
  document.getElementById('score').textContent = 0;
  document.getElementById('level').textContent = 1;
  document.getElementById('gameover-screen').style.display = 'none';
  cur  = randPiece();
  next = randPiece();
  drawNext();
  animId = requestAnimationFrame(update);
}

restart();`,

    hints: [
      '`dropCnt += dt` で経過時間を累積します。',
      '落下可能なら `cur.y++`、不可能なら `lock()` を呼びます。',
      '`animId = requestAnimationFrame(update)` でループが続きます。',
    ],
  },

  /* ════════════════════════════════════════
     Chapter 7 — キーボード操作
     ════════════════════════════════════════ */
  {
    id: 7,
    type: 'js',
    title: '第8章：キーボード操作を追加しよう',
    goal: '左右移動・回転・高速落下・ハードドロップをキーボードで操作できるようにしよう。',
    steps: [
      {
        num: '01',
        title: 'addEventListener で keydown を監視',
        body: '<code>document.addEventListener("keydown", e => { ... })</code> でキー入力を受け取ります。<code>e.key</code> で押されたキーの名前（<code>"ArrowLeft"</code> 等）がわかります。',
      },
      {
        num: '02',
        title: '移動・回転の実装',
        body: '移動前に <code>canMove()</code> でチェック。可能なら座標を変更します。回転は <code>rotate()</code> で新しい形状を作ってから <code>canMove()</code> でチェックします。',
      },
      {
        num: '03',
        title: 'ハードドロップ（Space）',
        body: '<code>while(canMove(..., cur.y+1)) cur.y++</code> で即座に落下先まで移動し、<code>lock()</code> で固定します。',
      },
    ],
    starterCode:
`const COLS=10,ROWS=20,BLOCK=30;
const COLORS=[null,'#00f0f0','#f0a000','#a000f0','#00f000','#f00000','#0000f0','#f0f000'];
const PIECES=[null,[[1,1,1,1]],[[2,2],[2,2]],[[0,3,0],[3,3,3]],[[0,4,4],[4,4,0]],[[5,5,0],[0,5,5]],[[6,0,0],[6,6,6]],[[0,0,7],[7,7,7]]];
const SCORES=[0,100,300,500,800];
const canvas=document.getElementById('board'),ctx=canvas.getContext('2d');
const nCv=document.getElementById('next-canvas'),nCtx=nCv.getContext('2d');
canvas.width=COLS*BLOCK; canvas.height=ROWS*BLOCK;
let board,cur,next,score,level,lines,animId,dropCnt,lastTime,dead;
function newBoard(){return Array.from({length:ROWS},()=>Array(COLS).fill(0));}
function randPiece(){const idx=Math.floor(Math.random()*(PIECES.length-1))+1;return{shape:PIECES[idx],x:Math.floor(COLS/2)-Math.ceil(PIECES[idx][0].length/2),y:0,id:idx};}
function canMove(shape,x,y){return shape.every((row,dy)=>row.every((v,dx)=>{if(!v)return true;const nx=x+dx,ny=y+dy;return nx>=0&&nx<COLS&&ny<ROWS&&(ny<0||board[ny][nx]===0);}));}
function rotate(shape){return shape[0].map((_,i)=>shape.map(r=>r[i]).reverse());}
function drawBlock(c,id,y,x,size){c.fillStyle=COLORS[id];const px=x*size+1,py=y*size+1,sz=size-2;c.fillRect(px,py,sz,sz);c.fillStyle='rgba(255,255,255,0.2)';c.fillRect(px,py,sz,3);c.fillStyle='rgba(0,0,0,0.25)';c.fillRect(px,py+sz-3,sz,3);}
function draw(){ctx.fillStyle='#080812';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.strokeStyle='rgba(99,102,241,0.07)';ctx.lineWidth=1;for(let x=0;x<=COLS;x++){ctx.beginPath();ctx.moveTo(x*BLOCK,0);ctx.lineTo(x*BLOCK,canvas.height);ctx.stroke();}for(let y=0;y<=ROWS;y++){ctx.beginPath();ctx.moveTo(0,y*BLOCK);ctx.lineTo(canvas.width,y*BLOCK);ctx.stroke();}board.forEach((row,y)=>row.forEach((v,x)=>{if(v)drawBlock(ctx,v,y,x,BLOCK);}));let gy=cur.y;while(canMove(cur.shape,cur.x,gy+1))gy++;cur.shape.forEach((row,dy)=>row.forEach((v,dx)=>{if(!v)return;ctx.fillStyle='rgba(255,255,255,0.1)';ctx.fillRect((cur.x+dx)*BLOCK+1,(gy+dy)*BLOCK+1,BLOCK-2,BLOCK-2);}));cur.shape.forEach((row,dy)=>row.forEach((v,dx)=>{if(v)drawBlock(ctx,cur.id,cur.y+dy,cur.x+dx,BLOCK);}));}
function lock(){cur.shape.forEach((row,dy)=>row.forEach((v,dx)=>{if(v)board[cur.y+dy][cur.x+dx]=cur.id;}));let cleared=0;for(let y=ROWS-1;y>=0;y--){if(board[y].every(v=>v)){board.splice(y,1);board.unshift(Array(COLS).fill(0));cleared++;y++;}}lines+=cleared;score+=SCORES[cleared]*level;level=Math.floor(lines/10)+1;document.getElementById('score').textContent=score;document.getElementById('level').textContent=level;cur=next;next=randPiece();if(!canMove(cur.shape,cur.x,cur.y)){gameOver();return;}drawNext();}
function drawNext(){nCtx.fillStyle='#080812';nCtx.fillRect(0,0,nCv.width,nCv.height);const s=next.shape,bk=18;const ox=Math.floor((nCv.width-s[0].length*bk)/2),oy=Math.floor((nCv.height-s.length*bk)/2);s.forEach((row,dy)=>row.forEach((v,dx)=>{if(!v)return;nCtx.fillStyle=COLORS[next.id];nCtx.fillRect(ox+dx*bk+1,oy+dy*bk+1,bk-2,bk-2);}));}
function gameOver(){dead=true;cancelAnimationFrame(animId);document.getElementById('gameover-screen').style.display='flex';}
function update(t=0){const dt=t-lastTime;lastTime=t;dropCnt+=dt;const interval=Math.max(100,1000-(level-1)*80);if(dropCnt>interval){dropCnt=0;if(canMove(cur.shape,cur.x,cur.y+1))cur.y++;else lock();}draw();animId=requestAnimationFrame(update);}
function restart(){dead=false;board=newBoard();score=0;level=1;lines=0;dropCnt=0;lastTime=0;document.getElementById('score').textContent=0;document.getElementById('level').textContent=1;document.getElementById('gameover-screen').style.display='none';cur=randPiece();next=randPiece();drawNext();animId=requestAnimationFrame(update);}

// ── キーボード操作 ──
document.addEventListener('keydown', e => {
  if (dead) return;

  // 左移動
  if (e.key === 'ArrowLeft' && canMove(cur.shape, cur.x - 1, cur.y)) {
    /* ここに書こう：cur.x-- */
    e.preventDefault();
  }

  // 右移動
  if (e.key === 'ArrowRight' && canMove(cur.shape, cur.x + 1, cur.y)) {
    /* ここに書こう：cur.x++ */
    e.preventDefault();
  }

  // 高速落下（↓）
  if (e.key === 'ArrowDown' && canMove(cur.shape, cur.x, cur.y + 1)) {
    cur.y++;
    dropCnt = 0;
    e.preventDefault();
  }

  // 回転（↑）
  if (e.key === 'ArrowUp') {
    const r = /* ここに書こう：rotate(cur.shape) */;
    if (canMove(r, cur.x, cur.y)) cur.shape = r;
    e.preventDefault();
  }

  // ハードドロップ（Space）
  if (e.key === ' ') {
    /* ここに書こう：while(canMove(..., cur.y+1)) cur.y++ */
    lock();
    dropCnt = 0;
    e.preventDefault();
  }
});

restart();`,

    solution:
`const COLS=10,ROWS=20,BLOCK=30;
const COLORS=[null,'#00f0f0','#f0a000','#a000f0','#00f000','#f00000','#0000f0','#f0f000'];
const PIECES=[null,[[1,1,1,1]],[[2,2],[2,2]],[[0,3,0],[3,3,3]],[[0,4,4],[4,4,0]],[[5,5,0],[0,5,5]],[[6,0,0],[6,6,6]],[[0,0,7],[7,7,7]]];
const SCORES=[0,100,300,500,800];
const canvas=document.getElementById('board'),ctx=canvas.getContext('2d');
const nCv=document.getElementById('next-canvas'),nCtx=nCv.getContext('2d');
canvas.width=COLS*BLOCK; canvas.height=ROWS*BLOCK;
let board,cur,next,score,level,lines,animId,dropCnt,lastTime,dead;
function newBoard(){return Array.from({length:ROWS},()=>Array(COLS).fill(0));}
function randPiece(){const idx=Math.floor(Math.random()*(PIECES.length-1))+1;return{shape:PIECES[idx],x:Math.floor(COLS/2)-Math.ceil(PIECES[idx][0].length/2),y:0,id:idx};}
function canMove(shape,x,y){return shape.every((row,dy)=>row.every((v,dx)=>{if(!v)return true;const nx=x+dx,ny=y+dy;return nx>=0&&nx<COLS&&ny<ROWS&&(ny<0||board[ny][nx]===0);}));}
function rotate(shape){return shape[0].map((_,i)=>shape.map(r=>r[i]).reverse());}
function drawBlock(c,id,y,x,size){c.fillStyle=COLORS[id];const px=x*size+1,py=y*size+1,sz=size-2;c.fillRect(px,py,sz,sz);c.fillStyle='rgba(255,255,255,0.2)';c.fillRect(px,py,sz,3);c.fillStyle='rgba(0,0,0,0.25)';c.fillRect(px,py+sz-3,sz,3);}
function draw(){ctx.fillStyle='#080812';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.strokeStyle='rgba(99,102,241,0.07)';ctx.lineWidth=1;for(let x=0;x<=COLS;x++){ctx.beginPath();ctx.moveTo(x*BLOCK,0);ctx.lineTo(x*BLOCK,canvas.height);ctx.stroke();}for(let y=0;y<=ROWS;y++){ctx.beginPath();ctx.moveTo(0,y*BLOCK);ctx.lineTo(canvas.width,y*BLOCK);ctx.stroke();}board.forEach((row,y)=>row.forEach((v,x)=>{if(v)drawBlock(ctx,v,y,x,BLOCK);}));let gy=cur.y;while(canMove(cur.shape,cur.x,gy+1))gy++;cur.shape.forEach((row,dy)=>row.forEach((v,dx)=>{if(!v)return;ctx.fillStyle='rgba(255,255,255,0.1)';ctx.fillRect((cur.x+dx)*BLOCK+1,(gy+dy)*BLOCK+1,BLOCK-2,BLOCK-2);}));cur.shape.forEach((row,dy)=>row.forEach((v,dx)=>{if(v)drawBlock(ctx,cur.id,cur.y+dy,cur.x+dx,BLOCK);}));}
function lock(){cur.shape.forEach((row,dy)=>row.forEach((v,dx)=>{if(v)board[cur.y+dy][cur.x+dx]=cur.id;}));let cleared=0;for(let y=ROWS-1;y>=0;y--){if(board[y].every(v=>v)){board.splice(y,1);board.unshift(Array(COLS).fill(0));cleared++;y++;}}lines+=cleared;score+=SCORES[cleared]*level;level=Math.floor(lines/10)+1;document.getElementById('score').textContent=score;document.getElementById('level').textContent=level;cur=next;next=randPiece();if(!canMove(cur.shape,cur.x,cur.y)){gameOver();return;}drawNext();}
function drawNext(){nCtx.fillStyle='#080812';nCtx.fillRect(0,0,nCv.width,nCv.height);const s=next.shape,bk=18;const ox=Math.floor((nCv.width-s[0].length*bk)/2),oy=Math.floor((nCv.height-s.length*bk)/2);s.forEach((row,dy)=>row.forEach((v,dx)=>{if(!v)return;nCtx.fillStyle=COLORS[next.id];nCtx.fillRect(ox+dx*bk+1,oy+dy*bk+1,bk-2,bk-2);}));}
function gameOver(){dead=true;cancelAnimationFrame(animId);document.getElementById('gameover-screen').style.display='flex';}
function update(t=0){const dt=t-lastTime;lastTime=t;dropCnt+=dt;const interval=Math.max(100,1000-(level-1)*80);if(dropCnt>interval){dropCnt=0;if(canMove(cur.shape,cur.x,cur.y+1))cur.y++;else lock();}draw();animId=requestAnimationFrame(update);}
function restart(){dead=false;board=newBoard();score=0;level=1;lines=0;dropCnt=0;lastTime=0;document.getElementById('score').textContent=0;document.getElementById('level').textContent=1;document.getElementById('gameover-screen').style.display='none';cur=randPiece();next=randPiece();drawNext();animId=requestAnimationFrame(update);}

document.addEventListener('keydown', e => {
  if (dead) return;
  if (e.key === 'ArrowLeft'  && canMove(cur.shape, cur.x-1, cur.y)) { cur.x--; e.preventDefault(); }
  if (e.key === 'ArrowRight' && canMove(cur.shape, cur.x+1, cur.y)) { cur.x++; e.preventDefault(); }
  if (e.key === 'ArrowDown'  && canMove(cur.shape, cur.x, cur.y+1)) { cur.y++; dropCnt=0; e.preventDefault(); }
  if (e.key === 'ArrowUp') { const r=rotate(cur.shape); if(canMove(r,cur.x,cur.y))cur.shape=r; e.preventDefault(); }
  if (e.key === ' ') { while(canMove(cur.shape,cur.x,cur.y+1))cur.y++; lock(); dropCnt=0; e.preventDefault(); }
});

restart();`,

    hints: [
      '`cur.x--` で左移動、`cur.x++` で右移動です。',
      '`const r = rotate(cur.shape)` で回転した形状を作り、`canMove` を通過したら `cur.shape = r` で適用します。',
      '`while(canMove(cur.shape, cur.x, cur.y + 1)) cur.y++;` でハードドロップの位置まで落下します。',
    ],
  },

  /* ════════════════════════════════════════
     Chapter 8 — 完成！テトリス動作確認
     ════════════════════════════════════════ */
  {
    id: 8,
    type: 'js',
    title: '完成！テトリスを動かそう',
    goal: 'ここまで書いてきたすべてのコードを組み合わせて、完全に動くテトリスを確認しよう！',
    steps: [
      {
        num: '🎉',
        title: 'おめでとう！',
        body: '全8章をクリアした！<br>定数定義→ボード初期化→衝突判定→描画→ライン消去→ゲームループ→キー操作、すべての要素を自分の手で実装した。',
      },
      {
        num: '▶',
        title: '実行してみよう',
        body: '「▶ 実行」ボタンを押すと、右のプレビューで完全なテトリスが動く。キーボードで操作してみよう！',
      },
      {
        num: '💡',
        title: 'さらに挑戦するなら',
        body: '・落下エフェクト（フラッシュ）<br>・ホールドピース<br>・BGM・SE の追加<br>・ハイスコア保存（localStorage）<br>…など、あとは自由にアレンジしよう！',
      },
    ],
    starterCode:
`const COLS=10,ROWS=20,BLOCK=30;
const COLORS=[null,'#00f0f0','#f0a000','#a000f0','#00f000','#f00000','#0000f0','#f0f000'];
const PIECES=[null,[[1,1,1,1]],[[2,2],[2,2]],[[0,3,0],[3,3,3]],[[0,4,4],[4,4,0]],[[5,5,0],[0,5,5]],[[6,0,0],[6,6,6]],[[0,0,7],[7,7,7]]];
const SCORES=[0,100,300,500,800];
const canvas=document.getElementById('board'),ctx=canvas.getContext('2d');
const nCv=document.getElementById('next-canvas'),nCtx=nCv.getContext('2d');
canvas.width=COLS*BLOCK; canvas.height=ROWS*BLOCK;
let board,cur,next,score,level,lines,animId,dropCnt,lastTime,dead;
function newBoard(){return Array.from({length:ROWS},()=>Array(COLS).fill(0));}
function randPiece(){const idx=Math.floor(Math.random()*(PIECES.length-1))+1;return{shape:PIECES[idx],x:Math.floor(COLS/2)-Math.ceil(PIECES[idx][0].length/2),y:0,id:idx};}
function canMove(shape,x,y){return shape.every((row,dy)=>row.every((v,dx)=>{if(!v)return true;const nx=x+dx,ny=y+dy;return nx>=0&&nx<COLS&&ny<ROWS&&(ny<0||board[ny][nx]===0);}));}
function rotate(shape){return shape[0].map((_,i)=>shape.map(r=>r[i]).reverse());}
function drawBlock(c,id,y,x,size){c.fillStyle=COLORS[id];const px=x*size+1,py=y*size+1,sz=size-2;c.fillRect(px,py,sz,sz);c.fillStyle='rgba(255,255,255,0.2)';c.fillRect(px,py,sz,3);c.fillStyle='rgba(0,0,0,0.25)';c.fillRect(px,py+sz-3,sz,3);}
function draw(){ctx.fillStyle='#080812';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.strokeStyle='rgba(99,102,241,0.07)';ctx.lineWidth=1;for(let x=0;x<=COLS;x++){ctx.beginPath();ctx.moveTo(x*BLOCK,0);ctx.lineTo(x*BLOCK,canvas.height);ctx.stroke();}for(let y=0;y<=ROWS;y++){ctx.beginPath();ctx.moveTo(0,y*BLOCK);ctx.lineTo(canvas.width,y*BLOCK);ctx.stroke();}board.forEach((row,y)=>row.forEach((v,x)=>{if(v)drawBlock(ctx,v,y,x,BLOCK);}));let gy=cur.y;while(canMove(cur.shape,cur.x,gy+1))gy++;cur.shape.forEach((row,dy)=>row.forEach((v,dx)=>{if(!v)return;ctx.fillStyle='rgba(255,255,255,0.1)';ctx.fillRect((cur.x+dx)*BLOCK+1,(gy+dy)*BLOCK+1,BLOCK-2,BLOCK-2);}));cur.shape.forEach((row,dy)=>row.forEach((v,dx)=>{if(v)drawBlock(ctx,cur.id,cur.y+dy,cur.x+dx,BLOCK);}));}
function lock(){cur.shape.forEach((row,dy)=>row.forEach((v,dx)=>{if(v)board[cur.y+dy][cur.x+dx]=cur.id;}));let cleared=0;for(let y=ROWS-1;y>=0;y--){if(board[y].every(v=>v)){board.splice(y,1);board.unshift(Array(COLS).fill(0));cleared++;y++;}}lines+=cleared;score+=SCORES[cleared]*level;level=Math.floor(lines/10)+1;document.getElementById('score').textContent=score;document.getElementById('level').textContent=level;cur=next;next=randPiece();if(!canMove(cur.shape,cur.x,cur.y)){gameOver();return;}drawNext();}
function drawNext(){nCtx.fillStyle='#080812';nCtx.fillRect(0,0,nCv.width,nCv.height);const s=next.shape,bk=18;const ox=Math.floor((nCv.width-s[0].length*bk)/2),oy=Math.floor((nCv.height-s.length*bk)/2);s.forEach((row,dy)=>row.forEach((v,dx)=>{if(!v)return;nCtx.fillStyle=COLORS[next.id];nCtx.fillRect(ox+dx*bk+1,oy+dy*bk+1,bk-2,bk-2);}));}
function gameOver(){dead=true;cancelAnimationFrame(animId);document.getElementById('gameover-screen').style.display='flex';}
function update(t=0){const dt=t-lastTime;lastTime=t;dropCnt+=dt;const interval=Math.max(100,1000-(level-1)*80);if(dropCnt>interval){dropCnt=0;if(canMove(cur.shape,cur.x,cur.y+1))cur.y++;else lock();}draw();animId=requestAnimationFrame(update);}
function restart(){dead=false;board=newBoard();score=0;level=1;lines=0;dropCnt=0;lastTime=0;document.getElementById('score').textContent=0;document.getElementById('level').textContent=1;document.getElementById('gameover-screen').style.display='none';cur=randPiece();next=randPiece();drawNext();animId=requestAnimationFrame(update);}
document.addEventListener('keydown',e=>{if(dead)return;if(e.key==='ArrowLeft'&&canMove(cur.shape,cur.x-1,cur.y)){cur.x--;e.preventDefault();}if(e.key==='ArrowRight'&&canMove(cur.shape,cur.x+1,cur.y)){cur.x++;e.preventDefault();}if(e.key==='ArrowDown'&&canMove(cur.shape,cur.x,cur.y+1)){cur.y++;dropCnt=0;e.preventDefault();}if(e.key==='ArrowUp'){const r=rotate(cur.shape);if(canMove(r,cur.x,cur.y))cur.shape=r;e.preventDefault();}if(e.key===' '){while(canMove(cur.shape,cur.x,cur.y+1))cur.y++;lock();dropCnt=0;e.preventDefault();}});

restart();`,

    solution:
`const COLS=10,ROWS=20,BLOCK=30;
const COLORS=[null,'#00f0f0','#f0a000','#a000f0','#00f000','#f00000','#0000f0','#f0f000'];
const PIECES=[null,[[1,1,1,1]],[[2,2],[2,2]],[[0,3,0],[3,3,3]],[[0,4,4],[4,4,0]],[[5,5,0],[0,5,5]],[[6,0,0],[6,6,6]],[[0,0,7],[7,7,7]]];
const SCORES=[0,100,300,500,800];
const canvas=document.getElementById('board'),ctx=canvas.getContext('2d');
const nCv=document.getElementById('next-canvas'),nCtx=nCv.getContext('2d');
canvas.width=COLS*BLOCK; canvas.height=ROWS*BLOCK;
let board,cur,next,score,level,lines,animId,dropCnt,lastTime,dead;
function newBoard(){return Array.from({length:ROWS},()=>Array(COLS).fill(0));}
function randPiece(){const idx=Math.floor(Math.random()*(PIECES.length-1))+1;return{shape:PIECES[idx],x:Math.floor(COLS/2)-Math.ceil(PIECES[idx][0].length/2),y:0,id:idx};}
function canMove(shape,x,y){return shape.every((row,dy)=>row.every((v,dx)=>{if(!v)return true;const nx=x+dx,ny=y+dy;return nx>=0&&nx<COLS&&ny<ROWS&&(ny<0||board[ny][nx]===0);}));}
function rotate(shape){return shape[0].map((_,i)=>shape.map(r=>r[i]).reverse());}
function drawBlock(c,id,y,x,size){c.fillStyle=COLORS[id];const px=x*size+1,py=y*size+1,sz=size-2;c.fillRect(px,py,sz,sz);c.fillStyle='rgba(255,255,255,0.2)';c.fillRect(px,py,sz,3);c.fillStyle='rgba(0,0,0,0.25)';c.fillRect(px,py+sz-3,sz,3);}
function draw(){ctx.fillStyle='#080812';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.strokeStyle='rgba(99,102,241,0.07)';ctx.lineWidth=1;for(let x=0;x<=COLS;x++){ctx.beginPath();ctx.moveTo(x*BLOCK,0);ctx.lineTo(x*BLOCK,canvas.height);ctx.stroke();}for(let y=0;y<=ROWS;y++){ctx.beginPath();ctx.moveTo(0,y*BLOCK);ctx.lineTo(canvas.width,y*BLOCK);ctx.stroke();}board.forEach((row,y)=>row.forEach((v,x)=>{if(v)drawBlock(ctx,v,y,x,BLOCK);}));let gy=cur.y;while(canMove(cur.shape,cur.x,gy+1))gy++;cur.shape.forEach((row,dy)=>row.forEach((v,dx)=>{if(!v)return;ctx.fillStyle='rgba(255,255,255,0.1)';ctx.fillRect((cur.x+dx)*BLOCK+1,(gy+dy)*BLOCK+1,BLOCK-2,BLOCK-2);}));cur.shape.forEach((row,dy)=>row.forEach((v,dx)=>{if(v)drawBlock(ctx,cur.id,cur.y+dy,cur.x+dx,BLOCK);}));}
function lock(){cur.shape.forEach((row,dy)=>row.forEach((v,dx)=>{if(v)board[cur.y+dy][cur.x+dx]=cur.id;}));let cleared=0;for(let y=ROWS-1;y>=0;y--){if(board[y].every(v=>v)){board.splice(y,1);board.unshift(Array(COLS).fill(0));cleared++;y++;}}lines+=cleared;score+=SCORES[cleared]*level;level=Math.floor(lines/10)+1;document.getElementById('score').textContent=score;document.getElementById('level').textContent=level;cur=next;next=randPiece();if(!canMove(cur.shape,cur.x,cur.y)){gameOver();return;}drawNext();}
function drawNext(){nCtx.fillStyle='#080812';nCtx.fillRect(0,0,nCv.width,nCv.height);const s=next.shape,bk=18;const ox=Math.floor((nCv.width-s[0].length*bk)/2),oy=Math.floor((nCv.height-s.length*bk)/2);s.forEach((row,dy)=>row.forEach((v,dx)=>{if(!v)return;nCtx.fillStyle=COLORS[next.id];nCtx.fillRect(ox+dx*bk+1,oy+dy*bk+1,bk-2,bk-2);}));}
function gameOver(){dead=true;cancelAnimationFrame(animId);document.getElementById('gameover-screen').style.display='flex';}
function update(t=0){const dt=t-lastTime;lastTime=t;dropCnt+=dt;const interval=Math.max(100,1000-(level-1)*80);if(dropCnt>interval){dropCnt=0;if(canMove(cur.shape,cur.x,cur.y+1))cur.y++;else lock();}draw();animId=requestAnimationFrame(update);}
function restart(){dead=false;board=newBoard();score=0;level=1;lines=0;dropCnt=0;lastTime=0;document.getElementById('score').textContent=0;document.getElementById('level').textContent=1;document.getElementById('gameover-screen').style.display='none';cur=randPiece();next=randPiece();drawNext();animId=requestAnimationFrame(update);}
document.addEventListener('keydown',e=>{if(dead)return;if(e.key==='ArrowLeft'&&canMove(cur.shape,cur.x-1,cur.y)){cur.x--;e.preventDefault();}if(e.key==='ArrowRight'&&canMove(cur.shape,cur.x+1,cur.y)){cur.x++;e.preventDefault();}if(e.key==='ArrowDown'&&canMove(cur.shape,cur.x,cur.y+1)){cur.y++;dropCnt=0;e.preventDefault();}if(e.key==='ArrowUp'){const r=rotate(cur.shape);if(canMove(r,cur.x,cur.y))cur.shape=r;e.preventDefault();}if(e.key===' '){while(canMove(cur.shape,cur.x,cur.y+1))cur.y++;lock();dropCnt=0;e.preventDefault();}});
restart();`,

    hints: [
      'このコードはすでに完成しています。「▶ 実行」を押して動くことを確認しよう！',
      'プレビューのゲームにフォーカスしてからキーボード操作ができます。',
      'ここまで達成したことを誇りに思おう！',
    ],
  },
];
