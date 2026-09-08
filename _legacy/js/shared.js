/**
 * SHARED GAME LOGIC
 * Includes: Hype System, Persistence, and Common Utilities
 */

const SharedGame = {
    state: {
        hype: 50, // 0-100
        fans: 1000,
        money: 50000,
        unlockedLevels: 1
    },

    // Initialize shared state from localStorage or defaults
    init() {
        const saved = localStorage.getItem('musicSportsState');
        if (saved) {
            this.state = JSON.parse(saved);
        } else {
            this.save();
        }
        console.log('Shared Game System Initialized', this.state);
    },

    // Save current state to localStorage
    save() {
        localStorage.setItem('musicSportsState', JSON.stringify(this.state));
    },

    // Update Hype meter
    updateHype(amount) {
        this.state.hype = Math.max(0, Math.min(100, this.state.hype + amount));
        this.save();
        console.log(`Hype updated: ${this.state.hype}`);
        return this.state.hype;
    },

    // Common navigation or feedback methods can go here
};

// Auto-initialize on load
SharedGame.init();
