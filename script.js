function updateClock() {
    const now = new Date();
    let minutes = String(now.getMinutes()).padStart(2, '0');
    let seconds = String(now.getSeconds()).padStart(2, '0');

    document.getElementById("clock").textContent =
        `${minutes}:${seconds}`;
    document.getElementById("date").textContent =
        now.toDateString();
}
setInterval(updateClock, 1000);

updateClock();