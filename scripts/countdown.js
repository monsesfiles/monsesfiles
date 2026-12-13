"use strict";

// January is Central Standard Time (UTC-6).
const eventDate = new Date("2027-01-19T14:00:00-06:00");
const timer = document.getElementById("timer");
let countdownInterval = null;

function updateCountdown() {
    if (!timer) {
        return;
    }

    const difference = eventDate.getTime() - Date.now();

    if (difference <= 0) {
        timer.textContent = "The festival has begun—enjoy the celebration!";
        if (countdownInterval !== null) {
            window.clearInterval(countdownInterval);
        }
        return;
    }

    const days = Math.floor(difference / 86400000);
    const hours = Math.floor((difference / 3600000) % 24);
    const minutes = Math.floor((difference / 60000) % 60);
    const seconds = Math.floor((difference / 1000) % 60);

    timer.textContent = `${days} days, ${hours} hours, ${minutes} minutes, ${seconds} seconds`;
}

updateCountdown();

if (eventDate.getTime() > Date.now()) {
    countdownInterval = window.setInterval(updateCountdown, 1000);
}
