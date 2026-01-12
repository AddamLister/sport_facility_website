import { store } from '../store.js';

export default {
    view: async () => {
        const user = store.state.user || { name: 'Guest', type: 'Visitor' };
        const totalBookings = store.state.reservations.length;
        const upcomingBookings = store.state.reservations.filter(r => r.status !== 'Completed' && r.status !== 'Cancelled').length;

        return `
        <div class="profile-page font-display bg-background-light text-text-main w-full min-h-screen">
            
            <div class="max-w-4xl mx-auto px-4 md:px-6 lg:px-8 py-8">
                
                <!-- Back to Dashboard -->
                <a href="/dashboard" data-link class="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-primary font-bold mb-6 transition-colors">
                    <span class="material-symbols-outlined">arrow_back</span>
                    Back to Dashboard
                </a>

                <!-- Profile Header -->
                <div class="bg-white rounded-[32px] p-8 md:p-12 shadow-sm border border-slate-100 flex flex-col md:flex-row items-center gap-8 md:gap-12 relative overflow-hidden">
                    <!-- Decor Background -->
                    <div class="absolute top-0 right-0 w-64 h-64 bg-blue-50/50 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                    
                    <!-- Avatar -->
                    <div class="relative z-10 group">
                        <div class="w-32 h-32 md:w-40 md:h-40 rounded-full bg-gradient-to-br from-blue-50 to-indigo-50 border-4 border-white shadow-xl flex items-center justify-center text-primary relative overflow-hidden">
                            ${user.type === 'STUDENT'
                ? '<span class="material-symbols-outlined text-6xl">school</span>'
                : '<span class="material-symbols-outlined text-6xl">person</span>'}
                        </div>
                        <div class="absolute bottom-2 right-2 w-8 h-8 bg-green-500 border-4 border-white rounded-full"></div>
                    </div>

                    <!-- Info -->
                    <div class="text-center md:text-left z-10 flex-1">
                        <div class="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-primary text-xs font-bold uppercase tracking-wider mb-2">
                            ${user.type} ACCOUNT
                        </div>
                        <h1 class="text-3xl md:text-4xl font-black text-slate-900 mb-2">${user.name}</h1>
                        <p class="text-slate-500 font-medium text-lg">uthm.student@edu.my</p>
                        
                        <div class="flex items-center justify-center md:justify-start gap-6 mt-6">
                            <button class="px-6 py-2.5 bg-slate-900 hover:bg-black text-white rounded-xl font-bold transition-all shadow-lg hover:shadow-xl active:scale-95 text-sm">
                                Edit Profile
                            </button>
                            <button class="px-6 py-2.5 bg-white border border-slate-200 hover:bg-slate-50 text-slate-700 rounded-xl font-bold transition-all text-sm">
                                Change Password
                            </button>
                        </div>
                    </div>
                </div>

                <!-- Stats Grid -->
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
                    <div class="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
                        <div class="w-12 h-12 rounded-xl bg-blue-50 text-blue-500 flex items-center justify-center">
                            <span class="material-symbols-outlined">calendar_month</span>
                        </div>
                        <div>
                            <div class="text-2xl font-black text-slate-900">${totalBookings}</div>
                            <div class="text-xs font-bold text-slate-400 uppercase tracking-wide">Total Bookings</div>
                        </div>
                    </div>

                    <div class="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
                        <div class="w-12 h-12 rounded-xl bg-green-50 text-green-500 flex items-center justify-center">
                            <span class="material-symbols-outlined">event_available</span>
                        </div>
                        <div>
                            <div class="text-2xl font-black text-slate-900">${upcomingBookings}</div>
                            <div class="text-xs font-bold text-slate-400 uppercase tracking-wide">Upcoming</div>
                        </div>
                    </div>

                    <div class="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex items-center gap-4">
                        <div class="w-12 h-12 rounded-xl bg-orange-50 text-orange-500 flex items-center justify-center">
                            <span class="material-symbols-outlined">star</span>
                        </div>
                        <div>
                            <div class="text-2xl font-black text-slate-900">4.8</div>
                            <div class="text-xs font-bold text-slate-400 uppercase tracking-wide">Reputation</div>
                        </div>
                    </div>
                </div>

                <!-- Notifications & Account Settings -->
                <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
                    
                    <!-- Notifications -->
                    <div>
                        <h3 class="text-lg font-bold text-slate-900 mb-4">Recent Notifications</h3>
                        <div class="bg-white rounded-2xl border border-slate-100 shadow-sm divide-y divide-slate-100 overflow-hidden">
                            ${(store.state.notifications || []).length > 0 ? (store.state.notifications || []).map(notif => `
                                <div class="w-full flex items-start p-4 hover:bg-slate-50 transition-colors gap-4">
                                    <div class="w-10 h-10 rounded-lg shrink-0 flex items-center justify-center ${notif.type === 'success' ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'}">
                                        <span class="material-symbols-outlined">${notif.type === 'success' ? 'check_circle' : 'info'}</span>
                                    </div>
                                    <div>
                                        <div class="font-bold text-slate-900 text-sm mb-1">${notif.title}</div>
                                        <p class="text-xs text-slate-500 leading-relaxed mb-2">${notif.message}</p>
                                        <span class="text-[10px] font-bold text-slate-400 uppercase tracking-wide">${notif.date}</span>
                                    </div>
                                </div>
                            `).join('') : `
                                <div class="p-8 text-center text-slate-400">
                                    <span class="material-symbols-outlined text-4xl mb-2 opacity-50">notifications_off</span>
                                    <p class="text-sm font-medium">No recent notifications</p>
                                </div>
                            `}
                        </div>
                    </div>

                    <!-- Account Settings -->
                    <div>
                        <h3 class="text-lg font-bold text-slate-900 mb-4">Account Settings</h3>
                        <div class="bg-white rounded-2xl border border-slate-100 shadow-sm divide-y divide-slate-100 overflow-hidden">
                            <button class="w-full flex items-center justify-between p-4 hover:bg-slate-50 transition-colors text-left group">
                                <div class="flex items-center gap-4">
                                    <div class="w-10 h-10 rounded-lg bg-slate-100 text-slate-500 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                                        <span class="material-symbols-outlined">verified_user</span>
                                    </div>
                                    <div>
                                        <div class="font-bold text-slate-900 text-sm">Privacy & Security</div>
                                        <div class="text-xs text-slate-500">2FA and connected devices</div>
                                    </div>
                                </div>
                                <span class="material-symbols-outlined text-slate-400">chevron_right</span>
                            </button>
                             
                             <button class="w-full flex items-center justify-between p-4 hover:bg-slate-50 transition-colors text-left group">
                                <div class="flex items-center gap-4">
                                    <div class="w-10 h-10 rounded-lg bg-slate-100 text-slate-500 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-colors">
                                        <span class="material-symbols-outlined">payments</span>
                                    </div>
                                    <div>
                                        <div class="font-bold text-slate-900 text-sm">Payment Methods</div>
                                        <div class="text-xs text-slate-500">Manage cards and billing</div>
                                    </div>
                                </div>
                                <span class="material-symbols-outlined text-slate-400">chevron_right</span>
                            </button>
                        </div>
                    </div>

                </div>

            </div>
        </div>
        `;
    }
};
