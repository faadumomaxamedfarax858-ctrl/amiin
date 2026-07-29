const menuButtons = document.querySelectorAll('.menu-item');
const sectionTitle = document.getElementById('section-title');
const contentArea = document.getElementById('content-area');
const panels = {
  dashboard: document.getElementById('dashboard-panel'),
  reports: document.getElementById('reports-panel'),
  users: document.getElementById('users-panel'),
  settings: document.getElementById('settings-panel'),
};
const userForm = document.getElementById('user-form');
const userMessage = document.getElementById('user-message');
const toggleThemeButton = document.getElementById('toggle-theme');
const activeUsers = document.getElementById('active-users');
const newReports = document.getElementById('new-reports');
const systemStatus = document.getElementById('system-status');

function showSection(section) {
  sectionTitle.textContent = section.charAt(0).toUpperCase() + section.slice(1);
  Object.values(panels).forEach((panel) => panel.classList.add('hidden'));
  panels[section].classList.remove('hidden');
  menuButtons.forEach((button) => button.classList.toggle('active', button.dataset.section === section));
}

menuButtons.forEach((button) => {
  button.addEventListener('click', () => showSection(button.dataset.section));
});

userForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = document.getElementById('user-name').value.trim();
  const role = document.getElementById('user-role').value;

  if (!name) {
    userMessage.textContent = 'Fadlan geli magaca isticmaalaha.';
    return;
  }

  userMessage.textContent = `Isticmaalaha ${name} oo leh doorka ${role} waa la daray.`;
  userForm.reset();
});

toggleThemeButton.addEventListener('click', () => {
  document.body.classList.toggle('dark-mode');
  if (document.body.classList.contains('dark-mode')) {
    document.documentElement.style.setProperty('--bg', '#0f172a');
    document.documentElement.style.setProperty('--surface', '#111827');
    document.documentElement.style.setProperty('--surface-strong', '#1e293b');
    document.documentElement.style.setProperty('--border', '#334155');
    document.documentElement.style.setProperty('--text', '#e2e8f0');
    document.documentElement.style.setProperty('--muted', '#94a3b8');
    document.documentElement.style.setProperty('--primary', '#60a5fa');
  } else {
    document.documentElement.style.setProperty('--bg', '#f4f7fb');
    document.documentElement.style.setProperty('--surface', '#ffffff');
    document.documentElement.style.setProperty('--surface-strong', '#eef2f8');
    document.documentElement.style.setProperty('--border', '#dce3eb');
    document.documentElement.style.setProperty('--text', '#15202b');
    document.documentElement.style.setProperty('--muted', '#61748d');
    document.documentElement.style.setProperty('--primary', '#3b82f6');
  }
});

const sendNoticeButton = document.getElementById('send-notice');
const generateReportButton = document.getElementById('generate-report');
const resetDataButton = document.getElementById('reset-data');

sendNoticeButton?.addEventListener('click', () => {
  alert('Notice sent successfully.');
});

generateReportButton?.addEventListener('click', () => {
  newReports.textContent = parseInt(newReports.textContent, 10) + 1;
  alert('Report generated.');
});

resetDataButton?.addEventListener('click', () => {
  activeUsers.textContent = '128';
  newReports.textContent = '34';
  systemStatus.textContent = 'Healthy';
  alert('Values reset.');
});
