

/* PAKO CS2 — Main JavaScript */

const crosshairs = [
  {
    rank: 1,
    name: 's1mple',
    initials: 'S1',
    badge: 'LEGEND',
    badgeClass: 'legend',
    color: '#00ff00',
    code: 'CSGO-b3znD-GzEyX-rvZKn-ycRDZ-pE4tO',
    likes: 12400,
  },
  {
    rank: 2,
    name: 'donk',
    initials: 'DK',
    badge: 'PRO',
    badgeClass: 'pro',
    color: '#ffff00',
    code: 'CSGO-8bV8a-teb4b-LdATD-4uFJ8-Wph4O',
    likes: 9800,
  },
  {
    rank: 3,
    name: 'mONESY',
    initials: 'MO',
    badge: 'PRO',
    badgeClass: 'pro',
    color: '#00ff00',
    code: 'CSGO-RiaU3-EMDsf-2ndEy-OKYTR-DHW4O',
    likes: 8700,
  },
  {
    rank: 4,
    name: 'NiKo',
    initials: 'NK',
    badge: 'LEGEND',
    badgeClass: 'legend',
    color: '#00ff00',
    code: 'CSGO-9c7Xf-8Z8XL-si4QG-3V5aK-MNswO',
    likes: 7600,
  },
];

const cfgFiles = [
  { name: 's1mple CFG', desc: "To'liq sozlamalar va bindlar", downloads: '15.2K', file: 's1mple.cfg' },
  { name: 'ZywOo CFG', desc: 'AWP va rifle bindlari', downloads: '12.8K', file: 'zywoo.cfg' },
  { name: 'donk CFG', desc: 'Aggressive playstyle config', downloads: '11.5K', file: 'donk.cfg' },
  { name: 'NiKo CFG', desc: 'Rifler sozlamalari', downloads: '10.3K', file: 'niko.cfg' },
  { name: 'm0NESY CFG', desc: 'AWP va movement', downloads: '9.7K', file: 'm0nesy.cfg' },
  { name: 'ropz CFG', desc: 'Support va lurk bindlar', downloads: '8.9K', file: 'ropz.cfg' },
];

const proSettings = [
  { player: 's1mple', dpi: 400, sens: 3.09, res: '1280×960' },
  { player: 'ZywOo', dpi: 400, sens: 2.0, res: '1920×1080' },
  { player: 'donk', dpi: 800, sens: 1.25, res: '1280×960' },
  { player: 'NiKo', dpi: 400, sens: 1.95, res: '1280×960' },
  { player: 'm0NESY', dpi: 400, sens: 2.1, res: '1280×960' },
];

const searchIndex = [
  ...crosshairs.map((c) => ({ type: 'crosshair', label: c.name, code: c.code, href: '#crosshair' })),
  ...cfgFiles.map((f) => ({ type: 'cfg', label: f.name, desc: f.desc, href: '#cfg' })),
  { type: 'section', label: 'FPS Boost', href: '#fps' },
  { type: 'section', label: 'Pro Settings', href: '#pro' },
  { type: 'section', label: 'Tools', href: '#tools' },
];

/* ===== DOM Ready ===== */
document.addEventListener('DOMContentLoaded', () => {
  renderCrosshairs();
  renderCfgList();
  renderProTable();
  initMobileMenu();
  initNavScroll();
  initDropdown();
  initSearch();
  initLogin();
  initCopyButtons();
  initToolCards();
  initSeeAll();
  initScrollEffects();
});

/* ===== Scroll polish ===== */
function initScrollEffects() {
  const header = document.getElementById('header');
  const backTop = document.getElementById('backTop');

  const onScroll = () => {
    const y = window.scrollY;
    header?.classList.toggle('scrolled', y > 40);
    if (backTop) backTop.hidden = y < 400;
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  backTop?.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  const revealEls = document.querySelectorAll('.reveal');
  if (!revealEls.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealEls.forEach((el) => observer.observe(el));
}

/* ===== Render ===== */
function renderCrosshairs() {
  const grid = document.getElementById('crosshairGrid');
  if (!grid) return;

  grid.innerHTML = crosshairs
    .map(
      (c) => `
    <article class="crosshair-card" data-name="${c.name}">
      <div class="crosshair-card__top">
        <span class="crosshair-card__rank">#${c.rank}</span>
        <div class="crosshair-card__avatar">${c.initials}</div>
        <span class="crosshair-card__name">${c.name}</span>
        <span class="crosshair-card__badge crosshair-card__badge--${c.badgeClass}">${c.badge}</span>
      </div>
      <div class="crosshair-card__preview" style="--ch-color: ${c.color}"></div>
      <p class="crosshair-card__code">${c.code}</p>
      <button type="button" class="btn btn--primary crosshair-card__copy" data-copy-text="${c.code}">
        <i class="fa-regular fa-copy"></i> COPY
      </button>
      <button type="button" class="crosshair-card__likes" data-likes="${c.likes}" aria-label="Yoqtirish">
        <i class="fa-regular fa-heart"></i>
        <span>${formatCount(c.likes)}</span>
      </button>
    </article>
  `
    )
    .join('');

  grid.querySelectorAll('.crosshair-card__copy').forEach((btn) => {
    btn.addEventListener('click', () => copyText(btn.dataset.copyText, 'Crosshair kodi nusxalandi!'));
  });

  grid.querySelectorAll('.crosshair-card__likes').forEach((btn) => {
    btn.addEventListener('click', () => {
      const liked = btn.classList.toggle('liked');
      const span = btn.querySelector('span');
      let count = parseInt(btn.dataset.likes, 10);
      count = liked ? count + 1 : count - 1;
      btn.dataset.likes = count;
      span.textContent = formatCount(count);
      btn.querySelector('i').className = liked ? 'fa-solid fa-heart' : 'fa-regular fa-heart';
    });
  });
}

function renderCfgList() {
  const list = document.getElementById('cfgList');
  if (!list) return;

  const cfgContent = (name) =>
    `// ${name} - PAKO CS2 Demo CFG\nbind "f" "use weapon_knife"\nbind "mouse4" "+jumpthrow"\ncl_crosshaircolor "1"\ncl_crosshairsize "2"\n`;

  list.innerHTML = cfgFiles
    .map(
      (f) => `
    <div class="cfg-item">
      <div class="cfg-item__icon"><i class="fa-solid fa-file-lines"></i></div>
      <div class="cfg-item__info">
        <div class="cfg-item__title">${f.name}</div>
        <div class="cfg-item__desc">${f.desc}</div>
        <div class="cfg-item__meta"><i class="fa-solid fa-download"></i>${f.downloads} yuklab olingan</div>
      </div>
      <button type="button" class="cfg-item__download" data-cfg-name="${f.file}" data-cfg-content="${encodeURIComponent(cfgContent(f.name))}" aria-label="Yuklab olish">
        <i class="fa-solid fa-download"></i>
      </button>
    </div>
  `
    )
    .join('');

  list.querySelectorAll('.cfg-item__download').forEach((btn) => {
    btn.addEventListener('click', () => {
      const name = btn.dataset.cfgName;
      const content = decodeURIComponent(btn.dataset.cfgContent);
      downloadFile(name, content);
      showToast(`${name} yuklab olindi!`);
    });
  });
}

function renderProTable() {
  const tbody = document.getElementById('proTableBody');
  if (!tbody) return;

  tbody.innerHTML = proSettings
    .map((p) => {
      const edpi = Math.round(p.dpi * p.sens);
      return `
      <tr>
        <td>${p.player}</td>
        <td>${p.dpi}</td>
        <td>${p.sens}</td>
        <td>${edpi}</td>
        <td>${p.res}</td>
      </tr>
    `;
    })
    .join('');
}

/* ===== Mobile menu ===== */
function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('nav');

  hamburger?.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    hamburger.classList.toggle('active', open);
    hamburger.setAttribute('aria-expanded', open);
    document.body.style.overflow = open ? 'hidden' : '';
  });

  nav?.querySelectorAll('.nav__link:not(.nav__dropdown-btn)').forEach((link) => {
    link.addEventListener('click', () => closeMenu());
  });
}

function closeMenu() {
  const nav = document.getElementById('nav');
  const hamburger = document.getElementById('hamburger');
  nav?.classList.remove('open');
  hamburger?.classList.remove('active');
  hamburger?.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
}

/* ===== Nav scroll spy ===== */
function initNavScroll() {
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav__link[href^="#"]');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const id = entry.target.id;
        links.forEach((link) => {
          const href = link.getAttribute('href');
          link.classList.toggle('nav__link--active', href === `#${id}`);
        });
      });
    },
    { rootMargin: '-40% 0px -50% 0px', threshold: 0 }
  );

  sections.forEach((s) => observer.observe(s));

  links.forEach((link) => {
    link.addEventListener('click', (e) => {
      const href = link.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        closeMenu();
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });
}

/* ===== Dropdown ===== */
function initDropdown() {
  const btn = document.getElementById('toolsDropdownBtn');
  const dropdown = btn?.closest('.nav__dropdown');
  if (!btn || !dropdown) return;

  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    dropdown.classList.toggle('open');
    btn.setAttribute('aria-expanded', dropdown.classList.contains('open'));
  });

  document.addEventListener('click', () => {
    dropdown.classList.remove('open');
    btn.setAttribute('aria-expanded', 'false');
  });

  dropdown.querySelectorAll('.nav__dropdown-link').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });
}

/* ===== Search ===== */
function initSearch() {
  const overlay = document.getElementById('searchOverlay');
  const input = document.getElementById('searchInput');
  const results = document.getElementById('searchResults');
  const openBtn = document.getElementById('searchBtn');
  const closeBtn = document.getElementById('searchClose');

  const open = () => {
    overlay.hidden = false;
    input.value = '';
    results.innerHTML = '';
    setTimeout(() => input.focus(), 50);
  };

  const close = () => {
    overlay.hidden = true;
  };

  openBtn?.addEventListener('click', open);
  closeBtn?.addEventListener('click', close);
  overlay?.addEventListener('click', (e) => {
    if (e.target === overlay) close();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
  });

  input?.addEventListener('input', () => {
    const q = input.value.trim().toLowerCase();
    if (!q) {
      results.innerHTML = '';
      return;
    }
    const matches = searchIndex.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        (item.code && item.code.toLowerCase().includes(q)) ||
        (item.desc && item.desc.toLowerCase().includes(q))
    );
    results.innerHTML = matches.length
      ? matches
          .map(
            (m) => `
        <div class="search-result" data-href="${m.href}">
          <strong>${m.label}</strong>
          ${m.code ? `<br><small>${m.code}</small>` : m.desc ? `<br><small>${m.desc}</small>` : ''}
        </div>
      `
          )
          .join('')
      : '<p class="search-result">Hech narsa topilmadi</p>';

    results.querySelectorAll('.search-result[data-href]').forEach((el) => {
      el.addEventListener('click', () => {
        const href = el.dataset.href;
        close();
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
      });
    });
  });
}

/* ===== Login ===== */
function initLogin() {
  const modal = document.getElementById('loginModal');
  const openBtn = document.getElementById('loginBtn');
  const form = document.getElementById('loginForm');

  openBtn?.addEventListener('click', () => {
    modal.hidden = false;
  });

  modal?.querySelectorAll('[data-close-modal]').forEach((el) => {
    el.addEventListener('click', () => {
      modal.hidden = true;
    });
  });

  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    modal.hidden = true;
    showToast('Xush kelibsiz! (Demo kirish)');
    form.reset();
  });
}

/* ===== Copy ===== */
function initCopyButtons() {
  document.querySelectorAll('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const sel = btn.dataset.copy;
      const el = document.querySelector(sel);
      if (el) copyText(el.textContent.trim(), 'Nusxalandi!');
    });
  });
}

async function copyText(text, message = 'Nusxalandi!') {
  try {
    await navigator.clipboard.writeText(text);
    showToast(message);
  } catch {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand('copy');
    document.body.removeChild(ta);
    showToast(message);
  }
}

/* ===== Tools ===== */
function initToolCards() {
  const panel = document.getElementById('calcPanel');
  const body = document.getElementById('calcPanelBody');
  const title = document.getElementById('calcPanelTitle');
  const closeBtn = document.getElementById('calcPanelClose');

  const calculators = {
    sensitivity: () => `
      <label>DPI <input type="number" id="calcDpi" value="400" min="100" max="32000"></label>
      <label>In-game Sensitivity <input type="number" id="calcSens" value="2.0" min="0.1" max="10" step="0.01"></label>
      <div class="calc-panel__result" id="calcResult">eDPI: 800</div>
    `,
    fov: () => `
      <label>FOV (68–90) <input type="number" id="calcFov" value="68" min="68" max="90"></label>
      <div class="calc-panel__result" id="calcResult">Standart CS2 FOV: 68</div>
    `,
    'crosshair-gen': () => `
      <label>Rang
        <select id="chColor" style="margin-top:0.35rem;padding:0.5rem;background:#0a0a0a;border:1px solid #2a2a2a;color:#fff;border-radius:8px;">
          <option value="1">Yashil</option>
          <option value="2">Sariq</option>
          <option value="5">Ko'k</option>
        </select>
      </label>
      <label>O'lcham <input type="number" id="chSize" value="2" min="0" max="10" step="0.5"></label>
      <div class="calc-panel__result" id="calcResult">cl_crosshaircolor 1; cl_crosshairsize 2</div>
    `,
    resolution: () => `
      <label>Resolution
        <select id="resSelect" style="margin-top:0.35rem;padding:0.5rem;background:#0a0a0a;border:1px solid #2a2a2a;color:#fff;border-radius:8px;width:100%;max-width:280px;">
          <option>1920×1080 (Native)</option>
          <option>1280×960 (4:3 Stretched)</option>
          <option>1024×768 (4:3)</option>
        </select>
      </label>
      <div class="calc-panel__result" id="calcResult">Launch: -w 1280 -h 960</div>
    `,
    launch: () => `
      <label><input type="checkbox" id="optHigh" checked> -high</label>
      <label><input type="checkbox" id="optNovid" checked> -novid</label>
      <label><input type="checkbox" id="optThreads" checked> -threads 8</label>
      <div class="calc-panel__result" id="calcResultLaunch">-high -novid -threads 8</div>
      <button type="button" class="btn btn--primary btn--sm" style="margin-top:0.75rem" id="copyLaunch">NUSXALASH</button>
    `,
  };

  document.querySelectorAll('.tool-card').forEach((card) => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('.tool-card__btn') || e.target.closest('.tool-card')) {
        const tool = card.dataset.tool;
        const names = {
          sensitivity: 'Sensitivity Calculator',
          fov: 'FOV Calculator',
          'crosshair-gen': 'Crosshair Generator',
          resolution: 'Resolution Changer',
          launch: 'Launch Options Builder',
        };
        title.textContent = names[tool] || 'Tool';
        body.innerHTML = calculators[tool]?.() || '<p>Tez orada...</p>';
        panel.hidden = false;
        panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        bindCalcListeners(tool);
      }
    });
  });

  closeBtn?.addEventListener('click', () => {
    panel.hidden = true;
  });

  function bindCalcListeners(tool) {
    if (tool === 'sensitivity') {
      const update = () => {
        const dpi = +document.getElementById('calcDpi').value || 400;
        const sens = +document.getElementById('calcSens').value || 2;
        document.getElementById('calcResult').textContent = `eDPI: ${Math.round(dpi * sens)} | cm/360°: ~${(2.54 * 360) / (dpi * sens * 0.022)}`;
      };
      document.getElementById('calcDpi')?.addEventListener('input', update);
      document.getElementById('calcSens')?.addEventListener('input', update);
      update();
    }
    if (tool === 'fov') {
      document.getElementById('calcFov')?.addEventListener('input', (e) => {
        document.getElementById('calcResult').textContent = `Tanlangan FOV: ${e.target.value} (CS2 default: 68)`;
      });
    }
    if (tool === 'crosshair-gen') {
      const update = () => {
        const c = document.getElementById('chColor').value;
        const s = document.getElementById('chSize').value;
        document.getElementById('calcResult').textContent = `cl_crosshaircolor "${c}"; cl_crosshairsize "${s}"`;
      };
      document.getElementById('chColor')?.addEventListener('change', update);
      document.getElementById('chSize')?.addEventListener('input', update);
    }
    if (tool === 'resolution') {
      document.getElementById('resSelect')?.addEventListener('change', (e) => {
        const map = {
          '1920×1080 (Native)': '-w 1920 -h 1080',
          '1280×960 (4:3 Stretched)': '-w 1280 -h 960',
          '1024×768 (4:3)': '-w 1024 -h 768',
        };
        document.getElementById('calcResult').textContent = `Launch: ${map[e.target.value] || ''}`;
      });
    }
    if (tool === 'launch') {
      const update = () => {
        const parts = [];
        if (document.getElementById('optHigh')?.checked) parts.push('-high');
        if (document.getElementById('optNovid')?.checked) parts.push('-novid');
        if (document.getElementById('optThreads')?.checked) parts.push('-threads 8');
        const str = parts.join(' ') || '(bo\'sh)';
        document.getElementById('calcResultLaunch').textContent = str;
      };
      ['optHigh', 'optNovid', 'optThreads'].forEach((id) => {
        document.getElementById(id)?.addEventListener('change', update);
      });
      document.getElementById('copyLaunch')?.addEventListener('click', () => {
        copyText(document.getElementById('calcResultLaunch').textContent, 'Launch options nusxalandi!');
      });
      update();
    }
  }
}

function initSeeAll() {
  document.getElementById('seeAllCrosshair')?.addEventListener('click', (e) => {
    e.preventDefault();
    showToast('Barcha crosshair kodlari tez orada qo\'shiladi!');
  });
}

/* ===== Helpers ===== */
function formatCount(n) {
  if (n >= 1000) return (n / 1000).toFixed(1).replace(/\.0$/, '') + 'K';
  return String(n);
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove('show'), 2800);
}

function downloadFile(filename, content) {
  const blob = new Blob([content], { type: 'text/plain' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}




/* PRO sotib olish — to'lov va obuna tekshiruvi */

const PRO_CARD = '6262 9200 9107 7528';
const PRO_STORAGE_KEY = 'pako_pro_unlocked';
const OWNER_SESSION_KEY = 'pako_owner_mode';

/* Faqat siz uchun — PIN ni o'zgartiring, hech kimga bermang */
const PRO_OWNER_PIN = 'PAKOCS2';

const proCodes = [
  {
    title: 'Max FPS paket',
    desc: 'FPS ni oshiruvchi konsol buyruqlari',
    code: 'fps_max 0; cl_forcepreload 1; r_drawtracers_firstperson 0; mat_disable_fancy_blending 1',
  },
  {
    title: 'Pro Crosshair (yashirin)',
    desc: 'Eng aniq nishon sozlamasi',
    code: 'cl_crosshairstyle 4; cl_crosshairsize 1.5; cl_crosshairthickness 0; cl_crosshairgap -2; cl_crosshaircolor 1; cl_crosshairdot 0',
  },
  {
    title: 'Jumpthrow bind',
    desc: 'Granata otish uchun',
    code: 'alias "+jumpthrow" "+jump;-attack; alias "-jumpthrow" "-jump"; bind "v" "+jumpthrow"',
  },
  {
    title: 'Quick switch bind',
    desc: 'Tez qurol almashtirish',
    code: 'bind "mouse4" "slot10"; bind "mouse5" "slot8"; bind "q" "lastinv"',
  },
  {
    title: 'Sound boost',
    desc: 'Ovozni aniqroq eshitish',
    code: 'snd_headphone_pan_exponent 2; snd_front_headphone_position 45; snd_rear_headphone_position 135',
  },
  {
    title: 'Radar PRO',
    desc: 'Kengaytirilgan radar',
    code: 'cl_radar_scale 0.4; cl_radar_always_centered 0; cl_hud_radar_scale 1.15',
  },
  {
    title: 'Viewmodel PRO',
    desc: 'Qo\'l modeli (ko\'proq ko\'rinish)',
    code: 'viewmodel_fov 68; viewmodel_offset_x 2.5; viewmodel_offset_y 0; viewmodel_offset_z -1.5',
  },
  {
    title: 'Bhop yordam (mashq)',
    desc: 'Scroll jump bind',
    code: 'bind "mwheeldown" "+jump"; bind "mwheelup" "+jump"; bind "space" "+jump"',
  },
];

const proState = {
  payMethod: null,
  paymentConfirmed: false,
  telegramOpened: false,
  instagramOpened: false,
  verifying: false,
};

function isOwnerMode() {
  return sessionStorage.getItem(OWNER_SESSION_KEY) === '1';
}

function enableOwnerMode() {
  sessionStorage.setItem(OWNER_SESSION_KEY, '1');
}

function isProUnlocked() {
  return localStorage.getItem(PRO_STORAGE_KEY) === '1';
}

function setProUnlocked() {
  localStorage.setItem(PRO_STORAGE_KEY, '1');
}

function resetProSession() {
  proState.payMethod = null;
  proState.paymentConfirmed = false;
  proState.telegramOpened = false;
  proState.instagramOpened = false;
  proState.verifying = false;
}

function openProModal() {
  if (isOwnerMode()) {
    openUnlockModal();
    return;
  }
  if (isProUnlocked()) {
    openUnlockModal();
    return;
  }
  resetProSession();
  resetProModalUI();
  document.getElementById('proModal').hidden = false;
  document.body.style.overflow = 'hidden';
}

function tryOwnerPin(pin) {
  if (pin !== PRO_OWNER_PIN) {
    showToastPro('Noto\'g\'ri PIN');
    return false;
  }
  enableOwnerMode();
  closeProModal();
  openUnlockModal();
  showToastPro('Admin: PRO kodlar ochildi');
  updateProButtonsUI();
  return true;
}

function closeProModal() {
  document.getElementById('proModal').hidden = true;
  document.body.style.overflow = '';
}

function openUnlockModal() {
  renderProCodes();
  document.getElementById('proUnlockModal').hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeUnlockModal() {
  document.getElementById('proUnlockModal').hidden = true;
  if (document.getElementById('proModal').hidden) {
    document.body.style.overflow = '';
  }
}

function resetProModalUI() {
  document.querySelectorAll('.pay-method').forEach((b) => b.classList.remove('pay-method--active'));
  document.getElementById('cardBox').hidden = true;
  document.getElementById('payCheckLabel').hidden = true;
  document.getElementById('confirmPayment').checked = false;
  document.getElementById('verifyPaymentBtn').disabled = true;

  document.getElementById('statusTelegram').textContent = 'Kutilmoqda';
  document.getElementById('statusTelegram').className = 'social-step__status';
  document.getElementById('statusInstagram').textContent = 'Kutilmoqda';
  document.getElementById('statusInstagram').className = 'social-step__status';
  document.getElementById('verifySocialBtn').disabled = true;

  switchProTab('pay');
  updatePayVerifyButton();
  updateSocialVerifyButton();
}

function switchProTab(tab) {
  document.querySelectorAll('.pro-tabs__btn').forEach((btn) => {
    const active = btn.dataset.proTab === tab;
    btn.classList.toggle('pro-tabs__btn--active', active);
    btn.setAttribute('aria-selected', active);
  });
  document.getElementById('proPanelPay').hidden = tab !== 'pay';
  document.getElementById('proPanelSocial').hidden = tab !== 'social';
}

function updatePayVerifyButton() {
  const btn = document.getElementById('verifyPaymentBtn');
  const can =
    proState.payMethod &&
    proState.paymentConfirmed &&
    !proState.verifying;
  btn.disabled = !can;
}

function updateSocialVerifyButton() {
  const btn = document.getElementById('verifySocialBtn');
  const can =
    proState.telegramOpened &&
    proState.instagramOpened &&
    !proState.verifying;
  btn.disabled = !can;
}

function selectPayMethod(method) {
  proState.payMethod = method;
  proState.paymentConfirmed = false;

  document.querySelectorAll('.pay-method').forEach((b) => {
    b.classList.toggle('pay-method--active', b.dataset.pay === method);
  });

  const label = method === 'humo' ? 'Humo' : 'Uzcard';
  document.getElementById('cardTypeLabel').textContent = label;
  document.getElementById('cardNumber').textContent = PRO_CARD;
  document.getElementById('cardBox').hidden = false;
  document.getElementById('payCheckLabel').hidden = false;
  document.getElementById('confirmPayment').checked = false;

  updatePayVerifyButton();
}

async function runVerification(btn, onSuccess) {
  if (proState.verifying) return;
  proState.verifying = true;
  btn.disabled = true;
  const originalHTML = btn.innerHTML;
  btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Tekshirilmoqda...';

  await new Promise((r) => setTimeout(r, 2800));

  proState.verifying = false;
  setProUnlocked();
  closeProModal();
  onSuccess();
  showToastPro('Muvaffaqiyat! PRO kodlar ochildi.');
  updateProButtonsUI();
}

function showToastPro(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('show');
  clearTimeout(showToastPro._t);
  showToastPro._t = setTimeout(() => toast.classList.remove('show'), 3000);
}

function renderProCodes() {
  const list = document.getElementById('proCodesList');
  if (!list) return;

  list.innerHTML = proCodes
    .map(
      (item, i) => `
    <article class="pro-code-item">
      <div class="pro-code-item__head">
        <span class="pro-code-item__num">${String(i + 1).padStart(2, '0')}</span>
        <div>
          <h3>${item.title}</h3>
          <p>${item.desc}</p>
        </div>
      </div>
      <code class="pro-code-item__code">${item.code}</code>
      <button type="button" class="btn btn--primary btn--sm pro-code-copy" data-code="${encodeURIComponent(item.code)}">
        <i class="fa-regular fa-copy"></i> NUSXALASH
      </button>
    </article>
  `
    )
    .join('');

  list.querySelectorAll('.pro-code-copy').forEach((btn) => {
    btn.addEventListener('click', () => {
      const code = decodeURIComponent(btn.dataset.code);
      navigator.clipboard?.writeText(code).then(() => showToastPro('Kod nusxalandi!'));
    });
  });
}

function updateProButtonsUI() {
  const owner = isOwnerMode();
  const unlocked = isProUnlocked();

  document.querySelectorAll('#openProBtn, #buyProSectionBtn').forEach((btn) => {
    if (!btn) return;
    btn.classList.remove('btn--pro-active', 'btn--pro-owner');

    if (owner) {
      btn.innerHTML = '<i class="fa-solid fa-crown"></i><span class="btn__label"> PRO</span>';
      btn.classList.add('btn--pro-owner');
    } else if (unlocked) {
      btn.innerHTML = '<i class="fa-solid fa-unlock"></i><span class="btn__label"> PRO OCHIQ</span>';
      btn.classList.add('btn--pro-active');
    } else {
      const isHeader = btn.id === 'openProBtn';
      btn.innerHTML = isHeader
        ? '<i class="fa-solid fa-crown"></i><span class="btn__label"> PRO</span>'
        : '<i class="fa-solid fa-cart-shopping"></i> PRO SOTIB OLISH';
    }
  });
}

function initOwnerBypass() {
  let logoClicks = 0;
  let logoTimer = null;
  let pinBuffer = '';

  document.querySelector('.header .logo')?.addEventListener('click', (e) => {
    if (e.altKey) {
      e.preventDefault();
      const pin = prompt('Admin PIN kiriting:');
      if (pin !== null) tryOwnerPin(pin.trim());
      return;
    }

    logoClicks += 1;
    clearTimeout(logoTimer);
    logoTimer = setTimeout(() => {
      if (logoClicks >= 5) {
        const pin = prompt('Admin PIN:');
        if (pin !== null) tryOwnerPin(pin.trim());
      }
      logoClicks = 0;
    }, 1800);
  });

  document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === 'o') {
      e.preventDefault();
      if (isOwnerMode()) {
        openUnlockModal();
        showToastPro('Admin: kodlar oynasi');
      } else {
        const pin = prompt('Admin PIN:');
        if (pin !== null) tryOwnerPin(pin.trim());
      }
      return;
    }

    const proModal = document.getElementById('proModal');
    if (proModal?.hidden) {
      pinBuffer = '';
      return;
    }

    if (e.key.length === 1) {
      pinBuffer += e.key;
      if (pinBuffer.length > 24) pinBuffer = pinBuffer.slice(-24);
      if (pinBuffer.toUpperCase().includes(PRO_OWNER_PIN)) {
        pinBuffer = '';
        tryOwnerPin(PRO_OWNER_PIN);
      }
    }
  });
}

function initProShop() {
  const proModal = document.getElementById('proModal');
  const unlockModal = document.getElementById('proUnlockModal');
  if (!proModal) return;

  document.getElementById('openProBtn')?.addEventListener('click', openProModal);
  document.getElementById('buyProSectionBtn')?.addEventListener('click', openProModal);

  document.querySelectorAll('[data-close-pro-modal]').forEach((el) => {
    el.addEventListener('click', closeProModal);
  });
  document.querySelectorAll('[data-close-unlock-modal]').forEach((el) => {
    el.addEventListener('click', closeUnlockModal);
  });

  document.querySelectorAll('.pro-tabs__btn').forEach((btn) => {
    btn.addEventListener('click', () => switchProTab(btn.dataset.proTab));
  });

  document.querySelectorAll('.pay-method').forEach((btn) => {
    btn.addEventListener('click', () => selectPayMethod(btn.dataset.pay));
  });

  document.getElementById('confirmPayment')?.addEventListener('change', (e) => {
    proState.paymentConfirmed = e.target.checked;
    updatePayVerifyButton();
  });

  document.getElementById('copyCardBtn')?.addEventListener('click', () => {
    const num = PRO_CARD.replace(/\s/g, '');
    navigator.clipboard?.writeText(num).then(() => showToastPro('Karta raqami nusxalandi!'));
  });

  document.getElementById('verifyPaymentBtn')?.addEventListener('click', () => {
    if (!proState.payMethod || !proState.paymentConfirmed) {
      showToastPro('Avval to\'lov qiling va belgilang!');
      return;
    }
    const btn = document.getElementById('verifyPaymentBtn');
    runVerification(btn, openUnlockModal);
  });

  document.getElementById('proTelegramBtn')?.addEventListener('click', () => {
    proState.telegramOpened = true;
    const st = document.getElementById('statusTelegram');
    st.textContent = 'Ochildi ✓';
    st.classList.add('social-step__status--ok');
    document.getElementById('stepTelegram')?.classList.add('social-step--done');
    updateSocialVerifyButton();
  });

  document.getElementById('proInstagramBtn')?.addEventListener('click', () => {
    proState.instagramOpened = true;
    const st = document.getElementById('statusInstagram');
    st.textContent = 'Ochildi ✓';
    st.classList.add('social-step__status--ok');
    document.getElementById('stepInstagram')?.classList.add('social-step--done');
    updateSocialVerifyButton();
  });

  document.getElementById('verifySocialBtn')?.addEventListener('click', () => {
    if (!proState.telegramOpened || !proState.instagramOpened) {
      showToastPro('Avval Telegram va Instagramga obuna bo\'ling!');
      return;
    }
    const btn = document.getElementById('verifySocialBtn');
    runVerification(btn, openUnlockModal);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!unlockModal.hidden) closeUnlockModal();
      else if (!proModal.hidden) closeProModal();
    }
  });

  initOwnerBypass();
  updateProButtonsUI();
}

document.addEventListener('DOMContentLoaded', initProShop);
