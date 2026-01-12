
export default {
    view: async () => `
        <div class="min-h-screen bg-slate-50 font-display pb-20">
            <!-- Hero Section -->
            <div class="relative bg-slate-900 border-b border-slate-200">
                <div class="absolute inset-0">
                    <img class="w-full h-full object-cover opacity-30 select-none" src="/hero-bg.jpg" alt="University Sports">
                    <div class="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/60 to-transparent"></div>
                </div>
                <div class="relative max-w-7xl mx-auto py-24 px-4 sm:py-32 sm:px-6 lg:px-8 text-center">
                    <h1 class="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl drop-shadow-md mb-6">
                        Find your perfect space
                    </h1>
                    <p class="mt-2max-w-xl mx-auto text-xl text-slate-300 font-light mb-10">
                        Reserve courts, equipment, and facilities instantly.
                    </p>

                    <!-- Central Search Bar -->
                    <div class="max-w-3xl mx-auto bg-white p-2 rounded-2xl shadow-xl flex flex-col sm:flex-row gap-2 animate-slide-up">
                        <div class="relative flex-grow group">
                            <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <span class="material-symbols-outlined text-slate-400">sports_tennis</span>
                            </div>
                            <select id="hero-sport-select" class="block w-full pl-10 pr-3 py-3 text-base border-transparent text-slate-900 focus:outline-none focus:ring-0 rounded-xl bg-slate-50 sm:bg-transparent font-medium hover:bg-slate-50 transition-colors appearance-none">
                                <option value="All">All Sports</option>
                                <option value="Badminton">Badminton Court</option>
                                <option value="Tennis">Tennis Court</option>
                                <option value="Gymnasium">Gymnasium</option>
                                <option value="Volleyball">Volleyball Court</option>
                                <option value="Swimming Pool">Swimming Pool</option>
                            </select>
                        </div>
                        <div class="w-px bg-slate-200 my-2 hidden sm:block"></div>
                        <div class="relative flex-grow group">
                            <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                <span class="material-symbols-outlined text-slate-400">calendar_today</span>
                            </div>
                            <input id="hero-date-input" type="date" class="block w-full pl-10 pr-3 py-3 text-base border-transparent text-slate-900 focus:outline-none focus:ring-0 rounded-xl bg-slate-50 sm:bg-transparent font-medium hover:bg-slate-50 transition-colors placeholders:text-slate-400">
                        </div>
                        <button id="hero-search-btn" class="bg-primary hover:bg-blue-600 text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-primary/30 transition-all active:scale-95 flex items-center justify-center gap-2">
                             Search
                        </button>
                    </div>
                </div>
            </div>

            <!-- Main Content Container -->
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 relative z-10">
                
                <!-- Quick Actions Grid -->
                <!-- ... (Rest of HTML identical) ... -->
                
                <!-- Quick Actions Grid -->
                <h2 class="text-lg font-bold text-slate-900 mb-6 flex items-center gap-2">
                    <span class="material-symbols-outlined text-primary">bolt</span> Quick Actions
                </h2>
                <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                     <!-- Action Card 1: Book Now -->
                    <a href="/reservation" data-link class="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all group relative overflow-hidden">
                        <div class="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                            <span class="material-symbols-outlined text-8xl text-blue-600 rotate-12">calendar_add_on</span>
                        </div>
                        <div class="h-12 w-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                            <span class="material-symbols-outlined text-2xl">calendar_month</span>
                        </div>
                        <h3 class="text-lg font-bold text-slate-900 mb-1">Book a Slot</h3>
                        <p class="text-sm text-slate-500 font-medium">Reserve courts & equipment</p>
                    </a>

                    <!-- Action Card 2: History -->
                    <a href="/history" data-link class="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all group relative overflow-hidden">
                        <div class="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                             <span class="material-symbols-outlined text-8xl text-indigo-600 rotate-12">history</span>
                        </div>
                        <div class="h-12 w-12 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                            <span class="material-symbols-outlined text-2xl">history</span>
                        </div>
                        <h3 class="text-lg font-bold text-slate-900 mb-1">My Bookings</h3>
                        <p class="text-sm text-slate-500 font-medium">View past & upcoming</p>
                    </a>

                    <!-- Action Card 3: Reviews -->
                    <a href="/reviews" data-link class="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all group relative overflow-hidden">
                        <div class="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                             <span class="material-symbols-outlined text-8xl text-violet-600 rotate-12">reviews</span>
                        </div>
                        <div class="h-12 w-12 rounded-xl bg-violet-50 text-violet-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                            <span class="material-symbols-outlined text-2xl">star</span>
                        </div>
                        <h3 class="text-lg font-bold text-slate-900 mb-1">Facility Reviews</h3>
                        <p class="text-sm text-slate-500 font-medium">See what others say</p>
                    </a>

                    <!-- Action Card 4: Help -->
                    <a href="/help" data-link class="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-1 transition-all group relative overflow-hidden">
                         <div class="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                             <span class="material-symbols-outlined text-8xl text-slate-600 rotate-12">support_agent</span>
                        </div>
                        <div class="h-12 w-12 rounded-xl bg-slate-100 text-slate-600 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                            <span class="material-symbols-outlined text-2xl">help_center</span>
                        </div>
                        <h3 class="text-lg font-bold text-slate-900 mb-1">Help & Support</h3>
                        <p class="text-sm text-slate-500 font-medium">Report issues or chat</p>
                    </a>
                </div>

                <!-- Trending / Browse Section -->
                <div class="flex items-center justify-between mb-6">
                     <h2 class="text-lg font-bold text-slate-900 flex items-center gap-2">
                        <span class="material-symbols-outlined text-primary">category</span> Browse by Sport
                    </h2>
                    <a href="#" class="text-sm font-bold text-primary hover:text-blue-700 transition-colors flex items-center gap-1">
                        View All <span class="material-symbols-outlined text-sm">arrow_forward</span>
                    </a>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    <!-- Sport Card 1: Badminton -->
                    <div class="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 group hover:shadow-lg transition-all cursor-pointer">
<div class="h-40 relative overflow-hidden group">
                            <img src="/badminton.png" alt="Badminton Court" class="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500">
                            <div class="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors"></div>
                             <div class="absolute bottom-4 left-4 text-white font-bold text-xl drop-shadow-md flex items-center gap-2">
                                <span class="material-symbols-outlined">sports_tennis</span> Badminton
                             </div>
                        </div>
                        <div class="p-5">
                            <div class="flex justify-between items-center mb-2">
                                <span class="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded-full">Available Now</span>
                                <div class="flex items-center gap-1 text-amber-500 text-xs font-bold">
                                    <span class="material-symbols-outlined text-[14px] fill-current">star</span> 4.9
                                </div>
                            </div>
                            <p class="text-slate-500 text-sm mb-4">Indoor courts with professional flooring. BWF standard.</p>
                            <button class="w-full py-2 rounded-lg border border-slate-200 text-slate-700 font-bold hover:bg-slate-50 transition-colors text-sm">Check Availability</button>
                        </div>
                    </div>

                    <!-- Sport Card 2: Tennis -->
                    <div class="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 group hover:shadow-lg transition-all cursor-pointer">
<div class="h-40 relative overflow-hidden group">
                            <img src="/tennis.png" alt="Tennis Court" class="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500">
                             <div class="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors"></div>
                             <div class="absolute bottom-4 left-4 text-white font-bold text-xl drop-shadow-md flex items-center gap-2">
                                <span class="material-symbols-outlined">sports_tennis</span> Tennis
                             </div>
                        </div>
                        <div class="p-5">
                            <div class="flex justify-between items-center mb-2">
                                <span class="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded-full">Available Now</span>
                                <div class="flex items-center gap-1 text-amber-500 text-xs font-bold">
                                    <span class="material-symbols-outlined text-[14px] fill-current">star</span> 4.8
                                </div>
                            </div>
                            <p class="text-slate-500 text-sm mb-4">Outdoor courts with night lighting. Perfect for singles or doubles.</p>
                            <button class="w-full py-2 rounded-lg border border-slate-200 text-slate-700 font-bold hover:bg-slate-50 transition-colors text-sm">Check Availability</button>
                        </div>
                    </div>

                    <!-- Sport Card 3: Volleyball -->
                    <div class="bg-white rounded-2xl overflow-hidden shadow-sm border border-slate-100 group hover:shadow-lg transition-all cursor-pointer">
<div class="h-40 relative overflow-hidden group">
                            <img src="/volleyball.png" alt="Volleyball Court" class="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500">
                             <div class="absolute inset-0 bg-black/40 group-hover:bg-black/30 transition-colors"></div>
                             <div class="absolute bottom-4 left-4 text-white font-bold text-xl drop-shadow-md flex items-center gap-2">
                                <span class="material-symbols-outlined">sports_volleyball</span> Volleyball
                             </div>
                        </div>
                        <div class="p-5">
                             <div class="flex justify-between items-center mb-2">
                                <span class="bg-red-100 text-red-700 text-xs font-bold px-2 py-1 rounded-full">Limited Slots</span>
                                <div class="flex items-center gap-1 text-amber-500 text-xs font-bold">
                                    <span class="material-symbols-outlined text-[14px] fill-current">star</span> 4.7
                                </div>
                            </div>
                            <p class="text-slate-500 text-sm mb-4">Indoor and outdoor courts available. Standard height nets.</p>
                            <button class="w-full py-2 rounded-lg border border-slate-200 text-slate-700 font-bold hover:bg-slate-50 transition-colors text-sm">Check Availability</button>
                        </div>
                    </div>

                </div>
            </div>

            <style>
            .material-symbols-outlined.fill-current {
                font-variation-settings: 'FILL' 1;
            }
             @keyframes slideUp {
                from { opacity: 0; transform: translateY(20px); }
                to { opacity: 1; transform: translateY(0); }
            }
            .animate-slide-up {
                animation: slideUp 0.6s ease-out forwards;
            }
            </style>
        </div>
    `,
    afterRender: () => {
        const btn = document.getElementById('hero-search-btn');
        const sportSelect = document.getElementById('hero-sport-select');
        const dateInput = document.getElementById('hero-date-input');

        btn.addEventListener('click', () => {
            const sport = sportSelect.value;
            const date = dateInput.value; // YYYY-MM-DD

            // Redirect with Params
            const outputDate = date ? date : new Date().toISOString().split('T')[0];
            const url = `/reservation?sport=${sport}&date=${outputDate}`;

            // Use history push provided by router if accessible, or just rely on router interception if we make it a link. 
            // Since we are inside a view and don't have direct access to the router instance easily without passing it down,
            // we will simpler trigger a click on a hidden link or use window.location if router handles popstate correctly.
            // Be safer: Use the global router logic by dispatching a custom event or simpler: use pushState manually to match Router behavior.

            history.pushState(null, null, url);
            // Manually trigger the router handler (since pushState doesn't trigger popstate)
            // Ideally Main.js or Router should expose a navigate function globally or on window.
            // For now, we dispatch a PopState event which our Router listens to.
            window.dispatchEvent(new PopStateEvent('popstate'));
        });
    }
};
