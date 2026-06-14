const featureDocs = {
  overview: { title: 'Overview', bullets: ['Shows total requests, total tokens, average latency, usage snapshots, and recent activity.', 'Highlights subkey quota consumption and links to logs or key management.', 'Auto-refreshes on tab focus so external API calls appear quickly.'] },
  masterkeys: { title: 'Master Keys', bullets: ['Stores provider credentials as encrypted secrets on the backend.', 'Displays only masked keys in the console.', 'Supports provider-specific key organization and deletion when keys are no longer needed.'] },
  subkeys: { title: 'Subkeys', bullets: ['Creates distributable client tokens without exposing real provider keys.', 'Controls monthly token limits, maximum request counts, allowed models, spend ceilings, expiration, and active/paused/revoked status.', 'Can auto-route to another master key if the selected key is exhausted.'] },
  logs: { title: 'Request Logs', bullets: ['Lists every proxied request with request id, provider, model, tokens, cost estimate, latency, status, source, and error reason.', 'Includes status chips, date filtering, sorting, pagination, and mobile-friendly cards.', 'Useful for debugging clients and auditing usage.'] },
  demo: { title: 'Live Demo', bullets: ['Lets you select an active subkey, model, and prompt, then run a real proxy request.', 'Shows what the client sends and streams progress into a console-style output.', 'Generates copyable JavaScript, Python, and cURL snippets.'] },
  health: { title: 'Health', bullets: ['Checks internal server, database, and Redis availability.', 'Displays a 90-day uptime bar with operational, degraded, down, and no-data states.', 'Can be opened as a public status page or inside the console with manual refresh.'] }
};

const endpoints = [
  ['Health', 'GET /health, /health/db, /health/redis', 'Basic liveness checks for API, database, and Redis.'],
  ['Projects', 'GET/POST /api/projects', 'List or create workspaces.'],
  ['Projects', 'DELETE /api/projects/:id and /api/projects/by-slug/:slug', 'Delete a project by id or slug.'],
  ['Master keys', 'GET/POST/DELETE /api/master-keys', 'Manage encrypted provider credentials.'],
  ['Subkeys', 'GET/POST/PATCH/DELETE /api/subkeys', 'Manage scoped client tokens and limits.'],
  ['Demo token', 'GET /api/subkeys/:id/demo-token', 'Generate a temporary token for dashboard demo calls.'],
  ['Providers', 'GET /api/providers and /api/models', 'Discover supported providers and models.'],
  ['Analytics', 'GET /api/analytics', 'Fetch request metrics and recent logs.'],
  ['Quota requests', 'GET/POST/PATCH /api/quota-requests', 'Submit and review quota increase requests.'],
  ['Proxy', 'POST /v1/chat/completions', 'OpenAI-compatible chat completion gateway using a KeyGate subkey.']
];

function renderTab(name) {
  const doc = featureDocs[name] || featureDocs.overview;
  document.getElementById('tabPanel').innerHTML = `<h3>${doc.title}</h3><ul>${doc.bullets.map((item) => `<li>${item}</li>`).join('')}</ul>`;
}

document.querySelectorAll('.tab').forEach((button) => {
  button.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach((tab) => tab.classList.remove('active'));
    button.classList.add('active');
    renderTab(button.dataset.tab);
  });
});

const endpointRows = document.getElementById('endpointRows');
endpointRows.innerHTML = endpoints.map(([area, endpoint, purpose]) => `<tr><td>${area}</td><td><code>${endpoint}</code></td><td>${purpose}</td></tr>`).join('');
renderTab('overview');

const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.getElementById('navLinks');
navToggle.addEventListener('click', () => {
  const isOpen = navLinks.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', String(isOpen));
});
navLinks.addEventListener('click', (event) => {
  if (event.target.tagName === 'A') {
    navLinks.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
  }
});

const sections = [...document.querySelectorAll('main section[id]')];
const navAnchors = [...document.querySelectorAll('.nav-links a')];
window.addEventListener('scroll', () => {
  const current = sections.findLast((section) => section.offsetTop <= window.scrollY + 120)?.id;
  navAnchors.forEach((anchor) => anchor.classList.toggle('active', anchor.getAttribute('href') === `#${current}`));
});
