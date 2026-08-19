/**
 * ISHKUN24 — Interactive Engine & Core Application
 * Features: Touch/Mouse Swipe Physics, Audio Synthesizer, Live Feed Filters,
 * Telegram/Instagram Live Post Generator, Daily Earnings Calculator.
 */

// ==========================================
// 1. DATASET: REALISTIC UZBEK DAILY JOBS
// ==========================================
const DAILY_JOBS = [
  {
    id: 1,
    title: "Gipsokarton va Malyar Ustasi",
    category: "qurilish",
    categoryName: "Qurilish & Usta",
    payment: "550 000",
    paymentNum: 550000,
    paymentType: "Kunning oxirida (Naqd)",
    location: "Toshkent sh., Yunusobod 14-mavze",
    time: "08:30 - 18:30",
    lunch: "Tushlik ta'minlanadi 🍲",
    workersNeeded: 2,
    employer: "Akrom Usta / Boshqaruvchi",
    phone: "+998 90 821 45 78",
    telegram: "https://t.me/Ishkun24",
    notes: "Kvartira ta'miri, asboblari bo'lsa yaxshi, tajribasi kamida 1 yil bo'lishi kerak.",
    isUrgent: true,
    bgImage: "linear-gradient(135deg, #1e3a8a, #0284c7)"
  },
  {
    id: 2,
    title: "Tezkor Motokuryer (Kunlik to'lov)",
    category: "yuk",
    categoryName: "Yuk & Kuryer",
    payment: "450 000",
    paymentNum: 450000,
    paymentType: "Kunning oxirida (Karta/Click)",
    location: "Toshkent sh., Chilonzor (Markaz bo'yicha)",
    time: "10:00 - 21:00",
    lunch: "Yo'lkira + Tushlik beriladi 🍔",
    workersNeeded: 4,
    employer: "Express Delivery Service",
    phone: "+998 97 732 11 99",
    telegram: "https://t.me/Ishkun24",
    notes: "Skuter yoki avtomobil bo'lsa ustama beriladi. Buyurtmalar qisqa masofalarda.",
    isUrgent: true,
    bgImage: "linear-gradient(135deg, #7c2d12, #ea580c)"
  },
  {
    id: 3,
    title: "Restoranga Banket Ofitsianti",
    category: "restoran",
    categoryName: "Restoran & Kafe",
    payment: "350 000",
    paymentNum: 350000,
    paymentType: "Kunning oxirida (Naqd + Choychaqa)",
    location: "Toshkent sh., Mirzo Ulug'bek tumani",
    time: "15:00 - 23:30",
    lunch: "Kechki issiq ovqat bor 🥩",
    workersNeeded: 6,
    employer: "Rayhon Grand Restoran",
    phone: "+998 93 512 88 44",
    telegram: "https://t.me/Ishkun24",
    notes: "Oq ko'ylak, qora shim. Muomala madaniyati yuqori bo'lgan yigit-qizlar.",
    isUrgent: false,
    bgImage: "linear-gradient(135deg, #4c1d95, #9333ea)"
  },
  {
    id: 4,
    title: "Omborga Yuk Tashuvchi (Gruzchik)",
    category: "yuk",
    categoryName: "Yuk & Kuryer",
    payment: "400 000",
    paymentNum: 400000,
    paymentType: "Kunning oxirida (Naqd)",
    location: "Toshkent sh., Sergeli sanoat zonasi",
    time: "09:00 - 18:00",
    lunch: "Tushlik ta'minlanadi 🍲",
    workersNeeded: 3,
    employer: "Lojistika Markazi",
    phone: "+998 99 444 55 66",
    telegram: "https://t.me/Ishkun24",
    notes: "Mebel qutilarini yuk mashinasidan tushirish va omborga joylash.",
    isUrgent: true,
    bgImage: "linear-gradient(135deg, #064e3b, #10b981)"
  },
  {
    id: 5,
    title: "Katta Hovli Bog'bon va Tozalash",
    category: "xizmat",
    categoryName: "Xizmat & Uy",
    payment: "380 000",
    paymentNum: 380000,
    paymentType: "Kunning oxirida (Naqd)",
    location: "Toshkent vil., Qibray tumani",
    time: "08:00 - 17:00",
    lunch: "Tushlik beriladi + yo'lkira 🍛",
    workersNeeded: 2,
    employer: "Xususiy xonadon",
    phone: "+998 90 999 12 34",
    telegram: "https://t.me/Ishkun24",
    notes: "Daraxtlarni butash, maysazor o'rish va hovli tozalash ishlari.",
    isUrgent: false,
    bgImage: "linear-gradient(135deg, #134e4a, #14b8a6)"
  },
  {
    id: 6,
    title: "Katta Ko'rgazmaga Promo & Registrator",
    category: "tadbir",
    categoryName: "Tadbir & Promo",
    payment: "300 000",
    paymentNum: 300000,
    paymentType: "Kunning oxirida (Karta)",
    location: "Toshkent sh., Shayxontohur (UzExpoCenter)",
    time: "09:30 - 17:30",
    lunch: "Kofe-breyk va tushlik ☕",
    workersNeeded: 5,
    employer: "Expo Management Group",
    phone: "+998 91 123 77 00",
    telegram: "https://t.me/Ishkun24",
    notes: "Mehmonlarni kutib olish, flayer tarqatish va planshetda ro'yxatdan o'tkazish.",
    isUrgent: false,
    bgImage: "linear-gradient(135deg, #831843, #f43f5e)"
  },
  {
    id: 7,
    title: "Kafel va Santexnika Ustasi (Tezkor)",
    category: "qurilish",
    categoryName: "Qurilish & Usta",
    payment: "700 000",
    paymentNum: 700000,
    paymentType: "Kunning oxirida (Naqd)",
    location: "Samarqand sh., Registon yaqinida",
    time: "09:00 - 19:00",
    lunch: "Tushlik ish beruvchidan 🍲",
    workersNeeded: 1,
    employer: "Samarqand Modern Stroy",
    phone: "+998 94 330 20 10",
    telegram: "https://t.me/Ishkun24",
    notes: "Hammom kafelini terish va quvurlarni ulash. Tajribali usta kerak.",
    isUrgent: true,
    bgImage: "linear-gradient(135deg, #1e3a8a, #3b82f6)"
  },
  {
    id: 8,
    title: "Avtomoykaga Tajribali Yuvuvchi",
    category: "xizmat",
    categoryName: "Xizmat & Uy",
    payment: "400 000",
    paymentNum: 400000,
    paymentType: "Kunning oxirida (50% foiz)",
    location: "Toshkent sh., Yakkasaroy tumani",
    time: "09:00 - 22:00",
    lunch: "Tushlik ta'minlanadi 🍲",
    workersNeeded: 3,
    employer: "Black Star Detailing",
    phone: "+998 90 777 88 99",
    telegram: "https://t.me/Ishkun24",
    notes: "Komyuterda ximchistka va sifatli kuzov yuvish. Mashinalar oqimi ko'p.",
    isUrgent: false,
    bgImage: "linear-gradient(135deg, #312e81, #6366f1)"
  }
];

// ==========================================
// 2. AUDIO SYNTHESIZER (Web Audio API)
// ==========================================
class SoundFX {
  constructor() {
    this.ctx = null;
    this.enabled = true;
  }

  init() {
    if (!this.ctx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        this.ctx = new AudioContext();
      }
    }
  }

  toggle() {
    this.enabled = !this.enabled;
    return this.enabled;
  }

  playPop() {
    if (!this.enabled) return;
    try {
      this.init();
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(880, this.ctx.currentTime + 0.08);
      gain.gain.setValueAtTime(0.15, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.08);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.08);
    } catch (e) {}
  }

  playSwipe() {
    if (!this.enabled) return;
    try {
      this.init();
      if (!this.ctx) return;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(320, this.ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(150, this.ctx.currentTime + 0.14);
      gain.gain.setValueAtTime(0.12, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, this.ctx.currentTime + 0.14);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start();
      osc.stop(this.ctx.currentTime + 0.14);
    } catch (e) {}
  }

  playSuccess() {
    if (!this.enabled) return;
    try {
      this.init();
      if (!this.ctx) return;
      const notes = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
      notes.forEach((freq, idx) => {
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, this.ctx.currentTime + idx * 0.06);
        gain.gain.setValueAtTime(0.1, this.ctx.currentTime + idx * 0.06);
        gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + idx * 0.06 + 0.2);
        osc.connect(gain);
        gain.connect(this.ctx.destination);
        osc.start(this.ctx.currentTime + idx * 0.06);
        osc.stop(this.ctx.currentTime + idx * 0.06 + 0.2);
      });
    } catch (e) {}
  }
}

const soundManager = new SoundFX();

// ==========================================
// 3. TOAST NOTIFICATION ENGINE
// ==========================================
function showToast(message, icon = "fa-solid fa-bolt") {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<i class="${icon}"></i> <span>${message}</span>`;
  container.appendChild(toast);

  soundManager.playPop();

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}

// ==========================================
// 4. SWIPE ARENA (TINDER/REELS TOUCH ENGINE)
// ==========================================
class SwipeDeck {
  constructor(containerId, jobs) {
    this.container = document.getElementById(containerId);
    this.emptyState = document.getElementById('deckEmptyState');
    this.jobs = [...jobs];
    this.filteredJobs = [...jobs];
    this.currentIndex = 0;
    this.cards = [];
    this.activeCard = null;
    this.isDragging = false;
    this.startX = 0;
    this.startY = 0;
    this.currentX = 0;
    this.currentY = 0;

    this.init();
  }

  init() {
    this.renderCards();
    this.attachControls();
  }

  filterCategory(category) {
    if (category === 'all') {
      this.filteredJobs = [...this.jobs];
    } else {
      this.filteredJobs = this.jobs.filter(j => j.category === category);
    }
    this.currentIndex = 0;
    this.renderCards();
  }

  renderCards() {
    // Clear current card elements
    const existingCards = this.container.querySelectorAll('.swipe-card');
    existingCards.forEach(c => c.remove());
    this.cards = [];

    const remainingJobs = this.filteredJobs.slice(this.currentIndex);

    if (remainingJobs.length === 0) {
      if (this.emptyState) this.emptyState.style.display = 'flex';
      return;
    } else {
      if (this.emptyState) this.emptyState.style.display = 'none';
    }

    // Render up to 3 stacked cards for performance & 3D look
    const stackLimit = Math.min(3, remainingJobs.length);
    for (let i = stackLimit - 1; i >= 0; i--) {
      const job = remainingJobs[i];
      const cardEl = this.createCardElement(job, i);
      this.container.appendChild(cardEl);
      this.cards.push(cardEl);
    }

    // Bind touch/drag to top card
    this.activeCard = this.cards[this.cards.length - 1];
    if (this.activeCard) {
      this.bindDragEvents(this.activeCard);
    }
  }

  createCardElement(job, stackIndex) {
    const card = document.createElement('div');
    card.className = 'swipe-card';
    card.dataset.jobId = job.id;

    // Stack visual properties
    const scale = 1 - stackIndex * 0.04;
    const translateY = stackIndex * 12;
    card.style.transform = `scale(${scale}) translateY(${translateY}px)`;
    card.style.zIndex = 10 - stackIndex;

    card.innerHTML = `
      <div class="swipe-stamp stamp-like">MA'QUL / ALOQA</div>
      <div class="swipe-stamp stamp-dislike">O'TKAZISH</div>

      <div class="card-hero-banner" style="background: ${job.bgImage};">
        <div class="card-top-tags">
          <span class="category-tag"><i class="fa-solid fa-tag"></i> ${job.categoryName}</span>
          <span class="verified-badge-mini"><i class="fa-solid fa-circle-check"></i> Ishonchli</span>
        </div>
        <div class="card-wage-pill">
          <span class="wage-amount">${job.payment}</span>
          <span class="wage-unit">so'm / kun</span>
        </div>
      </div>

      <div class="card-content-body">
        <div>
          <h3 class="card-job-title">${job.title}</h3>
          
          <div class="card-meta-list">
            <div class="meta-row">
              <i class="fa-solid fa-location-dot"></i>
              <span>${job.location}</span>
            </div>
            <div class="meta-row">
              <i class="fa-solid fa-clock"></i>
              <span>Ish vaqti: <strong>${job.time}</strong></span>
            </div>
            <div class="meta-row">
              <i class="fa-solid fa-hand-holding-dollar"></i>
              <span>To'lov: <strong>${job.paymentType}</strong></span>
            </div>
          </div>

          <div class="card-perks-row">
            <span class="perk-chip highlight"><i class="fa-solid fa-utensils"></i> ${job.lunch}</span>
            <span class="perk-chip"><i class="fa-solid fa-user-group"></i> ${job.workersNeeded} kishi kerak</span>
          </div>
        </div>

        <a href="https://t.me/Ishkun24" target="_blank" class="card-quick-tg-btn">
          <i class="fa-brands fa-telegram"></i> Telegram @Ishkun24 Orqali Bog'lanish
        </a>
      </div>
    `;

    return card;
  }

  bindDragEvents(card) {
    // Mouse events
    const onMouseDown = (e) => {
      if (e.target.closest('a') || e.target.closest('button')) return;
      this.isDragging = true;
      this.startX = e.clientX;
      this.startY = e.clientY;
      card.classList.add('is-dragging');
      document.addEventListener('mousemove', onMouseMove);
      document.addEventListener('mouseup', onMouseUp);
    };

    const onMouseMove = (e) => {
      if (!this.isDragging) return;
      this.currentX = e.clientX - this.startX;
      this.currentY = e.clientY - this.startY;
      this.updateCardTransform(card, this.currentX, this.currentY);
    };

    const onMouseUp = () => {
      if (!this.isDragging) return;
      this.isDragging = false;
      card.classList.remove('is-dragging');
      document.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseup', onMouseUp);
      this.handleSwipeEnd(card, this.currentX);
      this.currentX = 0;
      this.currentY = 0;
    };

    // Touch events for Mobile
    const onTouchStart = (e) => {
      if (e.target.closest('a') || e.target.closest('button')) return;
      this.isDragging = true;
      this.startX = e.touches[0].clientX;
      this.startY = e.touches[0].clientY;
      card.classList.add('is-dragging');
    };

    const onTouchMove = (e) => {
      if (!this.isDragging) return;
      this.currentX = e.touches[0].clientX - this.startX;
      this.currentY = e.touches[0].clientY - this.startY;
      this.updateCardTransform(card, this.currentX, this.currentY);
    };

    const onTouchEnd = () => {
      if (!this.isDragging) return;
      this.isDragging = false;
      card.classList.remove('is-dragging');
      this.handleSwipeEnd(card, this.currentX);
      this.currentX = 0;
      this.currentY = 0;
    };

    card.addEventListener('mousedown', onMouseDown);
    card.addEventListener('touchstart', onTouchStart, { passive: true });
    card.addEventListener('touchmove', onTouchMove, { passive: true });
    card.addEventListener('touchend', onTouchEnd);
  }

  updateCardTransform(card, deltaX, deltaY) {
    const rotate = deltaX * 0.08;
    card.style.transform = `translate(${deltaX}px, ${deltaY}px) rotate(${rotate}deg)`;

    const stampLike = card.querySelector('.stamp-like');
    const stampDislike = card.querySelector('.stamp-dislike');

    if (deltaX > 20) {
      const opacity = Math.min(1, (deltaX - 20) / 100);
      if (stampLike) stampLike.style.opacity = opacity;
      if (stampDislike) stampDislike.style.opacity = 0;
    } else if (deltaX < -20) {
      const opacity = Math.min(1, (-deltaX - 20) / 100);
      if (stampDislike) stampDislike.style.opacity = opacity;
      if (stampLike) stampLike.style.opacity = 0;
    } else {
      if (stampLike) stampLike.style.opacity = 0;
      if (stampDislike) stampDislike.style.opacity = 0;
    }
  }

  handleSwipeEnd(card, deltaX) {
    const threshold = 100;
    if (deltaX > threshold) {
      this.swipeAction('right', card);
    } else if (deltaX < -threshold) {
      this.swipeAction('left', card);
    } else {
      // Return to original center
      card.style.transform = `scale(1) translateY(0px)`;
      const stampLike = card.querySelector('.stamp-like');
      const stampDislike = card.querySelector('.stamp-dislike');
      if (stampLike) stampLike.style.opacity = 0;
      if (stampDislike) stampDislike.style.opacity = 0;
    }
  }

  swipeAction(direction, card) {
    if (!card) card = this.activeCard;
    if (!card) return;

    soundManager.playSwipe();

    const flyOutX = direction === 'right' ? window.innerWidth + 200 : -window.innerWidth - 200;
    const rotate = direction === 'right' ? 35 : -35;
    card.style.transition = 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.4s ease';
    card.style.transform = `translate(${flyOutX}px, 50px) rotate(${rotate}deg)`;
    card.style.opacity = '0';

    const currentJob = this.filteredJobs[this.currentIndex];

    if (direction === 'right') {
      soundManager.playSuccess();
      showToast(`Telegram @Ishkun24 orqali "${currentJob.title}" ga bog'lanish!`, "fa-brands fa-telegram");
      
      // Open modal details or Telegram
      setTimeout(() => {
        openJobModal(currentJob);
      }, 300);
    } else {
      showToast("Keyingi e'longa o'tildi", "fa-solid fa-arrow-right");
    }

    setTimeout(() => {
      this.currentIndex++;
      this.renderCards();
    }, 350);
  }

  attachControls() {
    const btnLeft = document.getElementById('btnSwipeLeft');
    const btnRight = document.getElementById('btnSwipeRight');
    const btnReload = document.getElementById('btnReloadCards');
    const btnRestart = document.getElementById('btnRestartCards');
    const btnDetails = document.getElementById('btnOpenDetails');

    if (btnLeft) {
      btnLeft.addEventListener('click', () => {
        if (this.activeCard) this.swipeAction('left', this.activeCard);
      });
    }

    if (btnRight) {
      btnRight.addEventListener('click', () => {
        if (this.activeCard) this.swipeAction('right', this.activeCard);
      });
    }

    if (btnReload) {
      btnReload.addEventListener('click', () => {
        soundManager.playPop();
        this.currentIndex = 0;
        this.renderCards();
        showToast("E'lonlar yangilandi!", "fa-solid fa-arrows-rotate");
      });
    }

    if (btnRestart) {
      btnRestart.addEventListener('click', () => {
        soundManager.playPop();
        this.currentIndex = 0;
        this.renderCards();
      });
    }

    if (btnDetails) {
      btnDetails.addEventListener('click', () => {
        const currentJob = this.filteredJobs[this.currentIndex];
        if (currentJob) {
          openJobModal(currentJob);
        }
      });
    }

    // Category Filter Pills
    const filterContainer = document.getElementById('swipeCategoryFilter');
    if (filterContainer) {
      const pills = filterContainer.querySelectorAll('.pill-btn');
      pills.forEach(pill => {
        pill.addEventListener('click', () => {
          pills.forEach(p => p.classList.remove('active'));
          pill.classList.add('active');
          soundManager.playPop();
          this.filterCategory(pill.dataset.category);
        });
      });
    }
  }
}

// ==========================================
// 5. LIVE JOBS FEED & FILTER ENGINE
// ==========================================
function renderJobsFeed(jobsToRender) {
  const container = document.getElementById('jobsGrid');
  if (!container) return;

  if (jobsToRender.length === 0) {
    container.innerHTML = `
      <div style="grid-column: 1 / -1; text-align: center; padding: 40px; background: var(--bg-card); border-radius: var(--radius-lg);">
        <i class="fa-solid fa-magnifying-glass" style="font-size: 2.5rem; color: var(--text-sub); margin-bottom: 12px;"></i>
        <h3 style="color: #fff; margin-bottom: 8px;">Kechirasiz, mos e'lon topilmadi</h3>
        <p style="color: var(--text-muted); margin-bottom: 16px;">Filtr parametrlarini o'zgartirib ko'ring yoki Telegram kanalimizni tekshiring.</p>
        <a href="https://t.me/Ishkun24" target="_blank" class="btn-primary" style="display: inline-flex;"><i class="fa-brands fa-telegram"></i> @Ishkun24 Kanalida Qidirish</a>
      </div>
    `;
    return;
  }

  container.innerHTML = jobsToRender.map(job => `
    <div class="job-card-feed" data-id="${job.id}">
      <div>
        <div class="job-feed-header">
          <div>
            <span class="category-tag" style="margin-bottom: 6px; display: inline-block;">${job.categoryName}</span>
            <h3 class="job-feed-title">${job.title}</h3>
          </div>
          <div class="job-feed-wage">${job.payment} <span style="font-size: 0.75rem; color: #94a3b8;">so'm/kun</span></div>
        </div>

        <div class="job-feed-meta">
          <div class="job-feed-meta-item">
            <i class="fa-solid fa-location-dot"></i>
            <span>${job.location}</span>
          </div>
          <div class="job-feed-meta-item">
            <i class="fa-solid fa-clock"></i>
            <span>${job.time} • ${job.paymentType}</span>
          </div>
          <div class="job-feed-meta-item">
            <i class="fa-solid fa-utensils"></i>
            <span style="color: #fbbf24;">${job.lunch}</span>
          </div>
        </div>
      </div>

      <div class="job-feed-footer">
        <button class="btn-feed-view" onclick="handleOpenModalById(${job.id})">
          <i class="fa-solid fa-circle-info"></i> Tafsilotlar
        </button>
        <a href="https://t.me/Ishkun24" target="_blank" class="btn-feed-tg">
          <i class="fa-brands fa-telegram"></i> Aloqaga Chiqish
        </a>
      </div>
    </div>
  `).join('');
}

function handleFeedFiltering() {
  const searchInput = document.getElementById('feedSearchInput');
  const regionSelect = document.getElementById('regionFilter');
  const priceSelect = document.getElementById('priceFilter');
  const lunchSelect = document.getElementById('lunchFilter');

  const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
  const selectedRegion = regionSelect ? regionSelect.value : 'all';
  const minPrice = priceSelect && priceSelect.value !== 'all' ? parseInt(priceSelect.value) : 0;
  const lunchReq = lunchSelect ? lunchSelect.value : 'all';

  const filtered = DAILY_JOBS.filter(job => {
    const matchesSearch = query === '' || 
      job.title.toLowerCase().includes(query) || 
      job.location.toLowerCase().includes(query) || 
      job.categoryName.toLowerCase().includes(query);

    const matchesRegion = selectedRegion === 'all' || job.location.includes(selectedRegion);
    const matchesPrice = job.paymentNum >= minPrice;
    const matchesLunch = lunchReq === 'all' || (lunchReq === 'yes' && job.lunch.includes('ta\'minlanadi') || job.lunch.includes('beriladi'));

    return matchesSearch && matchesRegion && matchesPrice && matchesLunch;
  });

  renderJobsFeed(filtered);
}

// Global modal opener helper
window.handleOpenModalById = function(id) {
  const job = DAILY_JOBS.find(j => j.id === id);
  if (job) {
    openJobModal(job);
  }
};

function openJobModal(job) {
  const modal = document.getElementById('jobDetailsModal');
  const body = document.getElementById('modalBody');
  if (!modal || !body) return;

  soundManager.playPop();

  body.innerHTML = `
    <div style="margin-bottom: 20px;">
      <span class="category-tag" style="margin-bottom: 10px; display: inline-block;">${job.categoryName}</span>
      <h2 style="font-size: 1.5rem; font-weight: 800; color: #fff; margin-bottom: 6px;">${job.title}</h2>
      <div style="font-size: 1.5rem; font-weight: 900; font-family: var(--font-mono); color: #38bdf8; margin-bottom: 16px;">
        ${job.payment} <span style="font-size: 0.9rem; color: #94a3b8;">so'm / kunlik</span>
      </div>
    </div>

    <div style="background: #0e1621; padding: 18px; border-radius: var(--radius-md); border: 1px solid var(--border-glass); display: flex; flex-direction: column; gap: 10px; margin-bottom: 20px; font-size: 0.9rem;">
      <div><i class="fa-solid fa-location-dot" style="color: #38bdf8; width: 20px;"></i> <strong>Manzil:</strong> ${job.location}</div>
      <div><i class="fa-solid fa-clock" style="color: #38bdf8; width: 20px;"></i> <strong>Ish vaqti:</strong> ${job.time}</div>
      <div><i class="fa-solid fa-hand-holding-dollar" style="color: #38bdf8; width: 20px;"></i> <strong>To'lov turi:</strong> ${job.paymentType}</div>
      <div><i class="fa-solid fa-utensils" style="color: #fbbf24; width: 20px;"></i> <strong>Tushlik:</strong> ${job.lunch}</div>
      <div><i class="fa-solid fa-user-check" style="color: #10b981; width: 20px;"></i> <strong>Ish beruvchi:</strong> ${job.employer}</div>
      <div><i class="fa-solid fa-file-lines" style="color: #94a3b8; width: 20px;"></i> <strong>Qo'shimcha:</strong> ${job.notes}</div>
    </div>

    <div style="display: flex; flex-direction: column; gap: 10px;">
      <a href="https://t.me/Ishkun24" target="_blank" class="btn-primary-action" style="text-align: center; text-decoration: none;">
        <i class="fa-brands fa-telegram"></i> Telegram @Ishkun24 Kanalida Bog'lanish
      </a>
      <a href="tel:${job.phone}" class="btn-secondary" style="justify-content: center; text-decoration: none;">
        <i class="fa-solid fa-phone"></i> To'g'ridan-to'g'ri Qo'ng'iroq Qilish (${job.phone})
      </a>
    </div>
  `;

  modal.classList.add('open');
}

function closeJobModal() {
  const modal = document.getElementById('jobDetailsModal');
  if (modal) modal.classList.remove('open');
}

// ==========================================
// 6. POST BUILDER & TELEGRAM LIVE PREVIEW
// ==========================================
function initPostJobBuilder() {
  const form = document.getElementById('postJobForm');
  const preview = document.getElementById('tgPreviewContent');
  const btnReset = document.getElementById('btnResetForm');
  const btnCopy = document.getElementById('btnCopyText');
  const btnInsta = document.getElementById('btnShareInsta');

  function updatePreview() {
    const title = document.getElementById('jobTitle').value.trim() || 'Gipsokarton Ustasi';
    const workers = document.getElementById('jobWorkers').value.trim() || '2';
    const payment = document.getElementById('jobPayment').value.trim() || '350 000 so\'m';
    const paymentType = document.getElementById('paymentType').value;
    const location = document.getElementById('jobLocation').value.trim() || 'Toshkent sh., Chilonzor';
    const time = document.getElementById('jobTime').value.trim() || '08:30 - 18:00';
    const lunch = document.getElementById('jobLunch').value;
    const phone = document.getElementById('jobPhone').value.trim() || '+998 90 123 45 67';
    const notes = document.getElementById('jobNotes').value.trim() || 'Halol, chaqqon va mas\'uliyatli bo\'lsin.';

    const formattedPost = 
`⚡️ <b>SHOSHILINCH KUNLIK ISH E'LONI</b>

🛠 <b>Kasb / Ish turi:</b> ${title}
👥 <b>Kerakli xodimlar:</b> ${workers} kishi
💰 <b>Kunlik to'lov:</b> ${payment}
💳 <b>To'lov tartibi:</b> ${paymentType}
📍 <b>Manzil / Mo'ljal:</b> ${location}
⏰ <b>Ish vaqti:</b> ${time}
🍲 <b>Tushlik:</b> ${lunch}
📝 <b>Qo'shimcha talablar:</b> ${notes}

📞 <b>Aloqa:</b> ${phone}
✈️ <b>Rasmiy kanal:</b> @Ishkun24
📸 <b>Instagram:</b> @ishkun24

#kunlikish #${title.replace(/\s+/g, '_')} #ishkun24`;

    if (preview) {
      preview.innerHTML = formattedPost.replace(/\n/g, '<br>');
    }

    return formattedPost;
  }

  if (form) {
    form.addEventListener('input', updatePreview);
    
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      soundManager.playSuccess();
      showToast("E'loningiz muvaffaqiyatli tayyorlandi!", "fa-solid fa-circle-check");
      
      const text = encodeURIComponent(updatePreview().replace(/<[^>]*>?/gm, ''));
      window.open(`https://t.me/Ishkun24`, '_blank');
    });
  }

  if (btnReset) {
    btnReset.addEventListener('click', () => {
      if (form) form.reset();
      updatePreview();
      soundManager.playPop();
      showToast("Forma tozalandi", "fa-solid fa-eraser");
    });
  }

  if (btnCopy) {
    btnCopy.addEventListener('click', () => {
      const rawText = updatePreview().replace(/<[^>]*>?/gm, '');
      navigator.clipboard.writeText(rawText).then(() => {
        soundManager.playSuccess();
        showToast("Telegram post matni nusxalandi! @Ishkun24 ga yuborishingiz mumkin.", "fa-solid fa-copy");
      });
    });
  }

  if (btnInsta) {
    btnInsta.addEventListener('click', () => {
      soundManager.playPop();
      showToast("Instagram Story uchun qisqa format tayyorlandi! @ishkun24", "fa-brands fa-instagram");
      window.open("https://www.instagram.com/ishkun24?igsh=NXp1MHM1cXhwYmp2", "_blank");
    });
  }

  // Initial preview render
  updatePreview();
}

// ==========================================
// 7. DAILY EARNINGS CALCULATOR
// ==========================================
function initCalculator() {
  const pillsContainer = document.getElementById('calcProfessionPills');
  const daysRange = document.getElementById('daysRange');
  const daysValue = document.getElementById('daysValue');
  const rateRange = document.getElementById('rateRange');
  const rateValue = document.getElementById('rateValue');
  const monthlyTotal = document.getElementById('calcMonthlyTotal');
  const weeklyTotal = document.getElementById('calcWeeklyTotal');

  function calculate() {
    const days = parseInt(daysRange.value);
    const rate = parseInt(rateRange.value);

    daysValue.textContent = `${days} kun`;
    rateValue.textContent = `${rate.toLocaleString('uz-UZ')} so'm`;

    const weekly = days * rate;
    const monthly = weekly * 4;

    monthlyTotal.textContent = `${monthly.toLocaleString('uz-UZ')} so'm`;
    weeklyTotal.textContent = `${weekly.toLocaleString('uz-UZ')} so'm`;
  }

  if (pillsContainer) {
    const pills = pillsContainer.querySelectorAll('.prof-pill');
    pills.forEach(pill => {
      pill.addEventListener('click', () => {
        pills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
        rateRange.value = pill.dataset.rate;
        soundManager.playPop();
        calculate();
      });
    });
  }

  if (daysRange) daysRange.addEventListener('input', calculate);
  if (rateRange) rateRange.addEventListener('input', calculate);

  calculate();
}

// ==========================================
// 8. SIMULATED LIVE NOTIFICATIONS
// ==========================================
function initLiveNotifications() {
  const alerts = [
    "🔥 Yunusobodda Santexnik ustasi kerak — 500,000 so'm/kun!",
    "⚡ @Ishkun24 kanaliga 3 ta yangi kunlik e'lon joylandi.",
    "📦 Chilonzorga 2 nafar kuryer qabul qilinmoqda — 450,000 so'm/kun.",
    "📸 Instagram @ishkun24 da yangi video e'lon chiqdi!"
  ];

  let alertIdx = 0;
  setInterval(() => {
    showToast(alerts[alertIdx % alerts.length], "fa-solid fa-fire");
    alertIdx++;
  }, 22000);
}

// ==========================================
// 9. INITIALIZATION
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  // Initialize Swipe Deck
  const swipeDeck = new SwipeDeck('cardDeck', DAILY_JOBS);

  // Initialize Jobs Feed
  renderJobsFeed(DAILY_JOBS);

  // Feed Filter Listeners
  const searchInput = document.getElementById('feedSearchInput');
  const regionSelect = document.getElementById('regionFilter');
  const priceSelect = document.getElementById('priceFilter');
  const lunchSelect = document.getElementById('lunchFilter');

  if (searchInput) searchInput.addEventListener('input', handleFeedFiltering);
  if (regionSelect) regionSelect.addEventListener('change', handleFeedFiltering);
  if (priceSelect) priceSelect.addEventListener('change', handleFeedFiltering);
  if (lunchSelect) lunchSelect.addEventListener('change', handleFeedFiltering);

  // Modal Listeners
  const btnCloseModal = document.getElementById('btnCloseModal');
  const modal = document.getElementById('jobDetailsModal');
  if (btnCloseModal) btnCloseModal.addEventListener('click', closeJobModal);
  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeJobModal();
    });
  }

  // Audio FX Toggle
  const soundToggle = document.getElementById('soundToggle');
  const soundIcon = document.getElementById('soundIcon');
  if (soundToggle) {
    soundToggle.addEventListener('click', () => {
      const enabled = soundManager.toggle();
      if (enabled) {
        soundIcon.className = 'fa-solid fa-volume-high';
        soundManager.playSuccess();
        showToast("Ovoz effektlari yoqildi 🔊");
      } else {
        soundIcon.className = 'fa-solid fa-volume-xmark';
        showToast("Ovoz effektlari o'chirildi 🔇");
      }
    });
  }

  // Post Builder & Calculator
  initPostJobBuilder();
  initCalculator();

  // Periodic Live Alerts
  initLiveNotifications();
});
