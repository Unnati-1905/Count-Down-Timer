// script.js
let countdownInterval;

document.getElementById("startBtn").addEventListener("click", () => {
  clearInterval(countdownInterval); // reset previous timer

  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;
  const message = document.getElementById("message");

  if (!date || !time) {
    message.textContent = "Please select both date and time!";
    message.style.color = "red";
    return;
  }

  const targetDateTime = new Date(`${date}T${time}:00`).getTime();

  function updateCountdown() {
    const now = new Date().getTime();
    const distance = targetDateTime - now;

    if (distance <= 0) {
      clearInterval(countdownInterval);
      document.getElementById("days").textContent = "00";
      document.getElementById("hours").textContent = "00";
      document.getElementById("minutes").textContent = "00";
      document.getElementById("seconds").textContent = "00";
      message.textContent = "🎉 Countdown Finished!";
      message.style.color = "green";
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").textContent = days.toString().padStart(2, "0");
    document.getElementById("hours").textContent = hours.toString().padStart(2, "0");
    document.getElementById("minutes").textContent = minutes.toString().padStart(2, "0");
    document.getElementById("seconds").textContent = seconds.toString().padStart(2, "0");
  }

  updateCountdown(); // run immediately
  countdownInterval = setInterval(updateCountdown, 1000);
});
