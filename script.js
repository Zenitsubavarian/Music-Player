document.addEventListener("DOMContentLoaded", () => {
    const songs = [
        { name: "About You", image: "about-you.jpeg", audio:"aboutyou.mp3" },
        { name: "She Looks So Perfect", image: "she-looks-so-perfect.png", audio: "SLSP.m4a" },
        { name: "False Alarm", image: "false-alarm.jpeg", audio: "false.m4a" },
        { name: "Single-The NHBD", image: "single.png", audio: "single.mp3" },
        { name: "Want You Back - 5SOS", image: "want-you-back.jpeg", audio: "WantYouBack.mp3" },
        { name: "Am I Dreaming", image: "am-i-dreaming.jpeg", audio: "am-i-dreaming.mp3" },
        { name: "Dilnawaz", image: "dilnawaz.png", audio: "dilnawaz.mp3" },
        { name: "Bachana", image: "bachana.png", audio: "bachana.mp3" },
        { name: "Older", image: "older.png", audio: "older.mp3" },
    ];

    let currentIndex = 0;
    const cover = document.querySelector("#cover img");
    const nameEl = document.querySelector("#name h1");
    const progressContainer = document.querySelector(".music-progress-container");
    const progressBar = document.querySelector(".music-progress");
    const audio = new Audio(songs[currentIndex].audio);

    const backwardBtn = document.querySelector(".fa-backward-step");
    const playBtn = document.querySelector(".fa-play");
    const pauseBtn = document.querySelector(".fa-pause");
    const forwardBtn = document.querySelector(".fa-forward-step");

    // Initially show play, hide pause
    playBtn.style.display = "inline-block";
    pauseBtn.style.display = "none";

    function updateSong(index) {
        nameEl.textContent = songs[index].name;
        cover.src = songs[index].image;
        audio.src = songs[index].audio;
        resetProgress();
    }

    function resetProgress() {
        progressBar.style.width = '0%';
    }

    function animateCoverOut(direction, onComplete) {
        const xValue = direction === "left" ? "-30vw" : "30vw";
        gsap.to("#cover", {
            x: xValue,
            opacity: 0,
            duration: 0.5,
            ease: "power1.inOut",
            onComplete: onComplete
        });
    }

    function animateCoverIn(direction) {
        const xStart = direction === "left" ? "30vw" : "-30vw";
        gsap.fromTo("#cover", 
            { x: xStart, opacity: 0 },
            { x: 0, opacity: 1, duration: 0.5, ease: "power1.inOut" }
        );
    }

    function playCurrentSong() {
        audio.play();
        playBtn.style.display = "none";
        pauseBtn.style.display = "inline-block";
        animatePlayPauseIcon(pauseBtn);
    }

    function pauseCurrentSong() {
        audio.pause();
        pauseBtn.style.display = "none";
        playBtn.style.display = "inline-block";
        animatePlayPauseIcon(playBtn);
    }

    function animatePlayPauseIcon(icon) {
        gsap.fromTo(icon, 
            { scale: 1 },
            { scale: 1.2, duration: 0.1, yoyo: true, repeat: 1 }
        );
    }

    // BACKWARD
    backwardBtn.addEventListener("click", () => {
        animateCoverOut("right", () => {
            currentIndex = (currentIndex - 1 + songs.length) % songs.length;
            updateSong(currentIndex);
            animateCoverIn("right");
            playCurrentSong(); // Auto play
        });
    });

    // FORWARD
    forwardBtn.addEventListener("click", () => {
        animateCoverOut("left", () => {
            currentIndex = (currentIndex + 1) % songs.length;
            updateSong(currentIndex);
            animateCoverIn("left");
            playCurrentSong(); // Auto play
        });
    });

    // PLAY
    playBtn.addEventListener("click", () => {
        playCurrentSong();
    });

    // PAUSE
    pauseBtn.addEventListener("click", () => {
        pauseCurrentSong();
    });

    // PROGRESS BAR UPDATE
    audio.addEventListener("timeupdate", () => {
        if (audio.duration) {
            const progressPercent = (audio.currentTime / audio.duration) * 100;
            progressBar.style.width = progressPercent + "%";
        }
    });

    // SEEK FUNCTIONALITY
    progressContainer.addEventListener("click", (e) => {
        const width = progressContainer.clientWidth;
        const clickX = e.offsetX;
        const duration = audio.duration;
        audio.currentTime = (clickX / width) * duration;
        playCurrentSong(); // Resume playing from clicked position
    });

    // AUTO NEXT SONG
    audio.addEventListener("ended", () => {
        animateCoverOut("left", () => {
            currentIndex = (currentIndex + 1) % songs.length;
            updateSong(currentIndex);
            animateCoverIn("left");
            playCurrentSong();
        });
    });

    // Initialize UI
    updateSong(currentIndex);
});
