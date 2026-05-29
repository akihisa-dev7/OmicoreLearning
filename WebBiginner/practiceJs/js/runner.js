/* ── runner.js  プレビュー iframe を組み立てる ── */

const TETRIS_CSS = `
* { margin: 0; padding: 0; box-sizing: border-box; }
body {
  background: #0a0a14;
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  font-family: 'Arial', sans-serif;
  color: #e2e8f0;
}
#app {
  display: flex;
  gap: 20px;
  align-items: flex-start;
  padding: 20px;
}
#board {
  border: 2px solid #2a2a4a;
  display: block;
  background: #080812;
  box-shadow: 0 0 30px rgba(99,102,241,0.3);
}
#info {
  width: 130px;
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.info-box {
  background: #12122a;
  border: 1px solid #2a2a4a;
  border-radius: 10px;
  padding: 14px 12px;
  text-align: center;
}
.info-label {
  font-size: 0.68rem;
  color: #6366f1;
  letter-spacing: 2px;
  text-transform: uppercase;
  margin-bottom: 6px;
  font-weight: bold;
}
.info-value {
  font-size: 1.6rem;
  font-weight: 900;
  color: #fbbf24;
  line-height: 1;
}
#next-canvas {
  display: block;
  margin: 6px auto 0;
}
.info-box h3 {
  font-size: 0.68rem;
  color: #6366f1;
  letter-spacing: 2px;
  text-transform: uppercase;
  margin-bottom: 6px;
  font-weight: bold;
}
#gameover-screen {
  position: absolute;
  top: 0; left: 0;
  width: 100%; height: 100%;
  background: rgba(0,0,0,0.8);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 16px;
  border-radius: 2px;
}
#gameover-screen h2 {
  font-size: 1.8rem;
  color: #f87171;
  font-weight: 900;
  letter-spacing: 3px;
}
#restart-btn {
  padding: 10px 28px;
  background: #6366f1;
  border: none;
  border-radius: 8px;
  color: white;
  font-size: 1rem;
  font-weight: bold;
  cursor: pointer;
  transition: all 0.2s;
}
#restart-btn:hover {
  background: #818cf8;
  transform: translateY(-2px);
}
.board-wrap {
  position: relative;
}
`;

const GAME_HTML_TEMPLATE = `
  <div id="app">
    <div class="board-wrap">
      <canvas id="board"></canvas>
      <div id="gameover-screen" style="display:none;">
        <h2>GAME OVER</h2>
        <button id="restart-btn" onclick="restart()">もう一度</button>
      </div>
    </div>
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
  </div>
`;

function buildHtmlPreview(userCode) {
  return `<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="UTF-8">
<style>${TETRIS_CSS}</style>
</head>
<body>
${GAME_HTML_TEMPLATE}
<script>
(function() {
try {
${userCode}
} catch(e) {
  document.body.innerHTML = '<div style="color:#f87171;padding:24px;font-family:monospace;font-size:0.85rem;white-space:pre-wrap;background:#06060f;min-height:100vh;">' +
    '<strong style="font-size:1rem;">エラーが発生しました</strong>\\n\\n' + e.message + '</div>';
}
})();
<\/script>
</body>
</html>`;
}

function buildStructurePreview(userHtml) {
  return `<!DOCTYPE html>
<html lang="ja">
<head>
<meta charset="UTF-8">
<style>
* { margin: 0; padding: 0; box-sizing: border-box; }
body { background: #0a0a14; color: #e2e8f0; font-family: Arial, sans-serif; padding: 16px; min-height: 100vh; }
canvas { background: #080812; border: 2px solid #2a2a4a; display: block; }
#app { display: flex; gap: 20px; padding: 10px; align-items: flex-start; }
#info { width: 130px; display: flex; flex-direction: column; gap: 12px; }
.info-box { background: #12122a; border: 1px solid #2a2a4a; border-radius: 10px; padding: 14px 12px; text-align: center; }
.info-label { font-size: 0.68rem; color: #6366f1; letter-spacing: 2px; text-transform: uppercase; margin-bottom: 6px; font-weight: bold; }
.info-value { font-size: 1.6rem; font-weight: 900; color: #fbbf24; }
.info-box h3 { font-size: 0.68rem; color: #6366f1; letter-spacing: 2px; text-transform: uppercase; margin-bottom: 6px; font-weight: bold; }
.board-wrap { position: relative; }
#gameover-screen { position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.8); display: none; align-items: center; justify-content: center; }
</style>
</head>
<body>
${userHtml}
</body>
</html>`;
}

function runCode() {
  const ch = CHAPTERS[currentChapter];
  const code = document.getElementById('codeEditor').value;
  const frame = document.getElementById('previewFrame');
  const note  = document.getElementById('previewNote');

  if (ch.type === 'html') {
    frame.srcdoc = buildStructurePreview(code);
    note.textContent = 'HTMLの骨組みを確認しよう';
  } else {
    frame.srcdoc = buildHtmlPreview(code);
    note.textContent = '▶ 実行でテトリスが動くか確認しよう';
  }
}
