/* ================================================================
   SLIDE NAVIGATION
================================================================ */
const TOTAL = 10;
let cur = 0;

const dotsEl  = document.getElementById('dots');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const counter = document.getElementById('slide-counter');

// Build dot nav
for (let i = 0; i < TOTAL; i++) {
  const d = document.createElement('div');
  d.className = 'dot' + (i === 0 ? ' active' : '');
  d.onclick = () => goToSlide(i);
  dotsEl.appendChild(d);
}

function goToSlide(idx) {
  document.getElementById('s' + (cur + 1)).classList.remove('active');
  dotsEl.children[cur].classList.remove('active');
  cur = idx;
  document.getElementById('s' + (cur + 1)).classList.add('active');
  dotsEl.children[cur].classList.add('active');
  prevBtn.disabled = cur === 0;
  nextBtn.disabled = cur === TOTAL - 1;
  counter.textContent = (cur + 1) + ' / ' + TOTAL;
}

function changeSlide(dir) {
  const n = cur + dir;
  if (n >= 0 && n < TOTAL) goToSlide(n);
}

document.addEventListener('keydown', e => {
  if (!document.getElementById('slide-section').classList.contains('hidden')) {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') changeSlide(1);
    if (e.key === 'ArrowLeft'  || e.key === 'ArrowUp')   changeSlide(-1);
  }
});

goToSlide(0);
