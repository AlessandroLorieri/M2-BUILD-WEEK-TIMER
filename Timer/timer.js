
document.addEventListener("DOMContentLoaded", () => {
  const progress = document.querySelector(".full-circle");
  const secondsEl = document.getElementById("time");
  const radius = 45;
  const circumference = 2 * Math.PI * radius;

  progress.style.strokeDasharray = circumference;
  progress.style.strokeDashoffset = circumference;

  let timerId;

  function startTimer(callback) {
    const start = Date.now();

    function update() {
      const elapsed = (Date.now() - start) / 1000;
      const remaining = Math.max(0, 40 - elapsed);
      const fraction = elapsed / 40;

      progress.style.strokeDashoffset = circumference * (1 - fraction);
      secondsEl.textContent = Math.ceil(remaining);

      if (remaining > 0) {
        timerId = requestAnimationFrame(update);
      } else {
        callback(); 
      }
    }

    cancelAnimationFrame(timerId);
    requestAnimationFrame(update);
  }

  function stopTimer() {
    cancelAnimationFrame(timerId);
    progress.style.strokeDashoffset = circumference;
  }
  
  window.startTimer = startTimer;
  window.stopTimer = stopTimer;
});
