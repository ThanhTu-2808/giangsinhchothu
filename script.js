/**
 * ============================================================================
 * PHẦN CẤU HÌNH TÙY CHỈNH NHANH (BẠN CHỈ CẦN SỬA CÁC GIÁ TRỊ BÊN DƯỚI)
 * ============================================================================
 */
const CONFIG = {
    // 1. FILE NHẠC NỀN CỦA BẠN:
    // - Đặt file nhạc (ví dụ "mer.mp3") vào CÙNG THƯ MỤC với file index.html này.
    // - Hoặc dán trực tiếp đường link file .mp3 online vào đây (ví dụ: "https://.../baihat.mp3").
    // - Nếu file không tồn tại hoặc để trống "", web sẽ tự phát giai điệu chuông Giáng Sinh dự phòng.
    MUSIC_SRC: "mer.mp3",

    // 2. Mật khẩu mở khóa (4 chữ số)
    PASSCODE: "4118",

    // 3. Tiêu đề & Nội dung lời chúc trên thiệp
    CARD_TITLE: "Chào Bé iu",
    CARD_MESSAGE: "Tới noel òi nè! Mở đầu chắc anh sẽ nói anh yêu em hihi. Mùa noel này anh hông ở cạnh em để ôm em được, hoi để tết dìa ah ôm em bù cho nhóa. Chúc embe của anh luôn luôn vui vẻ, yêu đời và yêu anh hơn nữa nhóoo. Béiu đi ra đường nhớ mặc ấm vào nha, đừng để lạnh òi bệnh ra đó anh lo á nhaa. Xa nhau khoảng thời gian này làm anh nhớ em mún xỉu lunn ó. Anh nhớ em nhiều lắmmm. Siêu siêu yêuu emmm luônn.🎄❄️❤️",
    TYPEWRITER_SPEED: 42, // Tốc độ gõ chữ (ms mỗi ký tự)

    // 4. Danh sách ảnh hiển thị trong khung trái tim
    // Thay bằng link ảnh online hoặc tên file ảnh đặt cùng thư mục index.html (vd: ["anh1.jpg", "anh2.jpg", ...])
    // Nếu để trống [], web sẽ tự tạo bộ ảnh minh họa anime dễ thương.
    CUSTOM_PHOTOS: [
        "anh15.jpg", // Ảnh trung tâm trái tim
        "anh1.jpg",
        "anh2.jpg",
        "anh3.jpg",
        "anh4.jpg",
        "anh5.jpg",
        "anh6.jpg",
        "anh7.jpg",
        "anh8.jpg",
        "anh9.jpg",
        "anh10.jpg",
        "anh11.jpg",
        "anh12.jpg",
        "anh13.jpg",
        "anh14.jpg"
    ]
};

/**
 * ============================================================================
 * TẠO BỘ ẢNH MINH HỌA ANIME / AESTHETIC CHẤT LƯỢNG CAO (CHẠY OFFLINE 100%)
 * ============================================================================
 */
function generateArtworks() {
    const themes = [
        { bg1: "#fde2e4", bg2: "#fad2e1", hair: "#4a3531", dress: "#ff8fab", cap: "#ffb3c6", label: "NABE NARA", pose: "cap" },
        { bg1: "#fff0f3", bg2: "#ffccd5", hair: "#3d2c2e", dress: "#ff758f", cap: null, label: "PEACE", pose: "peace" },
        { bg1: "#f8edeb", bg2: "#fae1dd", hair: "#432818", dress: "#f4978e", cap: null, label: "ROSES", pose: "flowers" },
        { bg1: "#e2ece9", bg2: "#bee1e6", hair: "#2b2d42", dress: "#8ecae6", cap: "#a2d2ff", label: "WINTER", pose: "scarf" },
        { bg1: "#f3d5b5", bg2: "#e7bc91", hair: "#582f0e", dress: "#d4a373", cap: null, label: "WARMTH", pose: "coffee" },
        { bg1: "#eae4e9", bg2: "#cddafd", hair: "#3a3042", dress: "#bdb2ff", cap: null, label: "STARRY", pose: "peace" },
        { bg1: "#fde4cf", bg2: "#ffcfd2", hair: "#4a2c2a", dress: "#f1c0e8", cap: "#ffafcc", label: "SWEET", pose: "cap" },
        { bg1: "#d8e2dc", bg2: "#ffe5d9", hair: "#3d312e", dress: "#fec89a", cap: null, label: "NOEL", pose: "flowers" }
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

        for (let i = 0; i < 14; i++) {
            ctx.fillStyle = i % 2 === 0 ? "rgba(255, 255, 255, 0.55)" : "rgba(255, 117, 143, 0.25)";
            const rx = ((idx * 73 + i * 97) % 360) + 20;
            const ry = ((idx * 41 + i * 61) % 340) + 20;
            const rr = (i % 4) * 5 + 6;
            ctx.beginPath();
            ctx.arc(rx, ry, rr, 0, Math.PI * 2);
            ctx.fill();
        }

        ctx.fillStyle = t.hair;
        ctx.beginPath();
        ctx.ellipse(200, 215, 112, 145, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = t.dress;
        ctx.beginPath();
        ctx.moveTo(85, 400);
        ctx.quadraticCurveTo(105, 285, 200, 285);
        ctx.quadraticCurveTo(295, 285, 315, 400);
        ctx.fill();

        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.ellipse(200, 292, 58, 18, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = "#ffe5d9";
        ctx.fillRect(182, 245, 36, 48);

        ctx.beginPath();
        ctx.moveTo(132, 165);
        ctx.quadraticCurveTo(130, 248, 200, 258);
        ctx.quadraticCurveTo(270, 248, 268, 165);
        ctx.quadraticCurveTo(268, 105, 200, 105);
        ctx.quadraticCurveTo(132, 105, 132, 165);
        ctx.fill();

        ctx.fillStyle = "rgba(255, 117, 143, 0.35)";
        ctx.beginPath();
        ctx.ellipse(158, 208, 18, 10, 0, 0, Math.PI * 2);
        ctx.ellipse(242, 208, 18, 10, 0, 0, Math.PI * 2);
        ctx.fill();

        [166, 234].forEach(ex => {
            ctx.fillStyle = "#2b2d42";
            ctx.beginPath();
            ctx.ellipse(ex, 192, 13, 15, 0, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = "#6c757d";
            ctx.beginPath();
            ctx.ellipse(ex, 196, 9, 8, 0, 0, Math.PI * 2);
            ctx.fill();

            ctx.fillStyle = "#ffffff";
            ctx.beginPath();
            ctx.arc(ex - 4, 186, 4.5, 0, Math.PI * 2);
            ctx.arc(ex + 4, 197, 2.2, 0, Math.PI * 2);
            ctx.fill();
        });

        ctx.strokeStyle = "#e56b6f";
        ctx.lineWidth = 3;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.arc(200, 224, 10, 0.15 * Math.PI, 0.85 * Math.PI);
        ctx.stroke();

        ctx.fillStyle = t.hair;
        ctx.beginPath();
        ctx.moveTo(126, 175);
        ctx.quadraticCurveTo(135, 95, 200, 95);
        ctx.quadraticCurveTo(265, 95, 274, 175);
        ctx.quadraticCurveTo(245, 145, 225, 172);
        ctx.quadraticCurveTo(205, 140, 188, 174);
        ctx.quadraticCurveTo(165, 142, 126, 175);
        ctx.fill();

        ctx.beginPath();
        ctx.quadraticCurveTo(118, 220, 138, 290);
        ctx.quadraticCurveTo(148, 230, 142, 170);
        ctx.fill();

        ctx.beginPath();
        ctx.quadraticCurveTo(282, 220, 262, 290);
        ctx.quadraticCurveTo(252, 230, 258, 170);
        ctx.fill();

        if (t.cap) {
            ctx.fillStyle = t.cap;
            ctx.beginPath();
            ctx.arc(200, 128, 74, Math.PI, 0);
            ctx.fill();
            ctx.beginPath();
            ctx.ellipse(215, 128, 86, 18, 0.08, 0, Math.PI * 2);
            ctx.fill();
            ctx.fillStyle = "#4a3531";
            ctx.font = "bold 13px Quicksand, sans-serif";
            ctx.textAlign = "center";
            ctx.fillText(t.label, 200, 104);
        } else {
            ctx.fillStyle = "#ff8fab";
            ctx.beginPath();
            ctx.roundRect(236, 142, 22, 7, 4);
            ctx.roundRect(240, 153, 22, 7, 4);
            ctx.fill();
        }

        if (t.pose === "flowers") {
            const flowerColors = ["#ff4d6d", "#ffb703", "#ff8fab", "#fb8500"];
            flowerColors.forEach((fc, fi) => {
                ctx.fillStyle = fc;
                ctx.beginPath();
                ctx.arc(172 + fi * 18, 325 + (fi % 2) * 10, 15, 0, Math.PI * 2);
                ctx.fill();
            });
        }

        return c.toDataURL("image/png");
    });
}

const PHOTO_LIST = CONFIG.CUSTOM_PHOTOS.length > 0 ? CONFIG.CUSTOM_PHOTOS : generateArtworks();

/**
 * ============================================================================
 * HỆ THỐNG ÂM THANH TỰ ĐỘNG PHÁT & DỰ PHÒNG THÔNG MINH
 * ============================================================================
 */
class ChristmasMusicPlayer {
    constructor() {
        this.audioEl = document.getElementById("bg-music");
        this.isMutedByUser = false;
        this.isPlaying = false;
        this.useFallbackSynth = !CONFIG.MUSIC_SRC || CONFIG.MUSIC_SRC.trim() === "";

        this.ctx = null;
        this.timer = null;
        this.step = 0;

        const N = {
            C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23,
            G4: 392.00, A4: 440.00, B4: 493.88, C5: 523.25, D5: 587.33, R: 0
        };
        this.melody = [
            [N.E4, 1], [N.E4, 1], [N.E4, 2],
            [N.E4, 1], [N.E4, 1], [N.E4, 2],
            [N.E4, 1], [N.G4, 1], [N.C4, 1.5], [N.D4, 0.5], [N.E4, 4],
            [N.F4, 1], [N.F4, 1], [N.F4, 1.5], [N.F4, 0.5],
            [N.F4, 1], [N.E4, 1], [N.E4, 1], [N.E4, 0.5], [N.E4, 0.5],
            [N.E4, 1], [N.D4, 1], [N.D4, 1], [N.E4, 1], [N.D4, 2], [N.G4, 2],
            [N.E4, 1], [N.E4, 1], [N.E4, 2],
            [N.E4, 1], [N.E4, 1], [N.E4, 2],
            [N.E4, 1], [N.G4, 1], [N.C4, 1.5], [N.D4, 0.5], [N.E4, 4],
            [N.F4, 1], [N.F4, 1], [N.F4, 1.5], [N.F4, 0.5],
            [N.F4, 1], [N.E4, 1], [N.E4, 1], [N.E4, 0.5], [N.E4, 0.5],
            [N.G4, 1], [N.G4, 1], [N.F4, 1], [N.D4, 1], [N.C4, 4]
        ];

        if (!this.useFallbackSynth) {
            this.audioEl.src = CONFIG.MUSIC_SRC;
            this.audioEl.addEventListener("error", () => {
                this.useFallbackSynth = true;
                if (!this.isMutedByUser) {
                    this.startFallbackSynth();
                }
            });
        }
    }

    setCustomLocalFile(fileUrl) {
        this.stopFallbackSynth();
        this.useFallbackSynth = false;
        this.isMutedByUser = false;
        this.audioEl.src = fileUrl;
        this.audioEl.load();
        this.tryAutoPlay();
    }

    tryAutoPlay() {
        if (this.isMutedByUser) return;

        if (!this.useFallbackSynth) {
            const playPromise = this.audioEl.play();
            if (playPromise !== undefined) {
                playPromise.then(() => {
                    this.isPlaying = true;
                    this.updateUI();
                }).catch(() => {
                    this.isPlaying = false;
                    this.updateUI();
                });
            }
        } else {
            this.startFallbackSynth();
        }
    }

    playNote(freq, duration) {
        if (!this.ctx || freq <= 0 || this.isMutedByUser) return;
        const now = this.ctx.currentTime;

        const osc = this.ctx.createOscillator();
        const oscHarmonic = this.ctx.createOscillator();
        const gain = this.ctx.createGain();

        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now);

        oscHarmonic.type = "triangle";
        oscHarmonic.frequency.setValueAtTime(freq * 2, now);

        const subGain = this.ctx.createGain();
        subGain.gain.setValueAtTime(0.03, now);

        gain.gain.setValueAtTime(0.001, now);
        gain.gain.exponentialRampToValueAtTime(0.14, now + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.0008, now + duration * 0.95);

        osc.connect(gain);
        oscHarmonic.connect(subGain);
        subGain.connect(gain);
        gain.connect(this.ctx.destination);

        osc.start(now);
        oscHarmonic.start(now);
        osc.stop(now + duration);
        oscHarmonic.stop(now + duration);
    }

    scheduleNext() {
        if (!this.isPlaying || !this.useFallbackSynth) return;
        const [freq, beats] = this.melody[this.step % this.melody.length];
        const beatDuration = 0.28;
        const durationSec = beats * beatDuration;

        this.playNote(freq, durationSec * 1.4);
        this.step++;

        this.timer = setTimeout(() => this.scheduleNext(), durationSec * 1000);
    }

    startFallbackSynth() {
        if (this.isMutedByUser) return;
        if (!this.ctx) {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            this.ctx = new AudioContext();
        }
        if (this.ctx.state === "suspended") {
            this.ctx.resume().catch(() => {});
        }
        if (this.ctx.state === "running" && !this.isPlaying) {
            this.isPlaying = true;
            this.updateUI();
            this.scheduleNext();
        }
    }

    stopFallbackSynth() {
        if (this.timer) {
            clearTimeout(this.timer);
            this.timer = null;
        }
    }

    toggle() {
        if (this.isPlaying && !this.isMutedByUser) {
            this.isMutedByUser = true;
            this.isPlaying = false;
            this.audioEl.pause();
            this.stopFallbackSynth();
        } else {
            this.isMutedByUser = false;
            this.tryAutoPlay();
        }
        this.updateUI();
    }

    updateUI() {
        const dot = document.getElementById("music-dot");
        const label = document.getElementById("music-label");
        if (!dot || !label) return;

        if (this.isPlaying && !this.isMutedByUser) {
            dot.classList.remove("bg-slate-400");
            dot.classList.add("bg-rose-400", "music-dot-playing");
            label.textContent = "Pause Music";
        } else {
            dot.classList.remove("bg-rose-400", "music-dot-playing");
            dot.classList.add("bg-rose-300");
            label.textContent = "Play Music";
        }
    }
}

const musicPlayer = new ChristmasMusicPlayer();

document.addEventListener("DOMContentLoaded", () => musicPlayer.tryAutoPlay());
window.addEventListener("load", () => musicPlayer.tryAutoPlay());

const unlockAudioEvents = ["pointerdown", "touchstart", "click", "keydown"];
function handleFirstInteraction(e) {
    if (e.target && e.target.closest("#btn-music")) return;

    if (!musicPlayer.isMutedByUser && !musicPlayer.isPlaying) {
        musicPlayer.tryAutoPlay();
    }
    if (musicPlayer.isPlaying) {
        unlockAudioEvents.forEach(evt => window.removeEventListener(evt, handleFirstInteraction, true));
    }
}
unlockAudioEvents.forEach(evt => window.addEventListener(evt, handleFirstInteraction, true));

document.getElementById("btn-music").addEventListener("click", (e) => {
    e.stopPropagation();
    musicPlayer.toggle();
});

const musicFilePicker = document.getElementById("music-file-picker");
document.getElementById("btn-pick-music").addEventListener("click", (e) => {
    e.stopPropagation();
    musicFilePicker.click();
});
musicFilePicker.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) {
        const objectUrl = URL.createObjectURL(file);
        musicPlayer.setCustomLocalFile(objectUrl);
    }
});

/**
 * ============================================================================
 * HỆ THỐNG HIỆU ỨNG CANVAS: SAO, TUYẾT RƠI, CÂY THÔNG HẠT 3D & ĐÀN BƯỚM
 * ============================================================================
 */
const canvas = document.getElementById("bg-canvas");
const ctx = canvas.getContext("2d");

let width = 0;
let height = 0;
let sceneMode = "PASSCODE"; // PASSCODE -> TREE -> DISPERSE -> HEART
let treeFormationProgress = 0;
let treeDisperseProgress = 0;

let bgStars = [];
let snowFlakes = [];
let treeParticles = [];
let butterflies = [];

function resizeCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    initBackgroundElements();
    if (sceneMode !== "PASSCODE") {
        buildChristmasTree();
    }
}

function initBackgroundElements() {
    const starCount = Math.floor((width * height) / 9500);
    bgStars = Array.from({ length: Math.min(180, Math.max(70, starCount)) }, () => ({
        x: Math.random() * width,
        y: Math.random() * height * 0.88,
        r: Math.random() * 1.6 + 0.4,
        alpha: Math.random() * 0.8 + 0.2,
        twinkleSpeed: Math.random() * 0.025 + 0.008,
        phase: Math.random() * Math.PI * 2
    }));

    const snowCount = Math.floor(width / 11);
    snowFlakes = Array.from({ length: Math.min(130, Math.max(55, snowCount)) }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: Math.random() * 2.8 + 1.2,
        speedY: Math.random() * 1.1 + 0.45,
        speedX: Math.random() * 0.6 - 0.3,
        wobble: Math.random() * Math.PI * 2,
        opacity: Math.random() * 0.65 + 0.3
    }));
}

function buildChristmasTree() {
    treeParticles = [];
    const centerX = width * 0.5;
    const treeHeight = Math.min(height * 0.60, 440);
    const maxRadius = Math.min(width * 0.32, treeHeight * 0.52);

    const foliageColors = ["#22c55e", "#4ade80", "#86efac", "#15803d", "#bbf7d0"];
    const ornamentColors = ["#fde047", "#f43f5e", "#38bdf8", "#f97316", "#e879f9", "#ffffff"];

    const totalTreeDots = 950;
    for (let i = 0; i < totalTreeDots; i++) {
        const progress = Math.pow(Math.random(), 0.88);
        const yOffset = progress * treeHeight;
        const tierWave = 1 + 0.14 * Math.sin(progress * Math.PI * 9);
        const radiusAtY = progress * maxRadius * tierWave * (0.25 + 0.75 * Math.sqrt(Math.random()));
        const angle = Math.random() * Math.PI * 2;

        const isOrnament = Math.random() < 0.24;
        const color = isOrnament
            ? ornamentColors[Math.floor(Math.random() * ornamentColors.length)]
            : foliageColors[Math.floor(Math.random() * foliageColors.length)];

        treeParticles.push({
            type: "tree",
            startX: centerX + (Math.random() - 0.5) * width * 1.1,
            startY: height * 0.45 + (Math.random() - 0.5) * height * 0.9,
            relY: -treeHeight + yOffset,
            radius: radiusAtY,
            angle: angle,
            spinSpeed: 0.008 + (1 - progress) * 0.004,
            size: isOrnament ? (Math.random() * 2.4 + 1.8) : (Math.random() * 1.8 + 1.0),
            color: color,
            isOrnament: isOrnament,
            twinklePhase: Math.random() * Math.PI * 2,
            vx: (Math.random() - 0.5) * 9,
            vy: (Math.random() - 0.7) * 9
        });
    }

    const starTopY = -treeHeight - 14;
    const starOuterR = 19;
    const starInnerR = 8;
    for (let s = 0; s < 85; s++) {
        const edgeIdx = s % 10;
        const a1 = (edgeIdx * Math.PI) / 5 - Math.PI / 2;
        const a2 = ((edgeIdx + 1) * Math.PI) / 5 - Math.PI / 2;
        const r1 = edgeIdx % 2 === 0 ? starOuterR : starInnerR;
        const r2 = (edgeIdx + 1) % 2 === 0 ? starOuterR : starInnerR;
        const t = Math.random();

        const sx = (1 - t) * Math.cos(a1) * r1 + t * Math.cos(a2) * r2;
        const sy = (1 - t) * Math.sin(a1) * r1 + t * Math.sin(a2) * r2;

        treeParticles.push({
            type: "star",
            startX: centerX + (Math.random() - 0.5) * 300,
            startY: height * 0.2 + (Math.random() - 0.5) * 300,
            fixedX: sx,
            fixedY: starTopY + sy,
            size: Math.random() * 2.2 + 1.4,
            color: s % 3 === 0 ? "#ffffff" : "#fef08a",
            twinklePhase: Math.random() * Math.PI * 2,
            vx: (Math.random() - 0.5) * 8,
            vy: -Math.random() * 7 - 2
        });
    }

    const giftBoxes = [
        { ox: -48, oy: -12, w: 32, h: 26, boxCol: "#f43f5e", ribbonCol: "#fde047" },
        { ox: -14, oy: -15, w: 36, h: 32, boxCol: "#38bdf8", ribbonCol: "#ffffff" },
        { ox: 26, oy: -11, w: 30, h: 24, boxCol: "#a855f7", ribbonCol: "#fde047" },
        { ox: 56, oy: -8, w: 24, h: 20, boxCol: "#fb923c", ribbonCol: "#ffffff" }
    ];

    giftBoxes.forEach(box => {
        for (let g = 0; g < 48; g++) {
            const gx = box.ox + (Math.random() - 0.5) * box.w;
            const gy = box.oy + (Math.random() - 0.5) * box.h;
            const isRibbon = Math.abs(gx - box.ox) < 3.5 || Math.abs(gy - box.oy) < 3.5;
            treeParticles.push({
                type: "gift",
                startX: centerX + (Math.random() - 0.5) * 400,
                startY: height * 0.8 + (Math.random() - 0.5) * 200,
                fixedX: gx,
                fixedY: gy,
                size: Math.random() * 1.9 + 1.2,
                color: isRibbon ? box.ribbonCol : box.boxCol,
                twinklePhase: Math.random() * Math.PI * 2,
                vx: (Math.random() - 0.5) * 7,
                vy: (Math.random() - 0.8) * 6
            });
        }
    });
}

function initButterflies() {
    const palettes = [
        ["#c084fc", "#e879f9", "#f5d0fe"],
        ["#38bdf8", "#7dd3fc", "#bae6fd"],
        ["#fbbf24", "#fb923c", "#fef08a"],
        ["#f472b6", "#fda4af", "#ffe4e6"],
        ["#34d399", "#6ee7b7", "#a7f3d0"]
    ];

    butterflies = Array.from({ length: 6 }, (_, i) => ({
        x: width * (0.22 + (i % 3) * 0.28) + (Math.random() - 0.5) * 80,
        y: height * (0.32 + Math.floor(i / 3) * 0.24) + (Math.random() - 0.5) * 60,
        vx: (Math.random() - 0.5) * 1.4,
        vy: (Math.random() - 0.5) * 1.1,
        scale: 0.72 + Math.random() * 0.35,
        flapPhase: Math.random() * Math.PI * 2,
        flapSpeed: 0.14 + Math.random() * 0.05,
        tilt: (Math.random() - 0.5) * 0.6,
        colors: palettes[i % palettes.length]
    }));
}

function drawParticleButterfly(b) {
    b.flapPhase += b.flapSpeed;
    const wingFlap = Math.abs(Math.cos(b.flapPhase)) * 0.75 + 0.25;

    b.x += b.vx + Math.sin(b.flapPhase * 0.25) * 0.45;
    b.y += b.vy + Math.cos(b.flapPhase * 0.2) * 0.35;

    const marginX = width * 0.14;
    const marginTop = height * 0.15;
    const marginBottom = height * 0.78;

    if (b.x < marginX) b.vx = Math.abs(b.vx);
    if (b.x > width - marginX) b.vx = -Math.abs(b.vx);
    if (b.y < marginTop) b.vy = Math.abs(b.vy);
    if (b.y > marginBottom) b.vy = -Math.abs(b.vy);

    const targetTilt = Math.atan2(b.vy, b.vx) + Math.PI / 2;
    b.tilt += (targetTilt - b.tilt) * 0.03;

    ctx.save();
    ctx.translate(b.x, b.y);
    ctx.rotate(b.tilt * 0.35);
    ctx.scale(b.scale, b.scale);

    const glow = ctx.createRadialGradient(0, 0, 2, 0, 0, 34);
    glow.addColorStop(0, b.colors[0] + "44");
    glow.addColorStop(1, "transparent");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, 0, 34, 0, Math.PI * 2);
    ctx.fill();

    const steps = 46;
    for (let i = 0; i < steps; i++) {
        const t = (i / steps) * Math.PI * 2;
        const r = Math.exp(Math.sin(t)) - 2 * Math.cos(4 * t) + Math.pow(Math.sin((2 * t - Math.PI) / 24), 5);
        const rawX = Math.sin(t) * r * 11;
        const rawY = -Math.cos(t) * r * 11;

        const wx = rawX * wingFlap;
        const wy = rawY;

        ctx.fillStyle = b.colors[i % b.colors.length];
        ctx.beginPath();
        ctx.arc(wx, wy, i % 3 === 0 ? 1.8 : 1.2, 0, Math.PI * 2);
        ctx.fill();
    }

    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.ellipse(0, 0, 1.8, 9, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = b.colors[2];
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, -8);
    ctx.quadraticCurveTo(-6, -16, -9, -15);
    ctx.moveTo(0, -8);
    ctx.quadraticCurveTo(6, -16, 9, -15);
    ctx.stroke();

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

    if (sceneMode === "TREE" || sceneMode === "DISPERSE") {
        const centerX = width * 0.5;
        const centerY = height * 0.55;
        const auraAlpha = sceneMode === "TREE"
            ? Math.min(0.28, treeFormationProgress * 0.28)
            : Math.max(0, 0.28 * (1 - treeDisperseProgress));

        if (auraAlpha > 0.01) {
            const aura = ctx.createRadialGradient(centerX, centerY, 10, centerX, centerY, Math.min(width, height) * 0.36);
            aura.addColorStop(0, `rgba(74, 222, 128, ${auraAlpha})`);
            aura.addColorStop(1, "rgba(74, 222, 128, 0)");
            ctx.fillStyle = aura;
            ctx.beginPath();
            ctx.arc(centerX, centerY, Math.min(width, height) * 0.36, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    if (sceneMode === "TREE" || sceneMode === "DISPERSE") {
        if (sceneMode === "TREE" && treeFormationProgress < 1) {
            treeFormationProgress = Math.min(1, treeFormationProgress + 0.018);
        }
        if (sceneMode === "DISPERSE") {
            treeDisperseProgress = Math.min(1, treeDisperseProgress + 0.025);
        }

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
                const perspective = 1 + z3d / 650;
                targetX = centerX + x3d * perspective;
                targetY = treeBottomY + p.relY * perspective;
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

            const blink = p.isOrnament || p.type === "star"
                ? (0.65 + 0.35 * Math.sin(p.twinklePhase))
                : 0.9;

            ctx.globalAlpha = alpha * blink;
            ctx.fillStyle = p.color;
            ctx.beginPath();
            ctx.arc(drawX, drawY, p.size, 0, Math.PI * 2);
            ctx.fill();

            if ((p.type === "star" || p.isOrnament) && treeFormationProgress > 0.7) {
                ctx.globalAlpha = alpha * 0.25 * blink;
                ctx.beginPath();
                ctx.arc(drawX, drawY, p.size * 2.6, 0, Math.PI * 2);
                ctx.fill();
            }
        }
        ctx.globalAlpha = 1;
    }

    if ((sceneMode === "TREE" && treeFormationProgress > 0.65) || sceneMode === "HEART") {
        for (const b of butterflies) {
            drawParticleButterfly(b);
        }
    }

    for (const f of snowFlakes) {
        f.wobble += 0.02;
        f.y += f.speedY;
        f.x += f.speedX + Math.sin(f.wobble) * 0.35;

        if (f.y > height) {
            f.y = -6;
            f.x = Math.random() * width;
        }
        if (f.x > width) f.x = 0;
        if (f.x < 0) f.x = width;

        ctx.fillStyle = `rgba(255, 255, 255, ${f.opacity})`;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
    }

    requestAnimationFrame(animate);
}

/**
 * ============================================================================
 * LUỒNG CHUYỂN ĐỔI GIỮA 4 MÀN HÌNH TƯƠNG TÁC
 * ============================================================================
 */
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
        if (state === "success") {
            dot.classList.add("bg-emerald-400", "border-emerald-400", "scale-110", "shadow-[0_0_10px_#34d399]");
        } else if (state === "error") {
            dot.classList.add("bg-rose-500", "border-rose-500");
        } else if (idx < currentPin.length) {
            dot.classList.add("bg-white", "border-white", "scale-110");
        } else {
            dot.classList.add("border-white/50", "bg-transparent");
        }
    });
}

function handleKeyPress(digit) {
    if (isCheckingPin || currentPin.length >= 4) return;

    musicPlayer.tryAutoPlay();

    currentPin += digit;
    updatePinDots("normal");

    if (currentPin.length === 4) {
        isCheckingPin = true;
        if (currentPin === CONFIG.PASSCODE) {
            updatePinDots("success");
            setTimeout(() => {
                transitionToTree();
            }, 420);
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

document.querySelectorAll("[data-key]").forEach(btn => {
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
        if (e.key === "Backspace") {
            currentPin = currentPin.slice(0, -1);
            updatePinDots("normal");
        }
    } else if (!lightboxModal.classList.contains("pointer-events-none")) {
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowLeft") navigateLightbox(-1);
        if (e.key === "ArrowRight") navigateLightbox(1);
    }
});


function transitionToTree() {
    screenPasscode.classList.add(
        "opacity-0",
        "scale-90",
        "pointer-events-none"
    );

    buildChristmasTree();
    initButterflies();

    treeFormationProgress = 0;
    sceneMode = "TREE";

    setTimeout(() => {
        screenPasscode.style.display = "none";

        // HIỂN THỊ MÀN HÌNH CÂY THÔNG VÀ CHO PHÉP TƯƠNG TÁC
        screenTree.classList.remove(
            "opacity-0",
            "pointer-events-none"
        );

        // Cho phép bấm vào cây thông
        treeHitbox.classList.remove("pointer-events-none");
    }, 500);
}


treeHitbox.addEventListener("click", () => {
    if (sceneMode !== "TREE") return;
    sceneMode = "DISPERSE";
    treeDisperseProgress = 0;
    treeHitbox.classList.add("pointer-events-none");
    screenTree.classList.add("opacity-0");

    setTimeout(() => {
        openGreetingCard();
    }, 550);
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
            typewriterTextEl.textContent += text.charAt(charIndex);
            charIndex++;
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
    buildHeartPhotoCollage();

    setTimeout(() => {
        screenHeart.classList.remove("opacity-0", "pointer-events-none");
    }, 350);
});

/**
 * ============================================================================
 * XÂY DỰNG KHUNG ẢNH GHÉP HÌNH TRÁI TIM (LƯỚI 9x8 VỚI Ô LỚN 3x3 Ở TRUNG TÂM)
 * ============================================================================
 */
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

                const imgIdx = 0;
                const img = document.createElement("img");
                img.src = PHOTO_LIST[imgIdx];
                img.alt = "Ảnh kỷ niệm trung tâm";
                img.onerror = () => { img.src = PHOTO_LIST[0]; };

                centerTile.appendChild(img);
                centerTile.addEventListener("click", () => openLightbox(imgIdx));
                heartGrid.appendChild(centerTile);
            } else if (cell === "1") {
                photoCounter++;
                const imgIdx = photoCounter % PHOTO_LIST.length;

                const tile = document.createElement("div");
                tile.className = "heart-tile";
                tile.style.gridColumn = `${c + 1}`;
                tile.style.gridRow = `${r + 1}`;
                tile.style.opacity = "0";
                tile.style.transform = "scale(0.6)";

                const img = document.createElement("img");
                img.src = PHOTO_LIST[imgIdx];
                img.alt = `Ảnh kỷ niệm ${photoCounter}`;
                img.onerror = () => { img.src = PHOTO_LIST[0]; };

                tile.appendChild(img);
                tile.addEventListener("click", () => openLightbox(imgIdx));
                heartGrid.appendChild(tile);

                setTimeout(() => {
                    tile.style.opacity = "1";
                    tile.style.transform = "scale(1)";
                }, 40 * photoCounter);
            }
        }
    }
}

/**
 * ============================================================================
 * TRÌNH XEM ẢNH PHÓNG TO (LIGHTBOX MODAL)
 * ============================================================================
 */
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
document.getElementById("lightbox-prev").addEventListener("click", (e) => {
    e.stopPropagation();
    navigateLightbox(-1);
});
document.getElementById("lightbox-next").addEventListener("click", (e) => {
    e.stopPropagation();
    navigateLightbox(1);
});
lightboxModal.addEventListener("click", (e) => {
    if (e.target === lightboxModal) closeLightbox();
});

window.addEventListener("resize", resizeCanvas);
window.onload = function () {
    resizeCanvas();
    animate();
};
