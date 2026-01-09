export default {
    view: async () => {
        return `
        <div class="reviews-page font-display bg-background-light text-text-main w-full min-h-screen pb-12">
            
            <!-- Navbar injected by main.js in #navbar -->

            <div class="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-8">
                
                <!-- Breadcrumbs -->
                <!-- Back to Dashboard -->
                <a href="/dashboard" data-link class="inline-flex items-center gap-2 text-sm text-slate-500 hover:text-primary font-bold mb-6 transition-colors">
                    <span class="material-symbols-outlined">arrow_back</span>
                    Back to Dashboard
                </a>

                <!-- Page Header -->
                <div class="mb-10">
                    <h1 class="text-4xl font-black text-slate-900 mb-2">Student Feedback: Main Gym</h1>
                    <p class="text-slate-500 text-lg">See what students are saying about the Main Gym facilities, equipment, and peak hours.</p>
                </div>

                <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    
                    <!-- Left Sidebar (Ratings & Guidelines) -->
                    <div class="lg:col-span-4 space-y-8">
                        
                        <!-- Rating Summary Card -->
                        <div class="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
                            <div class="flex items-baseline gap-2 mb-2">
                                <span class="text-6xl font-black text-slate-900">4.8</span>
                                <span class="text-xl text-slate-400 font-medium">/ 5.0</span>
                            </div>
                            
                            <div class="flex items-center gap-1 mb-2 text-blue-500">
                                <span class="material-symbols-outlined text-2xl fill-current">star</span>
                                <span class="material-symbols-outlined text-2xl fill-current">star</span>
                                <span class="material-symbols-outlined text-2xl fill-current">star</span>
                                <span class="material-symbols-outlined text-2xl fill-current">star</span>
                                <span class="material-symbols-outlined text-2xl fill-current">star</span>
                            </div>
                            <p class="text-sm text-slate-500 font-medium mb-6">Based on 124 student reviews</p>

                            <!-- Progress Bars -->
                            <div class="space-y-3 mb-8">
                                <!-- 5 Star -->
                                <div class="flex items-center gap-3 text-sm font-bold text-slate-700">
                                    <span class="w-2">5</span>
                                    <div class="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                                        <div class="h-full bg-blue-600 rounded-full" style="width: 63%"></div>
                                    </div>
                                    <span class="w-8 text-right text-slate-400">63%</span>
                                </div>
                                <!-- 4 Star -->
                                <div class="flex items-center gap-3 text-sm font-bold text-slate-700">
                                    <span class="w-2">4</span>
                                    <div class="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                                        <div class="h-full bg-blue-600 rounded-full" style="width: 20%"></div>
                                    </div>
                                    <span class="w-8 text-right text-slate-400">20%</span>
                                </div>
                                <!-- 3 Star -->
                                <div class="flex items-center gap-3 text-sm font-bold text-slate-700">
                                    <span class="w-2">3</span>
                                    <div class="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                                        <div class="h-full bg-blue-600 rounded-full" style="width: 10%"></div>
                                    </div>
                                    <span class="w-8 text-right text-slate-400">10%</span>
                                </div>
                                <!-- 2 Star -->
                                <div class="flex items-center gap-3 text-sm font-bold text-slate-700">
                                    <span class="w-2">2</span>
                                    <div class="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                                        <div class="h-full bg-blue-600 rounded-full" style="width: 5%"></div>
                                    </div>
                                    <span class="w-8 text-right text-slate-400">5%</span>
                                </div>
                                <!-- 1 Star -->
                                <div class="flex items-center gap-3 text-sm font-bold text-slate-700">
                                    <span class="w-2">1</span>
                                    <div class="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                                        <div class="h-full bg-blue-600 rounded-full" style="width: 2%"></div>
                                    </div>
                                    <span class="w-8 text-right text-slate-400">2%</span>
                                </div>
                            </div>

                            <button class="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-blue-200 transition-all active:scale-95 flex items-center justify-center gap-2" id="write-review-btn">
                                <span class="material-symbols-outlined">edit</span>
                                Write a Review
                            </button>
                        </div>

                        <!-- Guidelines Card -->
                        <div class="bg-blue-50 border border-blue-100 rounded-2xl p-6">
                            <h3 class="text-blue-900 font-bold mb-2">Community Guidelines</h3>
                            <p class="text-blue-800/80 text-sm leading-relaxed mb-4">Please keep your feedback constructive. Reviews containing profanity or hate speech will be removed.</p>
                            <a href="#" class="text-blue-600 font-bold text-sm hover:underline">Read full policy</a>
                        </div>
                    </div>

                    <!-- Right Column (Reviews List) -->
                    <div class="lg:col-span-8">
                        
                        <!-- List Controls -->
                        <div class="flex items-center justify-between mb-6">
                            <h2 class="text-xl font-bold text-slate-900">124 Reviews</h2>
                            <div class="flex gap-3">
                                <div class="relative">
                                    <select class="bg-white border border-slate-200 text-slate-700 text-sm font-bold py-2 pl-4 pr-10 rounded-lg appearance-none cursor-pointer hover:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none">
                                        <option>Most Relevant</option>
                                        <option>Newest</option>
                                        <option>Highest Rated</option>
                                    </select>
                                    <span class="material-symbols-outlined absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none text-lg">expand_more</span>
                                </div>
                                <div class="relative">
                                    <select class="bg-white border border-slate-200 text-slate-700 text-sm font-bold py-2 pl-4 pr-10 rounded-lg appearance-none cursor-pointer hover:border-blue-400 focus:ring-2 focus:ring-blue-100 outline-none">
                                        <option>All Ratings</option>
                                        <option>5 Stars</option>
                                        <option>4 Stars</option>
                                    </select>
                                    <span class="material-symbols-outlined absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none text-lg">filter_list</span>
                                </div>
                            </div>
                        </div>

                        <!-- Reviews Container -->
                        <div class="space-y-6" id="reviews-list">
                            <!-- Injected by JS -->
                        </div>
                        
                        <div class="mt-8 text-center">
                            <button class="text-blue-600 font-bold text-sm hover:bg-blue-50 px-6 py-2 rounded-lg transition-colors">
                                Show more reviews
                            </button>
                        </div>

                    </div>
                </div>

            </div>
        </div>
        `;
    },
    afterRender: () => {
        const reviews = [
            {
                id: 1,
                name: "Marcus Chen",
                major: "Computer Science",
                avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=100&h=100&auto=format&fit=crop",
                date: "2 days ago",
                rating: 5,
                title: "Excellent equipment, but crowded evenings",
                body: "The new power racks they installed last semester are a game changer. Really high quality plates and bars. However, if you try to come here between 5pm and 7pm, good luck finding an open bench. Morning sessions are definitely the way to go if you want a quick workout.",
                images: [
                    "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=300&h=200&auto=format&fit=crop",
                    "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=300&h=200&auto=format&fit=crop"
                ],
                helpful: 24
            },
            {
                id: 2,
                name: "Sarah Johnson",
                major: "Psychology",
                avatar: null, // Initials fallback
                date: "1 week ago",
                rating: 4,
                title: "The staff is always super friendly",
                body: "The staff is always super friendly and helpful. I forgot my ID card once and they were really understanding about it. The locker rooms could use a bit more frequent cleaning though.",
                images: [],
                helpful: 8
            },
            {
                id: 3,
                name: "Emily Davis",
                major: "Biology",
                avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=100&h=100&auto=format&fit=crop",
                date: "2 weeks ago",
                rating: 5,
                title: "Great for yoga classes!",
                body: "I've been attending the Tuesday morning yoga sessions in studio B and they are fantastic. The instructor is very knowledgeable and the mats are high quality. Highly recommend!",
                images: [],
                helpful: 15
            }
        ];

        const listContainer = document.getElementById('reviews-list');

        reviews.forEach(review => {
            const card = document.createElement('div');
            card.className = "bg-white p-6 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all";

            // Stars helper
            const starsHTML = Array(5).fill(0).map((_, i) =>
                `<span class="material-symbols-outlined text-lg ${i < review.rating ? 'text-blue-500 fill-current' : 'text-slate-200'}">star</span>`
            ).join('');

            // Avatar logic
            const avatarHTML = review.avatar
                ? `<img src="${review.avatar}" class="w-10 h-10 rounded-full object-cover border border-slate-100">`
                : `<div class="w-10 h-10 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center font-bold text-sm border border-amber-200">${review.name.match(/\b(\w)/g).join('')}</div>`;

            // Images Logic
            const imagesHTML = review.images.length ? `
                <div class="flex gap-3 mt-4 mb-2">
                    ${review.images.map(img => `
                        <div class="w-24 h-16 rounded-lg overflow-hidden relative cursor-pointer group">
                             <img src="${img}" class="w-full h-full object-cover group-hover:scale-110 transition-transform">
                             <div class="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors"></div>
                        </div>
                    `).join('')}
                </div>
            ` : '';

            card.innerHTML = `
                <div class="flex justify-between items-start mb-4">
                    <div class="flex items-center gap-3">
                        ${avatarHTML}
                        <div>
                            <div class="flex items-center gap-2">
                                <h3 class="font-bold text-slate-900 text-sm">${review.name}</h3>
                                ${review.major ? `<span class="hidden md:block text-slate-300">•</span><span class="hidden md:block text-xs text-slate-500 font-medium">${review.major}</span>` : ''}
                            </div>
                            <p class="text-xs text-slate-400 font-medium">${review.date}</p>
                        </div>
                    </div>
                    <div class="flex items-center gap-0.5">
                        ${starsHTML}
                    </div>
                </div>

                <h4 class="font-bold text-slate-900 mb-2">${review.title || ''}</h4>
                <p class="text-slate-600 text-sm leading-relaxed">${review.body}</p>

                ${imagesHTML}

                <div class="flex items-center justify-between mt-6 pt-4 border-t border-slate-50">
                    <button class="flex items-center gap-2 text-slate-500 text-xs font-bold hover:text-blue-600 transition-colors group">
                        <span class="material-symbols-outlined text-lg group-hover:scale-110 transition-transform">thumb_up</span>
                        Helpful (${review.helpful})
                    </button>
                    <button class="flex items-center gap-2 text-slate-400 text-xs font-bold hover:text-red-500 transition-colors">
                        <span class="material-symbols-outlined text-lg fill-current">flag</span>
                        Report
                    </button>
                </div>
            `;
            listContainer.appendChild(card);
        });

        // Event Listeners
        document.getElementById('write-review-btn').addEventListener('click', () => {
            alert("Opening review form... (Mock Action)");
        });
    }
};
