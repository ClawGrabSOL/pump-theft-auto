// ===== Loading bar with named stages =====
const pctEl = document.getElementById('pct');
const barEl = document.getElementById('barFill');
const stageEl = document.getElementById('stage');
const tipEl = document.getElementById('tip');

const TIPS = [
  "Press [SPACE] to skip the cutscene… if you dare.",
  "Connect your wallet to claim your starter pump.",
  "Rugs in San Andegen don't roll themselves.",
  "Never trust an NPC offering a 1000x.",
  "Diamond hands cost extra in this economy.",
  "The cops can't catch you if your gas is high enough.",
  "Liquidity is just chaos with a roadmap.",
  "Your character's haircut affects slippage. Probably.",
  "Stake fast. Run faster.",
  "If the chart looks like a ramp, it's a ramp."
];

const STAGES = [
  { until: 10,  name: "INIT_BOOT" },
  { until: 22,  name: "LOADING_TEXTURES" },
  { until: 38,  name: "STREAMING_WORLD" },
  { until: 54,  name: "SPAWNING_NPCS" },
  { until: 68,  name: "SYNC_WALLETS" },
  { until: 80,  name: "WARMING_CHARTS" },
  { until: 92,  name: "CONNECTING_RPC" },
  { until: 99,  name: "FINALIZING" },
  { until: 100, name: "READY" },
];

let tipIdx = 0;
setInterval(() => {
  tipIdx = (tipIdx + 1) % TIPS.length;
  tipEl.style.opacity = 0;
  setTimeout(() => { tipEl.textContent = TIPS[tipIdx]; tipEl.style.opacity = 1; }, 220);
}, 4200);

let pct = 0;
function tickLoad() {
  const target = pct < 92 ? pct + Math.random() * 3.4 : pct + Math.random() * 0.25;
  pct = Math.min(99, target);
  pctEl.textContent = Math.floor(pct);
  barEl.style.width = pct + '%';
  const stage = STAGES.find(s => pct < s.until) || STAGES[STAGES.length - 1];
  stageEl.textContent = stage.name;
  setTimeout(tickLoad, 220 + Math.random() * 380);
}
tickLoad();

// ===== Clock =====
const clockEl = document.getElementById('clock');
function tickClock(){
  const d = new Date();
  const hh = String(d.getHours()).padStart(2,'0');
  const mm = String(d.getMinutes()).padStart(2,'0');
  clockEl.textContent = `${hh}:${mm}`;
}
tickClock();
setInterval(tickClock, 1000 * 15);

// ===== Live ping + player count (small cozy server vibe) =====
const pingEl = document.getElementById('ping');
const playersEl = document.getElementById('players');
let players = 17;
setInterval(() => {
  // ping flickers between 18-42
  pingEl.textContent = 18 + Math.floor(Math.random() * 25);
  // players drift between 12 and 20
  const delta = (Math.random() < .5 ? -1 : 1) * (Math.random() < .7 ? 1 : 0);
  players = Math.max(12, Math.min(20, players + delta));
  playersEl.textContent = players;
}, 2200);

// ===== Tabs =====
const tabs = document.querySelectorAll('.tab');
const signup = document.getElementById('signupForm');
const signin = document.getElementById('signinForm');
tabs.forEach(t => t.addEventListener('click', () => {
  tabs.forEach(x => x.classList.remove('active'));
  t.classList.add('active');
  if (t.dataset.tab === 'signup') {
    signup.classList.remove('hidden');
    signin.classList.add('hidden');
  } else {
    signin.classList.remove('hidden');
    signup.classList.add('hidden');
  }
}));

// ===== Toast =====
const toast = document.getElementById('toast');
let toastTimer;
function showToast(msg) {
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

// ===== Wallet connect (mock) =====
function shortAddr() {
  const hex = '0123456789abcdef';
  let s = '', e = '';
  for (let i = 0; i < 4; i++) s += hex[Math.floor(Math.random()*16)];
  for (let i = 0; i < 4; i++) e += hex[Math.floor(Math.random()*16)];
  return `0x${s}…${e}`;
}

const walletStatus = document.getElementById('walletStatus');
const walletStatusText = document.getElementById('walletStatusText');
let activeWallet = null;

function connect(name) {
  const addr = shortAddr();
  activeWallet = { name, addr };
  walletStatus.hidden = false;
  walletStatusText.textContent = `${name.toUpperCase()} · ${addr}`;
  document.querySelectorAll('.wallet-chip').forEach(c => {
    c.classList.toggle('connected', c.dataset.wallet === name);
  });
  showToast(`✅ ${name} connected — ${addr}`);
}

function disconnect() {
  activeWallet = null;
  walletStatus.hidden = true;
  document.querySelectorAll('.wallet-chip').forEach(c => c.classList.remove('connected'));
  showToast('🔌 Wallet disconnected.');
}

document.querySelectorAll('.wallet-chip').forEach(c => {
  c.addEventListener('click', () => connect(c.dataset.wallet));
});
document.getElementById('walletDisconnect').addEventListener('click', disconnect);

// ===== Form submissions (mock) =====
signup.addEventListener('submit', e => {
  e.preventDefault();
  const u = signup.querySelector('input[name=username]').value;
  showToast(`🎮 Character "${u}" created. Booting San Andegen…`);
});
signin.addEventListener('submit', e => {
  e.preventDefault();
  showToast('🔓 Logging in to San Andegen…');
});

// ===== Easter egg: SPACE skips =====
window.addEventListener('keydown', e => {
  if (e.code === 'Space' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
    e.preventDefault();
    pct = 99;
    pctEl.textContent = 99;
    barEl.style.width = '99%';
    showToast('⏭ Skipping cutscene…');
  }
});

// ===== Subtle parallax on background =====
const bgEl = document.querySelector('.bg');
window.addEventListener('mousemove', e => {
  const x = (e.clientX / window.innerWidth - 0.5) * 12;
  const y = (e.clientY / window.innerHeight - 0.5) * 12;
  bgEl.style.transform = `scale(1.08) translate(${x}px, ${y}px)`;
}, { passive: true });
