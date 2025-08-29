import './index.css';
import { Router } from './router/Router.js';
import { AuthManager } from './auth/AuthManager.js';

class App {
  constructor() {
    this.router = new Router();
    this.authManager = new AuthManager();
    this.init();
  }

  init() {
    this.router.init();
    this.authManager.init();
    
    // Make app globally available
    window.app = this;
  }
}

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new App();
});