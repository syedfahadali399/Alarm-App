let alarmTime = null;
let alarmInterval = null;
let message = document.getElementById("message");

document.getElementById("form").addEventListener("submit", function (e) {
  e.preventDefault();

  alarmTime = document.getElementById("get-time").value;

  if (!alarmTime) {
    alert("Please select a time first!");
    return;
  }

  message.textContent = `✅ Alarm set for ${alarmTime}`;

  if (alarmInterval) clearInterval(alarmInterval);

  alarmInterval = setInterval(() => {
    let now = new Date();
    let currentHours = String(now.getHours()).padStart(2, "0");
    let currentMinutes = String(now.getMinutes()).padStart(2, "0");
    let currentTime = `${currentHours}:${currentMinutes}`;

    if (currentTime === alarmTime) {
      alert("⏰ Wake up! Alarm ringing.");
      clearInterval(alarmInterval);
      message.textContent = "Alarm finished!";
    }
    
  }, 1000);

});

document.getElementById("clear-alarm").addEventListener("click", function () {
  
  if (alarmInterval) clearInterval(alarmInterval);
  alarmTime = null;
  message.textContent = "Alarm cleared";

});