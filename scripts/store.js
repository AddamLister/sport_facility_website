/**
 * Simple State Management
 */
export const store = {
    state: {
        user: null, // { type: 'STUDENT' | 'STAFF', name: 'John Doe' }
        reservations: [
            // Mock Upcoming
            { id: 1011, sport: 'Basketball', facility: 'Badminton - Court 2', date: 'Oct 24, 2023', time: '14:00 - 15:30', status: 'Confirmed', image: 'assets/badminton_court.png' },
            { id: 1022, sport: 'Tennis', facility: 'Tennis Court A', date: 'Oct 26, 2023', time: '09:00 - 10:00', status: 'Pending Approval' },
            { id: 1033, sport: 'Swimming', facility: 'Swimming Pool', date: 'Nov 02, 2023', time: '07:00 - 08:30', status: 'Confirmed' },
            // Mock Past
            { id: 2011, sport: 'Badminton', facility: 'Badminton Court 1', date: 'Sep 15, 2023', time: '18:00 - 19:00', status: 'Completed' },
            { id: 2022, sport: 'Gym', facility: 'Fitness Center', date: 'Sep 10, 2023', time: '10:00 - 11:30', status: 'Completed' },
            // Mock Calendar Data (YYYY-MM-DD format needed for Calendar View)
            { id: 3001, sport: 'Badminton', facility: 'Badminton - Court 1', date: '2026-01-13', time: '14:00', status: 'Confirmed', image: 'assets/badminton_court.png' },
            { id: 3002, sport: 'Badminton', facility: 'Badminton - Court 2', date: '2026-01-14', time: '10:00', status: 'Confirmed' },
        ],
        availability: {}, // Mock DB
        notifications: [
            { id: 1, title: 'Welcome!', message: 'Welcome to STARS. Start booking your sports facilities today.', date: 'Just now', type: 'info', read: true }
        ]
    },

    // Actions
    login(type) {
        this.state.user = {
            type: type,
            name: type === 'STUDENT' ? 'Alex Student' : 'Coach Sarah'
        };
        window.dispatchEvent(new CustomEvent('store-update'));
    },

    logout() {
        this.state.user = null;
        window.dispatchEvent(new CustomEvent('store-update'));
    },

    addReservation(reservation) {
        this.state.reservations.push({
            ...reservation,
            id: Date.now(),
            status: 'Confirmed'
        });
    },

    addNotification(notification) {
        this.state.notifications.unshift({
            ...notification,
            id: Date.now(),
            date: 'Just now',
            read: false
        });
        window.dispatchEvent(new CustomEvent('store-update'));
    },

    // Mock Data Init
    init() {
        // Load initial mock data if needed
        console.log('Store initialized');
    }
};
