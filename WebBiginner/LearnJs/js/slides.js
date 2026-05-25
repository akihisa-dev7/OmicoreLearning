/* ── Intro slides ── */
const TOTAL = 10;
let current = 1;

function goToSlide(n) {
  document.querySelectorAll('.slide').forEach(s => s.classList.remove('active'));
  const t = document.querySelector(`.slide[data-index="${n}"]`);
  if (t) t.classList.add('active');
  document.querySelectorAll('.dot').forEach((d, i) => d.classList.toggle('active', i + 1 === n));
  document.getElementById('prevBtn').disabled = n === 1;
  document.getElementById('nextBtn').disabled = n === TOTAL;
  document.getElementById('startBtn').style.display = n === TOTAL ? 'inline-block' : 'none';
  current = n;
}

function changeSlide(dir) {
  const next = current + dir;
  if (next >= 1 && next <= TOTAL) goToSlide(next);
}

document.addEventListener('DOMContentLoaded', () => {
  const dots = document.getElementById('dots');
  for (let i = 1; i <= TOTAL; i++) {
    const d = document.createElement('span');
    d.className = 'dot' + (i === 1 ? ' active' : '');
    d.onclick = () => goToSlide(i);
    dots.appendChild(d);
  }
  goToSlide(1);
});

document.addEventListener('keydown', e => {
  if (document.getElementById('exercise-section').style.display !== 'none') return;
  if (e.key === 'ArrowRight') changeSlide(1);
  if (e.key === 'ArrowLeft')  changeSlide(-1);
});
