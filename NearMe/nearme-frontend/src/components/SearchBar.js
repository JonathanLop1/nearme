export class SearchBar {
  constructor(onSearch) {
    this.onSearch = onSearch;
    this.searchTimeout = null;
  }

  render() {
    return `
      <div class="max-w-4xl mx-auto px-4">
        <div class="text-center mb-8">
          <h1 class="text-4xl md:text-5xl font-bold text-white mb-4">
            Busca productos y encuentra tiendas cercanas en tiempo real.
          </h1>
        </div>
        <div class="relative">
          <div class="flex">
            <div class="relative flex-1">
              <div class="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <svg class="h-5 w-5 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z">
                  </path>
                </svg>
              </div>
              <input
                type="text"
                id="search-input"
                class="w-full pl-12 pr-4 py-4 text-lg bg-slate-800 border border-slate-600 rounded-l-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
                placeholder="tornillo de 3mm"
                autocomplete="off"
              />
              <div id="search-suggestions" class="absolute top-full left-0 right-0 bg-slate-800 border border-slate-600 border-t-0 rounded-b-xl hidden z-10">
              </div>
            </div>
            <button
              id="search-btn"
              class="bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-r-xl font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-slate-900"
            >Buscar</button>
          </div>
          <p class="text-slate-400 text-sm mt-3">
            Se simulará la búsqueda y tu ubicación para mostrar resultados cercanos.
          </p>
        </div>
    `;
  }

  bindEvents() {
    const searchInput = document.getElementById('search-input');
    const searchBtn = document.getElementById('search-btn');
    const suggestions = document.getElementById('search-suggestions');

    const performSearch = () => {
      const query = searchInput.value.trim();
      if (query) {
        this.onSearch(query);
        suggestions.classList.add('hidden');
      }
    };

    searchBtn.addEventListener('click', performSearch);
    searchInput.addEventListener('keydown', (e) => e.key === 'Enter' && performSearch());
    searchInput.addEventListener('input', (e) => {
      clearTimeout(this.searchTimeout);
      const q = e.target.value.trim();
      if (q.length >= 2) {
        this.searchTimeout = setTimeout(() => this.fetchSuggestions(q), 300);
      } else {
        suggestions.classList.add('hidden');
      }
    });

    document.addEventListener('click', (e) => {
      if (!e.target.closest('#search-input') && !e.target.closest('#search-suggestions')) {
        suggestions.classList.add('hidden');
      }
    });
  }

  async fetchSuggestions(query) {
    const mockSuggestions = [
      'tornillo de 3mm', 'tornillo hexagonal', 'tornillo para madera', 'tornillo autorroscante', 'tornillo de acero'
    ].filter(item => item.toLowerCase().includes(query.toLowerCase()));
    this.displaySuggestions(mockSuggestions);
  }

  displaySuggestions(suggestions) {
    const el = document.getElementById('search-suggestions');
    if (!suggestions.length) {
      el.classList.add('hidden');
      return;
    }
    el.innerHTML = suggestions.map(sug => `
      <div class="px-4 py-3 hover:bg-slate-700 cursor-pointer border-b border-slate-700 last:border-b-0" data-suggestion="${sug}">
        <div class="flex items-center">
          <svg class="h-4 w-4 text-slate-400 mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
          </svg>
          <span class="text-white">${sug}</span>
        </div>
      </div>
    `).join('');
    el.classList.remove('hidden');
    el.addEventListener('click', (e) => {
      const s = e.target.closest('[data-suggestion]');
      if (s) {
        const val = s.getAttribute('data-suggestion');
        document.getElementById('search-input').value = val;
        this.onSearch(val);
        el.classList.add('hidden');
      }
    });
  }
}
