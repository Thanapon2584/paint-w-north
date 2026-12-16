// ============================================================
//  ส่วนที่ต้องแก้: ข้อมูล และ "ที่ใส่รูป" อยู่ตรงนี้ทั้งหมด
// ============================================================
const CONFIG = {
  password: "1609",          // รหัส 4 หลัก
  names: "paint w/ north",
  startDate: "2026-09-16",   // ปี ค.ศ.-เดือน-วัน

  // ---------- รูปหน้าแรก (รูปที่แตะเพื่อใส่รหัส) ----------
  cover: "Screenshot_2026-12-15_223845.png",

  // ---------- รูปเดือนแรก ----------
  // ใส่ชื่อไฟล์รูปในเครื่องหมาย "" คั่นด้วยจุลภาค (,) เพิ่มหรือลบบรรทัดได้เลย
  photos: [
    "114999_0.jpg",
    "115000_0.jpg",
    "115001_0.jpg",
    "115002_0.jpg",
    "115003_0.jpg",
    "115004_0.jpg",
    "115005_0.jpg",
    "115006_0.jpg",
    "115007_0.jpg",
    "115008_0.jpg",
    "115019_0.jpg",
    "115020_0.jpg",
    "115021_0.jpg",
    "115022_0.jpg",
    "115023_0.jpg",
    "115024_0.jpg",
    "115025_0.jpg",
    "115026_0.jpg",
    "115027_0.jpg",
    "115028_0.jpg",
    "115029_0.jpg",
    "115030_0.jpg",
    "115031_0.jpg",
    "115008_0.jpg", 
    "115009_0.jpg",
    "115018_0.jpg",
    "115021_0.jpg",
    "115031_0.jpg",
    "115179_0.jpg",
    "115180_0.jpg",
    "115183_0.jpg",
    "115184_0.jpg",
    "115185_0.jpg",
    "115186_0.jpg",
    "115187_0.jpg",
    "115188_0.jpg",
    "115191_0.jpg",
    "115192_0.jpg",
    "115194_0.jpg",
    "115195_0.jpg",
    "115196_0.jpg",
    "115197_0.jpg",
    "115198_0.jpg", 
    "115199_0.jpg",
    "115200_0.jpg",
    "115201_0.jpg",
    "115202_0.jpg",
    "115203_0.jpg",
    "115204_0.jpg",
    "115205_0.jpg",
    "115206_0.jpg",
    "115207_0.jpg",
    "115208_0.jpg",
                                                                       

  ],
  quote: "1M บ้าบอไม่อยากจะเชื่่่อเลยว่าเค้า\nจะได้เธอมาเป็นแฟนกันจริงๆคิดว่าฝันอยู่ ถึงช่วงนั้นเป็นช่วงที่ดีมากๆเลยนะสำหรับเค้าไม่รู้สึกเค้ายังรู้สึกเหมือนฝันเค้าได้เธอมาเป็นแฟนเเล้วจริงๆใช่มะนิ\nละแฟนก็น่ารักซะด้วย",

  // ---------- รูปเดือนที่สอง ----------
  photos2: [
    "115042_0.jpg",
    "115043_0.jpg",
    "115044_0.jpg",
    "115045_0.jpg",
    "115052_0.jpg",
    "115053_0.jpg",
    "115054_0.jpg",
    "115055_0.jpg",
    "115056_0.jpg",
    "115057_0.jpg",
    "115058_0.jpg",
    "115059_0.jpg",
    "115060_0.jpg",
    "115061_0.jpg",
    "115062_0.jpg",
    "115063_0.jpg",
    "115064_0.jpg",
    "115063_0.jpg",
    "115064_0.jpg",
    "115069.jpg",
    "115070.jpg",
    "115071.jpg",
    "115072_0.jpg",
    "115073_0.jpg",
    "115074_0.jpg",
    "115075_0.jpg",
    "115076_0.jpg",
    "115077_0.jpg",
    "115078_0.jpg",
    "115079_0.jpg",
    "115080_0.jpg",
    "115081_0.jpg",
    "115048_0.jpg",
    "115233_0.jpg",
    "115235_0.jpg",
    "115236_0.jpg",
    "115237_0.jpg",
    "115238_0.jpg",
    "115239_0.jpg",
    "115240_0.jpg",
    "115241_0.jpg",
    "115242_0.jpg",
    "115245_0.jpg",
    "115246_0.jpg",
    "115247_0.jpg",
    "115248_0.jpg",
    "115249_0.jpg",
    "115250_0.jpg",
    "115251_0.jpg",
    "115252_0.jpg",
    "115253_0.jpg",
    "115254_0.jpg",
  ],
  quote2: "2M อย่างไวอ่ะ ช่วงนี้\nเราอาจจะทะเลาะกันบางไม่รู้เรียกว่าทะเลาะมั้ย เเต่ก็มีบ้า่งนะที่เค้านอยๆ\nเเต่ก็ยังดีมากๆเลยที่ยังอยู่ด้วยกันได้ทำอะไรหลายๆอย่างได้ปรับ\nได้แก้ได้เรียนรู้ได้พาเธอไปซ้อมดรัมได้เจอาม่าเเละครอบครัวเธอเค้าโคตรมีความสุขอ่ะ",

  // ---------- รูปเดือนที่สาม (หน้าจบ) ----------
  photos3: [
    "112467_0.jpg",
    "112468_0.jpg",
    "115086_0.jpg",
    "115087_0.jpg",
    "115088_0.jpg",
    "115089_0.jpg",
    "115090_0.jpg",
    "115091_0.jpg",
    "115092_0.jpg",
    "115093_0.jpg",
    "115094_0.jpg",
    "115095_0.jpg",
    "115096_0.jpg",
    "115099_0.jpg",
    "115100_0.jpg",
    "115101_0.jpg",
    "115102_0.jpg",
    "115103_0.jpg",
    "115104_0.jpg",
    "115105_0.jpg",
    "115106_0.jpg",
    "115107_0.jpg",
    "115108_0.jpg",
    "115109_0.jpg",
    "115110_0.jpg",
    "115111_0.jpg",
    "เดือนที่สอง/115048_0.jpg",
    "เดือนที่สอง/115233_0.jpg",
    "เดือนที่สอง/115235_0.jpg",
    "เดือนที่สอง/115236_0.jpg",
    "เดือนที่สอง/115237_0.jpg",
    "เดือนที่สอง/115238_0.jpg",
    "เดือนที่สอง/115239_0.jpg",
    "เดือนที่สอง/115240_0.jpg",
    "เดือนที่สอง/115241_0.jpg",
    "เดือนที่สอง/115242_0.jpg",
    "เดือนที่สอง/115245_0.jpg",
    "เดือนที่สอง/115246_0.jpg",
    "เดือนที่สอง/115247_0.jpg",
    "เดือนที่สอง/115248_0.jpg",
    "เดือนที่สอง/115249_0.jpg",
    "เดือนที่สอง/115250_0.jpg",
    "เดือนที่สอง/115251_0.jpg",
    "เดือนที่สอง/115252_0.jpg",
    "เดือนที่สอง/115253_0.jpg",
    "เดือนที่สอง/115254_0.jpg",
    "เดือนที่สอง/115255_0.jpg",
    "เดือนที่สอง/115256_0.jpg",
    "เดือนที่สอง/115257_0.jpg",
    "เดือนที่สอง/115258_0.jpg",
    "เดือนที่สอง/115259_0.jpg",
    "เดือนที่สอง/115260_0.jpg",
    "เดือนที่สอง/115261_0.jpg",
    "เดือนที่สอง/115262_0.jpg",
    "เดือนที่สอง/115263_0.jpg",
    "เดือนที่สอง/115264_0.jpg",
    "เดือนที่สอง/115268_0.jpg",
    "เดือนที่สอง/115269_0.jpg",
    "เดือนที่สอง/115270_0.jpg",
    "เดือนที่สอง/115271_0.jpg",
    "เดือนที่สอง/115272_0.jpg",
    "เดือนที่สอง/115273_0.jpg",
    "เดือนที่สอง/115274_0.jpg",
    "เดือนที่สอง/115275_0.jpg",
    "เดือนที่สอง/115276_0.jpg",
    "เดือนที่สอง/115277_0.jpg"
  ],
  quote3: "3M เเล้วไวจริงไม่ได้้เตรียมอะไรเลยTT\nที่ผ่านๆมาเค้าอยากขอโทษเธอหลายๆอย่างเลยนะที่เค้าน้อยใจงี่เง่าบ้างที่ที่ไม่มีเหตุผล\nเค้าขอโทษนะคะเเต่ที่ผ่านมาเค้าอยากให้เธอรู็ว่าเค้ารักเธอมากๆเข้าพยายามเข้าใจพยายามปรับทุกอย่างเพื่อเธอนะคะ\nช่วงนี้หลายๆไม่ค่อยเป็นใจเลยเนอะเค้าไม่รู้เลยว่าเราจะอยู่ด้วยกันอีกนานเเค่ไหนเเต่เค้าอยากให้เธอรู้ว่า\nเค้ารักเธอมากๆนะคะรักที่สุดเเละรักมากขึ้นทุกวันเลยนะ",
  thanks: "ขอบคุณสำหรับทุกวันที่ผ่านมานะคะ\nขอให้เราอยู่ด้วยกันนานๆนะคะ\nรักเธอมากๆเลยนะคะ",
};
// ============================================================

const $ = (id) => document.getElementById(id);
$("coverImg").src = CONFIG.cover;
let input = "";
let busy = false;

// เปลี่ยนหน้าแบบนุ่มๆ: หน้าเดิมจางออกก่อน แล้วหน้าใหม่ค่อยเลื่อนเข้ามา
// ท่าเข้า (how): "zoom" ขยายเข้า, "up" ลอยขึ้น, "next" เลื่อนจากขวา, "prev" เลื่อนจากซ้าย
const SCREENS = ["cover", "lock", "home", "month2", "month3"];
const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
let moving = false;

function show(id, how = "up") {
  const target = $(id);
  const current = SCREENS.map($).find((el) => !el.hidden);
  if (moving || current === target) return;

  const swap = () => {
    SCREENS.forEach((s) => ($(s).hidden = s !== id));
    window.scrollTo(0, 0);
    if (id === "month3") celebrate();
    if (calm.matches) return;
    target.dataset.in = how;
    target.addEventListener("animationend", () => delete target.dataset.in, { once: true });
  };

  if (!current || calm.matches) return swap();
  moving = true;
  current.classList.add("leaving");
  setTimeout(() => {
    current.classList.remove("leaving");
    swap();
    moving = false;
  }, 350);
}

function drawDots() {
  [...$("dots").children].forEach((dot, i) => dot.classList.toggle("on", i < input.length));
}

function reset() {
  input = "";
  busy = false;
  $("dots").classList.remove("wrong");
  $("message").textContent = "รหัส 4 หลัก";
  drawDots();
}

function press(key) {
  if (busy) return;
  if (key === "del") input = input.slice(0, -1);
  else if (input.length < 4) input += key;
  drawDots();
  if (input.length < 4) return;

  busy = true;
  setTimeout(() => {
    if (input === CONFIG.password) {
      reset();
      show("home");
    } else {
      $("dots").classList.add("wrong");
      $("message").textContent = "รหัสไม่ถูก ลองอีกครั้ง";
      setTimeout(reset, 900);
    }
  }, 250);
}

// สร้างจุดรหัสและแป้นตัวเลข
for (let i = 0; i < 4; i++) $("dots").append(document.createElement("span"));

["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "del"].forEach((key) => {
  const btn = document.createElement("button");
  btn.type = "button";
  if (key === "del") {
    btn.innerHTML = '<svg class="icon"><use href="#i-delete"/></svg>';
    btn.setAttribute("aria-label", "ลบ");
  } else {
    btn.textContent = key;
    if (key === "0") btn.className = "zero";
  }
  btn.addEventListener("click", () => press(key));
  $("keypad").append(btn);
});

// พิมพ์จากคีย์บอร์ดได้ด้วย
document.addEventListener("keydown", (e) => {
  if ($("lock").hidden) return;
  if (/^[0-9]$/.test(e.key)) press(e.key);
  if (e.key === "Backspace") press("del");
});

// ข้อมูลจอหลัก
const [y, m, d] = CONFIG.startDate.split("-").map(Number);
const start = new Date(y, m - 1, d);
const today = new Date();
today.setHours(0, 0, 0, 0);

$("names").textContent = CONFIG.names;
$("days").textContent = Math.round((today - start) / 86400000).toLocaleString("th-TH");
$("since").textContent = "ตั้งแต่ " + start.toLocaleDateString("th-TH", { dateStyle: "long" });
$("quote").textContent = CONFIG.quote;
$("quote2").textContent = CONFIG.quote2;

// กองรูปเต็มความกว้างจอ
const SHIFT_X = [0, 5, -4, 3, -5, 2, 4, -2, 1, -3, 5];   // ขยับซ้ายขวา (%)
const SHIFT_Y = [0, 45, 12, 34, -6, 54, 20];              // ขยับขึ้นลง (px)
const ANGLES = [-14, 10, -6, 13, -17, 8, -9, 15, -3];     // องศาที่เอียง
const piles = [];

function buildPile(pileId, photos, gap, spread) {
  $(pileId).replaceChildren();
  const cards = photos.map((file, i) => {
    const card = document.createElement("button");
    card.type = "button";
    card.className = "polaroid";
    card.style.setProperty("--i", i); // ลำดับการร่วงลงมา
    card.setAttribute("aria-label", "ดูรูปที่ " + (i + 1));
    card.innerHTML = '<span class="frame"><svg class="icon big"><use href="#i-image"/></svg></span>';

    const img = document.createElement("img");
    img.alt = "";
    img.onerror = () => img.remove();
    img.src = file;
    card.firstChild.append(img);

    // แตะรูปเพื่อดึงขึ้นมาบนสุด แตะอีกครั้งเพื่อวางกลับ
    card.addEventListener("click", () => {
      const open = !card.classList.contains("front");
      document.querySelectorAll(".polaroid.front").forEach((c) => c.classList.remove("front"));
      card.classList.toggle("front", open);
    });
    $(pileId).append(card);
    return card;
  });
  const old = piles.find((p) => p.pileId === pileId);
  if (old) old.cards = cards;
  else piles.push({ pileId, cards, gap, spread });
}

// จัดตำแหน่งตามความกว้างจอ: จอกว้างจะมีหลายแถวตั้งขึ้น
function layout() {
  const screenWidth = document.documentElement.clientWidth;
  const cols = Math.min(8, Math.max(3, Math.floor(screenWidth / 150)));
  const width = 112 / cols; // ความกว้างรูป (%)
  const size = (screenWidth * width) / 100; // ความกว้างรูป (px)

  piles.forEach(({ pileId, cards, gap, spread }) => {
    let lowest = 0;
    cards.forEach((card, i) => {
      const col = i % cols;
      const left = (col / (cols - 1)) * (100 - width) + SHIFT_X[i % SHIFT_X.length] * spread;
      const top = Math.max(0, Math.floor(i / cols) * size * gap + SHIFT_Y[i % SHIFT_Y.length] * spread);
      lowest = Math.max(lowest, top);
      card.style.width = width + "%";
      card.style.left = Math.min(101 - width, Math.max(-1, left)) + "%";
      card.style.top = top + "px";
      card.style.rotate = ANGLES[i % ANGLES.length] * spread + "deg";
      card.style.transformOrigin = col === 0 ? "left" : col === cols - 1 ? "right" : "center";
    });
    $(pileId).style.height = lowest + size * 1.3 + "px";
  });
}

// ตัวเลข: ระยะห่างแถว (เท่าของขนาดรูป), ความกระจาย
const MONTHS = [
  { key: "m1", pile: "pile", files: CONFIG.photos, gap: 0.85, spread: 1 },
  { key: "m2", pile: "pile2", files: CONFIG.photos2, gap: 1, spread: 1.3 },
  { key: "m3", pile: "pile3", files: CONFIG.photos3, gap: 0.8, spread: 1.5 }, // หน้าจบ: รูปเยอะและแน่นที่สุด
];
window.addEventListener("resize", layout);

// ===== เลือกรูปจากเครื่อง (เก็บไว้ในเบราว์เซอร์ ปิดแล้วเปิดใหม่รูปยังอยู่) =====
const dbPromise = new Promise((ok, fail) => {
  const req = indexedDB.open("anniversary", 1);
  req.onupgradeneeded = () => req.result.createObjectStore("photos");
  req.onsuccess = () => ok(req.result);
  req.onerror = () => fail(req.error);
});
dbPromise.catch(() => {});

async function dbRun(mode, action) {
  const db = await dbPromise;
  return new Promise((ok, fail) => {
    const req = action(db.transaction("photos", mode).objectStore("photos"));
    req.onsuccess = () => ok(req.result);
    req.onerror = () => fail(req.error);
  });
}

const loadSaved = (key) => dbRun("readonly", (s) => s.get(key)).then((v) => v || []).catch(() => []);
const saveSaved = (key, blobs) => dbRun("readwrite", (s) => s.put(blobs, key)).catch(() => {});

// ย่อรูปให้กว้างไม่เกิน 900px เว็บจะได้ไม่หนัก
async function shrink(file) {
  const bmp = await createImageBitmap(file);
  const scale = Math.min(1, 900 / Math.max(bmp.width, bmp.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(bmp.width * scale);
  canvas.height = Math.round(bmp.height * scale);
  canvas.getContext("2d").drawImage(bmp, 0, 0, canvas.width, canvas.height);
  return new Promise((ok) => canvas.toBlob(ok, "image/jpeg", 0.85));
}

function render(m) {
  (m.urls || []).forEach(URL.revokeObjectURL);
  m.urls = m.saved.map((blob) => URL.createObjectURL(blob));
  // ถ้าเลือกรูปไว้แล้ว ใช้รูปนั้น ถ้ายังไม่เลือก ใช้ชื่อไฟล์ใน CONFIG
  buildPile(m.pile, m.urls.length ? m.urls : m.files, m.gap, m.spread);
  layout();
  if (m.clearBtn) m.clearBtn.hidden = !m.saved.length;
}

function addTools(m) {
  const row = document.createElement("div");
  row.className = "tools";

  const input = document.createElement("input");
  input.type = "file";
  input.accept = "image/*";
  input.multiple = true;
  input.hidden = true;

  const pick = document.createElement("button");
  pick.type = "button";
  pick.className = "pill small";
  pick.innerHTML = '<svg class="icon"><use href="#i-image"/></svg> <span>เลือกรูปจากเครื่อง</span>';
  pick.addEventListener("click", () => input.click());

  const clear = document.createElement("button");
  clear.type = "button";
  clear.className = "pill small";
  clear.textContent = "ลบรูปที่เลือก";
  clear.hidden = true;
  m.clearBtn = clear;
  clear.addEventListener("click", async () => {
    m.saved = [];
    await saveSaved(m.key, []);
    render(m);
  });

  input.addEventListener("change", async () => {
    const files = [...input.files];
    if (!files.length) return;
    const text = pick.querySelector("span");
    pick.disabled = true;
    const added = [];
    for (let i = 0; i < files.length; i++) {
      text.textContent = `กำลังใส่รูป ${i + 1}/${files.length}`;
      try { added.push(await shrink(files[i])); } catch {}
    }
    m.saved = [...m.saved, ...added.filter(Boolean)];
    await saveSaved(m.key, m.saved);
    render(m);
    text.textContent = "เลือกรูปจากเครื่อง";
    pick.disabled = false;
    input.value = "";
  });

  row.append(pick, clear, input);
  $(m.pile).before(row);
}

MONTHS.forEach((m) => {
  m.saved = [];
  addTools(m);
  render(m);
  loadSaved(m.key).then((saved) => {
    if (!saved.length) return;
    m.saved = saved;
    render(m);
  });
});

$("nextBtn").addEventListener("click", () => show("month2", "next"));
$("prevBtn").addEventListener("click", () => show("home", "prev"));

$("photoBtn").addEventListener("click", () => show("lock", "zoom"));
$("backBtn").addEventListener("click", () => { reset(); show("cover", "zoom"); });
$("albumBtn").addEventListener("click", () => {
  const open = $("album").hidden;
  $("album").hidden = !open;
  $("albumBtn").setAttribute("aria-expanded", open);
  $("albumText").textContent = open ? "ปิดอัลบั้ม" : "รวมรูปเดือนแรก";
});

// ===== ของตกแต่ง =====
$("coverNames").textContent = CONFIG.names;

// หัวใจและประกายลอยขึ้นเป็นฉากหลัง
for (let i = 0; i < 18; i++) {
  const bit = document.createElement("span");
  bit.className = "drift c" + (i % 3);
  bit.innerHTML = `<svg class="icon fill"><use href="#${i % 4 === 3 ? "i-sparkle" : "i-heart"}"/></svg>`;
  bit.style.left = Math.random() * 96 + "vw";
  bit.style.width = bit.style.height = 12 + Math.random() * 20 + "px";
  bit.style.animationDuration = 10 + Math.random() * 10 + "s";
  bit.style.animationDelay = -Math.random() * 20 + "s";
  $("sky").append(bit);
}

// สายหัวใจ
document.querySelectorAll(".garland").forEach((g) => {
  for (let i = 0; i < 9; i++) {
    g.insertAdjacentHTML("beforeend", `<svg class="icon fill" style="--i:${i}"><use href="#i-heart"/></svg>`);
  }
});

// ธงราวหน้าเดือนที่สอง
// ธงราว: rows คือจำนวนสาย (หน้าจบมี 2 สาย)
function makeBunting(el, rows) {
  const colors = ["#d9577a", "#f0b840", "#8fd0cf"];
  let out = "";
  for (let r = 0; r < rows; r++) {
    const lift = r * 32;
    out += `<path d="M0 ${6 + lift} Q200 ${74 + lift} 400 ${6 + lift}" fill="none" stroke="#2b2230" stroke-width="1.8"/>`;
    for (let k = 0; k < 9; k++) {
      const t = (k + 0.5) / 9;
      const x = 400 * t;
      const y = 6 + lift + 68 * t * (1 - t);
      out += `<path d="M${x - 15} ${y - 1}L${x + 15} ${y - 1}L${x} ${y + 30}z" fill="${colors[(k + r) % 3]}" stroke="#2b2230" stroke-width="1.6" stroke-linejoin="round"/>`;
    }
  }
  el.innerHTML = out;
}
makeBunting($("bunting"), 1);
makeBunting($("bunting3"), 2);

// ===== หน้าจบ: พลุ กระดาษสี และตัวเลขนับขึ้น =====
$("quote3").textContent = CONFIG.quote3;
$("thanks").textContent = CONFIG.thanks;

// ประกายหมุนรอบหัวใจ
for (let k = 0; k < 8; k++) {
  $("orbit").insertAdjacentHTML("beforeend",
    `<svg class="icon fill" style="--a:${k * 45}deg;color:${k % 2 ? "#e9a825" : "#d9577a"}"><use href="#i-sparkle"/></svg>`);
}

function burst(x, y) {
  const colors = ["#d9577a", "#e9a825", "#3d9a99", "#2b2230"];
  for (let i = 0; i < 18; i++) {
    const angle = (i / 18) * Math.PI * 2;
    const dist = 70 + Math.random() * 80;
    const pop = document.createElement("span");
    pop.className = "pop";
    pop.style.cssText = `left:${x}px;top:${y}px;color:${colors[i % 4]};--dx:${Math.cos(angle) * dist}px;--dy:${Math.sin(angle) * dist}px`;
    pop.innerHTML = `<svg class="icon fill"><use href="#${i % 3 ? "i-sparkle" : "i-heart"}"/></svg>`;
    $("fx").append(pop);
    setTimeout(() => pop.remove(), 1300);
  }
}

function confetti(count) {
  const colors = ["#d9577a", "#e9a825", "#3d9a99", "#2b2230"];
  for (let i = 0; i < count; i++) {
    const bit = document.createElement("span");
    bit.className = "bit";
    bit.style.cssText = `left:${Math.random() * 100}vw;background:${colors[i % 4]};--sway:${Math.random() * 120 - 60}px;animation-duration:${3 + Math.random() * 3}s;animation-delay:${Math.random() * 1.5}s`;
    $("fx").append(bit);
    setTimeout(() => bit.remove(), 7500);
  }
}

function celebrate() {
  const total = Math.round((today - start) / 86400000);
  const label = $("days3");
  if (calm.matches) {
    label.textContent = total.toLocaleString("th-TH");
    return;
  }
  const t0 = performance.now();
  (function tick(now) {
    const p = Math.min(1, (now - t0) / 1800);
    label.textContent = Math.round(total * (1 - (1 - p) ** 3)).toLocaleString("th-TH");
    if (p < 1) requestAnimationFrame(tick);
  })(t0);
  for (let b = 0; b < 6; b++) {
    setTimeout(() => burst(innerWidth * (0.15 + Math.random() * 0.7), innerHeight * (0.12 + Math.random() * 0.4)), 500 + b * 450);
  }
  confetti(70);
}

$("nextBtn2").addEventListener("click", () => show("month3", "next"));
$("prev3Btn").addEventListener("click", () => show("month2", "prev"));
$("boomBtn").addEventListener("click", celebrate);
$("restartBtn").addEventListener("click", () => { reset(); show("cover", "zoom"); });