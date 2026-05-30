/* ============================================================
   Math Learning — Fungsi Invers | script.js
   ============================================================ */

/* ===== NAVBAR ===== */
const navbar    = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const navMenu   = document.getElementById('navMenu');
const navLinks  = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 20);
  updateActiveLink();
});

hamburger.addEventListener('click', () => {
  navMenu.classList.toggle('open');
});

navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
  });
});

function updateActiveLink() {
  const sections = document.querySelectorAll('section[id]');
  let current = 'home';
  sections.forEach(sec => {
    if (window.scrollY >= sec.offsetTop - 120) current = sec.getAttribute('id');
  });
  navLinks.forEach(link => {
    const href = link.getAttribute('href').replace('#', '');
    link.classList.toggle('active',
      href === current ||
      (href === 'materi' && ['materi','syarat'].includes(current)) ||
      (href === 'rumus'  && ['rumus','contoh-menentukan'].includes(current)) ||
      (href === 'contoh-soal' && ['contoh-soal','hubungan','grafik','komposisi','rumus-penting','penerapan'].includes(current)) ||
      (href === 'kesimpulan' && current === 'kesimpulan')
    );
  });
}

/* ===== HERO CHART ===== */
function buildHeroChart() {
  const ctx = document.getElementById('heroChart');
  if (!ctx) return;

  // Pakai format {x,y} agar sumbu 0 tepat di tengah
  const pts = [-4,-3,-2,-1,0,1,2,3,4];
  const dFx  = pts.map(x => ({ x, y: 2*x+3 }));
  const dInv = pts.map(x => ({ x, y: (x-3)/2 }));
  const dYx  = [-6,6].map(x => ({ x, y: x }));

  new Chart(ctx, {
    type: 'scatter',
    data: {
      datasets: [
        {
          label:'f(x) = 2x+3',
          data: dFx,
          borderColor:'#60a5fa', backgroundColor:'rgba(96,165,250,.2)',
          borderWidth:2.5, pointRadius:4, pointBackgroundColor:'#60a5fa',
          showLine:true, tension:0,
        },
        {
          label:'f⁻¹(x) = (x−3)/2',
          data: dInv,
          borderColor:'#c084fc', backgroundColor:'rgba(192,132,252,.2)',
          borderWidth:2.5, pointRadius:4, pointBackgroundColor:'#c084fc',
          showLine:true, tension:0,
        },
        {
          label:'y = x',
          data: dYx,
          borderColor:'rgba(255,255,255,.4)', borderWidth:1.5,
          borderDash:[6,4], pointRadius:0,
          showLine:true, tension:0,
        },
      ],
    },
    options: {
      responsive:true,
      maintainAspectRatio: true,
      aspectRatio: 1,
      plugins: {
        legend:{ display:false },
        tooltip:{
          backgroundColor:'rgba(15,23,42,.9)', titleColor:'#fff',
          bodyColor:'rgba(255,255,255,.8)', padding:10, cornerRadius:8,
          callbacks:{
            label: ctx => `(${ctx.parsed.x}, ${ctx.parsed.y})`
          }
        },
      },
      scales: {
        x:{
          type:'linear', position:'center',          // ← sumbu X di tengah
          min:-6, max:6,
          grid:{ color:'rgba(255,255,255,.1)', lineWidth:1 },
          ticks:{ color:'rgba(255,255,255,.6)', font:{size:10}, stepSize:2 },
          border:{ color:'rgba(255,255,255,.5)', width:2 },
          title:{ display:true, text:'x', color:'rgba(255,255,255,.7)', font:{size:12,weight:'700'} },
        },
        y:{
          type:'linear', position:'center',          // ← sumbu Y di tengah
          min:-6, max:6,
          grid:{ color:'rgba(255,255,255,.1)', lineWidth:1 },
          ticks:{ color:'rgba(255,255,255,.6)', font:{size:10}, stepSize:2 },
          border:{ color:'rgba(255,255,255,.5)', width:2 },
          title:{ display:true, text:'y', color:'rgba(255,255,255,.7)', font:{size:12,weight:'700'} },
        },
      },
    },
  });
}

/* ===== GRAFIK SECTION CHART ===== */
function buildGrafikChart() {
  const ctx = document.getElementById('grafikChart');
  if (!ctx) return;

  const pts  = [-4,-3,-2,-1,0,1,2,3,4];
  const dFx  = pts.map(x => ({ x, y: 2*x+3 }));
  const dInv = pts.map(x => ({ x, y: (x-3)/2 }));
  const dYx  = [-7,7].map(x => ({ x, y: x }));

  // Plugin kustom: gambar label sumbu X dan Y di ujung panah
  const axisLabelPlugin = {
    id: 'axisLabels',
    afterDraw(chart) {
      const { ctx: c, chartArea:{ left, right, top, bottom }, scales:{ x, y } } = chart;
      const cx = x.getPixelForValue(0);
      const cy = y.getPixelForValue(0);
      c.save();
      c.font = 'bold 13px Poppins, sans-serif';
      c.fillStyle = '#374151';
      c.textAlign = 'left';
      c.fillText('X', right + 6, cy + 5);
      c.textAlign = 'center';
      c.fillText('Y', cx, top - 8);
      c.restore();
    }
  };

  new Chart(ctx, {
    type: 'scatter',
    plugins: [axisLabelPlugin],
    data: {
      datasets: [
        {
          label:'f(x) = 2x+3',
          data: dFx,
          borderColor:'#3b82f6', backgroundColor:'rgba(59,130,246,.15)',
          borderWidth:3, pointRadius:5, pointBackgroundColor:'#3b82f6',
          showLine:true, tension:0,
        },
        {
          label:'f⁻¹(x) = (x−3)/2',
          data: dInv,
          borderColor:'#a855f7', backgroundColor:'rgba(168,85,247,.15)',
          borderWidth:3, pointRadius:5, pointBackgroundColor:'#a855f7',
          showLine:true, tension:0,
        },
        {
          label:'y = x',
          data: dYx,
          borderColor:'#9ca3af', borderWidth:1.5,
          borderDash:[8,5], pointRadius:0,
          showLine:true, tension:0,
        },
      ],
    },
    options: {
      responsive:true,
      maintainAspectRatio: true,
      aspectRatio: 1,
      plugins: {
        legend:{ display:false },
        tooltip:{
          backgroundColor:'#1e1b4b', titleColor:'#fff',
          bodyColor:'rgba(255,255,255,.85)', padding:12, cornerRadius:10,
          callbacks:{
            label: ctx => `(${ctx.parsed.x}, ${ctx.parsed.y})`
          }
        },
      },
      scales: {
        x:{
          type:'linear', position:'center',          // ← sumbu X di tengah (y=0)
          min:-7, max:7,
          grid:{ color:'rgba(0,0,0,.07)', lineWidth:1 },
          ticks:{
            color:'#6b7280', font:{size:11}, stepSize:1,
            // Sembunyikan label "0" agar tidak tumpang tindih
            callback: v => v === 0 ? '' : v,
          },
          border:{ color:'#374151', width:2 },
        },
        y:{
          type:'linear', position:'center',          // ← sumbu Y di tengah (x=0)
          min:-7, max:7,
          grid:{ color:'rgba(0,0,0,.07)', lineWidth:1 },
          ticks:{
            color:'#6b7280', font:{size:11}, stepSize:1,
            callback: v => v === 0 ? '' : v,
          },
          border:{ color:'#374151', width:2 },
        },
      },
    },
  });
}

/* ===== TOGGLE PEMBAHASAN ===== */
function toggleSoal(btn) {
  const card       = btn.closest('.soal-card');
  const pembahasan = card.querySelector('.soal-pembahasan');
  const isOpen     = pembahasan.classList.contains('show');
  pembahasan.classList.toggle('show', !isOpen);
  btn.classList.toggle('open', !isOpen);
  btn.innerHTML = isOpen
    ? '<i class="fas fa-eye"></i> Lihat Penyelesaian'
    : '<i class="fas fa-eye-slash"></i> Sembunyikan';
}

/* ===== QUIZ ===== */
const correctAnswers = { q1:'b', q2:'a', q3:'b', q4:'c', q5:'b' };

document.querySelectorAll('.quiz-options input[type="radio"]').forEach(radio => {
  radio.addEventListener('change', updateProgress);
});

function updateProgress() {
  const answered = Object.keys(correctAnswers).filter(q =>
    document.querySelector(`input[name="${q}"]:checked`)
  ).length;
  const pct = (answered / 5) * 100;
  document.getElementById('progressFill').style.width = pct + '%';
  document.getElementById('progressText').textContent = `${answered} / 5 soal dijawab`;
}

function checkAnswers() {
  let score = 0;
  Object.entries(correctAnswers).forEach(([q, correct]) => {
    const selected = document.querySelector(`input[name="${q}"]:checked`);
    document.querySelectorAll(`input[name="${q}"]`).forEach(opt => {
      const label = opt.closest('.option');
      label.classList.remove('correct','wrong');
      if (opt.value === correct) label.classList.add('correct');
      else if (selected && opt.value === selected.value) label.classList.add('wrong');
    });
    if (selected && selected.value === correct) score++;
  });
  showResult(score);
}

function showResult(score) {
  const el  = document.getElementById('quizResult');
  const pct = Math.round((score/5)*100);
  let cls, emoji, msg;
  if (score === 5)     { cls='great'; emoji='🎉'; msg='Sempurna! Kamu menguasai materi ini!'; }
  else if (score >= 3) { cls='good';  emoji='👍'; msg='Bagus! Terus tingkatkan pemahamanmu.'; }
  else                 { cls='poor';  emoji='📚'; msg='Pelajari lagi materinya ya!'; }
  el.className = `quiz-result show ${cls}`;
  el.innerHTML = `
    <div class="result-score">${emoji} ${score}/5</div>
    <div class="result-msg">${msg}</div>
    <div class="result-detail">Skor kamu: ${pct}% — ${score} jawaban benar dari 5 soal</div>
  `;
  el.scrollIntoView({ behavior:'smooth', block:'nearest' });
}

function resetQuiz() {
  document.querySelectorAll('.quiz-options input[type="radio"]').forEach(r => {
    r.checked = false;
    r.closest('.option').classList.remove('correct','wrong');
  });
  document.getElementById('progressFill').style.width = '0%';
  document.getElementById('progressText').textContent = '0 / 5 soal dijawab';
  const el = document.getElementById('quizResult');
  el.className = 'quiz-result';
  el.innerHTML = '';
}

/* ===== SCROLL REVEAL ===== */
function revealOnScroll() {
  const targets = document.querySelectorAll(
    '.materi-card, .formula-card, .soal-card, .penerapan-card, ' +
    '.kesimpulan-item, .grafik-card, .rumus-card, .step-item, ' +
    '.komposisi-card, .hubungan-card, .syarat-item, .compare-card, ' +
    '.sifat-card, .kesimpulan-intro, .identitas-box'
  );
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
        observer.unobserve(entry.target);
      }
    });
  }, { threshold:0.08, rootMargin:'0px 0px -30px 0px' });

  targets.forEach((el, i) => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(28px)';
    el.style.transition = `opacity .5s ease ${(i % 8) * 0.07}s, transform .5s ease ${(i % 8) * 0.07}s`;
    observer.observe(el);
  });
}

/* ===== INIT ===== */
document.addEventListener('DOMContentLoaded', () => {
  buildHeroChart();
  buildGrafikChart();
  revealOnScroll();
  updateActiveLink();
});
