const CONFIG = {
    MUSIC_SRC: "mer.mp3",
    HEART_MUSIC_SRC: "heart.mp3", // Nhạc phát khi hiện khung ảnh trái tim

    PASSCODE: "4118",
    PASSCODE_HINT: "Gợi ý: ngày sinh của anh + ngày sinh của em",

    CARD_TITLE: "Chào Bé iu",
    CARD_MESSAGE: "Tới noel òi nè! Mở đầu chắc anh sẽ nói anh yêu em hihi. Mùa noel này anh hông ở cạnh em để ôm em được, hoi để tết dìa ah ôm em bù cho nhóa. Chúc embe của anh luôn luôn vui vẻ, yêu đời và yêu anh hơn nữa nhóoo. Béiu đi ra đường nhớ mặc ấm vào nha, đừng để lạnh òi bệnh ra đó anh lo á nhaa. Xa nhau khoảng thời gian này làm anh nhớ em mún xỉu lunn ó. Anh nhớ em nhiều lắmmm. Siêu siêu yêuu emmm luônn.🎄❄️❤️",
    TYPEWRITER_SPEED: 42,

    CUSTOM_PHOTOS: [
        "anh15.jpg",
        "anh1.jpg", "anh2.jpg", "anh3.jpg", "anh4.jpg", "anh5.jpg",
        "anh6.jpg", "anh7.jpg", "anh8.jpg", "anh9.jpg", "anh10.jpg",
        "anh11.jpg", "anh12.jpg", "anh13.jpg", "anh14.jpg"
    ]
};

document.getElementById("passcode-hint").textContent = CONFIG.PASSCODE_HINT;

function generateArtworks() {
    const themes = [
        { bg1: "#fde2e4", bg2: "#fad2e1", hair: "#4a3531", dress: "#ff8fab", cap: "#ffb3c6", label: "NABE NARA" },
        { bg1: "#fff0f3", bg2: "#ffccd5", hair: "#3d2c2e", dress: "#ff758f", cap: null, label: "PEACE" },
        { bg1: "#f8edeb", bg2: "#fae1dd", hair: "#432818", dress: "#f4978e", cap: null, label: "ROSES" },
        { bg1: "#e2ece9", bg2: "#bee1e6", hair: "#2b2d42", dress: "#8ecae6", cap: "#a2d2ff", label: "WINTER" }
    ];
    return themes.map((t, idx) => {
        const c = document.createElement("canvas");
        c.width = 400;
        c.height = 400;
        const ctx = c.getContext("2d");
        const grad = ctx.createLinearGradient(0, 0, 400, 400);
        grad.addColorStop(0, t.bg1);
        grad.addColorStop(1, t.bg2);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 400, 400);
        ctx.fillStyle = "#ffffff";
        ctx.font = "bold 24px Quicksand, sans-serif";
        ctx.fillText(`#${idx + 1}`, 24, 48);
        return c.toDataURL("image/png");
    });
}

const PHOTO_LIST = CONFIG.CUSTOM_PHOTOS.length > 0 ? CONFIG.CUSTOM_PHOTOS : generateArtworks();

/* ============================================================================
 * ÂM THANH TỰ ĐỘNG PHÁT & ĐỔI NHẠC KHI MỞ TRÁI TIM (KHÔNG CÓ NÚT PAUSE)
 * ============================================================================ */
class DualMusicManager {
    constructor() {
        this.bgAudio = document.getElementById("bg-music");
        this.heartAudio = document.getElementById("heart-music");
        this.bgAudio.volume = 0.85;
        this.heartAudio.volume = 0;

        this.hasBgFile = Boolean(CONFIG.MUSIC_SRC && CONFIG.MUSIC_SRC.trim());
        this.hasHeartFile = Boolean(CONFIG.HEART_MUSIC_SRC && CONFIG.HEART_MUSIC_SRC.trim());
        this.mode = "MAIN"; // "MAIN" | "HEART"

        this.ctx = null;
        this.timer = null;
        this.step = 0;
        this.synthActive = false;

        if (this.hasBgFile) {
            this.bgAudio.src = CONFIG.MUSIC_SRC.trim();
            this.bgAudio.addEventListener("error", () => {
                this.hasBgFile = false;
                this.startSynth();
            });
        }
        if (this.hasHeartFile) {
            this.heartAudio.src = CONFIG.HEART_MUSIC_SRC.trim();
            this.heartAudio.addEventListener("error", () => {
                this.hasHeartFile = false;
            });
        }
    }

    fadeVolume(audio, target, duration = 700) {
        const start = audio.volume;
        const startTime = performance.now();
        const step = (now) => {
            const p = Math.min(1, (now - startTime) / duration);
            audio.volume = start + (target - start) * p;
            if (p < 1) requestAnimationFrame(step);
            else if (target === 0) audio.pause();
        };
        requestAnimationFrame(step);
    }

    startSynth() {
        if (this.synthActive) return;
        try {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (!this.ctx) this.ctx = new AudioCtx();
            if (this.ctx.state === "suspended") this.ctx.resume().catch(() => {});
            this.synthActive = true;

            const mainNotes = [329.63, 329.63, 329.63, 392.0, 523.25, 493.88, 440.0, 392.0];
            const heartNotes = [523.25, 659.25, 783.99, 659.25, 587.33, 659.25, 523.25, 440.0];

            const playTick = () => {
                if (!this.ctx || this.ctx.state !== "running") {
                    this.timer = setTimeout(playTick, 450);
                    return;
                }
                const list = this.mode === "HEART" ? heartNotes : mainNotes;
                const freq = list[this.step++ % list.length];
                const now = this.ctx.currentTime;
                const osc = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                osc.type = this.mode === "HEART" ? "sine" : "triangle";
                osc.frequency.setValueAtTime(freq, now);
                gain.gain.setValueAtTime(0.001, now);
                gain.gain.exponentialRampToValueAtTime(0.07, now + 0.04);
                gain.gain.exponentialRampToValueAtTime(0.0005, now + 0.55);
                osc.connect(gain);
                gain.connect(this.ctx.destination);
                osc.start(now);
                osc.stop(now + 0.6);
                this.timer = setTimeout(playTick, this.mode === "HEART" ? 620 : 500);
            };
            playTick();
        } catch (_) {}
    }

    unlockAndPlay() {
        if (this.mode === "MAIN") {
            if (this.hasBgFile) {
                this.bgAudio.play().catch(() => this.startSynth());
            } else {
                this.startSynth();
            }
        } else {
            this.switchToHeartMusic();
        }
    }

    switchToHeartMusic() {
        this.mode = "HEART";
        if (this.hasHeartFile) {
            this.heartAudio.volume = 0;
            this.heartAudio.play().then(() => {
                this.fadeVolume(this.bgAudio, 0, 650);
                this.fadeVolume(this.heartAudio, 0.9, 850);
            }).catch(() => {});
        }
    }
}

const musicMgr = new DualMusicManager();

document.addEventListener("DOMContentLoaded", () => musicMgr.unlockAndPlay());
window.addEventListener("load", () => musicMgr.unlockAndPlay());
["pointerdown", "touchstart", "click", "keydown"].forEach((evt) => {
    window.addEventListener(evt, () => musicMgr.unlockAndPlay(), { passive: true });
});

/* ============================================================================
 * CANVAS: SAO, SAO BĂNG, TUYẾT XOAY NHẸ, CÂY THÔNG HẠT 3D & BƯỚM
 * ============================================================================ */
const canvas = document.getElementById("bg-canvas");
const ctx = canvas.getContext("2d");

let width = 0;
let height = 0;
let sceneMode = "PASSCODE";
let treeFormationProgress = 0;
let treeDisperseProgress = 0;

let bgStars = [];
let shootingStars = [];
let snowFlakes = [];
let treeParticles = [];
let butterflies = [];

function resizeCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    initBackgroundElements();
    if (sceneMode !== "PASSCODE") buildChristmasTree();
}

function initBackgroundElements() {
    const starCount = Math.floor((width * height) / 9000);
    bgStars = Array.from({ length: Math.min(200, Math.max(85, starCount)) }, () => ({
        x: Math.random() * width,
        y: Math.random() * height * 0.88,
        r: Math.random() * 1.6 + 0.4,
        alpha: Math.random() * 0.8 + 0.2,
        twinkleSpeed: Math.random() * 0.025 + 0.008,
        phase: Math.random() * Math.PI * 2
    }));

    const snowCount = Math.floor(width / 9.5);
    snowFlakes = Array.from({ length: Math.min(150, Math.max(70, snowCount)) }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 2.9 + 1.0,
        speedY: Math.random() * 1.05 + 0.35,
        speedX: Math.random() * 0.6 - 0.3,
        wobble: Math.random() * Math.PI * 2,
        drift: Math.random() * 0.03 + 0.01,
        opacity: Math.random() * 0.68 + 0.25
    }));
}

function spawnShootingStar() {
    shootingStars.push({
        x: Math.random() * width * 0.8,
        y: Math.random() * height * 0.32,
        vx: 7 + Math.random() * 5,
        vy: 3.2 + Math.random() * 2.4,
        life: 1
    });
}
setInterval(() => {
    if (Math.random() < 0.55) spawnShootingStar();
}, 3200);

function buildChristmasTree() {
    treeParticles = [];
    const centerX = width * 0.5;
    const treeHeight = Math.min(height * 0.60, 440);
    const maxRadius = Math.min(width * 0.32, treeHeight * 0.52);
    const foliageColors = ["#22c55e", "#4ade80", "#86efac", "#15803d", "#bbf7d0"];
    const ornamentColors = ["#fde047", "#f43f5e", "#38bdf8", "#f97316", "#e879f9", "#ffffff"];

    for (let i = 0; i < 980; i++) {
        const progress = Math.pow(Math.random(), 0.88);
        const yOffset = progress * treeHeight;
        const tierWave = 1 + 0.14 * Math.sin(progress * Math.PI * 9);
        const radiusAtY = progress * maxRadius * tierWave * (0.25 + 0.75 * Math.sqrt(Math.random()));
        const isOrnament = Math.random() < 0.25;
        treeParticles.push({
            type: "tree",
            startX: centerX + (Math.random() - 0.5) * width * 1.1,
            startY: height * 0.45 + (Math.random() - 0.5) * height * 0.9,
            relY: -treeHeight + yOffset,
            radius: radiusAtY,
            angle: Math.random() * Math.PI * 2,
            spinSpeed: 0.008 + (1 - progress) * 0.004,
            size: isOrnament ? (Math.random() * 2.4 + 1.8) : (Math.random() * 1.8 + 1.0),
            color: isOrnament
                ? ornamentColors[Math.floor(Math.random() * ornamentColors.length)]
                : foliageColors[Math.floor(Math.random() * foliageColors.length)],
            isOrnament,
            twinklePhase: Math.random() * Math.PI * 2,
            vx: (Math.random() - 0.5) * 9,
            vy: (Math.random() - 0.7) * 9
        });
    }

    const starTopY = -treeHeight - 14;
    for (let s = 0; s < 85; s++) {
        const edgeIdx = s % 10;
        const a1 = (edgeIdx * Math.PI) / 5 - Math.PI / 2;
        const a2 = ((edgeIdx + 1) * Math.PI) / 5 - Math.PI / 2;
        const r1 = edgeIdx % 2 === 0 ? 19 : 8;
        const r2 = (edgeIdx + 1) % 2 === 0 ? 19 : 8;
        const t = Math.random();
        treeParticles.push({
            type: "star",
            startX: centerX + (Math.random() - 0.5) * 300,
            startY: height * 0.2 + (Math.random() - 0.5) * 300,
            fixedX: (1 - t) * Math.cos(a1) * r1 + t * Math.cos(a2) * r2,
            fixedY: starTopY + (1 - t) * Math.sin(a1) * r1 + t * Math.sin(a2) * r2,
            size: Math.random() * 2.2 + 1.4,
            color: s % 3 === 0 ? "#ffffff" : "#fef08a",
            twinklePhase: Math.random() * Math.PI * 2,
            vx: (Math.random() - 0.5) * 8,
            vy: -Math.random() * 7 - 2
        });
    }
}

function initButterflies() {
    const palettes = [
        ["#c084fc", "#e879f9", "#f5d0fe"],
        ["#38bdf8", "#7dd3fc", "#bae6fd"],
        ["#fbbf24", "#fb923c", "#fef08a"],
        ["#f472b6", "#fda4af", "#ffe4e6"],
        ["#34d399", "#6ee7b7", "#a7f3d0"]
    ];
    butterflies = Array.from({ length: 7 }, (_, i) => ({
        x: width * (0.18 + (i % 3) * 0.3) + (Math.random() - 0.5) * 80,
        y: height * (0.28 + Math.floor(i / 3) * 0.26) + (Math.random() - 0.5) * 60,
        vx: (Math.random() - 0.5) * 1.3,
        vy: (Math.random() - 0.5) * 1.0,
        scale: 0.72 + Math.random() * 0.35,
        flapPhase: Math.random() * Math.PI * 2,
        flapSpeed: 0.13 + Math.random() * 0.05,
        tilt: (Math.random() - 0.5) * 0.6,
        colors: palettes[i % palettes.length]
    }));
}

function drawParticleButterfly(b) {
    b.flapPhase += b.flapSpeed;
    const wingFlap = Math.abs(Math.cos(b.flapPhase)) * 0.75 + 0.25;
    b.x += b.vx + Math.sin(b.flapPhase * 0.22) * 0.5;
    b.y += b.vy + Math.cos(b.flapPhase * 0.18) * 0.4;

    const marginX = width * 0.12;
    const marginTop = height * 0.14;
    const marginBottom = height * 0.8;
    if (b.x < marginX) b.vx = Math.abs(b.vx);
    if (b.x > width - marginX) b.vx = -Math.abs(b.vx);
    if (b.y < marginTop) b.vy = Math.abs(b.vy);
    if (b.y > marginBottom) b.vy = -Math.abs(b.vy);

    ctx.save();
    ctx.translate(b.x, b.y);
    ctx.scale(b.scale, b.scale);

    for (let i = 0; i < 42; i++) {
        const t = (i / 42) * Math.PI * 2;
        const r = Math.exp(Math.sin(t)) - 2 * Math.cos(4 * t) + Math.pow(Math.sin((2 * t - Math.PI) / 24), 5);
        const wx = Math.sin(t) * r * 10.5 * wingFlap;
        const wy = -Math.cos(t) * r * 10.5;
        ctx.fillStyle = b.colors[i % b.colors.length];
        ctx.beginPath();
        ctx.arc(wx, wy, i % 3 === 0 ? 1.8 : 1.2, 0, Math.PI * 2);
        ctx.fill();
    }
    ctx.restore();
}

function animate() {
    ctx.clearRect(0, 0, width, height);

    for (const s of bgStars) {
        s.phase += s.twinkleSpeed;
        const alpha = s.alpha * (0.55 + 0.45 * Math.sin(s.phase));
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha.toFixed(2)})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
    }

    for (let i = shootingStars.length - 1; i >= 0; i--) {
        const st = shootingStars[i];
        st.x += st.vx;
        st.y += st.vy;
        st.life -= 0.022;
        if (st.life <= 0) { shootingStars.splice(i, 1); continue; }
        ctx.save();
        ctx.strokeStyle = `rgba(224, 242, 254, ${st.life.toFixed(2)})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(st.x, st.y);
        ctx.lineTo(st.x - st.vx * 5, st.y - st.vy * 5);
        ctx.stroke();
        ctx.restore();
    }

    if (sceneMode === "TREE" || sceneMode === "DISPERSE") {
        if (sceneMode === "TREE" && treeFormationProgress < 1) treeFormationProgress = Math.min(1, treeFormationProgress + 0.018);
        if (sceneMode === "DISPERSE") treeDisperseProgress = Math.min(1, treeDisperseProgress + 0.025);

        const ease = 1 - Math.pow(1 - treeFormationProgress, 3);
        const centerX = width * 0.5;
        const treeBottomY = height * 0.85;

        for (const p of treeParticles) {
            p.twinklePhase += 0.08;
            let targetX = centerX;
            let targetY = treeBottomY;
            if (p.type === "tree") {
                p.angle += p.spinSpeed;
                const x3d = Math.cos(p.angle) * p.radius;
                const z3d = Math.sin(p.angle) * p.radius;
                const persp = 1 + z3d / 650;
                targetX = centerX + x3d * persp;
                targetY = treeBottomY + p.relY * persp;
            } else {
                targetX = centerX + p.fixedX;
                targetY = treeBottomY + p.fixedY;
            }

            let drawX = p.startX + (targetX - p.startX) * ease;
            let drawY = p.startY + (targetY - p.startY) * ease;
            let alpha = Math.min(1, treeFormationProgress * 1.4);
            if (sceneMode === "DISPERSE") {
                drawX += p.vx * treeDisperseProgress * 28;
                drawY += p.vy * treeDisperseProgress * 28;
                alpha = Math.max(0, 1 - treeDisperseProgress * 1.2);
            }
            if (alpha <= 0.01) continue;

            const blink = p.isOrnament || p.type === "star" ? (0.65 + 0.35 * Math.sin(p.twinklePhase)) : 0.9;
            ctx.globalAlpha = alpha * blink;
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(drawX, drawY, p.size, 0, Math.PI * 2);
            ctx.fill();
        }
        ctx.globalAlpha = 1;
    }

    if ((sceneMode === "TREE" && treeFormationProgress > 0.65) || sceneMode === "HEART") {
        for (const b of butterflies) drawParticleButterfly(b);
    }

    for (const f of snowFlakes) {
        f.wobble += f.drift;
        f.y += f.speedY;
        f.x += f.speedX + Math.sin(f.wobble) * 0.45;
        if (f.y > height) { f.y = -6; f.x = Math.random() * width; }
        if (f.x > width) f.x = 0;
        if (f.x < 0) f.x = width;
        ctx.fillStyle = `rgba(255, 255, 255, ${f.opacity})`;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
    }

    requestAnimationFrame(animate);
}

/* ============================================================================
 * LUỒNG 4 MÀN HÌNH & KHUNG ẢNH TRÁI TIM
 * ============================================================================ */
let currentPin = "";
let isCheckingPin = false;

const screenPasscode = document.getElementById("screen-passcode");
const passcodeBox = document.getElementById("passcode-box");
const pinDots = document.querySelectorAll(".pin-dot");
const screenTree = document.getElementById("screen-tree");
const treeHitbox = document.getElementById("tree-hitbox");
const screenCard = document.getElementById("screen-card");
const greetingCard = document.getElementById("greeting-card");
const cardTitleEl = document.getElementById("card-title");
const typewriterTextEl = document.getElementById("typewriter-text");
const typewriterCursorEl = document.getElementById("typewriter-cursor");
const btnCloseCard = document.getElementById("btn-close-card");
const screenHeart = document.getElementById("screen-heart");
const heartGrid = document.getElementById("heart-grid");

function updatePinDots(state = "normal") {
    pinDots.forEach((dot, idx) => {
        dot.className = "pin-dot w-3.5 h-3.5 rounded-full border-2 transition-all duration-200";
        if (state === "success") dot.classList.add("bg-emerald-400", "border-emerald-400", "scale-110");
        else if (state === "error") dot.classList.add("bg-rose-500", "border-rose-500");
        else if (idx < currentPin.length) dot.classList.add("bg-white", "border-white", "scale-110");
        else dot.classList.add("border-white/50", "bg-transparent");
    });
}

function handleKeyPress(digit) {
    if (isCheckingPin || currentPin.length >= 4) return;
    musicMgr.unlockAndPlay();
    currentPin += digit;
    updatePinDots("normal");

    if (currentPin.length === 4) {
        isCheckingPin = true;
        if (currentPin === CONFIG.PASSCODE) {
            updatePinDots("success");
            setTimeout(transitionToTree, 420);
        } else {
            updatePinDots("error");
            passcodeBox.classList.remove("animate-shake");
            void passcodeBox.offsetWidth;
            passcodeBox.classList.add("animate-shake");
            setTimeout(() => {
                currentPin = "";
                isCheckingPin = false;
                updatePinDots("normal");
            }, 550);
        }
    }
}

document.querySelectorAll("[data-key]").forEach((btn) => {
    btn.addEventListener("click", () => handleKeyPress(btn.dataset.key));
});
document.getElementById("btn-clear").addEventListener("click", () => {
    if (isCheckingPin) return;
    currentPin = currentPin.slice(0, -1);
    updatePinDots("normal");
});

window.addEventListener("keydown", (e) => {
    if (sceneMode === "PASSCODE") {
        if (/^[0-9]$/.test(e.key)) handleKeyPress(e.key);
        if (e.key === "Backspace") { currentPin = currentPin.slice(0, -1); updatePinDots("normal"); }
    } else if (!lightboxModal.classList.contains("pointer-events-none")) {
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowLeft") navigateLightbox(-1);
        if (e.key === "ArrowRight") navigateLightbox(1);
    }
});

function transitionToTree() {
    screenPasscode.classList.add("opacity-0", "scale-90", "pointer-events-none");
    buildChristmasTree();
    initButterflies();
    treeFormationProgress = 0;
    sceneMode = "TREE";
    setTimeout(() => {
        screenPasscode.style.display = "none";
        screenTree.classList.remove("opacity-0", "pointer-events-none");
        treeHitbox.classList.remove("pointer-events-none");
    }, 500);
}

treeHitbox.addEventListener("click", () => {
    if (sceneMode !== "TREE") return;
    sceneMode = "DISPERSE";
    treeDisperseProgress = 0;
    treeHitbox.classList.add("pointer-events-none");
    screenTree.classList.add("opacity-0");
    setTimeout(openGreetingCard, 550);
});

function openGreetingCard() {
    cardTitleEl.textContent = CONFIG.CARD_TITLE;
    typewriterTextEl.textContent = "";
    typewriterCursorEl.style.display = "inline-block";
    btnCloseCard.classList.add("opacity-0", "pointer-events-none");
    screenCard.classList.remove("opacity-0", "pointer-events-none");
    greetingCard.classList.remove("scale-95");
    greetingCard.classList.add("scale-100");

    let charIndex = 0;
    const text = CONFIG.CARD_MESSAGE;
    function typeNextChar() {
        if (charIndex < text.length) {
            typewriterTextEl.textContent += text.charAt(charIndex++);
            setTimeout(typeNextChar, CONFIG.TYPEWRITER_SPEED);
        } else {
            btnCloseCard.classList.remove("opacity-0", "pointer-events-none");
        }
    }
    setTimeout(typeNextChar, 400);
}

btnCloseCard.addEventListener("click", () => {
    screenCard.classList.add("opacity-0", "pointer-events-none");
    greetingCard.classList.remove("scale-100");
    greetingCard.classList.add("scale-95");

    sceneMode = "HEART";
    musicMgr.switchToHeartMusic();
    buildHeartPhotoCollage();

    setTimeout(() => {
        screenHeart.classList.remove("opacity-0", "pointer-events-none");
    }, 350);
});

let currentLightboxIndex = 0;

function buildHeartPhotoCollage() {
    heartGrid.innerHTML = "";
    const heartMap = [
        [".", "1", "1", ".", ".", ".", "1", "1", "."],
        ["1", "1", "1", "1", ".", "1", "1", "1", "1"],
        ["1", "1", "1", "C", "C", "C", "1", "1", "1"],
        ["1", "1", "1", "C", "C", "C", "1", "1", "1"],
        [".", "1", "1", "C", "C", "C", "1", "1", "."],
        [".", ".", "1", "1", "1", "1", "1", ".", "."],
        [".", ".", ".", "1", "1", "1", ".", ".", "."],
        [".", ".", ".", ".", "1", ".", ".", ".", "."]
    ];

    let photoCounter = 0;
    let centerPlaced = false;

    for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 9; c++) {
            const cell = heartMap[r][c];
            if (cell === ".") continue;

            if (cell === "C") {
                if (centerPlaced) continue;
                centerPlaced = true;
                const centerTile = document.createElement("div");
                centerTile.className = "heart-tile";
                centerTile.style.gridColumn = "4 / span 3";
                centerTile.style.gridRow = "3 / span 3";
                centerTile.style.setProperty("--float-delay", "0s");

                const img = document.createElement("img");
                img.src = PHOTO_LIST[0];
                img.alt = "Ảnh kỷ niệm trung tâm";
                img.onerror = () => { img.src = PHOTO_LIST[0]; };
                centerTile.appendChild(img);
                centerTile.addEventListener("click", () => openLightbox(0));
                heartGrid.appendChild(centerTile);
                setTimeout(() => centerTile.classList.add("entered"), 120);
            } else if (cell === "1") {
                photoCounter++;
                const imgIdx = photoCounter % PHOTO_LIST.length;
                const tile = document.createElement("div");
                tile.className = "heart-tile";
                tile.style.gridColumn = `${c + 1}`;
                tile.style.gridRow = `${r + 1}`;
                tile.style.setProperty("--float-delay", `${(photoCounter % 7) * 0.25}s`);

                const img = document.createElement("img");
                img.src = PHOTO_LIST[imgIdx];
                img.alt = `Ảnh kỷ niệm ${photoCounter}`;
                img.onerror = () => { img.src = PHOTO_LIST[0]; };
                tile.appendChild(img);
                tile.addEventListener("click", () => openLightbox(imgIdx));
                heartGrid.appendChild(tile);

                setTimeout(() => tile.classList.add("entered"), 45 * photoCounter);
            }
        }
    }
}

const lightboxModal = document.getElementById("lightbox-modal");
const lightboxFrame = document.getElementById("lightbox-frame");
const lightboxImg = document.getElementById("lightbox-img");

function openLightbox(index) {
    currentLightboxIndex = index;
    lightboxImg.src = PHOTO_LIST[currentLightboxIndex];
    lightboxModal.classList.remove("opacity-0", "pointer-events-none");
    lightboxFrame.classList.remove("scale-95");
    lightboxFrame.classList.add("scale-100");
}

function closeLightbox() {
    lightboxModal.classList.add("opacity-0", "pointer-events-none");
    lightboxFrame.classList.remove("scale-100");
    lightboxFrame.classList.add("scale-95");
}

function navigateLightbox(step) {
    currentLightboxIndex = (currentLightboxIndex + step + PHOTO_LIST.length) % PHOTO_LIST.length;
    lightboxImg.style.opacity = "0.4";
    setTimeout(() => {
        lightboxImg.src = PHOTO_LIST[currentLightboxIndex];
        lightboxImg.style.opacity = "1";
    }, 120);
}

document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
document.getElementById("lightbox-prev").addEventListener("click", (e) => { e.stopPropagation(); navigateLightbox(-1); });
document.getElementById("lightbox-next").addEventListener("click", (e) => { e.stopPropagation(); navigateLightbox(1); });
lightboxModal.addEventListener("click", (e) => { if (e.target === lightboxModal) closeLightbox(); });

window.addEventListener("resize", resizeCanvas);
window.onload = function () {
    resizeCanvas();
    animate();
};
