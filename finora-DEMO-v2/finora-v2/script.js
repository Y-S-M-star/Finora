// ====== Finora - script.js ======
// Fixed bugs: overlay ID, contentFrame reference, active link logic
const hamburgerBtn = document.getElementById('hamburger-btn');
const sidebar      = document.getElementById('sidebar');
const overlay      = document.getElementById('overlay');      // was "overly" — FIXED
const contentFrame = document.getElementById('content-frame'); // was "content" — FIXED
const navLinks     = document.querySelectorAll('.nav-link');

// Read filter type from localStorage (if set by dashboard stats) and clear it
const filterType = localStorage.getItem('tx_filter_type'); // For dashboard transaction filters
if(filterType){
  localStorage.removeItem('tx_filter_type'); // Clear after reading
}
// ====== Toggle sidebar ======
function toggleSidebar() {
  sidebar.classList.toggle('open');
  overlay.classList.toggle('show');
  document.body.classList.toggle('sidebar-open');
}
// ====== Close sidebar ======
function closeSidebar() {
  sidebar.classList.remove('open');
  overlay.classList.remove('show');
  document.body.classList.remove('sidebar-open');
}
// ====== Events ======
hamburgerBtn.addEventListener('click', toggleSidebar);
overlay.addEventListener('click', closeSidebar);
// ====== Navigation ======
function changePage(pageUrl, activeLink) {
  contentFrame.src = pageUrl;
  closeSidebar();
  navLinks.forEach(link => link.classList.remove('active'));
  activeLink.classList.add('active');
  localStorage.setItem('activePage', pageUrl);
}
navLinks.forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const pageUrl = this.getAttribute('href');
    changePage(pageUrl, this);
  });
});
// ====== Restore last page ======
const savedPage = localStorage.getItem('activePage');
if (savedPage) {
  contentFrame.src = savedPage;
  navLinks.forEach(link => {
    if (link.getAttribute('href') === savedPage) {
      navLinks.forEach(l => l.classList.remove('active'));
      link.classList.add('active');
    }
  });
}
// ====== Listen to iframe messages (for data sync) ======
window.addEventListener('message', function(e) {
  if (e.data === 'updateData') {
    // Reload iframe content to reflect changes across pages
    // (needed when transaction/debt pages update localStorage)
    const currentSrc = contentFrame.src;
    contentFrame.src = currentSrc;
  }
  // Handle navigation requests from iframes (e.g., from dashboard stats)
  if(e.data.action === 'navigate'){
    const targetpage = e.data.page;

    // Update iframe source and active link
    contentFrame.src = targetpage;
    navLinks.forEach(link => {
      link.classList.remove('active');
      if(link.getAttribute('href') === targetpage){
        link.classList.add('active');
      }
    });
    // Save the active page to localStorage so it persists on reload
    localStorage.setItem('activePage', targetpage);
  }
});
// ====== Currency helpers ======
const CURRENCY_SYMBOLS = {
  GBP: '£', USD: '$', EUR: '€', SAR: '﷼',
  AED: 'د.إ', DZD: 'د.ج', MAD: 'د.م', EGP: 'E£',
  TND: 'د.ت', LYD: 'ل.د', JOD: 'د.ا', KWD: 'د.ك',
  BHD: 'د.ب', IQD: 'ع.د', QAR: '﷼', OMR: 'ر.ع',
  INR: '₹', CNY: '¥', JPY: '¥', CAD: 'CA$',
  AUD: 'A$', CHF: '₣', TRY: '₺', RUB: '₽',
};
function getCurrencySymbol(code) {
  return CURRENCY_SYMBOLS[code] || code || '£';
}
function saveCurrency(currency) {
  localStorage.setItem('currency', currency);
}
function loadCurrency() {
  return localStorage.getItem('currency') || 'GBP';
}