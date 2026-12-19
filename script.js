/* ==========================================================================
   GarageFlow — Standalone Admin Portal (Option B)
   Personalised for: Automaster Tech Kolhapur
   Architecture: Local-State Static Admin Portal (Zero Auth / Zero Cloud / Zero Drawer)
   ========================================================================== */

const STORAGE_KEY = 'garageflow_admin_automaster_v1';

const ADMIN_USER = Object.freeze({
  id: 'admin-primary',
  role: 'admin',
  name: 'Ajit Baburao Patil',
  label: 'Primary Owner / Admin',
  accessModel: 'Dual Partner — Two Owners',
  email: ''
});

function getSeedTodayIso() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
}

function getSeedFormattedShort(dateObj = new Date()) {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${String(dateObj.getDate()).padStart(2, '0')} ${months[dateObj.getMonth()]} ${dateObj.getFullYear()}`;
}

function createInitialData() {
  const todayIso = getSeedTodayIso();
  const todayShort = getSeedFormattedShort(new Date());
  const yestDate = new Date(Date.now() - 86400000);
  const yestIso = `${yestDate.getFullYear()}-${String(yestDate.getMonth() + 1).padStart(2, '0')}-${String(yestDate.getDate()).padStart(2, '0')}`;
  const yestShort = getSeedFormattedShort(yestDate);

  return {
    businessProfile: {
      garageName: 'Automaster Tech Kolhapur',
      displayName: 'Automaster Tech Kolhapur',
      ownerName: 'Ajit Baburao Patil',
      accessModel: 'Dual Partner — Two Owners',
      phone: '+91 88882 89545',
      email: '',
      upiId: '',
      address: 'Sangli Fata Rd, near Shetakari Petrol Pump, Shiroli, Kolhapur, Maharashtra 416122',
      pinCode: '416122',
      businessType: 'Volkswagen, Skoda, Audi',
      workshopArea: '30 × 26 ft',
      businessHours: '10:00 AM – 7:00 PM',
      workingDays: 'Mon–Wed, Fri–Sun (Thu: Unconfigured)',
      thursdayStatus: 'Unconfigured / Unverified',
      diagnosticSetup: 'ODIS — Dual Laptop Setup (Old and New Versions)',
      defaultReserveAmount: 1000,
      logoDataUrl: '',
      selectedDate: todayShort,
      selectedDateIso: todayIso,
      calendarDateFilterActive: false
    },
    counters: {
      customerSeq: 4,
      staffSeq: 4,
      jobSeq: 5,
      invoiceSeq: 4
    },
    staff: [
      {
        id: 'STF-01',
        name: 'Rohan Patil',
        initials: 'RP',
        role: 'Senior VAG Technician',
        phone: '+91 98221 44110',
        email: '',
        status: 'Active',
        accountStatus: 'active',
        joinedDate: '12 Jan 2024',
        assignedJobs: ['JOB-101', 'JOB-104']
      },
      {
        id: 'STF-02',
        name: 'Sagar Kulkarni',
        initials: 'SK',
        role: 'ODIS Diagnostics Specialist',
        phone: '+91 97654 22890',
        email: '',
        status: 'Active',
        accountStatus: 'active',
        joinedDate: '05 Mar 2024',
        assignedJobs: ['JOB-102', 'JOB-103']
      },
      {
        id: 'STF-03',
        name: 'Pranav Deshmukh',
        initials: 'PD',
        role: 'Service Advisor',
        phone: '+91 98501 77321',
        email: '',
        status: 'Active',
        accountStatus: 'active',
        joinedDate: '18 Jul 2024',
        assignedJobs: []
      }
    ],
    customers: [
      {
        id: 'CUST-01',
        name: 'Vikramaditya Jadhav',
        phone: '+91 98230 11223',
        email: '',
        address: 'Tarabai Park, Kolhapur',
        vehicles: [
          {
            id: 'VEH-01',
            type: 'Car',
            regNumber: 'MH-09-EQ-4518',
            brand: 'Volkswagen',
            model: 'Polo GT TSI',
            year: '2021',
            notes: 'DSG service & synthetic oil preference'
          }
        ],
        serviceHistory: [
          {
            jobId: 'JOB-101',
            date: todayShort,
            vehicleNumber: 'MH-09-EQ-4518',
            vehicleModel: 'Volkswagen Polo GT TSI',
            serviceType: 'Periodic Maintenance + ODIS Scan',
            status: 'Ready',
            invoiceId: 'INV-01'
          }
        ]
      },
      {
        id: 'CUST-02',
        name: 'Snehal Chougule',
        phone: '+91 94220 55412',
        email: '',
        address: 'Nagala Park, Kolhapur',
        vehicles: [
          {
            id: 'VEH-02',
            type: 'Car',
            regNumber: 'MH-09-FS-8821',
            brand: 'Skoda',
            model: 'Octavia 2.0 TDI',
            year: '2020',
            notes: 'Front brake pad & suspension inspection'
          }
        ],
        serviceHistory: [
          {
            jobId: 'JOB-102',
            date: todayShort,
            vehicleNumber: 'MH-09-FS-8821',
            vehicleModel: 'Skoda Octavia 2.0 TDI',
            serviceType: 'Brake Overhaul & ODIS Calibration',
            status: 'Ready',
            invoiceId: 'INV-02'
          }
        ]
      },
      {
        id: 'CUST-03',
        name: 'Abhijit Shinde',
        phone: '+91 98902 66745',
        email: '',
        address: 'Rajarampuri, Kolhapur',
        vehicles: [
          {
            id: 'VEH-03',
            type: 'Car',
            regNumber: 'MH-09-GM-2099',
            brand: 'Audi',
            model: 'Q3 35 TDI',
            year: '2022',
            notes: 'AC cooling check & full diagnostic scan'
          }
        ],
        serviceHistory: [
          {
            jobId: 'JOB-103',
            date: yestShort,
            vehicleNumber: 'MH-09-GM-2099',
            vehicleModel: 'Audi Q3 35 TDI',
            serviceType: 'AC Service & Full ODIS Fault Scan',
            status: 'Ready',
            invoiceId: 'INV-03'
          },
          {
            jobId: 'JOB-104',
            date: todayShort,
            vehicleNumber: 'MH-09-GM-2099',
            vehicleModel: 'Audi Q3 35 TDI',
            serviceType: 'Wheel Alignment & Suspension Check',
            status: 'In-progress',
            invoiceId: ''
          }
        ]
      }
    ],
    jobs: [
      {
        id: 'JOB-101',
        customerId: 'CUST-01',
        customerName: 'Vikramaditya Jadhav',
        customerPhone: '+91 98230 11223',
        vehicleId: 'VEH-01',
        vehicleType: 'Car',
        vehicleNumber: 'MH-09-EQ-4518',
        vehicleModel: 'Volkswagen Polo GT TSI',
        serviceType: 'Periodic Maintenance + ODIS Scan',
        notes: '5W-40 full synthetic oil, oil filter, air filter, ODIS fault clear.',
        assignedStaffIds: ['STF-01'],
        assignedStaffNames: ['Rohan Patil'],
        expectedDelivery: 'Today, 05:30 PM',
        status: 'Ready',
        createdDateIso: todayIso,
        completedDateIso: todayIso,
        createdAt: new Date().toISOString(),
        invoiceId: 'INV-01'
      },
      {
        id: 'JOB-102',
        customerId: 'CUST-02',
        customerName: 'Snehal Chougule',
        customerPhone: '+91 94220 55412',
        vehicleId: 'VEH-02',
        vehicleType: 'Car',
        vehicleNumber: 'MH-09-FS-8821',
        vehicleModel: 'Skoda Octavia 2.0 TDI',
        serviceType: 'Brake Overhaul & ODIS Calibration',
        notes: 'Front OEM brake pads, rotor skimming, ABS bleeding via ODIS.',
        assignedStaffIds: ['STF-02'],
        assignedStaffNames: ['Sagar Kulkarni'],
        expectedDelivery: 'Today, 06:15 PM',
        status: 'Ready',
        createdDateIso: todayIso,
        completedDateIso: todayIso,
        createdAt: new Date().toISOString(),
        invoiceId: 'INV-02'
      },
      {
        id: 'JOB-103',
        customerId: 'CUST-03',
        customerName: 'Abhijit Shinde',
        customerPhone: '+91 98902 66745',
        vehicleId: 'VEH-03',
        vehicleType: 'Car',
        vehicleNumber: 'MH-09-GM-2099',
        vehicleModel: 'Audi Q3 35 TDI',
        serviceType: 'AC Service & Full ODIS Fault Scan',
        notes: 'Cabin filter replacement, refrigerant top-up, full module scan.',
        assignedStaffIds: ['STF-02'],
        assignedStaffNames: ['Sagar Kulkarni'],
        expectedDelivery: `${yestShort}, 06:00 PM`,
        status: 'Ready',
        createdDateIso: yestIso,
        completedDateIso: yestIso,
        createdAt: yestDate.toISOString(),
        invoiceId: 'INV-03'
      },
      {
        id: 'JOB-104',
        customerId: 'CUST-03',
        customerName: 'Abhijit Shinde',
        customerPhone: '+91 98902 66745',
        vehicleId: 'VEH-03',
        vehicleType: 'Car',
        vehicleNumber: 'MH-09-GM-2099',
        vehicleModel: 'Audi Q3 35 TDI',
        serviceType: 'Wheel Alignment & Suspension Check',
        notes: 'Lower arm bush inspection and front-end road test.',
        assignedStaffIds: ['STF-01'],
        assignedStaffNames: ['Rohan Patil'],
        expectedDelivery: 'Today, 06:45 PM',
        status: 'In-progress',
        createdDateIso: todayIso,
        completedDateIso: '',
        createdAt: new Date().toISOString(),
        invoiceId: ''
      }
    ],
    invoices: [
      {
        id: 'INV-01',
        jobId: 'JOB-101',
        customerId: 'CUST-01',
        customerName: 'Vikramaditya Jadhav',
        customerPhone: '+91 98230 11223',
        vehicleId: 'VEH-01',
        vehicleType: 'Car',
        vehicleNumber: 'MH-09-EQ-4518',
        vehicleModel: 'Volkswagen Polo GT TSI',
        date: todayShort,
        dateIso: todayIso,
        createdAt: new Date().toISOString(),
        items: [
          { description: 'VW 5W-40 Full Synthetic Engine Oil (4L)', qty: 1, rate: 4200 },
          { description: 'OEM Oil Filter & Air Filter Kit', qty: 1, rate: 1650 },
          { description: 'ODIS Diagnostic Scan & Periodic Labour', qty: 1, rate: 1500 }
        ],
        discount: 350,
        payments: [
          { amount: 7000, method: 'UPI', date: todayShort, dateIso: todayIso }
        ]
      },
      {
        id: 'INV-02',
        jobId: 'JOB-102',
        customerId: 'CUST-02',
        customerName: 'Snehal Chougule',
        customerPhone: '+91 94220 55412',
        vehicleId: 'VEH-02',
        vehicleType: 'Car',
        vehicleNumber: 'MH-09-FS-8821',
        vehicleModel: 'Skoda Octavia 2.0 TDI',
        date: todayShort,
        dateIso: todayIso,
        createdAt: new Date().toISOString(),
        items: [
          { description: 'Skoda OEM Front Brake Pad Set', qty: 1, rate: 5400 },
          { description: 'Brake Rotor Skimming & ABS Bleeding', qty: 1, rate: 1800 },
          { description: 'ODIS Calibration & Labour', qty: 1, rate: 1200 }
        ],
        discount: 400,
        payments: [
          { amount: 4000, method: 'Cash', date: todayShort, dateIso: todayIso }
        ]
      },
      {
        id: 'INV-03',
        jobId: 'JOB-103',
        customerId: 'CUST-03',
        customerName: 'Abhijit Shinde',
        customerPhone: '+91 98902 66745',
        vehicleId: 'VEH-03',
        vehicleType: 'Car',
        vehicleNumber: 'MH-09-GM-2099',
        vehicleModel: 'Audi Q3 35 TDI',
        date: yestShort,
        dateIso: yestIso,
        createdAt: yestDate.toISOString(),
        items: [
          { description: 'Audi Cabin Carbon Filter', qty: 1, rate: 2100 },
          { description: 'AC Gas Recovery & Recharge (R134a)', qty: 1, rate: 2400 },
          { description: 'ODIS Full Module Diagnostic Scan', qty: 1, rate: 1000 }
        ],
        discount: 0,
        payments: []
      }
    ]
  };
}

const INITIAL_DATA = createInitialData();

function formatCurrency(amount) {
  const num = Number(amount) || 0;
  return '₹' + num.toLocaleString('en-IN', {
    maximumFractionDigits: 0
  });
}

/**
 * Formats sequential invoice numbers: INV-01, INV-02 ... INV-99, INV-100, INV-101
 */
function formatInvoiceNumber(seq, formatPattern = null) {
  const n = Math.max(1, Number(seq) || 1);
  const fmt =
    formatPattern ||
    (typeof AppState !== 'undefined' &&
    AppState.data &&
    AppState.data.invoiceSettings &&
    AppState.data.invoiceSettings.invoiceFormat
      ? AppState.data.invoiceSettings.invoiceFormat
      : 'INV-01');
  if (fmt === 'INV-001') return `INV-${String(n).padStart(3, '0')}`;
  if (fmt === 'INVOICE-001') return `INVOICE-${String(n).padStart(3, '0')}`;
  if (fmt === 'INV-{####}') return `INV-${String(n).padStart(4, '0')}`;
  return `INV-${String(n).padStart(2, '0')}`;
}

/**
 * Dynamically calculates invoice subtotal, discount, grand total, paid amount, and pending balance.
 * Supports both { qty, rate } items and legacy { amount } items.
 */
function calculateInvoiceSummary(invoice) {
  const items = (invoice.items || []).map((item) => {
    const qty = Number(item.qty) > 0 ? Number(item.qty) : 1;
    const rate = item.rate !== undefined ? Number(item.rate) || 0 : Number(item.amount) || 0;
    const amount = Math.round(qty * rate);
    return {
      ...item,
      qty,
      rate,
      amount
    };
  });

  const subtotal = items.reduce((sum, item) => sum + item.amount, 0);
  const discount = Math.max(0, Number(invoice.discount) || 0);
  const total = Math.max(0, subtotal - discount);
  const paid = (invoice.payments || []).reduce((sum, p) => sum + (Number(p.amount) || 0), 0);
  const balance = Math.max(0, total - paid);
  const percentPaid = total > 0 ? Math.min(100, Math.round((paid / total) * 100)) : 100;

  let status = 'Unpaid';
  if (balance === 0 && total > 0) {
    status = 'Paid';
  } else if (paid > 0 && balance > 0) {
    status = 'Partially Paid';
  }

  const latestPayment = invoice.payments && invoice.payments.length > 0 ? invoice.payments[0] : null;

  return {
    items,
    subtotal,
    discount,
    total,
    paid,
    balance,
    percentPaid,
    status,
    latestMethod: latestPayment ? latestPayment.method : 'Cash'
  };
}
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

function loadPersistedData() {
  // Demo accounts (admin@example.com & staff@example.com) always start with clean, empty data.
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (err) {
    // Ignore storage restrictions
  }
  const fresh = cloneDeep(INITIAL_DATA);
  const todayNow = new Date();
  const todayIso = `${todayNow.getFullYear()}-${String(todayNow.getMonth() + 1).padStart(2, '0')}-${String(todayNow.getDate()).padStart(2, '0')}`;
  const wk3 = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][todayNow.getDay()];
  const mShort = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][todayNow.getMonth()];
  const mFull = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'][todayNow.getMonth()];
  fresh.businessProfile.selectedDateIso = todayIso;
  fresh.businessProfile.selectedDateFormatted = `${String(todayNow.getDate()).padStart(2, '0')} ${mShort} ${todayNow.getFullYear()}`;
  fresh.businessProfile.currentDateLabel = `${wk3}, ${todayNow.getDate()} ${mShort} ${todayNow.getFullYear()}`;
  fresh.businessProfile.currentMonthLabel = `${mFull} ${todayNow.getFullYear()}`;
  fresh.businessProfile.calendarDateFilterActive = false;
  fresh.customers.forEach(normalizeCustomer);
  return fresh;
}

function savePersistedData() {
  // Ephemeral demo policy: do NOT persist demo edits to localStorage so every refresh/re-login starts clean.
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (err) {
    // Ignore storage restrictions
  }
}

const ReadyTransitionStore = {
  KEY: 'gf_ready_transitions_v1',
  _read() {
    try {
      const raw = localStorage.getItem(this.KEY);
      const parsed = raw ? JSON.parse(raw) : {};
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (_) {
      return {};
    }
  },
  _write(map) {
    try {
      localStorage.setItem(this.KEY, JSON.stringify(map));
    } catch (_) {}
  },
  _key(garageId, jobKey) {
    return `${String(garageId || 'default')}::${String(jobKey || '')}`;
  },
  get(garageId, jobKey) {
    if (!jobKey) return null;
    const map = this._read();
    return map[this._key(garageId, jobKey)] || null;
  },
  set(garageId, jobKey, isoTimestamp) {
    if (!jobKey || !isoTimestamp) return;
    const map = this._read();
    map[this._key(garageId, jobKey)] = isoTimestamp;
    this._write(map);
  },
  clear(garageId, jobKey) {
    if (!jobKey) return;
    const map = this._read();
    const k = this._key(garageId, jobKey);
    if (k in map) {
      delete map[k];
      this._write(map);
    }
  }
};



/* ==========================================================================
   Standalone Local Admin AppState (Zero Auth / Local State Only)
   ========================================================================== */
const AppState = {
  user: ADMIN_USER,
  currentRoute: 'dashboard',
  routeParams: {},
  listeners: [],
  data: loadPersistedData(),
  filters: {
    servicesStatus: 'All',
    servicesQuery: '',
    customersQuery: '',
    staffStatus: 'All',
    staffQuery: '',
    paymentsStatus: 'All',
    paymentsQuery: ''
  },

  subscribe(fn) {
    this.listeners.push(fn);
  },

  notify() {
    savePersistedData();
    this.listeners.forEach((fn) => {
      try { fn(this); } catch (e) {}
    });
  },

  hasPermission() {
    return true;
  },

  resetDemoData() {
    this.data = cloneDeep(createInitialData());
    savePersistedData();
    this.notify();
  },

  getCustomerById(customerId) {
    return this.data.customers.find((c) => c.id === customerId) || null;
  },

  getStaffById(staffId) {
    return this.data.staff.find((s) => s.id === staffId) || null;
  },

  getJobById(jobId) {
    return this.data.jobs.find((j) => j.id === jobId) || null;
  },

  getInvoiceById(invoiceId) {
    return this.data.invoices.find((inv) => inv.id === invoiceId) || null;
  },

  isInvoiceComplete(invoiceOrId) {
    const inv = typeof invoiceOrId === 'string' ? this.getInvoiceById(invoiceOrId) : invoiceOrId;
    if (!inv) return false;
    const summary = calculateInvoiceSummary(inv);
    return summary.total > 0 && summary.balance === 0 && summary.paid >= summary.total;
  },

  peekNextJobId() {
    const existingNums = this.data.jobs
      .map((j) => parseInt(String(j.id || '').replace(/\D/g, ''), 10))
      .filter((n) => !Number.isNaN(n));
    const maxNum = existingNums.length ? Math.max(...existingNums) : 100;
    const nextSeq = Math.max(Number((this.data.counters && this.data.counters.jobSeq) || 101), maxNum + 1);
    return `JOB-${nextSeq}`;
  },

  peekNextInvoiceNumber() {
    const existingNums = this.data.invoices
      .map((inv) => parseInt(String(inv.id || '').replace(/\D/g, ''), 10))
      .filter((n) => !Number.isNaN(n));
    const maxNum = existingNums.length ? Math.max(...existingNums) : 0;
    const nextSeq = Math.max(Number((this.data.counters && this.data.counters.invoiceSeq) || 1), maxNum + 1);
    return formatInvoiceNumber(nextSeq);
  },

  isJobStatusLocked(jobId) {
    const job = this.getJobById(jobId);
    if (!job) return false;
    const linked = this.getInvoiceByJobId(job.id, job.invoiceId);
    return Boolean(linked);
  },

  updateJobStatus(jobId, rawStatus) {
    const job = this.getJobById(jobId);
    if (!job) return false;
    if (this.isJobStatusLocked(jobId) && normalizeServiceStatus(rawStatus) !== 'Ready') {
      return false;
    }
    const normalized = normalizeServiceStatus(rawStatus);
    job.status = normalized;
    if (normalized === 'Ready') {
      job.completedDateIso = getLocalTodayIso();
      ReadyTransitionStore.markReadyNow(job.id);
    } else {
      job.completedDateIso = '';
    }
    const customer = this.getCustomerById(job.customerId);
    if (customer && Array.isArray(customer.serviceHistory)) {
      const h = customer.serviceHistory.find((row) => row.jobId === job.id);
      if (h) h.status = normalized;
    }
    this.notify();
    return true;
  },

  getAuthoritativeJobStatus(jobId, fallbackStatus = 'Received') {
    const job = this.getJobById(jobId);
    return job ? normalizeServiceStatus(job.status) : normalizeServiceStatus(fallbackStatus);
  },

  saveCustomerWithVehicles(payload) {
    const name = String(payload.name || '').trim();
    const phone = String(payload.phone || '').trim();
    if (!name || !phone) {
      return { ok: false, error: 'Customer name and phone number are required.' };
    }
    const vehicles = (payload.vehicles || [])
      .filter((v) => v && String(v.regNumber || '').trim())
      .map((v, idx) => ({
        id: v.id || `VEH-${Date.now()}-${idx + 1}`,
        type: v.type || 'Car',
        regNumber: normalizeVehicleRegNumber(v.regNumber),
        brand: String(v.brand || '').trim(),
        model: String(v.model || '').trim(),
        year: String(v.year || '').trim(),
        notes: String(v.notes || '').trim()
      }));

    if (vehicles.length === 0) {
      return { ok: false, error: 'Please add at least one vehicle with a registration number.' };
    }

    const cleanDigits = phone.replace(/\D/g, '').slice(-10);
    if (payload.id) {
      const existing = this.getCustomerById(payload.id);
      if (!existing) return { ok: false, error: 'Customer record not found.' };
      const dup = this.data.customers.find(
        (c) => c.id !== payload.id && String(c.phone || '').replace(/\D/g, '').slice(-10) === cleanDigits
      );
      if (dup) return { ok: false, error: `Another customer (${dup.name}) already uses this phone number.` };
      existing.name = name;
      existing.phone = phone;
      existing.email = String(payload.email || '').trim();
      existing.address = String(payload.address || '').trim();
      existing.vehicles = vehicles;
      this.notify();
      return { ok: true, customer: existing };
    }

    const dup = this.data.customers.find(
      (c) => String(c.phone || '').replace(/\D/g, '').slice(-10) === cleanDigits
    );
    if (dup) {
      return { ok: false, error: `A customer with this mobile number already exists (${dup.name}).` };
    }

    const seq = (this.data.counters.customerSeq || this.data.customers.length + 1);
    this.data.counters.customerSeq = seq + 1;
    const customer = {
      id: `CUST-${String(seq).padStart(2, '0')}`,
      name,
      phone,
      email: String(payload.email || '').trim(),
      address: String(payload.address || '').trim(),
      vehicles,
      serviceHistory: []
    };
    this.data.customers.unshift(customer);
    this.notify();
    return { ok: true, customer };
  },

  addVehicleToCustomer(customerId, vehiclePayload) {
    const customer = this.getCustomerById(customerId);
    if (!customer) return { ok: false, error: 'Customer not found.' };
    const reg = normalizeVehicleRegNumber(vehiclePayload.regNumber || '');
    if (!reg) return { ok: false, error: 'Vehicle registration number is required.' };
    if (!Array.isArray(customer.vehicles)) customer.vehicles = [];
    if (customer.vehicles.some((v) => normalizeVehicleRegNumber(v.regNumber) === reg)) {
      return { ok: false, error: 'This vehicle registration number is already added for this customer.' };
    }
    const newVeh = {
      id: `VEH-${Date.now()}`,
      type: vehiclePayload.type || 'Car',
      regNumber: reg,
      brand: String(vehiclePayload.brand || '').trim(),
      model: String(vehiclePayload.model || '').trim(),
      year: String(vehiclePayload.year || '').trim(),
      notes: String(vehiclePayload.notes || '').trim()
    };
    customer.vehicles.push(newVeh);
    this.notify();
    return { ok: true, vehicle: newVeh };
  },

  createServiceVisit(payload) {
    const customer = this.getCustomerById(payload.customerId);
    if (!customer) return { ok: false, error: 'Please select a valid customer.' };
    const vehicle = (customer.vehicles || []).find((v) => v.id === payload.vehicleId) || customer.vehicles[0];
    if (!vehicle) return { ok: false, error: 'Please select a vehicle.' };

    const serviceType = String(payload.serviceType || '').trim();
    if (!serviceType) return { ok: false, error: 'Please enter the service type or complaint.' };

    const jobId = this.peekNextJobId();
    const numericSeq = parseInt(jobId.replace(/\D/g, ''), 10) || 101;
    this.data.counters.jobSeq = numericSeq + 1;

    const assignedStaffIds = Array.isArray(payload.assignedStaffIds) ? payload.assignedStaffIds : [];
    const assignedStaffNames = assignedStaffIds
      .map((sid) => {
        const st = this.getStaffById(sid);
        return st ? st.name : null;
      })
      .filter(Boolean);

    const todayIso = getLocalTodayIso();
    const todayShort = parseSelectedDateMeta(todayIso).formattedShort;
    const status = normalizeServiceStatus(payload.status || 'Received');
    const modelLabel = [vehicle.brand, vehicle.model].filter(Boolean).join(' ').trim() || vehicle.type || 'Vehicle';

    const job = {
      id: jobId,
      customerId: customer.id,
      customerName: customer.name,
      customerPhone: customer.phone,
      vehicleId: vehicle.id,
      vehicleType: vehicle.type || 'Car',
      vehicleNumber: vehicle.regNumber,
      vehicleModel: modelLabel,
      serviceType,
      notes: String(payload.notes || '').trim(),
      assignedStaffIds,
      assignedStaffNames,
      expectedDelivery: String(payload.expectedDelivery || 'Today, 06:00 PM').trim(),
      status,
      createdDateIso: todayIso,
      completedDateIso: status === 'Ready' ? todayIso : '',
      createdAt: new Date().toISOString(),
      invoiceId: ''
    };

    this.data.jobs.unshift(job);
    if (!Array.isArray(customer.serviceHistory)) customer.serviceHistory = [];
    customer.serviceHistory.unshift({
      jobId: job.id,
      date: todayShort,
      vehicleNumber: job.vehicleNumber,
      vehicleModel: job.vehicleModel,
      serviceType: job.serviceType,
      status: job.status,
      invoiceId: ''
    });

    assignedStaffIds.forEach((sid) => {
      const st = this.getStaffById(sid);
      if (st) {
        if (!Array.isArray(st.assignedJobs)) st.assignedJobs = [];
        if (!st.assignedJobs.includes(job.id)) st.assignedJobs.unshift(job.id);
      }
    });

    this.notify();
    return { ok: true, job };
  },

  saveStaffMember(payload) {
    const name = String(payload.name || '').trim();
    const role = String(payload.role || '').trim();
    const phone = String(payload.phone || '').trim();
    if (!name || !role) {
      return { ok: false, error: 'Staff name and role are required.' };
    }
    if (payload.id) {
      const st = this.getStaffById(payload.id);
      if (!st) return { ok: false, error: 'Staff member not found.' };
      st.name = name;
      st.initials = getInitials(name);
      st.role = role;
      st.phone = phone;
      st.email = String(payload.email || '').trim();
      st.status = payload.status || st.status || 'Active';
      st.accountStatus = st.status === 'Active' ? 'active' : 'inactive';
      this.notify();
      return { ok: true, staff: st };
    }
    const seq = (this.data.counters.staffSeq || this.data.staff.length + 1);
    this.data.counters.staffSeq = seq + 1;
    const todayShort = parseSelectedDateMeta(getLocalTodayIso()).formattedShort;
    const newStaff = {
      id: `STF-${String(seq).padStart(2, '0')}`,
      name,
      initials: getInitials(name),
      role,
      phone,
      email: String(payload.email || '').trim(),
      status: payload.status || 'Active',
      accountStatus: (payload.status || 'Active') === 'Active' ? 'active' : 'inactive',
      joinedDate: todayShort,
      assignedJobs: []
    };
    this.data.staff.unshift(newStaff);
    this.notify();
    return { ok: true, staff: newStaff };
  },

  approveStaffAccount(staffId) {
    const st = this.getStaffById(staffId);
    if (!st) return null;
    st.status = 'Active';
    st.accountStatus = 'active';
    this.notify();
    return st;
  },

  toggleStaffActiveStatus(staffId) {
    const st = this.getStaffById(staffId);
    if (!st) return null;
    st.status = st.status === 'Active' ? 'Inactive' : 'Active';
    st.accountStatus = st.status === 'Active' ? 'active' : 'inactive';
    this.notify();
    return st;
  },

  getInvoiceByJobId(jobId, explicitInvoiceId = '') {
    if (explicitInvoiceId) {
      const byExplicit = this.getInvoiceById(explicitInvoiceId);
      if (byExplicit) return byExplicit;
    }
    if (!jobId) return null;
    return this.data.invoices.find((inv) => inv.jobId === jobId) || null;
  },

  generateBill(payload) {
    const customer = this.getCustomerById(payload.customerId);
    if (!customer) return { ok: false, error: 'Please select a customer.' };
    const vehicle = (customer.vehicles || []).find((v) => v.id === payload.vehicleId) || customer.vehicles[0];
    if (!vehicle) return { ok: false, error: 'Please select a vehicle.' };

    // Prevent duplicate invoice for the same service job
    if (payload.jobId) {
      const existingForJob = this.getInvoiceByJobId(payload.jobId);
      if (existingForJob) {
        return {
          ok: false,
          error: `A bill (${existingForJob.id}) already exists for service job ${payload.jobId}. Edit that bill instead.`
        };
      }
    }

    const cleanItems = (payload.items || [])
      .map((item) => ({
        description: String(item.description || '').trim(),
        qty: Math.max(1, Number(item.qty) || 1),
        rate: Math.max(0, Number(item.rate) || 0)
      }))
      .filter((item) => item.description);

    if (cleanItems.length === 0) {
      return { ok: false, error: 'Add at least one billable item or service description.' };
    }

    const subtotal = cleanItems.reduce((sum, it) => sum + it.qty * it.rate, 0);
    const discount = Math.max(0, Number(payload.discount) || 0);
    if (discount > subtotal) {
      return { ok: false, error: 'Discount cannot exceed the subtotal amount.' };
    }
    const payable = Math.max(0, subtotal - discount);
    if (payable <= 0) {
      return { ok: false, error: 'Total payable amount must be greater than ₹0.' };
    }

    const received = Number(payload.amountReceived);
    if (Number.isNaN(received) || received < 0) {
      return { ok: false, error: 'Amount received must be ₹0 or greater.' };
    }
    if (received > payable) {
      return { ok: false, error: `Amount received cannot exceed payable total (${formatCurrency(payable)}).` };
    }

    const customNo = String(payload.customInvoiceNumber || '').trim();
    const invId = customNo || this.peekNextInvoiceNumber();
    if (this.getInvoiceById(invId)) {
      return { ok: false, error: `Invoice number ${invId} already exists. Please use a unique number.` };
    }
    const parsedSeq = parseInt(invId.replace(/\D/g, ''), 10);
    if (!Number.isNaN(parsedSeq)) {
      this.data.counters.invoiceSeq = Math.max(this.data.counters.invoiceSeq || 1, parsedSeq + 1);
    } else {
      this.data.counters.invoiceSeq = (this.data.counters.invoiceSeq || 1) + 1;
    }

    const dateIso = toLocalIsoDate(payload.date) || getLocalTodayIso();
    const dateShort = parseSelectedDateMeta(dateIso).formattedShort;
    const modelLabel = [vehicle.brand, vehicle.model].filter(Boolean).join(' ').trim() || vehicle.type || 'Vehicle';

    const payments = [];
    if (received > 0) {
      payments.push({
        amount: received,
        method: payload.paymentMethod || 'Cash',
        date: dateShort,
        dateIso
      });
    }

    const invoice = {
      id: invId,
      jobId: payload.jobId || '',
      customerId: customer.id,
      customerName: customer.name,
      customerPhone: customer.phone,
      vehicleId: vehicle.id,
      vehicleType: vehicle.type || 'Car',
      vehicleNumber: vehicle.regNumber,
      vehicleModel: modelLabel,
      date: dateShort,
      dateIso,
      createdAt: new Date().toISOString(),
      items: cleanItems,
      discount,
      payments
    };

    this.data.invoices.unshift(invoice);

    if (payload.jobId) {
      const job = this.getJobById(payload.jobId);
      if (job) {
        job.invoiceId = invoice.id;
        job.status = 'Ready';
        if (!job.completedDateIso) job.completedDateIso = getLocalTodayIso();
      }
      if (Array.isArray(customer.serviceHistory)) {
        const h = customer.serviceHistory.find((row) => row.jobId === payload.jobId);
        if (h) {
          h.invoiceId = invoice.id;
          h.status = 'Ready';
        }
      }
    }

    this.notify();
    const summary = calculateInvoiceSummary(invoice);
    return { ok: true, invoice, summary, isComplete: summary.balance === 0 && summary.total > 0 };
  },

  updateExistingBill(invoiceId, payload) {
    const inv = this.getInvoiceById(invoiceId);
    if (!inv) return { ok: false, error: 'Invoice record not found.' };

    const cleanItems = (payload.items || [])
      .map((item) => ({
        description: String(item.description || '').trim(),
        qty: Math.max(1, Number(item.qty) || 1),
        rate: Math.max(0, Number(item.rate) || 0)
      }))
      .filter((item) => item.description);

    if (cleanItems.length === 0) {
      return { ok: false, error: 'Add at least one billable item.' };
    }

    const subtotal = cleanItems.reduce((sum, it) => sum + it.qty * it.rate, 0);
    const discount = Math.max(0, Number(payload.discount) || 0);
    if (discount > subtotal) {
      return { ok: false, error: 'Discount cannot exceed the subtotal.' };
    }
    const payable = Math.max(0, subtotal - discount);
    if (payable <= 0) {
      return { ok: false, error: 'Total payable amount must be greater than ₹0.' };
    }

    const received = Number(payload.amountReceived);
    if (Number.isNaN(received) || received < 0) {
      return { ok: false, error: 'Amount received must be ₹0 or greater.' };
    }
    if (received > payable) {
      return { ok: false, error: `Amount received cannot exceed payable total (${formatCurrency(payable)}).` };
    }

    const dateIso = toLocalIsoDate(payload.date) || inv.dateIso || getLocalTodayIso();
    const dateShort = parseSelectedDateMeta(dateIso).formattedShort;

    inv.date = dateShort;
    inv.dateIso = dateIso;
    inv.items = cleanItems;
    inv.discount = discount;

    const currentPaid = (inv.payments || []).reduce((s, p) => s + (Number(p.amount) || 0), 0);
    if (received !== currentPaid) {
      inv.payments = received > 0
        ? [{ amount: received, method: payload.paymentMethod || 'Cash', date: dateShort, dateIso }]
        : [];
    } else if (inv.payments.length > 0 && payload.paymentMethod) {
      inv.payments[inv.payments.length - 1].method = payload.paymentMethod;
    }

    this.notify();
    const summary = calculateInvoiceSummary(inv);
    return { ok: true, invoice: inv, summary, isComplete: summary.balance === 0 && summary.total > 0 };
  },

  recordPayment(invoiceId, paymentPayload) {
    const inv = this.getInvoiceById(invoiceId);
    if (!inv) return { ok: false, error: 'Invoice record not found.' };
    const summary = calculateInvoiceSummary(inv);
    const amt = Number(paymentPayload.amount);
    if (Number.isNaN(amt) || amt <= 0) {
      return { ok: false, error: 'Please enter a valid payment amount greater than ₹0.' };
    }
    if (amt > summary.balance) {
      return { ok: false, error: `Payment cannot exceed remaining balance (${formatCurrency(summary.balance)}).` };
    }

    const todayIso = getLocalTodayIso();
    const todayShort = parseSelectedDateMeta(todayIso).formattedShort;
    if (!Array.isArray(inv.payments)) inv.payments = [];
    inv.payments.push({
      amount: amt,
      method: paymentPayload.method || 'Cash',
      date: todayShort,
      dateIso: todayIso
    });

    this.notify();
    const updatedSummary = calculateInvoiceSummary(inv);
    return { ok: true, invoice: inv, summary: updatedSummary, isComplete: updatedSummary.balance === 0 };
  },

  updateBusinessProfile(payload) {
    this.data.businessProfile = {
      ...this.data.businessProfile,
      ...payload
    };
    this.notify();
  },

  setSelectedDashboardDate(dateIso, formattedDate, fullLabel, filterActive = false) {
    this.data.businessProfile.selectedDateIso = dateIso;
    this.data.businessProfile.selectedDate = formattedDate;
    this.data.businessProfile.calendarDateFilterActive = Boolean(filterActive);
    this.notify();
  }
};

/* ==========================================================================
   Admin Portal Router (13 Admin Routes + Hard Invoice Payment-Completion Guard)
   ========================================================================== */
const ADMIN_ROUTES = Object.freeze([
  'dashboard',
  'services',
  'new-service',
  'customers',
  'add-customer',
  'customer-profile',
  'staff-list',
  'add-staff',
  'staff-profile',
  'payments',
  'create-bill',
  'invoice-preview',
  'business-profile'
]);

const Router = {
  routes: {},

  register(name, handler) {
    this.routes[name] = handler;
  },

  navigate(routeName, params = {}) {
    let target = ADMIN_ROUTES.includes(routeName) ? routeName : 'dashboard';

    // HARD PAYMENT COMPLETION GUARD: Never allow entering invoice-preview unless payment is COMPLETE
    if (target === 'invoice-preview') {
      const invId = params && params.invoiceId;
      const inv = AppState.getInvoiceById(invId);
      if (!inv || !AppState.isInvoiceComplete(inv)) {
        showToast(
          'Invoice can only be viewed or downloaded once payment is fully completed (₹0 pending).',
          'warning'
        );
        target = 'payments';
        params = {};
      }
    }

    AppState.currentRoute = target;
    AppState.routeParams = params || {};

    const handler = this.routes[target];
    if (typeof handler === 'function') {
      handler(AppState.routeParams);
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  }
};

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

function getPaymentDateIso(payment) {
  if (!payment || typeof payment !== 'object') return '';
  return (
    toLocalIsoDate(payment.dateIso) ||
    toLocalIsoDate(payment.paidAt) ||
    toLocalIsoDate(payment.paid_at) ||
    toLocalIsoDate(payment.createdAt) ||
    toLocalIsoDate(payment.created_at) ||
    toLocalIsoDate(payment.date) ||
    ''
  );
}

/**
 * Cash/collected revenue calculation engine (Today's Revenue, Monthly Revenue, Total Revenue).
 * - Deduplicates invoices by (dbId || id) and payment records by (dbId || invoiceKey::paymentId).
 * - Skips deleted or cancelled invoices and non-positive payment records.
 * - Attributes every valid payment event to its actual local payment transaction date
 *   (never substituting the invoice's original creation date for a later payment).
 * - Monthly Revenue matches exact calendar month YYYY-MM (automatically respects 28/29/30/31-day
 *   months, leap years, and year rollovers).
 * - Total Revenue is cumulative all-time across all valid recorded payments and never resets.
 */
function computeRevenueMetrics(invoices, referenceDateIso = getLocalTodayIso()) {
  const refIso = toLocalIsoDate(referenceDateIso) || getLocalTodayIso();
  const refMonthPrefix = refIso.slice(0, 7);

  let todayRevenue = 0;
  let monthlyRevenue = 0;
  let totalRevenue = 0;

  const seenInvoiceKeys = new Set();
  const seenPaymentKeys = new Set();

  (Array.isArray(invoices) ? invoices : []).forEach((inv, invIdx) => {
    if (!inv || inv.deleted) return;
    const statusLower = String(inv.status || '').trim().toLowerCase();
    if (statusLower === 'cancelled' || statusLower === 'void' || statusLower === 'deleted') return;

    const invKey = inv.dbId ? `db:${inv.dbId}` : (inv.id ? `id:${inv.id}` : `idx:${invIdx}`);
    if (seenInvoiceKeys.has(invKey)) return;
    seenInvoiceKeys.add(invKey);

    const payments = Array.isArray(inv.payments) ? inv.payments : [];
    payments.forEach((p, pIdx) => {
      if (!p || p.deleted) return;
      const amount = Number(p.amount);
      if (!Number.isFinite(amount) || amount <= 0) return;

      const payKey = p.dbId
        ? `paydb:${p.dbId}`
        : `${invKey}::${p.id ? `payid:${p.id}` : `payidx:${pIdx}`}`;
      if (seenPaymentKeys.has(payKey)) return;
      seenPaymentKeys.add(payKey);

      totalRevenue += amount;

      const payDateIso = getPaymentDateIso(p);
      if (payDateIso) {
        if (payDateIso === refIso) {
          todayRevenue += amount;
        }
        if (payDateIso.slice(0, 7) === refMonthPrefix) {
          monthlyRevenue += amount;
        }
      }
    });
  });

  return {
    todayRevenue,
    monthlyRevenue,
    totalRevenue,
    referenceDateIso: refIso,
    referenceMonth: refMonthPrefix
  };
}

function ensureRevenueRolloverWatcher() {
  if (typeof window === 'undefined' || window.__gfDailyRevenueWatcherBound) return;
  window.__gfDailyRevenueWatcherBound = true;
  window.__gfLastKnownTodayIso = getLocalTodayIso();
  const checkDailyRollover = () => {
    const currentIso = getLocalTodayIso();
    if (currentIso !== window.__gfLastKnownTodayIso) {
      window.__gfLastKnownTodayIso = currentIso;
      if (AppState.data && AppState.data.businessProfile && !AppState.data.businessProfile.calendarDateFilterActive) {
        AppState.data.businessProfile.selectedDateIso = currentIso;
        AppState.data.businessProfile.selectedDateFormatted = parseSelectedDateMeta(currentIso).formattedShort;
      }
      if (AppState.user && (AppState.currentRoute === 'dashboard' || AppState.currentRoute === 'payments')) {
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

  const configSvg = `
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M3 21h18"></path>
      <path d="M5 21V7l8-4v18"></path>
      <path d="M19 21V11l-6-4"></path>
      <path d="M9 9v.01"></path>
      <path d="M9 12v.01"></path>
      <path d="M9 15v.01"></path>
      <path d="M9 18v.01"></path>
    </svg>
  `;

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
          <button
            type="button"
            class="icon-btn top-header-icon-btn"
            id="top-business-config-btn"
            data-nav="business-profile"
            aria-label="Business Configuration"
            title="Business Configuration"
          >
            ${configSvg}
          </button>
        </div>
      </div>
    </header>
  `;
}

function getActiveTabKey(route) {
  if (['services', 'new-service'].includes(route)) return 'services';
  if (['customers', 'add-customer', 'customer-profile'].includes(route)) return 'customers';
  if (['payments', 'create-bill', 'invoice-preview'].includes(route)) return 'payments';
  return 'dashboard';
}

function renderBottomNav(activeRoute) {
  const navTab = getActiveTabKey(activeRoute);
  const items = [
    { key: 'dashboard', label: 'Home', icon: ICONS.home, activeIcon: ICONS.homeActive },
    { key: 'services', label: 'Services', icon: ICONS.wrench, activeIcon: ICONS.wrenchActive },
    { key: 'customers', label: 'Customers', icon: ICONS.users, activeIcon: ICONS.usersActive },
    { key: 'payments', label: 'Payments', icon: ICONS.wallet, activeIcon: ICONS.walletActive }
  ];

  return `
    <nav
      class="bottom-nav"
      style="grid-template-columns: repeat(4, minmax(0, 1fr));"
      aria-label="Primary Admin navigation"
    >
      ${items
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
function openInvoiceDatePickerModal(initialDateStr, onSelectDate) {
  const todayIso = getLocalTodayIso();
  const monthsShort = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthsFull = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  let activeIso = todayIso;
  if (initialDateStr) {
    const clean = String(initialDateStr).trim();
    if (/^\d{4}-\d{2}-\d{2}$/.test(clean)) {
      activeIso = clean;
    } else {
      const m = clean.match(/^(\d{1,2})\s+([A-Za-z]+)\s+(\d{4})/);
      if (m) {
        const dNum = Number(m[1]);
        const mName = m[2].slice(0, 3).toLowerCase();
        const yNum = Number(m[3]);
        const mIdx = monthsShort.findIndex((x) => x.toLowerCase() === mName);
        if (mIdx >= 0 && yNum > 2000) {
          activeIso = `${yNum}-${String(mIdx + 1).padStart(2, '0')}-${String(dNum).padStart(2, '0')}`;
        }
      }
    }
  }

  let parsed = parseSelectedDateMeta(activeIso);
  let viewYear = parsed.year;
  let viewMonth = parsed.month;
  const todayMeta = parseSelectedDateMeta(todayIso);

  Modal.open({
    title: 'Select Date',
    centered: true,
    bodyHtml: `
      <div>
        <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:10px;">
          <button type="button" class="icon-btn-sm" id="inv-cal-prev-btn" aria-label="Previous Month">
            ${ICONS.chevronLeft}
          </button>
          <div id="inv-cal-month-title" style="font-size:15px; font-weight:900; color:var(--color-text);"></div>
          <button type="button" class="icon-btn-sm" id="inv-cal-next-btn" aria-label="Next Month">
            ${ICONS.chevronRight}
          </button>
        </div>

        <div class="calendar-grid-header">
          ${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
            .map((d) => `<div class="calendar-weekday-cell">${d}</div>`)
            .join('')}
        </div>

        <div class="calendar-days-grid" id="inv-cal-days-container" style="margin-bottom:14px;"></div>

        <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; border-top:1px solid var(--color-border-subtle); padding-top:12px;">
          <button type="button" class="btn btn-outline btn-pill" id="inv-cal-today-btn" style="flex:1;">
            Today (${escapeHtml(todayMeta.shortButtonLabel)})
          </button>
          <button type="button" class="btn btn-primary btn-pill" id="inv-cal-done-btn" style="flex:1.2;">
            Confirm Date
          </button>
        </div>
      </div>
    `,
    onMount(modalEl) {
      const monthTitleEl = modalEl.querySelector('#inv-cal-month-title');
      const daysContainer = modalEl.querySelector('#inv-cal-days-container');

      function renderGrid() {
        monthTitleEl.textContent = `${monthsFull[viewMonth]} ${viewYear}`;
        const firstDayIdx = new Date(viewYear, viewMonth, 1).getDay();
        const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
        const cells = [];
        for (let i = 0; i < firstDayIdx; i++) {
          cells.push(`<div class="calendar-day-btn muted"></div>`);
        }
        for (let d = 1; d <= daysInMonth; d++) {
          const iso = `${viewYear}-${String(viewMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
          const isToday = iso === todayIso;
          const isSelected = iso === activeIso;
          cells.push(`
            <button
              type="button"
              class="calendar-day-btn ${isSelected ? 'active' : isToday ? 'today-outline' : ''}"
              data-inv-cal-iso="${iso}"
            >
              <span>${d}</span>
            </button>
          `);
        }
        daysContainer.innerHTML = cells.join('');
        daysContainer.querySelectorAll('[data-inv-cal-iso]').forEach((btn) => {
          btn.addEventListener('click', () => {
            activeIso = btn.getAttribute('data-inv-cal-iso');
            renderGrid();
          });
        });
      }

      modalEl.querySelector('#inv-cal-prev-btn').addEventListener('click', () => {
        viewMonth--;
        if (viewMonth < 0) {
          viewMonth = 11;
          viewYear--;
        }
        renderGrid();
      });

      modalEl.querySelector('#inv-cal-next-btn').addEventListener('click', () => {
        viewMonth++;
        if (viewMonth > 11) {
          viewMonth = 0;
          viewYear++;
        }
        renderGrid();
      });

      modalEl.querySelector('#inv-cal-today-btn').addEventListener('click', () => {
        activeIso = todayIso;
        const meta = parseSelectedDateMeta(activeIso);
        Modal.close();
        if (typeof onSelectDate === 'function') {
          onSelectDate(meta);
        }
      });

      modalEl.querySelector('#inv-cal-done-btn').addEventListener('click', () => {
        const meta = parseSelectedDateMeta(activeIso);
        Modal.close();
        if (typeof onSelectDate === 'function') {
          onSelectDate(meta);
        }
      });

      renderGrid();
    }
  });
}

/**
 * SECTION 3 & 11: IMAGE REFERENCE 01 — EXPECTED DELIVERY DATE & TIME MODAL
 * Matches 1000205160.png:
 * - Calendar icon + Expected Delivery heading + supporting subtitle + Close button
 * - 4 horizontally arranged date selection cards + vertical divider + separate Pick Date option
 * - 5-row HOUR & MINUTE wheel columns with center highlight band + AM/PM pill toggle
 * - Live Expected Delivery summary card (Date | Time)
 * - Confirm Delivery Time & Cancel buttons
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
  }
};

// GarageFlow — Screen 1: Mobile Login Screen (js/pages/login.js)
// Strict Login Screen Refinement:
// - Uses https://res.cloudinary.com/rcgzbjtp/image/upload/f_auto,q_auto/1000202509
//   directly as a standalone full-width <img> (width: 100%, height: auto,
//   object-fit: contain, border-radius: 0, no wrapper div, no duplicate text)
// - Login form starts immediately below the image with "Sign in as"
// - Compact "Owner" and "Staff" cards in one horizontal row
// - Single-line contact sentence on mobile
// - Mobile/Tablet (<=1024px) input focus immediately hides the hero image;
//   Desktop/Laptop (>1024px) always displays the hero image


function renderDashboardPage(container) {
  const { businessProfile, staff, jobs, invoices } = AppState.data;
  const user = AppState.user || { role: 'admin', name: 'Admin', label: 'Owner / Admin' };
  const isAdmin = user.role === 'admin';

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

  // Helper: Check if an active (non-cancelled/non-deleted) invoice belongs to target calendar day
  const isInvoiceForDate = (inv, targetIso, targetShort, targetLong) => {
    if (!inv || inv.deleted || String(inv.status || '').toLowerCase() === 'cancelled') return false;
    if (inv.dateIso && String(inv.dateIso).slice(0, 10) === targetIso) return true;
    const rawDate = String(inv.date || '').trim();
    if (rawDate && (rawDate === targetShort || rawDate === targetLong || rawDate === targetIso)) return true;
    if (inv.createdAt) {
      const dt = new Date(inv.createdAt);
      if (!isNaN(dt.getTime())) {
        const localIso = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
        if (localIso === targetIso) return true;
      }
    }
    return false;
  };

  // Today's Revenue = Total billing amount generated today (auto-resets to ₹0 on every new day)
  const todayMeta = parseSelectedDateMeta(todayIso);
  const seenTodayInvIds = new Set();
  const todaysRevenue = isCustomDateSelected
    ? invoices.reduce((sum, inv) => {
        if (!isInvoiceForDate(inv, activeDateIso, selectedDateStr, dateMeta.formattedLong)) return sum;
        const key = inv.dbId || inv.id;
        if (seenTodayInvIds.has(key)) return sum;
        seenTodayInvIds.add(key);
        return sum + calculateInvoiceSummary(inv).total;
      }, 0)
    : invoices.reduce((sum, inv) => {
        if (!isInvoiceForDate(inv, todayIso, todayMeta.formattedShort, todayMeta.formattedLong)) return sum;
        const key = inv.dbId || inv.id;
        if (seenTodayInvIds.has(key)) return sum;
        seenTodayInvIds.add(key);
        return sum + calculateInvoiceSummary(inv).total;
      }, 0);

  // Automatic daily & monthly rollover watcher: refreshes Dashboard & Payments on date change
  ensureRevenueRolloverWatcher();

  const revenueLabel = isCustomDateSelected ? 'Selected Revenue' : "Today's Revenue";
  const dateContextLabel = isCustomDateSelected
    ? dateMeta.fullLabel
    : `Today, ${dateMeta.formattedShort} (${dateMeta.weekday3})`;

  const previewStaff = staff.slice(0, 3);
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

        ${
          isAdmin
            ? `
        <section class="card" aria-labelledby="staff-mgmt-heading">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:12px;">
            <div>
              <h2 class="section-title" id="staff-mgmt-heading">
                <span style="color:var(--color-primary); display:inline-flex;">${ICONS.users}</span>
                <span>Staff Management</span>
              </h2>
              <p class="page-subtitle">Manage workshop team & assignments</p>
            </div>
            <button
              type="button"
              id="home-view-all-staff-btn"
              style="font-size:var(--text-xs); font-weight:700; color:var(--color-primary); display:inline-flex; align-items:center; gap:3px;"
            >
              <span>All Staff (${staff.length})</span>
              ${ICONS.chevronRight}
            </button>
          </div>

          <button
            type="button"
            class="btn btn-primary btn-pill btn-block"
            id="home-add-staff-btn"
            style="margin-bottom:12px;"
          >
            ${ICONS.plus}
            <span>Add Staff</span>
          </button>

          <div style="display:flex; flex-direction:column; gap:10px;">
            ${previewStaff
              .map(
                (member) => `
              <div
                class="staff-directory-card"
                style="margin-bottom:0; padding:12px;"
                data-open-staff-profile="${member.id}"
              >
                <div class="staff-directory-left">
                  <div class="avatar avatar-soft" style="flex-shrink:0;">${escapeHtml(member.initials)}</div>
                  <div class="staff-directory-meta">
                    <div class="staff-directory-name">${escapeHtml(member.name)}</div>
                    <div class="staff-directory-sub">${escapeHtml(member.role)}</div>
                    ${member.phone ? `<div class="staff-directory-sub">${escapeHtml(member.phone)}</div>` : ''}
                  </div>
                </div>
                <div class="staff-directory-right">
                  ${renderStatusBadge(member.status)}
                  <span class="text-muted" style="display:inline-flex; flex-shrink:0;">${ICONS.chevronRight}</span>
                </div>
              </div>
            `
              )
              .join('')}
          </div>
        </section>
        `
            : ''
        }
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

  const gotoPayments = container.querySelector('[data-goto-payments]');
  if (gotoPayments) {
    gotoPayments.addEventListener('click', () => {
      if (AppState.hasPermission('Payments')) {
        Router.navigate('payments');
      }
    });
  }

  // Active job clicks
  container.querySelectorAll('[data-open-job-customer]').forEach((el) => {
    el.addEventListener('click', () => {
      const customerId = el.getAttribute('data-open-job-customer');
      Router.navigate('customer-profile', { customerId });
    });
  });

  // Staff Management actions
  const addStaffBtn = container.querySelector('#home-add-staff-btn');
  if (addStaffBtn) {
    addStaffBtn.addEventListener('click', () => {
      Router.navigate('add-staff', { staffId: null });
    });
  }

  const viewAllStaffBtn = container.querySelector('#home-view-all-staff-btn');
  if (viewAllStaffBtn) {
    viewAllStaffBtn.addEventListener('click', () => {
      Router.navigate('staff-list');
    });
  }

  container.querySelectorAll('[data-open-staff-profile]').forEach((card) => {
    card.addEventListener('click', () => {
      const staffId = card.getAttribute('data-open-staff-profile');
      Router.navigate('staff-profile', { staffId });
    });
  });
}

// GarageFlow — IMAGE 1: Add Customer Screen (js/pages/add-customer.js)
// Implements Section 7 & Image 1:
// - Customer Details: Full Name, Mobile Number (+91 required), Email, Address
// - Vehicle Details: Bike | Scooter | Car selector, Reg Number, Brand, Model, Year, Notes
// - Dynamic "+ Add Another Vehicle" & vehicle removal
// - Prevents duplicate customer records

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
    } else if (params.returnTo === 'create-bill') {
      Router.navigate('create-bill', { customerId: result.customer.id });
    } else {
      Router.navigate('customer-profile', { customerId: result.customer.id });
    }
  });
}

// GarageFlow — Customers Directory (js/pages/customers.js)
// Displays customers, all registered vehicles count, and connects to Add Customer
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
  const currentJob =
    (params.jobId ? AppState.getJobById(params.jobId) : null) ||
    AppState.getJobById(customer.currentJobId) ||
    AppState.data.jobs.find((j) => j.customerId === customer.id) ||
    null;
  const existingCurrentJobInvoice = currentJob
    ? AppState.getInvoiceByJobId(currentJob.id, currentJob.invoiceId)
    : null;
  const canShowCreateBill =
    (!AppState.user || AppState.user.role === 'admin') &&
    Boolean(currentJob && String(currentJob.status || '').trim() === 'Ready');
  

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

        

        ${
          canShowCreateBill
            ? `<button
                type="button"
                class="btn btn-outline btn-block"
                id="profile-create-bill-btn"
                style="padding:0.75rem 1rem;"
                data-existing-invoice-id="${existingCurrentJobInvoice ? escapeHtml(existingCurrentJobInvoice.id) : ''}"
              >
                ${existingCurrentJobInvoice ? ICONS.edit : ICONS.fileText}
                <span>${existingCurrentJobInvoice ? 'Edit Bill for Customer' : 'Create Bill for Customer'}</span>
              </button>`
            : ''
        }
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
                    ${
                      visit.amount
                        ? `<div style="font-size:var(--text-xs); font-weight:800; color:var(--color-text); margin-top:4px;">${formatCurrency(visit.amount)}</div>`
                        : ''
                    }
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

  

  // Create or Edit Bill for this customer (Admin only; Ready services only)
  const createBillBtn = container.querySelector('#profile-create-bill-btn');
  if (createBillBtn) {
    createBillBtn.addEventListener('click', () => {
      if (AppState.user && AppState.user.role === 'staff') return;
      const existingInv = currentJob
        ? AppState.getInvoiceByJobId(currentJob.id, currentJob.invoiceId)
        : null;
      if (existingInv) {
        Router.navigate('create-bill', {
          editInvoiceId: existingInv.id,
          returnTo: 'customer-profile',
          customerId: customer.id
        });
      } else {
        Router.navigate('create-bill', {
          customerId: customer.id,
          jobId: currentJob ? currentJob.id : ''
        });
      }
    });
  }

  // Clicking a Service History row opens the linked invoice or creates a bill for Admin only
  container.querySelectorAll('[data-visit-job]').forEach((row) => {
    row.addEventListener('click', () => {
      if (AppState.user && AppState.user.role === 'staff') {
        return;
      }
      const invoiceId = row.getAttribute('data-visit-invoice');
      const jobId = row.getAttribute('data-visit-job');
      const matchingInvoice = AppState.data.invoices.find(
        (inv) => inv.id === invoiceId || inv.jobId === jobId
      );
      if (matchingInvoice) {
        if (AppState.isInvoiceComplete(matchingInvoice)) {
          Router.navigate('invoice-preview', { invoiceId: matchingInvoice.id });
        } else {
          openRecordPaymentModal(matchingInvoice.id, () => {
            renderCustomerProfilePage(container, { customerId: customer.id });
          });
        }
      } else {
        Router.navigate('create-bill', { customerId: customer.id, jobId });
      }
    });
  });
}

// GarageFlow — IMAGE 2: New Service Visit Screen (js/pages/new-service.js)
// Implements Section 8 & Image 2:
// - Search existing customer by name, phone, or vehicle registration
// - Select customer & one of their registered vehicles
// - "+ Add Vehicle to <Customer>" & "+ Add New Customer"
// - Complaint (required), Inspection Notes, Assigned Staff, Expected Delivery, Odometer
// - Live Job Preview Card showing JOB-1027 and initial status ALWAYS "Received"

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

// GarageFlow — IMAGE 3: Add / Edit Staff Screen (js/pages/add-staff.js)
// Implements Section 9 & Image 3:
// - Staff Details: Full Name, Mobile Number (+91), Email, Role, Joining Date, Address
// - Login Access: Enable Staff Login toggle, Approved Login Email, Access Status
// - Staff Access Permissions: Strictly 3 options (Home, Service Tracking, Customer)

function renderAddStaffPage(container, params = {}) {
  const editStaff = params.staffId ? AppState.getStaffById(params.staffId) : null;

  const todayIso = getLocalTodayIso();
  const todayFormatted = parseSelectedDateMeta(todayIso).formattedShort;

  const state = {
    id: editStaff ? editStaff.id : null,
    name: editStaff ? editStaff.name : '',
    phone: editStaff ? editStaff.phone.replace(/^\+91\s*/, '') : '',
    email: editStaff ? editStaff.email : '',
    role: editStaff ? editStaff.role : 'Mechanic',
    joiningDateIso: editStaff ? (editStaff.joiningDateIso || todayIso) : todayIso,
    joiningDate: editStaff ? (editStaff.joiningDate || todayFormatted) : todayFormatted,
    address: editStaff ? (editStaff.address || '') : '',
    enableLogin: editStaff ? Boolean(editStaff.enableLogin) : true,
    approvedEmail: editStaff ? editStaff.approvedEmail || editStaff.email : '',
    status: editStaff ? editStaff.status : 'Pending',
    permissions: editStaff && Array.isArray(editStaff.permissions)
      ? [...editStaff.permissions]
      : ['Home', 'Service Tracking', 'Customer']
  };

  function renderForm() {
    const accessStatusLabel = !state.enableLogin || state.status === 'Suspended' || state.status === 'Inactive'
      ? 'Suspended'
      : state.status === 'Active'
      ? 'Active'
      : state.status === 'Approved – Setup Pending'
      ? 'Approved – Setup Pending'
      : 'Pending Approval';

    const badgeClass = accessStatusLabel === 'Suspended'
      ? 'badge-unpaid'
      : accessStatusLabel === 'Active'
      ? 'badge-active'
      : accessStatusLabel === 'Approved – Setup Pending'
      ? 'badge-in-progress'
      : 'badge-pending';

    container.innerHTML = `
      <div class="page-container">
        <header class="subpage-header">
          <div class="subpage-header-left">
            <button
              type="button"
              class="back-btn"
              id="add-staff-back-btn"
              aria-label="Back to Staff list"
            >
              ${ICONS.chevronLeft}
            </button>
            <div>
              <h1 class="page-title">${editStaff ? 'Edit Staff' : 'Add Staff'}</h1>
              <p class="page-subtitle">Add a team member to your workshop</p>
            </div>
          </div>
        </header>

        <form id="add-staff-page-form" novalidate>
          <section class="card">
            <h2 class="section-title" style="margin-bottom:14px;">
              <span style="color:var(--color-primary); display:inline-flex;">${ICONS.users}</span>
              <span>Staff Details</span>
            </h2>

            <div class="form-group">
              <label class="form-label" for="stf-name">Full Name <span class="required">*</span></label>
              <div class="input-wrapper">
                <span class="input-icon-left">${ICONS.user}</span>
                <input
                  type="text"
                  id="stf-name"
                  class="form-input with-left-icon"
                  placeholder="Enter staff name"
                  value="${escapeHtml(state.name)}"
                  required
                />
              </div>
            </div>

            <div class="form-group">
              <label class="form-label" for="stf-phone">Mobile Number <span class="required">*</span></label>
              <div class="input-wrapper">
                <span class="input-prefix-box">
                  ${ICONS.phone}
                  <span>+91</span>
                </span>
                <input
                  type="tel"
                  id="stf-phone"
                  class="form-input with-phone-prefix"
                  placeholder="98765 43210"
                  value="${escapeHtml(state.phone)}"
                  required
                />
              </div>
            </div>

            <div class="form-group">
              <label class="form-label" for="stf-email">Email Address <span class="required">*</span></label>
              <div class="input-wrapper">
                <span class="input-icon-left">${ICONS.mail}</span>
                <input
                  type="email"
                  id="stf-email"
                  class="form-input with-left-icon"
                  placeholder="staff@example.com"
                  value="${escapeHtml(state.email)}"
                  required
                />
              </div>
            </div>

            <div class="form-group">
              <label class="form-label" for="stf-role">Role / Designation <span class="required">*</span></label>
              <div class="input-wrapper">
                <span class="input-icon-left">${ICONS.briefcase}</span>
                <select
                  id="stf-role"
                  class="form-select"
                  style="padding-left:2.5rem; font-weight:700; cursor:pointer;"
                  aria-label="Role / Designation"
                >
                  ${['Mechanic', 'Technician', 'Service Advisor', 'Service Staff', 'Electrician']
                    .map(
                      (r) => `<option value="${r}" ${state.role === r ? 'selected' : ''}>${r}</option>`
                    )
                    .join('')}
                </select>
              </div>
            </div>

            <div class="form-row-2">
              <div class="form-group" style="margin-bottom:0;">
                <label class="form-label" for="stf-joined">Joining Date</label>
                <div class="input-wrapper">
                  <span class="input-icon-left">${ICONS.calendar}</span>
                  <input
                    type="text"
                    id="stf-joined"
                    class="form-input with-left-icon"
                    style="cursor:pointer;"
                    placeholder="${escapeHtml(todayFormatted)}"
                    value="${escapeHtml(state.joiningDate)}"
                    readonly
                  />
                </div>
              </div>

              <div class="form-group" style="margin-bottom:0;">
                <label class="form-label" for="stf-address">Address <span class="optional">(Optional)</span></label>
                <div class="input-wrapper">
                  <span class="input-icon-left">${ICONS.mapPin}</span>
                  <input
                    type="text"
                    id="stf-address"
                    class="form-input with-left-icon"
                    placeholder="Enter address (optional)"
                    value="${escapeHtml(state.address)}"
                  />
                </div>
              </div>
            </div>
          </section>

          <section class="card">
            <h2 class="section-title" style="margin-bottom:2px;">
              <span style="color:var(--color-primary); display:inline-flex;">${ICONS.shieldLock}</span>
              <span>Login Access</span>
            </h2>
            <p class="page-subtitle" style="margin-bottom:14px;">
              Allow this staff member to sign in to GarageFlow.
            </p>

            <div style="display:flex; align-items:center; justify-content:space-between; gap:12px; margin-bottom:14px;">
              <span style="font-size:var(--text-sm); font-weight:700; color:var(--color-text);">Enable Staff Login</span>
              <label class="toggle-switch" aria-label="Enable Staff Login">
                <input type="checkbox" id="stf-enable-login" ${state.enableLogin ? 'checked' : ''} />
                <span class="toggle-slider"></span>
              </label>
            </div>

            <div class="form-group">
              <label class="form-label" for="stf-approved-email">Approved Login Email</label>
              <div class="input-wrapper">
                <span class="input-icon-left">${ICONS.mail}</span>
                <input
                  type="email"
                  id="stf-approved-email"
                  class="form-input with-left-icon"
                  style="background:var(--color-surface-blue);"
                  placeholder="staff@example.com"
                  value="${escapeHtml(state.approvedEmail || state.email)}"
                  ${state.enableLogin ? '' : 'disabled'}
                />
              </div>
            </div>

            <div style="display:flex; align-items:center; justify-content:space-between; gap:12px; margin-bottom:14px; flex-wrap:wrap;">
              <span style="font-size:var(--text-sm); font-weight:700; color:var(--color-text);">Access Status</span>
              <div style="display:flex; align-items:center; gap:8px;">
                <span class="status-badge ${badgeClass}">
                  ${ICONS.clock} ${escapeHtml(accessStatusLabel)}
                </span>
                ${
                  state.enableLogin && (state.status === 'Pending' || state.status === 'Pending Approval')
                    ? `<button
                        type="button"
                        class="btn btn-primary btn-pill"
                        id="edit-staff-approve-btn"
                        style="padding:4px 12px; min-height:30px; font-size:11.5px;"
                      >
                        ${ICONS.mail}
                        <span>Approve &amp; Send Invite</span>
                      </button>`
                    : ''
                }
              </div>
            </div>

            <div class="info-banner" style="margin-bottom:0;">
              <span style="color:var(--color-primary); display:inline-flex; margin-top:1px;">${ICONS.infoCircle}</span>
              <span>
                Staff can sign in only after Admin approval. Staff will set their own password during account setup.
              </span>
            </div>
          </section>

          <div id="add-staff-error" class="form-error-msg" style="margin-bottom:10px;" hidden></div>

          <button
            type="submit"
            class="btn btn-primary btn-lg btn-block"
            style="margin-bottom:12px;"
          >
            ${ICONS.save}
            <span>Save Staff</span>
          </button>

          <button
            type="button"
            class="btn btn-neutral-outline btn-lg btn-block"
            id="cancel-add-staff-btn"
          >
            Cancel
          </button>
        </form>
      </div>
    `;

    bindEvents();
  }

  function syncInputs() {
    const nEl = container.querySelector('#stf-name');
    const pEl = container.querySelector('#stf-phone');
    const eEl = container.querySelector('#stf-email');
    const rEl = container.querySelector('#stf-role');
    const jEl = container.querySelector('#stf-joined');
    const aEl = container.querySelector('#stf-address');
    const apEl = container.querySelector('#stf-approved-email');

    if (nEl) state.name = nEl.value;
    if (pEl) state.phone = pEl.value;
    if (eEl) {
      state.email = eEl.value;
      if (!state.approvedEmail) state.approvedEmail = eEl.value;
    }
    if (rEl) state.role = rEl.value;
    if (jEl) state.joiningDate = jEl.value;
    if (aEl) state.address = aEl.value;
    if (apEl) state.approvedEmail = apEl.value;
  }

  function bindEvents() {
    const goBack = () => {
      if (editStaff) {
        Router.navigate('staff-profile', { staffId: editStaff.id });
      } else {
        Router.navigate('staff-list');
      }
    };

    container.querySelector('#add-staff-back-btn').addEventListener('click', goBack);
    container.querySelector('#cancel-add-staff-btn').addEventListener('click', goBack);

    // Integrate Joining Date with existing interactive Calendar Date Picker (no timezone shift)
    const joinedInput = container.querySelector('#stf-joined');
    if (joinedInput) {
      joinedInput.addEventListener('click', () => {
        syncInputs();
        openInvoiceDatePickerModal(state.joiningDate, (chosenFormatted, chosenIso) => {
          state.joiningDate = chosenFormatted || parseSelectedDateMeta(getLocalTodayIso()).formattedShort;
          state.joiningDateIso = chosenIso || getLocalTodayIso();
          joinedInput.value = state.joiningDate;
        });
      });
    }

    // Sync approved email automatically as email is typed
    const emailInput = container.querySelector('#stf-email');
    const approvedInput = container.querySelector('#stf-approved-email');
    if (emailInput && approvedInput) {
      emailInput.addEventListener('input', () => {
        approvedInput.value = emailInput.value;
      });
    }

    // Part 6.2: Apply Image 02 Universal Selection UI to Role / Designation
    const roleSelectEl = container.querySelector('#stf-role');
    if (roleSelectEl) {
      roleSelectEl.addEventListener('change', (e) => {
        syncInputs();
        state.role = e.target.value;
      });
      const openRolePopup = (e) => {
        e.preventDefault();
        syncInputs();
        SelectionPopup.open({
          title: 'Select Role / Designation',
          searchable: false,
          selectedValues: [state.role || 'Mechanic'],
          items: STAFF_ROLE_OPTIONS,
          onConfirm(chosenRole) {
            if (chosenRole) {
              state.role = chosenRole;
              renderForm();
            }
          }
        });
      };
      roleSelectEl.addEventListener('mousedown', openRolePopup);
      roleSelectEl.addEventListener('click', openRolePopup);
    }

    // Toggle Enable Staff Login
    container.querySelector('#stf-enable-login').addEventListener('change', (e) => {
      syncInputs();
      state.enableLogin = e.target.checked;
      renderForm();
    });

    // Approve Pending Staff Account & Trigger Email Invitation from Edit Staff
    const approveBtn = container.querySelector('#edit-staff-approve-btn');
    if (approveBtn) {
      approveBtn.addEventListener('click', async () => {
        syncInputs();
        state.status = 'Approved – Setup Pending';
        state.enableLogin = true;
        if (state.id) {
          const approved = AppState.approveStaffAccount(state.id);
          if (approved) {
            showToast('Staff member activated successfully.');
          }
        }
        renderForm();
      });
    }

    // Submit Save Staff
    container.querySelector('#add-staff-page-form').addEventListener('submit', (e) => {
      e.preventDefault();
      syncInputs();

      const errEl = container.querySelector('#add-staff-error');
      errEl.hidden = true;

      const cleanName = state.name.trim();
      const digits = state.phone.replace(/\D/g, '');
      const cleanEmail = state.email.trim();

      if (!cleanName) {
        errEl.textContent = 'Staff Full Name is required.';
        errEl.hidden = false;
        return;
      }
      if (digits.length < 10) {
        errEl.textContent = 'Please enter a valid 10-digit mobile number.';
        errEl.hidden = false;
        return;
      }
      if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
        errEl.textContent = 'Please enter a valid email address.';
        errEl.hidden = false;
        return;
      }

      const formattedPhone = state.phone.trim().startsWith('+91')
        ? state.phone.trim()
        : `+91 ${state.phone.trim()}`;

      const saved = AppState.saveStaffMember({
        id: state.id,
        name: cleanName,
        phone: formattedPhone,
        email: cleanEmail,
        role: state.role,
        joiningDate: state.joiningDate.trim() || parseSelectedDateMeta(getLocalTodayIso()).formattedShort,
        joiningDateIso: state.joiningDateIso || getLocalTodayIso(),
        address: state.address.trim(),
        enableLogin: state.enableLogin,
        approvedEmail: (state.approvedEmail || cleanEmail).trim(),
        status: state.enableLogin ? (editStaff ? state.status : 'Pending Approval') : 'Suspended',
        permissions: state.permissions
      });

      showToast(editStaff ? 'Staff details updated successfully' : 'Staff added successfully');
      Router.navigate('staff-profile', { staffId: saved.id });
    });
  }

  renderForm();
}

// GarageFlow — IMAGE 4: View All Staff Directory (js/pages/staff-list.js)
// Implements Section 9 & Image 4:
// - Staff count pill ("5 Staff") & Settings icon
// - Search staff by name or mobile + status filter
// - "+ Add Staff" primary button
// - Staff directory cards (Name, Role, Phone, Active/Pending/Inactive status)
function renderStaffListPage(container) {
  const { staff } = AppState.data;
  const query = (AppState.filters.staffQuery || '').trim().toLowerCase();
  const statusFilter = AppState.filters.staffStatus || 'All';

  const filteredStaff = staff.filter((member) => {
    const matchesStatus = statusFilter === 'All' || member.status === statusFilter;
    const matchesQuery =
      !query ||
      member.name.toLowerCase().includes(query) ||
      member.role.toLowerCase().includes(query) ||
      member.phone.toLowerCase().includes(query) ||
      member.email.toLowerCase().includes(query);
    return matchesStatus && matchesQuery;
  });

  container.innerHTML = `
    <div class="page-container">
      <header class="subpage-header">
        <div class="subpage-header-left">
          <button
            type="button"
            class="back-btn"
            id="staff-list-back-btn"
            aria-label="Back to Home Dashboard"
          >
            ${ICONS.chevronLeft}
          </button>
          <div>
            <h1 class="page-title">All Staff</h1>
            <p class="page-subtitle">Manage your workshop team</p>
          </div>
        </div>

        <div style="display:flex; align-items:center; gap:8px; flex-shrink:0;">
          <div class="count-pill" style="padding:0.4rem 0.75rem; font-weight:700; color:var(--color-primary);">
            ${ICONS.users}
            <span>${staff.length} Staff</span>
          </div>

        </div>
      </header>

      <div class="search-bar-wrap">
        <div class="search-input-box">
          ${ICONS.search}
          <input
            type="search"
            id="staff-search-input"
            class="search-input"
            placeholder="Search staff by name or mobile"
            value="${escapeHtml(AppState.filters.staffQuery)}"
            aria-label="Search staff by name or mobile"
          />
        </div>
        <button
          type="button"
          class="filter-btn ${statusFilter !== 'All' ? 'active' : ''}"
          id="staff-filter-btn"
          aria-label="Filter staff by status"
        >
          ${ICONS.filter}
        </button>
      </div>

      <button
        type="button"
        class="btn btn-primary btn-lg btn-block"
        id="staff-list-add-btn"
        style="margin-bottom:16px;"
      >
        ${ICONS.plus}
        <span>Add Staff</span>
      </button>

      ${
        filteredStaff.length === 0
          ? `
        <div class="card empty-state">
          <p style="font-weight:700; color:var(--color-text); margin-bottom:4px;">No staff members match your search</p>
          <p style="font-size:var(--text-xs); margin-bottom:12px;">Try clearing your search query or status filter.</p>
          <button type="button" class="btn btn-soft-blue" id="reset-staff-filter-btn">Show All Staff</button>
        </div>
      `
          : `
        <div>
          ${filteredStaff
            .map(
              (member) => `
            <article
              class="staff-directory-card"
              data-staff-card="${member.id}"
              role="button"
              tabindex="0"
              aria-label="Open profile for ${escapeHtml(member.name)}"
            >
              <div class="staff-directory-left">
                <div class="avatar avatar-lg avatar-soft">${escapeHtml(member.initials)}</div>
                <div style="min-width:0; flex:1;">
                  <div style="font-size:var(--text-lg); font-weight:800; color:var(--color-text); line-height:1.25;">
                    ${escapeHtml(member.name)}
                  </div>
                  <div style="font-size:var(--text-xs); color:var(--color-muted); font-weight:600; margin-top:2px;">
                    ${escapeHtml(member.role)}
                  </div>
                  <div style="display:flex; align-items:center; gap:6px; font-size:var(--text-sm); color:var(--color-text-secondary); margin-top:4px;">
                    ${ICONS.phone}
                    <span>${escapeHtml(member.phone)}</span>
                  </div>
                </div>
              </div>

              <div class="staff-directory-right">
                ${
                  member.status === 'Pending' || member.status === 'Pending Approval'
                    ? `<button
                        type="button"
                        class="btn btn-primary btn-pill"
                        data-quick-approve-staff="${member.id}"
                        style="padding:4px 10px; min-height:28px; font-size:11px;"
                      >
                        Approve &amp; Invite
                      </button>`
                    : ''
                }
                ${renderStatusBadge(member.status)}
                <span class="text-muted">${ICONS.chevronRight}</span>
              </div>
            </article>
          `
            )
            .join('')}
        </div>
      `
      }
    </div>
  `;

  bindStaffListEvents(container);
}

function bindStaffListEvents(container) {
  container.querySelector('#staff-list-back-btn').addEventListener('click', () => {
    Router.navigate('dashboard');
  });

  const searchInput = container.querySelector('#staff-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      AppState.filters.staffQuery = e.target.value;
      renderStaffListPage(container);
      const refocused = container.querySelector('#staff-search-input');
      if (refocused) {
        refocused.focus();
        refocused.setSelectionRange(refocused.value.length, refocused.value.length);
      }
    });
  }

  const resetBtn = container.querySelector('#reset-staff-filter-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      AppState.filters.staffQuery = '';
      AppState.filters.staffStatus = 'All';
      renderStaffListPage(container);
    });
  }

  const filterBtn = container.querySelector('#staff-filter-btn');
  if (filterBtn) {
    filterBtn.addEventListener('click', () => {
      Modal.open({
        title: 'Filter Staff Directory',
        bodyHtml: `
          <div style="display:flex; flex-direction:column; gap:8px;">
            ${['All', 'Active', 'Pending', 'Inactive']
              .map(
                (st) => `
              <button type="button" class="btn ${AppState.filters.staffStatus === st ? 'btn-primary' : 'btn-outline'} btn-block" data-staff-filter="${st}">
                ${st === 'All' ? 'All Staff Members' : `${st} Staff`}
              </button>
            `
              )
              .join('')}
          </div>
        `,
        onMount(modalEl) {
          modalEl.querySelectorAll('[data-staff-filter]').forEach((b) => {
            b.addEventListener('click', () => {
              AppState.filters.staffStatus = b.getAttribute('data-staff-filter');
              Modal.close();
              renderStaffListPage(container);
            });
          });
        }
      });
    });
  }

  container.querySelector('#staff-list-add-btn').addEventListener('click', () => {
    Router.navigate('add-staff', { staffId: null });
  });

  container.querySelectorAll('[data-quick-approve-staff]').forEach((btn) => {
    btn.addEventListener('click', async (e) => {
      e.stopPropagation();
      const sId = btn.getAttribute('data-quick-approve-staff');
      const approved = AppState.approveStaffAccount(sId);
      if (approved) {
        showToast(`Activated ${approved.name} successfully.`);
        renderStaffListPage(container);
      }
    });
  });

  container.querySelectorAll('[data-staff-card]').forEach((card) => {
    const openStaff = () => {
      const staffId = card.getAttribute('data-staff-card');
      Router.navigate('staff-profile', { staffId });
    };
    card.addEventListener('click', openStaff);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openStaff();
      }
    });
  });
}

// GarageFlow — IMAGE 5: Staff Profile Screen (js/pages/staff-profile.js)
// Implements Section 9 & Image 5:
// - Staff Header: Avatar, Name, Role, Status pill, Joined date, "Edit Profile" button
// - Contact Details: Phone & Email with action buttons
// - 3 Job Metric Cards in 1 row: Active Jobs, Completed Jobs, Total Assigned
// - Current Service Jobs list
// - Login Access card with Approved Email, 3 Permissions & "Manage Access"
// - Bottom actions: "Edit Staff" & "Deactivate Staff" / "Activate Staff"
function renderStaffProfilePage(container, params = {}) {
  const staff = AppState.getStaffById(params.staffId);
  // Filter strictly by this staff member's unique ID (no fuzzy name match, no hardcoded fallback)
  const assignedJobs = AppState.data.jobs.filter(
    (j) =>
      j.assignedStaffId === staff.id ||
      (Array.isArray(j.assignedStaffIds) && j.assignedStaffIds.includes(staff.id))
  );

  const activeJobsCount = assignedJobs.filter(
    (j) => j.status === 'Received' || j.status === 'In-progress'
  ).length;
  const completedJobsCount =
    (Number(staff.completedJobsCount) || 0) +
    assignedJobs.filter((j) => j.status === 'Ready').length;
  const totalAssignedCount = activeJobsCount + completedJobsCount;

  const isInactive = staff.status === 'Inactive' || staff.status === 'Suspended';

  container.innerHTML = `
    <div class="page-container">
      <header class="subpage-header">
        <div class="subpage-header-left">
          <button
            type="button"
            class="back-btn"
            id="staff-profile-back-btn"
            aria-label="Back to All Staff"
          >
            ${ICONS.chevronLeft}
          </button>
          <div>
            <h1 class="page-title">Staff Profile</h1>
          </div>
        </div>
      </header>

      <section class="card">
        <div style="display:flex; align-items:flex-start; justify-content:space-between; gap:12px; flex-wrap:wrap;">
          <div style="display:flex; align-items:flex-start; gap:14px; min-width:0; flex:1;">
            <div class="avatar avatar-xl avatar-soft">${escapeHtml(staff.initials)}</div>
            <div style="min-width:0; flex:1;">
              <h2 style="font-size:1.25rem; font-weight:800; color:var(--color-text); line-height:1.2;">
                ${escapeHtml(staff.name)}
              </h2>
              <div style="font-size:var(--text-sm); color:var(--color-muted); font-weight:600; margin:2px 0 6px;">
                ${escapeHtml(staff.role)}
              </div>
              <div style="margin-bottom:8px;">
                ${renderStatusBadge(staff.status)}
              </div>
              <div style="display:flex; align-items:center; gap:6px; font-size:var(--text-xs); color:var(--color-text-secondary);">
                ${ICONS.calendar}
                <span>Joined ${escapeHtml(staff.joiningDate || '12 Aug 2026')}</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            class="btn btn-primary btn-pill"
            id="staff-top-edit-btn"
            style="padding:0.5rem 0.95rem; font-size:var(--text-xs); min-height:36px;"
          >
            ${ICONS.edit}
            <span>Edit Profile</span>
          </button>
        </div>
      </section>

      <section class="card">
        <h2 class="section-title" style="margin-bottom:12px;">
          <span style="color:var(--color-primary); display:inline-flex;">${ICONS.phone}</span>
          <span>Contact Details</span>
        </h2>

        <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; padding:10px 0; border-bottom:1px solid var(--color-border-subtle);">
          <div style="display:flex; align-items:center; gap:10px; font-size:var(--text-sm); font-weight:600; color:var(--color-text);">
            <span style="color:var(--color-muted); display:inline-flex;">${ICONS.phone}</span>
            <span>${escapeHtml(staff.phone)}</span>
          </div>
          <a
            href="tel:${escapeHtml(staff.phone.replace(/\s+/g, ''))}"
            class="icon-btn"
            style="width:34px; height:34px; color:var(--color-primary);"
            aria-label="Call ${escapeHtml(staff.name)}"
          >
            ${ICONS.phone}
          </a>
        </div>

        <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; padding:10px 0 2px;">
          <div style="display:flex; align-items:center; gap:10px; font-size:var(--text-sm); font-weight:600; color:var(--color-text); min-width:0;">
            <span style="color:var(--color-muted); display:inline-flex;">${ICONS.mail}</span>
            <span class="break-anywhere">${escapeHtml(staff.email)}</span>
          </div>
          <a
            href="mailto:${escapeHtml(staff.email)}"
            class="icon-btn"
            style="width:34px; height:34px; color:var(--color-primary);"
            aria-label="Email ${escapeHtml(staff.name)}"
          >
            ${ICONS.mail}
          </a>
        </div>
      </section>

      <div class="dashboard-row-3">
        <div class="dashboard-stat-card">
          <span class="dashboard-stat-icon blue">${ICONS.car}</span>
          <span class="dashboard-stat-label">Active Jobs</span>
          <span class="dashboard-stat-value">${activeJobsCount}</span>
        </div>

        <div class="dashboard-stat-card">
          <span class="dashboard-stat-icon green">${ICONS.check}</span>
          <span class="dashboard-stat-label">Completed Jobs</span>
          <span class="dashboard-stat-value">${completedJobsCount}</span>
        </div>

        <div class="dashboard-stat-card">
          <span class="dashboard-stat-icon blue">${ICONS.fileText}</span>
          <span class="dashboard-stat-label">Total Assigned</span>
          <span class="dashboard-stat-value">${totalAssignedCount}</span>
        </div>
      </div>

      <section class="card">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:12px;">
          <h2 class="section-title">
            <span style="color:#475569; display:inline-flex;">${ICONS.wrench}</span>
            <span>Current Service Jobs</span>
          </h2>
          <button
            type="button"
            id="staff-view-all-jobs-btn"
            style="font-size:var(--text-xs); font-weight:700; color:var(--color-primary); display:inline-flex; align-items:center; gap:3px;"
          >
            <span>View All</span>
            ${ICONS.chevronRight}
          </button>
        </div>

        ${
          assignedJobs.length === 0
            ? `<p style="font-size:var(--text-sm); color:var(--color-muted);">No active service jobs assigned right now.</p>`
            : `
          <div>
            ${assignedJobs
              .map(
                (job) => `
              <div
                class="service-history-item"
                data-open-assigned-job="${job.customerId}"
              >
                <div style="display:flex; align-items:center; gap:10px; min-width:0; flex:1;">
                  <span style="font-weight:800; font-size:var(--text-sm); color:var(--color-text); padding-right:8px; border-right:1px solid var(--color-border);">
                    ${escapeHtml(job.id)}
                  </span>
                  <span style="color:var(--color-primary); display:inline-flex;">${getVehicleIcon(job.vehicleType)}</span>
                  <div style="min-width:0;">
                    <div style="font-weight:800; font-size:var(--text-xs); color:var(--color-text);">${escapeHtml(job.vehicleNumber)}</div>
                    <div style="font-size:11px; color:var(--color-muted);">${escapeHtml(job.vehicleModel)}</div>
                  </div>
                </div>

                <div style="display:flex; align-items:center; gap:6px; flex-shrink:0;">
                  ${renderStatusBadge(job.status)}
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

      ${
        staff.status === 'Pending' || staff.status === 'Pending Approval' || staff.accessStatus === 'Pending Approval'
          ? `
      <section class="card" style="background:#f0f6ff; border-color:#bfdbfe;">
        <div style="display:flex; align-items:flex-start; gap:10px; margin-bottom:12px;">
          <span style="color:var(--color-primary); display:inline-flex; margin-top:2px;">${ICONS.mail}</span>
          <div>
            <div style="font-size:14px; font-weight:800; color:#0f172a;">Step 1 &amp; 2: Approve Staff &amp; Send Email Invitation</div>
            <div style="font-size:12px; color:#475569; margin-top:2px;">
              Approving activates this staff member for workshop job assignments.
            </div>
          </div>
        </div>
        <button
          type="button"
          class="btn btn-primary btn-lg btn-block"
          id="staff-approve-account-btn"
        >
          ${ICONS.mail}
          <span>Approve &amp; Send Invitation Email</span>
        </button>
      </section>
      `
          : staff.status === 'Approved – Setup Pending' || staff.accessStatus === 'Approved – Setup Pending'
          ? `
      <section class="card" style="background:#f0f6ff; border-color:#bfdbfe;">
        <div style="display:flex; align-items:flex-start; gap:10px; margin-bottom:12px;">
          <span style="color:var(--color-primary); display:inline-flex; margin-top:2px;">${ICONS.mail}</span>
          <div>
            <div style="font-size:14px; font-weight:800; color:#0f172a;">Approved – Password Setup Pending</div>
            <div style="font-size:12px; color:#475569; margin-top:2px;">
              Invitation email target: <strong>${escapeHtml(staff.email)}</strong>. This account will become <strong>Active</strong> once ${escapeHtml(staff.name.split(' ')[0])} opens the invitation link and creates their password.
            </div>
          </div>
        </div>
        <div class="form-row-2">
          <button
            type="button"
            class="btn btn-primary btn-pill btn-block"
            id="staff-resend-invite-btn"
          >
            ${ICONS.mail}
            <span>Send / Resend Email</span>
          </button>
          <button
            type="button"
            class="btn btn-outline btn-pill btn-block"
            id="staff-open-setup-screen-btn"
          >
            ${ICONS.shieldLock}
            <span>Open Setup Link</span>
          </button>
        </div>
      </section>
      `
          : ''
      }

      <button
        type="button"
        class="btn btn-outline btn-lg btn-block"
        id="staff-bottom-edit-btn"
        style="margin-bottom:12px;"
      >
        ${ICONS.edit}
        <span>Edit Staff</span>
      </button>

      <button
        type="button"
        class="btn ${isInactive ? 'btn-soft-blue' : 'btn-danger-outline'} btn-lg btn-block"
        id="staff-toggle-active-btn"
      >
        ${ICONS.lock}
        <span>${isInactive ? 'Activate Staff' : 'Deactivate Staff'}</span>
      </button>
    </div>
  `;

  bindStaffProfileEvents(container, staff);
}

function bindStaffProfileEvents(container, staff) {
  container.querySelector('#staff-profile-back-btn').addEventListener('click', () => {
    Router.navigate('staff-list');
  });

  const openEdit = () => Router.navigate('add-staff', { staffId: staff.id });
  container.querySelector('#staff-top-edit-btn').addEventListener('click', openEdit);
  container.querySelector('#staff-bottom-edit-btn').addEventListener('click', openEdit);
  const staffMoreBtn = container.querySelector('#staff-profile-more-btn');
  if (staffMoreBtn) staffMoreBtn.addEventListener('click', openEdit);

  container.querySelector('#staff-view-all-jobs-btn').addEventListener('click', () => {
    Router.navigate('services');
  });

  container.querySelectorAll('[data-open-assigned-job]').forEach((row) => {
    row.addEventListener('click', () => {
      const customerId = row.getAttribute('data-open-assigned-job');
      Router.navigate('customer-profile', { customerId });
    });
  });
  const approveAccountBtn = container.querySelector('#staff-approve-account-btn');
  if (approveAccountBtn) {
    approveAccountBtn.addEventListener('click', async () => {
      approveAccountBtn.disabled = true;
      const approved = AppState.approveStaffAccount(staff.id);
      if (approved) {
        showToast(`Activated ${approved.name} successfully.`);
        renderStaffProfilePage(container, { staffId: staff.id });
      }
    });
  }

  const resendInviteBtn = container.querySelector('#staff-resend-invite-btn');
  if (resendInviteBtn) {
    resendInviteBtn.addEventListener('click', async () => {
      resendInviteBtn.disabled = true;
      resendInviteBtn.disabled = false;
      showToast('Staff member is active locally.');
    });
  }

  const openSetupScreenBtn = container.querySelector('#staff-open-setup-screen-btn');
  if (openSetupScreenBtn) {
    openSetupScreenBtn.addEventListener('click', () => {
      showToast('Staff account is managed directly in this Admin Portal.');
    });
  }

  // Deactivate / Activate Staff
  container.querySelector('#staff-toggle-active-btn').addEventListener('click', () => {
    const updated = AppState.toggleStaffActiveStatus(staff.id);
    if (updated) {
      showToast(
        `${updated.name}'s account is now ${updated.status}.`,
        updated.status === 'Inactive' ? 'warning' : 'success'
      );
      renderStaffProfilePage(container, { staffId: staff.id });
    }
  });
}

// GarageFlow — Screen 8: Record Payment Modal (record-payment.js)
// Refined responsive modal layout for Amount Input & Payment Method grid

function openRecordPaymentModal(invoiceId, onSuccess) {
  const invoice = AppState.getInvoiceById(invoiceId);
  const summary = calculateInvoiceSummary(invoice);

  if (summary.balance <= 0) {
    showToast(`Invoice ${invoice.id} is already paid in full.`);
    return;
  }

  let selectedMethod = 'Cash';
  let enteredAmount = summary.balance;
  const todayPaymentDate = parseSelectedDateMeta(getLocalTodayIso()).formattedShort;

  Modal.open({
    title: 'Record Payment',
    bodyHtml: `
      <form id="record-payment-form" novalidate>
        <div
          style="border:1px solid var(--color-border); border-radius:16px; padding:12px 14px; margin-bottom:16px; background:var(--color-surface);"
        >
          <div style="display:flex; align-items:flex-start; justify-content:space-between; gap:10px; padding-bottom:12px; border-bottom:1px solid var(--color-border-subtle);">
            <div style="display:flex; align-items:center; gap:10px; min-width:0;">
              <div class="vehicle-icon-box">
                ${getVehicleIcon(invoice.vehicleType)}
              </div>
              <div style="min-width:0;">
                <div style="font-size:1rem; font-weight:800; color:var(--color-text);">${escapeHtml(invoice.id)}</div>
                <div style="font-size:var(--text-sm); font-weight:700; color:var(--color-primary);">${escapeHtml(invoice.customerName)}</div>
                <div style="font-size:var(--text-xs); color:var(--color-muted);">
                  ${escapeHtml(invoice.vehicleNumber)} · ${escapeHtml(invoice.vehicleModel)}
                </div>
              </div>
            </div>
            ${renderStatusBadge(summary.status)}
          </div>

          <div style="display:grid; grid-template-columns:repeat(3, minmax(0, 1fr)); text-align:center; padding-top:10px; gap:6px;">
            <div style="border-right:1px solid var(--color-border-subtle);">
              <div style="font-size:11px; color:var(--color-muted);">Bill Total</div>
              <div style="font-size:0.9375rem; font-weight:800; color:var(--color-text);">${formatCurrency(summary.total)}</div>
            </div>
            <div style="border-right:1px solid var(--color-border-subtle);">
              <div style="font-size:11px; color:var(--color-muted);">Already Paid</div>
              <div style="font-size:0.9375rem; font-weight:800; color:var(--color-success);">${formatCurrency(summary.paid)}</div>
            </div>
            <div style="background:var(--color-warning-light); border-radius:10px; padding:3px 4px;">
              <div style="font-size:11px; color:var(--color-warning); font-weight:600;">Balance Due</div>
              <div style="font-size:0.9375rem; font-weight:800; color:var(--color-warning);">${formatCurrency(summary.balance)}</div>
            </div>
          </div>
        </div>

        <div class="form-group">
          <label class="form-label" for="payment-amount-input">
            Amount Received <span class="required">*</span>
          </label>
          <div class="amount-pay-row">
            <div class="input-wrapper">
              <span
                style="position:absolute; left:14px; font-size:1.3rem; font-weight:800; color:var(--color-text); pointer-events:none;"
              >
                ₹
              </span>
              <input
                type="number"
                id="payment-amount-input"
                class="form-input"
                style="padding-left:2.2rem; font-size:1.3rem; font-weight:800; height:48px;"
                value="${summary.balance}"
                min="1"
                max="${summary.balance}"
                step="1"
                required
              />
            </div>

            <button
              type="button"
              class="btn btn-soft-blue"
              id="pay-full-balance-btn"
              style="height:48px; font-weight:700; font-size:var(--text-xs);"
            >
              ${ICONS.calculator}
              <span>Pay Full Balance</span>
            </button>
          </div>
          <div id="payment-amount-error" class="form-error-msg" hidden></div>
        </div>

        <!-- Payment Method Selection (2x2 on narrow mobile, 4x1 on >=481px) -->
        <div class="form-group">
          <label class="form-label">Payment Method</label>
          <div class="payment-methods-grid" role="radiogroup" aria-label="Select payment method">
            ${[
              { id: 'Cash', label: 'Cash', icon: ICONS.cash },
              { id: 'UPI', label: 'UPI', icon: ICONS.zap },
              { id: 'Card', label: 'Card', icon: ICONS.wallet },
              { id: 'Bank Transfer', label: 'Bank Transfer', icon: ICONS.bank }
            ]
              .map(
                (m) => `
              <button
                type="button"
                class="method-btn ${selectedMethod === m.id ? 'selected' : ''}"
                data-pay-method="${m.id}"
              >
                ${m.icon}
                <span>${m.label}</span>
              </button>
            `
              )
              .join('')}
          </div>
        </div>

        <div class="form-group">
          <label class="form-label" for="payment-date-input">Payment Date</label>
          <div class="input-wrapper">
            <span class="input-icon-left">${ICONS.calendar}</span>
            <input
              type="text"
              id="payment-date-input"
              class="form-input with-left-icon"
              value="${escapeHtml(todayPaymentDate)}"
              required
            />
          </div>
        </div>

        <div class="form-group">
          <label class="form-label" for="payment-ref-input">
            Transaction Reference <span class="optional">(Optional)</span>
          </label>
          <input
            type="text"
            id="payment-ref-input"
            class="form-input"
            placeholder="Enter transaction ID / reference"
          />
        </div>

        <div class="form-group">
          <label class="form-label" for="payment-notes-input">
            Notes <span class="optional">(Optional)</span>
          </label>
          <input
            type="text"
            id="payment-notes-input"
            class="form-input"
            placeholder="Add payment note"
          />
        </div>

        <div
          id="live-balance-preview-box"
          style="background:var(--color-success-light); border:1px solid var(--color-success-border); border-radius:16px; padding:12px; margin-bottom:16px; text-align:center;"
        >
          <div style="display:grid; grid-template-columns:repeat(3, minmax(0, 1fr)); gap:6px; margin-bottom:8px;">
            <div style="border-right:1px solid #cbd5e1;">
              <div style="font-size:11px; color:var(--color-text-secondary);">Previous Balance</div>
              <div style="font-size:0.9375rem; font-weight:800; color:var(--color-text);">${formatCurrency(summary.balance)}</div>
            </div>
            <div style="border-right:1px solid #cbd5e1;">
              <div style="font-size:11px; color:var(--color-text-secondary);">Payment Received</div>
              <div id="preview-payment-received" style="font-size:0.9375rem; font-weight:800; color:var(--color-success);">
                ${formatCurrency(enteredAmount)}
              </div>
            </div>
            <div>
              <div style="font-size:11px; color:var(--color-text-secondary);">Remaining Balance</div>
              <div id="preview-remaining-balance" style="font-size:0.9375rem; font-weight:800; color:var(--color-success);">
                ₹0
              </div>
            </div>
          </div>

          <div id="preview-status-pill">
            <span class="status-badge badge-paid">
              ${ICONS.checkCircle} Payment Status: Paid
            </span>
          </div>
        </div>

        <button
          type="submit"
          class="btn btn-primary btn-lg btn-block"
          id="confirm-payment-submit-btn"
          style="margin-bottom:10px;"
        >
          ${ICONS.check}
          <span id="confirm-payment-btn-text">Confirm Payment · ${formatCurrency(enteredAmount)}</span>
        </button>

        <div style="text-align:center;">
          <button
            type="button"
            data-modal-close
            style="font-size:var(--text-sm); font-weight:700; color:var(--color-text-secondary); padding:6px 16px;"
          >
            Cancel
          </button>
        </div>
      </form>
    `,
    onMount(modalEl) {
      const amountInput = modalEl.querySelector('#payment-amount-input');
      const amountError = modalEl.querySelector('#payment-amount-error');
      const fullBalanceBtn = modalEl.querySelector('#pay-full-balance-btn');
      const previewReceived = modalEl.querySelector('#preview-payment-received');
      const previewRemaining = modalEl.querySelector('#preview-remaining-balance');
      const previewStatusPill = modalEl.querySelector('#preview-status-pill');
      const previewBox = modalEl.querySelector('#live-balance-preview-box');
      const confirmBtn = modalEl.querySelector('#confirm-payment-submit-btn');
      const confirmBtnText = modalEl.querySelector('#confirm-payment-btn-text');

      function updateLiveCalculation() {
        const val = Number(amountInput.value);
        amountError.hidden = true;
        amountInput.classList.remove('input-error');

        if (isNaN(val) || val <= 0) {
          amountError.textContent = 'Enter a payment amount greater than ₹0.';
          amountError.hidden = false;
          amountInput.classList.add('input-error');
          previewReceived.textContent = '₹0';
          previewRemaining.textContent = formatCurrency(summary.balance);
          confirmBtn.disabled = true;
          confirmBtnText.textContent = 'Confirm Payment';
          return;
        }

        if (val > summary.balance) {
          amountError.textContent = `Amount cannot exceed the balance due (${formatCurrency(summary.balance)}).`;
          amountError.hidden = false;
          amountInput.classList.add('input-error');
          previewReceived.textContent = formatCurrency(val);
          previewRemaining.textContent = 'Exceeds Balance';
          confirmBtn.disabled = true;
          return;
        }

        confirmBtn.disabled = false;
        const remaining = Math.max(0, summary.balance - val);
        previewReceived.textContent = formatCurrency(val);
        previewRemaining.textContent = formatCurrency(remaining);
        confirmBtnText.textContent = `Confirm Payment · ${formatCurrency(val)}`;

        if (remaining === 0) {
          previewBox.style.background = 'var(--color-success-light)';
          previewBox.style.borderColor = 'var(--color-success-border)';
          previewRemaining.style.color = 'var(--color-success)';
          previewStatusPill.innerHTML = `<span class="status-badge badge-paid">${ICONS.checkCircle} Payment Status: Paid</span>`;
        } else {
          previewBox.style.background = 'var(--color-warning-light)';
          previewBox.style.borderColor = 'var(--color-warning-border)';
          previewRemaining.style.color = 'var(--color-warning)';
          previewStatusPill.innerHTML = `<span class="status-badge badge-partial">${ICONS.clock} Payment Status: Partially Paid</span>`;
        }
      }

      amountInput.addEventListener('input', updateLiveCalculation);

      fullBalanceBtn.addEventListener('click', () => {
        amountInput.value = summary.balance;
        updateLiveCalculation();
      });

      modalEl.querySelectorAll('[data-pay-method]').forEach((btn) => {
        btn.addEventListener('click', () => {
          selectedMethod = btn.getAttribute('data-pay-method');
          modalEl.querySelectorAll('[data-pay-method]').forEach((b) => {
            b.classList.toggle('selected', b.getAttribute('data-pay-method') === selectedMethod);
          });
        });
      });

      modalEl.querySelector('#record-payment-form').addEventListener('submit', (e) => {
        e.preventDefault();
        const amount = Number(amountInput.value);
        const date = modalEl.querySelector('#payment-date-input').value.trim() || todayPaymentDate;
        const reference = modalEl.querySelector('#payment-ref-input').value.trim();
        const notes = modalEl.querySelector('#payment-notes-input').value.trim();

        const result = AppState.recordPayment(invoice.id, {
          amount,
          method: selectedMethod,
          date,
          reference,
          notes
        });

        if (!result.ok) {
          amountError.textContent = result.error;
          amountError.hidden = false;
          amountInput.classList.add('input-error');
          return;
        }

        Modal.close();
        const updatedSummary = calculateInvoiceSummary(result.invoice);
        showToast('Payment received successfully');

        if (typeof onSuccess === 'function') {
          onSuccess(result);
        }
      });
    }
  });
}

// GarageFlow — IMAGE 6: Create Bill Screen (js/pages/create-bill.js)
// Implements Section 10 & Image 6:
// - Customer Details: Search/select customer, Mobile, Vehicle Number, Vehicle Model, "+ Add Customer"
// - Bill Details: Auto-generated sequential Invoice Number (INV-01, INV-02...), Invoice Date, Job ID
// - Service / Item Details: Description, Quantity, Rate, Amount = Quantity * Rate, Remove item, "+ Add Item"
// - Bill Summary: Subtotal, Discount, Grand Total
// - Payment Details: Amount Received, Payment Method (Cash, UPI, Bank Transfer, Other), Pending Amount
// - Generate Bill -> opens Generated Invoice Preview (Image 7)

let billDraft = null;


function createDefaultItems() {
  return [];
}

function resolveEditInvoiceDate(existingDateStr) {
  const todayIso = getLocalTodayIso();
  const todayShort = parseSelectedDateMeta(todayIso).formattedShort;
  if (!existingDateStr) return todayShort;
  const raw = String(existingDateStr).trim();
  const monthsMap = {
    jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6,
    jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12
  };
  let parsedIso = null;
  const isoMatch = raw.match(/^(\d{4})-(\d{1,2})-(\d{1,2})$/);
  if (isoMatch) {
    parsedIso = `${isoMatch[1]}-${String(Number(isoMatch[2])).padStart(2, '0')}-${String(Number(isoMatch[3])).padStart(2, '0')}`;
  } else {
    const dmyMatch = raw.match(/^(\d{1,2})\s+([A-Za-z]{3,})\s+(\d{4})$/);
    if (dmyMatch) {
      const mNum = monthsMap[dmyMatch[2].slice(0, 3).toLowerCase()];
      if (mNum) {
        parsedIso = `${dmyMatch[3]}-${String(mNum).padStart(2, '0')}-${String(Number(dmyMatch[1])).padStart(2, '0')}`;
      }
    }
  }
  if (parsedIso && parsedIso < todayIso) {
    return todayShort;
  }
  return raw;
}

function renderCreateBillPage(container, params = {}) {
  const { customers } = AppState.data;

  // Auto-redirect to Edit Mode if opened for a jobId that already has an invoice
  let effectiveEditId = params.editInvoiceId || '';
  if (!effectiveEditId && params.jobId) {
    const linkedJob = AppState.getJobById(params.jobId);
    const existingForJob = AppState.getInvoiceByJobId(params.jobId, linkedJob && linkedJob.invoiceId);
    if (existingForJob) {
      effectiveEditId = existingForJob.id;
    }
  }
  const editingInvoice = effectiveEditId ? AppState.getInvoiceById(effectiveEditId) : null;
  const isEditMode = Boolean(editingInvoice);

  if (!customers || customers.length === 0) {
    container.innerHTML = `
      <div class="page-container">
        <header class="subpage-header">
          <div class="subpage-header-left">
            <button type="button" class="back-btn" id="create-bill-empty-back-btn" aria-label="Back to Payments">
              ${ICONS.chevronLeft}
            </button>
            <div>
              <h1 class="page-title">Create Bill</h1>
              <p class="page-subtitle">Generate customer invoice</p>
            </div>
          </div>
        </header>
        <section class="card" style="text-align:center; padding:28px 18px;">
          <p style="font-size:var(--text-sm); color:var(--color-muted); margin-bottom:14px;">
            Please register at least one customer before generating an invoice.
          </p>
          <button type="button" class="btn btn-primary btn-pill" id="create-bill-add-first-cust-btn">
            ${ICONS.userPlus}
            <span>Add Customer</span>
          </button>
        </section>
      </div>
    `;
    container.querySelector('#create-bill-empty-back-btn').addEventListener('click', () => Router.navigate('payments'));
    container.querySelector('#create-bill-add-first-cust-btn').addEventListener('click', () => Router.navigate('add-customer', { returnTo: 'create-bill' }));
    return;
  }

  if (isEditMode) {
    if (!billDraft || billDraft.editInvoiceId !== editingInvoice.id) {
      const invCustomer = AppState.getCustomerById(editingInvoice.customerId) || customers[0];
      const matchedVehicle =
        (invCustomer.vehicles || []).find((v) => v.regNumber === editingInvoice.vehicleNumber) ||
        (invCustomer.vehicles || [])[0] ||
        null;
      const existingPaidTotal = (editingInvoice.payments || []).reduce(
        (sum, p) => sum + (Number(p.amount) || 0),
        0
      );
      const savedDiscountStr =
        editingInvoice.discount !== undefined && editingInvoice.discount !== null
          ? String(Number(editingInvoice.discount) || 0)
          : '0';
      billDraft = {
        editInvoiceId: editingInvoice.id,
        returnTo: params.returnTo || 'payments',
        returnCustomerId: params.customerId || editingInvoice.customerId,
        customerId: invCustomer.id,
        vehicleId: matchedVehicle ? matchedVehicle.id : null,
        customInvoiceNumber: editingInvoice.id,
        date: resolveEditInvoiceDate(editingInvoice.date),
        jobId: editingInvoice.jobId || '',
        items: (() => {
          const linkedEditJob = editingInvoice.jobId ? AppState.getJobById(editingInvoice.jobId) : null;
          const originalServiceDesc =
            linkedEditJob && linkedEditJob.complaint ? String(linkedEditJob.complaint).trim() : '';
          return originalServiceDesc
            ? [{ description: originalServiceDesc, qty: 1, rate: 0 }]
            : [];
        })(),
        discount: savedDiscountStr,
        _savedDiscount: savedDiscountStr,
        _discountModified: false,
        amountReceived: String(existingPaidTotal),
        _savedAmountReceived: String(existingPaidTotal),
        _receivedModified: false,
        existingPaidAmount: existingPaidTotal,
        existingPaymentsCount: (editingInvoice.payments || []).length,
        paymentMethod:
          (editingInvoice.payments && editingInvoice.payments[0] && editingInvoice.payments[0].method) ||
          'Cash'
      };
    }
  } else if (!params._internalRerender || !billDraft || billDraft.editInvoiceId) {
    const initialCustomer = params.customerId
      ? AppState.getCustomerById(params.customerId)
      : customers[0];
    const candidateJobId = params.jobId || '';
    const linkedJob = candidateJobId ? AppState.getJobById(candidateJobId) : null;
    const initialVehicle =
      (linkedJob && linkedJob.vehicleId && initialCustomer && initialCustomer.vehicles
        ? initialCustomer.vehicles.find((v) => v.id === linkedJob.vehicleId)
        : null) ||
      (initialCustomer && initialCustomer.vehicles ? initialCustomer.vehicles[0] : null);
    const complaintDesc =
      linkedJob && linkedJob.complaint ? String(linkedJob.complaint).trim() : '';
    const initialItems = complaintDesc
      ? [{ description: complaintDesc, qty: 1, rate: '' }]
      : createDefaultItems();

    billDraft = {
      editInvoiceId: '',
      returnTo: params.returnTo || 'payments',
      customerId: initialCustomer.id,
      vehicleId: initialVehicle ? initialVehicle.id : null,
      date: parseSelectedDateMeta(getLocalTodayIso()).formattedShort,
      jobId: candidateJobId,
      items: initialItems,
      discount: '',
      amountReceived: '',
      existingPaidAmount: 0,
      existingPaymentsCount: 0,
      paymentMethod: 'Cash'
    };
  }

  const selectedCustomer = AppState.getCustomerById(billDraft.customerId);
  const selectedVehicle =
    selectedCustomer.vehicles.find((v) => v.id === billDraft.vehicleId) ||
    selectedCustomer.vehicles[0];
  billDraft.vehicleId = selectedVehicle ? selectedVehicle.id : null;

  const autoInvoiceNumber = AppState.peekNextInvoiceNumber();

  function computeSummary() {
    const subtotal = billDraft.items.reduce(
      (sum, item) => sum + Math.round((Number(item.qty) || 0) * (Number(item.rate) || 0)),
      0
    );
    const rawDisc = billDraft.discount === '' || billDraft.discount === null || billDraft.discount === undefined ? '' : String(billDraft.discount).trim();
    const discount = rawDisc === '' ? 0 : Math.max(0, Number(rawDisc) || 0);
    const grandTotal = Math.max(0, subtotal - discount);
    const rawRec = billDraft.amountReceived === '' || billDraft.amountReceived === null || billDraft.amountReceived === undefined ? '' : String(billDraft.amountReceived).trim();
    const received = rawRec === '' ? 0 : Math.max(0, Number(rawRec) || 0);
    const pending = grandTotal - received;
    const exceedsGrandTotal = received > grandTotal;
    return { subtotal, discount, grandTotal, received, pending, exceedsGrandTotal };
  }

  const summary = computeSummary();

  container.innerHTML = `
    <div class="page-container">
      <header class="subpage-header">
        <div class="subpage-header-left">
          <button
            type="button"
            class="back-btn"
            id="create-bill-back-btn"
            aria-label="Back to Payments"
          >
            ${ICONS.chevronLeft}
          </button>
          <div>
            <h1 class="page-title">${isEditMode ? 'Edit Bill' : 'Create Bill'}</h1>
            <p class="page-subtitle">${isEditMode ? 'Editing Existing Invoice' : 'Generate a new customer invoice'}</p>
          </div>
        </div>
      </header>

      <form id="create-bill-page-form" novalidate>
        <section class="card">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:12px;">
            <h2 class="section-title">
              <span style="color:var(--color-primary); display:inline-flex;">${ICONS.users}</span>
              <span>Customer Details</span>
            </h2>
          </div>

          <div class="form-row-2" style="padding-bottom:10px; border-bottom:1px solid var(--color-border-subtle); margin-bottom:10px;">
            <div>
              <div style="font-size:11px; color:var(--color-muted);">Customer Name</div>
              <div style="font-size:var(--text-sm); font-weight:800; color:var(--color-text); margin-top:2px;">
                ${escapeHtml(selectedCustomer.name)}
              </div>
            </div>
            <div style="border-left:1px solid var(--color-border-subtle); padding-left:10px;">
              <div style="font-size:11px; color:var(--color-muted);">Mobile Number</div>
              <div style="font-size:var(--text-sm); font-weight:800; color:var(--color-text); margin-top:2px;">
                ${escapeHtml(selectedCustomer.phone)}
              </div>
            </div>
          </div>

          <div class="form-row-2">
            <div>
              <div style="font-size:11px; color:var(--color-muted);">Vehicle Number</div>
              ${
                !isEditMode && selectedCustomer.vehicles.length > 1
                  ? `<select id="bill-vehicle-select" class="form-select" style="padding:4px 8px; font-size:var(--text-xs); font-weight:800; margin-top:2px;">
                      ${selectedCustomer.vehicles
                        .map(
                          (v) =>
                            `<option value="${v.id}" ${selectedVehicle && selectedVehicle.id === v.id ? 'selected' : ''}>${escapeHtml(v.regNumber)}</option>`
                        )
                        .join('')}
                    </select>`
                  : `<div style="font-size:var(--text-sm); font-weight:800; color:var(--color-text); margin-top:2px;">
                      ${escapeHtml(selectedVehicle ? selectedVehicle.regNumber : selectedCustomer.vehicleNumber)}
                    </div>`
              }
            </div>
            <div style="border-left:1px solid var(--color-border-subtle); padding-left:10px;">
              <div style="font-size:11px; color:var(--color-muted);">Vehicle Model</div>
              <div style="font-size:var(--text-sm); font-weight:800; color:var(--color-text); margin-top:2px;">
                ${escapeHtml(selectedVehicle ? `${selectedVehicle.brand} ${selectedVehicle.model}` : selectedCustomer.vehicleModel)}
              </div>
            </div>
          </div>
        </section>

        <section class="card">
          <h2 class="section-title" style="margin-bottom:12px;">
            <span style="color:var(--color-primary); display:inline-flex;">${ICONS.fileText}</span>
            <span>Bill Details</span>
          </h2>

          <div class="bill-details-grid-3">
            <div class="bill-details-col">
              <label class="form-label" for="bill-inv-no">Invoice Number</label>
              <input
                type="text"
                id="bill-inv-no"
                class="form-input ${isEditMode || !(AppState.data.invoiceSettings && AppState.data.invoiceSettings.autoInvoiceNumber === false) ? 'readonly-field' : ''}"
                value="${escapeHtml(billDraft.customInvoiceNumber || autoInvoiceNumber)}"
                ${isEditMode || !(AppState.data.invoiceSettings && AppState.data.invoiceSettings.autoInvoiceNumber === false) ? 'readonly aria-readonly="true"' : ''}
                title="Invoice number"
              />
            </div>

            <div class="bill-details-col">
              <label class="form-label" for="bill-inv-date">Invoice Date</label>
              <input
                type="text"
                id="bill-inv-date"
                class="form-input"
                style="cursor:pointer; font-weight:700;"
                value="${escapeHtml(billDraft.date)}"
                title="Click to select Invoice Date"
                required
              />
            </div>

            <div class="bill-details-col">
              <label class="form-label" for="bill-job-id">Job ID <span class="optional">(Opt)</span></label>
              <input
                type="text"
                id="bill-job-id"
                class="form-input ${isEditMode ? 'readonly-field' : ''}"
                placeholder="e.g. JOB-1027"
                value="${escapeHtml(billDraft.jobId)}"
                ${isEditMode ? 'readonly aria-readonly="true"' : ''}
              />
            </div>
          </div>
        </section>

        <section class="card">
          <h2 class="section-title" style="margin-bottom:12px;">
            <span style="color:#475569; display:inline-flex;">${ICONS.wrench}</span>
            <span>Service / Item Details</span>
          </h2>

          <div class="bill-items-table-wrap">
            <table class="bill-items-table">
              <thead>
                <tr>
                  <th style="width:42%;">Description / Service</th>
                  <th style="width:15%; text-align:center;">Qty</th>
                  <th style="width:20%; text-align:right;">Rate (₹)</th>
                  <th style="width:18%; text-align:right;">Amount (₹)</th>
                  <th style="width:5%;"></th>
                </tr>
              </thead>
              <tbody id="bill-items-tbody">
                ${
                  billDraft.items.length === 0
                    ? `<tr id="bill-items-empty-row">
                        <td colspan="5" style="text-align:center; padding:18px 12px; color:var(--color-muted); font-size:var(--text-xs);">
                          No service items added yet. Tap <strong>+ Add Item</strong> below to add a service or part.
                        </td>
                      </tr>`
                    : billDraft.items
                  .map((item, idx) => {
                    const hasValidRate =
                      item.rate !== '' &&
                      item.rate !== null &&
                      item.rate !== undefined &&
                      !isNaN(Number(item.rate));
                    const rowAmt = hasValidRate
                      ? Math.round((Number(item.qty) || 0) * Number(item.rate))
                      : null;
                    return `
                      <tr data-item-row="${idx}">
                        <td>
                          <input
                            type="text"
                            class="bill-table-input item-desc-input"
                            data-idx="${idx}"
                            placeholder="Service or part name"
                            enterkeyhint="next"
                            value="${escapeHtml(item.description)}"
                            required
                          />
                        </td>
                        <td>
                          <input
                            type="number"
                            class="bill-table-input item-qty-input ${isEditMode && item._savedQty !== undefined && !item._qtyModified ? 'saved-numeric-value' : ''}"
                            enterkeyhint="next"
                            style="text-align:center;"
                            data-idx="${idx}"
                            min="1"
                            step="1"
                            value="${item.qty !== undefined && item.qty !== null && item.qty !== '' ? item.qty : 1}"
                            required
                          />
                        </td>
                        <td>
                          <input
                            type="number"
                            class="bill-table-input item-rate-input ${isEditMode && item._savedRate !== undefined && !item._rateModified ? 'saved-numeric-value' : ''}"
                            enterkeyhint="next"
                            style="text-align:right;"
                            data-idx="${idx}"
                            min="0"
                            step="1"
                            placeholder="0"
                            value="${hasValidRate ? item.rate : ''}"
                            required
                          />
                        </td>
                        <td style="text-align:right; font-weight:800; color:var(--color-text);" class="item-amount-cell">
                          ${rowAmt !== null ? formatCurrency(rowAmt) : ''}
                        </td>
                        <td style="text-align:center;">
                          <button
                            type="button"
                            class="icon-btn-sm"
                            style="width:28px; height:28px; border:none; background:transparent; color:var(--color-muted);"
                            data-remove-item="${idx}"
                            aria-label="Remove item ${idx + 1}"
                          >
                            ${ICONS.trash}
                          </button>
                        </td>
                      </tr>
                    `;
                  })
                  .join('')
                }
              </tbody>
            </table>
          </div>

          <button
            type="button"
            class="btn btn-outline btn-pill btn-block"
            id="bill-add-item-btn"
          >
            ${ICONS.plus}
            <span>Add Item</span>
          </button>
        </section>

        <section class="card" style="background:var(--color-surface-blue); border-color:#dbeafe;">
          <h2 class="section-title" style="margin-bottom:10px;">Bill Summary</h2>
          <div style="display:grid; grid-template-columns:1.15fr 1fr; align-items:center; gap:12px;">
            <div style="border-right:1px solid #cbd5e1; padding-right:12px; display:flex; flex-direction:column; gap:6px;">
              <div style="display:flex; justify-content:space-between; font-size:var(--text-xs);">
                <span style="color:var(--color-text-secondary);">Subtotal</span>
                <strong id="summary-subtotal-el">${formatCurrency(summary.subtotal)}</strong>
              </div>
              <div style="display:flex; align-items:center; justify-content:space-between; gap:6px; font-size:var(--text-xs);">
                <label for="bill-discount-input" style="color:var(--color-text-secondary);">Discount (₹)</label>
                <input
                  type="number"
                  id="bill-discount-input"
                  enterkeyhint="next"
                  class="form-input ${isEditMode && billDraft._savedDiscount !== undefined && !billDraft._discountModified ? 'saved-numeric-value' : ''}"
                  style="width:76px; padding:3px 6px; font-size:var(--text-xs); text-align:right; font-weight:700;"
                  min="0"
                  value="${billDraft.discount === '' || billDraft.discount === null || billDraft.discount === undefined ? '' : escapeHtml(String(billDraft.discount))}"
                />
              </div>
            </div>

            <div style="text-align:right;">
              <div style="font-size:var(--text-xs); font-weight:700; color:var(--color-text);">Grand Total</div>
              <div id="summary-grand-total-el" style="font-size:1.5rem; font-weight:900; color:var(--color-primary);">
                ${formatCurrency(summary.grandTotal)}
              </div>
            </div>
          </div>
        </section>

        <section class="card">
          <h2 class="section-title" style="margin-bottom:12px;">
            <span style="color:var(--color-primary); display:inline-flex;">${ICONS.wallet}</span>
            <span>Payment Details</span>
          </h2>

          <div class="form-row-2" style="margin-bottom:12px;">
            <div>
              <label class="form-label" for="bill-received-input">Amount Received (₹)</label>
              <div class="input-wrapper">
                <span class="input-icon-left" style="font-weight:800; color:var(--color-text);">₹</span>
                <input
                  type="number"
                  id="bill-received-input"
                  enterkeyhint="next"
                  class="form-input with-left-icon ${isEditMode && billDraft._savedAmountReceived !== undefined && !billDraft._receivedModified ? 'saved-numeric-value' : ''}"
                  style="font-weight:800;"
                  min="0"
                  max="${summary.grandTotal}"
                  value="${billDraft.amountReceived === '' || billDraft.amountReceived === null || billDraft.amountReceived === undefined ? '' : escapeHtml(String(billDraft.amountReceived))}"
                />
              </div>
            </div>

            <div>
              <label class="form-label" for="bill-method-select">Payment Method</label>
              <select id="bill-method-select" class="form-select" style="font-weight:700;">
                ${['Cash', 'UPI', 'Bank Transfer', 'Other']
                  .map(
                    (m) => `<option value="${m}" ${billDraft.paymentMethod === m ? 'selected' : ''}>${m}</option>`
                  )
                  .join('')}
              </select>
            </div>
          </div>

          <div
            id="bill-pending-banner"
            style="display:flex; align-items:center; justify-content:space-between; padding:10px 14px; border-radius:12px; background:${summary.exceedsGrandTotal ? '#FEE2E2' : summary.pending > 0 ? 'var(--color-warning-light)' : 'var(--color-success-light)'}; border:1px solid ${summary.exceedsGrandTotal ? '#FCA5A5' : summary.pending > 0 ? 'var(--color-warning-border)' : 'var(--color-success-border)'}; color:${summary.exceedsGrandTotal ? '#DC3545' : summary.pending > 0 ? 'var(--color-warning)' : 'var(--color-success)'}; font-weight:800;"
          >
            <span style="display:inline-flex; align-items:center; gap:6px; font-size:var(--text-xs);">
              ${ICONS.clock}
              <span>Pending Amount</span>
            </span>
            <span id="summary-pending-el" style="font-size:1.05rem;">${summary.pending < 0 ? '-' + formatCurrency(Math.abs(summary.pending)) : formatCurrency(summary.pending)}</span>
          </div>
          <div
            id="bill-received-error"
            class="form-error-msg"
            style="margin-top:8px;"
            ${summary.exceedsGrandTotal ? '' : 'hidden'}
          >
            ${summary.exceedsGrandTotal ? 'Amount received cannot exceed the Grand Total. Please correct the received amount before saving.' : ''}
          </div>
        </section>

        <div id="create-bill-error" class="form-error-msg" style="margin-bottom:10px;" hidden></div>

        <button
          type="submit"
          id="generate-bill-submit-btn"
          class="btn btn-primary btn-lg btn-block"
          style="margin-bottom:12px;"
          ${summary.exceedsGrandTotal ? 'disabled' : ''}
        >
          ${isEditMode ? ICONS.check : ICONS.fileText}
          <span>${isEditMode ? 'Save Bill Changes' : 'Generate Bill'}</span>
        </button>

        <button
          type="button"
          class="btn btn-neutral-outline btn-lg btn-block"
          id="cancel-create-bill-btn"
        >
          Cancel
        </button>
      </form>
    </div>
  `;

  bindCreateBillEvents(container, params);
}

function syncBillDraftFromDOM(container) {
  if (!billDraft) return;
  const invNoEl = container.querySelector('#bill-inv-no');
  const dateEl = container.querySelector('#bill-inv-date');
  const jobEl = container.querySelector('#bill-job-id');
  if (invNoEl && AppState.data.invoiceSettings && AppState.data.invoiceSettings.autoInvoiceNumber === false) {
    billDraft.customInvoiceNumber = invNoEl.value.trim();
  }
  const discEl = container.querySelector('#bill-discount-input');
  const recEl = container.querySelector('#bill-received-input');
  const methEl = container.querySelector('#bill-method-select');

  if (dateEl) billDraft.date = dateEl.value;
  if (jobEl) billDraft.jobId = jobEl.value;
  if (discEl) billDraft.discount = discEl.value.trim();
  if (recEl) billDraft.amountReceived = recEl.value.trim();
  if (methEl) billDraft.paymentMethod = methEl.value;

  container.querySelectorAll('[data-item-row]').forEach((row) => {
    const idx = Number(row.getAttribute('data-item-row'));
    if (!billDraft.items[idx]) return;
    const qtyEl = row.querySelector('.item-qty-input');
    const rawQty = qtyEl.value.trim();
    const rawRate = row.querySelector('.item-rate-input').value.trim();
    billDraft.items[idx].description = row.querySelector('.item-desc-input').value;
    if (rawQty !== '') {
      const parsedQty = Math.floor(Number(rawQty));
      if (isNaN(parsedQty) || parsedQty < 1) {
        qtyEl.value = '1';
        billDraft.items[idx].qty = 1;
      } else {
        billDraft.items[idx].qty = parsedQty;
      }
    } else {
      billDraft.items[idx].qty = 1;
    }
    billDraft.items[idx].rate = rawRate === '' ? '' : Number(rawRate);
  });
}

function updateLiveBillTotalsInDOM(container) {
  syncBillDraftFromDOM(container);
  let subtotal = 0;

  container.querySelectorAll('[data-item-row]').forEach((row) => {
    const idx = Number(row.getAttribute('data-item-row'));
    const item = billDraft.items[idx];
    const hasRate =
      item.rate !== '' &&
      item.rate !== null &&
      item.rate !== undefined &&
      !isNaN(Number(item.rate));
    const cell = row.querySelector('.item-amount-cell');
    if (hasRate) {
      const rowAmt = Math.round((Number(item.qty) || 0) * Number(item.rate));
      subtotal += rowAmt;
      if (cell) cell.textContent = formatCurrency(rowAmt);
    } else {
      if (cell) cell.textContent = '';
    }
  });

  const rawDiscStr = billDraft.discount === '' || billDraft.discount === null || billDraft.discount === undefined ? '' : String(billDraft.discount).trim();
  const parsedDisc = rawDiscStr === '' ? 0 : Number(rawDiscStr);
  const discount = isNaN(parsedDisc) || parsedDisc < 0 ? 0 : parsedDisc;
  const grandTotal = Math.max(0, subtotal - discount);
  const isEditDraft = Boolean(billDraft && billDraft.editInvoiceId);
  const rawRecStr = billDraft.amountReceived === '' || billDraft.amountReceived === null || billDraft.amountReceived === undefined ? '' : String(billDraft.amountReceived).trim();
  const parsedRec = rawRecStr === '' ? 0 : Number(rawRecStr);
  const isNegativeRec = rawRecStr !== '' && !isNaN(parsedRec) && parsedRec < 0;
  const received = isNaN(parsedRec) || parsedRec < 0 ? 0 : parsedRec;
  const pending = grandTotal - received;
  const exceedsGrandTotal = received > grandTotal;

  const subEl = container.querySelector('#summary-subtotal-el');
  const grandEl = container.querySelector('#summary-grand-total-el');
  const pendEl = container.querySelector('#summary-pending-el');
  const pendBanner = container.querySelector('#bill-pending-banner');
  const recInput = container.querySelector('#bill-received-input');
  const recErr = container.querySelector('#bill-received-error');
  const submitBtn = container.querySelector('#generate-bill-submit-btn');

  if (subEl) subEl.textContent = formatCurrency(subtotal);
  if (grandEl) grandEl.textContent = formatCurrency(grandTotal);
  if (pendEl) pendEl.textContent = pending < 0 ? `-${formatCurrency(Math.abs(pending))}` : formatCurrency(pending);
  if (recInput) {
    recInput.setAttribute('max', String(grandTotal));
    recInput.classList.toggle('input-error', exceedsGrandTotal || isNegativeRec);
  }
  if (pendBanner) {
    if (exceedsGrandTotal) {
      pendBanner.style.background = '#FEE2E2';
      pendBanner.style.borderColor = '#FCA5A5';
      pendBanner.style.color = '#DC3545';
    } else if (pending > 0) {
      pendBanner.style.background = 'var(--color-warning-light)';
      pendBanner.style.borderColor = 'var(--color-warning-border)';
      pendBanner.style.color = 'var(--color-warning)';
    } else {
      pendBanner.style.background = 'var(--color-success-light)';
      pendBanner.style.borderColor = 'var(--color-success-border)';
      pendBanner.style.color = 'var(--color-success)';
    }
  }
  if (recErr) {
    if (isNegativeRec) {
      recErr.textContent = 'Amount received cannot be negative.';
      recErr.hidden = false;
    } else if (exceedsGrandTotal) {
      recErr.textContent = isEditDraft
        ? 'Amount received cannot exceed the Grand Total. Please correct the received amount before saving.'
        : 'Amount received cannot exceed the Grand Total. Please correct the received amount before generating the invoice.';
      recErr.hidden = false;
    } else {
      recErr.textContent = '';
      recErr.hidden = true;
    }
  }
  if (submitBtn) {
    submitBtn.disabled = exceedsGrandTotal;
  }
}

function bindCreateBillEvents(container, params) {
  const goBack = () => {
    const editId = billDraft && billDraft.editInvoiceId;
    const retTo = (billDraft && billDraft.returnTo) || 'payments';
    const retCust = billDraft && billDraft.returnCustomerId;
    if (editId) {
      
    }
    billDraft = null;
    if (editId && retTo === 'customer-profile' && retCust) {
      Router.navigate('customer-profile', { customerId: retCust });
    } else {
      Router.navigate('payments');
    }
  };

  container.querySelector('#create-bill-back-btn').addEventListener('click', goBack);
  container.querySelector('#cancel-create-bill-btn').addEventListener('click', goBack);

  // Section 16: Clicking Invoice Date inside Bill Details opens interactive Date Picker
  const billDateInput = container.querySelector('#bill-inv-date');
  if (billDateInput) {
    billDateInput.addEventListener('click', () => {
      syncBillDraftFromDOM(container);
      openInvoiceDatePickerModal(billDraft.date, (meta) => {
        billDraft.date = meta.formattedShort;
        billDateInput.value = meta.formattedShort;
      });
    });
  }

  const billMethodSelect = container.querySelector('#bill-method-select');
  if (billMethodSelect) {
    billMethodSelect.addEventListener('mousedown', (e) => {
      e.preventDefault();
      syncBillDraftFromDOM(container);
      const methodIcons = {
        Cash: ICONS.cash,
        UPI: ICONS.zap,
        'Bank Transfer': ICONS.bank,
        Other: ICONS.wallet
      };
      SelectionPopup.open({
        title: 'Select Payment Method',
        searchable: false,
        selectedValues: [billDraft.paymentMethod || 'Cash'],
        items: ['Cash', 'UPI', 'Bank Transfer', 'Other'].map((m) => ({
          value: m,
          label: m,
          sublabel: m === 'UPI' ? 'Instant QR / UPI App Transfer' : m === 'Cash' ? 'Cash payment at workshop' : `${m} settlement`,
          icon: methodIcons[m] || ICONS.wallet
        })),
        onConfirm(chosenMethod) {
          if (chosenMethod) {
            billDraft.paymentMethod = chosenMethod;
            billMethodSelect.value = chosenMethod;
          }
        }
      });
    });
  }

  const vehSelect = container.querySelector('#bill-vehicle-select');
  if (vehSelect) {
    vehSelect.addEventListener('change', (e) => {
      syncBillDraftFromDOM(container);
      billDraft.vehicleId = e.target.value;
      renderCreateBillPage(container, { ...params, _internalRerender: true });
    });
  }

  // Ensure Quantity can never stay empty or 0 when leaving the field
  container.querySelectorAll('.item-qty-input').forEach((qtyInp) => {
    qtyInp.addEventListener('blur', () => {
      const parsed = Math.floor(Number(qtyInp.value));
      if (!qtyInp.value.trim() || isNaN(parsed) || parsed < 1) {
        qtyInp.value = '1';
        updateLiveBillTotalsInDOM(container);
      }
    });
  });

  // Live calculation on item qty/rate, discount, or amount received input
  container.querySelectorAll('.item-desc-input, .item-qty-input, .item-rate-input').forEach((inp) => {
    inp.addEventListener('input', () => {
      const idx = Number(inp.getAttribute('data-idx'));
      if (billDraft && billDraft.items && billDraft.items[idx]) {
        if (inp.classList.contains('item-qty-input')) {
          billDraft.items[idx]._qtyModified = true;
          inp.classList.remove('saved-numeric-value');
        } else if (inp.classList.contains('item-rate-input')) {
          billDraft.items[idx]._rateModified = true;
          inp.classList.remove('saved-numeric-value');
        }
      }
      updateLiveBillTotalsInDOM(container);
    });
  });

  const discInputElListener = container.querySelector('#bill-discount-input');
  if (discInputElListener) {
    discInputElListener.addEventListener('input', () => {
      if (billDraft) billDraft._discountModified = true;
      discInputElListener.classList.remove('saved-numeric-value');
      updateLiveBillTotalsInDOM(container);
    });
  }

  const recInputElListener = container.querySelector('#bill-received-input');
  if (recInputElListener) {
    recInputElListener.addEventListener('input', () => {
      if (billDraft) billDraft._receivedModified = true;
      recInputElListener.classList.remove('saved-numeric-value');
      updateLiveBillTotalsInDOM(container);
    });
  }

  // Add Item: empty description, qty defaults to 1 (never 0), rate defaults to 0 in Edit Mode
  container.querySelector('#bill-add-item-btn').addEventListener('click', () => {
    syncBillDraftFromDOM(container);
    const isEdit = Boolean(billDraft && billDraft.editInvoiceId);
    billDraft.items.push({ description: '', qty: 1, rate: isEdit ? 0 : '' });
    renderCreateBillPage(container, { ...params, _internalRerender: true });
  });

  // Remove Item (allows deleting individual items, recalculating subtotal immediately)
  container.querySelectorAll('[data-remove-item]').forEach((btn) => {
    btn.addEventListener('click', () => {
      syncBillDraftFromDOM(container);
      const idx = Number(btn.getAttribute('data-remove-item'));
      if (idx >= 0 && idx < billDraft.items.length) {
        billDraft.items.splice(idx, 1);
        renderCreateBillPage(container, { ...params, _internalRerender: true });
      }
    });
  });

  // Enter key moves focus to the next editable field in Create Bill / Edit Bill
  const billFormEl = container.querySelector('#create-bill-page-form');
  if (billFormEl) {
    billFormEl.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.keyCode !== 13) return;
      const target = e.target;
      if (!target || target.tagName === 'TEXTAREA' || target.tagName === 'BUTTON' || target.type === 'submit') {
        return;
      }
      if (target.tagName === 'INPUT' || target.tagName === 'SELECT') {
        e.preventDefault();
        const focusableFields = Array.from(
          billFormEl.querySelectorAll(
            'input:not([type="hidden"]):not([disabled]):not([readonly]), select:not([disabled])'
          )
        ).filter((el) => {
          if (el.id === 'bill-inv-date') return false;
          return el.offsetParent !== null;
        });
        const idx = focusableFields.indexOf(target);
        if (idx >= 0 && idx + 1 < focusableFields.length) {
          const nextField = focusableFields[idx + 1];
          nextField.focus();
          if (nextField.tagName === 'INPUT' && typeof nextField.select === 'function') {
            try { nextField.select(); } catch (selErr) {}
          }
        }
      }
    });
  }

  // Submit Generate Bill (Create Mode) or Save Bill Changes (Edit Mode)
  container.querySelector('#create-bill-page-form').addEventListener('submit', (e) => {
    e.preventDefault();
    syncBillDraftFromDOM(container);

    const errEl = container.querySelector('#create-bill-error');
    errEl.hidden = true;

    if (billDraft && billDraft.editInvoiceId) {
      const editId = billDraft.editInvoiceId;
      const retTo = billDraft.returnTo || 'payments';
      const retCust = billDraft.returnCustomerId;
      const result = AppState.updateExistingBill(editId, {
        date: billDraft.date,
        items: billDraft.items,
        discount: billDraft.discount,
        amountReceived: billDraft.amountReceived,
        paymentMethod: billDraft.paymentMethod
      });
      if (!result.ok) {
        errEl.textContent = result.error;
        errEl.hidden = false;
        return;
      }
      billDraft = null;
      showToast('Bill updated successfully');
      if (retTo === 'customer-profile' && retCust) {
        Router.navigate('customer-profile', { customerId: retCust });
      } else {
        Router.navigate('payments');
      }
      return;
    }

    const result = AppState.generateBill({
      customerId: billDraft.customerId,
      vehicleId: billDraft.vehicleId,
      customInvoiceNumber: billDraft.customInvoiceNumber || '',
      date: billDraft.date,
      jobId: billDraft.jobId,
      items: billDraft.items,
      discount: billDraft.discount,
      amountReceived: billDraft.amountReceived,
      paymentMethod: billDraft.paymentMethod
    });

    if (!result.ok) {
      errEl.textContent = result.error;
      errEl.hidden = false;
      const recInputEl = container.querySelector('#bill-received-input');
      if (recInputEl && /amount received/i.test(result.error || '')) {
        recInputEl.classList.add('input-error');
        recInputEl.focus();
      }
      return;
    }

    billDraft = null;
    if (result.isComplete) {
      showToast('Payment completed! Invoice generated successfully.');
      Router.navigate('invoice-preview', { invoiceId: result.invoice.id });
    } else {
      showToast(
        'Bill saved with pending balance. Complete the full payment to generate & view the invoice.',
        'warning'
      );
      Router.navigate('payments');
    }
  });
}

// GarageFlow — IMAGE 7: Generated Invoice Preview (js/pages/invoice-preview.js)
// Implements Section 11 & Image 7:
// - Garage Details from Business Profile (Logo, Name, Phone, Address)
// - TAX INVOICE / SERVICE INVOICE banner, Invoice No. & Date
// - Customer Details (Name, Mobile, Vehicle Number, Vehicle Model, Job ID)
// - Item Table (Description, Qty, Rate, Amount) + Subtotal, Discount, Grand Total
// - Payment Information (Amount Received, Method, Pending Amount) + Thank-you note
// - Actions: Download as PDF, Download as JPEG, Print (Complete Payment Only)
// GarageFlow — Production Dynamic A4 Invoice Builder (Completed & Pending)
// Faithfully preserves completed-invoice.html & pending-invoice.html layouts

function buildOfficialA4InvoiceHtml(invoice, businessProfile, summary, invSettings = {}) {
  const isPending = Number(summary.balance || 0) > 0;
  const isMultiPage = Array.isArray(summary.items) && summary.items.length > 8;

  // Use historical garage snapshot if present on invoice, else live businessProfile
  const gSnap = (invoice && invoice.garageSnapshot) || {};
  const rawGarageName = String(
    gSnap.garageName ||
    (businessProfile && (businessProfile.displayName || businessProfile.garageName)) ||
    'GarageFlow Workshop'
  ).trim();
  const garageTitleUpper = rawGarageName.toUpperCase();
  const garagePhone = String(gSnap.phone || (businessProfile && businessProfile.phone) || '').trim();
  const garageAddressBase = String(gSnap.address || (businessProfile && businessProfile.address) || '').trim();
  const garagePin = String(gSnap.pinCode || (businessProfile && businessProfile.pinCode) || '').trim();
  const garageAddress = garageAddressBase
    ? (garagePin && !garageAddressBase.includes(garagePin) ? `${garageAddressBase} - ${garagePin}` : garageAddressBase)
    : garagePin;

  // Customer & Vehicle details (handle optional Vehicle Model gracefully — never show undefined/null)
  const customerName = String((invoice && invoice.customerName) || 'Customer').trim();
  const customerPhone = String((invoice && invoice.customerPhone) || '').trim();
  const vehicleNumber = String((invoice && invoice.vehicleNumber) || '').trim();
  const jobId = String((invoice && invoice.jobId) || '').trim();
  const invDate = String((invoice && invoice.date) || '').trim();
  const invId = String((invoice && invoice.id) || 'INV-001').trim();

  // Resolve Brand & optional Model cleanly without fake placeholders
  let vehicleBrandModel = '';
  const explicitBrand = String((invoice && invoice.vehicleBrand) || '').trim();
  const explicitModel = String((invoice && invoice.vehicleModel) || '').trim();
  if (explicitBrand && explicitModel) {
    vehicleBrandModel = explicitModel.toLowerCase().startsWith(explicitBrand.toLowerCase())
      ? explicitModel
      : `${explicitBrand} ${explicitModel}`;
  } else if (explicitBrand) {
    vehicleBrandModel = explicitBrand;
  } else if (explicitModel && explicitModel.toLowerCase() !== 'vehicle') {
    vehicleBrandModel = explicitModel;
  } else if (invoice && invoice.vehicleDisplayModel && String(invoice.vehicleDisplayModel).trim().toLowerCase() !== 'vehicle') {
    vehicleBrandModel = String(invoice.vehicleDisplayModel).trim();
  }

  // Payment methods across multiple payments (deduplicated)
  const rawPayments = Array.isArray(invoice && invoice.payments) ? invoice.payments : [];
  const distinctMethods = [...new Set(rawPayments.map((p) => String(p.method || '').trim()).filter(Boolean))];
  const paymentMethodDisplay =
    distinctMethods.length > 0
      ? distinctMethods.join(', ')
      : summary.latestMethod && summary.paid > 0
      ? String(summary.latestMethod)
      : 'Not Paid Yet';

  const customLogoSrc = String((businessProfile && businessProfile.logoDataUrl) || '').trim();

  const itemsRowsHtml = (summary.items || [])
    .map(
      (item) => `
        <tr>
          <td>${escapeHtml(item.description || '')}</td>
          <td>${escapeHtml(String(item.qty || 1))}</td>
          <td>${escapeHtml(formatCurrency(item.rate || 0))}</td>
          <td>${escapeHtml(formatCurrency(item.amount || 0))}</td>
        </tr>
      `
    )
    .join('');

  const paymentRightHtml = `
      <div class="payment-status-badge">Payment Completed</div>
      <div class="payment-status-subtext">Fully paid. No outstanding balance.</div>
    `;

  const outstandingStripHtml = isPending
    ? `
      <div class="outstanding-strip-wrap">
        <table class="outstanding-strip" role="region" aria-label="Outstanding Balance Summary">
          <tr>
            <td class="os-left-cell">
              <div class="os-left-inner">
                <div class="os-title">Outstanding Balance</div>
                <div class="os-subtitle">Amount remaining to be paid</div>
              </div>
            </td>
            <td class="os-divider-cell" aria-hidden="true">
              <div class="os-divider-line"></div>
            </td>
            <td class="os-center-cell">
              <div class="os-amount">${escapeHtml(formatCurrency(summary.balance))}</div>
            </td>
            <td class="os-divider-cell" aria-hidden="true">
              <div class="os-divider-line"></div>
            </td>
            <td class="os-right-cell">
              <div class="os-status">Payment Pending</div>
            </td>
          </tr>
        </table>
      </div>
    `
    : '';

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>GarageFlow Service Invoice - ${escapeHtml(invId)}</title>
  <style>
    @page {
      size: A4 portrait;
      margin: 0;
    }

    *, *::before, *::after {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
      -webkit-print-color-adjust: exact;
      print-color-adjust: exact;
      color-adjust: exact;
    }

    :root {
      --navy-dark: #0a2264;
      --navy-text: #102a71;
      --navy-muted: #163682;
      --blue-accent: #0e76fd;
      --blue-line: #1474fd;
      --blue-vdivider: #86bdfd;
      --blue-strip-vdivider: #8db9fc;
      --blue-border: #bfd9fc;
      --blue-grid: #cbe1fd;
      --blue-header-bg: #e5f0fe;
      --blue-badge-bg: #dbeafd;
      --blue-strip-bg: #e5f0fe;
      --blue-strip-border: #bfd9fc;
      --blue-qr-border: #cbe0fc;
      --green-paid: #0b8212;
      --white: #ffffff;
    }

    html, body {
      margin: 0;
      padding: 0;
      font-family: 'Google Sans', 'Segoe UI', -apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif;
      color: var(--navy-text);
      background: #ffffff;
      -webkit-font-smoothing: antialiased;
      -moz-osx-font-smoothing: grayscale;
    }

    .invoice-page {
      width: 210mm;
      ${isMultiPage ? 'min-height: 297mm; height: auto; overflow: visible;' : 'height: 297mm; overflow: hidden;'}
      box-sizing: border-box;
      position: relative;
      background: #ffffff;
      padding: 8mm 8.5mm 10.5mm 8.5mm;
      display: block;
    }

    .header-table {
      width: 100%;
      border-collapse: collapse;
      margin-bottom: 4.2mm;
    }

    .header-table td { vertical-align: middle; padding: 0; }

    .brand-cell {
      width: 47mm;
      text-align: center;
      padding-right: 4mm;
    }

    .brand-icon {
      width: 31mm;
      height: 16.2mm;
      display: block;
      margin: 0 auto 0.6mm auto;
    }

    .custom-garage-logo {
      display: block;
      max-width: 38mm;
      max-height: 22mm;
      width: auto;
      height: auto;
      object-fit: contain;
      margin: 0 auto;
    }

    

    .brand-wordmark {
      font-size: 16.5pt;
      font-weight: 700;
      line-height: 1.05;
      letter-spacing: -0.3px;
      white-space: nowrap;
    }

    .brand-wordmark .garage { color: var(--navy-dark); }
    .brand-wordmark .flow { color: var(--blue-accent); }

    .vsep-cell { width: 0.45mm; padding: 0; }

    .header-vsep {
      width: 0.45mm;
      height: 24mm;
      background-color: var(--blue-line);
      display: block;
    }

    .garage-info-cell { padding-left: 7mm !important; }

    .garage-name {
      font-size: 19pt;
      font-weight: 800;
      color: var(--navy-dark);
      letter-spacing: 0.2px;
      line-height: 1.15;
      margin-bottom: 2mm;
      text-transform: uppercase;
      word-break: break-word;
    }

    .garage-meta-table { border-collapse: collapse; }
    .garage-meta-table td {
      padding: 0.55mm 0;
      vertical-align: middle;
      font-size: 10.8pt;
      font-weight: 500;
      color: var(--navy-text);
      line-height: 1.35;
    }
    .garage-meta-table .icon-td { width: 6.8mm; padding-right: 2mm; }
    .meta-icon { width: 4.2mm; height: 4.2mm; display: block; }

    .blue-rule {
      width: 100%;
      height: 0.45mm;
      background-color: var(--blue-line);
      display: block;
    }

    .title-section { margin-top: 4.4mm; margin-bottom: 5.5mm; width: 100%; }
    .title-table { width: 100%; border-collapse: collapse; }
    .title-table td { vertical-align: middle; padding: 0; }

    .invoice-heading {
      font-size: 24pt;
      font-weight: 800;
      color: var(--navy-dark);
      letter-spacing: 0.3px;
      line-height: 1.1;
      text-transform: uppercase;
    }

    .badge-cell { text-align: right; white-space: nowrap; }

    .invoice-badge {
      display: inline-block;
      background-color: var(--blue-badge-bg);
      color: var(--navy-dark);
      font-size: 15.5pt;
      font-weight: 700;
      letter-spacing: 0.25px;
      padding: 2.2mm 5.2mm;
      border-radius: 2.2mm;
      line-height: 1.1;
      white-space: nowrap;
    }

    .invoice-date {
      margin-top: 2mm;
      font-size: 11.2pt;
      font-weight: 500;
      color: var(--navy-text);
      line-height: 1.3;
    }

    .section-card {
      width: 100%;
      border: 0.35mm solid var(--blue-border);
      border-radius: 2.8mm;
      overflow: hidden;
      background: var(--white);
      display: block;
    }

    .section-card-header {
      background-color: var(--blue-header-bg);
      border-bottom: 0.3mm solid var(--blue-grid);
      height: 11.2mm;
      padding: 0 4.5mm;
      width: 100%;
      display: table;
    }

    .section-card-header-inner { display: table-cell; vertical-align: middle; }
    .header-icon-wrap { display: inline-block; vertical-align: middle; margin-right: 2.8mm; line-height: 0; }
    .section-header-icon { width: 5.2mm; height: 5.2mm; display: block; }

    .section-card-title {
      display: inline-block;
      vertical-align: middle;
      font-size: 11.4pt;
      font-weight: 700;
      color: var(--navy-dark);
      letter-spacing: 0.3px;
      text-transform: uppercase;
      line-height: 1;
    }

    .customer-card { margin-bottom: 4.4mm; }
    .two-col-body { width: 100%; border-collapse: collapse; }
    .customer-body-wrap { padding: 4mm 4.8mm 4.4mm 4.8mm; }
    .customer-left-col { width: 50.2%; vertical-align: top; padding-right: 4mm; }
    .inner-vsep-col { width: 0.35mm; background-color: var(--blue-vdivider); padding: 0; }
    .customer-right-col { width: 49.4%; vertical-align: top; padding-left: 6.2mm; }

    .kv-table { width: 100%; border-collapse: collapse; }
    .kv-table td {
      font-size: 10.6pt;
      line-height: 1.35;
      padding: 1.25mm 0;
      color: var(--navy-text);
      vertical-align: top;
      white-space: nowrap;
    }
    .kv-table .kv-label { font-weight: 500; width: 37mm; }
    .customer-right-col .kv-table .kv-label { width: 30mm; }
    .kv-table .kv-colon { width: 5.5mm; text-align: center; font-weight: 500; }
    .kv-table .kv-value { font-weight: 500; color: var(--navy-dark); white-space: normal; word-break: break-word; }

    .items-card { margin-bottom: 4.4mm; }
    .items-table { width: 100%; border-collapse: collapse; table-layout: fixed; }
    .items-table col.col-desc   { width: 42.6%; }
    .items-table col.col-qty    { width: 15.0%; }
    .items-table col.col-rate   { width: 20.0%; }
    .items-table col.col-amount { width: 22.4%; }

    .items-table thead th {
      background-color: var(--blue-header-bg);
      color: var(--navy-dark);
      font-size: 11.4pt;
      font-weight: 700;
      height: 11mm;
      padding: 0 4.5mm;
      border-bottom: 0.3mm solid var(--blue-grid);
      border-right: 0.3mm solid var(--blue-border);
      text-align: center;
      vertical-align: middle;
    }
    .items-table thead th:first-child { text-align: left; }
    .items-table thead th:last-child { border-right: none; }

    .items-table tbody td {
      min-height: 10.2mm;
      height: 10.2mm;
      padding: 1.5mm 4.5mm;
      font-size: 10.8pt;
      font-weight: 500;
      color: var(--navy-dark);
      border-bottom: 0.3mm solid var(--blue-grid);
      border-right: 0.3mm solid var(--blue-grid);
      text-align: center;
      vertical-align: middle;
      word-break: break-word;
    }
    .items-table tbody td:first-child { text-align: left; }
    .items-table tbody td:last-child { border-right: none; }

    .totals-wrapper { width: 100%; padding-top: 2mm; background: var(--white); text-align: right; }
    .totals-table { width: 94.5mm; margin-left: auto; border-collapse: separate; border-spacing: 0; table-layout: fixed; }
    .totals-table col.t-label { width: 46mm; }
    .totals-table col.t-colon { width: 7.5mm; }
    .totals-table col.t-value { width: 41mm; }
    .totals-table tr.sub-row td { padding: 1.05mm 0; font-size: 10.8pt; line-height: 1.3; vertical-align: middle; }
    .totals-table tr.sub-row td.t-label-cell { text-align: right; font-weight: 500; color: var(--navy-text); }
    .totals-table tr.sub-row td.t-colon-cell { text-align: center; font-weight: 500; color: var(--navy-text); }
    .totals-table tr.sub-row td.t-value-cell { text-align: right; font-weight: 700; color: var(--navy-dark); padding-right: 4.8mm; }
    .totals-table tr.spacer-row td { height: 1.8mm; padding: 0; }
    .totals-table tr.grand-row td { background-color: var(--blue-header-bg); height: 10.5mm; vertical-align: middle; padding: 0; }
    .totals-table tr.grand-row td.t-label-cell {
      text-align: right; font-size: 12.6pt; font-weight: 700; color: var(--navy-dark);
      border-top-left-radius: 3mm; border-bottom-left-radius: 3mm; padding-left: 4mm;
    }
    .totals-table tr.grand-row td.t-colon-cell { text-align: center; font-size: 12.6pt; font-weight: 700; color: var(--navy-dark); }
    .totals-table tr.grand-row td.t-value-cell { text-align: right; font-size: 15.5pt; font-weight: 800; color: var(--navy-dark); padding-right: 4.8mm; }

    .payment-card { page-break-inside: avoid; break-inside: avoid; }
    .payment-body-wrap { padding: ${isPending ? '2.5mm 4.2mm 2.8mm 4.2mm' : '4.2mm 4.8mm 4.6mm 4.8mm'}; }
    .payment-top-table { width: 100%; border-collapse: collapse; }
    .payment-left-col { width: 52.6%; vertical-align: middle; padding: 0.8mm 4mm 0.8mm 0.6mm; }
    .payment-left-col .kv-table .kv-label { width: 45.5mm; }
    .payment-left-col .kv-table .kv-amount { font-weight: 700; color: var(--navy-dark); font-size: 11.4pt; }
    .payment-vsep-col { width: 0.35mm; vertical-align: middle; padding: 0; }
    .payment-vsep-line { width: 0.35mm; height: 20.5mm; background-color: var(--blue-vdivider); display: block; }
    .payment-right-col { width: 47.0%; vertical-align: middle; ${isPending ? 'padding-left: 6.2mm;' : 'text-align: center; padding-left: 5mm;'} }

    .payment-status-badge { font-size: 14.5pt; font-weight: 700; color: var(--green-paid); line-height: 1.25; margin-bottom: 1.8mm; }
    .payment-status-subtext { font-size: 10.2pt; font-weight: 500; color: var(--navy-muted); line-height: 1.3; }

    .upi-inner-table { width: 100%; border-collapse: collapse; }
    .upi-text-cell { vertical-align: top; padding-top: 2mm; padding-right: 3mm; }
    .upi-heading { font-size: 11.2pt; font-weight: 800; color: var(--navy-dark); letter-spacing: 0.2px; text-transform: uppercase; line-height: 1.2; margin-bottom: 2.2mm; }
    .upi-subtext { font-size: 9.8pt; font-weight: 500; color: var(--navy-muted); line-height: 1.4; }
    .upi-qr-cell { width: 26mm; vertical-align: middle; text-align: right; }

    .qr-container {
      display: inline-block;
      width: 24.6mm;
      height: 24.6mm;
      background: var(--white);
      border: 0.35mm solid var(--blue-qr-border);
      border-radius: 2.2mm;
      padding: 1.6mm;
      text-align: center;
      line-height: 0;
    }

    

    .outstanding-strip-wrap { margin-top: 2.6mm; }
    .outstanding-strip {
      width: 100%;
      background-color: var(--blue-strip-bg);
      border: 0.35mm solid var(--blue-strip-border);
      border-radius: 2.4mm;
      border-collapse: separate;
      border-spacing: 0;
      table-layout: fixed;
    }
    .outstanding-strip td { vertical-align: middle; height: 14.5mm; padding: 1.4mm 3mm; }
    .os-left-cell { width: 43.2%; text-align: center; }
    .os-left-inner { display: inline-block; text-align: left; }
    .os-title { font-size: 11.4pt; font-weight: 700; color: var(--navy-dark); line-height: 1.25; }
    .os-subtitle { font-size: 8.8pt; font-weight: 500; color: var(--navy-muted); line-height: 1.3; margin-top: 0.4mm; }
    .os-divider-cell { width: 0.35mm; padding: 0 !important; text-align: center; }
    .os-divider-line { width: 0.35mm; height: 9.5mm; background-color: var(--blue-strip-vdivider); display: block; margin: 0 auto; }
    .os-center-cell { width: 28.8%; text-align: center; }
    .os-amount { font-size: 19pt; font-weight: 800; color: var(--navy-dark); letter-spacing: -0.2px; line-height: 1; white-space: nowrap; }
    .os-right-cell { width: 27.3%; text-align: center; }
    .os-status { font-size: 11.6pt; font-weight: 700; color: var(--navy-dark); letter-spacing: 0.1px; line-height: 1.2; white-space: nowrap; }

    .invoice-footer {
      ${isMultiPage ? 'position: relative; margin-top: 10mm; page-break-inside: avoid; break-inside: avoid;' : 'position: absolute; left: 8.5mm; right: 8.5mm; bottom: 10.5mm;'}
    }

    .footer-table { width: 100%; border-collapse: collapse; margin-top: 4.2mm; }
    .footer-table td { vertical-align: bottom; padding: 0; }
    .footer-message-cell { text-align: left; padding-bottom: 1.2mm !important; }
    .footer-thankyou { font-size: 11.5pt; font-weight: 700; font-style: italic; color: var(--navy-dark); margin-bottom: 2.2mm; line-height: 1.25; }
    .footer-note { font-size: 9.8pt; font-weight: 500; color: var(--navy-muted); line-height: 1.45; }
    
    
    
    

    @media print {
      html, body {
        width: 210mm;
        margin: 0;
        padding: 0;
        background: #ffffff !important;
      }
      .invoice-page {
        width: 210mm;
        ${isMultiPage ? 'min-height: 297mm; height: auto;' : 'height: 297mm; page-break-after: avoid; page-break-inside: avoid;'}
        margin: 0;
        box-shadow: none !important;
      }
    }
  </style>
</head>
<body>
  <main class="invoice-page" id="invoice-page" data-template="${isPending ? 'pending' : 'completed'}" role="document" aria-label="GarageFlow Service Invoice ${escapeHtml(invId)}">
    <header>
      <table class="header-table">
        <tr>
          <td class="brand-cell">
            ${
              customLogoSrc
                ? `<img class="custom-garage-logo" src="${escapeHtml(customLogoSrc)}" alt="${escapeHtml(rawGarageName)} Logo" />`
                : `<svg class="brand-icon" viewBox="0 0 130 70" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                    <g fill="#0E76FD">
                      <path d="M84 4 L92 4 L94 11.2 A23 23 0 0 1 100.2 13.8 L106.5 9.8 L112.2 15.5 L108.2 21.8 A23 23 0 0 1 110.8 28 L118 30 L118 38 L110.8 40 A23 23 0 0 1 108.2 46.2 L112.2 52.5 L106.5 58.2 L100.2 54.2 A23 23 0 0 1 94 56.8 L92 64 L84 64 L82 56.8 A23 23 0 0 1 75.8 54.2 L69.5 58.2 L63.8 52.5 L67.8 46.2 A23 23 0 0 1 65.2 40 L58 38 L58 30 L65.2 28 A23 23 0 0 1 67.8 21.8 L63.8 15.5 L69.5 9.8 L75.8 13.8 A23 23 0 0 1 82 11.2 Z" />
                      <circle cx="88" cy="34" r="14.5" fill="#FFFFFF" />
                    </g>
                    <path d="M17 34 L25 22.5 C27.8 18.6 31.8 17 37 17 L64 17 C69.2 17 73.2 18.6 76 22.5 L84 34 L88.5 34 C91.8 34 94 36.2 94 39.2 L94 53 C94 56.2 91.8 58.5 88.8 58.5 L86.5 58.5 L86.5 62 C86.5 64.8 84.3 67 81.5 67 L73.5 67 C70.7 67 68.5 64.8 68.5 62 L68.5 59.5 L32.5 59.5 L32.5 62 C32.5 64.8 30.3 67 27.5 67 L19.5 67 C16.7 67 14.5 64.8 14.5 62 L14.5 58.5 L12.2 58.5 C9.2 58.5 7 56.2 7 53 L7 39.2 C7 36.2 9.2 34 12.5 34 Z" fill="#FFFFFF" />
                    <path d="M19.5 35.5 L27 24.5 C29.2 21.4 32.5 20 37 20 L64 20 C68.5 20 71.8 21.4 74 24.5 L81.5 35.5 L87 35.5 C89.5 35.5 91 37.1 91 39.5 L91 52.2 C91 54.6 89.4 56 87 56 L84 56 L84 60.8 C84 62.6 82.6 64 80.8 64 L74.2 64 C72.4 64 71 62.6 71 60.8 L71 56 L30 56 L30 60.8 C30 62.6 28.6 64 26.8 64 L20.2 64 C18.4 64 17 62.6 17 60.8 L17 56 L14 56 C11.6 56 10 54.6 10 52.2 L10 39.5 C10 37.1 11.5 35.5 14 35.5 Z" fill="#0E76FD" />
                    <rect x="8.5" y="30.5" width="7.5" height="3.8" rx="1.9" fill="#0E76FD" />
                    <rect x="85" y="30.5" width="7.5" height="3.8" rx="1.9" fill="#0E76FD" />
                    <path d="M25.5 35 L31.2 26.5 C32.6 24.6 34.8 23.8 37.6 23.8 L63.4 23.8 C66.2 23.8 68.4 24.6 69.8 26.5 L75.5 35 Z" fill="#FFFFFF" />
                    <circle cx="21.5" cy="45.5" r="4.1" fill="#FFFFFF" />
                    <circle cx="79.5" cy="45.5" r="4.1" fill="#FFFFFF" />
                    <rect x="33.5" y="44" width="34" height="3.6" rx="1.8" fill="#FFFFFF" />
                  </svg>
                  <div class="brand-wordmark">
                    <span class="garage">Garage</span><span class="flow">Flow</span>
                  </div>`
            }
          </td>
          <td class="vsep-cell" aria-hidden="true"><div class="header-vsep"></div></td>
          <td class="garage-info-cell">
            <h1 class="garage-name">${escapeHtml(garageTitleUpper)}</h1>
            <table class="garage-meta-table">
              ${
                garagePhone
                  ? `<tr>
                      <td class="icon-td">
                        <svg class="meta-icon" viewBox="0 0 24 24" fill="#0A2264" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                          <path d="M6.62 10.79a15.053 15.053 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z"/>
                        </svg>
                      </td>
                      <td>${escapeHtml(garagePhone)}</td>
                    </tr>`
                  : ''
              }
              ${
                garageAddress
                  ? `<tr>
                      <td class="icon-td">
                        <svg class="meta-icon" viewBox="0 0 24 24" fill="#0A2264" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                          <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z"/>
                        </svg>
                      </td>
                      <td>${escapeHtml(garageAddress)}</td>
                    </tr>`
                  : ''
              }
            </table>
          </td>
        </tr>
      </table>
    </header>

    <div class="blue-rule"></div>

    <section class="title-section">
      <table class="title-table">
        <tr>
          <td><h2 class="invoice-heading">SERVICE INVOICE</h2></td>
          <td class="badge-cell"><div class="invoice-badge">${escapeHtml(invId)}</div></td>
        </tr>
      </table>
      ${invDate ? `<div class="invoice-date">Invoice Date: ${escapeHtml(invDate)}</div>` : ''}
    </section>

    <section class="section-card customer-card">
      <div class="section-card-header">
        <div class="section-card-header-inner">
          <span class="header-icon-wrap">
            <svg class="section-header-icon" viewBox="0 0 24 24" fill="#0E76FD" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <circle cx="12" cy="7.5" r="4.2"/>
              <path d="M4 20.2c0-3.8 3.6-6.2 8-6.2s8 2.4 8 6.2v.8H4v-.8z"/>
            </svg>
          </span>
          <h3 class="section-card-title">CUSTOMER &amp; VEHICLE DETAILS</h3>
        </div>
      </div>
      <div class="customer-body-wrap">
        <table class="two-col-body">
          <tr>
            <td class="customer-left-col">
              <table class="kv-table">
                <tr>
                  <td class="kv-label">Customer Name</td>
                  <td class="kv-colon">:</td>
                  <td class="kv-value">${escapeHtml(customerName)}</td>
                </tr>
                ${
                  customerPhone
                    ? `<tr>
                        <td class="kv-label">Mobile</td>
                        <td class="kv-colon">:</td>
                        <td class="kv-value">${escapeHtml(customerPhone)}</td>
                      </tr>`
                    : ''
                }
                ${
                  vehicleNumber
                    ? `<tr>
                        <td class="kv-label">Vehicle Number</td>
                        <td class="kv-colon">:</td>
                        <td class="kv-value">${escapeHtml(vehicleNumber)}</td>
                      </tr>`
                    : ''
                }
              </table>
            </td>
            <td class="inner-vsep-col" aria-hidden="true"></td>
            <td class="customer-right-col">
              <table class="kv-table">
                ${
                  vehicleBrandModel
                    ? `<tr>
                        <td class="kv-label">Vehicle</td>
                        <td class="kv-colon">:</td>
                        <td class="kv-value">${escapeHtml(vehicleBrandModel)}</td>
                      </tr>`
                    : ''
                }
                ${
                  jobId
                    ? `<tr>
                        <td class="kv-label">Job ID</td>
                        <td class="kv-colon">:</td>
                        <td class="kv-value">${escapeHtml(jobId)}</td>
                      </tr>`
                    : ''
                }
              </table>
            </td>
          </tr>
        </table>
      </div>
    </section>

    <section class="section-card items-card">
      <table class="items-table">
        <colgroup>
          <col class="col-desc" />
          <col class="col-qty" />
          <col class="col-rate" />
          <col class="col-amount" />
        </colgroup>
        <thead>
          <tr>
            <th>Description</th>
            <th>Qty</th>
            <th>Rate (&#8377;)</th>
            <th>Amount (&#8377;)</th>
          </tr>
        </thead>
        <tbody>
          ${itemsRowsHtml}
        </tbody>
      </table>
      <div class="totals-wrapper">
        <table class="totals-table">
          <colgroup>
            <col class="t-label" />
            <col class="t-colon" />
            <col class="t-value" />
          </colgroup>
          <tr class="sub-row">
            <td class="t-label-cell">Subtotal</td>
            <td class="t-colon-cell">:</td>
            <td class="t-value-cell">${escapeHtml(formatCurrency(summary.subtotal))}</td>
          </tr>
          <tr class="sub-row">
            <td class="t-label-cell">Discount</td>
            <td class="t-colon-cell">:</td>
            <td class="t-value-cell">${escapeHtml(formatCurrency(summary.discount))}</td>
          </tr>
          <tr class="spacer-row"><td colspan="3"></td></tr>
          <tr class="grand-row">
            <td class="t-label-cell">Grand Total</td>
            <td class="t-colon-cell">:</td>
            <td class="t-value-cell">${escapeHtml(formatCurrency(summary.total))}</td>
          </tr>
        </table>
      </div>
    </section>

    <section class="section-card payment-card">
      <div class="section-card-header">
        <div class="section-card-header-inner">
          <span class="header-icon-wrap">
            <svg class="section-header-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <rect x="2.5" y="4.5" width="19" height="15" rx="3.2" stroke="#0E76FD" stroke-width="2.4"/>
              <path d="M2.5 9.8H21.5" stroke="#0E76FD" stroke-width="2.4"/>
              <rect x="6" y="13.2" width="4.5" height="2" rx="1" fill="#0E76FD"/>
            </svg>
          </span>
          <h3 class="section-card-title">PAYMENT INFORMATION</h3>
        </div>
      </div>
      <div class="payment-body-wrap">
        <table class="payment-top-table">
          <tr>
            <td class="payment-left-col">
              <table class="kv-table">
                <tr>
                  <td class="kv-label">Total Invoice Amount</td>
                  <td class="kv-colon">:</td>
                  <td class="kv-value kv-amount">${escapeHtml(formatCurrency(summary.total))}</td>
                </tr>
                <tr>
                  <td class="kv-label">Amount Received</td>
                  <td class="kv-colon">:</td>
                  <td class="kv-value kv-amount">${escapeHtml(formatCurrency(summary.paid))}</td>
                </tr>
                <tr>
                  <td class="kv-label">Payment Method</td>
                  <td class="kv-colon">:</td>
                  <td class="kv-value">${escapeHtml(paymentMethodDisplay)}</td>
                </tr>
              </table>
            </td>
            <td class="payment-vsep-col" aria-hidden="true"><div class="payment-vsep-line"></div></td>
            <td class="payment-right-col">${paymentRightHtml}</td>
          </tr>
        </table>
        ${outstandingStripHtml}
      </div>
    </section>

    <footer class="invoice-footer">
      <div class="blue-rule"></div>
      <table class="footer-table">
        <tr>
          <td class="footer-message-cell">
            <p class="footer-thankyou">Thank you for choosing our garage!</p>
            <p class="footer-note">We appreciate your business.</p>
            <p class="footer-note">Keep this invoice for future reference.</p>
          </td>
          
        </tr>
      </table>
    </footer>
  </main>
</body>
</html>`;
}

/**
 * Renders the EXACT official A4 HTML invoice (buildOfficialA4InvoiceHtml) into a
 * crisp 2x high-resolution A4 portrait Canvas (1588 x 2246 px, exact 1:1.4142 aspect ratio)
 * using XML-serialized SVG <foreignObject>. Single source of truth for JPEG, PDF, and Print.
 */
async function renderOfficialInvoiceToCanvas(invoice, businessProfile, summary, invSettings = {}, sourceIframe = null) {
  const A4_W = 794;
  let A4_H = 1123;
  const SCALE = 2;

  if (document.fonts && document.fonts.ready) {
    try { await document.fonts.ready; } catch (e) {}
  }

  let styleCss = '';
  let pageOuterHtml = '';

  // Prefer the already-rendered live iframe DOM if available; otherwise parse fresh HTML
  if (sourceIframe && sourceIframe.contentDocument && sourceIframe.contentDocument.getElementById('invoice-page')) {
    const doc = sourceIframe.contentDocument;
    const styleEl = doc.querySelector('style');
    const pageEl = doc.getElementById('invoice-page');
    styleCss = styleEl ? styleEl.textContent : '';
    A4_H = Math.max(1123, Math.ceil(pageEl.scrollHeight || 1123));
    pageOuterHtml = new XMLSerializer().serializeToString(pageEl);
  } else {
    const rawHtml = buildOfficialA4InvoiceHtml(invoice, businessProfile, summary, invSettings);
    const parsed = new DOMParser().parseFromString(rawHtml, 'text/html');
    const styleEl = parsed.querySelector('style');
    const pageEl = parsed.getElementById('invoice-page');
    styleCss = styleEl ? styleEl.textContent : '';
    const itemCount = Array.isArray(summary && summary.items) ? summary.items.length : 0;
    if (itemCount > 8) {
      A4_H = Math.max(1123, 1123 + (itemCount - 8) * 42);
    }
    pageOuterHtml = new XMLSerializer().serializeToString(pageEl);
  }

  // Ensure exact pixel dimensions & pure white background inside SVG foreignObject
  const sanitizedCss = styleCss
    .replace(/width:\s*210mm;/g, `width: ${A4_W}px;`)
    .replace(/height:\s*297mm;/g, `height: ${A4_H}px;`)
    .replace(/min-height:\s*297mm;/g, `min-height: ${A4_H}px;`) +
    "\n.invoice-page, .invoice-page table, .invoice-page td, .invoice-page th, .invoice-page div, .invoice-page span, .invoice-page p { font-family: 'Google Sans', 'Segoe UI', -apple-system, BlinkMacSystemFont, 'Helvetica Neue', Arial, sans-serif; }";

  // Escape CSS safely inside CDATA for strict XML parsing
  const safeCss = sanitizedCss.replace(/]]>/g, ']]]]><![CDATA[>');

  const svgMarkup =
    `<svg xmlns="http://www.w3.org/2000/svg" width="${A4_W}" height="${A4_H}" viewBox="0 0 ${A4_W} ${A4_H}">` +
    `<foreignObject x="0" y="0" width="${A4_W}" height="${A4_H}">` +
    `<div xmlns="http://www.w3.org/1999/xhtml" style="width:${A4_W}px;height:${A4_H}px;background:#ffffff;margin:0;padding:0;overflow:hidden;font-family:'Google Sans','Segoe UI',-apple-system,BlinkMacSystemFont,'Helvetica Neue',Arial,sans-serif;color:#122645;-webkit-font-smoothing:antialiased;">` +
    `<style><![CDATA[${safeCss}]]></style>` +
    pageOuterHtml +
    `</div>` +
    `</foreignObject>` +
    `</svg>`;

  const svgDataUrl = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svgMarkup);

  const img = await new Promise((resolve, reject) => {
    const image = new Image();
    image.decoding = 'async';
    image.onload = () => resolve(image);
    image.onerror = (err) => reject(new Error('Failed to rasterize A4 invoice SVG'));
    image.src = svgDataUrl;
  });

  const canvas = document.createElement('canvas');
  canvas.width = A4_W * SCALE;
  canvas.height = A4_H * SCALE;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.scale(SCALE, SCALE);
  ctx.drawImage(img, 0, 0, A4_W, A4_H);
  return { canvas, widthPx: A4_W, heightPx: A4_H };
}

/**
 * Generates an exact A4 Portrait PNG (1588 x 2246 @ 2x) matching the official HTML preview.
 */
async function generateOfficialInvoicePng(invoice, businessProfile, summary, invSettings = {}, sourceIframe = null) {
  const { canvas } = await renderOfficialInvoiceToCanvas(invoice, businessProfile, summary, invSettings, sourceIframe);
  const dataUrl = canvas.toDataURL('image/png');
  const blob = await new Promise((resolve) => canvas.toBlob((b) => resolve(b), 'image/png'));
  return { blob, dataUrl, width: canvas.width, height: canvas.height };
}

/**
 * Wraps the exact 2x A4 Canvas JPEG into a standards-compliant A4 Portrait PDF (595.28 x 841.89 pt)
 * with exact 210mm x 297mm proportions, and byte-accurate xref table.
 */
async function generateOfficialInvoiceA4PdfBlob(invoice, businessProfile, summary, invSettings = {}, sourceIframe = null) {
  const { canvas, widthPx, heightPx } = await renderOfficialInvoiceToCanvas(invoice, businessProfile, summary, invSettings, sourceIframe);
  const jpegDataUrl = canvas.toDataURL('image/jpeg', 0.95);
  const b64 = jpegDataUrl.split(',')[1];
  const binStr = atob(b64);
  const imgBytes = new Uint8Array(binStr.length);
  for (let i = 0; i < binStr.length; i++) {
    imgBytes[i] = binStr.charCodeAt(i);
  }

  // Exact A4 portrait width = 595.28 pt; scale height proportionally if multi-page tall
  const pageW = 595.28;
  const pageH = heightPx === 1123 ? 841.89 : Number(((pageW * heightPx) / widthPx).toFixed(2));
  const imgW = canvas.width;
  const imgH = canvas.height;

  const encoder = new TextEncoder();
  const chunks = [];
  const offsets = [0];
  let bytePos = 0;

  function pushStr(str) {
    const bytes = encoder.encode(str);
    chunks.push(bytes);
    bytePos += bytes.length;
  }

  function pushBytes(arr) {
    chunks.push(arr);
    bytePos += arr.length;
  }

  function startObj(num) {
    offsets[num] = bytePos;
    pushStr(`${num} 0 obj\n`);
  }

  pushStr('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');

  // 1: Catalog
  startObj(1);
  pushStr('<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');

  // 2: Pages
  startObj(2);
  pushStr('<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n');

  // 3: Page (A4 Portrait)
  startObj(3);
  pushStr(
    `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageW} ${pageH}] ` +
    `/Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>\nendobj\n`
  );

  // 4: JPEG Image XObject
  startObj(4);
  pushStr(
    `<< /Type /XObject /Subtype /Image /Width ${imgW} /Height ${imgH} ` +
    `/ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${imgBytes.length} >>\nstream\n`
  );
  pushBytes(imgBytes);
  pushStr('\nendstream\nendobj\n');

  // 5: Page Content Stream drawing the A4 image edge-to-edge
  const contentStream = `q\n${pageW} 0 0 ${pageH} 0 0 cm\n/Im0 Do\nQ\n`;
  startObj(5);
  pushStr(`<< /Length ${contentStream.length} >>\nstream\n${contentStream}endstream\nendobj\n`);

  const xrefStart = bytePos;
  pushStr('xref\n0 6\n0000000000 65535 f \n');
  for (let i = 1; i <= 5; i++) {
    pushStr(`${String(offsets[i]).padStart(10, '0')} 00000 n \n`);
  }
  pushStr(`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`);

  return new Blob(chunks, { type: 'application/pdf' });
}

let invoiceResizeCleanup = null;



async function generateOfficialInvoiceJpeg(invoice, businessProfile, summary, invSettings = {}, sourceIframe = null) {
  const { canvas } = await renderOfficialInvoiceToCanvas(invoice, businessProfile, summary, invSettings, sourceIframe);
  // Composite onto crisp solid white background so JPEG never renders transparent regions as black
  const jpegCanvas = document.createElement('canvas');
  jpegCanvas.width = canvas.width;
  jpegCanvas.height = canvas.height;
  const ctx = jpegCanvas.getContext('2d');
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(0, 0, jpegCanvas.width, jpegCanvas.height);
  ctx.drawImage(canvas, 0, 0);
  const dataUrl = jpegCanvas.toDataURL('image/jpeg', 0.95);
  return { dataUrl, canvas: jpegCanvas };
}


function renderInvoicePreviewPage(container, params = {}) {
  if (typeof invoiceResizeCleanup === 'function') {
    invoiceResizeCleanup();
    invoiceResizeCleanup = null;
  }

  const invoice = AppState.getInvoiceById(params.invoiceId || (AppState.routeParams && AppState.routeParams.invoiceId));
  if (!invoice) {
    container.innerHTML = `
      <div class="page-container">
        <header class="subpage-header">
          <div class="subpage-header-left">
            <button type="button" class="back-btn" id="inv-missing-back-btn">${ICONS.chevronLeft}</button>
            <div><h1 class="page-title">Invoice Preview</h1></div>
          </div>
        </header>
        <section class="card" style="text-align:center; padding:24px;">
          <p style="color:var(--color-muted); font-size:var(--text-sm);">Invoice record not found.</p>
        </section>
      </div>
    `;
    container.querySelector('#inv-missing-back-btn').addEventListener('click', () => Router.navigate('payments'));
    return;
  }

  const summary = calculateInvoiceSummary(invoice);

  // HARD BUSINESS RULE GUARD: Block incomplete/partial/unpaid invoices from Preview, Download, or Print
  if (summary.balance > 0 || summary.total <= 0) {
    showToast('Invoice is locked until full payment is received (₹0 pending).', 'warning');
    Router.navigate('payments');
    return;
  }

  const { businessProfile } = AppState.data;
  const officialInvoiceHtml = buildOfficialA4InvoiceHtml(invoice, businessProfile, summary, {});

  container.innerHTML = `
    <div class="page-container" id="invoice-preview-screen">
      <header class="subpage-header no-print">
        <div class="subpage-header-left">
          <button type="button" class="back-btn" id="inv-preview-back-btn" aria-label="Back">
            ${ICONS.chevronLeft}
          </button>
          <div>
            <h1 class="page-title">Invoice Preview</h1>
            <p class="page-subtitle">Payment Completed Invoice</p>
          </div>
        </div>
        <span class="job-id-pill" style="font-size:var(--text-sm); font-weight:800; padding:6px 14px; border:1px solid var(--color-primary-border);">
          ${escapeHtml(invoice.id)}
        </span>
      </header>

      <div class="inv-preview-meta-bar no-print">
        <div style="min-width:0;">
          <div style="font-size:0.86rem; font-weight:800; color:#102653;">${escapeHtml(invoice.customerName || 'Customer')}</div>
          <div style="font-size:0.75rem; color:#71809E; margin-top:2px;">
            Total: <strong>${escapeHtml(formatCurrency(summary.total))}</strong> &middot;
            Paid: <strong>${escapeHtml(formatCurrency(summary.paid))}</strong>
          </div>
        </div>
        <span class="status-badge badge-active">
          <span class="status-dot dot-green"></span>
          Payment Completed
        </span>
      </div>

      <div class="inv-preview-zoom-bar no-print">
        <span style="font-size:0.74rem; font-weight:700; color:#4D6293;">A4 Preview (<span id="inv-zoom-percent">Fit</span>)</span>
        <div class="inv-zoom-controls">
          <button type="button" class="inv-zoom-btn active" id="inv-zoom-fit-btn" aria-label="Fit to screen">Fit</button>
          <button type="button" class="inv-zoom-btn" id="inv-zoom-out-btn" aria-label="Zoom out">&minus;</button>
          <button type="button" class="inv-zoom-btn" id="inv-zoom-in-btn" aria-label="Zoom in">+</button>
        </div>
      </div>

      <div class="inv-a4-stage-outer" id="invoice-a4-stage-outer">
        <div class="inv-a4-stage-center">
          <div class="inv-a4-scale-box" id="invoice-a4-scale-box">
            <iframe
              id="invoice-a4-iframe"
              class="inv-a4-iframe"
              title="Automaster Tech Kolhapur A4 Invoice ${escapeHtml(invoice.id)}"
              scrolling="no"
            ></iframe>
          </div>
        </div>
      </div>

      <div class="no-print" style="display:flex; flex-direction:column; gap:10px; margin-top:8px;">
        <div class="inv-actions-grid-3">
          <button type="button" class="btn btn-primary btn-block" id="download-invoice-pdf-btn">
            ${ICONS.download}
            <span>Download as PDF</span>
          </button>
          <button type="button" class="btn btn-outline btn-block" id="download-invoice-jpeg-btn">
            ${ICONS.download}
            <span>Download as JPEG</span>
          </button>
          <button type="button" class="btn btn-outline btn-block" id="print-invoice-btn">
            ${ICONS.printer}
            <span>Print</span>
          </button>
        </div>

        <div style="text-align:center; margin-top:6px;">
          <button
            type="button"
            id="back-to-payments-link"
            style="font-size:var(--text-sm); font-weight:700; color:var(--color-primary); display:inline-flex; align-items:center; gap:6px;"
          >
            ${ICONS.arrowLeft}
            <span>Back to Payments</span>
          </button>
        </div>
      </div>
    </div>
  `;

  const iframe = container.querySelector('#invoice-a4-iframe');
  const stageOuter = container.querySelector('#invoice-a4-stage-outer');
  const scaleBox = container.querySelector('#invoice-a4-scale-box');
  const zoomLabel = container.querySelector('#inv-zoom-percent');
  const fitBtn = container.querySelector('#inv-zoom-fit-btn');
  const outBtn = container.querySelector('#inv-zoom-out-btn');
  const inBtn = container.querySelector('#inv-zoom-in-btn');

  const A4_WIDTH_PX = 794;
  let docHeightPx = 1123;
  let zoomMultiplier = 1;

  function applyResponsiveA4Scale() {
    if (!stageOuter || !scaleBox || !iframe || !document.body.contains(stageOuter)) return;
    const availableW = Math.max(240, stageOuter.clientWidth - 26);
    const fitScale = Math.min(1, availableW / A4_WIDTH_PX);
    const effectiveScale = Math.max(0.28, Math.min(1.8, fitScale * zoomMultiplier));

    iframe.style.width = `${A4_WIDTH_PX}px`;
    iframe.style.height = `${docHeightPx}px`;
    iframe.style.transform = `scale(${effectiveScale})`;

    scaleBox.style.width = `${Math.round(A4_WIDTH_PX * effectiveScale)}px`;
    scaleBox.style.height = `${Math.round(docHeightPx * effectiveScale)}px`;

    if (zoomLabel) {
      zoomLabel.textContent = zoomMultiplier === 1
        ? `Fit · ${Math.round(effectiveScale * 100)}%`
        : `${Math.round(effectiveScale * 100)}%`;
    }
    if (fitBtn) fitBtn.classList.toggle('active', zoomMultiplier === 1);
  }

  if (iframe) {
    iframe.srcdoc = officialInvoiceHtml;
    iframe.addEventListener('load', () => {
      try {
        const innerPage = iframe.contentDocument && iframe.contentDocument.getElementById('invoice-page');
        if (innerPage) {
          docHeightPx = Math.max(1123, Math.ceil(innerPage.scrollHeight));
        }
      } catch (e) {}
      applyResponsiveA4Scale();
    });
  }

  applyResponsiveA4Scale();
  const onResize = () => applyResponsiveA4Scale();
  window.addEventListener('resize', onResize);
  invoiceResizeCleanup = () => window.removeEventListener('resize', onResize);

  if (fitBtn) fitBtn.addEventListener('click', () => { zoomMultiplier = 1; applyResponsiveA4Scale(); });
  if (inBtn) inBtn.addEventListener('click', () => { zoomMultiplier = Math.min(2.4, Number((zoomMultiplier + 0.25).toFixed(2))); applyResponsiveA4Scale(); });
  if (outBtn) outBtn.addEventListener('click', () => { zoomMultiplier = Math.max(0.75, Number((zoomMultiplier - 0.25).toFixed(2))); applyResponsiveA4Scale(); });

  bindInvoicePreviewEvents(container, invoice, businessProfile, summary, iframe);
}

function bindInvoicePreviewEvents(container, invoice, businessProfile, summary, invoiceIframe = null) {
  const goBackTarget = () => {
    if (typeof invoiceResizeCleanup === 'function') {
      invoiceResizeCleanup();
      invoiceResizeCleanup = null;
    }
    Router.navigate('payments');
  };
  container.querySelector('#inv-preview-back-btn').addEventListener('click', goBackTarget);
  container.querySelector('#back-to-payments-link').addEventListener('click', goBackTarget);

  // Action 1: Download as PDF
  const pdfBtn = container.querySelector('#download-invoice-pdf-btn');
  if (pdfBtn) {
    pdfBtn.addEventListener('click', async () => {
      if (!AppState.isInvoiceComplete(invoice)) {
        showToast('Invoice PDF is only available once payment is fully completed.', 'warning');
        return;
      }
      pdfBtn.disabled = true;
      const origHtml = pdfBtn.innerHTML;
      pdfBtn.innerHTML = '<span>Preparing PDF...</span>';
      try {
        const pdfBlob = await generateOfficialInvoiceA4PdfBlob(invoice, businessProfile, summary, {}, invoiceIframe);
        const url = URL.createObjectURL(pdfBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `AutomasterTech-${invoice.id}-A4.pdf`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        setTimeout(() => URL.revokeObjectURL(url), 5000);
        showToast('A4 Invoice PDF downloaded.');
      } catch (err) {
        showToast('Could not generate PDF. Try Print instead.', 'danger');
      } finally {
        pdfBtn.disabled = false;
        pdfBtn.innerHTML = origHtml;
      }
    });
  }

  // Action 2: Download as JPEG
  const jpegBtn = container.querySelector('#download-invoice-jpeg-btn');
  if (jpegBtn) {
    jpegBtn.addEventListener('click', async () => {
      if (!AppState.isInvoiceComplete(invoice)) {
        showToast('Invoice JPEG is only available once payment is fully completed.', 'warning');
        return;
      }
      jpegBtn.disabled = true;
      const origHtml = jpegBtn.innerHTML;
      jpegBtn.innerHTML = '<span>Preparing JPEG...</span>';
      try {
        const { dataUrl } = await generateOfficialInvoiceJpeg(invoice, businessProfile, summary, {}, invoiceIframe);
        const link = document.createElement('a');
        link.href = dataUrl;
        link.download = `AutomasterTech-${invoice.id}.jpg`;
        document.body.appendChild(link);
        link.click();
        link.remove();
        showToast('A4 Invoice JPEG downloaded.');
      } catch (err) {
        showToast('Could not generate JPEG image.', 'danger');
      } finally {
        jpegBtn.disabled = false;
        jpegBtn.innerHTML = origHtml;
      }
    });
  }

  // Action 3: Print
  const printBtn = container.querySelector('#print-invoice-btn');
  if (printBtn) {
    printBtn.addEventListener('click', () => {
      if (!AppState.isInvoiceComplete(invoice)) {
        showToast('Printing is only available once payment is fully completed.', 'warning');
        return;
      }
      if (invoiceIframe && invoiceIframe.contentWindow) {
        invoiceIframe.contentWindow.focus();
        invoiceIframe.contentWindow.print();
      } else {
        window.print();
      }
    });
  }
}


function renderPaymentsPage(container) {
  const { invoices } = AppState.data;
  const activeStatus = AppState.filters.paymentsStatus || 'All';
  const query = (AppState.filters.paymentsQuery || '').trim().toLowerCase();

  const enrichedInvoices = invoices.map((inv) => ({
    invoice: inv,
    summary: calculateInvoiceSummary(inv)
  }));

  ensureRevenueRolloverWatcher();
  const revenueMetrics = computeRevenueMetrics(invoices, getLocalTodayIso());

  const filteredInvoices = enrichedInvoices.filter(({ invoice, summary }) => {
    const matchesStatus = activeStatus === 'All' || summary.status === activeStatus;
    const matchesQuery =
      !query ||
      invoice.id.toLowerCase().includes(query) ||
      invoice.customerName.toLowerCase().includes(query) ||
      invoice.vehicleNumber.toLowerCase().includes(query) ||
      invoice.vehicleModel.toLowerCase().includes(query) ||
      (invoice.jobId && invoice.jobId.toLowerCase().includes(query));
    return matchesStatus && matchesQuery;
  });

  container.innerHTML = `
    <div class="page-container">
      ${renderTopHeader({
        eyebrow: null,
        title: 'Bills & Payments',
        subtitle: 'Track collections, pending balances & completed invoices'
      })}

      <div class="dashboard-row-3 gf-summary-cards-row" role="region" aria-label="Revenue summary cards">
        <div class="dashboard-stat-card white-summary-card" id="pay-card-today-revenue">
          <span class="dashboard-stat-icon summary-icon-badge blue">${ICONS.cash}</span>
          <span class="dashboard-stat-label summary-metric-label">Today's Revenue</span>
          <span class="dashboard-stat-value summary-metric-value gf-revenue-value" id="pay-metric-today-revenue">${formatCurrency(revenueMetrics.todayRevenue)}</span>
        </div>

        <div class="dashboard-stat-card white-summary-card" id="pay-card-monthly-revenue">
          <span class="dashboard-stat-icon summary-icon-badge orange">${ICONS.calendar}</span>
          <span class="dashboard-stat-label summary-metric-label">Monthly Revenue</span>
          <span class="dashboard-stat-value summary-metric-value gf-revenue-value" id="pay-metric-monthly-revenue">${formatCurrency(revenueMetrics.monthlyRevenue)}</span>
        </div>

        <div class="dashboard-stat-card white-summary-card" id="pay-card-total-revenue">
          <span class="dashboard-stat-icon summary-icon-badge green">${ICONS.wallet}</span>
          <span class="dashboard-stat-label summary-metric-label">Total Revenue</span>
          <span class="dashboard-stat-value summary-metric-value gf-revenue-value" id="pay-metric-total-revenue">${formatCurrency(revenueMetrics.totalRevenue)}</span>
        </div>
      </div>

      <button
        type="button"
        class="btn btn-primary btn-lg btn-block"
        id="payments-create-bill-btn"
        style="margin-bottom:16px;"
      >
        ${ICONS.plus}
        <span>Create New Bill</span>
      </button>

      <section>
        <div style="margin-bottom:10px;">
          <h2 class="section-title">Bills & Payment History</h2>
          <p class="page-subtitle">Completed bills unlock A4 Invoice Preview (PDF, JPEG &amp; Print)</p>
        </div>

        <div class="search-bar-wrap">
          <div class="search-input-box">
            ${ICONS.search}
            <input
              type="search"
              id="payments-search-input"
              class="search-input"
              placeholder="Search bill, customer or vehicle"
              value="${escapeHtml(AppState.filters.paymentsQuery)}"
              aria-label="Search bill, customer or vehicle"
            />
          </div>
          <button
            type="button"
            class="filter-btn ${activeStatus !== 'All' ? 'active' : ''}"
            id="payments-filter-btn"
            aria-label="Filter bills by payment status"
          >
            ${ICONS.filter}
          </button>
        </div>

        <div class="filter-pills-row">
          <div class="filter-pills" role="tablist" aria-label="Bill payment status filters">
            ${['All', 'Unpaid', 'Partially Paid', 'Paid']
              .map(
                (st) => `
              <button
                type="button"
                class="filter-pill ${activeStatus === st ? 'active' : ''}"
                data-payment-filter="${st}"
              >
                ${st}
              </button>
            `
              )
              .join('')}
          </div>
        </div>

        ${
          filteredInvoices.length === 0
            ? `
          <div class="card empty-state">
            <p style="font-weight:700; color:var(--color-text); margin-bottom:4px;">No bills match your filter</p>
            <p style="font-size:var(--text-xs); margin-bottom:14px;">Try switching the payment filter or clearing your search query.</p>
            <button type="button" class="btn btn-soft-blue" id="reset-payments-filter-btn">Show All Bills</button>
          </div>
        `
            : `
          <div class="cards-grid-responsive">
            ${filteredInvoices.map(({ invoice, summary }) => renderInvoiceCard(invoice, summary)).join('')}
          </div>
        `
        }
      </section>
    </div>
  `;

  bindPaymentsEvents(container);
}

function renderInvoiceCard(invoice, summary) {
  const isComplete = summary.balance === 0 && summary.total > 0;
  const balanceColorClass =
    summary.status === 'Paid'
      ? 'text-success'
      : summary.status === 'Partially Paid'
      ? 'text-warning'
      : 'text-danger';

  return `
    <article
      class="card card-interactive invoice-card-layout"
      data-invoice-card="${escapeHtml(invoice.id)}"
      data-invoice-complete="${isComplete ? 'true' : 'false'}"
      role="button"
      tabindex="0"
      aria-label="${isComplete ? 'Open invoice preview' : 'Record remaining payment'} for ${escapeHtml(invoice.id)}"
    >
      <div class="invoice-card-top">
        <div style="min-width:0; flex:1;">
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
            <span class="job-id-pill">${escapeHtml(invoice.id)}</span>
            ${invoice.jobId ? `<span class="job-id-pill" style="background:#f1f5f9; color:#334155;">${escapeHtml(invoice.jobId)}</span>` : ''}
            <span style="font-size:11.5px; color:var(--color-muted); display:inline-flex; align-items:center; gap:4px;">
              ${ICONS.calendar} ${escapeHtml(invoice.date)}
            </span>
          </div>
          <div style="font-weight:800; font-size:1rem; color:var(--color-text); margin-top:6px;">
            ${escapeHtml(invoice.customerName)}
          </div>
          <div style="display:flex; align-items:center; gap:6px; font-size:var(--text-xs); color:var(--color-text-secondary); margin-top:2px;">
            ${getVehicleIcon(invoice.vehicleType)}
            <span>${escapeHtml(invoice.vehicleNumber)} · ${escapeHtml(invoice.vehicleModel)}</span>
          </div>
        </div>
        ${renderStatusBadge(summary.status)}
      </div>

      <div class="invoice-card-amounts">
        <div>
          <div style="font-size:11px; color:var(--color-muted);">Bill Total</div>
          <div style="font-size:0.95rem; font-weight:800; color:var(--color-text); margin-top:1px;">
            ${formatCurrency(summary.total)}
          </div>
        </div>
        <div style="border-left:1px solid var(--color-border); padding-left:8px;">
          <div style="font-size:11px; color:var(--color-muted);">Received</div>
          <div style="font-size:0.95rem; font-weight:800; color:var(--color-success); margin-top:1px;">
            ${formatCurrency(summary.paid)}
          </div>
        </div>
        <div style="border-left:1px solid var(--color-border); padding-left:8px;">
          <div style="font-size:11px; color:var(--color-muted);">Pending</div>
          <div class="${balanceColorClass}" style="font-size:0.95rem; font-weight:800; margin-top:1px;">
            ${formatCurrency(summary.balance)}
          </div>
        </div>
      </div>

      <div class="invoice-card-footer" style="flex-direction:column; align-items:stretch; gap:8px;">
        ${
          !isComplete
            ? `<div class="inv-locked-notice">Payment Pending — Complete payment to unlock Invoice</div>`
            : ''
        }
        <div style="display:flex; gap:8px; width:100%; flex-wrap:wrap;">
          <button
            type="button"
            class="btn-outline-compact"
            style="flex:1;"
            data-edit-bill="${escapeHtml(invoice.id)}"
          >
            <span>Edit Bill</span>
          </button>
          ${
            isComplete
              ? `<button
                  type="button"
                  class="btn-primary-compact"
                  style="flex:1;"
                  data-preview-pdf="${escapeHtml(invoice.id)}"
                >
                  ${ICONS.fileText}
                  <span>View Invoice</span>
                </button>`
              : `<button
                  type="button"
                  class="btn-primary-compact"
                  style="flex:1;"
                  data-record-pay="${escapeHtml(invoice.id)}"
                >
                  <span>+ Record Payment</span>
                </button>`
          }
        </div>
      </div>
    </article>
  `;
}

function bindPaymentsEvents(container) {
  const createBillBtn = container.querySelector('#payments-create-bill-btn');
  if (createBillBtn) {
    createBillBtn.addEventListener('click', () => Router.navigate('create-bill'));
  }

  const searchInput = container.querySelector('#payments-search-input');
  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      AppState.filters.paymentsQuery = e.target.value;
      renderPaymentsPage(container);
      const refocused = container.querySelector('#payments-search-input');
      if (refocused) {
        refocused.focus();
        refocused.setSelectionRange(refocused.value.length, refocused.value.length);
      }
    });
  }

  container.querySelectorAll('[data-payment-filter]').forEach((pill) => {
    pill.addEventListener('click', () => {
      AppState.filters.paymentsStatus = pill.getAttribute('data-payment-filter') || 'All';
      renderPaymentsPage(container);
    });
  });

  const resetBtn = container.querySelector('#reset-payments-filter-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      AppState.filters.paymentsStatus = 'All';
      AppState.filters.paymentsQuery = '';
      renderPaymentsPage(container);
    });
  }

  const filterBtn = container.querySelector('#payments-filter-btn');
  if (filterBtn) {
    filterBtn.addEventListener('click', () => {
      Modal.open({
        title: 'Filter Bills by Payment Status',
        bodyHtml: `
          <div style="display:flex; flex-direction:column; gap:8px;">
            ${['All', 'Unpaid', 'Partially Paid', 'Paid']
              .map(
                (st) => `
              <button type="button" class="btn ${AppState.filters.paymentsStatus === st ? 'btn-primary' : 'btn-outline'} btn-block" data-modal-pay-filter="${st}">
                ${st} Bills
              </button>
            `
              )
              .join('')}
          </div>
        `,
        onMount(modalEl) {
          modalEl.querySelectorAll('[data-modal-pay-filter]').forEach((b) => {
            b.addEventListener('click', () => {
              AppState.filters.paymentsStatus = b.getAttribute('data-modal-pay-filter');
              Modal.close();
              renderPaymentsPage(container);
            });
          });
        }
      });
    });
  }

  container.querySelectorAll('[data-edit-bill]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const invoiceId = btn.getAttribute('data-edit-bill');
      Router.navigate('create-bill', { editInvoiceId: invoiceId, returnTo: 'payments' });
    });
  });

  container.querySelectorAll('[data-preview-pdf]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const invoiceId = btn.getAttribute('data-preview-pdf');
      Router.navigate('invoice-preview', { invoiceId });
    });
  });

  container.querySelectorAll('[data-record-pay]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const invoiceId = btn.getAttribute('data-record-pay');
      openRecordPaymentModal(invoiceId, () => {
        renderPaymentsPage(container);
      });
    });
  });

  // Clicking an invoice card: opens Invoice Preview ONLY if fully paid; otherwise opens Record Payment modal
  container.querySelectorAll('[data-invoice-card]').forEach((card) => {
    const handleCardOpen = () => {
      const invoiceId = card.getAttribute('data-invoice-card');
      if (AppState.isInvoiceComplete(invoiceId)) {
        Router.navigate('invoice-preview', { invoiceId });
      } else {
        openRecordPaymentModal(invoiceId, () => {
          renderPaymentsPage(container);
        });
      }
    };
    card.addEventListener('click', handleCardOpen);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        handleCardOpen();
      }
    });
  });
}


function renderBusinessProfilePage(container) {
  const bp = AppState.data.businessProfile;

  container.innerHTML = `
    <div class="page-container">
      <header class="subpage-header">
        <div class="subpage-header-left">
          <button
            type="button"
            class="back-btn"
            id="bp-back-btn"
            aria-label="Back to Dashboard"
          >
            ${ICONS.chevronLeft}
          </button>
          <div>
            <h1 class="page-title">Business Configuration</h1>
            <p class="page-subtitle">Automaster Tech Kolhapur · Workshop &amp; Invoice Profile</p>
          </div>
        </div>
      </header>

      <form id="business-profile-form" novalidate>
        <div class="settings-section-label">BUSINESS INFORMATION</div>
        <section class="card">
          <div style="display:flex; align-items:center; justify-content:space-between; gap:12px; padding-bottom:12px; border-bottom:1px solid var(--color-border-subtle); margin-bottom:12px;">
            <div style="display:flex; align-items:center; gap:12px; flex:1; min-width:0;">
              <span class="settings-icon-box blue" style="width:48px; height:48px; border-radius:14px;">
                ${ICONS.storefront}
              </span>
              <div style="flex:1; min-width:0;">
                <label class="form-label" for="bp-garage-name" style="color:var(--color-muted); margin-bottom:2px;">Business Name</label>
                <input
                  type="text"
                  id="bp-garage-name"
                  class="form-input"
                  style="padding:4px 8px; font-weight:800; font-size:var(--text-base);"
                  value="${escapeHtml(bp.garageName)}"
                  required
                />
              </div>
            </div>
            <button type="button" class="icon-btn-sm" data-focus-input="bp-garage-name" aria-label="Edit Business Name">
              ${ICONS.edit}
            </button>
          </div>

          <div class="form-row-2" style="padding-bottom:12px; border-bottom:1px solid var(--color-border-subtle); margin-bottom:12px;">
            <div>
              <label class="form-label" for="bp-owner-name" style="color:var(--color-muted); display:flex; align-items:center; gap:5px;">
                ${ICONS.user} <span>Primary Owner</span>
              </label>
              <input
                type="text"
                id="bp-owner-name"
                class="form-input"
                style="padding:6px 8px; font-weight:700;"
                value="${escapeHtml(bp.ownerName)}"
                required
              />
            </div>

            <div>
              <label class="form-label" for="bp-phone" style="color:var(--color-muted); display:flex; align-items:center; gap:5px;">
                ${ICONS.phone} <span>Phone Contact</span>
              </label>
              <input
                type="tel"
                id="bp-phone"
                class="form-input"
                style="padding:6px 8px; font-weight:700;"
                value="${escapeHtml(bp.phone)}"
                required
              />
            </div>
          </div>

          <div class="form-row-2" style="padding-bottom:12px; border-bottom:1px solid var(--color-border-subtle); margin-bottom:12px;">
            <div>
              <label class="form-label" for="bp-email" style="color:var(--color-muted); display:flex; align-items:center; gap:6px;">
                ${ICONS.mail} <span>Business Email (Optional)</span>
              </label>
              <input
                type="email"
                id="bp-email"
                class="form-input"
                style="padding:6px 8px; font-weight:600;"
                placeholder="Not configured"
                value="${escapeHtml(bp.email || '')}"
              />
            </div>

            <div>
              <label class="form-label" for="bp-upi-id" style="color:var(--color-muted); display:flex; align-items:center; gap:6px;">
                ${ICONS.wallet} <span>UPI ID (Optional)</span>
              </label>
              <input
                type="text"
                id="bp-upi-id"
                class="form-input"
                style="padding:6px 8px; font-weight:600;"
                placeholder="Not configured"
                value="${escapeHtml(bp.upiId || '')}"
              />
            </div>
          </div>

          <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; padding-bottom:12px; border-bottom:1px solid var(--color-border-subtle); margin-bottom:12px;">
            <div style="flex:1; min-width:0;">
              <label class="form-label" for="bp-address" style="color:var(--color-muted); display:flex; align-items:center; gap:6px;">
                ${ICONS.mapPin} <span>Workshop Address</span>
              </label>
              <input
                type="text"
                id="bp-address"
                class="form-input"
                style="padding:6px 8px; font-weight:700;"
                value="${escapeHtml(bp.address)}"
                required
              />
            </div>
            <button type="button" class="icon-btn-sm" data-focus-input="bp-address" aria-label="Edit Address">
              ${ICONS.edit}
            </button>
          </div>

          <div class="form-row-2">
            <div>
              <label class="form-label" for="bp-pincode" style="color:var(--color-muted); display:flex; align-items:center; gap:6px;">
                ${ICONS.gridHash} <span>PIN Code</span>
              </label>
              <input
                type="text"
                id="bp-pincode"
                class="form-input"
                style="padding:6px 8px; font-weight:700;"
                maxlength="6"
                value="${escapeHtml(bp.pinCode || '416122')}"
              />
            </div>

            <div>
              <label class="form-label" for="bp-reserve-amount" style="color:var(--color-muted); display:flex; align-items:center; gap:6px;">
                ${ICONS.cash} <span>Default Reserve / Car Amount (₹)</span>
              </label>
              <input
                type="number"
                id="bp-reserve-amount"
                class="form-input"
                style="padding:6px 8px; font-weight:700;"
                min="0"
                step="50"
                value="${escapeHtml(String(bp.defaultReserveAmount ?? 1000))}"
              />
            </div>
          </div>
        </section>

        <div class="settings-section-label">WORKSHOP SPECIFICATIONS &amp; OPERATING DETAILS</div>
        <section class="card">
          <div class="bp-spec-grid" style="margin-bottom:12px;">
            <div class="bp-spec-tile">
              <div class="bp-spec-label">Access Model</div>
              <div class="bp-spec-value">${escapeHtml(bp.accessModel || 'Dual Partner — Two Owners')}</div>
            </div>
            <div class="bp-spec-tile">
              <div class="bp-spec-label">Workshop Area</div>
              <div class="bp-spec-value">${escapeHtml(bp.workshopArea || '30 × 26 ft')}</div>
            </div>
            <div class="bp-spec-tile" style="grid-column: 1 / -1;">
              <div class="bp-spec-label">Diagnostic Setup</div>
              <div class="bp-spec-value">${escapeHtml(bp.diagnosticSetup || 'ODIS — Dual Laptop Setup (Old and New Versions)')}</div>
            </div>
          </div>

          <div style="display:grid; grid-template-columns:repeat(3, minmax(0, 1fr)); gap:8px; text-align:center;">
            <div style="border-right:1px solid var(--color-border-subtle); padding-right:6px;">
              <span style="color:var(--color-primary); display:inline-flex; margin-bottom:4px;">${ICONS.car}</span>
              <div style="font-size:11px; color:var(--color-muted); margin-bottom:4px;">Specialisation</div>
              <input
                type="text"
                id="bp-type"
                class="form-input"
                style="padding:4px; font-size:11px; font-weight:800; text-align:center;"
                value="${escapeHtml(bp.businessType)}"
              />
            </div>

            <div style="border-right:1px solid var(--color-border-subtle); padding-right:6px;">
              <span style="color:var(--color-primary); display:inline-flex; margin-bottom:4px;">${ICONS.clock}</span>
              <div style="font-size:11px; color:var(--color-muted); margin-bottom:4px;">Working Hours</div>
              <input
                type="text"
                id="bp-hours"
                class="form-input"
                style="padding:4px; font-size:11px; font-weight:800; text-align:center;"
                value="${escapeHtml(bp.businessHours)}"
              />
            </div>

            <div>
              <span style="color:var(--color-primary); display:inline-flex; margin-bottom:4px;">${ICONS.calendar}</span>
              <div style="font-size:11px; color:var(--color-muted); margin-bottom:4px;">Working Days</div>
              <input
                type="text"
                id="bp-days"
                class="form-input"
                style="padding:4px; font-size:11px; font-weight:800; text-align:center;"
                value="${escapeHtml(bp.workingDays)}"
              />
            </div>
          </div>
          <p style="font-size:11px; color:var(--color-muted); margin-top:10px; text-align:center;">
            Thursday schedule is intentionally unconfigured until verified.
          </p>
        </section>

        <div class="settings-section-label">BUSINESS BRANDING</div>
        <section class="card">
          <div style="display:grid; grid-template-columns:1fr 1.3fr; align-items:center; gap:12px;">
            <div style="display:flex; align-items:center; gap:10px; border-right:1px solid var(--color-border-subtle); padding-right:10px;">
              <label
                for="bp-logo-upload"
                style="position:relative; width:56px; height:56px; border-radius:50%; background:#e8f1ff; color:#1e3a8a; display:flex; align-items:center; justify-content:center; cursor:pointer; flex-shrink:0; border:1px solid #dbeafe;"
                title="Upload Business Logo"
              >
                ${
                  bp.logoDataUrl
                    ? `<img src="${bp.logoDataUrl}" alt="Business Logo" style="width:100%; height:100%; object-fit:cover; border-radius:50%;" />`
                    : ICONS.storefront
                }
                <span
                  style="position:absolute; bottom:-2px; right:-2px; width:22px; height:22px; border-radius:50%; background:var(--color-surface); border:1px solid var(--color-border); color:var(--color-primary); display:inline-flex; align-items:center; justify-content:center;"
                >
                  ${ICONS.camera}
                </span>
                <input type="file" id="bp-logo-upload" accept="image/*" style="display:none;" />
              </label>
              <div>
                <div style="font-size:var(--text-xs); font-weight:700; color:var(--color-text-secondary);">Business Logo</div>
                <div style="font-size:10px; color:var(--color-muted);">Appears on A4 invoices</div>
                ${
                  bp.logoDataUrl
                    ? `<button type="button" id="bp-remove-logo-btn" style="font-size:10.5px; font-weight:700; color:#dc2626; margin-top:3px;">Remove Logo</button>`
                    : ''
                }
              </div>
            </div>

            <div style="display:flex; align-items:center; justify-content:space-between; gap:8px;">
              <div style="flex:1; min-width:0;">
                <label class="form-label" for="bp-display-name" style="color:var(--color-muted); margin-bottom:2px;">
                  Invoice Display Name
                </label>
                <input
                  type="text"
                  id="bp-display-name"
                  class="form-input"
                  style="padding:5px 8px; font-weight:800;"
                  value="${escapeHtml(bp.displayName || bp.garageName)}"
                  required
                />
              </div>
              <button type="button" class="icon-btn-sm" data-focus-input="bp-display-name" aria-label="Edit Display Name">
                ${ICONS.edit}
              </button>
            </div>
          </div>
        </section>

        <button
          type="submit"
          class="btn btn-primary btn-lg btn-block"
          style="margin-bottom:10px;"
        >
          ${ICONS.checkCircle}
          <span>Save Business Configuration</span>
        </button>

        <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; margin-top:8px;">
          <p style="font-size:var(--text-xs); color:var(--color-muted);">
            Business information is populated automatically on completed invoices.
          </p>
          <button
            type="button"
            id="bp-reset-demo-btn"
            style="font-size:11.5px; font-weight:700; color:var(--color-primary); white-space:nowrap;"
          >
            Reset Demo Data
          </button>
        </div>
      </form>
    </div>
  `;

  bindBusinessProfileEvents(container);
}

function bindBusinessProfileEvents(container) {
  container.querySelector('#bp-back-btn').addEventListener('click', () => {
    Router.navigate('dashboard');
  });

  container.querySelectorAll('[data-focus-input]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('data-focus-input');
      const inp = container.querySelector(`#${targetId}`);
      if (inp) {
        inp.focus();
        inp.select();
      }
    });
  });

  const logoInput = container.querySelector('#bp-logo-upload');
  if (logoInput) {
    logoInput.addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        AppState.updateBusinessProfile({ logoDataUrl: reader.result });
        showToast('Business logo updated.');
        renderBusinessProfilePage(container);
      };
      reader.readAsDataURL(file);
    });
  }

  const removeLogoBtn = container.querySelector('#bp-remove-logo-btn');
  if (removeLogoBtn) {
    removeLogoBtn.addEventListener('click', () => {
      AppState.updateBusinessProfile({ logoDataUrl: '' });
      showToast('Business logo removed.');
      renderBusinessProfilePage(container);
    });
  }

  const resetDemoBtn = container.querySelector('#bp-reset-demo-btn');
  if (resetDemoBtn) {
    resetDemoBtn.addEventListener('click', () => {
      AppState.resetDemoData();
      showToast('Demo data reset to Automaster Tech Kolhapur defaults.');
      renderBusinessProfilePage(container);
    });
  }

  container.querySelector('#business-profile-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const garageName = container.querySelector('#bp-garage-name').value.trim();
    const ownerName = container.querySelector('#bp-owner-name').value.trim();
    const phone = container.querySelector('#bp-phone').value.trim();
    const email = container.querySelector('#bp-email').value.trim();
    const upiId = container.querySelector('#bp-upi-id').value.trim();
    const address = container.querySelector('#bp-address').value.trim();
    const pinCode = container.querySelector('#bp-pincode').value.trim();
    const businessType = container.querySelector('#bp-type').value.trim();
    const businessHours = container.querySelector('#bp-hours').value.trim();
    const workingDays = container.querySelector('#bp-days').value.trim();
    const displayName = container.querySelector('#bp-display-name').value.trim();
    const defaultReserveAmount = Math.max(0, Number(container.querySelector('#bp-reserve-amount').value) || 0);

    if (!garageName || !phone || !address) {
      showToast('Business name, phone number, and address are required.', 'danger');
      return;
    }

    AppState.updateBusinessProfile({
      garageName,
      ownerName,
      phone,
      email,
      upiId,
      address,
      pinCode,
      businessType,
      businessHours,
      workingDays,
      defaultReserveAmount,
      displayName: displayName || garageName
    });

    showToast('Business configuration saved.');
  });
}


/* ==========================================================================
   Shell Mounting, Route Registration & Direct Boot into Admin Dashboard
   ========================================================================== */
const appRoot = document.getElementById('app');

function mountShell(pageRenderFn, params) {
  const shouldAnimateSheet = Boolean(AppState._animateIndependentSheet);
  AppState._animateIndependentSheet = false;

  const existingOutlet = document.getElementById('screen-outlet');
  const existingBottomNav = appRoot.querySelector('.bottom-nav');

  if (existingOutlet && existingBottomNav && appRoot.className === 'app-shell') {
    const activeTab = getActiveTabKey(AppState.currentRoute);
    const navIcons = {
      dashboard: { icon: ICONS.home, activeIcon: ICONS.homeActive },
      services: { icon: ICONS.wrench, activeIcon: ICONS.wrenchActive },
      customers: { icon: ICONS.users, activeIcon: ICONS.usersActive },
      payments: { icon: ICONS.wallet, activeIcon: ICONS.walletActive }
    };
    existingBottomNav.querySelectorAll('[data-nav]').forEach((btn) => {
      const target = btn.getAttribute('data-nav');
      const isAct = target === activeTab;
      btn.classList.toggle('active', isAct);
      if (isAct) btn.setAttribute('aria-current', 'page');
      else btn.removeAttribute('aria-current');
      const pill = btn.querySelector('.bottom-nav-icon-pill');
      if (pill && navIcons[target]) {
        pill.innerHTML = isAct ? navIcons[target].activeIcon : navIcons[target].icon;
      }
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

// Register all 13 Admin Portal routes
Router.register('dashboard', (params) => mountShell(renderDashboardPage, params));
Router.register('services', (params) => mountShell(renderServicesPage, params));
Router.register('new-service', (params) => mountShell(renderNewServiceVisitPage, params));
Router.register('customers', (params) => mountShell(renderCustomersPage, params));
Router.register('add-customer', (params) => mountShell(renderAddCustomerPage, params));
Router.register('customer-profile', (params) => mountShell(renderCustomerProfilePage, params));
Router.register('staff-list', (params) => mountShell(renderStaffListPage, params));
Router.register('add-staff', (params) => mountShell(renderAddStaffPage, params));
Router.register('staff-profile', (params) => mountShell(renderStaffProfilePage, params));
Router.register('payments', (params) => mountShell(renderPaymentsPage, params));
Router.register('create-bill', (params) => mountShell(renderCreateBillPage, params));
Router.register('invoice-preview', (params) => mountShell(renderInvoicePreviewPage, params));
Router.register('business-profile', (params) => mountShell(renderBusinessProfilePage, params));

// Global event delegation for navigation & top-header Calendar widget
document.addEventListener('click', (e) => {
  const navBtn = e.target.closest('[data-nav]');
  if (navBtn) {
    const route = navBtn.getAttribute('data-nav');
    if (route) {
      Router.navigate(route);
      return;
    }
  }

  const calBtn = e.target.closest('[data-action="open-calendar-modal"]');
  if (calBtn) {
    openDashboardCalendarModal();
  }
});

// Direct launch into Admin Dashboard (No Login, No Auth, No Splash)
function bootAdminPortal() {
  Router.navigate('dashboard');
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootAdminPortal);
} else {
  bootAdminPortal();
}
