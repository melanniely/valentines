/* ---------------------------
   RUNAWAY NO BUTTON (only if it exists)
----------------------------*/
const noBtn = document.getElementById("noBtn");

if (noBtn) {
    let initialPlaced = false;

    function moveNoButton() {
        if (!initialPlaced) {
            const rect = noBtn.getBoundingClientRect();
            noBtn.style.position = "absolute";
            noBtn.style.left = rect.left + "px";
            noBtn.style.top = rect.top + "px";
            initialPlaced = true;
        }

        const maxX = window.innerWidth - noBtn.offsetWidth;
        const maxY = window.innerHeight - noBtn.offsetHeight;

        const x = Math.random() * maxX;
        const y = Math.random() * maxY;

        noBtn.style.left = x + "px";
        noBtn.style.top = y + "px";
    }

    noBtn.addEventListener("mousemove", moveNoButton);
    noBtn.addEventListener("mouseover", moveNoButton);
    noBtn.addEventListener("click", (e) => {
        e.preventDefault();
        moveNoButton();
    });
}

/* ---------------------------
   YES BUTTON (only if it exists)
----------------------------*/
const yesBtn = document.getElementById("yesBtn");

if (yesBtn) {
    yesBtn.addEventListener("click", () => {
        window.location.href = "love.html";
    });
}

/* ---------------------------
   LYRICS REVEAL
----------------------------*/
const audio = document.getElementById("song");
const verses = document.querySelectorAll(".verse");

if (audio) {
    audio.ontimeupdate = () => {
        const current = audio.currentTime;

        verses.forEach(v => {
            const showAt = parseFloat(v.dataset.time);
            if (current >= showAt) {
                v.classList.add("visible");
            }
        });
    };
}

