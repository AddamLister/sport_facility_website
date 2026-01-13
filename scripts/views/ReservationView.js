import { store } from '../store.js';

export default {
    view: async () => {
        return `
        <!-- Main Content Layout -->
        <div class="reservation-page font-display bg-background-light text-text-main w-full min-h-screen flex flex-col">
            


            <div class="flex-1 max-w-[1400px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 p-4 md:p-6 lg:p-8">
                
                <!-- Left Sidebar -->
                <aside class="lg:col-span-3 flex flex-col gap-8">
                    
                    <!-- Back to Dashboard -->
                    <a href="/dashboard" data-link class="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-primary font-bold transition-colors">
                        <span class="material-symbols-outlined text-lg">arrow_back</span>
                        Back to Dashboard
                    </a>

                    <!-- Title Section -->
                    <div>
                        <h1 class="text-3xl font-black text-slate-900 mb-2">Book a Court</h1>
                        <p class="text-slate-500 font-medium">Find and reserve your spot instantly.</p>
                    </div>
                    
                    <!-- Mini Calendar -->
                    <div class="bg-white rounded-2xl shadow-sm border border-slate-100 p-6">
                        <div class="flex items-center justify-between mb-6">
                             <button id="mini-prev" class="p-1 hover:bg-slate-100 rounded-lg transition-colors text-slate-400">
                                <span class="material-symbols-outlined">chevron_left</span>
                            </button>
                            <h3 id="mini-month-year" class="text-sm font-bold text-slate-800">October 2023</h3>
                            <button id="mini-next" class="p-1 hover:bg-slate-100 rounded-lg transition-colors text-slate-400">
                                <span class="material-symbols-outlined">chevron_right</span>
                            </button>
                        </div>
                        <div class="grid grid-cols-7 text-center gap-y-2 text-xs font-bold text-slate-400 mb-2">
                            <span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span>
                        </div>
                        <div id="mini-calendar-grid" class="grid grid-cols-7 gap-1 text-center text-sm font-medium text-slate-700">
                            <!-- Injected JS -->
                        </div>
                    </div>

                    <!-- Facility Filter -->
                    <div>
                        <label class="block text-sm font-bold text-slate-900 mb-3">Facility</label>
                        <div class="relative">
                            <select id="facility-select" class="w-full appearance-none bg-white border border-slate-200 rounded-xl py-3 px-4 text-slate-700 font-medium focus:outline-none focus:ring-2 focus:ring-primary/20 cursor-pointer hover:border-slate-300 transition-colors">
                                <option>Volleyball Court</option>
                                <option>Badminton Court</option>
                                <option>Tennis Court</option>
                                <option>Swimming Pool</option>
                                <option>Gymnasium</option>
                            </select>
                            <span class="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">expand_more</span>
                        </div>
                    </div>

                     <!-- Category Filter -->
                    <div>
                        <label class="block text-sm font-bold text-slate-900 mb-3">Category</label>
                        <div class="space-y-2">
                            <button class="sport-filter-btn w-full text-left flex items-center gap-3 px-4 py-3 rounded-xl transition-all" data-sport="Badminton">
                                <span class="material-symbols-outlined">sports_tennis</span>
                                <span class="font-medium">Badminton</span>
                            </button>
                            <button class="sport-filter-btn w-full text-left flex items-center gap-3 px-4 py-3 rounded-xl transition-all" data-sport="Tennis">
                                <span class="material-symbols-outlined">sports_tennis</span>
                                <span class="font-medium">Tennis</span>
                            </button>
                            <button class="sport-filter-btn w-full text-left flex items-center gap-3 px-4 py-3 rounded-xl transition-all" data-sport="Volleyball">
                                <span class="material-symbols-outlined">sports_volleyball</span>
                                <span class="font-medium">Volleyball</span>
                            </button>
                             <button class="sport-filter-btn w-full text-left flex items-center gap-3 px-4 py-3 rounded-xl transition-all" data-sport="Swimming">
                                <span class="material-symbols-outlined">pool</span>
                                <span class="font-medium">Swimming</span>
                            </button>
                             <button class="sport-filter-btn w-full text-left flex items-center gap-3 px-4 py-3 rounded-xl transition-all" data-sport="Gym">
                                <span class="material-symbols-outlined">fitness_center</span>
                                <span class="font-medium">Gym</span>
                            </button>
                        </div>
                    </div>

                    <!-- Status Guide -->
                    <div class="bg-blue-50/50 p-6 rounded-2xl border border-blue-100/50">
                        <h3 class="text-sm font-bold text-slate-900 mb-4">Status Guide</h3>
                         <div class="space-y-3">
                            <div class="flex items-center gap-3">
                                <div class="w-5 h-5 rounded-md border border-slate-200 bg-white"></div>
                                <span class="text-sm text-slate-500 font-medium">Available</span>
                            </div>
                             <div class="flex items-center gap-3">
                                <div class="w-5 h-5 rounded-md border border-red-200 bg-red-50 relative overflow-hidden">
                                     <div class="absolute inset-0" style="background-image: repeating-linear-gradient(45deg, transparent, transparent 2px, #fecaca 2px, #fecaca 3px);"></div>
                                </div>
                                <span class="text-sm text-slate-500 font-medium">Booked</span>
                            </div>
                             <div class="flex items-center gap-3">
                                <div class="w-5 h-5 rounded-md bg-primary"></div>
                                <span class="text-sm text-slate-500 font-medium">Selected</span>
                            </div>
                        </div>
                    </div>
                </aside>

                <!-- Right Schedule Grid -->
                <section class="lg:col-span-9 flex flex-col h-full bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
                     
                     <!-- Grid Header -->
                     <!-- Grid Header -->
                     <div class="p-4 md:p-6 border-b border-slate-100 flex flex-col lg:flex-row items-center justify-between bg-white sticky top-0 z-10 gap-4">
                        <div class="flex flex-col md:flex-row items-center gap-4 w-full lg:w-auto">
                            <div class="flex items-center justify-between w-full md:w-auto gap-4">
                                <button class="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-sm font-bold transition-colors">Today</button>
                                <div class="flex items-center gap-1">
                                    <button id="week-prev" class="p-2 hover:bg-slate-100 text-slate-600 rounded-full transition-colors"><span class="material-symbols-outlined">chevron_left</span></button>
                                    <button id="week-next" class="p-2 hover:bg-slate-100 text-slate-600 rounded-full transition-colors"><span class="material-symbols-outlined">chevron_right</span></button>
                                </div>
                            </div>
                            <h2 id="current-week-label" class="text-lg md:text-xl font-bold text-slate-900 w-full text-center md:text-left md:w-auto">--</h2>
                        </div>
                        
                        <div class="flex items-center justify-between w-full lg:w-auto gap-4 pt-2 lg:pt-0 border-t lg:border-none border-slate-50">
                            <span class="text-sm font-bold text-slate-500">View Mode</span>
                            <div class="flex bg-slate-100 p-1 rounded-lg">
                                <button id="btn-view-week" class="p-1.5 rounded-md bg-white text-primary shadow-sm transition-all flex items-center gap-2 px-3"><span class="material-symbols-outlined text-xl">view_week</span> <span class="text-xs font-bold hidden sm:inline">Week</span></button>
                                <button id="btn-view-list" class="p-1.5 rounded-md text-slate-400 hover:text-slate-600 transition-all flex items-center gap-2 px-3"><span class="material-symbols-outlined text-xl">list</span> <span class="text-xs font-bold hidden sm:inline">List</span></button>
                            </div>
                        </div>
                     </div>

                     <!-- The Scrollable Grid -->
                     <div class="flex-1 overflow-auto relative custom-scrollbar flex flex-col">
                        <!-- Days Header (Sticky) -->
                        <div id="grid-header-days" class="grid grid-cols-8 min-w-[800px] border-b border-slate-100 sticky top-0 bg-white z-10 shadow-sm">
                            <!-- Time Col Header -->
                            <div class="p-4 border-r border-slate-100"></div>
                            <!-- 7 Days dynamic -->
                        </div>

                        <!-- Time Slots Body -->
                        <div id="grid-body-slots" class="grid grid-cols-8 min-w-[800px]">
                            <!-- Generated via JS -->
                        </div>
                     </div>
                </section>
            </div>
            
            <div id="modal-container"></div>
        </div>
        `;
    },
    afterRender: () => {
        // --- STATE ---
        let currentDate = new Date(); // The reference date for "Calendar"
        let currentWeekStart = getStartOfWeek(currentDate);
        let currentView = window.innerWidth < 768 ? 'list' : 'week'; // Default to list on mobile

        const params = new URLSearchParams(window.location.search);
        let selectedSport = params.get('sport') || 'Badminton';

        // Normalize params
        if (selectedSport.toLowerCase().includes('tennis')) selectedSport = 'Tennis';
        else if (selectedSport.toLowerCase().includes('volleyball')) selectedSport = 'Volleyball';
        else if (selectedSport.toLowerCase().includes('swimming')) selectedSport = 'Swimming';
        else if (selectedSport.toLowerCase().includes('gym')) selectedSport = 'Gym';
        else selectedSport = 'Badminton'; // Default

        // --- DOM ELEMENTS ---
        const miniMonthYear = document.getElementById('mini-month-year');
        const miniGrid = document.getElementById('mini-calendar-grid');
        const weekLabel = document.getElementById('current-week-label');
        const gridHeader = document.getElementById('grid-header-days');
        const gridBody = document.getElementById('grid-body-slots');
        const sportButtons = document.querySelectorAll('.sport-filter-btn');
        const btnViewWeek = document.getElementById('btn-view-week');
        const btnViewList = document.getElementById('btn-view-list');
        const facilitySelect = document.getElementById('facility-select');

        // Maps for syncing
        const sportToFacility = {
            'Badminton': 'Badminton Court',
            'Tennis': 'Tennis Court',
            'Volleyball': 'Volleyball Court',
            'Swimming': 'Swimming Pool',
            'Gym': 'Gymnasium'
        };

        const facilityToSport = {
            'Badminton Court': 'Badminton',
            'Tennis Court': 'Tennis',
            'Volleyball Court': 'Volleyball',
            'Swimming Pool': 'Swimming',
            'Gymnasium': 'Gym'
        };

        // --- HELPER FUNCTIONS ---

        function getStartOfWeek(date) {
            const d = new Date(date);
            const day = d.getDay();
            const diff = d.getDate() - day + (day === 0 ? -6 : 1); // Adjust when day is sunday
            return new Date(d.setDate(diff));
        }

        function addDays(date, days) {
            const result = new Date(date);
            result.setDate(result.getDate() + days);
            return result;
        }

        function formatDate(date) {
            return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
        }

        function formatTime(hour) {
            return `${hour.toString().padStart(2, '0')}:00`;
        }

        // --- RENDERERS ---

        function updateSportSelection() {
            sportButtons.forEach(btn => {
                const sport = btn.dataset.sport;
                if (sport === selectedSport) {
                    btn.className = 'sport-filter-btn w-full text-left flex items-center gap-3 px-4 py-3 rounded-xl transition-all bg-primary text-white shadow-lg shadow-primary/30';
                    btn.querySelector('.material-symbols-outlined').style.color = 'white';
                } else {
                    btn.className = 'sport-filter-btn w-full text-left flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-slate-600 hover:bg-slate-50';
                    btn.querySelector('.material-symbols-outlined').style.color = '#64748b'; // slate-500
                }
            });

            // Also sync the dropdown
            if (facilitySelect && sportToFacility[selectedSport]) {
                facilitySelect.value = sportToFacility[selectedSport];
            }
        }

        function renderMiniCalendar() {
            // Header
            miniMonthYear.textContent = currentDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

            // Generate Days
            miniGrid.innerHTML = '';
            const year = currentDate.getFullYear();
            const month = currentDate.getMonth();

            const firstDayOfMonth = new Date(year, month, 1).getDay();
            const daysInMonth = new Date(year, month + 1, 0).getDate();

            // Empty slots for prev month
            for (let i = 0; i < firstDayOfMonth; i++) {
                miniGrid.innerHTML += `<div></div>`;
            }

            // Days
            for (let i = 1; i <= daysInMonth; i++) {
                const d = new Date(year, month, i);
                const isSelected = d.toDateString() === currentDate.toDateString();

                let classes = 'h-8 w-8 flex items-center justify-center rounded-full cursor-pointer transition-all mx-auto text-sm';

                if (isSelected) {
                    classes += ' bg-primary text-white font-bold shadow-lg shadow-primary/30 transform scale-105';
                } else {
                    classes += ' text-slate-600 hover:bg-blue-50 hover:text-primary hover:font-bold';
                }

                const el = document.createElement('div');
                el.className = classes;
                el.textContent = i;
                el.onclick = () => {
                    currentDate = new Date(year, month, i);
                    currentWeekStart = getStartOfWeek(currentDate);
                    renderAll();
                };
                miniGrid.appendChild(el);
            }
        }

        function renderWeekHeader() {
            const endOfWeek = addDays(currentWeekStart, 6);
            weekLabel.textContent = `${formatDate(currentWeekStart)} — ${formatDate(endOfWeek).split(',')[0]} ${endOfWeek.getFullYear()}`; // Simplified logic

            // Generate Day Headers
            let headerHtml = `<div class="p-4 border-r border-slate-100 flex items-center justify-center text-xs font-bold text-slate-400">TIME</div>`;

            for (let i = 0; i < 7; i++) {
                const day = addDays(currentWeekStart, i);
                const isToday = day.toDateString() === new Date().toDateString();
                const dayName = day.toLocaleDateString('en-US', { weekday: 'short' }).toUpperCase();
                const dayNum = day.getDate();

                headerHtml += `
                    <div class="p-4 border-r border-slate-100 flex flex-col items-center justify-center gap-1 ${isToday ? 'bg-blue-50/50' : ''}">
                        <span class="text-[10px] font-bold tracking-wider ${isToday ? 'text-primary' : 'text-slate-400'}">${dayName}</span>
                        <span class="text-xl font-bold ${isToday ? 'text-primary' : 'text-slate-700'}">${dayNum}</span>
                    </div>
                `;
            }
            gridHeader.innerHTML = headerHtml;
        }

        function renderWeekGrid() {
            gridBody.innerHTML = '';
            const hours = Array.from({ length: 15 }, (_, i) => i + 7); // 7:00 to 21:00

            // Get bookings from store
            const existingBookings = store.state.reservations || [];

            hours.forEach(hour => {
                const timeLabel = formatTime(hour);

                // Time Column
                let rowHtml = `
                    <div class="h-20 border-r border-b border-slate-100 flex items-center justify-center text-xs font-medium text-slate-400 bg-white sticky left-0 z-10">
                        ${timeLabel}
                    </div>
                `;

                // 7 Days Columns
                for (let i = 0; i < 7; i++) {
                    const activeDate = addDays(currentWeekStart, i);
                    const dateStr = activeDate.toISOString().split('T')[0];
                    const isToday = activeDate.toDateString() === new Date().toDateString();

                    // Check Booking
                    // Simple check: match date + time + sport
                    const booking = existingBookings.find(b =>
                        b.date === dateStr &&
                        b.time === timeLabel &&
                        b.sport === selectedSport
                    );

                    let cellContent = '';
                    let cellClasses = `h-20 border-r border-b border-slate-100 transition-all relative group ${isToday ? 'bg-blue-50/30' : 'bg-white'}`;

                    if (booking) {
                        // BOOKED
                        cellClasses += ' bg-slate-50 cursor-not-allowed';
                        // Pattern overlay - RED style
                        cellContent = `
                            <div class="absolute inset-x-1 inset-y-1 rounded-lg bg-red-50 bg-[linear-gradient(45deg,transparent_25%,rgba(220,38,38,0.1)_25%,rgba(220,38,38,0.1)_50%,transparent_50%,transparent_75%,rgba(220,38,38,0.1)_75%,rgba(220,38,38,0.1)_100%)] bg-[length:10px_10px] border border-red-200 flex items-center justify-center">
                                <div class="bg-white/90 backdrop-blur-sm px-2 py-1 rounded shadow-sm border border-red-100">
                                    <span class="text-[10px] font-bold text-red-600 block leading-tight">BOOKED</span>
                                    <span class="text-[8px] text-red-400 block leading-tight">Reserved</span>
                                </div>
                            </div>
                        `;
                    } else if (Math.random() > 0.9) {
                        // Random maintenance for demo
                        cellClasses += ' bg-slate-50 cursor-not-allowed';
                        cellContent = `
                            <div class="absolute inset-x-1 inset-y-1 rounded-lg border border-slate-100 flex items-center justify-center bg-slate-50">
                                <span class="bg-white border border-slate-200 text-[10px] font-bold text-slate-400 px-2 py-1 rounded shadow-sm">Maintenance</span>
                            </div>
                        `;
                    } else {
                        // AVAILABLE
                        cellClasses += ' hover:bg-blue-50 cursor-pointer available-slot';
                        // Hover "Add" icon
                        cellContent = `
                            <div class="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <span class="material-symbols-outlined text-primary text-3xl drop-shadow-sm">add_circle</span>
                            </div>
                        `;
                    }

                    rowHtml += `<div class="${cellClasses}" data-date="${dateStr}" data-time="${timeLabel}">${cellContent}</div>`;
                }

                gridBody.innerHTML += rowHtml;
            });

            attachGridListeners();
        }

        function renderListView() {
            gridBody.innerHTML = '';

            // Re-use grid container but change layout
            // Or just clear gridHeader and render list in gridBody
            // Simpler: Just render a list of items for the week

            // Hide grid header days in list view? Or keep them?
            // Let's hide the day header for list view, it doesn't align
            gridHeader.style.display = 'none';

            // Find bookings for this week
            const bookings = [];
            const existingBookings = store.state.reservations || [];

            for (let i = 0; i < 7; i++) {
                const date = addDays(currentWeekStart, i);
                const dateStr = date.toISOString().split('T')[0];
                const dayBookings = existingBookings.filter(b => b.date === dateStr && b.sport === selectedSport);
                if (dayBookings.length) {
                    bookings.push({ date, items: dayBookings });
                }
            }

            if (bookings.length === 0) {
                gridBody.innerHTML = `
                    <div class="col-span-8 flex flex-col items-center justify-center py-20">
                        <div class="bg-slate-50 p-4 rounded-full mb-2">
                             <span class="material-symbols-outlined text-4xl text-slate-300">event_busy</span>
                        </div>
                        <p class="text-slate-500 font-bold">No bookings this week</p>
                    </div>
                `;
                return;
            }

            // Render List
            let listHtml = '<div class="col-span-8 p-6 space-y-4">';
            bookings.forEach(group => {
                listHtml += `
                    <div>
                        <h4 class="font-bold text-slate-900 mb-2 border-b border-slate-100 pb-1">${formatDate(group.date)}</h4>
                        <div class="space-y-2">
                            ${group.items.map(item => `
                                <div class="flex items-center gap-4 bg-white border border-slate-200 p-4 rounded-xl shadow-sm">
                                    <div class="bg-red-50 text-red-600 p-2 rounded-lg font-bold text-xs border border-red-100">
                                        ${item.time}
                                    </div>
                                    <div>
                                        <div class="font-bold text-slate-800">${item.facility}</div>
                                        <div class="text-xs text-slate-500">${item.status}</div>
                                    </div>
                                    <div class="ml-auto">
                                         <span class="px-2 py-1 rounded text-[10px] font-bold bg-slate-100 text-slate-600">Reserved</span>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                `;
            });
            listHtml += '</div>';
            gridBody.innerHTML = listHtml;
        }

        function renderAll() {
            updateSportSelection();
            renderMiniCalendar();

            // View Logic
            if (currentView === 'week') {
                gridHeader.style.display = 'grid'; // Restore
                gridBody.classList.add('min-w-[800px]'); // Ensure scrolling for grid
                renderWeekHeader();
                renderWeekGrid();

                // Update buttons state
                btnViewWeek.className = 'p-1.5 rounded-md bg-white text-primary shadow-sm transition-all flex items-center gap-2 px-3';
                btnViewList.className = 'p-1.5 rounded-md text-slate-400 hover:text-slate-600 transition-all flex items-center gap-2 px-3';
            } else {
                gridBody.classList.remove('min-w-[800px]'); // Remove scroll constraint for list
                renderListView();

                // Update buttons state
                btnViewList.className = 'p-1.5 rounded-md bg-white text-primary shadow-sm transition-all flex items-center gap-2 px-3';
                btnViewWeek.className = 'p-1.5 rounded-md text-slate-400 hover:text-slate-600 transition-all flex items-center gap-2 px-3';
            }
        }

        // --- INTERACTION ---
        function attachGridListeners() {
            document.querySelectorAll('.available-slot').forEach(slot => {
                slot.addEventListener('click', () => {
                    const { date, time } = slot.dataset;
                    openBookingModal(date, time);
                });
            });
        }

        function openBookingModal(date, time) {
            const equipmentMap = {
                'Badminton': 'Racket',
                'Tennis': 'Racket',
                'Volleyball': 'Ball',
                'Basketball': 'Ball',
                'Soccer': 'Ball',
                'Table Tennis': 'Paddle'
            };
            const equipmentName = equipmentMap[selectedSport];
            const hasRental = !!equipmentName;

            const modal = document.createElement('div');

            // Rental HTML snippet
            const rentalHtml = hasRental ? `
                <div class="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-100">
                    <div class="flex items-center gap-3">
                        <div class="h-10 w-10 rounded-lg bg-white border border-slate-200 flex items-center justify-center text-slate-500">
                            <span class="material-symbols-outlined">sports_handball</span>
                        </div>
                        <div>
                             <div class="font-bold text-slate-800 text-sm">Rent ${equipmentName}?</div>
                             <div class="text-xs text-slate-500 font-medium">Add to your booking</div>
                        </div>
                    </div>
                    <label class="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" id="rental-toggle" class="sr-only peer">
                        <div class="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary"></div>
                    </label>
                </div>
            ` : '';

            modal.innerHTML = `
                <div class="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 backdrop-blur-[2px] animate-fade-in p-4">
                    <div class="bg-white w-full max-w-sm rounded-[24px] shadow-2xl overflow-hidden animate-slide-up relative">
                        
                        <!-- Header -->
                        <div class="bg-gradient-to-br from-blue-50 to-white p-6 border-b border-blue-100 flex justify-between items-start">
                            <div>
                                <h3 class="text-lg font-black text-slate-900">Confirm Booking</h3>
                                <p class="text-sm text-slate-500 font-medium">Verify your session details</p>
                            </div>
                            <button id="close-modal-btn" class="p-1 hover:bg-white rounded-full transition-colors text-slate-400 hover:text-slate-600">
                                <span class="material-symbols-outlined">close</span>
                            </button>
                        </div>
                        
                        <!-- Body -->
                        <div class="p-6 space-y-6">
                            
                            <!-- Detail Cards -->
                            <div class="space-y-3">
                                <div class="flex items-center gap-4 p-4 rounded-2xl bg-white border border-slate-100 shadow-sm">
                                    <div class="h-12 w-12 rounded-xl bg-blue-50 text-primary flex items-center justify-center">
                                        <span class="material-symbols-outlined">calendar_today</span>
                                    </div>
                                    <div>
                                        <div class="text-xs font-bold text-slate-400 uppercase tracking-wide">Date</div>
                                        <div class="font-bold text-slate-800">${new Date(date).toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}</div>
                                    </div>
                                </div>

                                 <div class="flex items-center gap-4 p-4 rounded-2xl bg-white border border-slate-100 shadow-sm">
                                    <div class="h-12 w-12 rounded-xl bg-orange-50 text-orange-500 flex items-center justify-center">
                                        <span class="material-symbols-outlined">schedule</span>
                                    </div>
                                    <div>
                                        <div class="text-xs font-bold text-slate-400 uppercase tracking-wide">Time</div>
                                        <div class="font-bold text-slate-800">${time} - ${parseInt(time) + 1}:00</div>
                                    </div>
                                </div>

                                <div class="flex items-center gap-4 p-4 rounded-2xl bg-white border border-slate-100 shadow-sm">
                                    <div class="h-12 w-12 rounded-xl bg-purple-50 text-purple-500 flex items-center justify-center">
                                        <span class="material-symbols-outlined">location_on</span>
                                    </div>
                                    <div>
                                        <div class="text-xs font-bold text-slate-400 uppercase tracking-wide">Facility</div>
                                        <div class="font-bold text-slate-800">${selectedSport} Court 1</div>
                                    </div>
                                </div>
                            </div>
                            
                            <!-- Rental Option -->
                            ${rentalHtml}

                            <!-- Footer / Price -->
                            <div class="flex items-center justify-between pt-2">
                                <div class="text-slate-500 font-medium text-sm">Total</div>
                                <div class="text-xl font-black text-slate-900">Free</div>
                            </div>

                            <!-- Action -->
                            <button id="confirm-btn" class="w-full py-4 bg-primary hover:bg-primary-hover active:scale-[0.98] transition-all rounded-xl text-white font-bold shadow-lg shadow-primary/25 flex items-center justify-center gap-2">
                                Confirm Reservation
                                <span class="material-symbols-outlined text-lg">arrow_forward</span>
                            </button>
                        </div>
                    </div>
                </div>
            `;

            document.body.appendChild(modal);

            // Handlers
            modal.querySelector('#close-modal-btn').onclick = () => modal.remove();

            modal.querySelector('#confirm-btn').onclick = () => {
                const rentalChecked = hasRental ? modal.querySelector('#rental-toggle').checked : false;

                store.addReservation({
                    sport: selectedSport,
                    facility: `${selectedSport} Court 1`,
                    date: date,
                    time: time,
                    rental: rentalChecked ? equipmentName : null
                });

                // Trigger Notification
                store.addNotification({
                    title: 'Booking Confirmed',
                    message: `You successfully booked ${selectedSport} Court 1 for ${new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} at ${time}.`,
                    type: 'success'
                });

                modal.remove();

                // Success Modal
                const successModal = document.createElement('div');
                successModal.innerHTML = `
                <div class="fixed inset-0 z-[60] flex items-center justify-center bg-slate-900/40 backdrop-blur-[2px] animate-fade-in p-4">
                    <div class="bg-white w-full max-w-sm rounded-[32px] shadow-2xl overflow-hidden animate-bounce-in p-8 text-center relative">
                        
                        <div class="w-20 h-20 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-6 text-green-500 relative">
                            <span class="material-symbols-outlined text-5xl">check_circle</span>
                            <div class="absolute inset-0 border-4 border-green-100 rounded-full animate-ping-slow"></div>
                        </div>

                        <h3 class="text-2xl font-black text-slate-900 mb-2">Booking Confirmed!</h3>
                        <p class="text-slate-500 font-medium mb-8">
                            Your reservation for <strong>${selectedSport}</strong> has been successfully placed.
                            ${rentalChecked ? `<br><span class="text-sm text-orange-500 font-bold mt-2 inline-block"><span class="material-symbols-outlined align-middle text-base mr-1">check</span> Includes ${equipmentName} Rental</span>` : ''}
                        </p>

                        <button id="success-close-btn" class="w-full py-3.5 bg-slate-900 hover:bg-black text-white rounded-2xl font-bold transition-all shadow-lg hover:shadow-xl active:scale-95">
                            Done
                        </button>
                    </div>
                </div>
                `;
                document.body.appendChild(successModal);

                successModal.querySelector('#success-close-btn').onclick = () => {
                    successModal.remove();
                };

                renderWeekGrid(); // Refresh grid
            };
        }

        // --- LISTENERS ---

        // Navigation
        document.getElementById('mini-prev').onclick = () => {
            currentDate.setMonth(currentDate.getMonth() - 1);
            renderAll();
        };

        document.getElementById('mini-next').onclick = () => {
            currentDate.setMonth(currentDate.getMonth() + 1);
            renderAll();
        };

        document.getElementById('week-prev').onclick = () => {
            currentWeekStart = addDays(currentWeekStart, -7);
            currentDate = new Date(currentWeekStart); // Sync mini calendar
            renderAll();
        };

        document.getElementById('week-next').onclick = () => {
            currentWeekStart = addDays(currentWeekStart, 7);
            currentDate = new Date(currentWeekStart); // Sync mini calendar
            renderAll();
        };

        // Sport Selection
        sportButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                selectedSport = btn.dataset.sport;
                renderAll();
            });
        });


        // Facility Dropdown Listener
        if (facilitySelect) {
            facilitySelect.addEventListener('change', (e) => {
                const facility = e.target.value;
                const sport = facilityToSport[facility];
                if (sport) {
                    selectedSport = sport;
                    renderAll();
                }
            });
        }

        // View Toggle Listeners
        if (btnViewWeek && btnViewList) {
            btnViewWeek.addEventListener('click', () => {
                currentView = 'week';
                renderAll();
            });

            btnViewList.addEventListener('click', () => {
                currentView = 'list';
                renderAll();
            });
        }

        // Initial Render
        renderAll();
    }
}
