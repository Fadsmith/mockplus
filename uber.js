let seconds = 0, minutes = 0, hours = 0;
        let timerInterval;
        let fromVal = document.getElementById('from');
        let toVal = document.getElementById('to');


        const UI = {
            form: document.getElementById('formUber'),
            confirmBox: document.getElementById('startCount'),
            rideBox: document.getElementById('counting'),
            pauseBox: document.getElementById('paused'),
            receiptBox: document.getElementById('stoppedNo'),
            timerText: document.getElementById('timer')
        };

        function startClock() {
            timerInterval = setInterval(() => {
                seconds++;
                if (seconds === 60) { seconds = 0; minutes++; }
                if (minutes === 60) { minutes = 0; hours++; }

                let h = hours < 10 ? "0" + hours : hours;
                let m = minutes < 10 ? "0" + minutes : minutes;
                let s = seconds < 10 ? "0" + seconds : seconds;
                UI.timerText.innerText = Ride in progress `${h}:${m}:${s}... heading from ${fromVal} to ${toVal}`;
            }, 1000);
        }

        document.getElementById('startRide').onclick = () => {
             fromVal = document.getElementById('from').value;
             toVal = document.getElementById('to').value;

            if (!fromVal || !toVal) {
                document.getElementById('error1').innerText = !fromVal ? "Please enter pickup location" : "";
                document.getElementById('error2').innerText = !toVal ? "Please enter destination" : "";
            } else {
                UI.form.style.display = "none";
                UI.confirmBox.style.display = "block";
                document.getElementById('confirm').innerText = `Do you want to start your ride from ${fromVal} to ${toVal}?`;
            }
        };

        document.getElementById('start').onclick = () => {
            UI.confirmBox.style.display = "none";
            UI.rideBox.style.display = "block";
            startClock();
        };


        // Step 3: Pause/Resume
        document.getElementById('pause').onclick = () => {
            clearInterval(timerInterval);
            UI.rideBox.style.display = "none";
            UI.pauseBox.style.display = "block";
            document.getElementById('pausedPara').innerText = "Ride is paused. Do you want to continue?";
        };

        document.getElementById('yes').onclick = () => {
            UI.pauseBox.style.display = "none";
            UI.rideBox.style.display = "block";
            startClock();
        };

        document.getElementById('stop').onclick = () => {
            clearInterval(timerInterval);
            UI.rideBox.style.display = "none";
            UI.receiptBox.style.display = "block";
            calculateFare();
        };

        function calculateFare() {
            const BASEFARE = 1000;
            const PERMINUTERATE = 500;
            const totalMinutes = (hours * 60) + minutes + (seconds / 60);

            const timeFare = Math.round(totalMinutes * PERMINUTERATE);
            const subTotal = BASEFARE + timeFare;
            const taxAmount = subTotal * 0.15; // 15% Tax calculation
            const finalTotal = subTotal + taxAmount;

            document.getElementById('timeTaken').innerText = `${hours}h ${minutes}m ${seconds}s`;
            document.getElementById('baseFare').innerText = "₦" + BASEFARE;
            document.getElementById('timeFare').innerText = "₦" + timeFare;
            document.getElementById('initalTotal').innerText = "₦" + subTotal;
            document.getElementById('taxPercent').innerText = "₦" + taxAmount.toFixed(2);
            document.getElementById('totalAmount').innerText = "₦" + finalTotal.toLocaleString();
            document.getElementById('ridEnded').innerText = "Arrived!";
        }

        document.getElementById('back').onclick = () => {
            UI.confirmBox.style.display = "none";
            UI.form.style.display = "block";
        };