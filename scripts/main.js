import Router from './router.js';
import { store } from './store.js';

// Import Views (We will create these next)
import HomeView from './views/HomeView.js';
import DashboardView from './views/DashboardView.js';
import ReservationView from './views/ReservationView.js';
import HistoryView from './views/HistoryView.js';
import ReviewsView from './views/ReviewsView.js';
import HelpView from './views/HelpView.js';
import ProfileView from './views/ProfileView.js';

// Init Store
store.init();

// Force Rebuild Check
console.log('App Initialized');

// Define Routes
// Define Routes
const routes = {
    '/': { view: HomeView },
    '/dashboard': { view: DashboardView, protected: true },
    '/reservation': { view: ReservationView, protected: true },
    '/history': { view: HistoryView, protected: true },
    '/reviews': { view: ReviewsView }, // Publicly viewable
    '/help': { view: HelpView, protected: true },
    '/profile': { view: ProfileView, protected: true }
    // Add other routes as we build them
};

// Start Router
const router = new Router(routes);

// Initial Load
document.addEventListener('DOMContentLoaded', () => {
    router.handleRoute();
});

// Update Navbar based on state (Helper function)
export function updateNavbar() {
    const nav = document.getElementById('navbar');
    const user = store.state.user;

    if (user) {
        nav.style.display = 'block'; // Ensure visible if previously hidden
        // Calculate Unread Notifications
        const unreadCount = (store.state.notifications || []).filter(n => !n.read).length;

        nav.innerHTML = `
            <div class="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-50 font-display transition-all">
                <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div class="flex justify-between h-16">
                        <!-- Left Side: Logo & Links -->
                        <div class="flex">
                            <a href="/dashboard" class="flex-shrink-0 flex items-center gap-2 group" data-link>
                                <img src="/logo.png" alt="Logo" class="h-8 w-auto">
                            </a>
                            <div class="hidden sm:ml-8 sm:flex sm:space-x-1">
                                <a href="/dashboard" class="border-transparent text-slate-500 hover:border-primary hover:text-primary inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors" data-link>
                                    Dashboard
                                </a>
                                <a href="/reservation" class="border-transparent text-slate-500 hover:border-primary hover:text-primary inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors" data-link>
                                    Book Now
                                </a>
                                <a href="/history" class="border-transparent text-slate-500 hover:border-primary hover:text-primary inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors" data-link>
                                    My Bookings
                                </a>
                                <a href="/reviews" class="border-transparent text-slate-500 hover:border-primary hover:text-primary inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors" data-link>
                                    Reviews
                                </a>
                                <a href="/help" class="border-transparent text-slate-500 hover:border-primary hover:text-primary inline-flex items-center px-1 pt-1 border-b-2 text-sm font-medium transition-colors" data-link>
                                    Help
                                </a>
                            </div>
                        </div>

                        <!-- Right Side: User Profile & Mobile Menu Button -->
                        <div class="flex items-center gap-4">
                            <a href="/profile" data-link class="relative flex items-center gap-3 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-100 hover:bg-slate-100 transition-colors cursor-pointer group">
                                <div class="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors relative">
                                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                                        <circle cx="12" cy="7" r="4"></circle>
                                    </svg>
                                    ${unreadCount > 0 ? `<div class="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-[10px] text-white flex items-center justify-center font-bold border-2 border-white">${unreadCount}</div>` : ''}
                                </div>
                                <div class="hidden md:flex flex-col text-xs">
                                    <span class="font-bold text-slate-700">${user.name.split(' ')[0]}</span>
                                    <span class="text-slate-500 uppercase tracking-wider font-semibold" style="font-size: 0.65rem;">${user.type.toLowerCase()}</span>
                                </div>
                            </a>
                            <button id="logout-btn" class="hidden md:block p-2 text-slate-400 hover:text-red-600 transition-colors rounded-full hover:bg-red-50" title="Logout">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                                    <polyline points="16 17 21 12 16 7"></polyline>
                                    <line x1="21" y1="12" x2="9" y2="12"></line>
                                </svg>
                            </button>

                             <!-- Mobile Menu Button -->
                            <button id="mobile-menu-btn" class="sm:hidden p-2 rounded-md text-slate-400 hover:text-slate-500 hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary">
                                <span class="sr-only">Open menu</span>
                                <svg class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>

                <!-- Mobile Menu (Hidden by default) -->
                <div id="mobile-menu" class="hidden sm:hidden bg-white border-b border-slate-200 shadow-lg">
                    <div class="px-2 pt-2 pb-3 space-y-1">
                        <a href="/dashboard" class="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-primary hover:bg-slate-50" data-link>Dashboard</a>
                        <a href="/reservation" class="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-primary hover:bg-slate-50" data-link>Book Now</a>
                        <a href="/history" class="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-primary hover:bg-slate-50" data-link>My Bookings</a>
                        <a href="/reviews" class="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-primary hover:bg-slate-50" data-link>Reviews</a>
                        <a href="/help" class="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-primary hover:bg-slate-50" data-link>Help</a>
                        <a href="/profile" class="block px-3 py-2 rounded-md text-base font-medium text-slate-700 hover:text-primary hover:bg-slate-50" data-link>My Profile</a>
                        <button id="mobile-logout-btn" class="w-full text-left block px-3 py-2 rounded-md text-base font-medium text-red-600 hover:bg-red-50">Logout</button>
                    </div>
                </div>
            </div>
        `;

        // Logic for Mobile Menu
        const mobileBtn = document.getElementById('mobile-menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');

        // Close menu when clicking links
        if (mobileMenu) {
            const mobileLinks = mobileMenu.querySelectorAll('[data-link]');
            mobileLinks.forEach(link => {
                link.addEventListener('click', () => {
                    mobileMenu.classList.add('hidden');
                });
            });
        }

        if (mobileBtn && mobileMenu) {
            mobileBtn.addEventListener('click', () => {
                mobileMenu.classList.toggle('hidden');
            });
        }

        // Logout Logic
        const logoutActions = () => {
            store.logout();
            window.location.href = '/';
        };

        const logoutBtn = document.getElementById('logout-btn');
        const mobileLogoutBtn = document.getElementById('mobile-logout-btn');

        if (logoutBtn) logoutBtn.addEventListener('click', logoutActions);
        if (mobileLogoutBtn) mobileLogoutBtn.addEventListener('click', logoutActions);

    } else {
        // User is not logged in - Hide navbar completely (Branding is now in HomeView)
        nav.innerHTML = '';
        nav.style.display = 'none';

        /* 
        nav.innerHTML = `
            <div class="container nav-content">
                <a href="/" class="nav-brand" data-link>UTHM<span>STARS</span></a>
            </div>
        `;
        */
    }
}

// Listen for store updates to refresh navbar (e.g., new notifications)
window.addEventListener('store-update', updateNavbar);

// Initial Nav Render
updateNavbar();
