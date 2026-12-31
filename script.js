
const chorusStart = 75;  // 1 minute 15 seconds
const chorusEnd = 110;   // 1 minute 50 seconds

let musicStarted = false;

function showSurprise() {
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

function playChorus() {
    const music = document.getElementById("backgroundMusic");
    const indicator = document.getElementById("musicIndicator");

    if (!music) {
        indicator.textContent = "⚠️ Music player not found.";
        return;
    }

    if (musicStarted) return;

    musicStarted = true;
    music.volume = 0.7;

    // Start playback directly from the button click.
    const playback = music.play();

    if (playback !== undefined) {
        playback.then(() => {
            indicator.textContent = "🎵 Playing Your Special Chorus 💙";

            // Seek to the chorus after playback has started.
            if (music.readyState >= 1) {
                music.currentTime = chorusStart;
            } else {
                music.addEventListener("loadedmetadata", function seekToChorus() {
                    music.currentTime = chorusStart;
                    music.removeEventListener("loadedmetadata", seekToChorus);
                }, { once: true });
            }

            music.ontimeupdate = function () {
                if (music.currentTime >= chorusEnd) {
                    music.pause();
                    music.ontimeupdate = null;
                    indicator.textContent = "💙 Hope you enjoyed the song!";
                }
            };

        }).catch(error => {
            console.error("Music playback error:", error);

            musicStarted = false;
            indicator.textContent =
                "⚠️ Music could not play. Check your MP3 file and path.";
        });
    }
}

function createFireworks() {
    const fireworks = document.getElementById("fireworks");

    for (let i = 0; i < 100; i++) {
        const firework = document.createElement("div");

        firework.classList.add("firework");

        firework.style.left = Math.random() * 100 + "vw";
        firework.style.top = Math.random() * 100 + "vh";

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
