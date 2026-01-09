/**
 * SPA Router
 * Handles navigation and view rendering
 */
import { store } from './store.js';

class Router {
    constructor(routes) {
        this.routes = routes;
        this.rootElement = document.getElementById('app');

        // Handle back/forward buttons
        window.addEventListener('popstate', () => {
            this.handleRoute(window.location.pathname);
        });

        // Intercept all clicks for navigation
        document.addEventListener('click', (e) => {
            const link = e.target.closest('[data-link]');
            if (link) {
                e.preventDefault();
                this.navigateTo(link.href);
            }
        });
    }

    navigateTo(url) {
        history.pushState(null, null, url);
        this.handleRoute(url);
    }

    async handleRoute(url) {
        const path = window.location.pathname;
        console.log('Routing to:', path);

        let route = this.routes[path] || this.routes['/'];

        if (!route) {
            console.error('No route found for:', path);
            route = this.routes['/']; // Fallback
        }

        // Guard: Redirect to home if accessing protected route without auth
        if (route.protected && !store.state.user) {
            console.log('Protected route, redirecting to /');
            this.navigateTo('/');
            return;
        }

        // Guard: Redirect to dashboard if logged in and trying to access home
        if (path === '/' && store.state.user) {
            console.log('User logged in, redirecting to /dashboard from', path);
            // Optional: this.navigateTo('/dashboard');
        }

        try {
            // route.view is the View Component (Object with .view() and .afterRender())
            const viewComponent = route.view;

            // Render HTML
            const html = await viewComponent.view();
            console.log('Rendering view for:', path);
            this.rootElement.innerHTML = html;

            // Execute Lifecycle Hook
            if (viewComponent.afterRender) viewComponent.afterRender();
        } catch (error) {
            console.error('Error rendering view:', error);
            this.rootElement.innerHTML = '<h1>Error loading page</h1><p>Check console for details.</p>';
        }
    }
}

export default Router;
