// ===============================
// HELPER AMAN (ANTI ERROR)
// ===============================
function safeQuery(selector) {
    return document.querySelector(selector);
}

function safeQueryAll(selector) {
    return document.querySelectorAll(selector);
}

// ===============================
// ANIMATION (PAKAI INTERSECTION OBSERVER)
// ===============================
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('muncul');
        }
    });
}, {
    threshold: 0.2
});

// semua element yang mau dianimasi
const animElements = document.querySelectorAll(`
    .flower, .title, .opening,
    .profiles, .profile-1, .profile-2,
    .dan, .dan2,
    .flower2, .title2,
    .flower3, .title3,
    .flower4, .title4,
    .card1, .card2,
    #img1, #img2, #img3, #img4, #img5, #img6,
    .circle1, .circle2, .circle3, .circle4,
    .btn-map
`);

animElements.forEach(el => observer.observe(el));


// ===============================
// COVER OPEN
// ===============================
const openBtn = safeQuery('#open');
if (openBtn) {
    openBtn.addEventListener('click', () => {
        const cover = safeQuery('#cover');
        cover.style.marginTop = "-100rem";
        cover.style.opacity = "0";
        cover.style.transition = "all 1s .1s ease-in-out";

        setTimeout(() => {
            cover.classList.add('hidden');
        }, 2000);
    });
}


// ===============================
// LIGHTBOX (GALLERY)
// ===============================
const fullImgBox = safeQuery("#fullImgBox");
const fullImg = safeQuery("#fullImg");

window.openFullImg = function (pic) {
    if (fullImgBox && fullImg) {
        fullImgBox.style.display = "flex";
        fullImg.src = pic;
    }
};

window.closeFullImg = function () {
    if (fullImgBox) {
        fullImgBox.style.display = "none";
    }
};


// ===============================
// AUDIO CONTROL
// ===============================
const playerButton = safeQuery('.player-button');
const audio = safeQuery('audio');

const playIcon = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="#111111">
<path fill-rule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"/>
</svg>`;

const pauseIcon = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="#111111">
<path fill-rule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM7 8a1 1 0 012 0v4a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v4a1 1 0 102 0V8a1 1 0 00-1-1z"/>
</svg>`;

if (playerButton && audio) {
    playerButton.addEventListener('click', () => {
        if (audio.paused) {
            audio.play();
            playerButton.innerHTML = pauseIcon;
        } else {
            audio.pause();
            playerButton.innerHTML = playIcon;
        }
    });
}


// ===============================
// NAV ACTIVE (ANTI ERROR)
// ===============================
const navLinks = safeQueryAll('nav ul li a');
const sections = safeQueryAll('section');

window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
        const top = section.offsetTop;
        if (window.scrollY >= top - 100) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => link.classList.remove('active'));

    if (current) {
        const active = document.querySelector(`nav ul li a[href*="${current}"]`);
        if (active) active.classList.add('active');
    }
});


// ===============================
// QUERY PARAM (NAMA TAMU)
// ===============================
$(document).ready(function () {
    const params = new URLSearchParams(window.location.search);
    let guest = params.get("to") || "Tamu Undangan";

    guest = decodeURIComponent(guest);
    $("#guestName").text(guest);
});

// ===============================
// COUNTDOWN
// ===============================
const daysEl = safeQuery("#days");
const hoursEl = safeQuery("#hours");
const minutesEl = safeQuery("#minutes");
const secondsEl = safeQuery("#seconds");

// tanggal acara
const weddingDate = new Date("June 02, 2026 08:00:00").getTime();

function updateCountdown() {
    const now = new Date().getTime();

    const distance = weddingDate - now;

    // kalau waktu habis
    if (distance < 0) {
        if (daysEl) daysEl.innerText = "00";
        if (hoursEl) hoursEl.innerText = "00";
        if (minutesEl) minutesEl.innerText = "00";
        if (secondsEl) secondsEl.innerText = "00";
        return;
    }

    const days = Math.floor(
        distance / (1000 * 60 * 60 * 24)
    );

    const hours = Math.floor(
        (distance % (1000 * 60 * 60 * 24)) /
        (1000 * 60 * 60)
    );

    const minutes = Math.floor(
        (distance % (1000 * 60 * 60)) /
        (1000 * 60)
    );

    const seconds = Math.floor(
        (distance % (1000 * 60)) / 1000
    );

    if (daysEl) daysEl.innerText = String(days).padStart(2, "0");
    if (hoursEl) hoursEl.innerText = String(hours).padStart(2, "0");
    if (minutesEl) minutesEl.innerText = String(minutes).padStart(2, "0");
    if (secondsEl) secondsEl.innerText = String(seconds).padStart(2, "0");
}

// pertama kali jalan
updateCountdown();

// update tiap 1 detik
setInterval(updateCountdown, 1000);