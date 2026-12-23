(() => {
  'use strict';
  let installPrompt = null;
  const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);

  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    installPrompt = event;
    const button = document.getElementById('sweetInstallNow');
    if (button) button.textContent = 'Install Sweet';
  });

  window.addEventListener('appinstalled', () => {
    installPrompt = null;
    window.closeSweetDownloadCenter?.();
    alert('Sweet was installed successfully.');
  });

  window.openSweetDownloadCenter = () => {
    let modal = document.getElementById('sweetDownloadCenter');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'sweetDownloadCenter';
      modal.className = 'sweet-download-overlay';
      modal.setAttribute('role', 'dialog');
      modal.setAttribute('aria-modal', 'true');
      modal.setAttribute('aria-labelledby', 'sweetDownloadTitle');
      modal.innerHTML = `
        <div class="sweet-download-dialog">
          <button type="button" class="sweet-download-close" aria-label="Close" onclick="closeSweetDownloadCenter()">×</button>
          <div class="sweet-download-icon"><img src="/sweet-app-icon.svg" alt="Sweet"></div>
          <h2 id="sweetDownloadTitle">Sweet App Download Center</h2>
          <p class="sweet-download-intro">Install Sweet on your device for quick, app-like access.</p>
          <button type="button" id="sweetInstallNow" class="sweet-install-primary" onclick="installSweetApp()">Install Sweet App</button>
          <div class="sweet-download-platforms">
            <section><b>Android</b><span>Open in Chrome and tap Install Sweet App. If no prompt appears, open the browser menu and select Install app or Add to Home screen.</span></section>
            <section><b>iPhone / iPad</b><span>Open in Safari, tap Share, then choose Add to Home Screen.</span></section>
            <section><b>Windows</b><span>Open in Chrome or Edge and use the Install icon in the address bar or browser menu.</span></section>
            <section><b>macOS</b><span>Open in Chrome or Edge and choose Install Sweet from the browser menu.</span></section>
          </div>
          <p class="sweet-download-note">This installs the Sweet website as a Progressive Web App. Store apps and standalone installers are separate future releases.</p>
        </div>`;
      modal.addEventListener('click', event => {
        if (event.target === modal) window.closeSweetDownloadCenter();
      });
      document.body.appendChild(modal);
    }
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  window.closeSweetDownloadCenter = () => {
    const modal = document.getElementById('sweetDownloadCenter');
    if (modal) modal.classList.remove('open');
    document.body.style.overflow = '';
  };

  window.installSweetApp = async () => {
    if (isIOS) {
      alert('On iPhone or iPad: open this page in Safari, tap Share, then choose Add to Home Screen.');
      return;
    }
    if (installPrompt) {
      installPrompt.prompt();
      const choice = await installPrompt.userChoice;
      if (choice?.outcome === 'accepted') window.closeSweetDownloadCenter();
      installPrompt = null;
      return;
    }
    alert('Open your browser menu and choose Install app or Add to Home screen. On desktop, look for the Install icon in the address bar.');
  };

  if ('serviceWorker' in navigator && location.protocol === 'https:') {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js', { scope: '/' }).catch(error => {
        console.warn('Sweet PWA service worker registration failed:', error);
      });
    });
  }
})();