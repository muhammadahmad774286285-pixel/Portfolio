// Muhammad Ahmad Portfolio — Interactive Logic & Project Demos

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initIcons();
  initTypedRole();
  initAOS();
  initNavigation();
  initScrollProgress();
  initProjectFilters();
  initCopyButtons();
  initContactForm();
  initDemoModal();

  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
});

function initIcons() {
  if (window.lucide && typeof window.lucide.createIcons === 'function') {
    window.lucide.createIcons();
  }
}

/* ---------------- Theme (Light / Dark) ---------------- */
function initTheme() {
  const html = document.documentElement;
  const saved = localStorage.getItem('ma-theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  if (saved === 'dark' || (!saved && prefersDark)) {
    html.classList.add('dark');
  }

  const toggleBtn = document.getElementById('theme-toggle');
  if (!toggleBtn) return;

  toggleBtn.addEventListener('click', () => {
    const isDark = html.classList.toggle('dark');
    localStorage.setItem('ma-theme', isDark ? 'dark' : 'light');
  });
}

/* ---------------- Typed.js Role Effect ---------------- */
function initTypedRole() {
  const target = document.getElementById('typed-role');
  if (!target || typeof window.Typed !== 'function') return;

  target.textContent = '';
  new window.Typed('#typed-role', {
    strings: [
      'Software Engineering Student',
      'Python Developer',
      'OOP &amp; Data Structures Enthusiast',
      'Academic Project Lead @ IUB'
    ],
    typeSpeed: 48,
    backSpeed: 28,
    backDelay: 1800,
    loop: true,
    smartBackspace: true
  });
}

/* ---------------- AOS Scroll Animations ---------------- */
function initAOS() {
  if (window.AOS && typeof window.AOS.init === 'function') {
    document.documentElement.classList.add('aos-ready');
    window.AOS.init({
      duration: 650,
      once: true,
      offset: 60,
      easing: 'ease-out-cubic'
    });
  }
}

/* ---------------- Navigation & Scroll Spy ---------------- */
function initNavigation() {
  const mobileBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener('click', () => {
      const isHidden = mobileMenu.classList.toggle('hidden');
      mobileBtn.setAttribute('aria-expanded', String(!isHidden));
    });

    mobileMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        mobileBtn.setAttribute('aria-expanded', 'false');
      });
    });
  }

  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const updateActiveLink = () => {
    const scrollPos = window.scrollY + 120;
    sections.forEach((sec) => {
      const top = sec.offsetTop;
      const height = sec.offsetHeight;
      const id = sec.getAttribute('id');
      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  };

  window.addEventListener('scroll', updateActiveLink, { passive: true });
  updateActiveLink();
}

/* ---------------- Scroll Progress Bar ---------------- */
function initScrollProgress() {
  const bar = document.getElementById('scroll-progress');
  if (!bar) return;

  window.addEventListener('scroll', () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    bar.style.width = `${pct}%`;
  }, { passive: true });
}

/* ---------------- Project Category Filter ---------------- */
function initProjectFilters() {
  const buttons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('.project-card');

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;

      buttons.forEach((b) => {
        b.classList.remove('active', 'bg-brand-600', 'text-white');
        b.classList.add('bg-white', 'dark:bg-slate-900', 'border', 'border-slate-200', 'dark:border-slate-700', 'text-slate-700', 'dark:text-slate-300');
      });

      btn.classList.add('active', 'bg-brand-600', 'text-white');
      btn.classList.remove('bg-white', 'dark:bg-slate-900', 'border', 'border-slate-200', 'dark:border-slate-700', 'text-slate-700', 'dark:text-slate-300');

      cards.forEach((card) => {
        const categories = (card.dataset.category || '').split(' ');
        const match = filter === 'all' || categories.includes(filter);
        card.classList.toggle('hidden', !match);
      });
    });
  });
}

/* ---------------- Copy to Clipboard & Toasts ---------------- */
function showToast(message, type = 'success') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  const bg = type === 'error'
    ? 'bg-rose-600 text-white'
    : 'bg-slate-900 dark:bg-brand-600 text-white';

  toast.className = `toast-item pointer-events-auto px-4 py-3 rounded-xl shadow-lg text-xs sm:text-sm font-medium flex items-center gap-2 ${bg}`;
  toast.textContent = message;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transition = 'opacity 0.25s ease';
    setTimeout(() => toast.remove(), 260);
  }, 2800);
}

function initCopyButtons() {
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = btn.dataset.copy;
      if (!text) return;
      try {
        await navigator.clipboard.writeText(text);
        showToast(`Copied "${text}" to clipboard`);
      } catch {
        showToast('Clipboard access unavailable — please copy manually.', 'error');
      }
    });
  });
}

/* ---------------- Contact Form ---------------- */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.name.value.trim();
    const email = form.email.value.trim();
    const subject = form.subject.value.trim();
    const message = form.message.value.trim();

    if (!name || !email || !subject || !message) {
      showToast('Please complete all fields before sending.', 'error');
      return;
    }

    const body = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
    const mailtoUrl = `mailto:muhammad.ahmad774286285@gmail.com?subject=${encodeURIComponent(subject)}&body=${body}`;
    window.location.href = mailtoUrl;
    showToast('Opening your email client to send message...');
    form.reset();
  });
}

/* ---------------- Interactive Project Demos Modal ---------------- */
function initDemoModal() {
  const modal = document.getElementById('demo-modal');
  const titleEl = document.getElementById('demo-modal-title');
  const badgeEl = document.getElementById('demo-modal-badge');
  const bodyEl = document.getElementById('demo-modal-body');
  const closeBtn = document.getElementById('close-demo-modal');

  if (!modal || !bodyEl) return;

  const openModal = (demoKey) => {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    document.body.style.overflow = 'hidden';

    if (demoKey === 'student-system') {
      badgeEl.textContent = 'Python / File I/O Simulator';
      titleEl.textContent = 'Student Record & Management System';
      renderStudentSystemDemo(bodyEl);
    } else if (demoKey === 'algo-suite') {
      badgeEl.textContent = 'Python / Data Structures & Big-O';
      titleEl.textContent = 'Algorithmic Problem Solver Suite';
      renderAlgoVisualizerDemo(bodyEl);
    } else if (demoKey === 'web-portal') {
      badgeEl.textContent = 'HTML5 / CSS3 Responsive Layout';
      titleEl.textContent = 'Basic Web Portal Prototype';
      renderWebPortalDemo(bodyEl);
    }

    initIcons();
  };

  const closeModal = () => {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
    bodyEl.innerHTML = '';
  };

  document.querySelectorAll('.open-demo-btn').forEach((btn) => {
    btn.addEventListener('click', () => openModal(btn.dataset.demo));
  });

  closeBtn?.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) closeModal();
  });
}

/* Demo 1: Student Record CRUD Simulator */
function renderStudentSystemDemo(container) {
  const storageKey = 'ma_student_records_v1';
  const defaultRecords = [
    { id: 'BSSE-01', name: 'Muhammad Ahmad', semester: '3rd', gpa: '3.82' },
    { id: 'BSSE-02', name: 'Ayesha Khan', semester: '3rd', gpa: '3.75' },
    { id: 'BSSE-03', name: 'Usman Tariq', semester: '3rd', gpa: '3.60' }
  ];

  const loadRecords = () => {
    try {
      const raw = localStorage.getItem(storageKey);
      return raw ? JSON.parse(raw) : [...defaultRecords];
    } catch {
      return [...defaultRecords];
    }
  };

  let records = loadRecords();
  const saveRecords = () => localStorage.setItem(storageKey, JSON.stringify(records));

  container.innerHTML = `
    <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mb-4">
      Interactive browser simulation of the Python CLI CRUD architecture (persisted locally via storage).
    </p>
    <form id="demo-student-form" class="grid sm:grid-cols-4 gap-2 mb-4">
      <input id="stu-id" type="text" placeholder="ID (e.g. BSSE-04)" required class="px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-xs" />
      <input id="stu-name" type="text" placeholder="Full Name" required class="px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-xs" />
      <input id="stu-gpa" type="number" step="0.01" min="0" max="4" placeholder="GPA (0-4.0)" required class="px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-xs" />
      <button type="submit" class="px-3 py-2 rounded-lg bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold">Add Record</button>
    </form>
    <div class="flex items-center justify-between gap-2 mb-3">
      <input id="stu-search" type="search" placeholder="Search by ID or name..." class="w-full sm:w-64 px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-xs" />
      <button id="stu-reset" type="button" class="text-xs font-medium text-brand-600 dark:text-brand-400 hover:underline">Reset Sample Data</button>
    </div>
    <div class="overflow-x-auto rounded-xl border border-slate-200 dark:border-slate-800">
      <table class="w-full text-left text-xs">
        <thead class="bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-semibold">
          <tr>
            <th class="px-4 py-2.5">Student ID</th>
            <th class="px-4 py-2.5">Name</th>
            <th class="px-4 py-2.5">Semester</th>
            <th class="px-4 py-2.5">GPA</th>
            <th class="px-4 py-2.5 text-right">Action</th>
          </tr>
        </thead>
        <tbody id="stu-tbody" class="divide-y divide-slate-200 dark:divide-slate-800"></tbody>
      </table>
    </div>
  `;

  const tbody = container.querySelector('#stu-tbody');
  const searchInput = container.querySelector('#stu-search');

  const renderRows = () => {
    const query = searchInput.value.trim().toLowerCase();
    const filtered = records.filter(
      (r) => r.id.toLowerCase().includes(query) || r.name.toLowerCase().includes(query)
    );

    if (!filtered.length) {
      tbody.innerHTML = `<tr><td colspan="5" class="px-4 py-6 text-center text-slate-500">No matching student records found.</td></tr>`;
      return;
    }

    tbody.innerHTML = filtered.map((r) => `
      <tr class="hover:bg-slate-50 dark:hover:bg-slate-800/50">
        <td class="px-4 py-2.5 font-mono font-medium">${escapeHtml(r.id)}</td>
        <td class="px-4 py-2.5">${escapeHtml(r.name)}</td>
        <td class="px-4 py-2.5">${escapeHtml(r.semester)}</td>
        <td class="px-4 py-2.5 font-mono">${escapeHtml(r.gpa)}</td>
        <td class="px-4 py-2.5 text-right">
          <button type="button" data-del="${escapeHtml(r.id)}" class="text-rose-600 hover:underline font-medium">Delete</button>
        </td>
      </tr>
    `).join('');

    tbody.querySelectorAll('[data-del]').forEach((btn) => {
      btn.addEventListener('click', () => {
        records = records.filter((item) => item.id !== btn.dataset.del);
        saveRecords();
        renderRows();
      });
    });
  };

  container.querySelector('#demo-student-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const id = container.querySelector('#stu-id').value.trim();
    const name = container.querySelector('#stu-name').value.trim();
    const gpa = Number(container.querySelector('#stu-gpa').value).toFixed(2);
    if (!id || !name) return;

    const existingIdx = records.findIndex((r) => r.id.toLowerCase() === id.toLowerCase());
    if (existingIdx >= 0) {
      records[existingIdx] = { id, name, semester: '3rd', gpa };
    } else {
      records.push({ id, name, semester: '3rd', gpa });
    }
    saveRecords();
    e.target.reset();
    renderRows();
  });

  searchInput.addEventListener('input', renderRows);
  container.querySelector('#stu-reset').addEventListener('click', () => {
    records = [...defaultRecords];
    saveRecords();
    renderRows();
  });

  renderRows();
}

/* Demo 2: Sorting & Big-O Algorithm Visualizer */
function renderAlgoVisualizerDemo(container) {
  let array = [48, 19, 76, 32, 91, 14, 63, 27, 55, 40];
  let sorting = false;

  container.innerHTML = `
    <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mb-4">
      Compare sorting step counts and visualize algorithmic execution efficiency.
    </p>
    <div class="flex flex-wrap items-center gap-2 mb-4">
      <select id="algo-select" class="px-3 py-2 rounded-lg bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-700 text-xs font-medium">
        <option value="bubble">Bubble Sort — Time: O(n²) | Space: O(1)</option>
        <option value="selection">Selection Sort — Time: O(n²) | Space: O(1)</option>
      </select>
      <button id="algo-shuffle" type="button" class="px-3 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-semibold">Randomize Array</button>
      <button id="algo-run" type="button" class="px-4 py-2 rounded-lg bg-brand-600 hover:bg-brand-700 text-white text-xs font-semibold">Run Sort</button>
      <span id="algo-stats" class="ml-auto font-mono text-xs text-slate-600 dark:text-slate-300">Comparisons: 0</span>
    </div>
    <div id="algo-bars" class="h-52 px-4 pt-6 pb-2 rounded-xl bg-slate-950 border border-slate-800 flex items-end justify-center gap-2"></div>
    <div class="mt-4 grid grid-cols-3 gap-3 text-center text-xs">
      <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
        <span class="block text-slate-500">Best Case</span>
        <span id="bigo-best" class="font-mono font-bold text-emerald-600 dark:text-emerald-400">O(n)</span>
      </div>
      <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
        <span class="block text-slate-500">Average Case</span>
        <span class="font-mono font-bold text-amber-600 dark:text-amber-400">O(n²)</span>
      </div>
      <div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
        <span class="block text-slate-500">Space Complexity</span>
        <span class="font-mono font-bold text-brand-600 dark:text-brand-400">O(1)</span>
      </div>
    </div>
  `;

  const barsEl = container.querySelector('#algo-bars');
  const statsEl = container.querySelector('#algo-stats');
  const selectEl = container.querySelector('#algo-select');
  const bestEl = container.querySelector('#bigo-best');

  const drawBars = (activeIndices = [], sortedIndices = []) => {
    barsEl.innerHTML = array.map((val, idx) => {
      let color = 'bg-brand-500';
      if (sortedIndices.includes(idx)) color = 'bg-emerald-500';
      else if (activeIndices.includes(idx)) color = 'bg-rose-500';

      return `
        <div class="flex-1 flex flex-col items-center justify-end h-full">
          <span class="text-[10px] font-mono text-slate-300 mb-1">${val}</span>
          <div class="w-full max-w-[34px] rounded-t-md ${color} transition-all duration-150" style="height: ${val}%"></div>
        </div>
      `;
    }).join('');
  };

  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  selectEl.addEventListener('change', () => {
    bestEl.textContent = selectEl.value === 'bubble' ? 'O(n)' : 'O(n²)';
  });

  container.querySelector('#algo-shuffle').addEventListener('click', () => {
    if (sorting) return;
    array = Array.from({ length: 10 }, () => Math.floor(Math.random() * 80) + 15);
    statsEl.textContent = 'Comparisons: 0';
    drawBars();
  });

  container.querySelector('#algo-run').addEventListener('click', async () => {
    if (sorting) return;
    sorting = true;
    let comparisons = 0;
    const n = array.length;
    const algo = selectEl.value;
    const sorted = [];

    if (algo === 'bubble') {
      for (let i = 0; i < n; i++) {
        for (let j = 0; j < n - i - 1; j++) {
          if (!document.body.contains(barsEl)) return;
          comparisons++;
          statsEl.textContent = `Comparisons: ${comparisons}`;
          drawBars([j, j + 1], sorted);
          await sleep(160);
          if (array[j] > array[j + 1]) {
            [array[j], array[j + 1]] = [array[j + 1], array[j]];
            drawBars([j, j + 1], sorted);
            await sleep(140);
          }
        }
        sorted.push(n - i - 1);
      }
    } else {
      for (let i = 0; i < n; i++) {
        let minIdx = i;
        for (let j = i + 1; j < n; j++) {
          if (!document.body.contains(barsEl)) return;
          comparisons++;
          statsEl.textContent = `Comparisons: ${comparisons}`;
          drawBars([minIdx, j], sorted);
          await sleep(150);
          if (array[j] < array[minIdx]) minIdx = j;
        }
        [array[i], array[minIdx]] = [array[minIdx], array[i]];
        sorted.push(i);
      }
    }

    drawBars([], array.map((_, idx) => idx));
    sorting = false;
  });

  drawBars();
}

/* Demo 3: Responsive Web Portal Viewport Preview */
function renderWebPortalDemo(container) {
  container.innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-3 mb-4">
      <p class="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
        Inspect semantic HTML5 structure and responsive grid behavior across viewports.
      </p>
      <div class="flex gap-1.5">
        <button type="button" data-width="100%" class="vp-btn px-3 py-1.5 rounded-lg bg-brand-600 text-white text-xs font-semibold">Desktop</button>
        <button type="button" data-width="540px" class="vp-btn px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-semibold">Tablet</button>
        <button type="button" data-width="340px" class="vp-btn px-3 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-xs font-semibold">Mobile</button>
      </div>
    </div>
    <div class="bg-slate-100 dark:bg-slate-950 p-4 rounded-xl border border-slate-200 dark:border-slate-800 flex justify-center overflow-x-auto">
      <div id="vp-frame" class="w-full rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 overflow-hidden transition-all duration-300 shadow-md">
        <div class="px-4 py-2.5 bg-brand-900 text-white flex items-center justify-between text-xs">
          <span class="font-bold">IUB Student Portal</span>
          <span class="font-mono text-[10px] text-sky-300">&lt;header&gt; &lt;nav&gt;</span>
        </div>
        <div class="p-4 space-y-3">
          <div class="p-3 rounded-lg bg-brand-50 dark:bg-brand-950/60 border border-brand-200 dark:border-brand-800">
            <p class="font-semibold text-xs text-slate-900 dark:text-white">&lt;main&gt; Semantic Hero Banner</p>
            <p class="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5">Accessible landmarks, ARIA labels, and responsive typography.</p>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px]">
            <div class="p-3 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">Course Modules</div>
            <div class="p-3 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">Lab Schedules</div>
            <div class="p-3 rounded-lg bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">Exam Results</div>
          </div>
        </div>
        <div class="px-4 py-2 bg-slate-50 dark:bg-slate-800/70 border-t border-slate-200 dark:border-slate-800 text-[10px] font-mono text-slate-500">
          &lt;footer&gt; WCAG AA Contrast &amp; Semantic HTML5
        </div>
      </div>
    </div>
  `;

  const frame = container.querySelector('#vp-frame');
  const btns = container.querySelectorAll('.vp-btn');
  btns.forEach((btn) => {
    btn.addEventListener('click', () => {
      btns.forEach((b) => {
        b.classList.remove('bg-brand-600', 'text-white');
        b.classList.add('bg-slate-100', 'dark:bg-slate-800');
      });
      btn.classList.add('bg-brand-600', 'text-white');
      btn.classList.remove('bg-slate-100', 'dark:bg-slate-800');
      frame.style.maxWidth = btn.dataset.width;
    });
  });
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
