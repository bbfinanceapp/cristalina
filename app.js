(() => {
  const hint = document.getElementById('hint');
  const offline = document.getElementById('offline');
  if (window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true) {
    hint.textContent = 'Atalho instalado. Toque em Acessar sistema para continuar.';
  }
  function updateNetwork() { offline.hidden = navigator.onLine; }
  window.addEventListener('online', updateNetwork);
  window.addEventListener('offline', updateNetwork);
  updateNetwork();
  if ('serviceWorker' in navigator && window.isSecureContext) {
    navigator.serviceWorker.register('./service-worker.js').catch(() => {});
  }
})();
