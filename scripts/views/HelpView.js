export default {
    view: async () => {
        return `
        <div class="help-page font-display bg-background-light text-text-main w-full min-h-screen pb-12">
            
            <!-- Navbar injected by main.js in #navbar -->

            <div class="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 pt-8">
                
                <!-- Back to Dashboard -->
                <!-- Back to Dashboard -->
                <a href="/dashboard" data-link class="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-primary font-bold mb-6 transition-colors">
                    <span class="material-symbols-outlined">arrow_back</span>
                    Back to Dashboard
                </a>

                <!-- Hero Header -->
                <div class="bg-gradient-to-r from-blue-700 to-blue-900 rounded-2xl p-8 md:p-12 text-center text-white mb-10 shadow-lg relative overflow-hidden">
                    <!-- Background Decor -->
                    <div class="absolute inset-0 bg-[url('assets/gym-bg-overlay.jpg')] opacity-10 mix-blend-overlay bg-cover bg-center"></div>
                    <div class="absolute -top-24 -left-24 w-64 h-64 bg-blue-500 rounded-full blur-3xl opacity-20"></div>
                    <div class="absolute -bottom-24 -right-24 w-64 h-64 bg-cyan-400 rounded-full blur-3xl opacity-20"></div>

                    <div class="relative z-10 max-w-2xl mx-auto">
                        <h1 class="text-4xl font-black mb-3 tracking-tight">Support Center</h1>
                        <p class="text-blue-100 font-medium text-lg mb-8">Have a question or found a broken machine? We're here to help.</p>
                        
                        <!-- Search Bar -->
                        <div class="relative max-w-xl mx-auto">
                            <span class="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">search</span>
                            <input type="text" placeholder="Search FAQs (e.g. 'gym hours', 'lockers')..." 
                                class="w-full bg-white text-slate-900 rounded-xl py-3.5 pl-12 pr-28 shadow-xl border-none focus:ring-2 focus:ring-blue-400">
                            <button class="absolute right-1.5 top-1.5 bottom-1.5 bg-blue-600 hover:bg-blue-700 text-white font-bold px-6 rounded-lg transition-colors shadow-sm">
                                Search
                            </button>
                        </div>
                    </div>
                </div>

                <h2 class="text-xl font-bold text-slate-900 mb-6">Contact Options</h2>

                <!-- Contact Cards -->
                <div class="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                    <!-- Live Chat -->
                    <div class="bg-white p-6 rounded-xl border border-slate-100 shadow-sm flex items-start gap-4 hover:shadow-md transition-shadow cursor-pointer group">
                        <div class="bg-blue-50 p-3 rounded-full text-blue-600 group-hover:scale-110 transition-transform">
                            <span class="material-symbols-outlined text-2xl">chat</span>
                        </div>
                        <div>
                            <h3 class="font-bold text-slate-900 text-lg">Live Chat</h3>
                            <p class="text-slate-500 text-sm mb-3">Chat with a support agent.</p>
                            <div class="bg-green-100 text-green-700 text-[10px] uppercase font-bold px-2 py-0.5 rounded-full inline-flex items-center gap-1">
                                <span class="w-1.5 h-1.5 bg-current rounded-full animate-pulse"></span> Available Now
                            </div>
                        </div>
                    </div>

                    <!-- Call Support -->
                    <div class="bg-white p-6 rounded-xl border border-slate-100 shadow-sm flex items-start gap-4 hover:shadow-md transition-shadow cursor-pointer group">
                        <div class="bg-blue-50 p-3 rounded-full text-blue-600 group-hover:scale-110 transition-transform">
                            <span class="material-symbols-outlined text-2xl">call</span>
                        </div>
                        <div>
                            <h3 class="font-bold text-slate-900 text-lg">Call Support</h3>
                            <p class="text-slate-500 text-sm mb-1">Speak directly to staff.</p>
                            <p class="markdown-body font-mono text-sm font-bold text-slate-700">+1 (555) 012-3456</p>
                        </div>
                    </div>

                    <!-- Emergency -->
                    <div class="bg-white p-6 rounded-xl border border-red-100 shadow-sm flex items-start gap-4 hover:shadow-md transition-shadow cursor-pointer group relative overflow-hidden">
                        <div class="absolute inset-0 bg-red-50/50 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <div class="bg-red-100 p-3 rounded-full text-red-600 group-hover:scale-110 transition-transform relative z-10">
                            <span class="material-symbols-outlined text-2xl">warning</span>
                        </div>
                        <div class="relative z-10">
                            <h3 class="font-bold text-slate-900 text-lg">Emergency</h3>
                            <p class="text-slate-500 text-sm mb-1">Accidents or hazards.</p>
                            <p class="font-bold text-red-600 text-sm">Call Hotline Immediately</p>
                        </div>
                    </div>
                </div>

                <!-- Main Grid: Form & Sidebar -->
                <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    
                    <!-- Left: Submit Ticket Form -->
                    <div class="lg:col-span-2 bg-white rounded-2xl border border-slate-200 shadow-sm p-6 md:p-8">
                        <div class="flex items-center gap-6 border-b border-slate-100 pb-6 mb-6">
                            <h2 class="text-xl font-bold text-slate-900">Submit a Ticket</h2>
                            <div class="flex gap-4 text-sm font-bold">
                                <button class="text-blue-600 border-b-2 border-blue-600 pb-6 -mb-6">Report Malfunction</button>
                                <button class="text-slate-400 hover:text-slate-600 transition-colors">General Inquiry</button>
                            </div>
                        </div>

                        <form id="support-form" class="space-y-6">
                            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div class="space-y-2">
                                    <label class="text-sm font-bold text-slate-700">Facility Location</label>
                                    <div class="relative">
                                        <select class="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium text-slate-700 focus:ring-2 focus:ring-blue-100 focus:border-blue-400 outline-none appearance-none cursor-pointer">
                                            <option>Select a facility...</option>
                                            <option>Main Gymnasium</option>
                                            <option>Olympic Pool</option>
                                            <option>Tennis Courts</option>
                                            <option>Fitness Center</option>
                                        </select>
                                        <span class="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">expand_more</span>
                                    </div>
                                </div>
                                <div class="space-y-2">
                                    <label class="text-sm font-bold text-slate-700">Equipment ID <span class="text-slate-400 font-normal">(Optional)</span></label>
                                    <input type="text" placeholder="e.g. TR-045" class="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-blue-100 focus:border-blue-400 outline-none">
                                </div>
                            </div>

                            <div class="space-y-2">
                                <label class="text-sm font-bold text-slate-700">Issue Description</label>
                                <textarea rows="4" placeholder="Please describe the malfunction in detail..." class="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm font-medium focus:ring-2 focus:ring-blue-100 focus:border-blue-400 outline-none resize-none"></textarea>
                            </div>

                            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div class="space-y-2">
                                    <label class="text-sm font-bold text-slate-700">Priority Level</label>
                                    <div class="flex bg-slate-50 p-1 rounded-xl border border-slate-200">
                                        <button type="button" class="flex-1 py-2 rounded-lg text-sm font-bold text-slate-500 hover:bg-white hover:shadow-sm transition-all text-center">Low</button>
                                        <button type="button" class="flex-1 py-2 rounded-lg text-sm font-bold text-slate-800 bg-white shadow-sm text-center">Medium</button>
                                        <button type="button" class="flex-1 py-2 rounded-lg text-sm font-bold text-slate-500 hover:bg-white hover:shadow-sm transition-all text-center">High</button>
                                    </div>
                                </div>
                                <div class="space-y-2">
                                    <label class="text-sm font-bold text-slate-700">Attachment</label>
                                    <div class="border-2 border-dashed border-slate-200 rounded-xl p-3 flex items-center justify-center gap-2 text-slate-500 hover:bg-slate-50 cursor-pointer transition-colors">
                                        <span class="material-symbols-outlined text-xl">cloud_upload</span>
                                        <span class="text-xs font-bold">Click to upload <span class="font-normal opacity-70">or drag and drop</span></span>
                                    </div>
                                </div>
                            </div>
                            
                            <div class="pt-2 flex justify-end">
                                <button type="submit" class="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-xl shadow-lg shadow-blue-200 transition-all active:scale-95">
                                    Submit Ticket
                                </button>
                            </div>
                        </form>
                    </div>

                    <!-- Right: Recent Activity -->
                    <div class="lg:col-span-1 space-y-6">
                        <div class="bg-white rounded-2xl border border-slate-200 shadow-sm p-6">
                            <div class="flex items-center justify-between mb-6">
                                <h3 class="font-bold text-slate-900">Recent Activity</h3>
                                <button class="text-xs font-bold text-blue-600 hover:underline">View All</button>
                            </div>

                            <div class="space-y-6">
                                <!-- Item 1 -->
                                <div class="flex gap-3">
                                    <div class="mt-1 w-2 h-2 rounded-full bg-amber-400 shrink-0"></div>
                                    <div>
                                        <p class="font-bold text-slate-800 text-sm">Locker #102 Jammed</p>
                                        <div class="flex items-center gap-2 text-xs mt-1">
                                            <span class="text-slate-400 font-medium">Ticket #4922</span>
                                            <span class="text-amber-600 font-bold">• In Progress</span>
                                        </div>
                                    </div>
                                </div>

                                <!-- Item 2 -->
                                <div class="flex gap-3">
                                    <div class="mt-1 w-2 h-2 rounded-full bg-green-500 shrink-0"></div>
                                    <div>
                                        <p class="font-bold text-slate-800 text-sm">Pool Heating Issue</p>
                                        <div class="flex items-center gap-2 text-xs mt-1">
                                            <span class="text-slate-400 font-medium">Ticket #4891</span>
                                            <span class="text-green-600 font-bold">• Resolved</span>
                                        </div>
                                    </div>
                                </div>

                                <!-- Item 3 -->
                                <div class="flex gap-3">
                                    <div class="mt-1 w-2 h-2 rounded-full bg-slate-300 shrink-0"></div>
                                    <div>
                                        <p class="font-bold text-slate-800 text-sm">Lost ID Card</p>
                                        <div class="flex items-center gap-2 text-xs mt-1">
                                            <span class="text-slate-400 font-medium">Ticket #4855</span>
                                            <span class="text-slate-500 font-bold">• Closed</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <!-- Info Card -->
                        <div class="bg-blue-50 rounded-2xl p-6 border border-blue-100">
                             <div class="flex gap-3">
                                <span class="material-symbols-outlined text-blue-600">info</span>
                                <div>
                                    <h4 class="font-bold text-blue-900 text-sm mb-1">Did you know?</h4>
                                    <p class="text-blue-700/80 text-xs leading-relaxed">Most equipment issues are resolved within 24 hours when reported with a clear photo attachment.</p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>

            </div>
        </div>
        `;
    },
    afterRender: () => {
        // Priority Selection Logic
        const priorityBtns = document.querySelectorAll('#support-form button[type="button"]');
        let selectedPriority = 'Medium';

        priorityBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                // Reset all
                priorityBtns.forEach(b => {
                    b.className = 'flex-1 py-2 rounded-lg text-sm font-bold text-slate-500 hover:bg-white hover:shadow-sm transition-all text-center';
                });
                // Activate clicked
                e.target.className = 'flex-1 py-2 rounded-lg text-sm font-bold text-slate-800 bg-white shadow-sm text-center';
                selectedPriority = e.target.textContent;
            });
        });

        // Form Submission Logic
        const form = document.getElementById('support-form');
        form.addEventListener('submit', (e) => {
            e.preventDefault();

            // Custom Success Modal
            const modalHTML = `
            <div id="success-modal" class="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm animate-fade-in">
                <div class="bg-white rounded-3xl p-8 max-w-sm w-full mx-4 shadow-2xl relative overflow-hidden text-center animate-slide-up">
                    <div class="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600">
                        <span class="material-symbols-outlined text-4xl">check_circle</span>
                    </div>
                    <h3 class="text-2xl font-black text-slate-900 mb-2">Ticket Submitted!</h3>
                    <p class="text-slate-500 font-medium mb-8">We've received your report. Tracking ID: #TR-${Math.floor(1000 + Math.random() * 9000)}</p>
                    <button id="close-modal-btn" class="w-full bg-slate-900 hover:bg-black text-white font-bold py-3.5 rounded-xl shadow-lg transition-all active:scale-95">
                        Done
                    </button>
                </div>
            </div>
            `;
            document.body.insertAdjacentHTML('beforeend', modalHTML);

            // Close Modal Logic
            document.getElementById('close-modal-btn').onclick = () => {
                document.getElementById('success-modal').remove();
                form.reset();
                // Reset priority
                priorityBtns[1].click(); // Reset to Medium
            };
        });
    }
};
