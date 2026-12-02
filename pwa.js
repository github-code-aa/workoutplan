const installButton = document.getElementById('install-app');
const appStatus = document.getElementById('app-status');
let installPrompt;

window.addEventListener('beforeinstallprompt', (event) => {
  event.preventDefault();
  installPrompt = event;
  installButton.hidden = false;
});

installButton.addEventListener('click', async () => {
  if (!installPrompt) return;
  const prompt = installPrompt;
  installPrompt = null;
  installButton.hidden = true;
  try {
    await prompt.prompt();
    await prompt.userChoice;
  } catch {
    appStatus.textContent = 'Use your browser menu to install the workout app.';
  }
});

window.addEventListener('appinstalled', () => {
  installPrompt = null;
  installButton.hidden = true;
});

async function prepareOfflineAccess() {
  if (!('serviceWorker' in navigator) || !window.isSecureContext) {
    appStatus.textContent = 'For installation and offline access, open the hosted HTTPS website in a supported browser.';
    return;
  }
  try {
    await navigator.serviceWorker.register('./sw.js', { updateViaCache: 'none' });
    await navigator.serviceWorker.ready;
    appStatus.textContent = 'Ready offline: both workout plans are saved on this device.';
  } catch {
    appStatus.textContent = 'Offline setup is unavailable. Reload while online to try again.';
  }
}

prepareOfflineAccess();
