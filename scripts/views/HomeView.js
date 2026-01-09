
import Modal from '../utils/Modal.js';

export default {
    view: async () => `
        <div class="min-h-screen w-full relative font-display text-slate-800 overflow-hidden flex items-center justify-center">
            
            <!-- Full Screen Background -->
            <div class="absolute inset-0 z-0">
                <img src="/hero-bg.jpg" alt="Campus Life" class="w-full h-full object-cover">
                <!-- Dark Overlay for Readability -->
                <div class="absolute inset-0 bg-slate-900/70 backdrop-blur-[2px]"></div>
                <div class="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-slate-900/50"></div>
            </div>

            <!-- Main Content Container -->
            <div class="relative z-10 w-full max-w-7xl mx-auto p-6 lg:p-12 flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-24">
                
                <!-- Left Side: Hero Text (Glass Container) -->
                <div class="flex-1 lg:max-w-xl animate-fade-in">
                    <div class="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-8 lg:p-10 shadow-2xl">
                        <div class="flex items-center justify-between gap-4 mb-10 pr-4">
                            <div class="flex items-center gap-6">
                                <img src="/logo.png" alt="UTHM Logo" class="h-20 sm:h-24 w-auto drop-shadow-md">
                                <div class="w-px h-20 bg-white/30 hidden sm:block"></div>
                            </div>
                            <img src="/sports-icons.png" alt="Sports Icons" class="h-32 sm:h-40 w-auto drop-shadow-md object-contain -mr-4"> 
                        </div>
                        
                        <h1 class="text-4xl lg:text-5xl font-black tracking-tight leading-[1.1] text-white mb-6 drop-shadow-sm">
                            Sistem Tempahan Alatan & <span class="text-blue-300">Ruang Sukan (STARS)</span>
                        </h1>
                        
                        <p class="text-lg text-blue-50/90 font-medium leading-relaxed mb-8">
                            Book sports facilities and equipment with ease. Manage your activities efficiently with the UTHM Sports Centre.
                        </p>

                        <div class="flex flex-wrap justify-center lg:justify-start gap-3">
                            <button id="btn-manual" class="px-5 py-2.5 rounded-xl bg-white text-slate-900 hover:bg-blue-50 transition-all text-sm font-bold flex items-center gap-2 shadow-lg hover:shadow-xl active:scale-95">
                                 <span class="material-symbols-outlined text-[20px]">menu_book</span> 
                                 User Manual
                            </button>
                            <button id="btn-rules" class="px-5 py-2.5 rounded-xl border-2 border-white/30 text-white hover:bg-white/10 transition-all text-sm font-bold flex items-center gap-2">
                                 <span class="material-symbols-outlined text-[20px]">gavel</span> 
                                 User Rules
                            </button>
                        </div>
                    </div>
                </div>

                <!-- Right Side: Login Card (Floating) -->
                <div class="w-full max-w-[420px] animate-slide-up">
                    <div class="bg-white/95 backdrop-blur-xl p-8 rounded-3xl shadow-2xl border border-white/50">
                        <div class="text-center mb-8">
                            <h2 class="text-2xl font-bold tracking-tight text-slate-900">
                                Welcome Back
                            </h2>
                            <p class="text-sm text-slate-500 mt-1">
                                Login to manage your bookings
                            </p>
                        </div>

                        <!-- User Type Toggle -->
                        <div class="p-1.5 bg-slate-100 rounded-xl grid grid-cols-2 gap-1 mb-6">
                            <button id="card-student" class="flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-sm font-bold transition-all shadow-sm ring-1 ring-black/5 active-type-btn">
                                <span class="material-symbols-outlined text-[18px]">school</span>
                                Student
                            </button>
                            <button id="card-staff" class="flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg text-sm font-medium text-slate-500 hover:text-slate-700 transition-all">
                                <span class="material-symbols-outlined text-[18px]">badge</span>
                                Staff
                            </button>
                        </div>

                        <!-- Login Form -->
                        <form id="login-form" class="space-y-5">
                            <div class="space-y-1.5">
                                <label id="label-id" class="text-xs font-bold text-slate-700 ml-1 uppercase tracking-wide">Student ID</label>
                                <div class="relative group">
                                    <span class="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors">id_card</span>
                                    <input id="input-id" type="text" placeholder="Enter student ID" required 
                                        class="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all">
                                </div>
                            </div>

                            <div class="space-y-1.5">
                                <div class="flex justify-between items-center ml-1">
                                    <label class="text-xs font-bold text-slate-700 uppercase tracking-wide">Password</label>
                                    <a href="#" class="text-xs font-semibold text-primary hover:text-blue-700 transition-colors">Forgot Password?</a>
                                </div>
                                <div class="relative group">
                                    <span class="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-primary transition-colors">lock</span>
                                    <input type="password" placeholder="Enter your password" required 
                                        class="w-full pl-11 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm font-medium text-slate-900 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-primary focus:ring-4 focus:ring-primary/10 transition-all">
                                    <button type="button" class="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors">
                                        <span class="material-symbols-outlined text-[20px]">visibility</span>
                                    </button>
                                </div>
                            </div>

                            <button type="submit" id="btn-submit" class="w-full bg-primary hover:bg-blue-600 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-primary/25 hover:shadow-primary/40 active:scale-[0.98] transition-all flex items-center justify-center gap-2 group mt-2">
                                <span>Login</span>
                                <span class="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward</span>
                            </button>
                        </form>
                    </div>
                </div>
            </div>

            <!-- Footer absolute bottom -->
            <div class="absolute bottom-6 w-full text-center z-20">
                 <p class="text-xs text-white/40 font-medium">
                    &copy; 2025 UTHM Sports Centre. All rights reserved.
                </p>
            </div>

            <style>
                .active-type-btn {
                    background-color: white !important;
                    color: #0f172a !important;
                    box-shadow: 0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1) !important;
                }
                @keyframes slideUp {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-slide-up {
                    animation: slideUp 0.6s ease-out forwards;
                }
                @keyframes fadeIn {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                .animate-fade-in {
                    animation: fadeIn 0.8s ease-out forwards;
                }
            </style>
        </div>
    `,
    afterRender: () => {
        // Modal Logic
        document.getElementById('btn-manual').addEventListener('click', () => {
            Modal.show('User Manual', '<div class="p-4"><p>Detailed manual content here.</p></div>');
        });
        document.getElementById('btn-rules').addEventListener('click', () => {
            Modal.show('User Rules', '<div class="p-4"><p>Detailed rules content here.</p></div>');
        });

        // App Logic
        let currentType = 'STUDENT';
        const cardStudent = document.getElementById('card-student');
        const cardStaff = document.getElementById('card-staff');
        const labelId = document.getElementById('label-id');
        const inputId = document.getElementById('input-id');

        const updateState = (type) => {
            currentType = type;
            if (type === 'STUDENT') {
                cardStudent.classList.add('active-type-btn');
                cardStudent.classList.remove('text-slate-500', 'font-medium');
                cardStudent.classList.add('font-bold');

                cardStaff.classList.remove('active-type-btn');
                cardStaff.classList.add('text-slate-500', 'font-medium');
                cardStaff.classList.remove('font-bold');

                labelId.textContent = 'Student ID';
                inputId.placeholder = 'Enter student ID';
            } else {
                cardStaff.classList.add('active-type-btn');
                cardStaff.classList.remove('text-slate-500', 'font-medium');
                cardStaff.classList.add('font-bold');

                cardStudent.classList.remove('active-type-btn');
                cardStudent.classList.add('text-slate-500', 'font-medium');
                cardStudent.classList.remove('font-bold');

                labelId.textContent = 'Staff ID';
                inputId.placeholder = 'Enter staff ID';
            }
        };

        cardStudent.addEventListener('click', () => updateState('STUDENT'));
        cardStaff.addEventListener('click', () => updateState('STAFF'));

        document.getElementById('login-form').addEventListener('submit', (e) => {
            e.preventDefault();
            import('../store.js').then(({ store }) => {
                store.login(currentType);
                import('../main.js').then(({ updateNavbar }) => {
                    updateNavbar();
                    history.pushState(null, null, '/dashboard');
                    window.dispatchEvent(new PopStateEvent('popstate'));
                });
            });
        });
    }
};
