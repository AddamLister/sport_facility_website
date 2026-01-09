/**
 * Simple State Management
 */
export const store = {
    state: {
        user: null, // { type: 'STUDENT' | 'STAFF', name: 'John Doe' }
        reservations: [
            // Mock Upcoming
            { id: 1011, sport: 'Basketball', facility: 'Main Gym - Court 2', date: 'Oct 24, 2023', time: '14:00 - 15:30', status: 'Confirmed' },
            { id: 1022, sport: 'Tennis', facility: 'Tennis Court A', date: 'Oct 26, 2023', time: '09:00 - 10:00', status: 'Pending Approval' },
            { id: 1033, sport: 'Swimming', facility: 'Olympic Pool - Lane 4', date: 'Nov 02, 2023', time: '07:00 - 08:30', status: 'Confirmed' },
            // Mock Past
            { id: 2011, sport: 'Badminton', facility: 'Annex Court 1', date: 'Sep 15, 2023', time: '18:00 - 19:00', status: 'Completed' },
            { id: 2022, sport: 'Gym', facility: 'Fitness Center', date: 'Sep 10, 2023', time: '10:00 - 11:30', status: 'Completed' }
        ],
        availability: {} // Mock DB
    },

    // Actions
    login(type) {
        this.state.user = {
            type: type,
            name: type === 'STUDENT' ? 'Alex Student' : 'Coach Sarah'
        };
        // Trigger UI updates if needed (simple implementation relies on re-rendering views)
    },

    logout() {
        this.state.user = null;
    },

    addReservation(reservation) {
        this.state.reservations.push({
            ...reservation,
            id: Date.now(),
            status: 'Confirmed'
        });
    },

    // Mock Data Init
    init() {
        // Load initial mock data if needed
        console.log('Store initialized');
    }
};
