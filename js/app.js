    // Conecta la página con el reloj y las estadísticas
    const $ = (id) => document.getElementById(id);
    let mode = 'study';

    function getMinutes(id) {
    const input = $(id);
    const value = parseInt(input.value, 10);
    if (!(value >= 1)) return Number(input.defaultValue);
    return Math.min(value, Number(input.max));
    }

    function loadMode(newMode) {
    mode = newMode;
    timer.load(getMinutes(mode === 'study' ? 'study-input' : 'break-input') * 60);
    }

    function render() {
    const min = String(Math.floor(timer.remaining / 60)).padStart(2, '0');
    const sec = String(timer.remaining % 60).padStart(2, '0');
    $('time').textContent = `${min}:${sec}`;
    $('mode').textContent = mode === 'study' ? 'Estudio' : 'Descanso';
    $('start').textContent = timer.running ? 'Pausar' : 'Iniciar';
    document.body.classList.toggle('break', mode === 'break');
    }

    const timer = new Timer((used) => {
    if (mode === 'study') Statistics.addTime(used);
    render();
    }, () => {
    if (mode === 'study') Statistics.addPomodoro();
    loadMode(mode === 'study' ? 'break' : 'study');
    timer.start(); // encadena la siguiente fase sin parar
    });

    $('start').addEventListener('click', () => {
    $('summary').hidden = true;
    timer.running ? timer.pause() : timer.start();
    });

    $('reset').addEventListener('click', () => loadMode(mode));

    $('study-input').addEventListener('input', () => {
    if (mode === 'study') loadMode(mode);
    });

    $('break-input').addEventListener('input', () => {
    if (mode === 'break') loadMode(mode);
    });

    $('finish').addEventListener('click', () => {
    timer.pause();
    $('total-time').textContent = Statistics.formatTime();
    $('total-count').textContent = Statistics.count;
    $('summary').hidden = false;
    Statistics.reset();
    loadMode('study');
    });

    loadMode('study');