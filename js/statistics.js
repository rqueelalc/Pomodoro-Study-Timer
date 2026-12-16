    const Statistics = {
    ms: 0,
    count: 0,

    addTime(ms) { this.ms += ms; },
    addPomodoro() { this.count++; },

    formatTime() {
        const total = Math.floor(this.ms / 60000);
        const hours = Math.floor(total / 60);
        const minutes = total % 60;
        return hours > 0 ? `${hours} h ${minutes} min` : `${minutes} min`;
    },

    reset() {
        this.ms = 0;
        this.count = 0;
    }
    };