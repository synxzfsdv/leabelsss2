
/* =====================================
   NEW YEAR COUNTDOWN
===================================== */

// January 1, 2027 at midnight in the Philippines.
const newYearDate = new Date(
    "2027-01-01T00:00:00+08:00"
).getTime();

// Song chorus timestamps.
const chorusStart = 75;
const chorusEnd = 110;

let musicStarted = false;
let surpriseUnlocked = false;
let countdownInterval;


/* =====================================
   UPDATE COUNTDOWN
===================================== */

function updateCountdown() {

    const now = Date.now();
    const distance = newYearDate - now;

    const daysElement = document.getElementById("days");
    const hoursElement = document.getElementById("hours");
    const minutesElement = document.getElementById("minutes");
    const secondsElement = document.getElementById("seconds");

    const button = document.getElementById("surpriseButton");
    const lockMessage = document.getElementById("lockMessage");
    const countdownMessage = document.getElementById("countdownMessage");

    if (distance <= 0) {

        daysElement.textContent = "00";
        hoursElement.textContent = "00";
        minutesElement.textContent = "00";
        secondsElement.textContent = "00";

        button.disabled = false;
        button.textContent = "💙 Open Your Surprise";

        lockMessage.textContent =
            "🎉 Happy New Year 2027! Your surprise is unlocked!";

        countdownMessage.textContent =
            "It's finally time! Happy New Year! 🎆";

        surpriseUnlocked = true;

        clearInterval(countdownInterval);

        return;
    }

    const days = Math.floor(
        distance / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (distance / (1000 * 60 * 60)) % 24
    );

    const minutes = Math.floor(
        (distance / (1000 * 60)) % 60
    );

    const seconds = Math.floor(
        (distance / 1000) % 60
    );

    daysElement.textContent = String(days).padStart(2, "0");
    hoursElement.textContent = String(hours).padStart(2, "0");
    minutesElement.textContent = String(minutes).padStart(2, "0");
    secondsElement.textContent = String(seconds).padStart(2, "0");

    button.disabled = true;
}


/* =====================================
   START COUNTDOWN
===================================== */

updateCountdown();

countdownInterval = setInterval(updateCountdown, 1000);


/* =====================================
   OPEN SURPRISE
===================================== */

function showSurprise() {

    // Prevent opening before New Year.
    if (Date.now() < newYearDate) {
        return;
    }

    surpriseUnlocked = true;

    const surprise = document.getElementById("surprise");
    const button = document.getElementById("surpriseButton");
    const lockMessage = document.getElementById("lockMessage");

    surprise.classList.remove("hidden");

    button.style.display = "none";
    lockMessage.style.display = "none";

    surprise.scrollIntoView({
        behavior: "smooth"
    });

    createFireworks();
    playChorus();
}


/* =====================================
   PLAY SONG CHORUS
===================================== */

function playChorus() {

    const music = document.getElementById("backgroundMusic");
    const indicator = document.getElementById("musicIndicator");

    if (!music || musicStarted) {
        return;
    }

    music.volume = 0.7;

    // Begin playback directly from the user's button click.
    const playback = music.play();

    if (playback !== undefined) {

        playback.then(() => {

            musicStarted = true;

            indicator.textContent =
                "🎵 Playing Your Special Chorus 💙";

            // Seek to the chorus once audio metadata is available.
            const seekToChorus = () => {
                music.currentTime = chorusStart;
            };

            if (music.readyState >= 1) {

                seekToChorus();

            } else {

                music.addEventListener(
                    "loadedmetadata",
                    seekToChorus,
                    { once: true }
                );

            }

            // Stop at the end of the chorus.
            music.ontimeupdate = function () {

                if (music.currentTime >= chorusEnd) {

                    music.pause();

                    music.ontimeupdate = null;

                    indicator.textContent =
                        "💙 Hope you enjoyed the song!";

                }

            };

        }).catch(error => {

            console.error("Music playback error:", error);

            indicator.textContent =
                "⚠️ Music could not play. Check your MP3 file.";

        });

    }

}


/* =====================================
   FIREWORKS ANIMATION
===================================== */

function createFireworks() {

    const fireworks = document.getElementById("fireworks");

    for (let i = 0; i < 100; i++) {

        const firework = document.createElement("div");

        firework.classList.add("firework");

        firework.style.left =
            Math.random() * 100 + "vw";

        firework.style.top =
            Math.random() * 100 + "vh";

        firework.style.setProperty(
            "--x",
            (Math.random() - 0.5) * 300 + "px"
        );

        firework.style.setProperty(
            "--y",
            (Math.random() - 0.5) * 300 + "px"
        );

        fireworks.appendChild(firework);

        setTimeout(() => {
            firework.remove();
        }, 1600);

    }

}
