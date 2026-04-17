        let totalcookie = 0;
        const maxTime = 1000;

        class btnClicker {
            level = 0;
            constructor(name, reducetime, cost, text, step = 10) {
                this.name = name;
                this.reducetime = reducetime;
                this.cost = cost;
                this.text = text;
                this.step = step;
            }
        }

        const CursorClick = new btnClicker("cursorAuto", 1, 10, "Cursor");
        const GrandMaClick = new btnClicker("GrandMa", 1.5, 50, "Grandma", 20);
        const FarmClick = new btnClicker("Farm", 3, 200, "Farm", 100);
        const MineClick = new btnClicker("Mine", 5, 500, "Mine", 200);
        let arrBtn = [CursorClick, GrandMaClick, FarmClick, MineClick];

        // Control buttons state
        function control() {
            setInterval(() => {
                arrBtn.forEach(element => {
                    (totalcookie >= element.cost) ? openBtn(element) : disabledBtn(element);
                });
            }, 100);
        }

        const cookie = document.getElementById("cookiePic");
        const countDisplay = document.getElementById("countCookie");

        cookie.addEventListener("click", (e) => {
            CookieCount(e);
            // Add shake effect
            cookie.classList.add('clicking');
            setTimeout(() => cookie.classList.remove('clicking'), 100);
        });

        // Initialize control
        control();

        function CookieCount(e = null) {
            totalcookie++;
            countDisplay.innerText = totalcookie;
            floatingNumber(e);
        }

        function floatingNumber(e) {
            const num = document.createElement('div');
            num.innerText = '+1';
            num.className = 'floatingNum';
            const box = document.getElementById("CookieBox");
            
            if (e) {
                num.style.left = `${e.clientX - box.getBoundingClientRect().left}px`;
                num.style.top = `${e.clientY - box.getBoundingClientRect().top}px`;
            } else {
                const rect = cookie.getBoundingClientRect();
                const boxRect = box.getBoundingClientRect();
                let l = rect.left - boxRect.left + (Math.random() * 100);
                let t = rect.top - boxRect.top + (Math.random() * 20);
                num.style.left = l + "px";
                num.style.top = t + "px";
            }

            box.appendChild(num);
            setTimeout(() => { num.remove(); }, 800);
        }

        function openBtn(btnId) {
            const btn = document.getElementById(btnId.name);
            btn.classList.remove("btn-disabled");
            btn.classList.add("btn-active");
            btn.disabled = false;
        }

        function disabledBtn(btnID) {
            const btn = document.getElementById(btnID.name);
            btn.classList.add("btn-disabled");
            btn.classList.remove("btn-active");
            btn.disabled = true;
        }

        function Clicker(btnId) {
            if (totalcookie < btnId.cost) return;

            const x = (btnId.level + 1) * btnId.reducetime;
            setInterval(() => {
                totalcookie++;
                countDisplay.innerText = totalcookie;
                floatingNumber();
            }, (maxTime / x).toFixed(2));

            btnId.level++;
            totalcookie -= btnId.cost;
            btnId.cost += btnId.step * btnId.level;

            countDisplay.innerText = totalcookie;

            const btn = document.getElementById(btnId.name);
            btn.innerHTML = `
                <div class="flex justify-between items-center">
                    <span>${btnId.text} (Lv.${btnId.level})</span>
                    <span class="cost-tag">Cost: ${btnId.cost}</span>
                </div>
            `;

            // Add styled log entry
            const logEntry = document.createElement("div");
            logEntry.className = "log-entry";
            const timePerCookie = (maxTime / (1000 * x)).toFixed(2);
            logEntry.innerHTML = `
                <strong>${btnId.text} Upgrade!</strong><br>
                <span class="opacity-75">Now baking every ${timePerCookie} sec (Level ${btnId.level})</span>
            `;
            const middleDiv = document.getElementById("middleDiv");
            middleDiv.appendChild(logEntry);
            
            // Auto scroll to latest
            middleDiv.scrollTop = middleDiv.scrollHeight;
        }