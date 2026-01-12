import { store } from '../store.js';

export default {
    view: async () => {
        return `
        <div class="history-page font-display bg-background-light text-text-main w-full min-h-screen">
            
            <!-- Navbar will be injected by main.js in the #navbar div -->

            <div class="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8">
                
                <!-- Back to Dashboard -->
                <!-- Back to Dashboard -->
                <a href="/dashboard" data-link class="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-primary font-bold mb-6 transition-colors">
                    <span class="material-symbols-outlined">arrow_back</span>
                    Back to Dashboard
                </a>

                <!-- Page Header -->
                <div class="mb-8">
                    <h1 class="text-3xl font-black text-slate-900 mb-2">My Reservations</h1>
                    <p class="text-slate-500 font-medium">Manage your upcoming activities and review your booking history.</p>
                </div>

                <!-- Stats Cards -->
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                    <div class="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between h-32 relative overflow-hidden group">
                        <div class="flex items-center gap-3 z-10">
                             <div class="bg-blue-50 p-2 rounded-lg text-primary"><span class="material-symbols-outlined">calendar_month</span></div>
                             <span class="text-xs font-bold text-slate-400 tracking-widest uppercase">Upcoming</span>
                        </div>
                        <div class="text-4xl font-black text-slate-900 z-10" id="stat-upcoming">--</div>
                        <!-- Decor -->
                        <span class="material-symbols-outlined absolute -right-4 -bottom-4 text-9xl text-slate-50 opacity-50 group-hover:scale-110 transition-transform duration-500">event</span>
                    </div>

                    <div class="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between h-32 relative overflow-hidden group">
                         <div class="flex items-center gap-3 z-10">
                             <div class="bg-slate-50 p-2 rounded-lg text-slate-500"><span class="material-symbols-outlined">history</span></div>
                             <span class="text-xs font-bold text-slate-400 tracking-widest uppercase">Completed</span>
                        </div>
                        <div class="text-4xl font-black text-slate-900 z-10" id="stat-completed">--</div>
                         <!-- Decor -->
                        <span class="material-symbols-outlined absolute -right-4 -bottom-4 text-9xl text-slate-50 opacity-50 group-hover:scale-110 transition-transform duration-500">schedule</span>
                    </div>
                </div>

                <!-- Filters & Controls -->
                <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
                    <!-- Tabs -->
                    <div class="bg-slate-100/80 p-1 rounded-xl inline-flex self-start">
                        <button class="px-6 py-2 rounded-lg text-sm font-bold transition-all shadow-sm bg-white text-primary" id="tab-upcoming">Upcoming</button>
                        <button class="px-6 py-2 rounded-lg text-sm font-bold transition-all text-slate-500 hover:text-slate-700" id="tab-history">History</button>
                    </div>

                    <!-- Filter -->
                    <div class="relative group">
                        <select id="facility-filter" class="appearance-none bg-white pl-10 pr-10 py-2.5 rounded-xl text-sm font-bold text-slate-600 border border-slate-200 hover:border-slate-300 focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all cursor-pointer shadow-sm">
                            <option value="All">All Facilities</option>
                            <option value="Badminton">Badminton Court</option>
                            <option value="Tennis">Tennis Court</option>
                            <option value="Volleyball">Volleyball Court</option>
                            <option value="Swimming">Swimming Pool</option>
                            <option value="Gym">Gymnasium</option>
                        </select>
                        <span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-hover:text-primary transition-colors text-lg">filter_list</span>
                        <span class="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none text-lg">expand_more</span>
                    </div>
                </div>

                <!-- Reservations Grid -->
                <div id="reservations-grid" class="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <!-- Cards Injected Here -->
                </div>

                 <!-- Empty State (Hidden by default) -->
                <div id="empty-state" class="hidden flex-col items-center justify-center py-16 text-center">
                    <div class="bg-slate-50 p-6 rounded-full mb-4">
                        <span class="material-symbols-outlined text-4xl text-slate-300">calendar_today</span>
                    </div>
                    <h3 class="text-lg font-bold text-slate-900 mb-1">No reservations found</h3>
                    <p class="text-slate-500 max-w-xs mx-auto mb-6">You don't have any bookings in this category yet.</p>
                    <a href="/reservation" data-link class="btn bg-primary hover:bg-primary-hover text-white rounded-xl px-6 py-3 font-bold transition-all shadow-lg shadow-primary/25">
                        Book a Court
                    </a>
                </div>

            </div>
            
            <div id="modal-container"></div>
        </div>
        `;
    },
    afterRender: () => {
        let activeTab = 'Upcoming';
        let activeFilter = 'All';
        const grid = document.getElementById('reservations-grid');
        const emptyState = document.getElementById('empty-state');
        const statUpcoming = document.getElementById('stat-upcoming');
        const statCompleted = document.getElementById('stat-completed');

        const tabUpcoming = document.getElementById('tab-upcoming');
        const tabHistory = document.getElementById('tab-history');
        const facilityFilter = document.getElementById('facility-filter');

        // Helpers
        const getTagColor = (status) => {
            if (status === 'Confirmed') return 'bg-green-100 text-green-700 border-green-200';
            if (status === 'Pending Approval') return 'bg-amber-100 text-amber-700 border-amber-200';
            if (status === 'Completed') return 'bg-slate-100 text-slate-600 border-slate-200';
            return 'bg-slate-100 text-slate-600';
        };

        const getSportImage = (res) => {
            if (res.image) return res.image;
            if (res.sport.includes('Tennis')) return 'assets/tennis_court.png';
            if (res.sport.includes('Badminton')) return 'assets/badminton_court.png';
            if (res.sport.includes('Basketball')) return 'assets/basketball_court.png';
            if (res.sport.includes('Gym')) return 'assets/gym_room.png';
            if (res.sport.includes('Pool') || res.sport.includes('Swim')) return 'https://images.unsplash.com/photo-1600965962102-9d260a71890d?q=80&w=200';
            return 'https://images.unsplash.com/photo-1626224583764-84786071963f?q=80&w=200'; // Default
        };

        const showBookingDetails = (res) => {
            const modalContainer = document.getElementById('modal-container');
            const imgSrc = getSportImage(res);

            modalContainer.innerHTML = `
                <div class="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-[2px] animate-fade-in p-4">
                    <div class="bg-white w-full max-w-md rounded-[24px] shadow-2xl overflow-hidden animate-slide-up relative">
                         <!-- Header -->
                        <div class="bg-gradient-to-br from-blue-50 to-white p-6 border-b border-blue-100 flex justify-between items-start">
                            <div>
                                <h3 class="text-xl font-black text-slate-900">Booking Details</h3>
                                <div class="flex items-center gap-2 mt-1">
                                    <span class="text-sm text-slate-500 font-medium">ID: #${res.id}</span>
                                     <div class="px-2 py-0.5 rounded-full text-[10px] uppercase font-bold border ${getTagColor(res.status)}">
                                        ${res.status}
                                    </div>
                                </div>
                            </div>
                            <button id="close-modal-btn" class="p-1 hover:bg-white rounded-full transition-colors text-slate-400 hover:text-slate-600">
                                <span class="material-symbols-outlined">close</span>
                            </button>
                        </div>
                        
                        <div class="p-6 space-y-4">
                            <!-- Image -->
                            <div class="h-40 w-full rounded-xl overflow-hidden relative shadow-sm">
                                <img src="${imgSrc}" class="absolute inset-0 w-full h-full object-cover">
                                <div class="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-4">
                                    <p class="text-white font-bold text-lg">${res.sport}</p>
                                </div>
                            </div>

                            <!-- Info Grid -->
                            <div class="grid grid-cols-2 gap-4">
                                <div class="bg-slate-50 p-3 rounded-xl border border-slate-100">
                                    <p class="text-xs text-slate-400 font-bold uppercase mb-1">Facility</p>
                                    <p class="font-bold text-slate-800 text-sm">${res.facility}</p>
                                </div>
                                <div class="bg-slate-50 p-3 rounded-xl border border-slate-100">
                                    <p class="text-xs text-slate-400 font-bold uppercase mb-1">Duration</p>
                                    <p class="font-bold text-slate-800 text-sm">90 Minutes</p>
                                </div>
                                 <div class="bg-slate-50 p-3 rounded-xl border border-slate-100">
                                    <p class="text-xs text-slate-400 font-bold uppercase mb-1">Date</p>
                                    <p class="font-bold text-slate-800 text-sm">${res.date}</p>
                                </div>
                                 <div class="bg-slate-50 p-3 rounded-xl border border-slate-100">
                                    <p class="text-xs text-slate-400 font-bold uppercase mb-1">Time</p>
                                    <p class="font-bold text-slate-800 text-sm">${res.time}</p>
                                </div>
                                ${res.rental ? `
                                <div class="bg-slate-50 p-3 rounded-xl border border-slate-100 col-span-2 flex items-center gap-3">
                                    <div class="h-8 w-8 rounded-lg bg-orange-50 text-orange-500 flex items-center justify-center">
                                        <span class="material-symbols-outlined text-lg">sports_handball</span>
                                    </div>
                                    <div>
                                        <p class="text-xs text-slate-400 font-bold uppercase leading-none mb-1">Extras</p>
                                        <p class="font-bold text-slate-800 text-sm leading-none">Includes ${res.rental} Rental</p>
                                    </div>
                                </div>
                                ` : ''}
                            </div>

                            <!-- Actions -->
                             ${res.status !== 'Completed' && res.status !== 'Cancelled' ? `
                                <div class="pt-4 border-t border-slate-100">
                                    <button id="modal-cancel-btn" class="w-full py-3 border border-red-200 text-red-600 bg-red-50 hover:bg-red-100 rounded-xl font-bold transition-colors">
                                        Cancel Reservation
                                    </button>
                                </div>
                             ` : ''}
                        </div>
                    </div>
                </div>
             `;

            // Listeners
            document.getElementById('close-modal-btn').onclick = () => modalContainer.innerHTML = '';
            const cancelBtn = document.getElementById('modal-cancel-btn');
            if (cancelBtn) {
                cancelBtn.onclick = () => {
                    if (confirm('Confirm cancellation?')) {
                        res.status = 'Cancelled';
                        modalContainer.innerHTML = '';
                        renderGrid();
                    }
                };
            }
        };

        const renderGrid = () => {
            const allReservations = store.state.reservations || [];

            // Filter logic
            // Filter logic
            const filtered = allReservations.filter(r => {
                // 1. Tab Filter
                let tabMatch = false;
                if (activeTab === 'Upcoming') {
                    tabMatch = r.status === 'Confirmed' || r.status === 'Pending Approval';
                } else {
                    tabMatch = r.status === 'Completed' || r.status === 'Cancelled';
                }

                // 2. Facility Filter
                let facilityMatch = true;
                if (activeFilter !== 'All') {
                    facilityMatch = r.sport.includes(activeFilter) || r.facility.includes(activeFilter);
                }

                return tabMatch && facilityMatch;
            });

            // Update Stats
            statUpcoming.textContent = allReservations.filter(r => r.status !== 'Completed' && r.status !== 'Cancelled').length;
            statCompleted.textContent = allReservations.filter(r => r.status === 'Completed').length;

            grid.innerHTML = '';

            if (filtered.length === 0) {
                grid.classList.add('hidden');
                emptyState.classList.remove('hidden');
                emptyState.classList.add('flex');
            } else {
                grid.classList.remove('hidden');
                emptyState.classList.add('hidden');
                emptyState.classList.remove('flex');

                filtered.forEach(res => {
                    const card = document.createElement('div');
                    card.className = 'bg-white rounded-2xl border border-slate-100 shadow-sm p-4 flex flex-col md:flex-row gap-6 hover:shadow-md transition-shadow animate-fade-in group';

                    const imgSrc = getSportImage(res);

                    card.innerHTML = `
                        <div class="w-full md:w-48 h-48 md:h-auto flex-shrink-0 relative overflow-hidden rounded-xl">
                            <img src="${imgSrc}" class="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt="${res.sport}">
                        </div>
                        
                        <div class="flex-1 flex flex-col justify-center py-2">
                             <div class="flex justify-between items-start mb-2">
                                <h3 class="text-lg font-bold text-slate-900">${res.facility}</h3>
                                <div class="px-2.5 py-1 rounded-full text-[10px] uppercase font-bold border ${getTagColor(res.status)} flex items-center gap-1">
                                    <div class="w-1.5 h-1.5 rounded-full bg-current"></div>
                                    ${res.status}
                                </div>
                             </div>
                             
                             <div class="space-y-3 mb-6">
                                <div class="flex items-center gap-2 text-slate-500 text-sm font-medium">
                                    <span class="material-symbols-outlined text-lg">calendar_today</span>
                                    ${res.date}
                                </div>
                                <div class="flex items-center gap-2 text-primary text-sm font-bold">
                                    <span class="material-symbols-outlined text-lg">schedule</span>
                                    ${res.time}
                                </div>
                             </div>

                             <div class="flex items-center gap-3 mt-auto">
                                <button class="flex-1 bg-primary hover:bg-primary-hover text-white py-2.5 rounded-lg text-sm font-bold transition-colors shadow-sm shadow-primary/20" data-view-id="${res.id}">
                                    View Details
                                </button>
                                ${activeTab === 'Upcoming' ? `
                                <button class="px-4 py-2.5 text-slate-400 hover:text-red-500 font-bold text-sm transition-colors" data-cancel-id="${res.id}">
                                    Cancel
                                </button>
                                ` : ''}
                             </div>
                        </div>
                    `;

                    // Handle View Details
                    const viewBtn = card.querySelector('[data-view-id]');
                    if (viewBtn) {
                        viewBtn.addEventListener('click', () => {
                            showBookingDetails(res);
                        });
                    }

                    // Handle Cancel
                    const cancelBtn = card.querySelector('[data-cancel-id]');
                    if (cancelBtn) {
                        cancelBtn.addEventListener('click', () => {
                            if (confirm('Are you sure you want to cancel this booking?')) {
                                res.status = 'Cancelled';
                                renderGrid(); // Re-render
                            }
                        });
                    }

                    grid.appendChild(card);
                });
            }
        };

        // Tab Switching
        tabUpcoming.addEventListener('click', () => {
            activeTab = 'Upcoming';
            tabUpcoming.className = 'px-6 py-2 rounded-lg text-sm font-bold transition-all shadow-sm bg-white text-primary';
            tabHistory.className = 'px-6 py-2 rounded-lg text-sm font-bold transition-all text-slate-500 hover:text-slate-700';
            renderGrid();
        });

        tabHistory.addEventListener('click', () => {
            activeTab = 'History';
            tabHistory.className = 'px-6 py-2 rounded-lg text-sm font-bold transition-all shadow-sm bg-white text-primary';
            tabUpcoming.className = 'px-6 py-2 rounded-lg text-sm font-bold transition-all text-slate-500 hover:text-slate-700';
            renderGrid();
        });

        // Filter Listener
        if (facilityFilter) {
            facilityFilter.addEventListener('change', (e) => {
                activeFilter = e.target.value;
                renderGrid();
            });
        }

        // Init
        renderGrid();
    }
};
