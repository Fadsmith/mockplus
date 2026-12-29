        let firstName, lastName, nights, price;


        let formPage = document.getElementById("formPage");
        let typePage = document.getElementById("typePage");
        let freePage = document.getElementById("freePage");
        let hotelPage = document.getElementById("hotelPage");
        let summaryPage = document.getElementById("summaryPage");
        let timerPage = document.getElementById("timerPage");
        let tobi;


        typePage.style.display = "none";
        freePage.style.display = "none";
        hotelPage.style.display = "none";
        summaryPage.style.display = "none";
        timerPage.style.display = "none";


        function goNext() {
            let f = document.getElementById("first").value.trim();
            let l = document.getElementById("last").value.trim();

            if (f === "" || 1 === "") {
                document.getElementById("error").textContent = "Input your names";
                return;
            }
            else if (f.length < 3 || l.length < 3) {
                document.getElementById("error").textContent = "Names must be at least 3 characters";
                return;
            }
                else if (!(f.match(/^[a-zA-Z]+$/)) || !(l.match(/^[a-zA-Z]+$/))) {
                  document.getElementById("error").textContent = "Names must contain only letters";
               return;
             }

            // else if(!/^[a-zA-Z]+$/.match(f)  !/^[a-zA-Z]+$/.match(l)){
            //     document.getElementById("error").textContent = "Names must contain only letters";
            //     return;
            // }

            firstName = f;
            lastName = l;

            formPage.style.display = "none";
            typePage.style.display = "block";

            document.getElementById("user").textContent = f + " " + l;
        }

        function freeAcc() {
            typePage.style.display = "none";
            freePage.style.display = "block";

            document.getElementById("freeText").textContent =
                "Dear " + firstName + ", free room will be assigned soon.";
        }

        function backType() {
            freePage.style.display = "none";
            typePage.style.display = "block";
        }


        function hotelAcc() {
            typePage.style.display = "none";
            hotelPage.style.display = "block";
        }


        function bookRoom(roomPrice, roomName) {
            let d = document.getElementById("days").value;

            if (d === "" || isNaN(d) || d <= 0) {
                alert("Enter valid number of days");
                tobi = false;
            }

            nights = Number(d);
            price = nights * roomPrice;
        hotelPage.style.display = "none";
            summaryPage.style.display = "block";

            document.getElementById("summaryText").textContent =
                roomName + " room for " + nights + " nights = ₦" + price;
        }

      
        function backHotel() {
            summaryPage.style.display = "none";
            hotelPage.style.display = "block";
        }

     
        function startTimer() {
            summaryPage.style.display = "none";
            timerPage.style.display = "block";

            let future = new Date().getTime() + (nights * 24 * 60 * 60 * 1000);

            setInterval(function () {
                let now = new Date().getTime();
                let diff = future - now;

                if (diff <= 0) {
                    document.getElementById("timer").textContent = "Booking Ended";
                    tobi;
                }

                let d = Math.floor(diff / (1000 * 60 * 60 * 24));
                let h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
                let m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
                let s = Math.floor((diff % (1000 * 60)) / 1000);

                document.getElementById("timer").textContent =
                     `Your reservation expires in ${d}d ${h}h ${m}m ${s}s;`

            }, 1000);
        }
