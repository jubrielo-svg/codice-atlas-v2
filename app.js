/* ═══════════════════════════════════════
   CÓDICE ATLAS — ENGINE CORE
   Navigation + UITHA Calculator
═══════════════════════════════════════ */

// ─── NAVIGATION ───
function showSec(id) {
  document.querySelectorAll('.sec').forEach(s => s.classList.remove('act'));
  document.querySelectorAll('.nb').forEach(b => b.classList.remove('act'));
  const sec = document.getElementById(id);
  if (sec) sec.classList.add('act');
  event.target.classList.add('act');
}

// ─── UITHA CALCULATOR ───
function calcUitha() {
  const spo2 = parseFloat(document.getElementById('cSpo2').value);
  const hrv = parseFloat(document.getElementById('cHrv').value);
  const sleep = parseFloat(document.getElementById('cSleep').value);
  const load = parseFloat(document.getElementById('cLoad').value);
  document.getElementById('cSpo2D').textContent = spo2.toFixed(1) + '%';
  document.getElementById('cHrvD').textContent = hrv + ' ms';
  document.getElementById('cSleepD').textContent = sleep.toFixed(1);
  document.getElementById('cLoadD').textContent = load;

  const hrvN = (hrv - 20) / 80;
  const sleepN = (sleep - 4) / 6;
  const loadN = 1 - ((load - 20) / 80);
  const cri = 0.40 * hrvN + 0.35 * sleepN + 0.25 * loadN;
  const uitha = 0.30 * (spo2 / 100) * cri;
  const uPct = (uitha * 100).toFixed(1);
  const eme = (30 - parseFloat(uPct)).toFixed(1);

  document.getElementById('cCRI').textContent = cri.toFixed(3);
  document.getElementById('cUITHA').textContent = uPct + '%';
  document.getElementById('cEME').textContent = '+' + eme + '%';
  document.getElementById('cTrace').textContent =
    `CRI = 0.40×${hrvN.toFixed(2)} + 0.35×${sleepN.toFixed(2)} + 0.25×${loadN.toFixed(2)} = ${cri.toFixed(3)}`;

  let zona, zColor;
  if (parseFloat(uPct) >= 16) { zona = '⬢ VERDE — Carga completa'; zColor = 'var(--green-pale)'; }
  else if (parseFloat(uPct) >= 10) { zona = '⬢ AMARILLO — Carga moderada'; zColor = '#e0a040'; }
  else { zona = '⬢ ROJO — Solo recuperación'; zColor = '#e05848'; }
  const el = document.getElementById('cZONA');
  el.textContent = zona;
  el.style.color = zColor;
}

// ─── WIZARD STATE ───
let wizState = { role: '', cat: '', sport: '', zone: '', uitha: 13, period: 'prep' };
const sportDB = {
  grupal: ['Fútbol', 'Baloncesto', 'Voleibol', 'Fútbol Sala', 'Rugby', 'Handball', 'Hockey'],
  individual: ['Atletismo — Velocidad', 'Atletismo — Medio Fondo', 'Atletismo — Fondo', 'Atletismo — Saltos', 'Atletismo — Lanzamientos', 'Natación', 'Boxeo', 'Taekwondo', 'Lucha', 'Judo', 'Halterofilia', 'Gimnasia'],
  montana: ['Trail Running', 'Ciclismo de Ruta', 'Ciclismo MTB', 'Alpinismo', 'Escalada en Roca', 'Marcha Atlética']
};

function setRole(role, el) {
  wizState.role = role;
  document.querySelectorAll('.role-card').forEach(c => c.classList.remove('sel'));
  el.classList.add('sel');
  setTimeout(() => wizStep(2), 300);
}
function setCat(cat, el) {
  wizState.cat = cat;
  document.querySelectorAll('.cat-card').forEach(c => c.classList.remove('sel'));
  el.classList.add('sel');
  const sel = document.getElementById('sportSelect');
  sel.innerHTML = sportDB[cat].map(s => `<option value="${s}">${s}</option>`).join('');
  setTimeout(() => wizStep(3), 300);
}
function wizBack() { wizStep(2); }
function wizBackTo(n) { wizStep(n); }
function wizNext3() { wizState.sport = document.getElementById('sportSelect').value; wizState.zone = document.getElementById('zoneSelect').value; wizStep(4); }

function wizStep(n) {
  document.querySelectorAll('.wiz-step').forEach(s => s.classList.remove('show'));
  document.getElementById('ws' + n).classList.add('show');
  for (let i = 1; i <= 4; i++) {
    const wp = document.getElementById('wp' + i);
    wp.className = 'wp' + (i < n ? ' done' : i === n ? ' act' : '');
  }
}

function showModel(id, el) {
  document.querySelectorAll('.mp').forEach(m => m.classList.remove('act'));
  document.querySelectorAll('.mt').forEach(t => t.classList.remove('act'));
  document.getElementById(id).classList.add('act');
  el.classList.add('act');
}

function resetMatrix() {
  document.getElementById('taxoWiz').style.display = '';
  document.getElementById('taxoDash').style.display = 'none';
  wizStep(1);
}

// ─── MACROCICLO NAVIGATION ───
// Macro modes are now auto-detected based on wizState.cat inside macro-engine.js

function selectPeriod(p) {
  ['A', 'B', 'C'].forEach(x => {
    document.getElementById('pt-' + x)?.classList.toggle('act', x === p);
    document.getElementById('mac-' + x)?.classList.toggle('act', x === p);
    document.getElementById('tls-' + x)?.classList.toggle('act', x === p);
  });
  const subs = { A: 'A1', B: 'B1', C: 'C1' };
  selectSp(p, subs[p]);
}

function selectSp(period, sp) {
  const parent = document.getElementById('mac-' + period);
  if (!parent) return;
  parent.querySelectorAll('.mac-spbtn').forEach(b => b.classList.remove('act'));
  parent.querySelectorAll('.mac-spc').forEach(c => c.classList.remove('act'));
  const btn = document.getElementById('spbtn-' + sp);
  const content = document.getElementById('sp-' + sp);
  if (btn) btn.classList.add('act');
  if (content) content.classList.add('act');
}

// ─── SCIENCE PILLAR NAVIGATION ───
function showSciPillar(id) {
  document.querySelectorAll('.sci-content').forEach(c => c.classList.remove('act'));
  document.querySelectorAll('.sci-pbtn').forEach(b => b.classList.remove('act'));
  document.getElementById('sci-' + id)?.classList.add('act');
  document.getElementById('scibtn-' + id)?.classList.add('act');
}

// ─── INIT ON LOAD ───
document.addEventListener('DOMContentLoaded', () => {
  calcUitha();
  buildMacrociclo();
  buildScience();
  buildZones();
});
