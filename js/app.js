    const $ = (id) => document.getElementById(id);
    let mode = 'study';

    function getSeconds(id) {
    const input = $(id);
    const value = parseInt(input.value, 10);
    const minutes = Math.min(Math.max(value, 1), Number(input.max)) || Number(input.defaultValue);
    input.value = minutes;
    return minutes * 60;
    }

    function loadMode(newMode) {
    mode = newMode;
    timer.load(getSeconds(mode === 'study' ? 'study-input' : 'break-input'));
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
    });

    $('start').addEventListener('click', () => {
    $('summary').hidden = true;
    timer.running ? timer.pause() : timer.start();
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