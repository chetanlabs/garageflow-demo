(function() {
'use strict';

// GarageFlow — Staff-Only Independent Application (Option B Extraction)
// Clean initial state (empty 00 counts), sessionStorage persistence (resets on tab close),
// zero external backend dependencies.

const INITIAL_DATA = {
  tenant: {
    garageId: 'GAR-001',
    nextCustomerSeq: 1,
    nextJobSeq: 1001
  },
  businessProfile: {
    garageName: 'GarageFlow Workshop',
    displayName: 'GarageFlow Workshop',
    businessType: 'Two Wheeler & Four Wheeler',
    businessHours: '09:00 AM – 08:00 PM',
    workingDays: 'Mon – Sat',
    currentDateLabel: (() => {
      const n = new Date();
      const w = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][n.getDay()];
      const m = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][n.getMonth()];
      return `${w}, ${n.getDate()} ${m} ${n.getFullYear()}`;
    })(),
    currentMonthLabel: (() => {
      const n = new Date();
      const m = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][n.getMonth()];
      return `${m} ${n.getFullYear()}`;
    })(),
    selectedDateIso: (() => {
      const n = new Date();
      return `${n.getFullYear()}-${String(n.getMonth() + 1).padStart(2, '0')}-${String(n.getDate()).padStart(2, '0')}`;
    })(),
    selectedDateFormatted: (() => {
      const n = new Date();
      const m = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][n.getMonth()];
      return `${String(n.getDate()).padStart(2, '0')} ${m} ${n.getFullYear()}`;
    })(),
    calendarDateFilterActive: false
  },
  staff: [],
  customers: [],
  jobs: []
};

function normalizeVehicleRegNumber(val) {
  return String(val || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
}

function getInitials(name = '') {
  const parts = String(name).trim().split(/\s+/);
  if (parts.length === 0 || !parts[0]) return 'GF';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}
function escapeHtml(str) {
  if (str === null || str === undefined) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
function showToast(message, type = 'success') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  const normalizedType = type === 'error' ? 'danger' : type;
  const iconSvg =
    normalizedType === 'danger'
      ? ICONS.alertCircle
      : normalizedType === 'warning'
      ? ICONS.clock
      : `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`;

  const toast = document.createElement('div');
  toast.className = `toast toast-${normalizedType}`;
  toast.setAttribute('role', 'status');
  toast.innerHTML = `
    <div class="toast-left-wrap">
      <span class="toast-status-circle ${normalizedType}">${iconSvg}</span>
      <span class="toast-msg-text">${escapeHtml(message)}</span>
    </div>
    <button type="button" class="toast-close-btn" data-toast-close aria-label="Dismiss notification">
      ${ICONS.close}
    </button>
  `;

  container.appendChild(toast);

  const dismiss = () => {
    if (!toast.isConnected) return;
    toast.style.opacity = '0';
    toast.style.transform = 'translateY(-8px)';
    toast.style.transition = 'all 200ms ease';
    setTimeout(() => toast.remove(), 220);
  };

  const closeBtn = toast.querySelector('[data-toast-close]');
  if (closeBtn) {
    closeBtn.addEventListener('click', dismiss);
  }

  setTimeout(dismiss, 3200);
}

/**
 * Real HTML5 Canvas QR Readability & Contrast Verifier (Requirement 5B)
 * Analyzes uploaded/cropped image luminance transitions and module contrast so
 * blank, solid, or non-QR images are rejected while genuine QR codes pass.
 */

const ICONS = {
  brandLogo: `<svg class="brand-logo-svg" viewBox="0 0 120 40" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M18 24C22 14 36 9 54 9C70 9 82 14 92 22L104 24" stroke="#2563eb" stroke-width="3.2" stroke-linecap="round"/>
    <path d="M8 20H32M4 26H26" stroke="#2563eb" stroke-width="2.8" stroke-linecap="round"/>
    <path d="M36 25H62C64 21 69 21 71 25C71 29 64 29 62 25" stroke="#2563eb" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="88" cy="27" r="6" stroke="#2563eb" stroke-width="3.2"/>
    <path d="M52 21L60 21C61 18 65 17 67 19L63 22L65 25L69 23C68 27 63 28 60 25L42 25" fill="#2563eb"/>
  </svg>`,
  garageCarGear: `<svg width="52" height="44" viewBox="0 0 64 52" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="46" cy="16" r="7" stroke="#2563eb" stroke-width="3.5"/>
    <path d="M46 5V8M46 24V27M35 16H38M54 16H57M38.2 8.2L40.5 10.5M51.5 21.5L53.8 23.8M53.8 8.2L51.5 10.5M40.5 21.5L38.2 23.8" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/>
    <path d="M8 34L13 21C14.2 18.5 16.5 17 19.5 17H33C36 17 38.2 18.5 39.5 21L44 34" stroke="#2563eb" stroke-width="3.5" stroke-linecap="round"/>
    <rect x="5" y="32" width="42" height="12" rx="4" fill="#2563eb"/>
    <circle cx="13" cy="38" r="2.5" fill="#ffffff"/>
    <circle cx="39" cy="38" r="2.5" fill="#ffffff"/>
    <path d="M9 44V48M43 44V48" stroke="#2563eb" stroke-width="4" stroke-linecap="round"/>
  </svg>`,
  storefront: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l2-5h14l2 5"/><path d="M3 9c0 1.66 1.34 3 3 3s3-1.34 3-3c0 1.66 1.34 3 3 3s3-1.34 3-3c0 1.66 1.34 3 3 3s3-1.34 3-3"/><path d="M5 12v8a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-8"/></svg>`,
  shieldGear: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><circle cx="12" cy="11" r="2.5"/><path d="M12 7v1.5M12 13.5V15M8.5 11H10M14 11h1.5"/></svg>`,
  shieldLock: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><rect x="9" y="11" width="6" height="5" rx="1"/><path d="M10 11V9a2 2 0 1 1 4 0v2"/></svg>`,
  staffBriefcase: `<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="7" r="4"/><path d="M3 21v-2a4 4 0 0 1 4-4h4"/><rect x="13" y="13" width="8" height="7" rx="1.5"/><path d="M15 13v-1.5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1V13"/></svg>`,
  briefcase: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 7V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v2"/></svg>`,
  user: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
  users: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  userPlus: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/></svg>`,
  lock: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
  eye: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`,
  eyeOff: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>`,
  arrowRight: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`,
  arrowLeft: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>`,
  chevronRight: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>`,
  chevronLeft: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>`,
  chevronDown: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>`,
  check: `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  checkCircle: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>`,
  shieldCheck: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>`,
  clock: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  hourglass: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 22h14"/><path d="M5 2h14"/><path d="M17 22v-4.172a2 2 0 0 0-.586-1.414L12 12l-4.414 4.414A2 2 0 0 0 7 17.828V22"/><path d="M7 2v4.172a2 2 0 0 0 .586 1.414L12 12l4.414-4.414A2 2 0 0 0 17 6.172V2"/></svg>`,
  bell: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
  calendar: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`,
  plus: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
  search: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
  filter: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>`,
  edit: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>`,
  trash: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>`,
  save: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>`,
  download: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
  mapPin: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
  tag: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"/><line x1="7" y1="7" x2="7.01" y2="7"/></svg>`,
  gauge: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 14l4-4"/><path d="M3.34 19a10 10 0 1 1 17.32 0"/></svg>`,
  clipboardPlus: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/><line x1="12" y1="11" x2="12" y2="17"/><line x1="9" y1="14" x2="15" y2="14"/></svg>`,
  headset: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg>`,
  messageDots: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><circle cx="9" cy="10" r="1" fill="currentColor"/><circle cx="12" cy="10" r="1" fill="currentColor"/><circle cx="15" cy="10" r="1" fill="currentColor"/></svg>`,
  camera: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>`,
  gridHash: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="3" y1="15" x2="21" y2="15"/><line x1="9" y1="3" x2="9" y2="21"/><line x1="15" y1="3" x2="15" y2="21"/></svg>`,
  metaInfinity: `<svg width="20" height="14" viewBox="0 0 36 22" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9.5 4C5.5 4 2.5 7.5 2.5 11.5C2.5 15.5 5.2 18 8.5 18C11.5 18 14 15.5 18 10C22 15.5 24.5 18 27.5 18C30.8 18 33.5 15.5 33.5 11.5C33.5 7.5 30.5 4 26.5 4C23.2 4 20.8 6.2 18 10C15.2 6.2 12.8 4 9.5 4Z" stroke="#2563eb" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  moreVertical: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="1"/><circle cx="12" cy="5" r="1"/><circle cx="12" cy="19" r="1"/></svg>`,
  mail: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`,
  phone: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>`,
  zap: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  settings: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>`,
  car: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 16H9m10 0h3v-3.15a1 1 0 0 0-.84-.99L16 11l-2.7-3.6a1 1 0 0 0-.8-.4H5.24a2 2 0 0 0-1.8 1.1l-.8 1.63A6 6 0 0 0 2 12.42V16h2"/><circle cx="6.5" cy="16.5" r="2.5"/><circle cx="16.5" cy="16.5" r="2.5"/></svg>`,
  scooter: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="5.5" cy="17.5" r="2.5"/><circle cx="18.5" cy="17.5" r="2.5"/><path d="M15 6h3l2 7h-3.5L15 6z"/><path d="M8 17.5h7l1-5H9.5L8 10H5"/></svg>`,
  bike: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="5.5" cy="17.5" r="3"/><circle cx="18.5" cy="17.5" r="3"/><path d="M15 6h2l2.5 11.5"/><path d="M5.5 17.5L9 10h6l-3 7.5"/><path d="M8 10L6.5 7H4"/></svg>`,
  wrench: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`,
  whatsapp: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`,
  logout: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>`,
  home: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>`,
  homeActive: `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2h-4v-7H9v7H5a2 2 0 0 1-2-2z"/></svg>`,
  wrenchActive: `<svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`,
  usersActive: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" fill="currentColor"/><circle cx="9" cy="7" r="4" fill="currentColor"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
  wallet: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M16 12h.01"/><path d="M2 10h20"/></svg>`,
  walletActive: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2" fill="currentColor" fill-opacity="0.22"/><path d="M2 9h20"/><circle cx="16.5" cy="14" r="1.5" fill="currentColor"/></svg>`,
  fileText: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>`,
  printer: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 6 2 18 2 18 9"/><path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="8"/></svg>`,
  close: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  alertCircle: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>`,
  infoCircle: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`,
  calculator: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><line x1="8" y1="6" x2="16" y2="6"/><line x1="8" y1="11" x2="8.01" y2="11"/><line x1="12" y1="11" x2="12.01" y2="11"/><line x1="16" y1="11" x2="16.01" y2="11"/><line x1="8" y1="15" x2="8.01" y2="15"/><line x1="12" y1="15" x2="12.01" y2="15"/><line x1="16" y1="15" x2="16.01" y2="15"/></svg>`,
  cash: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2"/></svg>`,
  bank: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 2 7 22 7 12 2"/><line x1="6" y1="10" x2="6" y2="17"/><line x1="10" y1="10" x2="10" y2="17"/><line x1="14" y1="10" x2="14" y2="17"/><line x1="18" y1="10" x2="18" y2="17"/><line x1="3" y1="20" x2="21" y2="20"/></svg>`,
  play: `<svg width="11" height="11" viewBox="0 0 24 24" fill="currentColor"><polygon points="5 3 19 12 5 21 5 3"/></svg>`,
  pieChart: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10z"/></svg>`,
  database: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><ellipse cx="12" cy="5" rx="8.5" ry="3"/><path d="M3.5 5v14c0 1.66 3.8 3 8.5 3s8.5-1.34 8.5-3V5"/><path d="M3.5 12c0 1.66 3.8 3 8.5 3s8.5-1.34 8.5-3"/></svg>`,
  garageHouse: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 10.5 12 4l9 6.5"/><path d="M5 9.5V20h14V9.5"/><path d="M8 16h8l-.8-2.6a1 1 0 0 0-.95-.7h-4.5a1 1 0 0 0-.95.7L8 16Z"/><path d="M8 16v2.5"/><path d="M16 16v2.5"/></svg>`,
  plusCircle: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.5"/><line x1="12" y1="8" x2="12" y2="16"/><line x1="8" y1="12" x2="16" y2="12"/></svg>`,
  superadminCrown: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.5 4.5 5.8v5.5c0 5.1 3.2 9.4 7.5 10.7 4.3-1.3 7.5-5.6 7.5-10.7V5.8L12 2.5Z"/><path d="M9 12.2 11 14.2 15.2 10"/></svg>`
};
function getVehicleIcon(type = 'Car') {
  const norm = String(type || '').toLowerCase();
  if (norm === 'scooter') return ICONS.scooter;
  if (norm === 'bike' || norm === 'motorcycle') return ICONS.bike;
  return ICONS.car;
}

// GarageFlow — Centralized State & Business Logic (js/state.js)
// Enforces multi-vehicle customers, 3 service statuses, 3 staff permissions,
// sequential INV-XX numbering, and Business Profile synchronization.


function cloneDeep(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function normalizeCustomer(c) {
  // Ensure every customer has a vehicles array and synced primary vehicle fields
  if (!Array.isArray(c.vehicles) || c.vehicles.length === 0) {
    c.vehicles = [
      {
        id: 'VEH-' + Math.floor(100 + Math.random() * 900),
        type: c.vehicleType || 'Scooter',
        regNumber: c.vehicleNumber || 'MH09 AB 1234',
        brand: (c.vehicleModel || 'Honda').split(' ')[0],
        model: c.vehicleModel || 'Honda Activa 6G',
        year: '2023',
        notes: ''
      }
    ];
  }
  const primary = c.vehicles[0];
  c.vehicleNumber = primary.regNumber;
  c.vehicleModel = `${primary.brand} ${primary.model}`.trim();
  c.vehicleType = primary.type;
  return c;
}



const STORAGE_KEY = 'garageflow_staff_only_session_v1';

function loadPersistedData() {
  try {
    const raw = window.sessionStorage ? window.sessionStorage.getItem(STORAGE_KEY) : null;
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && parsed.tenant && Array.isArray(parsed.customers) && Array.isArray(parsed.jobs)) {
        if (!Array.isArray(parsed.staff)) parsed.staff = [];
        parsed.customers = parsed.customers.map(normalizeCustomer);
        return parsed;
      }
    }
  } catch (err) {
    // Fallback cleanly to empty state if sessionStorage is unavailable
  }
  const fresh = cloneDeep(INITIAL_DATA);
  fresh.customers = fresh.customers.map(normalizeCustomer);
  return fresh;
}

function savePersistedData() {
  try {
    if (window.sessionStorage) {
      window.sessionStorage.setItem(STORAGE_KEY, JSON.stringify(AppState.data));
    }
  } catch (err) {
    // Ignore storage quota or restricted-context errors
  }
}

const AppState = {
  user: {
    role: 'staff',
    name: 'Workshop Staff',
    label: 'Staff',
    permissions: ['Home', 'Service Tracking', 'Customer']
  },
  currentRoute: 'dashboard',
  routeParams: {},
  filters: {
    servicesStatus: 'All',
    servicesQuery: '',
    customersQuery: '',
    customersFilter: 'All'
  },
  data: loadPersistedData(),
  listeners: [],

  subscribe(fn) {
    this.listeners.push(fn);
  },

  notify() {
    savePersistedData();
    this.listeners.forEach((fn) => fn(this));
  },

  hasPermission(sectionName) {
    if (!this.user) return false;
    return Array.isArray(this.user.permissions) && this.user.permissions.includes(sectionName);
  },

  getCustomerById(customerId) {
    if (!this.data.customers || this.data.customers.length === 0) return null;
    if (customerId) {
      const found = this.data.customers.find((c) => c.id === customerId);
      if (found) return found;
    }
    return this.data.customers[0] || null;
  },

  getJobById(jobId) {
    if (!jobId) return null;
    return this.data.jobs.find((j) => j.id === jobId) || null;
  },

  peekNextJobId() {
    const seq = (this.data.tenant && this.data.tenant.nextJobSeq) || 1001;
    return `JOB-${seq}`;
  },

  isJobStatusLocked() {
    return false;
  },

  updateJobStatus(jobId, rawStatus) {
    const job = this.getJobById(jobId);
    if (!job) return false;

    const normalized =
      rawStatus === 'In Progress' || rawStatus === 'In-progress'
        ? 'In-progress'
        : rawStatus === 'Ready'
        ? 'Ready'
        : 'Received';

    const prevStatus = normalizeServiceStatus(job.status);
    job.status = normalized;
    if (normalized === 'Ready') {
      if (prevStatus !== 'Ready' || !job.completedAt) {
        const nowIso = new Date().toISOString();
        job.completedAt = nowIso;
        job.completedDateIso = toLocalIsoDate(nowIso) || getLocalTodayIso();
      }
      job.expectedDelivery = 'Ready for pickup';
    } else {
      job.completedAt = null;
      job.completedDateIso = null;
      if (normalized === 'In-progress' && job.expectedDelivery === 'Ready for pickup') {
        job.expectedDelivery = 'Today, 5:30 PM';
      }
    }

    (this.data.customers || []).forEach((cust) => {
      if (cust && Array.isArray(cust.serviceHistory)) {
        cust.serviceHistory.forEach((visit) => {
          if (visit && visit.jobId === job.id) {
            visit.status = normalized;
          }
        });
      }
      if (cust && cust.id === job.customerId && !cust.currentJobId) {
        cust.currentJobId = job.id;
      }
    });

    this.notify();
    return true;
  },

  getAuthoritativeJobStatus(jobId, fallbackStatus = 'Received') {
    const job = jobId ? this.getJobById(jobId) : null;
    const raw = job ? job.status : fallbackStatus;
    if (raw === 'In Progress' || raw === 'In-progress') return 'In-progress';
    if (raw === 'Ready' || raw === 'Completed') return 'Ready';
    return 'Received';
  },

  saveCustomerWithVehicles(payload) {
    const cleanPhone = String(payload.phone || '').trim();
    const cleanDigits = cleanPhone.replace(/\D/g, '').slice(-10);

    if (!payload.id && cleanDigits.length === 10) {
      const existingByPhone = this.data.customers.find(
        (c) => c.phone.replace(/\D/g, '').slice(-10) === cleanDigits
      );
      if (existingByPhone) {
        return {
          ok: false,
          duplicateCustomer: existingByPhone,
          error: `A customer with mobile ${existingByPhone.phone} (${existingByPhone.name}, ${existingByPhone.id}) already exists. Add new vehicles to their existing profile instead of creating a duplicate.`
        };
      }
    }

    const formattedVehicles = (payload.vehicles || []).map((v, idx) => {
      const brand = String(v.brand || '').trim();
      const model = String(v.model || '').trim();
      return {
        id: v.id || `VEH-${Date.now()}-${idx + 1}`,
        type: ['Bike', 'Scooter', 'Car'].includes(v.type) ? v.type : 'Scooter',
        regNumber: normalizeVehicleRegNumber(v.regNumber),
        brand: brand,
        model: model,
        year: String(v.year || '').trim(),
        notes: String(v.notes || '').trim()
      };
    });

    if (payload.id) {
      const existing = this.getCustomerById(payload.id);
      if (!existing) return { ok: false, error: 'Customer not found.' };
      existing.name = String(payload.name || '').trim();
      existing.initials = getInitials(existing.name);
      existing.phone = cleanPhone.startsWith('+91') ? cleanPhone : `+91 ${cleanPhone}`;
      existing.email = String(payload.email || '').trim();
      existing.address = String(payload.address || '').trim();
      if (formattedVehicles.length > 0) {
        existing.vehicles = formattedVehicles;
      }
      normalizeCustomer(existing);
      this.notify();
      return { ok: true, customer: existing };
    }

    const seq = this.data.tenant.nextCustomerSeq++;
    const customerId = `CUS-${String(seq).padStart(3, '0')}`;
    const newCustomer = normalizeCustomer({
      id: customerId,
      name: String(payload.name || '').trim(),
      initials: getInitials(payload.name),
      phone: cleanPhone.startsWith('+91') ? cleanPhone : `+91 ${cleanPhone}`,
      email: String(payload.email || '').trim(),
      address: String(payload.address || '').trim(),
      totalVisits: 0,
      lastServiceDate: 'No visits yet',
      currentJobId: null,
      vehicles: formattedVehicles,
      serviceHistory: []
    });

    this.data.customers.unshift(newCustomer);
    this.notify();
    return { ok: true, customer: newCustomer };
  },

  addVehicleToCustomer(customerId, vehiclePayload) {
    const customer = this.getCustomerById(customerId);
    if (!customer) return { ok: false, error: 'Customer not found.' };

    const regUpper = normalizeVehicleRegNumber(vehiclePayload.regNumber);
    if (!regUpper) {
      return { ok: false, error: 'Vehicle registration number is required.' };
    }

    const duplicateReg = customer.vehicles.find((v) => v.regNumber.toUpperCase() === regUpper);
    if (duplicateReg) {
      return { ok: false, error: `Vehicle ${regUpper} is already registered under ${customer.name}.` };
    }

    const newVehicle = {
      id: `VEH-${Date.now().toString().slice(-4)}`,
      type: ['Bike', 'Scooter', 'Car'].includes(vehiclePayload.type) ? vehiclePayload.type : 'Scooter',
      regNumber: regUpper,
      brand: String(vehiclePayload.brand || '').trim(),
      model: String(vehiclePayload.model || '').trim(),
      year: String(vehiclePayload.year || '').trim(),
      notes: String(vehiclePayload.notes || '').trim()
    };

    customer.vehicles.push(newVehicle);
    normalizeCustomer(customer);
    this.notify();
    return { ok: true, vehicle: newVehicle, customer };
  },

  createServiceVisit(payload) {
    const customer = this.getCustomerById(payload.customerId);
    if (!customer) {
      return { ok: false, error: 'Please select a valid customer.' };
    }

    const vehicle =
      customer.vehicles.find((v) => v.id === payload.vehicleId || v.regNumber === payload.vehicleReg) ||
      customer.vehicles[0];

    if (!vehicle) {
      return { ok: false, error: 'Please select a vehicle for this service visit.' };
    }

    const staffIds = Array.isArray(payload.staffIds)
      ? payload.staffIds.filter(Boolean)
      : payload.staffId
      ? [payload.staffId]
      : [];
    const matchedStaffList = [];
    for (const sid of staffIds) {
      const member = this.data.staff.find((s) => s.id === sid);
      if (!member || !isStaffAccountEligibleForAssignment(member)) {
        const label = member ? `${member.name} (${member.status || 'Inactive'})` : 'selected staff member';
        return {
          ok: false,
          error: `Cannot assign service visit to ${label}. Only staff members with Active account status can be assigned.`
        };
      }
      matchedStaffList.push(member);
    }
    const primaryStaff = matchedStaffList[0] || null;
    const assignedNames = matchedStaffList.map((s) => s.name).join(', ');
    const createdIso = toLocalIsoDate(payload.createdDateIso || payload.receivedDate) || getLocalTodayIso();
    const visitDateStr = payload.receivedDate || parseSelectedDateMeta(createdIso).formattedShort;
    const createdAtIso = payload.createdAt || new Date().toISOString();

    const jobSeq = this.data.tenant.nextJobSeq++;
    const jobId = `JOB-${jobSeq}`;
    const fullVehicleModel = `${vehicle.brand} ${vehicle.model}`.trim();

    const newJob = {
      id: jobId,
      customerId: customer.id,
      customerName: customer.name,
      customerPhone: customer.phone,
      vehicleId: vehicle.id,
      vehicleNumber: vehicle.regNumber,
      vehicleModel: fullVehicleModel,
      vehicleType: vehicle.type,
      complaint: String(payload.complaint || '').trim(),
      inspectionNotes: String(payload.inspectionNotes || '').trim(),
      odometer: String(payload.odometer || '').trim(),
      assignedStaffIds: matchedStaffList.map((s) => s.id),
      assignedStaffId: primaryStaff ? primaryStaff.id : '',
      assignedStaff: assignedNames || 'Unassigned',
      assignedStaffShort: primaryStaff
        ? matchedStaffList.length > 1
          ? `${primaryStaff.name.split(' ')[0]} +${matchedStaffList.length - 1}`
          : primaryStaff.name.split(' ')[0]
        : 'Staff',
      assignedStaffInitials: primaryStaff ? primaryStaff.initials : 'GF',
      assignedStaffRole: primaryStaff ? primaryStaff.role : 'Staff',
      status: 'Received',
      createdAt: createdAtIso,
      createdDateIso: createdIso,
      completedAt: null,
      completedDateIso: null,
      receivedDate: visitDateStr,
      elapsedTime: 'Just now',
      expectedDelivery: String(payload.expectedDelivery || 'Today, 5:30 PM').trim()
    };

    customer.totalVisits = (Number(customer.totalVisits) || 0) + 1;
    customer.lastServiceDate = parseSelectedDateMeta(getLocalTodayIso()).formattedShort;
    customer.currentJobId = jobId;
    customer.serviceHistory.unshift({
      visitNumber: customer.totalVisits,
      jobId,
      vehicleReg: vehicle.regNumber,
      vehicleModel: fullVehicleModel,
      date: parseSelectedDateMeta(getLocalTodayIso()).formattedShort,
      description: newJob.complaint,
      status: 'Received'
    });

    this.data.jobs.unshift(newJob);
    this.notify();
    return { ok: true, job: newJob, customer };
  },

  setSelectedDashboardDate(dateIso, formattedDate, fullLabel, filterActive = false) {
    this.data.businessProfile.selectedDateIso = dateIso;
    this.data.businessProfile.selectedDateFormatted = formattedDate;
    this.data.businessProfile.currentDateLabel = fullLabel;
    this.data.businessProfile.calendarDateFilterActive = Boolean(filterActive);
    this.notify();
  }
};

const routes = {};
const STAFF_PERMITTED_ROUTES = [
  'dashboard',
  'services',
  'new-service',
  'customers',
  'add-customer',
  'customer-profile'
];

const Router = {
  register(routeName, renderFn) {
    routes[routeName] = renderFn;
  },

  navigate(routeName, params = {}) {
    const safeRoute = STAFF_PERMITTED_ROUTES.includes(routeName) ? routeName : 'dashboard';
    const INDEPENDENT_NAV_ROUTES = ['dashboard', 'services', 'customers'];
    const prevRoute = AppState.currentRoute;
    AppState._animateIndependentSheet =
      prevRoute !== safeRoute &&
      INDEPENDENT_NAV_ROUTES.includes(prevRoute) &&
      INDEPENDENT_NAV_ROUTES.includes(safeRoute);

    AppState.currentRoute = safeRoute;
    AppState.routeParams = { ...params };

    if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
      window.scrollTo(0, 0);
    }
    this.renderCurrent();
  },

  renderCurrent() {
    const activeRoute = STAFF_PERMITTED_ROUTES.includes(AppState.currentRoute)
      ? AppState.currentRoute
      : 'dashboard';
    AppState.currentRoute = activeRoute;
    const renderFn = routes[activeRoute] || routes['dashboard'];
    if (typeof renderFn === 'function') {
      renderFn(AppState.routeParams);
    }
  }
};

// GarageFlow — Reusable Status Badge & Stepper Components (status-badge.js)
// Strictly 3 service statuses: Received | In-progress | Ready
function renderStatusBadge(status) {
  const normalized = String(status || '').trim();

  switch (normalized) {
    case 'In-progress':
    case 'In Progress':
      return `<span class="status-badge badge-in-progress">${ICONS.play} In-progress</span>`;
    case 'Ready':
      return `<span class="status-badge badge-ready">${ICONS.checkCircle} Ready</span>`;
    case 'Received':
      return `<span class="status-badge badge-received">${ICONS.checkCircle} Received</span>`;
    case 'Active':
      return `<span class="status-badge badge-active"><span class="status-dot dot-green"></span> Active</span>`;
    case 'Approved – Setup Pending':
    case 'Approved - Setup Pending':
      return `<span class="status-badge badge-in-progress"><span class="status-dot" style="background:#1769EE;"></span> Approved</span>`;
    case 'Pending':
    case 'Pending Approval':
      return `<span class="status-badge badge-pending"><span class="status-dot dot-orange"></span> Pending Approval</span>`;
    case 'Suspended':
    case 'Inactive':
      return `<span class="status-badge badge-unpaid"><span class="status-dot dot-red"></span> ${escapeHtml(normalized)}</span>`;
    case 'Not Connected':
      return `<span class="status-badge badge-received"><span class="status-dot dot-gray"></span> Not Connected</span>`;
    case 'Connected':
      return `<span class="status-badge badge-active"><span class="status-dot dot-green"></span> Connected</span>`;
    case 'Partially Paid':
      return `<span class="status-badge badge-partial">${ICONS.clock} Partially Paid</span>`;
    case 'Paid':
      return `<span class="status-badge badge-paid">${ICONS.checkCircle} Paid</span>`;
    case 'Unpaid':
      return `<span class="status-badge badge-unpaid">${ICONS.alertCircle} Unpaid</span>`;
    default:
      return `<span class="status-badge badge-neutral">${escapeHtml(normalized)}</span>`;
  }
}

/**
 * Renders the 3-step horizontal service progress tracker (Received -> In-progress -> Ready)
 */
function renderServiceStepper(status, middleLabel = 'In-progress') {
  const isReceived = status === 'Received';
  const isWorking = status === 'In-progress' || status === 'In Progress';
  const isReady = status === 'Ready';

  const fillWidth = isReady ? '100%' : isWorking ? '50%' : '0%';
  const fillClass = isReady ? 'fill-green' : '';

  const step1DotClass = isReceived ? 'done-green' : isReady ? 'done-green' : 'done-blue';
  const step2DotClass = isReady ? 'done-green' : isWorking ? 'active-blue' : '';
  const step3DotClass = isReady ? 'active-blue' : '';

  const step1LabelClass = isReceived ? 'active-green' : '';
  const step2LabelClass = isWorking ? 'active-blue' : '';
  const step3LabelClass = isReady ? 'active-blue' : '';

  return `
    <div class="service-stepper" aria-label="Service status: ${escapeHtml(status)}">
      <div class="stepper-line">
        <div class="stepper-line-fill ${fillClass}" style="width: ${fillWidth}"></div>
      </div>
      <div class="stepper-step">
        <span class="stepper-dot ${step1DotClass}">${ICONS.check}</span>
        <span class="stepper-label ${step1LabelClass}">Received</span>
      </div>
      <div class="stepper-step">
        <span class="stepper-dot ${step2DotClass}">${isReady ? ICONS.check : ''}</span>
        <span class="stepper-label ${step2LabelClass}">${escapeHtml(middleLabel)}</span>
      </div>
      <div class="stepper-step">
        <span class="stepper-dot ${step3DotClass}"></span>
        <span class="stepper-label ${step3LabelClass}">Ready</span>
      </div>
    </div>
  `;
}

// GarageFlow — Top Header & Mobile Bottom Navigation (navbar.js)
// Replaces profile icon with consistent Settings icon across all main sections

/**
 * Renders the top header bar with notifications and the global Settings icon
 * (Section 5: Replaces profile icon with Settings icon across all main sections)
 */
function getLocalTodayIso() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function parseSelectedDateMeta(dateIso = getLocalTodayIso()) {
  const fallbackIso = getLocalTodayIso();
  const cleanIso = String(dateIso || fallbackIso);
  const parts = cleanIso.split('-').map(Number);
  const now = new Date();
  const year = parts[0] || now.getFullYear();
  const month = (parts[1] || (now.getMonth() + 1)) - 1;
  const day = parts[2] || now.getDate();
  const dt = new Date(year, month, day);
  // Requirement 4F: Strictly 3-letter weekday abbreviations everywhere
  const weekdays3 = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const monthsShort = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthsFull = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];
  const wk3 = weekdays3[dt.getDay()] || 'Sun';
  const normalizedIso = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  return {
    iso: normalizedIso,
    year,
    month,
    day,
    weekday3: wk3,
    weekdayFull: wk3,
    formattedShort: `${String(day).padStart(2, '0')} ${monthsShort[month]} ${year}`,
    formattedLong: `${String(day).padStart(2, '0')} ${monthsFull[month]} ${year}`,
    shortButtonLabel: `${day} ${monthsShort[month]}`,
    fullLabel: `${wk3}, ${day} ${monthsShort[month]} ${year}`,
    monthYearLabel: `${monthsFull[month]} ${year}`,
    isToday: normalizedIso === fallbackIso
  };
}

function normalizeServiceStatus(rawStatus) {
  const s = String(rawStatus || '').trim().toLowerCase();
  if (s === 'ready') return 'Ready';
  if (s === 'in-progress' || s === 'in progress' || s === 'in_progress') return 'In-progress';
  return 'Received';
}

function toLocalIsoDate(input) {
  if (!input) return '';
  if (input instanceof Date) {
    if (isNaN(input.getTime())) return '';
    return `${input.getFullYear()}-${String(input.getMonth() + 1).padStart(2, '0')}-${String(input.getDate()).padStart(2, '0')}`;
  }
  const raw = String(input).trim();
  if (!raw) return '';
  // Date-only YYYY-MM-DD stays exact local calendar date (never UTC-shifted)
  const isoOnly = raw.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (isoOnly) {
    return `${isoOnly[1]}-${isoOnly[2]}-${isoOnly[3]}`;
  }
  // Display date "DD Mon YYYY"
  const dmyMatch = raw.match(/^(\d{1,2})\s+([A-Za-z]{3,9})\s+(\d{4})$/);
  if (dmyMatch) {
    const monthNames = {
      jan: 1, january: 1, feb: 2, february: 2, mar: 3, march: 3,
      apr: 4, april: 4, may: 5, jun: 6, june: 6,
      jul: 7, july: 7, aug: 8, august: 8, sep: 9, sept: 9, september: 9,
      oct: 10, october: 10, nov: 11, november: 11, dec: 12, december: 12
    };
    const mNum = monthNames[dmyMatch[2].toLowerCase()];
    if (mNum) {
      return `${dmyMatch[3]}-${String(mNum).padStart(2, '0')}-${String(Number(dmyMatch[1])).padStart(2, '0')}`;
    }
  }
  // Normalize Postgres space-separated timestamps (e.g. "2026-12-12 00:15:00+00") to ISO-8601
  let parseTarget = raw;
  const pgMatch = raw.match(/^(\d{4}-\d{2}-\d{2})\s+(\d{2}:\d{2}:\d{2}(?:\.\d+)?)(Z|[+-]\d{2}(?::?\d{2})?)?$/i);
  if (pgMatch) {
    let tz = pgMatch[3] || '';
    if (/^[+-]\d{2}$/.test(tz)) tz += ':00';
    else if (/^[+-]\d{4}$/.test(tz)) tz = `${tz.slice(0, 3)}:${tz.slice(3)}`;
    parseTarget = `${pgMatch[1]}T${pgMatch[2]}${tz}`;
  }
  const dt = new Date(parseTarget);
  if (!isNaN(dt.getTime())) {
    return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
  }
  return '';
}

function getJobCreatedDateIso(job) {
  if (!job) return '';
  // Prefer authoritative creation timestamp in local timezone; fall back to stored creation date
  return toLocalIsoDate(job.createdAt || job.createdDateIso || job.receivedDate);
}

function getJobCompletedDateIso(job) {
  if (!job || normalizeServiceStatus(job.status) !== 'Ready') return '';
  return toLocalIsoDate(job.completedAt || job.completedDateIso);
}

function computeDashboardServiceMetrics(jobs, targetDateIso = getLocalTodayIso()) {
  const list = Array.isArray(jobs) ? jobs : [];
  const targetIso = toLocalIsoDate(targetDateIso) || getLocalTodayIso();
  const seenKeys = new Set();
  let todaysServicesCount = 0;
  let pendingServicesCount = 0;
  let completedServicesCount = 0;

  for (let i = 0; i < list.length; i++) {
    const job = list[i];
    if (!job) continue;
    const dedupKey = job.dbId || job.id || `__idx_${i}`;
    if (seenKeys.has(dedupKey)) continue;
    seenKeys.add(dedupKey);

    const status = normalizeServiceStatus(job.status);
    const createdIso = getJobCreatedDateIso(job);

    // 1. Today's Services: newly created TODAY regardless of current status
    if (createdIso && createdIso === targetIso) {
      todaysServicesCount += 1;
    }

    // 2. Pending Services: ALL currently Received + In-progress services regardless of creation date
    if (status === 'Received' || status === 'In-progress') {
      pendingServicesCount += 1;
    }

    // 3. Completed Services: entered Ready TODAY and STILL currently Ready (creation date irrelevant)
    if (status === 'Ready' && getJobCompletedDateIso(job) === targetIso) {
      completedServicesCount += 1;
    }
  }

  return {
    targetDateIso: targetIso,
    todaysServicesCount,
    pendingServicesCount,
    completedServicesCount
  };
}

function computeOverallServiceCounts(jobs) {
  const list = Array.isArray(jobs) ? jobs : [];
  const seenKeys = new Set();
  let receivedCount = 0;
  let inProgressCount = 0;
  let readyCount = 0;

  for (let i = 0; i < list.length; i++) {
    const job = list[i];
    if (!job) continue;
    const dedupKey = job.dbId || job.id || `__idx_${i}`;
    if (seenKeys.has(dedupKey)) continue;
    seenKeys.add(dedupKey);

    const status = normalizeServiceStatus(job.status);
    if (status === 'Received') receivedCount += 1;
    else if (status === 'In-progress') inProgressCount += 1;
    else if (status === 'Ready') readyCount += 1;
  }

  return {
    receivedCount,
    inProgressCount,
    readyCount
  };
}




function renderTopHeader({ eyebrow, greeting, title, subtitle, isDashboardHeader = false }) {
  const localTodayIso = getLocalTodayIso();
  const dateMeta = parseSelectedDateMeta(localTodayIso);
  const paddedDay = String(dateMeta.day).padStart(2, '0');

  return `
    <header class="top-header ${isDashboardHeader ? 'dashboard-normal-header' : ''}">
      <div class="top-header-main" style="align-items:flex-start;">
        <div class="top-header-left">
          ${eyebrow ? `<div class="eyebrow">${escapeHtml(eyebrow)}</div>` : ''}
          ${greeting ? `<div class="page-greeting">${escapeHtml(greeting)}</div>` : ''}
          <h1 class="page-title">${escapeHtml(title)}</h1>
          ${subtitle ? `<p class="page-subtitle">${escapeHtml(subtitle)}</p>` : ''}
        </div>
        <div class="top-icon-actions" style="align-items:center; gap:10px;">
          <button
            type="button"
            class="calendar-widget-btn calendar-day-widget"
            id="dashboard-calendar-btn"
            data-action="open-calendar-modal"
            aria-label="Open workshop calendar (${escapeHtml(dateMeta.fullLabel)})"
            title="${escapeHtml(dateMeta.fullLabel)}"
          >
            <span class="calendar-widget-top cal-widget-top" id="calendar-widget-weekday">${escapeHtml(dateMeta.weekday3)}</span>
            <span class="calendar-widget-bottom cal-widget-num" id="calendar-widget-day">${escapeHtml(paddedDay)}</span>
          </button>
        </div>
      </div>
    </header>
  `;
}

function renderBottomNav(activeRoute) {
  const navTab = getActiveTabKey(activeRoute);

  const visibleItems = [
    { key: 'dashboard', label: 'Home', icon: ICONS.home, activeIcon: ICONS.homeActive },
    { key: 'services', label: 'Services', icon: ICONS.wrench, activeIcon: ICONS.wrenchActive },
    { key: 'customers', label: 'Customers', icon: ICONS.users, activeIcon: ICONS.usersActive }
  ];

  return `
    <nav
      class="bottom-nav"
      style="grid-template-columns: repeat(${visibleItems.length}, minmax(0, 1fr));"
      aria-label="Primary staff navigation"
    >
      ${visibleItems
        .map((item) => {
          const isActive = navTab === item.key;
          return `
        <button
          type="button"
          class="bottom-nav-item ${isActive ? 'active' : ''}"
          data-nav="${item.key}"
          aria-current="${isActive ? 'page' : 'false'}"
        >
          <span class="bottom-nav-icon-pill">
            ${isActive ? item.activeIcon : item.icon}
          </span>
          <span class="bottom-nav-label">${item.label}</span>
        </button>
      `;
        })
        .join('')}
    </nav>
  `;
}

function getActiveTabKey(route) {
  if (['services', 'new-service'].includes(route)) return 'services';
  if (['customers', 'add-customer', 'customer-profile'].includes(route)) return 'customers';
  return 'dashboard';
}

const Modal = {
  open({ title, bodyHtml, centered = false, hideHeader = false, onMount }) {
    this.close();

    const backdrop = document.createElement('div');
    backdrop.id = 'active-modal-backdrop';
    backdrop.className = `modal-backdrop ${centered ? 'modal-centered' : ''}`;
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-label', title || 'Dialog');

    backdrop.innerHTML = `
      <div class="modal-sheet ${centered ? 'modal-dialog-card' : ''}">
        ${centered ? '' : '<div class="modal-handle"></div>'}
        ${
          hideHeader
            ? ''
            : `
          <div class="modal-header">
            <h2 class="modal-title">${escapeHtml(title)}</h2>
            <button type="button" class="icon-btn-sm" data-modal-close aria-label="Close modal">
              ${ICONS.close}
            </button>
          </div>
        `
        }
        <div class="modal-body">
          ${bodyHtml}
        </div>
      </div>
    `;

    document.body.appendChild(backdrop);

    requestAnimationFrame(() => {
      backdrop.classList.add('open');
    });

    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop || e.target.closest('[data-modal-close]')) {
        this.close();
      }
    });

    this._escHandler = (e) => {
      if (e.key === 'Escape') {
        this.close();
      }
    };
    document.addEventListener('keydown', this._escHandler);

    if (typeof onMount === 'function') {
      onMount(backdrop);
    }
  },

  close() {
    const existing = document.getElementById('active-modal-backdrop');
    if (existing) {
      existing.remove();
    }
    if (this._escHandler) {
      document.removeEventListener('keydown', this._escHandler);
      this._escHandler = null;
    }
  }
};

/**
 * Common Reusable Selection Popup (Requirement 12 & 1000203889.jpg)
 * Used for Customer, Vehicle, Staff (multi/single), and Payment Method (no search bar).
 */
function isStaffAccountEligibleForAssignment(staffMember) {
  if (!staffMember) return false;
  const rawStatus = String(staffMember.account_status || staffMember.status || '').trim().toLowerCase();
  const rawAccess = String(staffMember.accessStatus || '').trim().toLowerCase();
  if (rawStatus !== 'active') return false;
  if (rawAccess && rawAccess !== 'active') return false;
  return true;
}

const SelectionPopup = {
  open({
    title = 'Select Option',
    items = [],
    selectedValues = [],
    multiple = false,
    searchable = true,
    searchPlaceholder = 'Search by name, number or keyword...',
    allowClear = false,
    emptyMessage = '',
    onConfirm
  }) {
    let currentSelected = Array.isArray(selectedValues)
      ? [...selectedValues]
      : selectedValues !== undefined && selectedValues !== null && selectedValues !== ''
      ? [selectedValues]
      : [];
    let query = '';

    Modal.open({
      title,
      centered: true,
      hideHeader: true,
      bodyHtml: `
        <div class="usp-v2-container">
          <div class="usp-v2-top-row">
            <div class="usp-v2-title">${escapeHtml(title || '')}</div>
            <button type="button" class="usp-v2-close-btn" data-modal-close aria-label="Close selection dialog">
              ${ICONS.close}
            </button>
          </div>
          ${
            searchable
              ? `
            <div class="usp-v2-search-wrap">
              <span class="usp-v2-search-icon">${ICONS.search}</span>
              <input
                type="text"
                id="selection-popup-search"
                class="usp-v2-search-input"
                placeholder="${escapeHtml(searchPlaceholder)}"
                autocomplete="off"
              />
              <button
                type="button"
                id="selection-popup-search-clear"
                class="usp-v2-search-clear-btn"
                aria-label="Clear search"
                title="Clear search"
              >
                <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>
            </div>
          `
              : ''
          }
          <div id="selection-popup-list" class="usp-v2-list" role="${multiple ? 'group' : 'listbox'}"></div>
          <div class="usp-v2-actions-stack">
            <button type="button" class="usp-v2-confirm-btn" id="selection-popup-done-btn">Confirm</button>
            ${
              allowClear
                ? `<button type="button" class="usp-v2-cancel-btn" id="selection-popup-clear-btn">Clear Selection</button>`
                : ''
            }
            <button type="button" class="usp-v2-cancel-btn" data-modal-close>Cancel</button>
          </div>
        </div>
      `,
      onMount(modalEl) {
        const listEl = modalEl.querySelector('#selection-popup-list');
        const searchEl = modalEl.querySelector('#selection-popup-search');
        const clearSearchBtn = modalEl.querySelector('#selection-popup-search-clear');

        function renderOptions() {
          const q = query.trim().toLowerCase();
          const filtered = q
            ? items.filter(
                (it) =>
                  String(it.label || '').toLowerCase().includes(q) ||
                  String(it.sublabel || '').toLowerCase().includes(q) ||
                  String(it.badge || '').toLowerCase().includes(q)
              )
            : items;

          if (filtered.length === 0) {
            const msg = items.length === 0 && emptyMessage ? emptyMessage : 'No matching options found.';
            listEl.innerHTML = `<div style="padding:20px 12px; text-align:center; font-size:13px; color:var(--color-muted);">${escapeHtml(msg)}</div>`;
            return;
          }

          listEl.innerHTML = filtered
            .map((it) => {
              const isSel = currentSelected.includes(it.value);
              return `
                <button
                  type="button"
                  class="selection-option-item usp-v2-row ${isSel ? 'selected' : ''}"
                  data-opt-val="${escapeHtml(it.value)}"
                  aria-selected="${isSel ? 'true' : 'false'}"
                >
                  <div class="usp-v2-row-left">
                    ${
                      it.icon
                        ? `<span class="usp-v2-icon-circle">${it.icon}</span>`
                        : ''
                    }
                    <div class="usp-v2-text-col">
                      <div class="usp-v2-row-title">${escapeHtml(it.label)}</div>
                      ${
                        it.sublabel
                          ? `<div class="usp-v2-row-sub">${escapeHtml(it.sublabel)}</div>`
                          : ''
                      }
                    </div>
                  </div>
                  <div class="usp-v2-row-right">
                    ${
                      it.badge
                        ? `<span class="usp-v2-badge">${escapeHtml(it.badge)}</span>`
                        : ''
                    }
                    <span class="usp-v2-check-circle ${isSel ? 'checked' : ''}">
                      ${isSel ? `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>` : ''}
                    </span>
                  </div>
                </button>
              `;
            })
            .join('');

          listEl.querySelectorAll('[data-opt-val]').forEach((btn) => {
            btn.addEventListener('click', () => {
              const val = btn.getAttribute('data-opt-val');
              if (multiple) {
                if (currentSelected.includes(val)) {
                  currentSelected = currentSelected.filter((v) => v !== val);
                } else {
                  currentSelected.push(val);
                }
                renderOptions();
              } else {
                currentSelected = [val];
                renderOptions();
              }
            });
          });
        }

        if (searchEl) {
          searchEl.addEventListener('input', (e) => {
            query = e.target.value;
            renderOptions();
          });
        }

        if (clearSearchBtn && searchEl) {
          clearSearchBtn.addEventListener('click', () => {
            query = '';
            searchEl.value = '';
            renderOptions();
            searchEl.focus();
          });
        }

        const clearBtn = modalEl.querySelector('#selection-popup-clear-btn');
        if (clearBtn) {
          clearBtn.addEventListener('click', () => {
            currentSelected = [];
            Modal.close();
            if (typeof onConfirm === 'function') {
              onConfirm(multiple ? [] : null);
            }
          });
        }

        modalEl.querySelector('#selection-popup-done-btn').addEventListener('click', () => {
          Modal.close();
          if (typeof onConfirm === 'function') {
            onConfirm(multiple ? currentSelected : currentSelected[0] || null);
          }
        });

        renderOptions();
      }
    });
  }
};

/**
 * Helper to open a Calendar Date Picker Modal for any date field (e.g. Invoice Date in Bill Details
 * or Pick Date inside Expected Delivery)
 */

function openExpectedDeliveryModal(currentValue, onConfirmDelivery) {
  const todayIso = getLocalTodayIso();
  const monthsShort = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  function addDaysToIso(baseIso, offsetDays) {
    const parts = baseIso.split('-').map(Number);
    const dt = new Date(parts[0], parts[1] - 1, parts[2] + offsetDays);
    return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
  }

  let baseDates = [0, 1, 2, 3].map((offset) => addDaysToIso(todayIso, offset));
  let selectedDateIso = todayIso;
  let selectedHour = 6;
  let selectedMinute = 30;
  let selectedAmPm = 'PM';

  // Parse existing value (e.g. "Today, 5:30 PM", "Tomorrow, 11:30 AM", "Tue, 10 Nov, 06:30 PM")
  if (currentValue) {
    const raw = String(currentValue).trim();
    const timeMatch = raw.match(/(\d{1,2}):(\d{2})\s*(AM|PM)/i);
    if (timeMatch) {
      const h = Number(timeMatch[1]);
      const m = Number(timeMatch[2]);
      if (h >= 1 && h <= 12) selectedHour = h;
      if (m >= 0 && m <= 59) selectedMinute = Math.round(m / 5) * 5 % 60;
      selectedAmPm = timeMatch[3].toUpperCase();
    }
    if (/^tomorrow/i.test(raw)) {
      selectedDateIso = baseDates[1];
    } else if (/^today/i.test(raw)) {
      selectedDateIso = todayIso;
    } else {
      const dm = raw.match(/(\d{1,2})\s+([A-Za-z]{3,})(?:\s+(\d{4}))?/);
      if (dm) {
        const dNum = Number(dm[1]);
        const mShort = dm[2].slice(0, 3).toLowerCase();
        const yNum = dm[3] ? Number(dm[3]) : new Date().getFullYear();
        const mIdx = monthsShort.findIndex((x) => x.toLowerCase() === mShort);
        if (mIdx >= 0) {
          selectedDateIso = `${yNum}-${String(mIdx + 1).padStart(2, '0')}-${String(dNum).padStart(2, '0')}`;
        }
      }
    }
  }

  if (!baseDates.includes(selectedDateIso)) {
    baseDates[3] = selectedDateIso;
  }

  const hoursList = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];
  const minutesList = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55];

  let pickingCustomDate = false;
  let calViewYear = parseSelectedDateMeta(selectedDateIso).year;
  let calViewMonth = parseSelectedDateMeta(selectedDateIso).month;

  Modal.open({
    title: 'Expected Delivery',
    centered: true,
    hideHeader: true,
    bodyHtml: `<div id="exp-delivery-modal-root" class="exp-modal-root"></div>`,
    onMount(modalEl) {
      const sheetEl = modalEl.classList.contains('modal-sheet')
        ? modalEl
        : modalEl.querySelector('.modal-sheet');
      if (sheetEl) {
        sheetEl.classList.add('exp-modal-sheet');
      }
      const rootEl = modalEl.querySelector('#exp-delivery-modal-root');

      function formatTimeStr() {
        return `${String(selectedHour).padStart(2, '0')}:${String(selectedMinute).padStart(2, '0')} ${selectedAmPm}`;
      }

      function formatSummaryDateStr(iso) {
        const meta = parseSelectedDateMeta(iso);
        return `${meta.weekday3}, ${meta.day} ${meta.monthYearLabel}`;
      }

      function formatSavedValueStr(iso) {
        const meta = parseSelectedDateMeta(iso);
        const tStr = formatTimeStr();
        if (iso === todayIso) {
          return `Today, ${tStr}`;
        }
        if (iso === addDaysToIso(todayIso, 1)) {
          return `Tomorrow, ${tStr}`;
        }
        return `${meta.weekday3}, ${meta.day} ${monthsShort[meta.month]} ${meta.year}, ${tStr}`;
      }

      const WHEEL_ITEM_H = 34;
      const WHEEL_COPIES = 5;

      function buildCircularWheelItems(arr, dataAttrName) {
        let out = '<div class="exp-wheel-spacer" aria-hidden="true"></div>';
        for (let copy = 0; copy < WHEEL_COPIES; copy++) {
          for (let i = 0; i < arr.length; i++) {
            const val = arr[i];
            out += `<button type="button" class="exp-wheel-item" ${dataAttrName}="${val}" data-wheel-idx="${copy * arr.length + i}">${String(val).padStart(2, '0')}</button>`;
          }
        }
        out += '<div class="exp-wheel-spacer" aria-hidden="true"></div>';
        return out;
      }

      function updateLiveSummaryTime() {
        const timeEl = rootEl.querySelector('#exp-summary-time-text');
        if (timeEl) {
          timeEl.textContent = formatTimeStr();
        }
      }

      function renderModalContent() {
        if (!baseDates.includes(selectedDateIso)) {
          baseDates[3] = selectedDateIso;
        }
        const hourWheelHtml = buildCircularWheelItems(hoursList, 'data-exp-hour');
        const minuteWheelHtml = buildCircularWheelItems(minutesList, 'data-exp-minute');

        rootEl.innerHTML = `
          <div class="exp-modal-header">
            <div class="exp-modal-header-left">
              <span class="exp-cal-icon-badge">${ICONS.calendar}</span>
              <div>
                <h2 class="exp-modal-title">Expected Delivery</h2>
                <p class="exp-modal-subtitle">Select your preferred delivery date and time.</p>
              </div>
            </div>
            <button type="button" class="exp-close-btn" data-modal-close aria-label="Close Expected Delivery modal">
              ${ICONS.close}
            </button>
          </div>

          <div class="exp-date-strip-row">
            <div class="exp-date-cards-grid">
              ${baseDates
                .map((iso) => {
                  const m = parseSelectedDateMeta(iso);
                  const isSel = iso === selectedDateIso;
                  return `
                    <button
                      type="button"
                      class="exp-date-card ${isSel ? 'selected' : ''}"
                      data-exp-date-iso="${iso}"
                      aria-pressed="${isSel ? 'true' : 'false'}"
                    >
                      <span class="exp-date-wk">${escapeHtml(m.weekday3)}</span>
                      <span class="exp-date-day">${m.day}</span>
                      <span class="exp-date-mon">${escapeHtml(monthsShort[m.month])}</span>
                    </button>
                  `;
                })
                .join('')}
            </div>

            <div class="exp-date-strip-divider"></div>

            <button
              type="button"
              class="exp-pick-date-btn ${pickingCustomDate ? 'active' : ''}"
              id="exp-pick-date-btn"
              aria-label="Pick Date from calendar"
            >
              <span class="exp-pick-date-icon">${ICONS.calendar}</span>
              <span>Pick<br/>Date</span>
            </button>
          </div>

          ${
            pickingCustomDate
              ? `
            <div class="exp-inline-calendar-box">
              <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:8px;">
                <button type="button" class="icon-btn-sm" id="exp-cal-prev">${ICONS.chevronLeft}</button>
                <div style="font-size:13.5px; font-weight:800; color:#0f172a;">
                  ${escapeHtml(parseSelectedDateMeta(`${calViewYear}-${String(calViewMonth + 1).padStart(2, '0')}-01`).monthYearLabel)}
                </div>
                <button type="button" class="icon-btn-sm" id="exp-cal-next">${ICONS.chevronRight}</button>
              </div>
              <div class="calendar-grid-header">
                ${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
                  .map((d) => `<div class="calendar-weekday-cell">${d}</div>`)
                  .join('')}
              </div>
              <div class="calendar-days-grid">
                ${(() => {
                  const firstDay = new Date(calViewYear, calViewMonth, 1).getDay();
                  const totalDays = new Date(calViewYear, calViewMonth + 1, 0).getDate();
                  const cells = [];
                  for (let i = 0; i < firstDay; i++) {
                    cells.push(`<div class="calendar-day-btn muted"></div>`);
                  }
                  for (let d = 1; d <= totalDays; d++) {
                    const iso = `${calViewYear}-${String(calViewMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
                    const isSel = iso === selectedDateIso;
                    const isToday = iso === todayIso;
                    cells.push(`
                      <button
                        type="button"
                        class="calendar-day-btn ${isSel ? 'active' : isToday ? 'today-outline' : ''}"
                        data-exp-cal-pick="${iso}"
                      >
                        <span>${d}</span>
                      </button>
                    `);
                  }
                  return cells.join('');
                })()}
              </div>
            </div>
          `
              : `
            <div class="exp-time-section">
              <div class="exp-time-wheels-wrap">
                <div class="exp-time-col-headers">
                  <span>HOUR</span>
                  <span>MINUTE</span>
                </div>

                <div class="exp-wheels-body">
                  <div class="exp-wheel-highlight-band"></div>
                  <div class="exp-wheel-center-divider"></div>

                  <div class="exp-wheel-col" id="exp-hour-wheel" role="listbox" aria-label="Select Hour">
                    ${hourWheelHtml}
                  </div>

                  <div class="exp-wheel-col" id="exp-minute-wheel" role="listbox" aria-label="Select Minute">
                    ${minuteWheelHtml}
                  </div>
                </div>
              </div>

              <div class="exp-ampm-toggle" role="group" aria-label="Select AM or PM">
                <button
                  type="button"
                  class="exp-ampm-btn ${selectedAmPm === 'AM' ? 'active' : ''}"
                  data-exp-ampm="AM"
                >
                  AM
                </button>
                <button
                  type="button"
                  class="exp-ampm-btn ${selectedAmPm === 'PM' ? 'active' : ''}"
                  data-exp-ampm="PM"
                >
                  PM
                </button>
              </div>
            </div>
          `
          }

          <div class="exp-summary-box">
            <div class="exp-summary-left">
              <span class="exp-summary-icon">${ICONS.calendar}</span>
              <div style="min-width:0;">
                <div class="exp-summary-eyebrow">EXPECTED DELIVERY</div>
                <div class="exp-summary-date" id="exp-summary-date-text">
                  ${escapeHtml(formatSummaryDateStr(selectedDateIso))}
                </div>
              </div>
            </div>
            <div class="exp-summary-divider"></div>
            <div class="exp-summary-right">
              <span class="exp-summary-icon">${ICONS.clock}</span>
              <span class="exp-summary-time" id="exp-summary-time-text">${escapeHtml(formatTimeStr())}</span>
            </div>
          </div>

          <div class="exp-actions-stack">
            <button type="button" class="exp-confirm-btn" id="exp-confirm-btn">
              Confirm Delivery Time
            </button>
            <button type="button" class="exp-cancel-btn" id="exp-cancel-btn" data-modal-close>
              Cancel
            </button>
          </div>
        `;

        // Bind date cards
        rootEl.querySelectorAll('[data-exp-date-iso]').forEach((btn) => {
          btn.addEventListener('click', () => {
            selectedDateIso = btn.getAttribute('data-exp-date-iso');
            pickingCustomDate = false;
            renderModalContent();
          });
        });

        // Bind Pick Date button
        const pickDateBtn = rootEl.querySelector('#exp-pick-date-btn');
        if (pickDateBtn) {
          pickDateBtn.addEventListener('click', () => {
            pickingCustomDate = !pickingCustomDate;
            const parsedSel = parseSelectedDateMeta(selectedDateIso);
            calViewYear = parsedSel.year;
            calViewMonth = parsedSel.month;
            renderModalContent();
          });
        }

        // Bind inline calendar navigation & date selection
        const prevBtn = rootEl.querySelector('#exp-cal-prev');
        if (prevBtn) {
          prevBtn.addEventListener('click', () => {
            calViewMonth--;
            if (calViewMonth < 0) {
              calViewMonth = 11;
              calViewYear--;
            }
            renderModalContent();
          });
        }
        const nextBtn = rootEl.querySelector('#exp-cal-next');
        if (nextBtn) {
          nextBtn.addEventListener('click', () => {
            calViewMonth++;
            if (calViewMonth > 11) {
              calViewMonth = 0;
              calViewYear++;
            }
            renderModalContent();
          });
        }
        rootEl.querySelectorAll('[data-exp-cal-pick]').forEach((btn) => {
          btn.addEventListener('click', () => {
            selectedDateIso = btn.getAttribute('data-exp-cal-pick');
            if (!baseDates.includes(selectedDateIso)) {
              baseDates[3] = selectedDateIso;
            }
            pickingCustomDate = false;
            renderModalContent();
          });
        });

        function setupScrollWheel(colEl, list, dataAttr, getCurrentVal, onValueChange) {
          if (!colEl) return;
          const items = Array.from(colEl.querySelectorAll('.exp-wheel-item'));
          const len = list.length;
          const midCopyOffset = Math.floor(WHEEL_COPIES / 2) * len;
          let settleTimer = null;
          let rafId = null;
          let isAdjusting = false;
          let dragActive = false;
          let dragMoved = false;
          let dragStartY = 0;
          let dragStartScroll = 0;

          function applyVisualClasses(centerIdx) {
            for (let i = 0; i < items.length; i++) {
              const dist = Math.abs(i - centerIdx);
              const el = items[i];
              el.classList.remove('selected', 'offset-1', 'offset-2');
              if (dist === 0) {
                el.classList.add('selected');
                el.setAttribute('aria-selected', 'true');
              } else {
                el.setAttribute('aria-selected', 'false');
                if (dist === 1) el.classList.add('offset-1');
                else if (dist === 2) el.classList.add('offset-2');
              }
            }
          }

          function recenterIfNeeded(centerIdx) {
            const valueIdx = ((centerIdx % len) + len) % len;
            const targetMidIdx = midCopyOffset + valueIdx;
            if (centerIdx < len || centerIdx >= (WHEEL_COPIES - 1) * len) {
              isAdjusting = true;
              colEl.scrollTop = targetMidIdx * WHEEL_ITEM_H;
              applyVisualClasses(targetMidIdx);
              requestAnimationFrame(() => { isAdjusting = false; });
              return targetMidIdx;
            }
            return centerIdx;
          }

          function syncFromScroll() {
            if (isAdjusting) return;
            const rawIdx = Math.round(colEl.scrollTop / WHEEL_ITEM_H);
            const clampedIdx = Math.max(0, Math.min(items.length - 1, rawIdx));
            const newVal = Number(items[clampedIdx].getAttribute(dataAttr));
            applyVisualClasses(clampedIdx);
            if (newVal !== getCurrentVal()) {
              onValueChange(newVal);
              updateLiveSummaryTime();
            }
            return clampedIdx;
          }

          // Initialize at middle copy matching current selected value
          const initValIdx = Math.max(0, list.indexOf(getCurrentVal()));
          const initIdx = midCopyOffset + initValIdx;
          colEl.scrollTop = initIdx * WHEEL_ITEM_H;
          applyVisualClasses(initIdx);

          colEl.addEventListener('scroll', () => {
            if (isAdjusting) return;
            if (rafId) cancelAnimationFrame(rafId);
            rafId = requestAnimationFrame(() => {
              const cIdx = syncFromScroll();
              if (cIdx !== undefined) {
                recenterIfNeeded(cIdx);
              }
            });
            if (settleTimer) clearTimeout(settleTimer);
            settleTimer = setTimeout(() => {
              if (dragActive) return;
              const rawIdx = Math.round(colEl.scrollTop / WHEEL_ITEM_H);
              const clampedIdx = Math.max(0, Math.min(items.length - 1, rawIdx));
              const alignedTop = clampedIdx * WHEEL_ITEM_H;
              if (Math.abs(colEl.scrollTop - alignedTop) > 1) {
                colEl.scrollTo({ top: alignedTop, behavior: 'smooth' });
              }
              const settledIdx = recenterIfNeeded(clampedIdx);
              const newVal = Number(items[settledIdx].getAttribute(dataAttr));
              if (newVal !== getCurrentVal()) {
                onValueChange(newVal);
                updateLiveSummaryTime();
              }
            }, 95);
          }, { passive: true });

          // Click any visible item to scroll smoothly to it
          items.forEach((btn, idx) => {
            btn.addEventListener('click', (e) => {
              if (dragMoved) {
                e.preventDefault();
                dragMoved = false;
                return;
              }
              colEl.scrollTo({ top: idx * WHEEL_ITEM_H, behavior: 'smooth' });
            });
          });

          // Desktop mouse drag support (does not interfere with native touch)
          colEl.addEventListener('mousedown', (e) => {
            if (e.button !== 0) return;
            dragActive = true;
            dragMoved = false;
            dragStartY = e.clientY;
            dragStartScroll = colEl.scrollTop;
            colEl.classList.add('is-dragging');
          });

          const onMouseMove = (e) => {
            if (!dragActive) return;
            const dy = e.clientY - dragStartY;
            if (Math.abs(dy) > 3) dragMoved = true;
            colEl.scrollTop = dragStartScroll - dy;
          };

          const onMouseUp = () => {
            if (!dragActive) return;
            dragActive = false;
            colEl.classList.remove('is-dragging');
            const rawIdx = Math.round(colEl.scrollTop / WHEEL_ITEM_H);
            const clampedIdx = Math.max(0, Math.min(items.length - 1, rawIdx));
            colEl.scrollTo({ top: clampedIdx * WHEEL_ITEM_H, behavior: 'smooth' });
          };

          window.addEventListener('mousemove', onMouseMove);
          window.addEventListener('mouseup', onMouseUp);
        }

        setupScrollWheel(
          rootEl.querySelector('#exp-hour-wheel'),
          hoursList,
          'data-exp-hour',
          () => selectedHour,
          (v) => { selectedHour = v; }
        );

        setupScrollWheel(
          rootEl.querySelector('#exp-minute-wheel'),
          minutesList,
          'data-exp-minute',
          () => selectedMinute,
          (v) => { selectedMinute = v; }
        );

        // Bind AM/PM buttons (in-place update so wheels never reset scroll)
        rootEl.querySelectorAll('[data-exp-ampm]').forEach((btn) => {
          btn.addEventListener('click', () => {
            selectedAmPm = btn.getAttribute('data-exp-ampm');
            rootEl.querySelectorAll('[data-exp-ampm]').forEach((b) => {
              b.classList.toggle('active', b.getAttribute('data-exp-ampm') === selectedAmPm);
            });
            updateLiveSummaryTime();
          });
        });

        // Bind Confirm Delivery Time
        const confirmBtn = rootEl.querySelector('#exp-confirm-btn');
        if (confirmBtn) {
          confirmBtn.addEventListener('click', () => {
            const finalVal = formatSavedValueStr(selectedDateIso);
            Modal.close();
            if (typeof onConfirmDelivery === 'function') {
              onConfirmDelivery(finalVal, selectedDateIso);
            }
          });
        }
      }

      renderModalContent();
    }
  });
}

/**
 * Interactive Home Dashboard Calendar Modal (Requirement 10 & 1000203889.jpg)
 */

function openDashboardCalendarModal() {
  const bp = AppState.data.businessProfile || {};
  const todayIso = getLocalTodayIso();
  const todayMeta = parseSelectedDateMeta(todayIso);
  let activeIso = bp.selectedDateIso || todayIso;
  let parsed = parseSelectedDateMeta(activeIso);
  let viewYear = parsed.year;
  let viewMonth = parsed.month;

  const monthsFull = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  Modal.open({
    title: 'Select Workshop Date',
    centered: true,
    bodyHtml: `
      <div>
        <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:10px;">
          <button type="button" class="icon-btn-sm" id="cal-prev-month-btn" aria-label="Previous Month">
            ${ICONS.chevronLeft}
          </button>
          <div id="cal-month-title" style="font-size:15px; font-weight:900; color:var(--color-text);"></div>
          <button type="button" class="icon-btn-sm" id="cal-next-month-btn" aria-label="Next Month">
            ${ICONS.chevronRight}
          </button>
        </div>

        <div class="calendar-grid-header">
          ${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
            .map((d) => `<div class="calendar-weekday-cell">${d}</div>`)
            .join('')}
        </div>

        <div class="calendar-days-grid" id="cal-days-container" style="margin-bottom:14px;"></div>

        <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; border-top:1px solid var(--color-border-subtle); padding-top:12px;">
          <button type="button" class="btn btn-outline btn-pill" id="calendar-today-btn" style="flex:1;">
            Today (${escapeHtml(todayMeta.shortButtonLabel)})
          </button>
          <button type="button" class="btn btn-primary btn-pill" id="calendar-done-btn" style="flex:1.2;">
            Done
          </button>
        </div>
      </div>
    `,
    onMount(modalEl) {
      const monthTitleEl = modalEl.querySelector('#cal-month-title');
      const daysContainer = modalEl.querySelector('#cal-days-container');

      function renderCalendarGrid() {
        monthTitleEl.textContent = `${monthsFull[viewMonth]} ${viewYear}`;
        const firstDayIdx = new Date(viewYear, viewMonth, 1).getDay();
        const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();

        const cells = [];
        for (let i = 0; i < firstDayIdx; i++) {
          cells.push(`<div class="calendar-day-btn muted"></div>`);
        }

        for (let d = 1; d <= daysInMonth; d++) {
          const iso = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
          const meta = parseSelectedDateMeta(iso);
          const isToday = iso === todayIso;
          const hasJobs = AppState.data.jobs.some(
            (j) => getJobCreatedDateIso(j) === iso || getJobCompletedDateIso(j) === iso
          );
          const isSelected = iso === activeIso;
          cells.push(`
            <button
              type="button"
              class="calendar-day-btn ${isSelected ? 'active' : isToday ? 'today-outline' : ''}"
              data-cal-iso="${iso}"
              aria-label="${escapeHtml(meta.fullLabel)}"
            >
              <span>${d}</span>
              ${hasJobs ? '<span class="calendar-day-dot"></span>' : ''}
            </button>
          `);
        }

        daysContainer.innerHTML = cells.join('');
        daysContainer.querySelectorAll('[data-cal-iso]').forEach((btn) => {
          btn.addEventListener('click', () => {
            activeIso = btn.getAttribute('data-cal-iso');
            renderCalendarGrid();
          });
        });
      }

      modalEl.querySelector('#cal-prev-month-btn').addEventListener('click', () => {
        viewMonth--;
        if (viewMonth < 0) {
          viewMonth = 11;
          viewYear--;
        }
        renderCalendarGrid();
      });

      modalEl.querySelector('#cal-next-month-btn').addEventListener('click', () => {
        viewMonth++;
        if (viewMonth > 11) {
          viewMonth = 0;
          viewYear++;
        }
        renderCalendarGrid();
      });

      modalEl.querySelector('#calendar-today-btn').addEventListener('click', () => {
        activeIso = todayIso;
        viewYear = todayMeta.year;
        viewMonth = todayMeta.month;
        AppState.setSelectedDashboardDate(todayIso, todayMeta.formattedShort, todayMeta.fullLabel, false);
        Modal.close();
        Router.renderCurrent();
      });

      modalEl.querySelector('#calendar-done-btn').addEventListener('click', () => {
        const meta = parseSelectedDateMeta(activeIso);
        AppState.setSelectedDashboardDate(activeIso, meta.formattedShort, meta.fullLabel, activeIso !== todayIso);
        Modal.close();
        Router.renderCurrent();
      });

      renderCalendarGrid();
    }
  });
}

/**
 * Renders the mobile bottom navigation bar filtered by user permissions
 */

function renderDashboardPage(container) {
  const { businessProfile, jobs } = AppState.data;

  const todayIso = getLocalTodayIso();
  const activeDateIso = businessProfile.selectedDateIso || todayIso;
  const dateMeta = parseSelectedDateMeta(activeDateIso);
  const selectedDateStr = dateMeta.formattedShort;
  const isCustomDateSelected = Boolean(businessProfile.calendarDateFilterActive && activeDateIso !== todayIso);

  const targetDateIso = isCustomDateSelected ? activeDateIso : todayIso;
  const {
    todaysServicesCount,
    pendingServicesCount,
    completedServicesCount
  } = computeDashboardServiceMetrics(jobs, targetDateIso);

  const scopedJobs = isCustomDateSelected
    ? jobs.filter((j) => getJobCreatedDateIso(j) === targetDateIso || getJobCompletedDateIso(j) === targetDateIso)
    : jobs;

  // Automatic daily rollover watcher: refreshes Home Dashboard automatically when a new day starts
  if (typeof window !== 'undefined' && !window.__gfDailyRolloverWatcherBound) {
    window.__gfDailyRolloverWatcherBound = true;
    window.__gfLastKnownTodayIso = todayIso;
    const checkDailyRollover = () => {
      const currentIso = getLocalTodayIso();
      if (currentIso !== window.__gfLastKnownTodayIso) {
        window.__gfLastKnownTodayIso = currentIso;
        if (AppState.data && AppState.data.businessProfile && !AppState.data.businessProfile.calendarDateFilterActive) {
          AppState.data.businessProfile.selectedDateIso = currentIso;
          AppState.data.businessProfile.selectedDateFormatted = parseSelectedDateMeta(currentIso).formattedShort;
        }
        if (AppState.currentRoute === 'dashboard') {
          Router.renderCurrent();
        }
      }
    };
    setInterval(checkDailyRollover, 60 * 1000);
    if (typeof document !== 'undefined') {
      document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') checkDailyRollover();
      });
    }
  }

  const activeJobs = scopedJobs.slice(0, 3);
  container.innerHTML = `
    <div class="page-container">
      ${renderTopHeader({
        eyebrow: null,
        greeting: null,
        title: 'Workshop View',
        subtitle: 'Daily operations & service tracking',
        isDashboardHeader: true
      })}

      <div class="dashboard-row-3 gf-summary-cards-row" role="region" aria-label="Daily workshop summary">
        <div class="dashboard-stat-card white-summary-card clickable" data-goto-services="All">
          <span class="dashboard-stat-icon summary-icon-badge blue">${ICONS.wrench}</span>
          <span class="dashboard-stat-label summary-metric-label">Today's Services</span>
          <span class="dashboard-stat-value summary-metric-value" id="metric-total-services">${String(todaysServicesCount).padStart(2, '0')}</span>
        </div>

        <div class="dashboard-stat-card white-summary-card clickable" data-goto-services="In-progress">
          <span class="dashboard-stat-icon summary-icon-badge orange">${ICONS.clock}</span>
          <span class="dashboard-stat-label summary-metric-label">Pending Services</span>
          <span class="dashboard-stat-value summary-metric-value" id="metric-pending-services">${String(pendingServicesCount).padStart(2, '0')}</span>
        </div>

        <div class="dashboard-stat-card white-summary-card clickable" data-goto-services="Ready" id="dashboard-completed-services-card">
          <span class="dashboard-stat-icon summary-icon-badge green">${ICONS.checkCircle}</span>
          <span class="dashboard-stat-label summary-metric-label" id="dash-completed-services-label">Completed Services</span>
          <span class="dashboard-stat-value summary-metric-value" id="metric-completed-services">${String(completedServicesCount).padStart(2, '0')}</span>
        </div>
      </div>

      <div class="dashboard-primary-actions">
        <button
          type="button"
          class="btn btn-primary btn-pill"
          id="home-new-service-btn"
        >
          ${ICONS.clipboardPlus}
          <span>New Service Entry</span>
        </button>

        <button
          type="button"
          class="btn btn-primary btn-pill"
          id="home-add-customer-btn"
        >
          ${ICONS.userPlus}
          <span>Add Customer</span>
        </button>
      </div>

      <div class="dashboard-columns">
        <section class="card" aria-labelledby="active-bay-heading">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:12px;">
            <div>
              <h2 class="section-title" id="active-bay-heading">
                <span style="color:var(--color-primary); display:inline-flex;">${ICONS.wrench}</span>
                <span>Active Service Jobs</span>
              </h2>
              <p class="page-subtitle">Recent vehicles in the workshop</p>
            </div>
            <button
              type="button"
              data-goto-services="All"
              style="font-size:var(--text-xs); font-weight:700; color:var(--color-primary); display:inline-flex; align-items:center; gap:3px;"
            >
              <span>View All</span>
              ${ICONS.chevronRight}
            </button>
          </div>

          <div style="display:flex; flex-direction:column; gap:10px;">
            ${
              activeJobs.length === 0
                ? `<div style="padding:18px 12px; text-align:center; font-size:12px; color:var(--color-muted); background:var(--color-surface-subtle); border-radius:12px;">
                    No service visits recorded for <strong>${escapeHtml(selectedDateStr)}</strong>.
                  </div>`
                : activeJobs
                    .map(
                (job) => `
              <div
                class="staff-directory-card"
                style="margin-bottom:0; padding:12px;"
                data-open-job-customer="${job.customerId}"
              >
                <div class="staff-directory-left">
                  <div class="vehicle-icon-box">${getVehicleIcon(job.vehicleType)}</div>
                  <div style="min-width:0;">
                    <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                      <span style="font-weight:800; font-size:var(--text-sm); color:var(--color-text);">${escapeHtml(job.id)}</span>
                      <span style="font-size:var(--text-xs); color:var(--color-primary); font-weight:700;">${escapeHtml(job.vehicleNumber)}</span>
                    </div>
                    <div style="font-size:var(--text-xs); color:var(--color-muted); margin-top:2px;">
                      ${escapeHtml(job.customerName)} • ${escapeHtml(job.vehicleModel)}
                    </div>
                  </div>
                </div>
                <div class="staff-directory-right">
                  ${renderStatusBadge(job.status)}
                  <span class="text-muted">${ICONS.chevronRight}</span>
                </div>
              </div>
            `
              )
                    .join('')
            }
          </div>
        </section>

      </div>
    </div>
  `;

  bindDashboardEvents(container);
}

function bindDashboardEvents(container) {
  // Primary Action 1: New Service Entry -> navigates to New Service Visit form
  const newServiceBtn = container.querySelector('#home-new-service-btn');
  if (newServiceBtn) {
    newServiceBtn.addEventListener('click', () => {
      Router.navigate('new-service');
    });
  }

  // Primary Action 2: Add Customer -> navigates to Add Customer form
  const addCustomerBtn = container.querySelector('#home-add-customer-btn');
  if (addCustomerBtn) {
    addCustomerBtn.addEventListener('click', () => {
      Router.navigate('add-customer');
    });
  }

  // Summary cards navigation
  container.querySelectorAll('[data-goto-services]').forEach((el) => {
    el.addEventListener('click', () => {
      AppState.filters.servicesStatus = el.getAttribute('data-goto-services') || 'All';
      Router.navigate('services');
    });
  });

  // Active job clicks
  container.querySelectorAll('[data-open-job-customer]').forEach((el) => {
    el.addEventListener('click', () => {
      const customerId = el.getAttribute('data-open-job-customer');
      Router.navigate('customer-profile', { customerId });
    });
  });

}

let draftCustomer = null;

function createEmptyVehicle(type = 'Bike') {
  return {
    tempId: 'TMP-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
    type,
    regNumber: '',
    brand: '',
    model: '',
    year: '',
    notes: ''
  };
}
function renderAddCustomerPage(container, params = {}) {
  const editCustomer = params.editCustomerId ? AppState.getCustomerById(params.editCustomerId) : null;

  if (!draftCustomer || draftCustomer._editId !== (editCustomer ? editCustomer.id : null)) {
    if (editCustomer) {
      draftCustomer = {
        _editId: editCustomer.id,
        id: editCustomer.id,
        name: editCustomer.name,
        phone: editCustomer.phone.replace(/^\+91\s*/, ''),
        email: editCustomer.email || '',
        address: editCustomer.address || '',
        vehicles: editCustomer.vehicles.map((v, i) => ({
          tempId: v.id || `TMP-${i}`,
          id: v.id,
          type: v.type || 'Bike',
          regNumber: v.regNumber || '',
          brand: v.brand || '',
          model: v.model || '',
          year: v.year || '',
          notes: v.notes || ''
        }))
      };
    } else {
      draftCustomer = {
        _editId: null,
        id: null,
        name: '',
        phone: '',
        email: '',
        address: '',
        vehicles: [createEmptyVehicle('Bike')]
      };
    }
  }

  container.innerHTML = `
    <div class="page-container">
      <header class="subpage-header">
        <div class="subpage-header-left">
          <button
            type="button"
            class="back-btn"
            id="add-cust-back-btn"
            aria-label="Go back"
          >
            ${ICONS.chevronLeft}
          </button>
          <div>
            <h1 class="page-title">${editCustomer ? 'Edit Customer' : 'Add Customer'}</h1>
            <p class="page-subtitle">Save customer details and vehicles</p>
          </div>
        </div>
      </header>

      <form id="add-customer-page-form" novalidate>
        <section class="card">
          <h2 class="section-title" style="margin-bottom:14px;">Customer Details</h2>

          <div class="form-group">
            <label class="form-label" for="cust-full-name">Full Name <span class="required">*</span></label>
            <div class="input-wrapper">
              <span class="input-icon-left">${ICONS.user}</span>
              <input
                type="text"
                id="cust-full-name"
                class="form-input with-left-icon"
                placeholder="Enter customer name"
                value="${escapeHtml(draftCustomer.name)}"
                required
              />
            </div>
          </div>

          <div class="form-group">
            <label class="form-label" for="cust-mobile">Mobile Number <span class="required">*</span></label>
            <div class="input-wrapper">
              <span class="input-prefix-box">
                ${ICONS.phone}
                <span>+91</span>
              </span>
              <input
                type="tel"
                id="cust-mobile"
                class="form-input with-phone-prefix"
                placeholder="Enter 10-digit mobile number"
                maxlength="12"
                value="${escapeHtml(draftCustomer.phone)}"
                required
              />
            </div>
          </div>

          <div class="form-group">
            <label class="form-label" for="cust-email">Email <span class="optional">(Optional)</span></label>
            <div class="input-wrapper">
              <span class="input-icon-left">${ICONS.mail}</span>
              <input
                type="email"
                id="cust-email"
                class="form-input with-left-icon"
                placeholder="Enter email address"
                value="${escapeHtml(draftCustomer.email)}"
              />
            </div>
          </div>

          <div class="form-group" style="margin-bottom:0;">
            <label class="form-label" for="cust-address">Address <span class="optional">(Optional)</span></label>
            <div class="input-wrapper">
              <span class="input-icon-left">${ICONS.mapPin}</span>
              <input
                type="text"
                id="cust-address"
                class="form-input with-left-icon"
                placeholder="Enter address"
                value="${escapeHtml(draftCustomer.address)}"
              />
            </div>
          </div>
        </section>

        <div style="margin:18px 0 10px;">
          <h2 class="section-title">Vehicle Details</h2>
          <p class="page-subtitle">Add one or more vehicles owned by this customer</p>
        </div>

        <div id="vehicles-list-container">
          ${draftCustomer.vehicles
            .map(
              (v, index) => `
            <div class="vehicle-entry-card" data-vehicle-index="${index}">
              <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:12px;">
                <div style="display:flex; align-items:center; gap:10px;">
                  <div class="vehicle-icon-box" style="border-radius:50%; width:42px; height:42px;">
                    ${getVehicleIcon(v.type)}
                  </div>
                  <span style="font-size:var(--text-base); font-weight:800; color:var(--color-text);">
                    Vehicle ${index + 1}
                  </span>
                </div>
                ${
                  draftCustomer.vehicles.length > 1
                    ? `<button
                        type="button"
                        class="icon-btn-danger"
                        data-remove-vehicle="${index}"
                        aria-label="Remove Vehicle ${index + 1}"
                      >
                        ${ICONS.trash}
                      </button>`
                    : ''
                }
              </div>

              <div class="vehicle-type-selector" role="radiogroup" aria-label="Select vehicle type">
                ${['Bike', 'Scooter', 'Car']
                  .map(
                    (typeOpt) => `
                  <button
                    type="button"
                    class="vehicle-type-btn ${v.type === typeOpt ? 'active' : ''}"
                    data-select-vtype="${typeOpt}"
                    data-vindex="${index}"
                  >
                    ${getVehicleIcon(typeOpt)}
                    <span>${typeOpt}</span>
                  </button>
                `
                  )
                  .join('')}
              </div>

              <div class="form-group">
                <label class="form-label">Vehicle Registration Number <span class="required">*</span></label>
                <div class="input-wrapper">
                  <span class="input-icon-left">${ICONS.gridHash}</span>
                  <input
                    type="text"
                    class="form-input with-left-icon v-reg-input"
                    data-vindex="${index}"
                    placeholder="e.g. MH09AB1234"
                    autocapitalize="characters"
                    autocomplete="off"
                    spellcheck="false"
                    style="text-transform:uppercase;"
                    value="${escapeHtml(normalizeVehicleRegNumber(v.regNumber))}"
                    required
                  />
                </div>
              </div>

              <div class="form-row-2">
                <div class="form-group">
                  <label class="form-label">Brand <span class="required">*</span></label>
                  <div class="input-wrapper">
                    <span class="input-icon-left">${ICONS.tag}</span>
                    <input
                      type="text"
                      class="form-input with-left-icon v-brand-input"
                      data-vindex="${index}"
                      placeholder="e.g. Honda"
                      value="${escapeHtml(v.brand)}"
                      required
                    />
                  </div>
                </div>

                <div class="form-group">
                  <label class="form-label">Model <span class="optional">(Optional)</span></label>
                  <div class="input-wrapper">
                    <span class="input-icon-left">${ICONS.car}</span>
                    <input
                      type="text"
                      class="form-input with-left-icon v-model-input"
                      data-vindex="${index}"
                      placeholder="e.g. Activa 6G"
                      value="${escapeHtml(v.model)}"
                    />
                  </div>
                </div>
              </div>

              <div class="form-row-2">
                <div class="form-group" style="margin-bottom:0;">
                  <label class="form-label">Year <span class="optional">(Optional)</span></label>
                  <div class="input-wrapper">
                    <span class="input-icon-left">${ICONS.calendar}</span>
                    <input
                      type="text"
                      class="form-input with-left-icon v-year-input"
                      data-vindex="${index}"
                      placeholder="e.g. 2022"
                      maxlength="4"
                      value="${escapeHtml(v.year)}"
                    />
                  </div>
                </div>

                <div class="form-group" style="margin-bottom:0;">
                  <label class="form-label">Notes <span class="optional">(Optional)</span></label>
                  <div class="input-wrapper">
                    <span class="input-icon-left">${ICONS.fileText}</span>
                    <input
                      type="text"
                      class="form-input with-left-icon v-notes-input"
                      data-vindex="${index}"
                      placeholder="Additional vehicle details"
                      value="${escapeHtml(v.notes)}"
                    />
                  </div>
                </div>
              </div>
            </div>
          `
            )
            .join('')}
        </div>

        <div id="add-customer-error" class="form-error-msg" style="margin-bottom:10px;" hidden></div>

        <button
          type="button"
          class="btn btn-outline btn-pill btn-block"
          id="add-another-vehicle-btn"
          style="margin-bottom:12px;"
        >
          ${ICONS.plus}
          <span>Add Another Vehicle</span>
        </button>

        <button
          type="submit"
          class="btn btn-primary btn-lg btn-block"
          style="margin-bottom:12px;"
        >
          ${ICONS.save}
          <span>Save Customer</span>
        </button>

        <button
          type="button"
          class="btn btn-neutral-outline btn-lg btn-block"
          id="cancel-add-customer-btn"
        >
          Cancel
        </button>
      </form>
    </div>
  `;

  bindAddCustomerEvents(container, params);
}

function syncDraftFromInputs(container) {
  if (!draftCustomer) return;
  const nameEl = container.querySelector('#cust-full-name');
  const mobileEl = container.querySelector('#cust-mobile');
  const emailEl = container.querySelector('#cust-email');
  const addressEl = container.querySelector('#cust-address');

  if (nameEl) draftCustomer.name = nameEl.value;
  if (mobileEl) draftCustomer.phone = mobileEl.value;
  if (emailEl) draftCustomer.email = emailEl.value;
  if (addressEl) draftCustomer.address = addressEl.value;

  container.querySelectorAll('.vehicle-entry-card').forEach((card) => {
    const idx = Number(card.getAttribute('data-vehicle-index'));
    if (!draftCustomer.vehicles[idx]) return;
    draftCustomer.vehicles[idx].regNumber = card.querySelector('.v-reg-input').value;
    draftCustomer.vehicles[idx].brand = card.querySelector('.v-brand-input').value;
    draftCustomer.vehicles[idx].model = card.querySelector('.v-model-input').value;
    draftCustomer.vehicles[idx].year = card.querySelector('.v-year-input').value;
    draftCustomer.vehicles[idx].notes = card.querySelector('.v-notes-input').value;
  });
}

function bindAddCustomerEvents(container, params) {
  const goBack = () => {
    draftCustomer = null;
    if (params.returnTo) {
      Router.navigate(params.returnTo, params);
    } else {
      Router.navigate('customers');
    }
  };

  container.querySelector('#add-cust-back-btn').addEventListener('click', goBack);
  container.querySelector('#cancel-add-customer-btn').addEventListener('click', goBack);

  // Switch vehicle type (Bike | Scooter | Car)
  container.querySelectorAll('[data-select-vtype]').forEach((btn) => {
    btn.addEventListener('click', () => {
      syncDraftFromInputs(container);
      const idx = Number(btn.getAttribute('data-vindex'));
      const newType = btn.getAttribute('data-select-vtype');
      if (draftCustomer.vehicles[idx]) {
        draftCustomer.vehicles[idx].type = newType;
      }
      renderAddCustomerPage(container, params);
    });
  });

  // Add Another Vehicle
  container.querySelector('#add-another-vehicle-btn').addEventListener('click', () => {
    syncDraftFromInputs(container);
    draftCustomer.vehicles.push(createEmptyVehicle('Scooter'));
    renderAddCustomerPage(container, params);
    showToast(`Added Vehicle ${draftCustomer.vehicles.length} entry.`);
  });

  // Remove Vehicle
  container.querySelectorAll('[data-remove-vehicle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      syncDraftFromInputs(container);
      const idx = Number(btn.getAttribute('data-remove-vehicle'));
      if (draftCustomer.vehicles.length > 1) {
        draftCustomer.vehicles.splice(idx, 1);
        renderAddCustomerPage(container, params);
      }
    });
  });

  // Submit / Save Customer
  container.querySelector('#add-customer-page-form').addEventListener('submit', (e) => {
    e.preventDefault();
    syncDraftFromInputs(container);

    const errBox = container.querySelector('#add-customer-error');
    errBox.hidden = true;

    const name = String(draftCustomer.name || '').trim();
    const digits = String(draftCustomer.phone || '').replace(/\D/g, '');
    const email = String(draftCustomer.email || '').trim();

    if (!name) {
      errBox.textContent = 'Customer Full Name is required.';
      errBox.hidden = false;
      return;
    }

    if (digits.length < 10) {
      errBox.textContent = 'Please enter a valid 10-digit mobile number.';
      errBox.hidden = false;
      return;
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      errBox.textContent = 'Please enter a valid email address.';
      errBox.hidden = false;
      return;
    }

    for (let i = 0; i < draftCustomer.vehicles.length; i++) {
      const v = draftCustomer.vehicles[i];
      if (!String(v.regNumber || '').trim()) {
        errBox.textContent = `Please enter the registration number for Vehicle ${i + 1}.`;
        errBox.hidden = false;
        return;
      }
      if (!String(v.brand || '').trim()) {
        errBox.textContent = `Please enter the Brand for Vehicle ${i + 1}.`;
        errBox.hidden = false;
        return;
      }
    }

    const isEditingCustomer = Boolean(draftCustomer && draftCustomer.id);
    const result = AppState.saveCustomerWithVehicles(draftCustomer);
    if (!result.ok) {
      errBox.textContent = result.error;
      errBox.hidden = false;
      showToast(result.error, 'danger');
      return;
    }

    draftCustomer = null;
    showToast(isEditingCustomer ? 'Customer details updated successfully' : 'Customer added successfully');

    if (params.returnTo === 'new-service') {
      Router.navigate('new-service', { customerId: result.customer.id });

    } else {
      Router.navigate('customer-profile', { customerId: result.customer.id });
    }
  });
}

function renderCustomersPage(container) {
  const { customers, jobs } = AppState.data;
  const query = (AppState.filters.customersQuery || '').trim().toLowerCase();
  const statusFilter = AppState.filters.customersStatus || 'All';

  const filteredCustomers = customers.filter((c) => {
    const job = jobs.find((j) => j.id === c.currentJobId) || { status: 'Ready' };
    const matchesStatus = statusFilter === 'All' || job.status === statusFilter;
    const matchesVehicle = (c.vehicles || []).some(
      (v) =>
        v.regNumber.toLowerCase().includes(query) ||
        `${v.brand} ${v.model}`.toLowerCase().includes(query)
    );
    const matchesQuery =
      !query ||
      c.name.toLowerCase().includes(query) ||
      c.id.toLowerCase().includes(query) ||
      c.phone.toLowerCase().includes(query) ||
      matchesVehicle ||
      (c.currentJobId && c.currentJobId.toLowerCase().includes(query));
    return matchesStatus && matchesQuery;
  });

  const totalVehiclesCount = customers.reduce((sum, c) => sum + (c.vehicles ? c.vehicles.length : 1), 0);

  container.innerHTML = `
    <div class="page-container">
      ${renderTopHeader({
        eyebrow: null,
        title: 'Customers',
        subtitle: 'Manage your customers & vehicles'
      })}

      <div class="search-bar-wrap">
        <div class="search-input-box">
          ${ICONS.search}
          <input
            type="search"
            id="customer-search-input"
            class="search-input"
            placeholder="Search name, phone or vehicle..."
            value="${escapeHtml(AppState.filters.customersQuery)}"
            aria-label="Search customers by name, phone or vehicle"
          />
        </div>
        <button
          type="button"
          class="filter-btn ${statusFilter !== 'All' ? 'active' : ''}"
          id="customer-filter-btn"
          aria-label="Filter customers by service status"
        >
          ${ICONS.filter}
        </button>
      </div>

      <div class="customers-toolbar">
        <div class="customer-counts-row">
          <div class="count-pill">
            <span style="color:var(--color-primary); display:inline-flex;">${ICONS.users}</span>
            <span><strong style="color:var(--color-text);">${customers.length}</strong> Customers</span>
          </div>

          <div class="count-pill">
            <span style="color:var(--color-primary); display:inline-flex;">${ICONS.car}</span>
            <span><strong style="color:var(--color-text);">${totalVehiclesCount}</strong> Vehicles</span>
          </div>
        </div>

        <button type="button" class="btn btn-primary btn-pill" id="add-customer-btn">
          ${ICONS.plus}
          <span>Add Customer</span>
        </button>
      </div>

      ${
        filteredCustomers.length === 0
          ? `
        <div class="card empty-state">
          <p style="font-weight:700; color:var(--color-text); margin-bottom:4px;">No customers match your search</p>
          <p style="font-size:var(--text-xs); margin-bottom:14px;">Try searching by another name, phone number, or registration.</p>
          <button type="button" class="btn btn-soft-blue" id="reset-customer-search-btn">Reset Filters</button>
        </div>
      `
          : `
        <div class="cards-grid-responsive">
          ${filteredCustomers.map((customer) => renderCustomerCard(customer, jobs)).join('')}
        </div>
      `
      }
    </div>
  `;

  bindCustomersEvents(container);
}

function renderCustomerCard(customer, jobs) {
  const vehicleCount = Array.isArray(customer.vehicles) && customer.vehicles.length > 0
    ? customer.vehicles.length
    : (customer.vehicleNumber ? 1 : 0);
  const vehicleLabel = `${vehicleCount} ${vehicleCount === 1 ? 'Vehicle' : 'Vehicles'}`;
  const lastVisitLabel = customer.lastServiceDate || 'No visits yet';

  return `
    <article
      class="cust-card-v2"
      data-customer-card="${escapeHtml(customer.id)}"
      role="button"
      tabindex="0"
      aria-label="Open customer profile for ${escapeHtml(customer.name)}"
    >
      <div class="cust-card-v2-left">
        <div class="cust-card-v2-avatar">${escapeHtml(customer.initials || getInitials(customer.name))}</div>
      </div>

      <div class="cust-card-v2-mid">
        <div class="cust-card-v2-row1">
          <h2 class="cust-card-v2-name">${escapeHtml(customer.name)}</h2>
          <span class="cust-card-v2-id">${escapeHtml(customer.id)}</span>
        </div>
        <div class="cust-card-v2-meta">
          ${ICONS.phone}
          <span>${escapeHtml(customer.phone || '')}</span>
        </div>
        <div class="cust-card-v2-meta">
          ${ICONS.car || getVehicleIcon(customer.vehicleType || 'Car')}
          <span>${escapeHtml(vehicleLabel)}</span>
          <span class="cust-card-v2-sep">|</span>
          <span>Last Visit: ${escapeHtml(lastVisitLabel)}</span>
        </div>
      </div>

      <span class="cust-card-v2-right">${ICONS.chevronRight}</span>
    </article>
  `;
}

function bindCustomersEvents(container) {
  const searchInput = container.querySelector('#customer-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      AppState.filters.customersQuery = e.target.value;
      renderCustomersPage(container);
      const refocused = container.querySelector('#customer-search-input');
      if (refocused) {
        refocused.focus();
        refocused.setSelectionRange(refocused.value.length, refocused.value.length);
      }
    });
  }

  const resetBtn = container.querySelector('#reset-customer-search-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      AppState.filters.customersQuery = '';
      AppState.filters.customersStatus = 'All';
      renderCustomersPage(container);
    });
  }

  const filterBtn = container.querySelector('#customer-filter-btn');
  if (filterBtn) {
    filterBtn.addEventListener('click', () => {
      Modal.open({
        title: 'Filter Customers by Active Service Status',
        bodyHtml: `
          <div style="display:flex; flex-direction:column; gap:8px;">
            ${['All', 'Received', 'In-progress', 'Ready']
              .map(
                (st) => `
              <button type="button" class="btn ${AppState.filters.customersStatus === st ? 'btn-primary' : 'btn-outline'} btn-block" data-cust-status="${st}">
                ${st === 'All' ? 'All Customers' : `Status: ${st}`}
              </button>
            `
              )
              .join('')}
          </div>
        `,
        onMount(modalEl) {
          modalEl.querySelectorAll('[data-cust-status]').forEach((b) => {
            b.addEventListener('click', () => {
              AppState.filters.customersStatus = b.getAttribute('data-cust-status');
              Modal.close();
              renderCustomersPage(container);
            });
          });
        }
      });
    });
  }

  const addCustomerBtn = container.querySelector('#add-customer-btn');
  if (addCustomerBtn) {
    addCustomerBtn.addEventListener('click', () => {
      Router.navigate('add-customer');
    });
  }

  container.querySelectorAll('[data-customer-card]').forEach((card) => {
    const openProfile = () => {
      const customerId = card.getAttribute('data-customer-card');
      Router.navigate('customer-profile', { customerId });
    };
    card.addEventListener('click', openProfile);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openProfile();
      }
    });
  });
}

// GarageFlow — Customer Profile (js/pages/customer-profile.js)
// Displays Customer info, all Registered Vehicles (+ Add Vehicle),
// Active Service (Received | In-progress | Ready), and Repeat Visit History

function renderCustomerProfilePage(container, params = {}) {
  const customer = AppState.getCustomerById(params.customerId);
  if (!customer) {
    Router.navigate('customers');
    return;
  }
  const currentJob =
    (params.jobId ? AppState.getJobById(params.jobId) : null) ||
    AppState.getJobById(customer.currentJobId) ||
    AppState.data.jobs.find((j) => j.customerId === customer.id) ||
    null;

  container.innerHTML = `
    <div class="page-container">
      <header class="subpage-header">
        <div class="subpage-header-left">
          <button
            type="button"
            class="back-btn"
            id="profile-back-btn"
            aria-label="Back to Customers list"
          >
            ${ICONS.chevronLeft}
          </button>
          <div style="min-width:0;">
            <div class="eyebrow">CUSTOMER PROFILE • ${escapeHtml(customer.id)}</div>
            <h1 class="page-title">${escapeHtml(customer.name)}</h1>
          </div>
        </div>
        <button
          type="button"
          class="icon-btn"
          id="edit-customer-profile-btn"
          aria-label="Edit customer profile"
        >
          ${ICONS.edit}
        </button>
      </header>

      <section class="card customer-card">
        <div class="customer-card-top">
          <div class="customer-card-identity">
            <div class="avatar avatar-lg">${escapeHtml(customer.initials)}</div>
            <div class="customer-name-group">
              <h2 class="customer-name">${escapeHtml(customer.name)}</h2>
              <div class="customer-phone">
                ${ICONS.phone}
                <span>${escapeHtml(customer.phone)}</span>
              </div>
              ${
                customer.address
                  ? `<div style="font-size:var(--text-xs); color:var(--color-muted); margin-top:2px;">${escapeHtml(customer.address)}</div>`
                  : ''
              }
            </div>
          </div>
        </div>

        <div>
          <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:8px;">
            <span style="font-size:var(--text-xs); font-weight:700; color:var(--color-muted); text-transform:uppercase;">
              Registered Vehicles (${customer.vehicles.length})
            </span>
            <button
              type="button"
              id="profile-add-vehicle-btn"
              style="font-size:var(--text-xs); font-weight:700; color:var(--color-primary); display:inline-flex; align-items:center; gap:4px;"
            >
              ${ICONS.plus} Add Vehicle
            </button>
          </div>

          <div style="display:flex; flex-direction:column; gap:8px;">
            ${customer.vehicles
              .map(
                (v) => `
              <div class="customer-vehicle-panel">
                <span class="customer-vehicle-icon">${getVehicleIcon(v.type)}</span>
                <div class="customer-vehicle-details">
                  <div style="display:flex; align-items:center; justify-content:space-between; gap:6px;">
                    <span class="customer-vehicle-reg">${escapeHtml(v.regNumber)}</span>
                    <span class="job-id-pill" style="font-size:10px; padding:2px 7px;">${escapeHtml(v.type)}</span>
                  </div>
                  <div class="customer-vehicle-model">
                    ${escapeHtml(v.brand)} ${escapeHtml(v.model)}${v.year ? ` (${escapeHtml(v.year)})` : ''}
                  </div>
                </div>
              </div>
            `
              )
              .join('')}
          </div>
        </div>

        <div class="customer-card-footer">
          <span class="customer-meta-item">
            ${ICONS.calendar}
            <span><strong>${customer.totalVisits} visits</strong></span>
          </span>
          <span class="customer-meta-item">
            ${ICONS.calendar}
            <span>Last service: <strong>${escapeHtml(customer.lastServiceDate)}</strong></span>
          </span>
        </div>
      </section>

      ${
        currentJob
          ? `
      <section style="margin-bottom:18px;">
        <h2 class="section-title" style="margin-bottom:10px;">Current Service</h2>

        ${(() => {
          const isStatusLocked = AppState.isJobStatusLocked(currentJob.id);
          return `
        <div class="segmented-status-control" role="group" aria-label="Change current service status">
          ${['Received', 'In-progress', 'Ready']
            .map((st) => {
              const isBackwardBlocked = isStatusLocked && st !== 'Ready';
              return `
            <button
              type="button"
              class="segment-btn ${currentJob.status === st ? 'active' : ''}"
              data-set-job-status="${st}"
              ${isBackwardBlocked ? 'disabled aria-disabled="true" title="Work status is locked at Ready after bill creation" style="opacity:0.45; cursor:not-allowed;"' : ''}
            >
              ${st}
            </button>
          `;
            })
            .join('')}
        </div>`;
        })()}

        <div class="card" style="margin-bottom:12px;">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap; margin-bottom:12px;">
            <span class="card-title">${escapeHtml(currentJob.id)}</span>
            ${renderStatusBadge(currentJob.status)}
          </div>

          <div style="display:flex; flex-direction:column; gap:8px; font-size:var(--text-sm); color:var(--color-text-secondary); margin-bottom:14px;">
            <div style="display:flex; align-items:flex-start; gap:8px;">
              <span style="color:var(--color-primary); margin-top:2px;">${ICONS.fileText}</span>
              <span><strong style="color:var(--color-text);">Vehicle Complaint:</strong> ${escapeHtml(currentJob.complaint)}</span>
            </div>

            <div style="display:flex; align-items:center; gap:8px;">
              <span style="color:var(--color-primary);">${ICONS.user}</span>
              <span><strong style="color:var(--color-text);">Assigned Staff:</strong> ${escapeHtml(currentJob.assignedStaff)}</span>
            </div>

            <div style="display:flex; align-items:flex-start; gap:8px;">
              <span style="color:var(--color-primary); margin-top:2px;">${ICONS.calendar}</span>
              <span>
                <strong style="color:var(--color-text);">Received:</strong> ${escapeHtml(currentJob.receivedDate)}
                <span style="margin:0 6px; color:var(--color-border);">•</span>
                <strong style="color:var(--color-text);">Expected:</strong> ${escapeHtml(currentJob.expectedDelivery)}
              </span>
            </div>
          </div>

          <div class="customer-progress-box">
            ${renderServiceStepper(currentJob.status, 'In-progress')}
          </div>
        </div>
      </section>
      `
          : ''
      }

      <div class="profile-actions-grid" style="margin-bottom:18px; grid-template-columns:1fr; gap:10px;">
        <button
          type="button"
          class="btn btn-primary"
          id="profile-new-visit-btn"
          style="flex-direction:column; gap:2px; padding:0.75rem 1rem;"
        >
          <span style="display:inline-flex; align-items:center; gap:6px; font-size:var(--text-base); font-weight:600;">
            ${ICONS.plus} New Service Entry
          </span>
          <span style="font-size:11px; font-weight:400; opacity:0.92;">
            Create a new visit and track its progress
          </span>
        </button>

      </div>

      <section class="card">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:10px;">
          <h2 class="section-title">Service History</h2>
          <span class="job-id-pill">
            ${customer.serviceHistory.length} visits
          </span>
        </div>

        ${
          customer.serviceHistory.length === 0
            ? `<p style="font-size:var(--text-sm); color:var(--color-muted); padding:12px 0;">No service visits recorded yet.</p>`
            : `
          <div>
            ${customer.serviceHistory
              .map(
                (visit) => `
              <div
                class="service-history-item"
                data-visit-invoice="${visit.invoiceId || ''}"
                data-visit-job="${visit.jobId}"
              >
                <div style="min-width:0; flex:1;">
                  <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:3px;">
                    <span style="font-weight:800; font-size:var(--text-sm); color:var(--color-text);">Visit ${visit.visitNumber}</span>
                    <span class="job-id-pill" style="padding:2px 8px;">${escapeHtml(visit.jobId)}</span>
                    <span style="display:inline-flex; align-items:center; gap:4px; font-size:var(--text-xs); color:var(--color-text-secondary); font-weight:600;">
                      ${ICONS.calendar} ${escapeHtml(visit.date)}
                    </span>
                  </div>
                  <div style="font-size:var(--text-sm); color:var(--color-muted);">
                    ${escapeHtml(visit.description)}
                    ${visit.vehicleReg ? ` • <strong>${escapeHtml(visit.vehicleReg)}</strong>` : ''}
                  </div>
                </div>

                <div style="display:flex; align-items:center; gap:8px; text-align:right; flex-shrink:0;">
                  <div>
                    ${renderStatusBadge(AppState.getAuthoritativeJobStatus(visit.jobId, visit.status))}
                  </div>
                  <span class="text-muted">${ICONS.chevronRight}</span>
                </div>
              </div>
            `
              )
              .join('')}
          </div>
        `
        }
      </section>
    </div>
  `;

  bindCustomerProfileEvents(container, customer, currentJob);
}
function openAddVehicleModal(customer, onAdded) {
  let selectedType = 'Scooter';

  Modal.open({
    title: `Add Vehicle to ${customer.name}`,
    bodyHtml: `
      <form id="modal-add-vehicle-form" novalidate>
        <div class="vehicle-type-selector">
          ${['Bike', 'Scooter', 'Car']
            .map(
              (t) => `
            <button type="button" class="vehicle-type-btn ${selectedType === t ? 'active' : ''}" data-modal-vtype="${t}">
              ${getVehicleIcon(t)}
              <span>${t}</span>
            </button>
          `
            )
            .join('')}
        </div>

        <div class="form-group">
          <label class="form-label" for="mv-reg">Vehicle Registration Number <span class="required">*</span></label>
          <input type="text" id="mv-reg" class="form-input" placeholder="e.g. MH12AB9876" autocapitalize="characters" autocomplete="off" spellcheck="false" style="text-transform:uppercase;" required />
        </div>

        <div class="form-row-2">
          <div class="form-group">
            <label class="form-label" for="mv-brand">Brand <span class="required">*</span></label>
            <input type="text" id="mv-brand" class="form-input" placeholder="e.g. Honda" required />
          </div>
          <div class="form-group">
            <label class="form-label" for="mv-model">Model <span class="required">*</span></label>
            <input type="text" id="mv-model" class="form-input" placeholder="e.g. Activa 6G" required />
          </div>
        </div>

        <div class="form-row-2">
          <div class="form-group">
            <label class="form-label" for="mv-year">Year <span class="optional">(Optional)</span></label>
            <input type="text" id="mv-year" class="form-input" placeholder="e.g. 2024" maxlength="4" />
          </div>
          <div class="form-group">
            <label class="form-label" for="mv-notes">Notes <span class="optional">(Optional)</span></label>
            <input type="text" id="mv-notes" class="form-input" placeholder="Optional details" />
          </div>
        </div>

        <div id="mv-error" class="form-error-msg" hidden></div>

        <div style="display:flex; gap:10px; margin-top:14px;">
          <button type="button" class="btn btn-outline btn-block" data-modal-close>Cancel</button>
          <button type="submit" class="btn btn-primary btn-block">Save Vehicle</button>
        </div>
      </form>
    `,
    onMount(modalEl) {
      modalEl.querySelectorAll('[data-modal-vtype]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedType = btn.getAttribute('data-modal-vtype');
          modalEl.querySelectorAll('[data-modal-vtype]').forEach((b) => {
            b.classList.toggle('active', b.getAttribute('data-modal-vtype') === selectedType);
          });
        });
      });

      modalEl.querySelector('#modal-add-vehicle-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const errEl = modalEl.querySelector('#mv-error');
        errEl.hidden = true;

        const regNumber = modalEl.querySelector('#mv-reg').value.trim();
        const brand = modalEl.querySelector('#mv-brand').value.trim();
        const model = modalEl.querySelector('#mv-model').value.trim();
        const year = modalEl.querySelector('#mv-year').value.trim();
        const notes = modalEl.querySelector('#mv-notes').value.trim();

        if (!regNumber || !brand || !model) {
          errEl.textContent = 'Registration number, brand, and model are required.';
          errEl.hidden = false;
          return;
        }

        const res = AppState.addVehicleToCustomer(customer.id, {
          type: selectedType,
          regNumber,
          brand,
          model,
          year,
          notes
        });

        if (!res.ok) {
          errEl.textContent = res.error;
          errEl.hidden = false;
          return;
        }

        Modal.close();
        showToast(`Added ${res.vehicle.regNumber} (${res.vehicle.brand} ${res.vehicle.model}) to ${customer.name}.`);
        if (typeof onAdded === 'function') {
          onAdded(res.vehicle);
        }
      });
    }
  });
}

function bindCustomerProfileEvents(container, customer, currentJob) {
  container.querySelector('#profile-back-btn').addEventListener('click', () => Router.navigate('customers'));

  container.querySelector('#edit-customer-profile-btn').addEventListener('click', () => {
    Router.navigate('add-customer', { editCustomerId: customer.id, returnTo: 'customer-profile', customerId: customer.id });
  });

  // Add Vehicle to existing customer
  const addVehicleBtn = container.querySelector('#profile-add-vehicle-btn');
  if (addVehicleBtn) {
    addVehicleBtn.addEventListener('click', () => {
      openAddVehicleModal(customer, () => {
        renderCustomerProfilePage(container, { customerId: customer.id });
      });
    });
  }

  // Segmented status buttons (Received | In-progress | Ready)
  container.querySelectorAll('[data-set-job-status]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!currentJob) return;
      const newStatus = btn.getAttribute('data-set-job-status');
      const updated = AppState.updateJobStatus(currentJob.id, newStatus);
      if (!updated) {
        showToast('Work status is locked at Ready because a bill has already been created.', 'warning');
        return;
      }
      showToast('Service status updated successfully');
      renderCustomerProfilePage(container, { customerId: customer.id, jobId: currentJob.id });
    });
  });

  // 1. New Service Entry for this customer
  container.querySelector('#profile-new-visit-btn').addEventListener('click', () => {
    Router.navigate('new-service', { customerId: customer.id });
  });


  // Clicking a Service History row switches the active job view for that visit
  container.querySelectorAll('[data-visit-job]').forEach((row) => {
    row.addEventListener('click', () => {
      const jobId = row.getAttribute('data-visit-job');
      if (jobId) {
        renderCustomerProfilePage(container, { customerId: customer.id, jobId });
      }
    });
  });
}

let visitState = {
  searchQuery: '',
  selectedCustomerId: 'CUS-001',
  selectedVehicleId: null,
  complaint: '',
  inspectionNotes: '',
  staffId: 'STF-101',
  expectedDelivery: 'Today, 5:30 PM',
  odometer: ''
};
function renderNewServiceVisitPage(container, params = {}) {
  const { customers, staff } = AppState.data;
  const activeStaffList = staff.filter((s) => isStaffAccountEligibleForAssignment(s));

  if (params.customerId && params.customerId !== visitState.selectedCustomerId) {
    visitState.selectedCustomerId = params.customerId;
    visitState.selectedVehicleId = null;
  }

  const selectedCustomer = AppState.getCustomerById(visitState.selectedCustomerId);
  if (!selectedCustomer) {
    container.innerHTML = `
      <div class="page-container">
        <header class="subpage-header">
          <div class="subpage-header-left">
            <button type="button" class="back-btn" id="new-srv-back-btn" aria-label="Back to Service Tracking">
              ${ICONS.chevronLeft}
            </button>
            <div>
              <h1 class="page-title">New Service Visit</h1>
              <p class="page-subtitle">Create a service record for a vehicle</p>
            </div>
          </div>
        </header>
        <section class="card staff-empty-card">
          <div class="staff-empty-icon">${ICONS.userPlus}</div>
          <h2 class="section-title" style="margin:0;">Add a Customer First</h2>
          <p class="page-subtitle" style="max-width:320px; margin:0;">
            No customers are registered yet. Add a customer and their vehicle to start a new service visit.
          </p>
          <button type="button" class="btn btn-primary btn-pill" id="empty-visit-add-customer-btn" style="margin-top:6px;">
            ${ICONS.plus}
            <span>Add New Customer</span>
          </button>
        </section>
      </div>
    `;
    const backBtn = container.querySelector('#new-srv-back-btn');
    if (backBtn) backBtn.addEventListener('click', () => Router.navigate('services'));
    const addBtn = container.querySelector('#empty-visit-add-customer-btn');
    if (addBtn) addBtn.addEventListener('click', () => Router.navigate('add-customer', { returnTo: 'new-service' }));
    return;
  }

  const selectedVehicle =
    selectedCustomer.vehicles.find((v) => v.id === visitState.selectedVehicleId) ||
    selectedCustomer.vehicles[0];
  visitState.selectedVehicleId = selectedVehicle ? selectedVehicle.id : null;

  const nextJobId = AppState.peekNextJobId();
  const q = visitState.searchQuery.trim().toLowerCase();
  const searchMatches = q
    ? customers.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.phone.toLowerCase().includes(q) ||
          c.id.toLowerCase().includes(q) ||
          c.vehicles.some(
            (v) =>
              v.regNumber.toLowerCase().includes(q) ||
              `${v.brand} ${v.model}`.toLowerCase().includes(q)
          )
      )
    : [];

  container.innerHTML = `
    <div class="page-container">
      <header class="subpage-header">
        <div class="subpage-header-left">
          <button
            type="button"
            class="back-btn"
            id="new-srv-back-btn"
            aria-label="Back to Service Tracking"
          >
            ${ICONS.chevronLeft}
          </button>
          <div>
            <h1 class="page-title">New Service Visit</h1>
            <p class="page-subtitle">Create a service record for a vehicle</p>
          </div>
        </div>
      </header>

      <form id="new-service-visit-form" novalidate>
        <section class="card visit-customer-vehicle-card">
          <div class="visit-card-header-row">
            <h2 class="section-title" style="margin:0;">Customer &amp; Vehicle</h2>
            <button
              type="button"
              class="btn-plus-action"
              id="visit-add-new-customer-btn"
              aria-label="Add New Customer"
            >
              ${ICONS.plus}
              <span>Add New Customer</span>
            </button>
          </div>

          <div class="search-bar-wrap" style="margin-bottom:14px;">
            <div class="search-input-box">
              ${ICONS.search}
              <input
                type="search"
                id="visit-customer-search"
                class="search-input"
                placeholder="Search customer, phone or vehicle number"
                value="${escapeHtml(visitState.searchQuery)}"
                autocomplete="off"
              />
            </div>
          </div>

          ${
            q
              ? `
            <div style="background:var(--color-surface-subtle); border:1px solid var(--color-border); border-radius:12px; padding:8px; margin-bottom:14px;">
              ${
                searchMatches.length === 0
                  ? `<div style="font-size:var(--text-xs); color:var(--color-muted); padding:6px;">No matching customer found. Click <strong>+ Add New Customer</strong> above.</div>`
                  : searchMatches
                      .map(
                        (c) => `
                    <button
                      type="button"
                      data-pick-customer="${c.id}"
                      style="display:flex; align-items:center; justify-content:space-between; width:100%; text-align:left; padding:8px 10px; border-radius:8px; background:${c.id === selectedCustomer.id ? 'var(--color-primary-light)' : 'transparent'};"
                    >
                      <div>
                        <div style="font-weight:700; font-size:var(--text-sm); color:var(--color-text);">${escapeHtml(c.name)} (${escapeHtml(c.id)})</div>
                        <div style="font-size:11px; color:var(--color-muted);">${escapeHtml(c.phone)} • ${c.vehicles.map((v) => v.regNumber).join(', ')}</div>
                      </div>
                      <span style="font-size:11px; font-weight:700; color:var(--color-primary);">Select</span>
                    </button>
                  `
                      )
                      .join('')
              }
            </div>
          `
              : ''
          }

          <div class="visit-selected-customer-box">
            <div class="visit-selected-customer-left">
              <div class="avatar avatar-lg">${escapeHtml(selectedCustomer.initials)}</div>
              <div class="visit-selected-customer-info">
                <div class="visit-customer-name">
                  ${escapeHtml(selectedCustomer.name)}
                </div>
                <div class="visit-customer-phone-row">
                  ${ICONS.phone}
                  <span>${escapeHtml(selectedCustomer.phone)}</span>
                </div>
                <div class="visit-customer-id-row">
                  <span class="visit-customer-id-badge">${escapeHtml(selectedCustomer.id)}</span>
                </div>
              </div>
            </div>
            <div class="visit-change-customer-action-row">
              <button
                type="button"
                class="btn btn-outline btn-pill visit-change-customer-btn"
                id="visit-open-customer-popup-btn"
              >
                Change Customer
              </button>
            </div>
          </div>

          <div class="visit-vehicle-selection-block">
            <div class="visit-vehicle-header-row">
              <label class="form-label" for="visit-vehicle-select" style="margin:0;">Select Customer Vehicle</label>
              <button
                type="button"
                class="btn-plus-action"
                id="visit-add-vehicle-btn"
                aria-label="Add Vehicle to ${escapeHtml(selectedCustomer.name)}"
              >
                ${ICONS.plus}
                <span>Add Vehicle to ${escapeHtml(selectedCustomer.name)}</span>
              </button>
            </div>
            <div class="visit-vehicle-picker-wrap">
              <select
                id="visit-vehicle-select"
                class="form-select"
                style="background:var(--color-surface-blue); border-color:#dbeafe; font-weight:700; min-height:46px; cursor:pointer;"
              >
                ${selectedCustomer.vehicles
                  .map(
                    (v) => `
                  <option value="${v.id}" ${selectedVehicle && selectedVehicle.id === v.id ? 'selected' : ''}>
                    ${escapeHtml(v.brand)} ${escapeHtml(v.model)} — ${escapeHtml(v.regNumber)} • ${escapeHtml(v.type)}
                  </option>
                `
                  )
                  .join('')}
              </select>
            </div>
          </div>
        </section>

        <section class="card">
          <h2 class="section-title" style="margin-bottom:14px;">Service Details</h2>

          <div class="form-group">
            <label class="form-label" for="visit-complaint">
              Customer Complaint / Requested Work <span class="required">*</span>
            </label>
            <input
              type="text"
              id="visit-complaint"
              class="form-input"
              placeholder="e.g. Engine noise, oil change, general checkup"
              value="${escapeHtml(visitState.complaint)}"
              required
            />
          </div>

          <div class="form-group">
            <label class="form-label" for="visit-notes">
              Initial Inspection Notes <span class="optional">(Optional)</span>
            </label>
            <input
              type="text"
              id="visit-notes"
              class="form-input"
              placeholder="Add any visible issues or observations"
              value="${escapeHtml(visitState.inspectionNotes)}"
            />
          </div>

          <div class="${staff.length > 0 ? 'visit-mech-delivery-row' : ''}">
            ${
              staff.length > 0
                ? `
            <div class="form-group visit-mech-delivery-col" id="visit-staff-field-group">
              <input type="hidden" id="visit-staff" value="${escapeHtml((visitState.staffIds && visitState.staffIds[0]) || '')}" />
              <label class="form-label" for="visit-staff-popup-btn">
                Mechanic / Staff <span class="optional">(Opt)</span>
              </label>
              <button
                type="button"
                id="visit-staff-popup-btn"
                class="form-select"
                style="text-align:left; font-weight:700; cursor:pointer;"
              >
                <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">
                  ${
                    (visitState.staffIds || []).length > 0
                      ? escapeHtml(
                          staff
                            .filter((s) => (visitState.staffIds || []).includes(s.id))
                            .map((s) => s.name)
                            .join(', ') || 'Unassigned (Owner)'
                        )
                      : 'Unassigned (Owner)'
                  }
                </span>
                <span style="color:var(--color-muted); display:inline-flex; flex-shrink:0;">${ICONS.chevronDown}</span>
              </button>
            </div>
            `
                : ''
            }

            <div class="form-group visit-mech-delivery-col">
              <label class="form-label" for="visit-delivery-picker-btn">
                Expected Delivery <span class="required">*</span>
              </label>
              <input type="hidden" id="visit-delivery" value="${escapeHtml(visitState.expectedDelivery)}" />
              <button
                type="button"
                id="visit-delivery-picker-btn"
                class="form-select exp-delivery-trigger-btn"
                aria-label="Select Expected Delivery Date and Time"
              >
                <span style="display:inline-flex; align-items:center; gap:6px; min-width:0; overflow:hidden;">
                  <span style="color:var(--color-primary); display:inline-flex; flex-shrink:0;">${ICONS.calendar}</span>
                  <span id="visit-delivery-display-text" style="font-weight:700; color:var(--color-text); white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">
                    ${escapeHtml(visitState.expectedDelivery)}
                  </span>
                </span>
                <span style="color:var(--color-muted); display:inline-flex; flex-shrink:0;">${ICONS.chevronDown}</span>
              </button>
            </div>
          </div>

          <div class="form-group" style="margin-bottom:14px;">
            <label class="form-label" for="visit-odometer">
              Odometer Reading <span class="optional">(Optional)</span>
            </label>
            <div class="input-wrapper">
              <span class="input-icon-left">${ICONS.gauge}</span>
              <input
                type="text"
                id="visit-odometer"
                class="form-input with-left-icon"
                placeholder="Enter odometer reading"
                value="${escapeHtml(visitState.odometer)}"
              />
            </div>
          </div>

          <div class="visit-job-confirm-card">
            <div class="visit-job-confirm-top">
              <span class="vehicle-icon-box" style="width:36px; height:36px; border-radius:10px; color:var(--color-primary); flex-shrink:0;">
                ${ICONS.clipboardPlus}
              </span>
              <div style="min-width:0;">
                <div style="font-size:10.5px; font-weight:600; color:var(--color-muted); line-height:1.2;">New Service Job</div>
                <div style="font-size:0.95rem; font-weight:600; color:var(--color-primary); line-height:1.25;">${escapeHtml(nextJobId)}</div>
              </div>
            </div>

            <div class="visit-job-confirm-mid">
              <div class="visit-job-confirm-cell">
                <div class="visit-job-confirm-label">Customer</div>
                <div class="visit-job-confirm-val">${escapeHtml(selectedCustomer.name)}</div>
              </div>
              <div class="visit-job-confirm-cell">
                <div class="visit-job-confirm-label">Vehicle</div>
                <div class="visit-job-confirm-val">${escapeHtml(selectedVehicle ? selectedVehicle.regNumber : '')}</div>
              </div>
            </div>

            <div class="visit-job-confirm-bottom">
              <span class="status-badge badge-received">${ICONS.checkCircle} Received</span>
            </div>
          </div>
        </section>

        <div id="new-visit-error" class="form-error-msg" style="margin-bottom:10px;" hidden></div>

        <button
          type="submit"
          class="btn btn-primary btn-lg btn-block"
          style="margin-bottom:12px;"
        >
          ${ICONS.clipboardPlus}
          <span>Create Service Visit</span>
        </button>

        <button
          type="button"
          class="btn btn-neutral-outline btn-lg btn-block"
          id="cancel-new-visit-btn"
        >
          Cancel
        </button>
      </form>
    </div>
  `;

  bindNewServiceVisitEvents(container, selectedCustomer);
}

function syncVisitInputs(container) {
  const cEl = container.querySelector('#visit-complaint');
  const nEl = container.querySelector('#visit-notes');
  const sEl = container.querySelector('#visit-staff');
  const dEl = container.querySelector('#visit-delivery');
  const oEl = container.querySelector('#visit-odometer');
  const vEl = container.querySelector('#visit-vehicle-select');

  if (cEl) visitState.complaint = cEl.value;
  if (nEl) visitState.inspectionNotes = nEl.value;
  if (sEl) visitState.staffId = sEl.value;
  if (dEl) visitState.expectedDelivery = dEl.value;
  if (oEl) visitState.odometer = oEl.value;
  if (vEl) visitState.selectedVehicleId = vEl.value;
}

function bindNewServiceVisitEvents(container, selectedCustomer) {
  const goBack = () => Router.navigate('services');
  container.querySelector('#new-srv-back-btn').addEventListener('click', goBack);
  container.querySelector('#cancel-new-visit-btn').addEventListener('click', goBack);

  // Live customer search
  const searchInput = container.querySelector('#visit-customer-search');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      syncVisitInputs(container);
      visitState.searchQuery = e.target.value;
      renderNewServiceVisitPage(container);
      const refocused = container.querySelector('#visit-customer-search');
      if (refocused) {
        refocused.focus();
        refocused.setSelectionRange(refocused.value.length, refocused.value.length);
      }
    });
  }

  // Pick customer from search results
  container.querySelectorAll('[data-pick-customer]').forEach((btn) => {
    btn.addEventListener('click', () => {
      syncVisitInputs(container);
      visitState.selectedCustomerId = btn.getAttribute('data-pick-customer');
      visitState.selectedVehicleId = null;
      visitState.searchQuery = '';
      renderNewServiceVisitPage(container);
    });
  });

  // Vehicle dropdown change & Universal Vehicle Selection Popup (Image Reference 02)
  const vehSelect = container.querySelector('#visit-vehicle-select');
  if (vehSelect) {
    vehSelect.addEventListener('change', (e) => {
      syncVisitInputs(container);
      visitState.selectedVehicleId = e.target.value;
      renderNewServiceVisitPage(container);
    });
    vehSelect.addEventListener('mousedown', (e) => {
      if (selectedCustomer.vehicles && selectedCustomer.vehicles.length > 0) {
        e.preventDefault();
        syncVisitInputs(container);
        SelectionPopup.open({
          title: 'Select Customer Vehicle',
          searchable: selectedCustomer.vehicles.length > 3,
          searchPlaceholder: 'Search by vehicle model or registration...',
          selectedValues: [visitState.selectedVehicleId || selectedCustomer.vehicles[0].id],
          items: selectedCustomer.vehicles.map((v) => ({
            value: v.id,
            label: `${v.brand} ${v.model}`.trim(),
            sublabel: `${v.regNumber} • ${v.type}`,
            icon: getVehicleIcon(v.type)
          })),
          onConfirm(chosenVehId) {
            if (chosenVehId) {
              visitState.selectedVehicleId = chosenVehId;
              renderNewServiceVisitPage(container);
            }
          }
        });
      }
    });
  }

  // Expected Delivery Date & Time Modal (Image Reference 01)
  const deliveryPickerBtn = container.querySelector('#visit-delivery-picker-btn');
  if (deliveryPickerBtn) {
    deliveryPickerBtn.addEventListener('click', () => {
      syncVisitInputs(container);
      openExpectedDeliveryModal(visitState.expectedDelivery, (formattedDelivery) => {
        visitState.expectedDelivery = formattedDelivery;
        const hiddenInput = container.querySelector('#visit-delivery');
        const dispText = container.querySelector('#visit-delivery-display-text');
        if (hiddenInput) hiddenInput.value = formattedDelivery;
        if (dispText) dispText.textContent = formattedDelivery;
      });
    });
  }

  // Add Vehicle to Existing Customer
  container.querySelector('#visit-add-vehicle-btn').addEventListener('click', () => {
    syncVisitInputs(container);
    openAddVehicleModal(selectedCustomer, (addedVehicle) => {
      visitState.selectedVehicleId = addedVehicle.id;
      renderNewServiceVisitPage(container);
    });
  });

  // Open Reusable Customer Selection Popup (Image Reference 02)
  const openCustPopupBtn = container.querySelector('#visit-open-customer-popup-btn');
  if (openCustPopupBtn) {
    openCustPopupBtn.addEventListener('click', () => {
      syncVisitInputs(container);
      SelectionPopup.open({
        title: 'Select Customer',
        searchable: true,
        searchPlaceholder: 'Search by name, number or keyword...',
        selectedValues: [selectedCustomer.id],
        items: AppState.data.customers.map((c) => ({
          value: c.id,
          label: c.name,
          sublabel: `${c.phone} • ${c.id}`,
          icon: ICONS.users
        })),
        onConfirm(chosenId) {
          if (chosenId) {
            visitState.selectedCustomerId = chosenId;
            visitState.selectedVehicleId = null;
            renderNewServiceVisitPage(container);
          }
        }
      });
    });
  }

  // Open Reusable Multi-Staff Selection Popup (Optional — Image Reference 02)
  const staffPopupBtn = container.querySelector('#visit-staff-popup-btn');
  if (staffPopupBtn) {
    staffPopupBtn.addEventListener('click', () => {
      syncVisitInputs(container);
      const eligibleStaff = AppState.data.staff.filter((s) => isStaffAccountEligibleForAssignment(s));
      const eligibleIdsSet = new Set(eligibleStaff.map((s) => s.id));
      SelectionPopup.open({
        title: 'Assign Mechanic / Staff (Optional)',
        multiple: true,
        searchable: true,
        allowClear: true,
        searchPlaceholder: 'Search by name, number or keyword...',
        emptyMessage: 'No active staff members available for assignment.',
        selectedValues: (visitState.staffIds || []).filter((id) => eligibleIdsSet.has(id)),
        items: eligibleStaff.map((s) => ({
          value: s.id,
          label: s.name,
          sublabel: `${s.role} • ${s.phone}`,
          badge: s.status,
          icon: ICONS.wrench
        })),
        onConfirm(chosenIds) {
          const requestedIds = Array.isArray(chosenIds) ? chosenIds : [];
          const validIds = requestedIds.filter((id) => {
            const member = AppState.data.staff.find((s) => s.id === id);
            return isStaffAccountEligibleForAssignment(member);
          });
          if (validIds.length !== requestedIds.length) {
            showToast('Only staff members with Active account status can be assigned.', 'error');
          }
          visitState.staffIds = validIds;
          visitState.staffId = visitState.staffIds[0] || '';
          renderNewServiceVisitPage(container);
        }
      });
    });
  }

  // Add New Customer
  container.querySelector('#visit-add-new-customer-btn').addEventListener('click', () => {
    syncVisitInputs(container);
    Router.navigate('add-customer', { returnTo: 'new-service' });
  });

  // Submit New Service Visit
  container.querySelector('#new-service-visit-form').addEventListener('submit', (e) => {
    e.preventDefault();
    syncVisitInputs(container);
    const errEl = container.querySelector('#new-visit-error');
    errEl.hidden = true;

    if (!visitState.complaint.trim()) {
      errEl.textContent = 'Please enter the customer complaint or requested service work.';
      errEl.hidden = false;
      return;
    }

    const staffBtn = container.querySelector('#visit-staff-popup-btn');
    const res = AppState.createServiceVisit({
      customerId: selectedCustomer.id,
      vehicleId: visitState.selectedVehicleId,
      complaint: visitState.complaint,
      inspectionNotes: visitState.inspectionNotes,
      staffIds: AppState.data.staff.length > 0 ? visitState.staffIds || [] : [],
      staffId: (visitState.staffIds && visitState.staffIds[0]) || '',
      expectedDelivery: visitState.expectedDelivery,
      odometer: visitState.odometer
    });

    if (!res.ok) {
      errEl.textContent = res.error;
      errEl.hidden = false;
      return;
    }

    // Reset form fields for next entry
    visitState.complaint = '';
    visitState.inspectionNotes = '';
    visitState.odometer = '';
    showToast('Service created successfully');
    Router.navigate('services');
  });
}

// GarageFlow — Service Tracking Screen (js/pages/services.js)
// Enforces 3 mutually exclusive statuses: Received | In-progress | Ready

function renderServicesPage(container) {
  const { jobs } = AppState.data;
  const activeStatus = AppState.filters.servicesStatus || 'All';
  const query = (AppState.filters.servicesQuery || '').trim().toLowerCase();

  // Overall all-time summary counts for the 3 statuses (never restricted to today)
  const { receivedCount, inProgressCount, readyCount } = computeOverallServiceCounts(jobs);
  const pad2 = (n) => String(n).padStart(2, '0');

  // Filter jobs
  const filteredJobs = jobs.filter((job) => {
    const matchesStatus = activeStatus === 'All' || job.status === activeStatus;
    const matchesQuery =
      !query ||
      job.id.toLowerCase().includes(query) ||
      job.vehicleNumber.toLowerCase().includes(query) ||
      job.vehicleModel.toLowerCase().includes(query) ||
      job.customerName.toLowerCase().includes(query) ||
      job.complaint.toLowerCase().includes(query);
    return matchesStatus && matchesQuery;
  });

  container.innerHTML = `
    <div class="page-container">
      ${renderTopHeader({
        eyebrow: null,
        title: 'Service Tracking',
        subtitle: 'Track every vehicle, from arrival to delivery'
      })}

      <div class="dashboard-row-3 gf-summary-cards-row">
        <div class="dashboard-stat-card white-summary-card clickable ${activeStatus === 'Received' ? 'active-card-outline' : ''}" data-status-pill="Received">
          <span class="dashboard-stat-icon summary-icon-badge blue">${ICONS.hourglass}</span>
          <span class="dashboard-stat-label summary-metric-label">Received<br />Services</span>
          <span class="dashboard-stat-value summary-metric-value" id="services-count-received">${pad2(receivedCount)}</span>
        </div>

        <div class="dashboard-stat-card white-summary-card clickable ${activeStatus === 'In-progress' ? 'active-card-outline' : ''}" data-status-pill="In-progress">
          <span class="dashboard-stat-icon summary-icon-badge orange">${ICONS.clock}</span>
          <span class="dashboard-stat-label summary-metric-label">In-Progress<br />Services</span>
          <span class="dashboard-stat-value summary-metric-value" id="services-count-inprogress">${pad2(inProgressCount)}</span>
        </div>

        <div class="dashboard-stat-card white-summary-card clickable ${activeStatus === 'Ready' ? 'active-card-outline' : ''}" data-status-pill="Ready">
          <span class="dashboard-stat-icon summary-icon-badge green">${ICONS.check}</span>
          <span class="dashboard-stat-label summary-metric-label">Ready<br />Services</span>
          <span class="dashboard-stat-value summary-metric-value" id="services-count-ready">${pad2(readyCount)}</span>
        </div>
      </div>

      <div class="search-bar-wrap">
        <div class="search-input-box">
          ${ICONS.search}
          <input
            type="search"
            id="service-search-input"
            class="search-input"
            placeholder="Search vehicle, customer or job ID"
            value="${escapeHtml(AppState.filters.servicesQuery)}"
            aria-label="Search vehicle, customer or job ID"
          />
        </div>
        <button
          type="button"
          class="filter-btn ${activeStatus !== 'All' ? 'active' : ''}"
          id="service-filter-modal-btn"
          aria-label="Filter services by status"
        >
          ${ICONS.filter}
        </button>
      </div>

      <div class="filter-pills-row">
        <div class="filter-pills" role="tablist" aria-label="Filter jobs by status">
          ${['All', 'Received', 'In-progress', 'Ready']
            .map(
              (status) => `
            <button
              type="button"
              class="filter-pill ${activeStatus === status ? 'active' : ''}"
              data-status-pill="${status}"
            >
              ${status}
            </button>
          `
            )
            .join('')}
        </div>

        <button type="button" class="btn btn-primary btn-pill" id="new-service-entry-btn">
          ${ICONS.plus}
          <span>New Service Entry</span>
        </button>
      </div>

      ${
        filteredJobs.length === 0
          ? `
        <div class="card empty-state">
          <p style="font-weight:700; color:var(--color-text); margin-bottom:4px;">No matching service jobs found</p>
          <p style="font-size:var(--text-xs); margin-bottom:14px;">Try clearing your search or switching the status filter.</p>
          <button type="button" class="btn btn-soft-blue" id="reset-service-filters-btn">Show All Service Jobs</button>
        </div>
      `
          : `
        <div class="cards-grid-responsive">
          ${filteredJobs.map((job) => renderServiceJobCard(job)).join('')}
        </div>
      `
      }
    </div>
  `;

  bindServicesEvents(container);
}

function renderServiceJobCard(job) {
  const nextStatusMap = {
    Received: 'In-progress',
    'In-progress': 'Ready',
    Ready: 'Received'
  };
  const nextStatus = nextStatusMap[job.status] || 'In-progress';

  return `
    <article class="card card-interactive" data-view-job-customer="${job.customerId}" data-view-job-id="${escapeHtml(job.id)}">
      <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap; margin-bottom:12px;">
        <div style="display:flex; align-items:center; gap:8px;">
          <span class="card-title">${escapeHtml(job.id)}</span>
          ${renderStatusBadge(job.status)}
        </div>
        <div style="display:flex; align-items:center; gap:5px; font-size:var(--text-xs); color:var(--color-muted); font-weight:600;">
          ${ICONS.clock}
          <span>${escapeHtml(job.elapsedTime)}</span>
          ${ICONS.chevronRight}
        </div>
      </div>

      <div class="service-card-grid">
        <div class="service-card-vehicle">
          <div class="vehicle-icon-box">${getVehicleIcon(job.vehicleType)}</div>
          <div style="min-width:0;">
            <div style="font-weight:800; font-size:0.9375rem; color:var(--color-text);">${escapeHtml(job.vehicleNumber)}</div>
            <div style="font-size:var(--text-xs); color:var(--color-muted);">${escapeHtml(job.vehicleModel)}</div>
          </div>
        </div>

        <div class="service-card-customer">
          <div style="min-width:0;">
            <div style="display:flex; align-items:center; gap:6px; font-weight:700; font-size:var(--text-sm); color:var(--color-text);">
              <span style="color:#475569; display:inline-flex;">${ICONS.user}</span>
              <span>${escapeHtml(job.customerName)}</span>
            </div>
            <div style="display:flex; align-items:center; gap:6px; font-size:var(--text-xs); color:var(--color-muted); margin-top:2px;">
              ${ICONS.phone}
              <span>${escapeHtml(job.customerPhone)}</span>
            </div>
          </div>
        </div>
      </div>

      <div style="display:flex; align-items:flex-start; gap:8px; font-size:var(--text-sm); margin-bottom:10px;">
        <span style="color:var(--color-primary); display:inline-flex; margin-top:2px;">${ICONS.wrench}</span>
        <span><strong>Complaint:</strong> ${escapeHtml(job.complaint)}</span>
      </div>

      <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap; margin-bottom:8px;">
        <div style="display:flex; align-items:center; gap:8px; font-size:var(--text-xs); color:var(--color-text-secondary);">
          <span class="avatar avatar-xs">${escapeHtml(job.assignedStaffInitials)}</span>
          <span><strong>${escapeHtml(job.assignedStaffShort)}</strong> • ${escapeHtml(job.assignedStaffRole)}</span>
        </div>

        ${
          AppState.isJobStatusLocked(job.id)
            ? `<span class="status-badge badge-paid" style="font-size:11px; padding:4px 10px;" title="Work status locked at Ready after bill creation">Billed • Ready</span>`
            : `<button
                type="button"
                class="btn btn-soft-blue"
                style="padding:4px 10px; font-size:11px; min-height:28px; border-radius:999px;"
                data-advance-job="${job.id}"
                data-next-status="${nextStatus}"
              >
                Mark ${nextStatus}
              </button>`
        }
      </div>

      ${renderServiceStepper(job.status, 'In-progress')}

      <div
        style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap; padding-top:10px; margin-top:6px; border-top:1px solid var(--color-border-subtle); font-size:var(--text-xs);"
      >
        <div style="display:flex; align-items:center; gap:6px; color:var(--color-text-secondary); font-weight:500;">
          ${ICONS.calendar}
          <span>Expected: <strong>${escapeHtml(job.expectedDelivery)}</strong></span>
        </div>

        <span
          style="color:var(--color-primary); font-weight:700; display:inline-flex; align-items:center; gap:3px; margin-left:auto;"
        >
          <span>View Details</span>
          ${ICONS.chevronRight}
        </span>
      </div>
    </article>
  `;
}

function bindServicesEvents(container) {
  const searchInput = container.querySelector('#service-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      AppState.filters.servicesQuery = e.target.value;
      renderServicesPage(container);
      const refocused = container.querySelector('#service-search-input');
      if (refocused) {
        refocused.focus();
        refocused.setSelectionRange(refocused.value.length, refocused.value.length);
      }
    });
  }

  container.querySelectorAll('[data-status-pill]').forEach((el) => {
    el.addEventListener('click', () => {
      AppState.filters.servicesStatus = el.getAttribute('data-status-pill');
      renderServicesPage(container);
    });
  });

  const resetBtn = container.querySelector('#reset-service-filters-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      AppState.filters.servicesStatus = 'All';
      AppState.filters.servicesQuery = '';
      renderServicesPage(container);
    });
  }

  const filterModalBtn = container.querySelector('#service-filter-modal-btn');
  if (filterModalBtn) {
    filterModalBtn.addEventListener('click', () => {
      Modal.open({
        title: 'Filter Service Jobs',
        bodyHtml: `
          <p style="font-size:var(--text-sm); color:var(--color-muted); margin-bottom:12px;">Select one of the three service stages:</p>
          <div style="display:flex; flex-direction:column; gap:8px;">
            ${['All', 'Received', 'In-progress', 'Ready']
              .map(
                (st) => `
              <button type="button" class="btn ${AppState.filters.servicesStatus === st ? 'btn-primary' : 'btn-outline'} btn-block" data-modal-filter="${st}">
                ${st === 'All' ? 'All Workshop Jobs' : st}
              </button>
            `
              )
              .join('')}
          </div>
        `,
        onMount(modalEl) {
          modalEl.querySelectorAll('[data-modal-filter]').forEach((b) => {
            b.addEventListener('click', () => {
              AppState.filters.servicesStatus = b.getAttribute('data-modal-filter');
              Modal.close();
              renderServicesPage(container);
            });
          });
        }
      });
    });
  }

  // New Service Entry button -> navigates to New Service Visit screen (Image 2)
  const newServiceBtn = container.querySelector('#new-service-entry-btn');
  if (newServiceBtn) {
    newServiceBtn.addEventListener('click', () => {
      Router.navigate('new-service');
    });
  }

  // Quick status advance button inside job card
  container.querySelectorAll('[data-advance-job]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const jobId = btn.getAttribute('data-advance-job');
      const nextStatus = btn.getAttribute('data-next-status');
      const updated = AppState.updateJobStatus(jobId, nextStatus);
      if (!updated) {
        showToast('Work status is locked at Ready because a bill has already been created.', 'warning');
        return;
      }
      showToast('Service status updated successfully');
      renderServicesPage(container);
    });
  });

  container.querySelectorAll('[data-view-job-customer]').forEach((card) => {
    card.addEventListener('click', () => {
      const customerId = card.getAttribute('data-view-job-customer');
      const jobId = card.getAttribute('data-view-job-id') || '';
      Router.navigate('customer-profile', jobId ? { customerId, jobId } : { customerId });
    });
  });
}


const appRoot = document.getElementById('app');

function mountShell(pageRenderFn, params) {
  const shouldAnimateSheet = Boolean(AppState._animateIndependentSheet);
  AppState._animateIndependentSheet = false;

  const existingOutlet = document.getElementById('screen-outlet');
  const existingBottomNav = appRoot.querySelector('.bottom-nav');

  if (existingOutlet && existingBottomNav && appRoot.className === 'app-shell') {
    const activeTab = getActiveTabKey(AppState.currentRoute);
    existingBottomNav.querySelectorAll('[data-nav]').forEach((btn) => {
      const target = btn.getAttribute('data-nav');
      const isAct = target === activeTab;
      btn.classList.toggle('active', isAct);
      if (isAct) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
    });
    existingOutlet.innerHTML = '';
  } else {
    appRoot.className = 'app-shell';
    appRoot.innerHTML = `
      <main class="app-main" id="screen-outlet"></main>
      ${renderBottomNav(AppState.currentRoute)}
    `;
  }

  const outlet = document.getElementById('screen-outlet');
  pageRenderFn(outlet, params);

  if (shouldAnimateSheet) {
    const pageContainer = outlet.querySelector('.page-container');
    if (pageContainer) {
      AppState._sheetAnimToken = (AppState._sheetAnimToken || 0) + 1;
      const myToken = AppState._sheetAnimToken;
      pageContainer.classList.remove('gf-sheet-entering');
      pageContainer.classList.add('gf-sheet-pre-enter');
      void pageContainer.offsetHeight;
      requestAnimationFrame(() => {
        if (AppState._sheetAnimToken !== myToken) return;
        requestAnimationFrame(() => {
          if (AppState._sheetAnimToken !== myToken) return;
          pageContainer.classList.remove('gf-sheet-pre-enter');
          pageContainer.classList.add('gf-sheet-entering');
          setTimeout(() => {
            if (AppState._sheetAnimToken === myToken && pageContainer) {
              pageContainer.classList.remove('gf-sheet-entering');
            }
          }, 430);
        });
      });
    }
  }
}

// Register Staff-only routes
Router.register('dashboard', (params) => mountShell(renderDashboardPage, params));
Router.register('services', (params) => mountShell(renderServicesPage, params));
Router.register('new-service', (params) => mountShell(renderNewServiceVisitPage, params));
Router.register('customers', (params) => mountShell(renderCustomersPage, params));
Router.register('add-customer', (params) => mountShell(renderAddCustomerPage, params));
Router.register('customer-profile', (params) => mountShell(renderCustomerProfilePage, params));

// Global Vehicle Registration Number Sanitizer (A-Z and 0-9 only, auto-uppercase on type & paste)
document.addEventListener('input', (e) => {
  const el = e.target;
  if (!el || (!el.classList.contains('v-reg-input') && el.id !== 'mv-reg')) return;
  const clean = normalizeVehicleRegNumber(el.value);
  if (el.value !== clean) {
    const pos = el.selectionStart;
    el.value = clean;
    if (typeof pos === 'number' && typeof el.setSelectionRange === 'function') {
      const nextPos = Math.min(pos, clean.length);
      try { el.setSelectionRange(nextPos, nextPos); } catch (err) {}
    }
  }
});

// Global Event Delegation for Navigation & Calendar Header Widget
document.addEventListener('click', (e) => {
  const navBtn = e.target.closest('[data-nav]');
  if (navBtn) {
    const targetRoute = navBtn.getAttribute('data-nav');
    Router.navigate(targetRoute);
    return;
  }

  const actionBtn = e.target.closest('[data-action]');
  if (!actionBtn) return;

  const action = actionBtn.getAttribute('data-action');
  if (action === 'open-calendar-modal') {
    openDashboardCalendarModal();
  }
});

// Boot directly into Staff Home Dashboard (Workshop View)
function bootStaffApp() {
  Router.navigate('dashboard');
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootStaffApp);
} else {
  bootStaffApp();
}

})();
