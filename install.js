(() => {
  'use strict';
  let deferredPrompt = null;
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    deferredPrompt = event;
    const button = document.getElementById('sweetInstallAction');
    if (button) button.textContent = 'Install Sweet App';
  });

  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    closeSweetDownloadCenter();
    alert('Sweet has been installed successfully.');
  });

  window.openSweetDownloadCenter = function () {
    let modal = document.getElementById('sweetDownloadModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'sweetDownloadModal';
      modal.className = 'sweet-download-overlay';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.setAttribute('aria-labelledby', 'sweetDownloadTitle');
      modal.innerHTML = `
        <div class="sweet-download-dialog">
          <button class="sweet-download-close" type="button" aria-label="Close" onclick="closeSweetDownloadCenter()">×</button>
          <div class="sweet-download-mark">S</div>
          <h2 id="sweetDownloadTitle">Sweet App Download Center</h2>
          <p class="sweet-download-intro">Install Sweet on your phone, tablet, or computer for quick access.</p>
          <button id="sweetInstallAction" class="sweet-install-primary" type="button" onclick="installSweetApp()">Install Sweet App</button>
          <div class="sweet-platform-help">
            <b>Android</b><span>Open this page in Chrome and tap Install Sweet App. If the install prompt is unavailable, open the browser menu and choose “Install app” or “Add to Home screen”.</span>
            <b>iPhone / iPad</b><span>Open this page in Safari, tap the Share icon, then choose “Add to Home Screen”.</span>
            <b>Windows / macOS</b><span>Open this page in Chrome or Edge and use the Install icon in the address bar, or choose “Install Sweet” from the browser menu.</span>
          </div>
          <p class="sweet-download-note">This installs the Sweet website as an app. Store versions and standalone installers may be released separately.</p>
        </div>`;
      modal.addEventListener('click', (event) => {
        if (event.target === modal) window.closeSweetDownloadCenter();
      });
      document.body.appendChild(modal);
    }
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  window.closeSweetDownloadCenter = function () {
    const modal = document.getElementById('sweetDownloadModal');
    if (modal) modal.classList.remove('open');
    document.body.style.overflow = '';
  };

  window.installSweetApp = async function () {
    if (isIOS) {
      alert('On iPhone or iPad: open this page in Safari, tap Share, then choose “Add to Home Screen”.');
      return;
    }
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const choice = await deferredPrompt.userChoice;
      if (choice && choice.outcome === 'accepted') window.closeSweetDownloadCenter();
      deferredPrompt = null;
      return;
    }
    alert('Open your browser menu and choose “Install app” or “Add to Home screen”. On desktop, look for the Install icon in the address bar.');
  };

  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js', { scope: './' }).catch((error) => {
        console.warn('Sweet offline support could not be enabled:', error);
      });
    });
  }
})();