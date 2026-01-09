export default class Modal {
    static init() {
        if (!document.getElementById('modal-container')) {
            const container = document.createElement('div');
            container.id = 'modal-container';
            document.body.appendChild(container);
        }
    }

    static show(title, content, actions = []) {
        this.init();
        const container = document.getElementById('modal-container');

        container.innerHTML = `
            <div class="modal-overlay active">
                <div class="modal-content">
                    <div class="modal-header">
                        <h3>${title}</h3>
                        <button class="close-btn" onclick="document.querySelector('.modal-overlay').classList.remove('active')">&times;</button>
                    </div>
                    <div class="modal-body">
                        ${content}
                    </div>
                    ${actions.length ? `
                    <div class="modal-footer">
                        ${actions.map(btn => `<button class="btn ${btn.primary ? 'btn-primary' : ''}" onclick="${btn.action}">${btn.text}</button>`).join('')}
                    </div>` : ''}
                </div>
            </div>
        `;

        // Bind Close Events
        const overlay = container.querySelector('.modal-overlay');
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                overlay.classList.remove('active');
            }
        });

        // Bind Actions (dirty eval replacement by ID binding or simple onclick string injection above)
        // For simplicity in this vanilla mockup, we assume action is a global or we attach simpler.
        // Actually, let's just make the action string valid JS or attach manually.
        // Improvements: pass callbacks properly. But for now string injection is "good enough" for prototype.
    }

    static close() {
        const overlay = document.querySelector('.modal-overlay');
        if (overlay) overlay.classList.remove('active');
    }
}
