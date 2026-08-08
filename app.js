/* ==========================================================================
   CCC 노대영 선교사 소개 & 기도편지 웹사이트 - JavaScript Application Core
   ========================================================================== */

// --- Default Data Initialization ---
const DEFAULT_PRAYER_LETTERS = [
  {
    id: "prayer-2026-08",
    title: "[2026년 8월] \"얼음의 도시에도 꽃피는 봄날은 온다\"",
    category: "동아시아",
    date: "2026-08-08",
    img: "assets/images/8월기도편지가족사진.jpg",
    content: "2020년 1월 코로나19 이후 약 6년 만에 저희 가정이 동아시아 H도시를 방문하였습니다. 필리핀 바기오의 다음 선교를 준비하는 과정 속에서 첫 선교지를 찾으며 지나온 선교 여정 속에 주신 은혜를 기억하고 하나님 나라의 새로운 소망과 능력을 공급받는 시간이었습니다.",
    link: "https://gloryhaim0825.github.io/prayer-letter-2026-8/",
    points: [
      "동아시아 H도시 방문 중 만난 성도들과 제자들이 믿음의 싸움에서 승리하도록",
      "필리핀 바기오 선교 사역지 준비와 이주 과정 속에 주님의 인도하심이 있도록",
      "노대영·신영화 (하임, 하린) 선교사 가정의 영육 간 강건함과 100명의 기도 동역자 연결을 위해"
    ],
    prayCount: 168
  },
  {
    id: "prayer-2026-06",
    title: "[바기오 파송] 2026년 6월 필리핀 바기오 CCC 선교사 파송 소식",
    category: "필리핀 바기오",
    date: "2026-06-25",
    img: "assets/images/6월25일CCC선교사파송식.jpg",
    content: "할렐루야! 하나님의 크신 은혜 가운데 2026년 6월 25일, 필리핀 바기오 선교사로 파송받게 되었습니다. IGSL에서의 모든 학업 과정을 무사히 마치고 바기오 캠퍼스의 수많은 청년들과 현지 대학생들을 향해 선교의 첫 발을 내딛습니다. 'WIN BAGUIO TODAY, WIN THE WORLD TOMORROW'의 비전을 품고 바기오 땅에 하나님 나라의 복음과 주님의 제자들이 일어서도록 기도해 주세요.",
    points: [
      "필리핀 바기오 현지 적응과 캠퍼스 문이 열리도록",
      "노대영·신영화 선교사 가정의 성령 충만과 영육 강건함을 위해",
      "함께 동역할 100명의 영적 기도 동역자와 후원 연결을 위해"
    ],
    prayCount: 142
  },
  {
    id: "prayer-2026-03-naver",
    title: "[2026.03] 2026년 3월 CCC 선교 기도편지 소식 (네이버 블로그)",
    category: "네이버 블로그",
    date: "2026-03-15",
    img: "assets/images/개인전도1.jpg",
    content: "2026년 3월 노대영·신영화 선교사의 사역 이야기와 바기오 사역 비전, 기도제목이 담긴 네이버 블로그 기도편지 소식입니다.\n\n\"WIN BAGUIO TODAY, WIN THE WORLD TOMORROW\"",
    link: "https://m.blog.naver.com/jamsh15/224232410401",
    points: [
      "필리핀 바기오 캠퍼스 복음화와 대학생 순모임 개척을 위하여",
      "노대영 · 신영화 선교사 가정의 영육 간 강건함과 성령 충만을 위하여",
      "바기오 현지 적응과 필요한 선교 기도·재정 동역의 구좌들이 채워지도록"
    ],
    prayCount: 89
  },
  {
    id: "prayer-2026-06-igsl",
    title: "[학업 은혜] IGSL 변혁적 리더십 석사(MATL) 졸업 소식",
    category: "가족/건강",
    date: "2026-06-06",
    img: "assets/images/IGSL졸업사진(06월06일).jpg",
    content: "2023년부터 진행해 온 IGSL(International Graduate School of Leadership)에서의 MATL(변혁적 리더십 석사)과정을 2026년 6월 6일 은혜 가운데 졸업하였습니다. 학업 과정 동안 신실하게 인도해 주신 하나님께 감사드리며, 이 훈련이 바기오 선교 현장에서 영적 리더들을 재정립하고 세우는 귀한 자산이 되도록 기도 부탁드립니다.",
    points: [
      "학업을 통해 배운 리더십 지혜가 현장 사역에 성령으로 임하도록",
      "가족 모두의 새로운 계절 속 건강과 평안을 위해",
      "바기오 이주 및 거처 마련 과정이 순탄하도록"
    ],
    prayCount: 98
  }
];

const GALLERY_PHOTOS = [
  { img: "assets/images/필리핀선교사가족카드.jpg", title: "필리핀 노대영, 신영화, 하임, 하린 선교사 가족", tag: "가족", desc: "필리핀 바기오 사역으로 파송받은 선교사 4인 가족" },
  { img: "assets/images/8월기도편지가족사진.jpg", title: "2026년 8월 동아시아 방문 (가족)", tag: "가족", desc: "동아시아 H도시를 방문한 노대영·신영화 (하임, 하린) 선교사 가정" },
  { img: "assets/images/6월25일CCC선교사파송식.jpg", title: "6월 25일 CCC 선교사 파송식", tag: "파송식/졸업", desc: "바기오 선교사로 정식 파송받는 거룩한 성회" },
  { img: "assets/images/IGSL졸업사진(06월06일).jpg", title: "IGSL 석사 졸업식 (6월 6일)", tag: "파송식/졸업", desc: "변혁적 리더십 석사(MATL) 과정을 마치며" },
  { img: "assets/images/가족사진.jpg", title: "선교사 가족 사진", tag: "가족", desc: "하나님의 기쁨이 되는 노대영 선교사 가족" },
  { img: "assets/images/선교사가족사진.jpg", title: "바기오 파송 선교사 가족", tag: "가족", desc: "기쁨으로 사역지로 향하는 선교사 가정" },
  { img: "assets/images/노대영.신영화 부부.jpg", title: "노대영 · 신영화 동역 부부", tag: "가족", desc: "주님 손잡고 함께 걷는 사역 동역자" },
  { img: "assets/images/부부사진.jpg", title: "동행의 은혜 (부부 모습)", tag: "가족", desc: "바기오 땅을 품는 사랑의 동역" },
  { img: "assets/images/개인전도1.jpg", title: "캠퍼스 개인전도 현장 I", tag: "전도", desc: "청년에게 복음의 4영리를 전하는 순간" },
  { img: "assets/images/개인전도2.jpg", title: "캠퍼스 개인전도 현장 II", tag: "전도", desc: "마음을 열고 예수 그리스도를 수용하는 이들" },
  { img: "assets/images/개인전도3.jpg", title: "개인전도 및 관계 맺기", tag: "전도", desc: "삶의 현장에서 만나는 청년 복음화" },
  { img: "assets/images/그룹전도.jpg", title: "그룹 전도 및 순모임", tag: "전도", desc: "함께 모여 하나님 말씀을 배우는 청년들" },
  { img: "assets/images/아이스크림전도.jpg", title: "아이스크림 관계 전도", tag: "전도", desc: "친근한 다가감으로 마음의 문을 여는 캠퍼스 사역" },
  { img: "assets/images/리더십 훈련.jpg", title: "CCC 리더십 훈련 세션", tag: "훈련", desc: "세상을 변화시킬 영적 리더 육성" },
  { img: "assets/images/코칭훈련.jpg", title: "간사 & 순장 코칭 훈련", tag: "훈련", desc: "영적 소통과 맞춤형 지도 코칭 세미나" },
  { img: "assets/images/세계 기도의 날.jpg", title: "세계 기도의 날 연합 모임", tag: "훈련", desc: "열방과 세계 선교를 위해 손 모으는 순간" },
  { img: "assets/images/바기오1.jpg", title: "필리핀 바기오 현지 전경", tag: "파송식/졸업", desc: "하나님께서 준비하신 소망의 바기오 땅" }
];

// --- State Variables ---
let prayerLetters = [];
let currentShareLetter = null;

// --- DOM Content Loaded ---
document.addEventListener("DOMContentLoaded", () => {
  loadPrayerLetters();
  renderPrayerLetters(prayerLetters);
  renderGallery(GALLERY_PHOTOS);
});

// --- LocalStorage Logic ---
function loadPrayerLetters() {
  const stored = localStorage.getItem("daeyong_noh_prayer_letters");
  if (stored) {
    try {
      let loaded = JSON.parse(stored);
      // Clean up deleted items
      loaded = loaded.filter(p => p.date !== "2021-12-10" && p.id !== "prayer-2021-eastasia");
      
      // Ensure prayer-2026-08 is updated
      const augIndex = loaded.findIndex(p => p.id === "prayer-2026-08");
      if (augIndex === -1) {
        loaded.unshift(DEFAULT_PRAYER_LETTERS[0]);
      } else {
        loaded[augIndex] = DEFAULT_PRAYER_LETTERS[0];
      }

      // Ensure prayer-2026-03-naver is present
      const marIndex = loaded.findIndex(p => p.id === "prayer-2026-03-naver");
      if (marIndex === -1) {
        loaded.splice(2, 0, DEFAULT_PRAYER_LETTERS[2]);
      }

      prayerLetters = loaded;
      savePrayerLettersToStorage();
    } catch (e) {
      prayerLetters = DEFAULT_PRAYER_LETTERS;
    }
  } else {
    prayerLetters = DEFAULT_PRAYER_LETTERS;
    savePrayerLettersToStorage();
  }
}

function savePrayerLettersToStorage() {
  localStorage.setItem("daeyong_noh_prayer_letters", JSON.stringify(prayerLetters));
}

// --- Render Prayer Letters ---
function renderPrayerLetters(list) {
  const container = document.getElementById("prayer-cards-container");
  container.innerHTML = "";

  if (list.length === 0) {
    container.innerHTML = `
      <div style="grid-column:1/-1; text-align:center; padding:3rem; color:var(--text-muted);">
        <i class="fa-solid fa-folder-open" style="font-size:2.5rem; margin-bottom:1rem;"></i>
        <p>검색 조건에 해당되는 기도편지가 없습니다.</p>
      </div>
    `;
    return;
  }

  list.forEach((item) => {
    const card = document.createElement("div");
    card.className = "prayer-card";

    let pointsHTML = "";
    if (item.points && item.points.length > 0) {
      pointsHTML = `
        <div class="prayer-points-box">
          <div class="prayer-points-title"><i class="fa-solid fa-hands-praying"></i> 기도 제목</div>
          ${item.points.map(p => `<div class="prayer-point-item"><i class="fa-solid fa-check text-accent" style="font-size:0.8rem; margin-top:3px;"></i> <span>${escapeHTML(p)}</span></div>`).join("")}
        </div>
      `;
    }

    let linkBtnHTML = "";
    if (item.link) {
      const isNaver = item.link.includes("naver.com");
      const btnText = isNaver ? "네이버 블로그 기도편지 전체 읽기" : "기도편지 전문 읽기 (웹 페이지)";
      const btnBg = isNaver ? "background:linear-gradient(135deg, #03cf5d 0%, #02b350 100%); color:white;" : "background:linear-gradient(135deg, var(--secondary) 0%, var(--primary) 100%); color:white;";

      linkBtnHTML = `
        <a href="${item.link}" target="_blank" class="btn btn-primary" style="margin-top:1rem; width:100%; font-size:0.92rem; padding:10px 16px; border-radius:12px; ${btnBg}">
          <i class="${isNaver ? 'fa-solid fa-square-arrow-up-right' : 'fa-solid fa-book-open'}"></i> ${btnText} <i class="fa-solid fa-arrow-up-right-from-square" style="font-size:0.8rem; margin-left:4px;"></i>
        </a>
      `;
    }

    card.innerHTML = `
      <div class="prayer-card-img-box">
        <img src="${item.img}" alt="${escapeHTML(item.title)}" class="prayer-card-img">
        <span class="prayer-category-badge">${escapeHTML(item.category)}</span>
      </div>
      <div class="prayer-card-body">
        <div class="prayer-date"><i class="fa-regular fa-calendar"></i> ${item.date}</div>
        <h3 class="prayer-title">${escapeHTML(item.title)}</h3>
        <p class="prayer-excerpt">${escapeHTML(item.content)}</p>
        ${pointsHTML}
        ${linkBtnHTML}
        <div class="prayer-card-footer" style="margin-top:1rem;">
          <button class="pray-count-btn" onclick="incrementPrayCount('${item.id}', this)">
            <i class="fa-solid fa-heart"></i> 함께 기도 <span class="pray-num">${item.prayCount || 0}</span>
          </button>
          <button class="share-btn" onclick="openShareModal('${item.id}')">
            <i class="fa-solid fa-share-nodes"></i> 공유
          </button>
        </div>
      </div>
    `;

    container.appendChild(card);
  });
}

// --- Filtering & Search ---
function filterPrayers(category) {
  const buttons = document.querySelectorAll(".prayer-controls .filter-btn");
  buttons.forEach(btn => btn.classList.remove("active"));
  event.target.classList.add("active");

  if (category === "all") {
    renderPrayerLetters(prayerLetters);
  } else {
    const filtered = prayerLetters.filter(p => p.category === category || (category === "네이버 블로그" && p.link && p.link.includes("naver.com")));
    renderPrayerLetters(filtered);
  }
}

function searchPrayers() {
  const query = document.getElementById("prayer-search-input").value.toLowerCase().trim();
  if (!query) {
    renderPrayerLetters(prayerLetters);
    return;
  }
  const filtered = prayerLetters.filter(p => 
    p.title.toLowerCase().includes(query) || 
    p.content.toLowerCase().includes(query) ||
    p.category.toLowerCase().includes(query)
  );
  renderPrayerLetters(filtered);
}

// --- Pray Counter & Particle Effect ---
function incrementPrayCount(id, btnElement) {
  const item = prayerLetters.find(p => p.id === id);
  if (item) {
    item.prayCount = (item.prayCount || 0) + 1;
    savePrayerLettersToStorage();

    const numSpan = btnElement.querySelector(".pray-num");
    if (numSpan) numSpan.textContent = item.prayCount;

    // Floating heart particle animation
    createFloatingHeart(btnElement);
    showToast("기도 동역에 감사드립니다! (기도 카운트 반영)");
  }
}

function createFloatingHeart(target) {
  const heart = document.createElement("div");
  heart.className = "floating-heart";
  heart.innerHTML = "❤️";
  
  const rect = target.getBoundingClientRect();
  heart.style.left = `${rect.left + rect.width/2 - 12}px`;
  heart.style.top = `${rect.top - 10}px`;

  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 1000);
}

// --- Share Modal Logic ---
function openShareModal(id) {
  const item = prayerLetters.find(p => p.id === id);
  if (!item) return;

  currentShareLetter = item;
  document.getElementById("share-title-text").textContent = item.title;

  const targetLink = item.link || window.location.href;

  const shareText = `[CCC 노대영 선교사 기도편지]\n\n제목: ${item.title}\n작성일: ${item.date}\n\n<기도제목>\n${item.points.map((p,i)=> `${i+1}. ${p}`).join("\n")}\n\n전체 소식 읽기 및 함께 기도하기:\n${targetLink}`;
  document.getElementById("share-text-area").value = shareText;

  document.getElementById("share-modal").classList.add("active");
}

function closeShareModal() {
  document.getElementById("share-modal").classList.remove("active");
}

function shareKakaoSim() {
  showToast("카카오톡 메시지 양식이 복사되었습니다. 원하시는 대화방에 붙여넣어주세요!");
  copyShareText();
}

function copyCurrentLink() {
  const linkToCopy = (currentShareLetter && currentShareLetter.link) ? currentShareLetter.link : window.location.href;
  navigator.clipboard.writeText(linkToCopy);
  showToast("기도편지 주소가 클립보드에 복사되었습니다.");
}

function copyShareText() {
  const text = document.getElementById("share-text-area").value;
  navigator.clipboard.writeText(text);
  showToast("기도편지 공유 문구가 클립보드에 복사되었습니다.");
}

// --- Gallery Rendering & Lightbox ---
function renderGallery(photos) {
  const container = document.getElementById("gallery-container");
  container.innerHTML = "";

  photos.forEach(item => {
    const el = document.createElement("div");
    el.className = "gallery-item";
    el.onclick = () => openLightbox(item.img, `${item.title} - ${item.desc}`);

    el.innerHTML = `
      <img src="${item.img}" alt="${escapeHTML(item.title)}" class="gallery-img">
      <div class="gallery-overlay">
        <div class="gallery-caption">${escapeHTML(item.title)}</div>
        <div class="gallery-tag"><i class="fa-solid fa-tag"></i> ${escapeHTML(item.tag)}</div>
      </div>
    `;
    container.appendChild(el);
  });
}

function filterGallery(tag) {
  const buttons = document.querySelectorAll(".gallery-filter .filter-btn");
  buttons.forEach(btn => btn.classList.remove("active"));
  event.target.classList.add("active");

  if (tag === "all") {
    renderGallery(GALLERY_PHOTOS);
  } else {
    const filtered = GALLERY_PHOTOS.filter(p => p.tag === tag);
    renderGallery(filtered);
  }
}

function openLightbox(imgUrl, caption) {
  document.getElementById("lightbox-img").src = imgUrl;
  document.getElementById("lightbox-caption").textContent = caption;
  document.getElementById("lightbox-modal").classList.add("active");
}

function closeLightbox() {
  document.getElementById("lightbox-modal").classList.remove("active");
}

// --- Bank Account Copy ---
function copyBankAccount(num) {
  navigator.clipboard.writeText(num);
  showToast(`우리은행 ${num} 계좌번호가 복사되었습니다.`);
}

// --- Partner Form Submit ---
function submitPartnerForm(e) {
  e.preventDefault();
  const name = document.getElementById("partner-name").value;
  const type = document.getElementById("partner-type").value;

  showToast(`${name} 동역자님, ${type} 신청 및 메시지가 전달되었습니다. 귀한 동역에 깊이 감사드립니다!`);
  document.getElementById("partner-form").reset();
}

// --- Toast System ---
function showToast(msg) {
  const container = document.getElementById("toast-container");
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<i class="fa-solid fa-circle-check text-accent"></i> <span>${escapeHTML(msg)}</span>`;

  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transition = "opacity 0.5s ease";
    setTimeout(() => toast.remove(), 500);
  }, 3000);
}

// --- Utilities ---
function escapeHTML(str) {
  if (!str) return "";
  return str.replace(/[&<>'"]/g, 
    tag => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      "'": '&#39;',
      '"': '&quot;'
    }[tag] || tag)
  );
}

function toggleMobileMenu() {
  const nav = document.querySelector(".nav-links");
  if (nav.style.display === "flex") {
    nav.style.display = "none";
  } else {
    nav.style.display = "flex";
    nav.style.flexDirection = "column";
    nav.style.position = "absolute";
    nav.style.top = "76px";
    nav.style.left = "0";
    nav.style.width = "100%";
    nav.style.background = "white";
    nav.style.padding = "1rem 2rem";
    nav.style.boxShadow = "0 10px 20px rgba(0,0,0,0.1)";
  }
}
