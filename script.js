// Data proyek dan sertifikat
const projectsData = [
  {
    id: 'proj-1',
    judul: 'Reminder',
    gambar: 'Asset/project/icon.svg',
    deskripsi: 'Aplikasi pengingat jadwal dan daftar tugas harian dengan tampilan minimalis.',
    tujuan: 'Membantu mengelola aktivitas dan tenggat waktu agar lebih teratur.',
    teknologi: ['TypeScript/TSX + React', 'Tailwind', 'Java + XML + Groovy'],
    tahun: 2026,
    kategori: 'Web',
    linkGithub: 'https://github.com/chrystians329/Reminder'
  },
  {
    id: 'proj-2',
    judul: 'Kayaku',
    gambar: 'Asset/project/icon-192.png',
    deskripsi: 'Aplikasi pencatatan dan pengelolaan keuangan pribadi berbasis web.',
    tujuan: 'Memudahkan pencatatan pemasukan, pengeluaran, dan pemantauan saldo.',
    teknologi: ['TypeScript/TSX + React', 'tailwind', 'Java + XML + Gradle'],
    tahun: 2026,
    kategori: 'Web',
    linkGithub: 'https://github.com/chrystians329/kayaku'
  }
];

const certificatesData = [
  {
    id: 'cert-1',
    judul: 'Spec-Driven Development dengan Kiro',
    gambar: 'Asset/sertifikat/dicoding-sdd-kiro-1.png',
    penyelenggara: 'Dicoding Indonesia',
    namaEvent: 'Kelas Spec-Driven Development dengan Kiro',
    tanggal: '11 Oktober 2026',
    nomorSertifikat: 'NVP7W4154ZR0'
  },
  {
    id: 'cert-2',
    judul: 'Work Smarter, Not Harder – Get Productive with AI Using Amazon Quick',
    gambar: 'Asset/sertifikat/Certificate_[6 Nov 2026] Trainocate JUMPer_ Work Smarter, Not Harder – Get Productive with AI Us-1.png',
    penyelenggara: 'Trainocate',
    namaEvent: 'Get Productive with AI Using Amazon Quick',
    tanggal: '6 November 2026'
  },
  {
    id: 'cert-3',
    judul: 'HTML Dasar',
    gambar: 'Asset/sertifikat/HTML-dasar-skilvul.png',
    penyelenggara: 'Skilvul',
    namaEvent: 'Kelas HTML Dasar',
    tanggal: '10 Agustus 2026'
  },
  {
    id: 'cert-4',
    judul: 'CSS Dasar',
    gambar: 'Asset/sertifikat/CSS-dasar-Skilvul.png',
    penyelenggara: 'Skilvul',
    namaEvent: 'Kelas CSS Dasar',
    tanggal: '15 Agustus 2026'
  }
];

// State aplikasi
const appState = {
  activeCategory: 'Semua',
  projectPage: 1,
  certPage: 1,
  activeModalList: [],
  activeModalIndex: -1,
  activeModalType: 'project',
  lastFocusedElement: null
};

function getItemsPerPage() {
  return 3;
}

// Dark mode
function initTheme() {
  const themeToggleBtn = document.getElementById('themeToggle');
  const savedTheme = localStorage.getItem('portfolio_theme');
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

  const initialTheme = savedTheme ? savedTheme : (prefersDark ? 'dark' : 'light');
  applyTheme(initialTheme);

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', () => {
      const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      const targetTheme = isDark ? 'light' : 'dark';
      applyTheme(targetTheme);
      localStorage.setItem('portfolio_theme', targetTheme);
    });
  }

  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!localStorage.getItem('portfolio_theme')) {
      applyTheme(e.matches ? 'dark' : 'light');
    }
  });
}

function applyTheme(theme) {
  const themeToggleBtn = document.getElementById('themeToggle');
  if (theme === 'dark') {
    document.documentElement.setAttribute('data-theme', 'dark');
    if (themeToggleBtn) {
      themeToggleBtn.setAttribute('aria-label', 'Ganti ke mode terang');
    }
  } else {
    document.documentElement.removeAttribute('data-theme');
    if (themeToggleBtn) {
      themeToggleBtn.setAttribute('aria-label', 'Ganti ke mode gelap');
    }
  }
}

// Filter kategori proyek
function initCategoryFilter() {
  const filterContainer = document.getElementById('projectFilter');
  if (!filterContainer) return;

  const categories = ['Semua', ...new Set(projectsData.map(item => item.kategori))];

  filterContainer.innerHTML = '';
  categories.forEach(cat => {
    const btn = document.createElement('button');
    btn.className = `filter-btn ${cat === appState.activeCategory ? 'active' : ''}`;
    btn.textContent = cat;
    btn.setAttribute('type', 'button');
    btn.setAttribute('aria-pressed', cat === appState.activeCategory ? 'true' : 'false');
    btn.setAttribute('aria-label', `Filter proyek kategori ${cat}`);

    btn.addEventListener('click', () => {
      if (appState.activeCategory === cat) return;

      appState.activeCategory = cat;
      appState.projectPage = 1;

      const allBtns = filterContainer.querySelectorAll('.filter-btn');
      allBtns.forEach(b => {
        b.classList.remove('active');
        b.setAttribute('aria-pressed', 'false');
      });
      btn.classList.add('active');
      btn.setAttribute('aria-pressed', 'true');

      renderProjects();
    });

    filterContainer.appendChild(btn);
  });
}

function getFilteredProjects() {
  if (appState.activeCategory === 'Semua') {
    return projectsData;
  }
  return projectsData.filter(item => item.kategori === appState.activeCategory);
}

// Render grid etalase (1x3) & skeleton
function renderProjects() {
  const gridContainer = document.getElementById('projectGrid');
  const paginationContainer = document.getElementById('projectPagination');
  if (!gridContainer || !paginationContainer) return;

  const filteredData = getFilteredProjects();
  const itemsPerPage = getItemsPerPage();
  const totalPages = Math.ceil(filteredData.length / itemsPerPage) || 1;

  if (appState.projectPage > totalPages) appState.projectPage = totalPages;
  if (appState.projectPage < 1) appState.projectPage = 1;

  const startIndex = (appState.projectPage - 1) * itemsPerPage;
  const pageItems = filteredData.slice(startIndex, startIndex + itemsPerPage);

  gridContainer.innerHTML = '';

  if (pageItems.length === 0) {
    gridContainer.innerHTML = `<p style="grid-column: 1/-1; text-align: center; padding: 40px; color: var(--text-muted);">Tidak ada proyek dalam kategori ini.</p>`;
    paginationContainer.innerHTML = '';
    return;
  }

  pageItems.forEach((project, localIndex) => {
    const globalIndex = startIndex + localIndex;
    const card = document.createElement('article');
    card.className = 'card';
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-haspopup', 'dialog');
    card.setAttribute('aria-label', `Lihat detail proyek ${project.judul}`);

    card.innerHTML = `
      <div class="card-image-box skeleton">
        <img 
          src="${project.gambar}" 
          alt="Gambar pratinjau ${project.judul}" 
          loading="lazy" 
          class="card-image"
          onload="this.classList.add('loaded'); this.parentElement.classList.remove('skeleton');"
        />
      </div>
      <div class="card-body">
        <span class="card-meta">${project.kategori} • ${project.tahun}</span>
        <h3 class="card-title">${project.judul}</h3>
        <p class="card-desc">${project.deskripsi}</p>
      </div>
    `;

    const openHandler = () => {
      openModal(filteredData, globalIndex, 'project', card);
    };

    card.addEventListener('click', openHandler);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openHandler();
      }
    });

    gridContainer.appendChild(card);
  });

  renderPagination(
    paginationContainer,
    appState.projectPage,
    totalPages,
    (newPage) => {
      appState.projectPage = newPage;
      renderProjects();
      scrollToSection('project');
    },
    'proyek'
  );
}

function renderCertificates() {
  const gridContainer = document.getElementById('certGrid');
  const paginationContainer = document.getElementById('certPagination');
  if (!gridContainer || !paginationContainer) return;

  const itemsPerPage = getItemsPerPage();
  const totalPages = Math.ceil(certificatesData.length / itemsPerPage) || 1;

  if (appState.certPage > totalPages) appState.certPage = totalPages;
  if (appState.certPage < 1) appState.certPage = 1;

  const startIndex = (appState.certPage - 1) * itemsPerPage;
  const pageItems = certificatesData.slice(startIndex, startIndex + itemsPerPage);

  gridContainer.innerHTML = '';

  pageItems.forEach((cert, localIndex) => {
    const globalIndex = startIndex + localIndex;
    const card = document.createElement('article');
    card.className = 'card';
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-haspopup', 'dialog');
    card.setAttribute('aria-label', `Lihat detail sertifikat ${cert.judul}`);

    card.innerHTML = `
      <div class="card-image-box skeleton">
        <img 
          src="${cert.gambar}" 
          alt="Gambar pratinjau sertifikat ${cert.judul}" 
          loading="lazy" 
          class="card-image"
          onload="this.classList.add('loaded'); this.parentElement.classList.remove('skeleton');"
        />
      </div>
      <div class="card-body">
        <span class="card-meta">${cert.penyelenggara}</span>
        <h3 class="card-title">${cert.judul}</h3>
        <p class="card-desc">${cert.namaEvent}</p>
      </div>
    `;

    const openHandler = () => {
      openModal(certificatesData, globalIndex, 'certificate', card);
    };

    card.addEventListener('click', openHandler);
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openHandler();
      }
    });

    gridContainer.appendChild(card);
  });

  renderPagination(
    paginationContainer,
    appState.certPage,
    totalPages,
    (newPage) => {
      appState.certPage = newPage;
      renderCertificates();
      scrollToSection('sertifikat');
    },
    'sertifikat'
  );
}

// Pagination (< 1/2 >)
function renderPagination(container, currentPage, totalPages, onPageChange, label) {
  container.innerHTML = '';
  if (totalPages <= 1) return;

  const prevBtn = document.createElement('button');
  prevBtn.className = 'page-btn';
  prevBtn.innerHTML = '&#8249;';
  prevBtn.setAttribute('type', 'button');
  prevBtn.setAttribute('aria-label', `Halaman ${label} sebelumnya`);
  if (currentPage === 1) {
    prevBtn.disabled = true;
    prevBtn.setAttribute('aria-disabled', 'true');
  } else {
    prevBtn.addEventListener('click', () => onPageChange(currentPage - 1));
  }
  container.appendChild(prevBtn);

  const indicator = document.createElement('span');
  indicator.className = 'page-indicator';
  indicator.textContent = `${currentPage}/${totalPages}`;
  indicator.setAttribute('aria-label', `Halaman ${currentPage} dari ${totalPages}`);
  container.appendChild(indicator);

  const nextBtn = document.createElement('button');
  nextBtn.className = 'page-btn';
  nextBtn.innerHTML = '&#8250;';
  nextBtn.setAttribute('type', 'button');
  nextBtn.setAttribute('aria-label', `Halaman ${label} berikutnya`);
  if (currentPage === totalPages) {
    nextBtn.disabled = true;
    nextBtn.setAttribute('aria-disabled', 'true');
  } else {
    nextBtn.addEventListener('click', () => onPageChange(currentPage + 1));
  }
  container.appendChild(nextBtn);
}

function scrollToSection(sectionId) {
  const sectionEl = document.getElementById(sectionId);
  if (sectionEl) {
    sectionEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

// Modal, focus trap & navigasi keyboard
function initModal() {
  const modal = document.getElementById('detailModal');
  if (!modal) return;

  const closeElements = modal.querySelectorAll('[data-close-modal]');
  closeElements.forEach(el => {
    el.addEventListener('click', closeModal);
  });

  const prevBtn = document.getElementById('modalPrevBtn');
  const nextBtn = document.getElementById('modalNextBtn');

  if (prevBtn) {
    prevBtn.addEventListener('click', () => navigateModal(-1));
  }
  if (nextBtn) {
    nextBtn.addEventListener('click', () => navigateModal(1));
  }

  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('active')) return;

    if (e.key === 'Escape') {
      e.preventDefault();
      closeModal();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      navigateModal(-1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      navigateModal(1);
    } else if (e.key === 'Tab') {
      handleFocusTrap(e, modal);
    }
  });
}

function openModal(dataList, index, type, triggerElement) {
  const modal = document.getElementById('detailModal');
  if (!modal) return;

  appState.activeModalList = dataList;
  appState.activeModalIndex = index;
  appState.activeModalType = type;
  appState.lastFocusedElement = triggerElement || document.activeElement;

  renderModalContent();

  modal.classList.add('active');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');

  const closeBtn = modal.querySelector('.modal-close');
  if (closeBtn) {
    closeBtn.focus();
  }
}

function closeModal() {
  const modal = document.getElementById('detailModal');
  if (!modal || !modal.classList.contains('active')) return;

  modal.classList.remove('active');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');

  if (appState.lastFocusedElement && typeof appState.lastFocusedElement.focus === 'function') {
    appState.lastFocusedElement.focus();
  }
}

function navigateModal(direction) {
  const newIndex = appState.activeModalIndex + direction;
  if (newIndex >= 0 && newIndex < appState.activeModalList.length) {
    appState.activeModalIndex = newIndex;
    renderModalContent();
  }
}

function renderModalContent() {
  const modal = document.getElementById('detailModal');
  const modalBody = document.getElementById('modalBody');
  const prevBtn = document.getElementById('modalPrevBtn');
  const nextBtn = document.getElementById('modalNextBtn');
  if (!modal || !modalBody) return;

  const item = appState.activeModalList[appState.activeModalIndex];
  if (!item) return;

  if (prevBtn) {
    prevBtn.disabled = appState.activeModalIndex <= 0;
    prevBtn.setAttribute('aria-disabled', prevBtn.disabled ? 'true' : 'false');
  }
  if (nextBtn) {
    nextBtn.disabled = appState.activeModalIndex >= appState.activeModalList.length - 1;
    nextBtn.setAttribute('aria-disabled', nextBtn.disabled ? 'true' : 'false');
  }

  modal.setAttribute('aria-label', `Detail untuk ${item.judul}`);

  if (appState.activeModalType === 'project') {
    const tagsHtml = (item.teknologi || [])
      .map(tag => `<span class="badge">${tag}</span>`)
      .join('');

    const githubBtn = item.linkGithub
      ? `<a href="${item.linkGithub}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">Repositori GitHub</a>`
      : '';

    modalBody.innerHTML = `
      <div class="modal-image-container">
        <img src="${item.gambar}" alt="Tampilan lengkap proyek ${item.judul}" class="modal-image"/>
      </div>
      <div class="modal-info">
        <div class="modal-info-header">
          <h2 class="modal-title">${item.judul}</h2>
          <span class="modal-subtitle">${item.kategori} • Tahun ${item.tahun}</span>
        </div>

        <div class="modal-field">
          <span class="modal-field-label">Deskripsi</span>
          <p class="modal-field-value">${item.deskripsi}</p>
        </div>

        <div class="modal-field">
          <span class="modal-field-label">Tujuan Proyek</span>
          <p class="modal-field-value">${item.tujuan}</p>
        </div>

        <div class="modal-field">
          <span class="modal-field-label">Teknologi yang Digunakan</span>
          <div class="modal-tags">${tagsHtml}</div>
        </div>

        ${githubBtn ? `
          <div class="modal-actions">
            ${githubBtn}
          </div>
        ` : ''}
      </div>
    `;
  } else {
    const certNumHtml = item.nomorSertifikat
      ? `
        <div class="modal-field">
          <span class="modal-field-label">Nomor Sertifikat</span>
          <p class="modal-field-value" style="font-family: monospace;">${item.nomorSertifikat}</p>
        </div>
      ` : '';

    modalBody.innerHTML = `
      <div class="modal-image-container">
        <img src="${item.gambar}" alt="Sertifikat resmi ${item.judul}" class="modal-image"/>
      </div>
      <div class="modal-info">
        <div class="modal-info-header">
          <h2 class="modal-title">${item.judul}</h2>
          <span class="modal-subtitle">Diterbitkan oleh ${item.penyelenggara}</span>
        </div>

        <div class="modal-field">
          <span class="modal-field-label">Nama Event / Acara</span>
          <p class="modal-field-value">${item.namaEvent}</p>
        </div>

        <div class="modal-field">
          <span class="modal-field-label">Tanggal Pelaksanaan / Penerbitan</span>
          <p class="modal-field-value">${item.tanggal}</p>
        </div>

        ${certNumHtml}
      </div>
    `;
  }
}

function handleFocusTrap(e, modal) {
  const focusableElements = modal.querySelectorAll(
    'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
  );
  if (focusableElements.length === 0) return;

  const firstElement = focusableElements[0];
  const lastElement = focusableElements[focusableElements.length - 1];

  if (e.shiftKey) {
    if (document.activeElement === firstElement) {
      e.preventDefault();
      lastElement.focus();
    }
  } else {
    if (document.activeElement === lastElement) {
      e.preventDefault();
      firstElement.focus();
    }
  }
}

// Inisialisasi
document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  initCategoryFilter();
  renderProjects();
  renderCertificates();
  initModal();
});
