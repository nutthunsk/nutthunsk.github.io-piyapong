const root = document.getElementById('confetti-root');
const btn = document.getElementById('celebrate');
const title = document.getElementById('title');

btn.addEventListener('click', () => {
  title.textContent = '🎉 สุขสันต์วันเกิดนะ 🎂';
  burst(90);
  playMelody();
});

// สร้าง confetti
function rand(min, max) { return Math.random() * (max - min) + min; }

function burst(count = 60) {
  const colors = ['#FF8A80', '#FFD180', '#A7FFEB', '#80D8FF', '#B388FF', '#FF80AB'];
  for (let i = 0; i < count; i++) {
    const el = document.createElement('div');
    el.className = 'confetti';
    const w = rand(8, 18);
    el.style.width = `${w}px`; el.style.height = `${w * 1.3}px`;
    el.style.left = `${rand(5, 95)}vw`;
    el.style.background = colors[Math.floor(rand(0, colors.length))];
    const duration = rand(2.5, 5.0);
    el.style.animationDuration = `${duration}s`;
    el.style.transform = `translateY(-20vh) rotate(${rand(0, 360)}deg)`;
    root.appendChild(el);
    el.addEventListener('animationend', () => el.remove());
  }
}

// เพลงง่าย ๆ
function playMelody() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes = [392,392,440,392,523,494,392,330,330,294,261];
    let t = 0;
    for (let i = 0; i < notes.length; i++) {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = notes[i];
      osc.connect(g); g.connect(ctx.destination);
      const start = ctx.currentTime + t;
      g.gain.setValueAtTime(0.001, start);
      g.gain.exponentialRampToValueAtTime(0.18, start + 0.02);
      osc.start(start);
      const dur = 0.20;
      g.gain.exponentialRampToValueAtTime(0.001, start + dur);
      osc.stop(start + dur + 0.02);
      t += 0.24;
    }
  } catch (e) {
    console.warn('Audio not available', e);
  }
}
