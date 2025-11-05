    const tabs = document.querySelectorAll('[data-tab]');
    const forms = document.querySelectorAll('form');
    const headers = document.querySelectorAll('.tab-header div');

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        const id = tab.dataset.tab;
        forms.forEach(f => f.classList.toggle('active', f.id === id));
        headers.forEach(h => h.classList.toggle('active', h.dataset.tab === id));
      });
    });