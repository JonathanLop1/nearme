export class Router {
  constructor() {
    this.routes = {
      '/': 'home',
      '/login': 'login',
      '/register': 'register',
      '/dashboard': 'dashboard',
      '/products/upload': 'upload-products'
    };
    
    this.currentRoute = '/';
    this.isAuthenticated = false;
  }

  init() {
    this.handleInitialRoute();
    this.bindEvents();
  }

  handleInitialRoute() {
    const path = window.location.pathname;
    const hash = window.location.hash.substring(1);
    
    if (hash) {
      this.navigate(hash);
    } else if (path !== '/') {
      this.navigate(path);
    } else {
      this.navigate('/');
    }
  }

  bindEvents() {
    window.addEventListener('popstate', (e) => {
      const route = e.state?.route || '/';
      this.loadRoute(route);
    });

    document.addEventListener('click', (e) => {
      const link = e.target.closest('[data-route]');
      if (link) {
        e.preventDefault();
        const route = link.getAttribute('data-route');
        this.navigate(route);
      }
    });
  }

  navigate(route) {
    if (this.requiresAuth(route) && !this.isAuthenticated) {
      this.navigate('/login');
      return;
    }

    this.currentRoute = route;
    window.history.pushState({ route }, '', `#${route}`);
    this.loadRoute(route);
  }

  requiresAuth(route) {
    const protectedRoutes = ['/dashboard', '/products/upload'];
    return protectedRoutes.includes(route);
  }

  async loadRoute(route) {
    const routeName = this.routes[route] || 'home';
    
    try {
      const module = await import(`../pages/${routeName}.js`);
      const PageClass = module.default;
      const page = new PageClass();
      
      const app = document.getElementById('root');
      app.innerHTML = '';
      page.render(app);
    } catch (error) {
      console.error(`Error loading route ${route}:`, error);
      this.navigate('/');
    }
  }

  setAuthenticated(status) {
    this.isAuthenticated = status;
  }
}