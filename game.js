// ============================================================================
// Hooba Baabi Baabi Bo — HD Jackie Chan Adventures 2D Arcade Brawler
// Features: HiDPI HD Canvas, 6 Unique Super Animations, Final Boss Intro, Fullscreen
// ============================================================================

// 1. LOGICAL HD RESOLUTION & FIGHTER ROSTER
const GAME_W = 1280;
const GAME_H = 600;
const GROUND_Y = 510;
const GRAVITY = 0.85;

const FIGHTERS = [
  {
    id: "jackie",
    name: "Jackie Chan",
    title: "Section 13 Martial Artist",
    icon: "🥋",
    color: "#d6b37c",
    shirt: "#2563eb",
    trim: "#facc15",
    power: 1.05,
    speed: 6.8,
    scale: 1.0,
    superName: "DRAGON TALISMAN BLAST!",
    superKind: "dragon_beam",
    hitCallout: "HI-YAA!",
    projSymbol: "龍",
    projColor: "#f97316",
    isBoss: false
  },
  {
    id: "uncle",
    name: "Uncle Chan",
    title: "Chi Master of Magic",
    icon: "🍵",
    color: "#881337",
    shirt: "#4c0519",
    trim: "#10b981",
    power: 1.0,
    speed: 5.8,
    scale: 0.96,
    superName: "HOOBA BAABI BAABI BO!",
    superKind: "lotus_wave",
    hitCallout: "ONE MORE THING!",
    projSymbol: "咒",
    projColor: "#10b981",
    isBoss: false
  },
  {
    id: "jade",
    name: "Jade Chan",
    title: "T-Girl Talisman Ace",
    icon: "⚡",
    color: "#eab308",
    shirt: "#9333ea",
    trim: "#38bdf8",
    power: 0.95,
    speed: 7.6,
    scale: 0.88,
    superName: "RABBIT & ROOSTER BLITZ!",
    superKind: "rabbit_blitz",
    hitCallout: "T-GIRL!",
    projSymbol: "兔",
    projColor: "#38bdf8",
    isBoss: false
  },
  {
    id: "tohru",
    name: "Tohru",
    title: "Giant Reformed Enforcer",
    icon: "👹",
    color: "#0f766e",
    shirt: "#1e293b",
    trim: "#fde047",
    power: 1.25,
    speed: 5.0,
    scale: 1.2,
    superName: "OX TALISMAN QUAKE!",
    superKind: "ox_quake",
    hitCallout: "SMASH!",
    projSymbol: "牛",
    projColor: "#f59e0b",
    isBoss: false
  },
  {
    id: "valmont",
    name: "Valmont",
    title: "Dark Hand Mastermind",
    icon: "🎩",
    color: "#15803d",
    shirt: "#7e22ce",
    trim: "#c084fc",
    power: 1.1,
    speed: 6.2,
    scale: 1.02,
    superName: "SHADOWKHAN STRIKE!",
    superKind: "shadowkhan_swarm",
    hitCallout: "DARK HAND!",
    projSymbol: "影",
    projColor: "#a855f7",
    isBoss: false
  },
  {
    id: "shendu",
    name: "Shendu",
    title: "Final Boss • Demon Sorcerer",
    icon: "🐉",
    color: "#059669",
    shirt: "#064e3b",
    trim: "#ef4444",
    power: 1.22,
    speed: 5.7,
    scale: 1.16,
    superName: "DRAGON FIRE INFERNO!",
    superKind: "shendu_inferno",
    hitCallout: "BURN!",
    projSymbol: "火",
    projColor: "#ef4444",
    isBoss: true
  }
];

const STAGES = {
  uncle_shop: {
    label: "Uncle's Dojo Sunset",
    skyTop: "#451a03",
    skyMid: "#c2410c",
    skyBottom: "#fde68a",
    floor: "#1c0d06",
    floorLine: "#f59e0b",
    moteColor: "rgba(254, 240, 138, 0.55)"
  },
  section13: {
    label: "Section 13 Cyber Dojo",
    skyTop: "#082f49",
    skyMid: "#0284c7",
    skyBottom: "#bae6fd",
    floor: "#09131f",
    floorLine: "#38bdf8",
    moteColor: "rgba(186, 230, 253, 0.55)"
  },
  demon_temple: {
    label: "Shendu's Blood Temple",
    skyTop: "#2b0509",
    skyMid: "#991b1b",
    skyBottom: "#fb923c",
    floor: "#140608",
    floorLine: "#ef4444",
    moteColor: "rgba(251, 146, 60, 0.65)"
  },
  chinatown: {
    label: "Chinatown Twilight",
    skyTop: "#042f2e",
    skyMid: "#0f766e",
    skyBottom: "#fcd34d",
    floor: "#091716",
    floorLine: "#10b981",
    moteColor: "rgba(253, 224, 71, 0.55)"
  }
};

// 2. DOM ELEMENTS
const canvas = document.getElementById("fightCanvas");
const ctx = canvas.getContext("2d");
const arenaWrapper = document.getElementById("arenaWrapper");

const p1ChoicesEl = document.getElementById("p1Choices");
const cpuChoicesEl = document.getElementById("cpuChoices");
const stageSelectEl = document.getElementById("stageSelect");
const difficultySelectEl = document.getElementById("difficultySelect");
const startMatchBtn = document.getElementById("startMatchBtn");
const fullscreenSiteBtn = document.getElementById("fullscreenSiteBtn");
const fullscreenArenaBtn = document.getElementById("fullscreenArenaBtn");
const pauseBtn = document.getElementById("pauseBtn");
const restartBtn = document.getElementById("restartBtn");
const soundToggleBtn = document.getElementById("soundToggleBtn");
const streakBadge = document.getElementById("streakBadge");

const p1HudName = document.getElementById("p1HudName");
const cpuHudName = document.getElementById("cpuHudName");
const p1HudPortrait = document.getElementById("p1HudPortrait");
const cpuHudPortrait = document.getElementById("cpuHudPortrait");
const p1HpBar = document.getElementById("p1HpBar");
const cpuHpBar = document.getElementById("cpuHpBar");
const p1HpText = document.getElementById("p1HpText");
const cpuHpText = document.getElementById("cpuHpText");
const p1ChiBar = document.getElementById("p1ChiBar");
const cpuChiBar = document.getElementById("cpuChiBar");
const p1ChiText = document.getElementById("p1ChiText");
const cpuChiText = document.getElementById("cpuChiText");
const timerDisplay = document.getElementById("timerDisplay");
const stageBadge = document.getElementById("stageBadge");
const superTouchBtn = document.getElementById("superTouchBtn");

const arenaOverlay = document.getElementById("arenaOverlay");
const overlayTitle = document.getElementById("overlayTitle");
const overlaySubtitle = document.getElementById("overlaySubtitle");
const overlayPrimaryBtn = document.getElementById("overlayPrimaryBtn");

// 3. GAME STATE
let selectedP1Id = "jackie";
let selectedCpuId = "shendu";
let currentStageKey = "uncle_shop";
let currentDifficulty = "normal";

let soundEnabled = true;
let audioCtx = null;

let isPaused = false;
let isMatchOver = false;
let matchTimer = 60;
let winStreak = 0;
let shakeTimer = 0;
let hitStopTimer = 0;
let koSlowMoTimer = 0;
let hasTriggeredKoSlowMo = false;
let activeSuperSequence = null;
let bossIntroTimer = 0;
let superFlashTimer = 0;
let superFlashOwner = null;
let frameCount = 0;
let lastSecondTick = performance.now();

let player1 = null;
let cpu = null;
let superEntities = [];
let afterimages = [];
let particles = [];
let ambientMotes = [];
let floatingTexts = [];
let keys = {};

// 4. HIDPI CANVAS SETUP (RAZOR-SHARP HD)
function setupHiDPICanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = GAME_W * dpr;
  canvas.height = GAME_H * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

// 5. WEB AUDIO SYNTH SOUND EFFECTS
function playBeep(freq, duration, type = "square", volume = 0.08) {
  if (!soundEnabled) return;
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(volume, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + duration);
  } catch (err) {
    // Ignore audio errors if blocked
  }
}

function playMagicChantSound() {
  playBeep(523, 0.09, "triangle", 0.09);
  setTimeout(() => playBeep(659, 0.09, "triangle", 0.09), 70);
  setTimeout(() => playBeep(784, 0.18, "sawtooth", 0.08), 140);
}

function playBossRoarSound() {
  playBeep(95, 0.45, "sawtooth", 0.11);
  setTimeout(() => playBeep(72, 0.55, "sawtooth", 0.1), 160);
  setTimeout(() => playBeep(145, 0.35, "square", 0.08), 320);
}

// 6. FULLSCREEN CONTROLS (DESKTOP & MOBILE / iOS FALLBACK)
function setPseudoFullscreen(active) {
  arenaWrapper.classList.toggle("arena-pseudo-fullscreen", active);
  document.body.classList.toggle("no-scroll", active);
  syncFullscreenButtons();
}

function toggleFullscreen(targetEl) {
  // Exit if pseudo-fullscreen is currently active
  if (arenaWrapper.classList.contains("arena-pseudo-fullscreen")) {
    setPseudoFullscreen(false);
    return;
  }

  const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
  if (!fsEl) {
    const req = targetEl.requestFullscreen || targetEl.webkitRequestFullscreen;
    if (req) {
      Promise.resolve(req.call(targetEl)).catch(() => {
        setPseudoFullscreen(true);
      });
    } else {
      // iOS Safari fallback
      setPseudoFullscreen(true);
    }
  } else {
    const exit = document.exitFullscreen || document.webkitExitFullscreen;
    if (exit) Promise.resolve(exit.call(document)).catch(() => {});
  }
}

function syncFullscreenButtons() {
  const fsEl = document.fullscreenElement || document.webkitFullscreenElement;
  const isPseudo = arenaWrapper.classList.contains("arena-pseudo-fullscreen");
  fullscreenSiteBtn.textContent = fsEl === document.documentElement ? "⛶ Exit Fullscreen" : "⛶ Fullscreen";
  fullscreenArenaBtn.textContent =
    fsEl === arenaWrapper || isPseudo ? "⛶ Exit Arena FS" : "⛶ Arena Fullscreen (F)";
}

// 7. FIGHTER SELECTION UI & GTA-STYLE PORTRAIT RENDERER
function renderFighterPortrait(portraitCanvas, fighter, facing = 1) {
  if (!portraitCanvas) return;
  const pctx = portraitCanvas.getContext("2d");
  const w = portraitCanvas.width;
  const h = portraitCanvas.height;

  pctx.clearRect(0, 0, w, h);

  // GTA-style stylized diagonal backdrop + rim glow
  const bgGrad = pctx.createLinearGradient(0, 0, w, h);
  bgGrad.addColorStop(0, "#111827");
  bgGrad.addColorStop(0.55, fighter.shirt);
  bgGrad.addColorStop(1, fighter.color);
  pctx.fillStyle = bgGrad;
  pctx.fillRect(0, 0, w, h);

  // Diagonal comic/GTA graphic slash
  pctx.fillStyle = "rgba(255, 255, 255, 0.08)";
  pctx.beginPath();
  pctx.moveTo(0, h * 0.65);
  pctx.lineTo(w, h * 0.25);
  pctx.lineTo(w, h);
  pctx.lineTo(0, h);
  pctx.closePath();
  pctx.fill();

  // Render realistic head & shoulders framed cleanly in GTA portrait
  const scale = h / 98;
  pctx.save();
  pctx.translate(facing === 1 ? w * 0.46 : w * 0.54, h + 102 * scale);
  pctx.scale(facing * scale, scale);
  drawRealisticHeadAndBust(pctx, { ...fighter, hurtTimer: 0, attackTimer: 0 }, 0, true);
  pctx.restore();
}

function buildFighterCard(fighter, isSelected, selectedClass, badgeTextClass, showBossBadge) {
  const col = document.createElement("div");
  col.className = "col-6";
  const pwrStars = "★".repeat(Math.min(5, Math.round(fighter.power * 3.8)));
  const spdStars = "★".repeat(Math.min(5, Math.round(fighter.speed * 0.65)));
  const bossTag = showBossBadge && fighter.isBoss
    ? `<span class="badge bg-danger text-white ms-1" style="font-size:0.6rem;">👑 BOSS</span>`
    : "";

  col.innerHTML = `
    <div class="fighter-option ${isSelected ? selectedClass : ""}" data-id="${fighter.id}">
      <div class="d-flex align-items-center gap-2 mb-2">
        <canvas width="116" height="116" class="fighter-portrait-canvas"></canvas>
        <div class="overflow-hidden">
          <div class="fw-bold small text-white text-truncate">${fighter.name}${bossTag}</div>
          <div class="text-secondary text-truncate" style="font-size: 0.72rem;">${fighter.title}</div>
        </div>
      </div>
      <div class="d-flex justify-content-between stat-mini mb-1">
        <span>PWR ${pwrStars}</span>
        <span>SPD ${spdStars}</span>
      </div>
      <span class="badge bg-dark border border-secondary ${badgeTextClass} d-block text-truncate" style="font-size: 0.68rem;">
        ✨ ${fighter.superName}
      </span>
    </div>
  `;
  renderFighterPortrait(col.querySelector(".fighter-portrait-canvas"), fighter, showBossBadge ? -1 : 1);
  return col;
}

function renderFighterChoices() {
  p1ChoicesEl.innerHTML = "";
  cpuChoicesEl.innerHTML = "";

  FIGHTERS.forEach((f) => {
    const p1Card = buildFighterCard(f, f.id === selectedP1Id, "selected-p1", "text-warning", false);
    p1Card.querySelector(".fighter-option").addEventListener("click", () => {
      selectedP1Id = f.id;
      renderFighterChoices();
      playBeep(540, 0.07, "triangle");
    });
    p1ChoicesEl.appendChild(p1Card);

    const cpuCard = buildFighterCard(f, f.id === selectedCpuId, "selected-cpu", "text-danger", true);
    cpuCard.querySelector(".fighter-option").addEventListener("click", () => {
      selectedCpuId = f.id;
      renderFighterChoices();
      playBeep(410, 0.07, "triangle");
    });
    cpuChoicesEl.appendChild(cpuCard);
  });
}

// 8. FIGHTER FACTORY & MATCH SETUP
function createFighter(fighterId, x, facing) {
  const data = FIGHTERS.find((f) => f.id === fighterId) || FIGHTERS[0];
  return {
    ...data,
    x,
    y: GROUND_Y,
    vx: 0,
    vy: 0,
    width: Math.round(64 * data.scale),
    height: Math.round(152 * data.scale),
    facing,
    hp: 100,
    chi: 0,
    isBlocking: false,
    attackType: null,
    attackTimer: 0,
    hasHitThisSwing: false,
    hurtTimer: 0,
    cpuCooldown: 0
  };
}

function startNewMatch() {
  currentStageKey = stageSelectEl.value;
  currentDifficulty = difficultySelectEl.value;

  player1 = createFighter(selectedP1Id, 260, 1);
  cpu = createFighter(selectedCpuId, 1020, -1);

  superEntities = [];
  afterimages = [];
  particles = [];
  floatingTexts = [];
  initAmbientMotes();
  matchTimer = 60;
  shakeTimer = 0;
  hitStopTimer = 0;
  koSlowMoTimer = 0;
  hasTriggeredKoSlowMo = false;
  activeSuperSequence = null;
  superFlashTimer = 0;
  superFlashOwner = null;
  isPaused = false;
  isMatchOver = false;
  lastSecondTick = performance.now();

  p1HudName.textContent = `${player1.icon} ${player1.name}`;
  cpuHudName.textContent = cpu.isBoss ? `${cpu.name} 👑` : `${cpu.name} ${cpu.icon}`;
  renderFighterPortrait(p1HudPortrait, player1, 1);
  renderFighterPortrait(cpuHudPortrait, cpu, -1);
  stageBadge.textContent = STAGES[currentStageKey].label;

  hideOverlay();
  updateHUD();

  // Trigger Final Boss Shendu Special Entrance Animation!
  if (cpu.isBoss) {
    bossIntroTimer = 165;
    cpu.y = GROUND_Y - 220;
    shakeTimer = 18;
    playBossRoarSound();
  } else {
    bossIntroTimer = 0;
    addFloatingText("HOOBA BAABI FIGHT!", GAME_W / 2, 220, "#facc15");
    playMagicChantSound();
  }
}

// 9. HUD, PARTICLES & OVERLAY HELPERS
function updateHUD() {
  p1HpBar.style.width = `${Math.max(0, player1.hp)}%`;
  cpuHpBar.style.width = `${Math.max(0, cpu.hp)}%`;
  p1HpText.textContent = `${Math.ceil(player1.hp)} HP`;
  cpuHpText.textContent = `${Math.ceil(cpu.hp)} HP`;

  p1ChiBar.style.width = `${Math.min(100, player1.chi)}%`;
  cpuChiBar.style.width = `${Math.min(100, cpu.chi)}%`;
  p1ChiText.textContent = `${Math.floor(player1.chi)}%`;
  cpuChiText.textContent = `${Math.floor(cpu.chi)}%`;

  superTouchBtn.disabled = player1.chi < 100 || isMatchOver || isPaused || bossIntroTimer > 0 || Boolean(activeSuperSequence);
  timerDisplay.textContent = matchTimer;
  streakBadge.textContent = `🏆 Wins: ${winStreak}`;
}

function showOverlay(title, subtitle, btnLabel) {
  overlayTitle.textContent = title;
  overlaySubtitle.textContent = subtitle;
  overlayPrimaryBtn.textContent = btnLabel;
  arenaOverlay.classList.remove("d-none");
}

function hideOverlay() {
  arenaOverlay.classList.add("d-none");
}

function togglePause() {
  if (isMatchOver || bossIntroTimer > 0) return;
  isPaused = !isPaused;
  if (isPaused) {
    showOverlay("TEA BREAK 🍵", "Uncle says: Drink jasmine tea and prepare for one more thing!", "Resume Fight");
  } else {
    lastSecondTick = performance.now();
    hideOverlay();
  }
}

function addFloatingText(text, x, y, color = "#ffffff") {
  floatingTexts.push({ text, x, y, color, life: 52 });
}

function spawnHitSparks(x, y, color, count = 12) {
  for (let i = 0; i < count; i++) {
    const angle = Math.random() * Math.PI * 2;
    const spd = 3 + Math.random() * 7;
    particles.push({
      x,
      y,
      vx: Math.cos(angle) * spd,
      vy: Math.sin(angle) * spd - 1.5,
      size: 4 + Math.random() * 5,
      color,
      life: 20 + Math.floor(Math.random() * 14)
    });
  }
}

// 10. COMBAT ACTIONS & 6 UNIQUE SUPER ATTACK SPAWNERS
// 10. COMBAT ACTIONS & 3–5 SECOND UNIQUE SUPER SEQUENCES
const SUPER_DURATIONS = {
  dragon_beam: 225,      // 3.75s @ 60fps
  lotus_wave: 240,       // 4.00s @ 60fps
  rabbit_blitz: 215,     // 3.58s @ 60fps
  ox_quake: 240,         // 4.00s @ 60fps
  shadowkhan_swarm: 230, // 3.83s @ 60fps
  shendu_inferno: 270    // 4.50s @ 60fps
};

function performAttack(attacker, type) {
  if (
    !attacker ||
    attacker.attackTimer > 0 ||
    attacker.hurtTimer > 0 ||
    isPaused ||
    isMatchOver ||
    bossIntroTimer > 0 ||
    activeSuperSequence
  ) {
    return;
  }

  if (type === "super") {
    if (attacker.chi < 100) return;
    attacker.chi = 0;
    attacker.vx = 0;
    attacker.vy = 0;
    attacker.isBlocking = false;
    attacker.attackType = "super";
    attacker.attackTimer = 0;
    shakeTimer = 14;

    const target = attacker === player1 ? cpu : player1;
    activeSuperSequence = {
      owner: attacker,
      target,
      kind: attacker.superKind,
      timer: 0,
      duration: SUPER_DURATIONS[attacker.superKind] || 230,
      origX: attacker.x,
      origY: attacker.y
    };

    addFloatingText(attacker.superName, GAME_W / 2, 165, attacker.projColor);
    playMagicChantSound();
    return;
  }

  attacker.attackType = type;
  attacker.attackTimer = type === "punch" ? 16 : 22;
  attacker.hasHitThisSwing = false;
  playBeep(type === "punch" ? 280 : 195, 0.06, "triangle");
}

function applySuperTickDamage(seq, rawDamage, hitLabel) {
  const { owner, target } = seq;
  const dmg = target.isBlocking ? Math.max(1, Math.round(rawDamage * 0.35)) : rawDamage;
  target.hp = Math.max(0, target.hp - dmg);
  target.hurtTimer = target.isBlocking ? 0 : 8;
  shakeTimer = Math.max(shakeTimer, 7);
  spawnHitSparks(target.x, target.y - 105, "#050609", 6);
  spawnHitSparks(target.x, target.y - 105, owner.projColor, 10);
  addFloatingText(
    target.isBlocking ? `GUARD -${dmg}` : `${hitLabel} -${dmg}`,
    target.x + (Math.random() - 0.5) * 40,
    target.y - 165,
    owner.projColor
  );
  playBeep(target.isBlocking ? 170 : 125, 0.08, "sawtooth", 0.08);
}

function updateSuperSequence() {
  const seq = activeSuperSequence;
  if (!seq) return;

  seq.timer++;
  const { owner, target, kind, timer, duration } = seq;
  owner.facing = target.x >= owner.x ? 1 : -1;

  // Keep target grounded smoothly if airborne
  if (target.y < GROUND_Y) {
    target.vy += GRAVITY;
    target.y = Math.min(GROUND_Y, target.y + target.vy);
  }
  if (target.hurtTimer > 0) target.hurtTimer--;

  const totalDmg = Math.round(34 * owner.power);

  if (kind === "dragon_beam") {
    // Jackie (3.75s): Chi hover -> continuous Dragon beam & combo -> Rising Dragon Slam
    if (timer < 55) {
      owner.attackType = "super";
      owner.y = GROUND_Y - Math.sin((timer / 55) * Math.PI) * 35;
      if (timer % 10 === 0) spawnHitSparks(owner.x, owner.y - 95, "#f97316", 6);
    } else if (timer < 165) {
      owner.y = GROUND_Y;
      owner.attackType = timer % 20 < 10 ? "punch" : "super";
      if ([70, 100, 130, 158].includes(timer)) {
        applySuperTickDamage(seq, Math.round(totalDmg * 0.2), "DRAGON HIT!");
      }
    } else {
      const p = (timer - 165) / (duration - 165);
      owner.attackType = "kick";
      owner.x += owner.facing * (p < 0.5 ? 2.5 : 0);
      owner.x = Math.max(75, Math.min(GAME_W - 75, owner.x));
      owner.y = GROUND_Y - Math.sin(p * Math.PI) * 110;
      if (timer === 200) {
        applySuperTickDamage(seq, Math.round(totalDmg * 0.28), "DRAGON NOVA!");
      }
    }
  } else if (kind === "lotus_wave") {
    // Uncle (4.00s): Meditative levitation -> 4 Hooba Baabi spell waves -> Seal collapse
    if (timer < 65) {
      owner.attackType = "super";
      owner.y = GROUND_Y - (timer / 65) * 42;
      if (timer === 30) addFloatingText("YU MO GUI GWAI FAI DI ZAO!", GAME_W / 2, 225, "#34d399");
    } else if (timer < 185) {
      owner.y = GROUND_Y - 42 + Math.sin(timer * 0.15) * 6;
      owner.attackType = timer % 30 < 14 ? "punch" : "super";
      if ([80, 110, 140, 170].includes(timer)) {
        applySuperTickDamage(seq, Math.round(totalDmg * 0.2), "HOOBA BAABI!");
      }
    } else {
      owner.y = Math.min(GROUND_Y, owner.y + 2);
      owner.attackType = "super";
      if (timer === 215) {
        applySuperTickDamage(seq, Math.round(totalDmg * 0.26), "CHI SEAL!");
        playMagicChantSound();
      }
    }
  } else if (kind === "rabbit_blitz") {
    // Jade (3.58s): Levitate -> 6 supersonic criss-cross dashes -> Aerial starburst finish
    if (timer < 45) {
      owner.attackType = "super";
      owner.y = GROUND_Y - (timer / 45) * 60;
    } else if (timer < 170) {
      if ([48, 68, 88, 108, 128, 148].includes(timer)) {
        afterimages.push({ fighter: owner, x: owner.x, y: owner.y, alpha: 0.9, color: "#38bdf8" });
        const side = timer % 40 < 20 ? -1 : 1;
        owner.x = Math.max(80, Math.min(GAME_W - 80, target.x + side * 120));
        owner.y = GROUND_Y - (timer % 3 === 0 ? 75 : 15);
        owner.attackType = timer % 2 === 0 ? "punch" : "kick";
        applySuperTickDamage(seq, Math.round(totalDmg * 0.13), "BLITZ!");
      }
    } else {
      const p = (timer - 170) / (duration - 170);
      owner.attackType = "kick";
      owner.y = GROUND_Y - (1 - p) * 95;
      if (timer === 198) {
        applySuperTickDamage(seq, Math.round(totalDmg * 0.26), "T-GIRL FINISH!");
      }
    }
  } else if (kind === "ox_quake") {
    // Tohru (4.00s): Ox power swell -> 3 Kanabo earth-shattering slams -> Volcanic fissure
    if (timer < 60) {
      owner.attackType = "super";
      owner.y = GROUND_Y;
    } else if (timer < 185) {
      owner.attackType = timer % 40 < 18 ? "punch" : "super";
      if ([65, 105, 145].includes(timer)) {
        shakeTimer = 16;
        applySuperTickDamage(seq, Math.round(totalDmg * 0.24), "OX SLAM!");
      }
    } else {
      owner.attackType = "punch";
      if (timer === 215) {
        shakeTimer = 20;
        applySuperTickDamage(seq, Math.round(totalDmg * 0.3), "EARTHQUAKE!");
      }
    }
  } else if (kind === "shadowkhan_swarm") {
    // Valmont (3.83s): Violet eclipse -> Shadowkhan portal rush + behind teleport -> Shatter
    if (timer < 55) {
      owner.attackType = "super";
    } else if (timer < 175) {
      owner.attackType = "punch";
      if ([70, 100, 130].includes(timer)) {
        applySuperTickDamage(seq, Math.round(totalDmg * 0.2), "SHADOWKHAN!");
      }
      if (timer === 152) {
        afterimages.push({ fighter: owner, x: owner.x, y: owner.y, alpha: 0.9, color: "#a855f7" });
        owner.x = Math.max(80, Math.min(GAME_W - 80, target.x - owner.facing * 95));
        owner.attackType = "kick";
        applySuperTickDamage(seq, Math.round(totalDmg * 0.22), "BACKSTAB!");
      }
    } else {
      owner.attackType = "super";
      if (timer === 205) {
        applySuperTickDamage(seq, Math.round(totalDmg * 0.22), "DARK ECLIPSE!");
      }
    }
  } else if (kind === "shendu_inferno") {
    // Shendu (4.50s): Ascend with 12-Talisman wheel -> Continuous fire breath + meteors -> Flare
    if (timer < 70) {
      owner.attackType = "super";
      owner.y = GROUND_Y - (timer / 70) * 115;
    } else if (timer < 210) {
      owner.attackType = "punch";
      owner.y = GROUND_Y - 115 + Math.sin(timer * 0.12) * 10;
      if ([85, 118, 150, 185].includes(timer)) {
        applySuperTickDamage(seq, Math.round(totalDmg * 0.18), "HELLFIRE!");
      }
    } else {
      const p = (timer - 210) / (duration - 210);
      owner.y = GROUND_Y - (1 - p) * 115;
      owner.attackType = "super";
      if (timer === 242) {
        shakeTimer = 22;
        applySuperTickDamage(seq, Math.round(totalDmg * 0.32), "12 TALISMAN NOVA!");
      }
    }
  }

  if (timer >= duration) {
    owner.attackType = null;
    owner.attackTimer = 0;
    owner.y = GROUND_Y;
    owner.x = Math.max(70, Math.min(GAME_W - 70, owner.x));
    activeSuperSequence = null;
    updateHUD();
    checkMatchEnd();
  }
}

function applyDamage(defender, attacker, rawDamage, hitLabel) {
  let finalDamage = rawDamage;
  if (defender.isBlocking) {
    finalDamage = Math.max(2, Math.round(rawDamage * 0.3));
    hitStopTimer = 3;
    spawnHitSparks(defender.x, defender.y - 105, "#38bdf8", 10);
    addFloatingText("PARRY!", defender.x, defender.y - 175, "#94a3b8");
    playBeep(180, 0.05, "sine");
  } else {
    defender.hurtTimer = 12;
    defender.vx = attacker.facing * 9;
    hitStopTimer = rawDamage >= 16 ? 7 : 4;
    shakeTimer = Math.max(shakeTimer, rawDamage >= 16 ? 14 : 6);
    spawnHitSparks(defender.x, defender.y - 105, "#050609", 10); // Shadow ink splatter
    spawnHitSparks(defender.x, defender.y - 105, attacker.projColor, 12);
    addFloatingText(`${hitLabel} -${finalDamage}`, defender.x, defender.y - 175, "#facc15");
    playBeep(110, 0.11, "square", 0.1);
  }

  defender.hp = Math.max(0, defender.hp - finalDamage);
  attacker.chi = Math.min(100, attacker.chi + 18);
  defender.chi = Math.min(100, defender.chi + 9);
}

// 11. PLAYER INPUT & CPU AI
function handlePlayerInput() {
  if (player1.hurtTimer > 0) return;

  const left = keys["KeyA"] || keys["ArrowLeft"];
  const right = keys["KeyD"] || keys["ArrowRight"];
  const jump = keys["KeyW"] || keys["ArrowUp"];
  const block = keys["KeyS"] || keys["ArrowDown"];

  player1.isBlocking = Boolean(block) && player1.attackTimer === 0;

  if (player1.isBlocking) {
    player1.vx = 0;
  } else if (left) {
    player1.vx = -player1.speed;
  } else if (right) {
    player1.vx = player1.speed;
  } else {
    player1.vx = 0;
  }

  if (jump && player1.y >= GROUND_Y) {
    player1.vy = -17.5;
    playBeep(380, 0.06, "sine");
  }
}

function handleCpuAI() {
  if (cpu.hurtTimer > 0) return;

  const settings = {
    easy: { attackChance: 0.025, blockChance: 0.12, moveSpeed: 0.7 },
    normal: { attackChance: 0.055, blockChance: 0.28, moveSpeed: 0.9 },
    hard: { attackChance: 0.095, blockChance: 0.45, moveSpeed: 1.05 }
  }[currentDifficulty];

  const dist = player1.x - cpu.x;
  const absDist = Math.abs(dist);
  cpu.facing = dist >= 0 ? 1 : -1;

  if (cpu.cpuCooldown > 0) cpu.cpuCooldown--;

  if (player1.attackTimer > 0 && absDist < 135 && Math.random() < settings.blockChance) {
    cpu.isBlocking = true;
    cpu.vx = 0;
    return;
  }
  cpu.isBlocking = false;

  if (cpu.chi >= 100 && absDist > 120 && Math.random() < 0.045) {
    performAttack(cpu, "super");
    return;
  }

  if (absDist > 105) {
    cpu.vx = cpu.facing * cpu.speed * settings.moveSpeed;
  } else {
    cpu.vx = 0;
    if (cpu.cpuCooldown === 0 && Math.random() < settings.attackChance) {
      const move = Math.random() < 0.55 ? "punch" : "kick";
      performAttack(cpu, move);
      cpu.cpuCooldown = currentDifficulty === "hard" ? 17 : 29;
    }
  }
}

// 12. PHYSICS & COLLISION UPDATE
function updateFighter(f, opponent) {
  if (f.attackTimer === 0) {
    f.facing = opponent.x >= f.x ? 1 : -1;
  }

  f.x += f.vx;
  f.y += f.vy;
  f.vy += GRAVITY;

  if (f.y >= GROUND_Y) {
    f.y = GROUND_Y;
    f.vy = 0;
  }

  f.x = Math.max(60, Math.min(GAME_W - 60, f.x));
  if (f.hurtTimer > 0) f.hurtTimer--;

  if (f.attackTimer > 0) {
    f.attackTimer--;
    if ((f.attackType === "punch" || f.attackType === "kick") && !f.hasHitThisSwing) {
      const reach = (f.attackType === "kick" ? 118 : 96) * f.scale;
      const dx = (opponent.x - f.x) * f.facing;
      const dy = Math.abs(opponent.y - f.y);

      if (dx > 0 && dx <= reach && dy < 100) {
        f.hasHitThisSwing = true;
        const baseDmg = f.attackType === "kick" ? 13 : 9;
        const label = f.attackType === "kick" ? "AIYAA!" : f.hitCallout;
        applyDamage(opponent, f, Math.round(baseDmg * f.power), label);
      }
    }
    if (f.attackTimer === 0) {
      f.attackType = null;
    }
  }
}

function checkMatchEnd() {
  if ((player1.hp <= 0 || cpu.hp <= 0) && !hasTriggeredKoSlowMo && !isMatchOver) {
    // Trigger Shadow Fight slow-motion KO finisher once!
    hasTriggeredKoSlowMo = true;
    koSlowMoTimer = 50;
    shakeTimer = 16;
    const loser = player1.hp <= 0 ? player1 : cpu;
    loser.vy = -12;
    loser.vx = -loser.facing * 8;
    addFloatingText("SHADOW K.O.!", GAME_W / 2, 230, "#ef4444");
    playBeep(90, 0.4, "sawtooth", 0.11);
    return;
  }

  if (koSlowMoTimer > 0) return;

  if (player1.hp <= 0 || cpu.hp <= 0 || matchTimer <= 0) {
    isMatchOver = true;
    let title = "DRAW!";
    let subtitle = "Both shadow warriors balanced the 12 Talismans!";

    if (player1.hp > cpu.hp) {
      winStreak += 1;
      title = `🏆 ${player1.name.toUpperCase()} WINS!`;
      subtitle = cpu.isBoss
        ? "Hooba baabi baabi bo! You defeated Final Boss Shendu!"
        : "Shadow Victory! You protected the Talismans!";
      playBeep(784, 0.25, "triangle");
    } else if (cpu.hp > player1.hp) {
      winStreak = 0;
      title = `💥 ${cpu.name.toUpperCase()} WINS!`;
      subtitle = "Defeated in the shadows! Hit Rematch for payback.";
      playBeep(180, 0.3, "sawtooth");
    }
    updateHUD();
    showOverlay(title, subtitle, "🔄 Rematch");
  }
}

function initAmbientMotes() {
  ambientMotes = [];
  for (let i = 0; i < 24; i++) {
    ambientMotes.push({
      x: Math.random() * GAME_W,
      y: Math.random() * GROUND_Y,
      vx: -0.4 - Math.random() * 0.9,
      vy: 0.25 + Math.random() * 0.55,
      size: 2.5 + Math.random() * 4.5,
      rot: Math.random() * Math.PI * 2
    });
  }
}

function drawAmbientMotes(color) {
  ctx.save();
  ctx.fillStyle = color;
  ambientMotes.forEach((m) => {
    m.x += m.vx;
    m.y += m.vy;
    m.rot += 0.03;
    if (m.x < -10) m.x = GAME_W + 10;
    if (m.y > GROUND_Y) {
      m.y = -10;
      m.x = Math.random() * GAME_W;
    }
    ctx.save();
    ctx.translate(m.x, m.y);
    ctx.rotate(m.rot);
    ctx.fillRect(-m.size / 2, -m.size * 0.3, m.size, m.size * 0.6);
    ctx.restore();
  });
  ctx.restore();
}

// 13. SHADOW FIGHT BACKLIT STAGE RENDERING
function drawOctagon(cx, cy, radius) {
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const angle = (Math.PI / 4) * i + Math.PI / 8;
    const px = cx + Math.cos(angle) * radius;
    const py = cy + Math.sin(angle) * radius;
    if (i === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();
}

function drawStage() {
  const stage = STAGES[currentStageKey];

  // Rich backlit Shadow Fight gradient sky
  const grad = ctx.createLinearGradient(0, 0, 0, GROUND_Y);
  grad.addColorStop(0, stage.skyTop);
  grad.addColorStop(0.55, stage.skyMid);
  grad.addColorStop(1, stage.skyBottom);
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, GAME_W, GROUND_Y);

  // Soft horizon sun/mist bloom behind fighters
  const sunGrad = ctx.createRadialGradient(640, GROUND_Y - 120, 30, 640, GROUND_Y - 120, 440);
  sunGrad.addColorStop(0, "rgba(255, 251, 235, 0.42)");
  sunGrad.addColorStop(1, "rgba(255, 251, 235, 0)");
  ctx.fillStyle = sunGrad;
  ctx.fillRect(0, 0, GAME_W, GROUND_Y);

  if (currentStageKey === "uncle_shop") {
    // Shoji paper dojo screen lattice silhouettes
    ctx.strokeStyle = "rgba(32, 14, 6, 0.42)";
    ctx.lineWidth = 6;
    for (let x = 140; x < GAME_W; x += 200) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, GROUND_Y);
      ctx.stroke();
    }
    [130, 260, 390].forEach((y) => {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(GAME_W, y);
      ctx.stroke();
    });
    // Swaying bamboo silhouettes on sides
    ctx.strokeStyle = "rgba(18, 8, 3, 0.72)";
    ctx.lineWidth = 10;
    [70, 115, 1165, 1210].forEach((bx, idx) => {
      const sway = Math.sin(frameCount * 0.025 + idx) * 12;
      ctx.beginPath();
      ctx.moveTo(bx, GROUND_Y);
      ctx.quadraticCurveTo(bx + sway * 0.5, 250, bx + sway, 20);
      ctx.stroke();
    });
    // Hanging lantern silhouettes
    [220, 480, 800, 1060].forEach((lx, i) => {
      const sway = Math.sin(frameCount * 0.04 + i) * 7;
      ctx.fillStyle = "rgba(18, 8, 3, 0.85)";
      ctx.fillRect(lx + sway - 2, 0, 4, 65);
      ctx.beginPath();
      ctx.ellipse(lx + sway, 95, 22, 30, 0, 0, Math.PI * 2);
      ctx.fill();
    });
  } else if (currentStageKey === "section13") {
    // Cyber-dojo vertical beams + giant rotating Talisman seal silhouette
    ctx.fillStyle = "rgba(4, 15, 28, 0.45)";
    [90, 270, 1010, 1190].forEach((px) => ctx.fillRect(px, 0, 34, GROUND_Y));
    ctx.save();
    ctx.translate(640, 260);
    ctx.rotate(frameCount * 0.006);
    ctx.strokeStyle = "rgba(4, 15, 28, 0.38)";
    ctx.lineWidth = 8;
    drawOctagon(0, 0, 165);
    ctx.stroke();
    ctx.restore();
  } else if (currentStageKey === "demon_temple") {
    // Giant blood sun + jagged pagoda roof silhouettes
    ctx.fillStyle = "rgba(254, 215, 170, 0.45)";
    ctx.beginPath();
    ctx.arc(640, 235, 145, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "rgba(18, 4, 6, 0.78)";
    [150, 330, 950, 1130].forEach((px) => {
      ctx.fillRect(px - 22, 85, 44, GROUND_Y - 85);
      ctx.beginPath();
      ctx.moveTo(px - 48, 95);
      ctx.lineTo(px + 48, 95);
      ctx.lineTo(px + 28, 72);
      ctx.lineTo(px - 28, 72);
      ctx.closePath();
      ctx.fill();
    });
  } else {
    // Misty pagoda skyline silhouettes
    ctx.fillStyle = "rgba(254, 249, 195, 0.52)";
    ctx.beginPath();
    ctx.arc(980, 145, 80, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(6, 20, 18, 0.76)";
    const heights = [175, 240, 140, 265, 190, 230, 160, 215];
    heights.forEach((h, idx) => {
      ctx.fillRect(idx * 162 + 10, GROUND_Y - h, 130, h);
    });
  }

  // Drifting Shadow Fight bamboo leaves / embers
  drawAmbientMotes(stage.moteColor);

  // Dark Shadow Fight Arena Floor + subtle backlit reflection line
  ctx.fillStyle = stage.floor;
  ctx.fillRect(0, GROUND_Y, GAME_W, GAME_H - GROUND_Y);

  ctx.fillStyle = stage.floorLine;
  ctx.fillRect(0, GROUND_Y, GAME_W, 4);
}

// 14. REALISTIC GTA-STYLE CHARACTER RENDERING (ANATOMICAL PROPORTIONS & SHADING)
function getCharacterPalette(f, isBackLimb = false) {
  const isHurt = f.hurtTimer > 0;
  const isDragon = f.id === "shendu";
  const skinLight = isHurt ? "#ffffff" : isDragon ? "#34d399" : isBackLimb ? "#c78e62" : "#f3c69f";
  const skinMid = isHurt ? "#ffffff" : isDragon ? "#059669" : isBackLimb ? "#9e6942" : "#d99d70";
  const skinDark = isHurt ? "#e2e8f0" : isDragon ? "#064e3b" : "#875330";
  const pantsLight = isHurt ? "#ffffff" : isDragon ? "#065f46" : isBackLimb ? "#1f2937" : "#334155";
  const pantsDark = isHurt ? "#cbd5e1" : isDragon ? "#022c22" : "#0f172a";
  const jacketLight = isHurt ? "#ffffff" : isBackLimb ? f.shirt : f.color;
  const jacketDark = isHurt ? "#e2e8f0" : "#0b1116";
  return { skinLight, skinMid, skinDark, pantsLight, pantsDark, jacketLight, jacketDark, isDragon };
}

function drawTaperedLimb(c, x1, y1, x2, y2, r1, r2, lightCol, darkCol) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;

  const grad = c.createLinearGradient(x1 + nx * r1, y1 + ny * r1, x1 - nx * r1, y1 - ny * r1);
  grad.addColorStop(0, lightCol);
  grad.addColorStop(0.65, darkCol);
  grad.addColorStop(1, "#090d14");

  c.fillStyle = grad;
  c.strokeStyle = "#080b10";
  c.lineWidth = 2;
  c.beginPath();
  c.moveTo(x1 + nx * r1, y1 + ny * r1);
  c.lineTo(x2 + nx * r2, y2 + ny * r2);
  c.arc(x2, y2, r2, Math.atan2(ny, nx), Math.atan2(-ny, -nx), false);
  c.lineTo(x1 - nx * r1, y1 - ny * r1);
  c.arc(x1, y1, r1, Math.atan2(-ny, -nx), Math.atan2(ny, nx), false);
  c.closePath();
  c.fill();
  c.stroke();
}

function drawRealisticFoot(c, x, y, angle, f, isBack = false) {
  c.save();
  c.translate(x, y);
  c.rotate(angle);

  if (f.id === "shendu") {
    c.fillStyle = isBack ? "#064e3b" : "#059669";
    c.strokeStyle = "#070b0f";
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(-8, -5);
    c.lineTo(18, 2);
    c.lineTo(24, 5);
    c.lineTo(-10, 6);
    c.closePath();
    c.fill();
    c.stroke();
  } else {
    const upperCol = f.id === "jackie" ? (isBack ? "#94a3b8" : "#e2e8f0") : f.id === "valmont" ? "#111827" : "#1e293b";
    c.fillStyle = upperCol;
    c.strokeStyle = "#070b0f";
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(-9, -6);
    c.quadraticCurveTo(6, -6, 17, 1);
    c.lineTo(18, 6);
    c.lineTo(-10, 6);
    c.closePath();
    c.fill();
    c.stroke();

    // Sole
    c.fillStyle = f.id === "jackie" ? "#f8fafc" : "#090d14";
    c.fillRect(-10, 4, 28, 3.5);
  }
  c.restore();
}

function drawRealisticFist(c, x, y, size, pal) {
  const grad = c.createRadialGradient(x + 2, y - 2, 1, x, y, size);
  grad.addColorStop(0, pal.skinLight);
  grad.addColorStop(0.75, pal.skinMid);
  grad.addColorStop(1, pal.skinDark);

  c.fillStyle = grad;
  c.strokeStyle = "#080b10";
  c.lineWidth = 2;
  c.beginPath();
  c.ellipse(x, y, size * 1.05, size * 0.85, 0, 0, Math.PI * 2);
  c.fill();
  c.stroke();

  // Thumb & knuckle crease
  c.strokeStyle = pal.skinDark;
  c.lineWidth = 1.4;
  c.beginPath();
  c.moveTo(x - size * 0.3, y - size * 0.25);
  c.lineTo(x + size * 0.45, y - size * 0.15);
  c.stroke();
}

function drawRealisticHeadAndBust(c, f, breathe, portraitOnly = false) {
  const pal = getCharacterPalette(f, false);
  const b = breathe;

  if (portraitOnly) {
    // Bust shoulders & collar for GTA-style portrait cards
    const chestGrad = c.createLinearGradient(-32, -135, 32, -95);
    chestGrad.addColorStop(0, f.color);
    chestGrad.addColorStop(1, "#0f172a");
    c.fillStyle = chestGrad;
    c.strokeStyle = "#080b10";
    c.lineWidth = 2.2;
    c.beginPath();
    c.moveTo(-36, -100);
    c.quadraticCurveTo(-30, -142, -12, -148);
    c.lineTo(12, -148);
    c.quadraticCurveTo(30, -142, 36, -100);
    c.closePath();
    c.fill();
    c.stroke();

    // Inner shirt V-neck / tie
    c.fillStyle = f.shirt;
    c.beginPath();
    c.moveTo(-10, -148);
    c.lineTo(10, -148);
    c.lineTo(2, -106);
    c.lineTo(-4, -106);
    c.closePath();
    c.fill();
  }

  // Muscular Neck with under-jaw shadow
  const neckGrad = c.createLinearGradient(-7, -160 + b, 9, -140 + b);
  neckGrad.addColorStop(0, pal.skinDark);
  neckGrad.addColorStop(0.5, pal.skinMid);
  neckGrad.addColorStop(1, pal.skinLight);
  c.fillStyle = neckGrad;
  c.strokeStyle = "#080b10";
  c.lineWidth = 2;
  c.beginPath();
  c.moveTo(-8, -141 + b);
  c.lineTo(-7, -162 + b);
  c.lineTo(8, -160 + b);
  c.lineTo(10, -141 + b);
  c.closePath();
  c.fill();
  c.stroke();

  // Jaw shadow triangle
  c.fillStyle = "rgba(0, 0, 0, 0.28)";
  c.beginPath();
  c.moveTo(-7, -158 + b);
  c.lineTo(9, -157 + b);
  c.lineTo(4, -149 + b);
  c.closePath();
  c.fill();

  // Sculpted Realistic Head & Jawline (facing +X)
  const headGrad = c.createRadialGradient(8, -172 + b, 3, 0, -168 + b, 24);
  headGrad.addColorStop(0, pal.skinLight);
  headGrad.addColorStop(0.65, pal.skinMid);
  headGrad.addColorStop(1, pal.skinDark);

  c.fillStyle = headGrad;
  c.strokeStyle = "#080b10";
  c.lineWidth = 2.2;
  c.beginPath();
  if (f.id === "shendu") {
    // Sculpted reptilian dragon jaw & snout
    c.moveTo(-14, -176 + b);
    c.quadraticCurveTo(0, -190 + b, 15, -178 + b);
    c.lineTo(25, -169 + b);
    c.lineTo(22, -161 + b);
    c.lineTo(13, -155 + b);
    c.lineTo(-8, -156 + b);
    c.quadraticCurveTo(-17, -164 + b, -14, -176 + b);
  } else {
    const jawW = f.id === "tohru" ? 17 : 14;
    c.moveTo(-13, -174 + b);
    c.quadraticCurveTo(-12, -191 + b, 4, -190 + b);
    c.quadraticCurveTo(16, -189 + b, 16, -175 + b);
    c.lineTo(19, -168 + b); // nose/brow bridge transition
    c.lineTo(15, -163 + b);
    c.lineTo(12, -155 + b); // chin
    c.quadraticCurveTo(0, -153 + b, -jawW + 2, -161 + b);
    c.closePath();
  }
  c.fill();
  c.stroke();

  // Detailed Ear
  if (f.id !== "shendu") {
    c.fillStyle = pal.skinMid;
    c.strokeStyle = "#080b10";
    c.lineWidth = 1.6;
    c.beginPath();
    c.ellipse(-8, -171 + b, 3.8, 5.5, -0.15, 0, Math.PI * 2);
    c.fill();
    c.stroke();
  }

  // Cheekbone & Nose Bridge Shading
  c.strokeStyle = pal.skinDark;
  c.lineWidth = 1.5;
  c.beginPath();
  c.moveTo(4, -167 + b);
  c.lineTo(11, -164 + b);
  c.stroke();

  // Nose detail
  if (f.id !== "shendu") {
    c.fillStyle = pal.skinMid;
    c.beginPath();
    c.moveTo(14, -174 + b);
    c.lineTo(f.id === "jackie" ? 20.5 : 18.5, -167 + b);
    c.lineTo(14, -165 + b);
    c.closePath();
    c.fill();
  } else {
    // Dragon fangs
    c.fillStyle = "#f8fafc";
    c.beginPath();
    c.moveTo(15, -162 + b);
    c.lineTo(17.5, -157 + b);
    c.lineTo(20, -162 + b);
    c.fill();
  }

  // Mouth / Jaw Expression
  c.strokeStyle = f.id === "shendu" ? "#022c22" : "#5c3322";
  c.lineWidth = 1.8;
  c.beginPath();
  if (f.attackTimer > 0) {
    c.moveTo(8, -160 + b);
    c.lineTo(15, -161 + b);
  } else {
    c.moveTo(8, -160 + b);
    c.quadraticCurveTo(12, -159 + b, 15, -160.5 + b);
  }
  c.stroke();

  // Realistic Eye (Sclera + Iris + Specular + Eyelid + Brow)
  c.fillStyle = f.id === "shendu" ? "#fef08a" : "#f8fafc";
  c.beginPath();
  c.ellipse(10.5, -174 + b, 4.2, 2.3, 0, 0, Math.PI * 2);
  c.fill();

  c.fillStyle = f.id === "shendu" ? "#dc2626" : f.id === "valmont" ? "#2563eb" : "#1e1b18";
  c.beginPath();
  c.arc(11.5, -174 + b, 1.9, 0, Math.PI * 2);
  c.fill();

  c.fillStyle = "#ffffff";
  c.beginPath();
  c.arc(12.2, -174.6 + b, 0.7, 0, Math.PI * 2);
  c.fill();

  // Brow ridge
  c.strokeStyle = f.id === "valmont" ? "#ca8a04" : f.id === "uncle" ? "#9ca3af" : "#0b0f16";
  c.lineWidth = 2.4;
  c.beginPath();
  c.moveTo(5.5, -178 + b);
  c.lineTo(15.5, f.attackTimer > 0 ? -175.5 + b : -177.5 + b);
  c.stroke();

  // Character-Specific Realistic Hair / Glasses / Horns
  if (f.id === "jackie") {
    const hairGrad = c.createLinearGradient(-15, -195 + b, 14, -176 + b);
    hairGrad.addColorStop(0, "#090d14");
    hairGrad.addColorStop(0.55, "#1f2937");
    hairGrad.addColorStop(1, "#374151");
    c.fillStyle = hairGrad;
    c.strokeStyle = "#080b10";
    c.lineWidth = 1.8;
    c.beginPath();
    c.moveTo(-15, -172 + b);
    c.quadraticCurveTo(-18, -193 + b, 1, -194 + b);
    c.lineTo(12, -191 + b);
    c.lineTo(17, -184 + b);
    c.lineTo(10, -181 + b);
    c.lineTo(1, -183 + b);
    c.lineTo(-9, -175 + b);
    c.closePath();
    c.fill();
    c.stroke();
  } else if (f.id === "uncle") {
    // Swept silver hair + wireframe glasses + mustache
    c.fillStyle = "#9ca3af";
    c.strokeStyle = "#374151";
    c.lineWidth = 1.6;
    c.beginPath();
    c.moveTo(-15, -171 + b);
    c.quadraticCurveTo(-16, -192 + b, 4, -191 + b);
    c.lineTo(14, -186 + b);
    c.lineTo(2, -182 + b);
    c.lineTo(-9, -173 + b);
    c.closePath();
    c.fill();
    c.stroke();

    // Gold-rimmed spectacles + lens sheen
    c.fillStyle = "rgba(186, 230, 253, 0.25)";
    c.strokeStyle = "#eab308";
    c.lineWidth = 1.8;
    c.beginPath();
    c.arc(10.5, -173.5 + b, 5.2, 0, Math.PI * 2);
    c.fill();
    c.stroke();
    c.beginPath();
    c.moveTo(-6, -173 + b);
    c.lineTo(5.3, -173.5 + b);
    c.stroke();

    // Trimmed silver mustache
    c.fillStyle = "#d1d5db";
    c.beginPath();
    c.moveTo(6, -163 + b);
    c.quadraticCurveTo(12, -166 + b, 16, -162 + b);
    c.lineTo(14, -160 + b);
    c.lineTo(6, -161 + b);
    c.closePath();
    c.fill();
  } else if (f.id === "jade") {
    // Sleek layered dark bob with specular sheen
    const bobGrad = c.createLinearGradient(-18, -192 + b, 14, -158 + b);
    bobGrad.addColorStop(0, "#090d16");
    bobGrad.addColorStop(0.5, "#1e293b");
    bobGrad.addColorStop(1, "#090d16");
    c.fillStyle = bobGrad;
    c.strokeStyle = "#05070b";
    c.lineWidth = 1.8;
    c.beginPath();
    c.moveTo(-17, -158 + b);
    c.quadraticCurveTo(-20, -192 + b, 3, -193 + b);
    c.lineTo(16, -185 + b);
    c.lineTo(12, -179 + b);
    c.lineTo(0, -180 + b);
    c.lineTo(-8, -156 + b);
    c.closePath();
    c.fill();
    c.stroke();
  } else if (f.id === "tohru") {
    // Slick dark hair + traditional samurai topknot
    c.fillStyle = "#111827";
    c.strokeStyle = "#05070b";
    c.lineWidth = 1.8;
    c.beginPath();
    c.moveTo(-15, -172 + b);
    c.quadraticCurveTo(-14, -192 + b, 4, -191 + b);
    c.lineTo(14, -185 + b);
    c.lineTo(-8, -176 + b);
    c.closePath();
    c.fill();
    c.stroke();

    c.beginPath();
    c.ellipse(-3, -196 + b, 7, 5, -0.2, 0, Math.PI * 2);
    c.fill();
    c.stroke();
  } else if (f.id === "valmont") {
    // Slicked platinum-blonde hair + flowing ponytail
    const blondeGrad = c.createLinearGradient(-20, -192 + b, 15, -160 + b);
    blondeGrad.addColorStop(0, "#fef08a");
    blondeGrad.addColorStop(0.6, "#eab308");
    blondeGrad.addColorStop(1, "#a16207");
    c.fillStyle = blondeGrad;
    c.strokeStyle = "#422006";
    c.lineWidth = 1.6;
    c.beginPath();
    c.moveTo(-15, -170 + b);
    c.quadraticCurveTo(-14, -193 + b, 5, -192 + b);
    c.lineTo(15, -184 + b);
    c.lineTo(2, -181 + b);
    c.lineTo(-10, -172 + b);
    c.closePath();
    c.fill();
    c.stroke();

    // Ponytail
    c.beginPath();
    c.moveTo(-14, -174 + b);
    c.quadraticCurveTo(-26, -162 + b, -22, -142 + b);
    c.lineTo(-15, -145 + b);
    c.quadraticCurveTo(-17, -162 + b, -11, -170 + b);
    c.closePath();
    c.fill();
    c.stroke();
  } else if (f.id === "shendu") {
    // Curved Obsidian-Gold Dragon Horns & Crest
    const hornGrad = c.createLinearGradient(-12, -206 + b, 4, -178 + b);
    hornGrad.addColorStop(0, "#fef08a");
    hornGrad.addColorStop(0.5, "#d97706");
    hornGrad.addColorStop(1, "#451a03");
    c.fillStyle = hornGrad;
    c.strokeStyle = "#080b10";
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(-6, -181 + b);
    c.quadraticCurveTo(-18, -198 + b, -22, -210 + b);
    c.quadraticCurveTo(-8, -196 + b, 2, -183 + b);
    c.closePath();
    c.fill();
    c.stroke();

    // Secondary brow horn
    c.beginPath();
    c.moveTo(4, -183 + b);
    c.lineTo(-3, -198 + b);
    c.lineTo(9, -181 + b);
    c.closePath();
    c.fill();
    c.stroke();
  }
}

function drawShadowWeapon(c, f, handX, handY) {
  c.save();
  c.translate(handX, handY);
  const swingAngle = f.attackType === "punch" ? 0.15 : f.isBlocking ? -1.15 : -0.65;
  c.rotate(swingAngle);

  c.strokeStyle = "#06070a";
  c.fillStyle = "#06070a";
  c.lineCap = "round";

  if (f.id === "jackie" || f.id === "uncle") {
    // Bo Staff / Uncle's Chi Magic Staff
    c.lineWidth = 6;
    c.beginPath();
    c.moveTo(-26, 26);
    c.lineTo(68, -32);
    c.stroke();
    if (f.id === "uncle") {
      // Glowing Jade Chi Orb at staff tip
      c.fillStyle = "#10b981";
      c.beginPath();
      c.arc(70, -34, 6, 0, Math.PI * 2);
      c.fill();
    }
  } else if (f.id === "jade") {
    // Shadow Sai Dagger
    c.lineWidth = 4.5;
    c.beginPath();
    c.moveTo(-6, 6);
    c.lineTo(38, -14);
    c.stroke();
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(4, -7);
    c.lineTo(12, 7);
    c.stroke();
  } else if (f.id === "tohru") {
    // Heavy Iron Kanabo War Club
    c.beginPath();
    c.moveTo(-8, 6);
    c.lineTo(58, -36);
    c.lineTo(66, -24);
    c.lineTo(-3, 12);
    c.closePath();
    c.fill();
  } else if (f.id === "valmont") {
    // Dark Hand Katana
    c.lineWidth = 3.8;
    c.beginPath();
    c.moveTo(-8, 5);
    c.quadraticCurveTo(35, -18, 72, -32);
    c.stroke();
    c.strokeStyle = "#c084fc";
    c.lineWidth = 1.4;
    c.stroke();
  } else if (f.id === "shendu") {
    // Blazing Demon Dragon Scimitar
    c.beginPath();
    c.moveTo(-6, 4);
    c.quadraticCurveTo(38, -14, 76, -42);
    c.quadraticCurveTo(54, -8, 12, 6);
    c.closePath();
    c.fill();
    c.strokeStyle = "#ef4444";
    c.lineWidth = 2;
    c.stroke();
  }
  c.restore();
}

function drawShadowSlashArc(c, f, isKick) {
  c.save();
  const radius = isKick ? 82 : 92;
  const cy = isKick ? -84 : -122;
  const startA = isKick ? -0.75 : -0.95;
  const endA = isKick ? 0.35 : 0.48;

  // Outer ink swoosh
  c.strokeStyle = "rgba(6, 7, 10, 0.85)";
  c.lineWidth = 16;
  c.lineCap = "round";
  c.beginPath();
  c.arc(14, cy, radius, startA, endA);
  c.stroke();

  // Glowing Shadow Fight energy trail
  c.strokeStyle = f.projColor;
  c.lineWidth = 7;
  c.beginPath();
  c.arc(16, cy, radius, startA + 0.08, endA);
  c.stroke();

  // Razor white core
  c.strokeStyle = "#ffffff";
  c.lineWidth = 2.5;
  c.beginPath();
  c.arc(18, cy, radius, startA + 0.16, endA);
  c.stroke();
  c.restore();
}

function drawFighter(f, overrideAlpha = 1) {
  ctx.save();
  ctx.globalAlpha = overrideAlpha;
  ctx.translate(f.x, f.y);
  ctx.scale(f.facing * f.scale, f.scale);

  const moving = Math.abs(f.vx) > 0.2 && f.y >= GROUND_Y;
  const phase = frameCount * 0.25;
  const stride = moving ? Math.sin(phase) * 16 : 0;
  const breathe = f.y >= GROUND_Y ? Math.sin(frameCount * 0.09) * 1.8 : 0;

  const isHurt = f.hurtTimer > 0;
  const ink = isHurt ? "#ffffff" : "#07080c";
  const rimCol = f === player1 ? "#facc15" : "#ef4444";

  // Soft contact shadow on dojo floor
  const shadowGrad = ctx.createRadialGradient(0, 2, 4, 0, 2, 48);
  shadowGrad.addColorStop(0, "rgba(0, 0, 0, 0.72)");
  shadowGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
  ctx.fillStyle = shadowGrad;
  ctx.beginPath();
  ctx.ellipse(0, 2, 48, 11, 0, 0, Math.PI * 2);
  ctx.fill();

  // Subtle Shadow Fight rim-light glow around silhouette
  ctx.shadowColor = rimCol;
  ctx.shadowBlur = 9;

  // Shendu Dragon Tail silhouette
  if (f.id === "shendu") {
    ctx.strokeStyle = ink;
    ctx.lineWidth = 13;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-18, -78);
    ctx.quadraticCurveTo(-58, -52, -78, -86 + breathe * 2);
    ctx.stroke();
  }

  // Flowing Shadow Headband / Ponytail Ribbon
  if (f.id === "jackie" || f.id === "jade" || f.id === "valmont") {
    const wave = Math.sin(frameCount * 0.18) * 6;
    ctx.strokeStyle = f.id === "valmont" ? ink : f.projColor;
    ctx.lineWidth = f.id === "valmont" ? 7 : 3.5;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-12, -176 + breathe);
    ctx.quadraticCurveTo(-28, -170 + breathe + wave, -38, -158 + breathe - wave);
    ctx.stroke();
  }

  // 1) BACK LEG
  const backKneeX = -10 - stride * 0.55;
  const backAnkleX = -16 - stride;
  drawTaperedLimb(ctx, -7, -86, backKneeX, -47, 11, 8.5, ink, ink);
  drawTaperedLimb(ctx, backKneeX, -47, backAnkleX, -8, 8.5, 6, ink, ink);
  drawRealisticFoot(ctx, backAnkleX + 3, -6, 0, f, true);

  // 2) BACK ARM (Guard)
  drawTaperedLimb(ctx, -10, -136 + breathe, -2, -112 + breathe, 7.5, 6, ink, ink);
  drawTaperedLimb(ctx, -2, -112 + breathe, 18, -126 + breathe, 6, 4.8, ink, ink);

  // 3) TORSO SILHOUETTE (Athletic Tapered Build)
  const shW = f.id === "tohru" ? 28 : 22;
  const waistW = f.id === "tohru" ? 24 : 16;
  ctx.fillStyle = ink;
  ctx.beginPath();
  ctx.moveTo(-shW, -138 + breathe);
  ctx.quadraticCurveTo(0, -148 + breathe, shW, -138 + breathe);
  ctx.lineTo(waistW, -85 + breathe);
  ctx.lineTo(-waistW, -85 + breathe);
  ctx.closePath();
  ctx.fill();

  // Glowing Talisman belt buckle accent
  ctx.fillStyle = f.projColor;
  ctx.fillRect(0, -90 + breathe, 9, 5);

  // 4) FRONT LEG / SWEEPING SHADOW KICK
  if (f.attackType === "kick") {
    drawTaperedLimb(ctx, 6, -85, 44, -98, 12, 9, ink, ink);
    drawTaperedLimb(ctx, 44, -98, 84, -108, 9, 6, ink, ink);
    drawShadowSlashArc(ctx, f, true);
  } else {
    const fKneeX = 11 + stride * 0.6;
    const fAnkleX = 14 + stride;
    drawTaperedLimb(ctx, 6, -85, fKneeX, -46, 12, 9, ink, ink);
    drawTaperedLimb(ctx, fKneeX, -46, fAnkleX, -8, 9, 6, ink, ink);
  }

  // 5) HEAD SILHOUETTE + GLOWING SHADOW FIGHT EYES
  ctx.fillStyle = ink;
  ctx.beginPath();
  ctx.ellipse(0, -171 + breathe, 15, 18, 0, 0, Math.PI * 2);
  ctx.fill();

  // Silhouette hair / topknot / horns
  if (f.id === "tohru") {
    ctx.beginPath();
    ctx.ellipse(-3, -193 + breathe, 7, 5, -0.2, 0, Math.PI * 2);
    ctx.fill();
  } else if (f.id === "shendu") {
    ctx.beginPath();
    ctx.moveTo(-6, -182 + breathe);
    ctx.lineTo(-22, -210 + breathe);
    ctx.lineTo(3, -184 + breathe);
    ctx.closePath();
    ctx.fill();
  }

  // Glowing Shadow Eye
  ctx.shadowColor = f.projColor;
  ctx.shadowBlur = 12;
  ctx.fillStyle = isHurt ? "#ffffff" : f.id === "shendu" ? "#ef4444" : "#fef08a";
  ctx.beginPath();
  ctx.moveTo(6, -174 + breathe);
  ctx.lineTo(14, -176 + breathe);
  ctx.lineTo(12, -172 + breathe);
  ctx.closePath();
  ctx.fill();
  ctx.shadowBlur = 9;
  ctx.shadowColor = rimCol;

  // 6) FRONT ARM + SIGNATURE WEAPON + SLASH ARC
  let fElbowX = -8;
  let fElbowY = -106 + breathe;
  let fHandX = 20;
  let fHandY = -114 + breathe;

  if (f.attackType === "punch") {
    fElbowX = 34;
    fElbowY = -126 + breathe;
    fHandX = 72;
    fHandY = -128 + breathe;
  } else if (f.attackType === "super") {
    fElbowX = 24;
    fElbowY = -142 + breathe;
    fHandX = 56;
    fHandY = -152 + breathe;
  } else if (f.isBlocking) {
    fElbowX = 16;
    fElbowY = -118 + breathe;
    fHandX = 22;
    fHandY = -146 + breathe;
  }

  drawTaperedLimb(ctx, -4, -134 + breathe, fElbowX, fElbowY, 8.5, 6.8, ink, ink);
  drawTaperedLimb(ctx, fElbowX, fElbowY, fHandX, fHandY, 6.8, 5.2, ink, ink);
  drawShadowWeapon(ctx, f, fHandX, fHandY);

  if (f.attackType === "punch") {
    drawShadowSlashArc(ctx, f, false);
  }

  // Jade Chi Guard Shield
  if (f.isBlocking) {
    ctx.strokeStyle = "#10b981";
    ctx.fillStyle = "rgba(16, 185, 129, 0.16)";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.arc(24, -106, 62, -Math.PI / 2.1, Math.PI / 2.1);
    ctx.stroke();
    ctx.fill();
  }

  ctx.restore();
}

// 15. DRAW 6 UNIQUE 3–5 SECOND CHARACTER SUPER ANIMATIONS
function drawActiveSuperSequence() {
  const seq = activeSuperSequence;
  if (!seq) return;

  const { owner, target, kind, timer, duration } = seq;
  ctx.save();

  // Dramatic Shadow Fight cinema dimming + top/bottom bars
  ctx.fillStyle = "rgba(4, 6, 10, 0.52)";
  ctx.fillRect(0, 0, GAME_W, GAME_H);

  // Subtle radiating speed lines around caster
  ctx.save();
  ctx.strokeStyle = owner.projColor;
  ctx.lineWidth = 2.5;
  ctx.globalAlpha = 0.35;
  for (let i = 0; i < 14; i++) {
    const ang = (Math.PI * 2 * i) / 14 + timer * 0.03;
    ctx.beginPath();
    ctx.moveTo(owner.x + Math.cos(ang) * 55, owner.y - 95 + Math.sin(ang) * 55);
    ctx.lineTo(owner.x + Math.cos(ang) * 280, owner.y - 95 + Math.sin(ang) * 280);
    ctx.stroke();
  }
  ctx.restore();

  if (kind === "dragon_beam") {
    // JACKIE (3.75s): Golden Dragon Talisman spiral -> Roaring Serpentine Dragon Beam -> Rising Nova
    if (timer < 55) {
      ctx.save();
      ctx.translate(owner.x, owner.y - 105);
      ctx.rotate(timer * 0.12);
      ctx.strokeStyle = "#f97316";
      ctx.lineWidth = 5;
      drawOctagon(0, 0, 70 + timer * 0.6);
      ctx.stroke();
      ctx.restore();
    } else if (timer < 170) {
      const beamLen = Math.abs(target.x - owner.x) + 180;
      ctx.shadowColor = "#f97316";
      ctx.shadowBlur = 30;
      for (let seg = 0; seg < 14; seg++) {
        const bx = owner.x + owner.facing * (45 + (beamLen * seg) / 14);
        const by = owner.y - 110 + Math.sin(timer * 0.32 - seg * 0.55) * 22;
        const r = Math.max(12, 34 - seg * 1.3);
        ctx.fillStyle = seg % 2 === 0 ? "#fb923c" : "#fde047";
        ctx.beginPath();
        ctx.arc(bx, by, r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.font = "bold 46px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("🐉", target.x, target.y - 105 + Math.sin(timer * 0.35) * 14);
    } else {
      const novaR = (timer - 170) * 5.2;
      ctx.strokeStyle = "#fde047";
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.arc(target.x, target.y - 90, novaR, 0, Math.PI * 2);
      ctx.stroke();
    }
  } else if (kind === "lotus_wave") {
    // UNCLE (4.00s): 6 Orbiting Talismans -> Rotating Jade Magic Seal & Lotus Waves -> Seal Implosion
    ctx.save();
    ctx.translate(owner.x, owner.y - 105);
    ctx.rotate(timer * 0.07);
    ctx.strokeStyle = "#10b981";
    ctx.lineWidth = 4;
    drawOctagon(0, 0, 95);
    ctx.stroke();
    const runes = ["龍", "牛", "兔", "虎", "猴", "蛇"];
    for (let i = 0; i < 6; i++) {
      const a = (Math.PI * 2 * i) / 6;
      const rx = Math.cos(a) * 115;
      const ry = Math.sin(a) * 115;
      ctx.fillStyle = "#064e3b";
      ctx.strokeStyle = "#fde047";
      ctx.lineWidth = 2.5;
      drawOctagon(rx, ry, 20);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = "#fef08a";
      ctx.font = "bold 18px sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(runes[i], rx, ry + 1);
    }
    ctx.restore();

    if (timer >= 65 && timer < 190) {
      const waveProgress = ((timer - 65) % 30) / 30;
      const wx = owner.x + (target.x - owner.x) * waveProgress;
      const wy = owner.y - 105 + (target.y - owner.y) * waveProgress;
      ctx.strokeStyle = "#34d399";
      ctx.lineWidth = 6;
      drawOctagon(wx, wy, 48 + waveProgress * 22);
      ctx.stroke();
    } else if (timer >= 190) {
      const shrinkR = Math.max(18, 170 - (timer - 190) * 3);
      ctx.strokeStyle = "#fde047";
      ctx.lineWidth = 6;
      drawOctagon(target.x, target.y - 95, shrinkR);
      ctx.stroke();
    }
  } else if (kind === "rabbit_blitz") {
    // JADE (3.58s): Cyan & Gold Lightning Zig-Zag Slash Lines across arena -> Starburst
    if (timer >= 45 && timer < 175) {
      ctx.strokeStyle = "#38bdf8";
      ctx.shadowColor = "#38bdf8";
      ctx.shadowBlur = 18;
      ctx.lineWidth = 5;
      for (let s = 0; s < 5; s++) {
        const y1 = target.y - 180 + s * 35;
        const y2 = target.y - 20 - s * 28;
        ctx.beginPath();
        ctx.moveTo(target.x - 160, y1);
        ctx.lineTo(target.x + 160, y2);
        ctx.stroke();
      }
    } else if (timer >= 175) {
      const r = (timer - 175) * 5.5;
      ctx.strokeStyle = "#fef08a";
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(target.x, target.y - 95, r, 0, Math.PI * 2);
      ctx.stroke();
    }
  } else if (kind === "ox_quake") {
    // TOHRU (4.00s): Ox Aura -> 3 Sequential Magma/Rock Geyser Slams -> Colossal Fissure
    if (timer < 60) {
      ctx.strokeStyle = "#f59e0b";
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.arc(owner.x, owner.y - 100, 65 + Math.sin(timer * 0.25) * 14, 0, Math.PI * 2);
      ctx.stroke();
    } else {
      const slams = [65, 105, 145, 200];
      slams.forEach((st, idx) => {
        if (timer >= st && timer < st + 45) {
          const prog = Math.sin(((timer - st) / 45) * Math.PI);
          const gx = idx === 3 ? target.x : owner.x + (target.x - owner.x) * ((idx + 1) / 3);
          const gh = (idx === 3 ? 270 : 195) * prog;
          ctx.fillStyle = "#92400e";
          ctx.strokeStyle = "#fbbf24";
          ctx.lineWidth = 5;
          ctx.beginPath();
          ctx.moveTo(gx - 55, GROUND_Y);
          ctx.lineTo(gx - 18, GROUND_Y - gh);
          ctx.lineTo(gx + 14, GROUND_Y - gh * 0.88);
          ctx.lineTo(gx + 55, GROUND_Y);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();
        }
      });
    }
  } else if (kind === "shadowkhan_swarm") {
    // VALMONT (3.83s): 3 Dark Hand Portals + Shadowkhan Ninja Blades -> Dimensional Shatter
    const portals = [
      { x: owner.x + owner.facing * 120, y: GROUND_Y - 190 },
      { x: target.x - 140, y: GROUND_Y - 240 },
      { x: target.x + 140, y: GROUND_Y - 165 }
    ];
    portals.forEach((p, idx) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(timer * 0.08 * (idx % 2 === 0 ? 1 : -1));
      ctx.fillStyle = "#1e1b4b";
      ctx.strokeStyle = "#c084fc";
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.ellipse(0, 0, 32, 52, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      if (timer >= 55 && timer < 180) {
        const dashP = ((timer - 55 + idx * 10) % 32) / 32;
        const sx = p.x + (target.x - p.x) * dashP;
        const sy = p.y + (target.y - 95 - p.y) * dashP;
        // Shadowkhan Ninja Silhouette + crimson eyes
        ctx.fillStyle = "#05060a";
        ctx.beginPath();
        ctx.arc(sx, sy, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#ef4444";
        ctx.fillRect(sx - 6, sy - 4, 5, 3);
        ctx.fillRect(sx + 3, sy - 4, 5, 3);
      }
    });
  } else if (kind === "shendu_inferno") {
    // SHENDU (4.50s): 12-Talisman Orbit -> Continuous Dragon Breath Torrent & Meteors -> Solar Flare
    ctx.save();
    ctx.translate(owner.x, owner.y - 105);
    ctx.rotate(timer * 0.06);
    for (let i = 0; i < 12; i++) {
      const a = (Math.PI * 2 * i) / 12;
      ctx.fillStyle = "#facc15";
      drawOctagon(Math.cos(a) * 115, Math.sin(a) * 115, 11);
      ctx.fill();
    }
    ctx.restore();

    if (timer >= 70 && timer < 215) {
      // Continuous Dragon Breath Cone from Shendu onto opponent
      const grad = ctx.createLinearGradient(owner.x, owner.y - 125, target.x, target.y - 80);
      grad.addColorStop(0, "rgba(254, 240, 138, 0.95)");
      grad.addColorStop(0.5, "rgba(249, 115, 22, 0.85)");
      grad.addColorStop(1, "rgba(220, 38, 38, 0.7)");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(owner.x + owner.facing * 24, owner.y - 145);
      ctx.lineTo(target.x + owner.facing * 90, GROUND_Y);
      ctx.lineTo(target.x - owner.facing * 70, GROUND_Y - 190);
      ctx.closePath();
      ctx.fill();
    } else if (timer >= 215) {
      const flareR = (timer - 215) * 6.5;
      ctx.fillStyle = "rgba(239, 68, 68, 0.35)";
      ctx.beginPath();
      ctx.arc(target.x, target.y - 95, flareR, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Cinematic Letterbox & Super Title Bar
  ctx.fillStyle = "#050708";
  ctx.fillRect(0, 0, GAME_W, 44);
  ctx.fillRect(0, GAME_H - 46, GAME_W, 46);
  ctx.textAlign = "center";
  ctx.font = "bold 20px Bungee, sans-serif";
  ctx.fillStyle = owner.projColor;
  const secsLeft = Math.max(0, ((duration - timer) / 60)).toFixed(1);
  ctx.fillText(`⚡ ${owner.name.toUpperCase()}: ${owner.superName} (${secsLeft}s)`, GAME_W / 2, 29);

  ctx.restore();
}

function drawAfterimages() {
  for (let i = afterimages.length - 1; i >= 0; i--) {
    const img = afterimages[i];
    drawFighter({ ...img.fighter, x: img.x, y: img.y, hurtTimer: 0 }, img.alpha * 0.55);
    img.alpha -= 0.04;
    if (img.alpha <= 0) afterimages.splice(i, 1);
  }
}

// 16. FINAL BOSS SHENDU SPECIAL ENTRANCE CINEMATIC
function updateAndDrawBossIntro() {
  bossIntroTimer--;

  // Descend Shendu smoothly through fire pillars
  if (cpu.y < GROUND_Y) {
    cpu.y = Math.min(GROUND_Y, cpu.y + 2.2);
  }

  ctx.save();
  // Dark crimson atmospheric vignette
  ctx.fillStyle = "rgba(18, 2, 5, 0.45)";
  ctx.fillRect(0, 0, GAME_W, GAME_H);

  // Rotating 12-Talisman Seal behind Shendu
  ctx.save();
  ctx.translate(cpu.x, cpu.y - 90);
  ctx.rotate(frameCount * 0.04);
  ctx.strokeStyle = "rgba(239, 68, 68, 0.75)";
  ctx.lineWidth = 5;
  drawOctagon(0, 0, 125);
  ctx.stroke();
  ctx.strokeStyle = "rgba(250, 204, 21, 0.75)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0, 0, 96, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // Twin Crimson Fire Pillars erupting around Shendu
  [-75, 75].forEach((offset) => {
    const flameH = 240 + Math.sin(frameCount * 0.4 + offset) * 35;
    const grad = ctx.createLinearGradient(0, GROUND_Y, 0, GROUND_Y - flameH);
    grad.addColorStop(0, "rgba(239, 68, 68, 0.85)");
    grad.addColorStop(0.6, "rgba(249, 115, 22, 0.55)");
    grad.addColorStop(1, "rgba(253, 224, 71, 0)");
    ctx.fillStyle = grad;
    ctx.fillRect(cpu.x + offset - 22, GROUND_Y - flameH, 44, flameH);
  });

  // Cinematic Letterbox Bars
  ctx.fillStyle = "#050708";
  ctx.fillRect(0, 0, GAME_W, 56);
  ctx.fillRect(0, GAME_H - 74, GAME_W, 74);

  // Boss Entrance Title Plate
  ctx.textAlign = "center";
  ctx.font = "bold 20px Poppins, sans-serif";
  ctx.fillStyle = "#ef4444";
  ctx.fillText("👑 FINAL BOSS AWAKENS", GAME_W / 2, GAME_H - 46);

  ctx.font = "bold 28px Bungee, sans-serif";
  ctx.fillStyle = "#fde047";
  ctx.fillText("SHENDU — DEMON SORCERER OF FIRE", GAME_W / 2, GAME_H - 14);
  ctx.restore();

  if (bossIntroTimer === 0) {
    addFloatingText("HOOBA BAABI FIGHT!", GAME_W / 2, 220, "#facc15");
    playMagicChantSound();
  }
}

function drawParticles() {
  for (let i = particles.length - 1; i >= 0; i--) {
    const pt = particles[i];
    ctx.save();
    ctx.fillStyle = pt.color;
    ctx.globalAlpha = Math.max(0, pt.life / 24);
    ctx.fillRect(pt.x - pt.size / 2, pt.y - pt.size / 2, pt.size, pt.size);
    ctx.restore();

    pt.x += pt.vx;
    pt.y += pt.vy;
    pt.vy += 0.25;
    pt.life--;
    if (pt.life <= 0) particles.splice(i, 1);
  }
}

function drawFloatingTexts() {
  for (let i = floatingTexts.length - 1; i >= 0; i--) {
    const t = floatingTexts[i];
    ctx.save();
    ctx.font = "bold 26px Bungee, sans-serif";
    ctx.textAlign = "center";
    ctx.lineWidth = 6;
    ctx.strokeStyle = "#000000";
    ctx.globalAlpha = Math.min(1, t.life / 20);
    ctx.strokeText(t.text, t.x, t.y);
    ctx.fillStyle = t.color;
    ctx.fillText(t.text, t.x, t.y);
    ctx.restore();

    t.y -= 1.0;
    t.life--;
    if (t.life <= 0) floatingTexts.splice(i, 1);
  }
}

// 17. MAIN GAME LOOP
function gameLoop(now) {
  frameCount++;

  if (!isPaused && !isMatchOver && bossIntroTimer === 0) {
    if (activeSuperSequence) {
      updateSuperSequence();
      updateHUD();
    } else if (hitStopTimer > 0) {
      hitStopTimer--;
    } else if (koSlowMoTimer > 0) {
      koSlowMoTimer--;
      if (frameCount % 3 === 0) {
        updateFighter(player1, cpu);
        updateFighter(cpu, player1);
      }
      if (koSlowMoTimer === 0) {
        checkMatchEnd();
      }
    } else {
      if (now - lastSecondTick >= 1000) {
        matchTimer = Math.max(0, matchTimer - 1);
        lastSecondTick = now;
      }

      handlePlayerInput();
      handleCpuAI();
      updateFighter(player1, cpu);
      updateFighter(cpu, player1);
      updateHUD();
      checkMatchEnd();
    }
  }

  ctx.save();
  if (shakeTimer > 0) {
    const sx = (Math.random() - 0.5) * 12;
    const sy = (Math.random() - 0.5) * 9;
    ctx.translate(sx, sy);
    shakeTimer--;
  }

  drawStage();
  drawActiveSuperSequence();
  drawAfterimages();
  drawFighter(player1);
  drawFighter(cpu);
  drawParticles();

  if (bossIntroTimer > 0 && !isPaused) {
    updateAndDrawBossIntro();
  }

  drawFloatingTexts();
  ctx.restore();

  requestAnimationFrame(gameLoop);
}

// 18. EVENT LISTENERS
window.addEventListener("keydown", (e) => {
  const tag = document.activeElement?.tagName;
  if (tag !== "SELECT" && tag !== "INPUT") {
    if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", "Space"].includes(e.code)) {
      e.preventDefault();
    }
  }

  keys[e.code] = true;

  if (e.code === "KeyJ") performAttack(player1, "punch");
  if (e.code === "KeyK") performAttack(player1, "kick");
  if (e.code === "KeyL" || e.code === "Space") performAttack(player1, "super");
  if (e.code === "KeyF") toggleFullscreen(arenaWrapper);
  if (e.code === "Escape" && arenaWrapper.classList.contains("arena-pseudo-fullscreen")) {
    setPseudoFullscreen(false);
    return;
  }
  if (e.code === "KeyP" || e.code === "Escape") togglePause();
});

window.addEventListener("keyup", (e) => {
  keys[e.code] = false;
});

// Unlock mobile Web Audio on first user tap
function unlockMobileAudio() {
  if (!soundEnabled) return;
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audioCtx.state === "suspended") {
      audioCtx.resume();
    }
  } catch (err) {
    // Ignore
  }
}
window.addEventListener("pointerdown", unlockMobileAudio, { once: true });

// Release held movement keys if window/tab loses focus on phone
window.addEventListener("blur", () => {
  keys = {};
  document.querySelectorAll(".ctrl-btn.is-pressed").forEach((b) => b.classList.remove("is-pressed"));
});

// Multi-Touch Gamepad (Two-thumb simultaneous Move + Jump/Punch/Kick/Super)
const activeTouchPointers = new Map();
const TOUCH_KEY_MAP = {
  left: "ArrowLeft",
  right: "ArrowRight",
  jump: "ArrowUp",
  block: "ArrowDown"
};

document.querySelectorAll(".ctrl-btn").forEach((btn) => {
  const action = btn.dataset.action;

  btn.addEventListener("pointerdown", (e) => {
    e.preventDefault();
    unlockMobileAudio();
    if (btn.disabled) return;
    btn.classList.add("is-pressed");

    try {
      btn.setPointerCapture(e.pointerId);
    } catch (err) {
      // Ignore if pointer capture is unavailable
    }

    if (TOUCH_KEY_MAP[action]) {
      activeTouchPointers.set(e.pointerId, { key: TOUCH_KEY_MAP[action], btn });
      keys[TOUCH_KEY_MAP[action]] = true;
    } else if (action === "punch" || action === "kick" || action === "super") {
      activeTouchPointers.set(e.pointerId, { key: null, btn });
      performAttack(player1, action);
    }
  });

  const releasePointer = (e) => {
    const entry = activeTouchPointers.get(e.pointerId);
    if (entry) {
      if (entry.key) keys[entry.key] = false;
      entry.btn.classList.remove("is-pressed");
      activeTouchPointers.delete(e.pointerId);
    } else {
      btn.classList.remove("is-pressed");
      if (TOUCH_KEY_MAP[action]) keys[TOUCH_KEY_MAP[action]] = false;
    }
  };

  btn.addEventListener("pointerup", releasePointer);
  btn.addEventListener("pointercancel", releasePointer);
  btn.addEventListener("contextmenu", (e) => e.preventDefault());
});

startMatchBtn.addEventListener("click", () => {
  startNewMatch();
  document.getElementById("arena-section").scrollIntoView({ behavior: "smooth" });
});

fullscreenSiteBtn.addEventListener("click", () => toggleFullscreen(document.documentElement));
fullscreenArenaBtn.addEventListener("click", () => toggleFullscreen(arenaWrapper));
document.addEventListener("fullscreenchange", syncFullscreenButtons);
document.addEventListener("webkitfullscreenchange", syncFullscreenButtons);

pauseBtn.addEventListener("click", togglePause);
restartBtn.addEventListener("click", startNewMatch);

overlayPrimaryBtn.addEventListener("click", () => {
  if (isMatchOver) {
    startNewMatch();
  } else {
    togglePause();
  }
});

soundToggleBtn.addEventListener("click", () => {
  soundEnabled = !soundEnabled;
  soundToggleBtn.textContent = soundEnabled ? "🔊 Sound: ON" : "🔇 Sound: OFF";
});

// 19. INITIALIZE ON PAGE LOAD
setupHiDPICanvas();
window.addEventListener("resize", setupHiDPICanvas);
renderFighterChoices();
startNewMatch();
requestAnimationFrame(gameLoop);
