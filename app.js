'use strict';
const plannerUrl = 'https://www.plan-it-online.nl/planitonline/frontend/index.php?ID=1916';
const home = document.getElementById('home');
const planner = document.getElementById('planner');
const frameShell = document.getElementById('frame-shell');
const dialog = document.getElementById('install-dialog');
const installTop = document.getElementById('install-top');
const choicePages = ['proefrit', 'private-shopping'].map(id => document.getElementById(id));
let installEvent = null;
let lastPage = null;
function route() {
  const page = location.hash.slice(1);
  const isPlanner = page === 'planner';
  const isChoice = choicePages.some(section => section && section.id === page);
  home.hidden = isPlanner || isChoice;
  planner.hidden = !isPlanner;
  choicePages.forEach(section => { if(section) section.hidden = section.id !== page; });
  if (isPlanner && !frameShell.firstChild) {
    const frame = document.createElement('iframe');
    frame.title = 'Plan-IT Online – werkplaatsafspraak';
    frame.src = plannerUrl;
    frame.referrerPolicy = 'strict-origin-when-cross-origin';
    frameShell.appendChild(frame);
  }
  const active = isPlanner ? 'planner' : isChoice ? page : 'home';
  if (lastPage !== active) {
    window.scrollTo(0,0);
    if (lastPage !== null) document.getElementById(active + '-title')?.focus({preventScroll:true});
    lastPage = active;
  }
}
window.addEventListener('hashchange', route);
route();
function updateConnection() { document.getElementById('offline').hidden = navigator.onLine; }
window.addEventListener('online', updateConnection);
window.addEventListener('offline', updateConnection);
updateConnection();
const standalone = window.matchMedia('(display-mode: standalone)');
function updateInstalled() {
  const installed = standalone.matches || navigator.standalone === true;
  installTop.hidden = installed;
}
standalone.addEventListener?.('change', updateInstalled);
updateInstalled();
window.addEventListener('beforeinstallprompt', event => { event.preventDefault(); installEvent = event; });
window.addEventListener('appinstalled', () => { installEvent = null; installTop.hidden = true; if(dialog.open) dialog.close(); });
async function install() {
  if (installEvent) {
    const event = installEvent;
    installEvent = null;
    try { await event.prompt(); await event.userChoice; return; } catch { /* use manual steps */ }
  }
  if (typeof dialog.showModal === 'function') { if (!dialog.open) dialog.showModal(); }
  else alert('Open de app in Safari of Chrome en kies in het browsermenu Toevoegen aan beginscherm.');
}
installTop.addEventListener('click', install);
document.getElementById('close-dialog').addEventListener('click', () => dialog.close());
document.getElementById('done-dialog').addEventListener('click', () => dialog.close());
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost' || location.hostname === '127.0.0.1')) {
  window.addEventListener('load', () => navigator.serviceWorker.register('./sw.js').catch(err => console.warn('Offline service niet beschikbaar:', err)));
}
