    class Timer {
    constructor(onChange, onFinish) {
        this.onChange = onChange;
        this.onFinish = onFinish;
        this.interval = null;
        this.ms = 0;
    }

    get remaining() { return Math.ceil(this.ms / 1000); }
    get running() { return this.interval !== null; }

    load(seconds) {
        this.stop();
        this.ms = seconds * 1000;
        this.onChange(0);
    }

    start() {
        if (this.running) return;
        this.last = Date.now();
        this.interval = setInterval(() => this.tick(), 250);
        this.onChange(0);
    }

    tick() {
        // Mide el tiempo real, aunque la pestaña esté en segundo plano
        const now = Date.now();
        const used = Math.min(now - this.last, this.ms);
        this.last = now;
        this.ms -= used;
        this.onChange(used);
        if (this.ms === 0) {
        this.stop();
        this.onFinish();
        }
    }

    pause() {
        if (!this.running) return;
        this.tick();
        this.stop();
        this.onChange(0);
    }

    stop() {
        clearInterval(this.interval);
        this.interval = null;
    }
    }