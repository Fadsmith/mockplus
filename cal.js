 // Navbar Mobile Toggle
        document.getElementById('menuToggle').addEventListener('click', () => {
            const menu = document.getElementById('navbar-default');
            menu.classList.toggle('hidden');
        });

        // 1. Countdown Timer Logic
        let countdownInterval = null;
        let totalSeconds = 180; // 3 minutes

        const stopwatchEl = document.getElementById('stopwatch');
        const startBtn = document.getElementById('start');
        const stopBtn = document.getElementById('stop');
        const resetTimerBtn = document.getElementById('resetTimer');
        const messageEl = document.getElementById('message');

        function updateStopwatchDisplay() {
            let mins = Math.floor(totalSeconds / 60);
            let secs = totalSeconds % 60;
            stopwatchEl.textContent = `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
        }

        startBtn.addEventListener('click', () => {
            if (countdownInterval) return;
            startBtn.disabled = true;
            stopBtn.disabled = false;
            messageEl.textContent = "Timer is running...";

            countdownInterval = setInterval(() => {
                if (totalSeconds > 0) {
                    totalSeconds--;
                    updateStopwatchDisplay();
                } else {
                    clearInterval(countdownInterval);
                    countdownInterval = null;
                    messageEl.textContent = "Time's up!";
                    stopBtn.disabled = true;
                }
            }, 1000);
        });

        stopBtn.addEventListener('click', () => {
            clearInterval(countdownInterval);
            countdownInterval = null;
            startBtn.disabled = false;
            stopBtn.disabled = true;
            messageEl.textContent = "Timer paused.";
        });

        resetTimerBtn.addEventListener('click', () => {
            clearInterval(countdownInterval);
            countdownInterval = null;
            totalSeconds = 180;
            updateStopwatchDisplay();
            startBtn.disabled = false;
            stopBtn.disabled = true;
            messageEl.textContent = "Ready to start?";
        });

        // 2. Counter App Logic
        let count = 0;
        let counterInterval = null;

        const counterEl = document.getElementById('counter');
        const startsBtn = document.getElementById('starts');
        const stopsBtn = document.getElementById('stops');
        const continueBtn = document.getElementById('contiue');
        const resetCounterBtn = document.getElementById('resetCounter');

        startsBtn.addEventListener('click', () => {
            if (counterInterval) return;
            startsBtn.disabled = true;
            stopsBtn.disabled = false;

            counterInterval = setInterval(() => {
                count++;
                counterEl.textContent = count;
            }, 1000);
        });

        stopsBtn.addEventListener('click', () => {
            clearInterval(counterInterval);
            counterInterval = null;
            startsBtn.disabled = false;
            stopsBtn.disabled = true;
        });

        continueBtn.addEventListener('click', () => {
            if (counterInterval) return;
            startsBtn.disabled = true;
            stopsBtn.disabled = false;

            counterInterval = setInterval(() => {
                count++;
                counterEl.textContent = count;
            }, 1000);
        });

        resetCounterBtn.addEventListener('click', () => {
            clearInterval(counterInterval);
            counterInterval = null;
            count = 0;
            counterEl.textContent = count;
            startsBtn.disabled = false;
            stopsBtn.disabled = true;
        });


