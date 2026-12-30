(function () {
  const MODEL_KEY = 'novathread_active_model';
  const SEARCH_KEY = 'novathread_web_search';

  function toast(msg, tone = 'terracotta') {
    let wrap = document.getElementById('nt-toast-wrap');
    if (!wrap) {
      wrap = document.createElement('div');
      wrap.id = 'nt-toast-wrap';
      wrap.className = 'fixed bottom-5 right-5 z-50 flex flex-col gap-2 pointer-events-none';
      document.body.appendChild(wrap);
    }
    const el = document.createElement('div');
    const border = tone === 'emerald' ? 'border-emerald-500/50' : 'border-orange-500/50';
    el.className = `pointer-events-auto px-4 py-2.5 rounded-xl bg-[#18181B] text-[#FAF9F6] border ${border} text-sm font-medium shadow-xl transition-all duration-200 translate-y-2 opacity-0`;
    el.textContent = msg;
    wrap.appendChild(el);
    requestAnimationFrame(() => el.classList.remove('translate-y-2', 'opacity-0'));
    setTimeout(() => {
      el.classList.add('translate-y-2', 'opacity-0');
      setTimeout(() => el.remove(), 220);
    }, 2400);
  }

  window.NovaThread = { toast };

  document.addEventListener('DOMContentLoaded', () => {
    // Persist model selection across pages
    const savedModel = localStorage.getItem(MODEL_KEY);
    document.querySelectorAll('select[aria-label*="model" i]').forEach((sel) => {
      if (savedModel) sel.value = savedModel;
      sel.addEventListener('change', (e) => {
        localStorage.setItem(MODEL_KEY, e.target.value);
        toast(`Switched model to ${e.target.value}`);
      });
    });

    // Copy buttons feedback
    document.querySelectorAll('button').forEach((btn) => {
      const txt = (btn.textContent || '').trim().toLowerCase();
      if (txt === 'copy' || txt === 'copy link') {
        btn.addEventListener('click', () => {
          toast('Copied to clipboard', 'emerald');
        });
      }
    });

    // Quick-send demo redirect on New Chat composer
    const form = document.querySelector('form');
    if (form && window.location.pathname.endsWith('index.html') || window.location.pathname === '/') {
      form?.addEventListener('submit', (e) => {
        e.preventDefault();
        window.location.href = './chat.html';
      });
    }
  });
})();
