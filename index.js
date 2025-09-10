

function toggleBtn() {
   let element = document.body;
   element.classList.toggle("dark-mode");
}


function updateGreeting() {
  const userName = "Amanda";
  const now = new Date();
  const hour = now.getHours();
  const minutes = now.getMinutes();

  let greeting;

  if (hour >= 5 && hour < 12) {
    greeting = "Good Morning";
  } else if (hour >= 12 && hour < 18) {
    greeting = "Good Afternoon";
  } else if (hour >= 18 && hour < 22) {
    greeting = "Good Evening";
  } else {
    greeting = "Good Night";
  }

  const greetingElement = document.getElementById("greeting");
  const paddedMinutes = String(minutes).padStart(2, "0");
  greetingElement.textContent = `${greeting}, ${userName}! It's ${hour}:${paddedMinutes}`;
}

// automatically update a greeting without a page refresh
updateGreeting();

// Update every minute (60,000 ms)
setInterval(updateGreeting, 60000);



// const hours = new Date().getHours();
// let greeting;

// if (hours >= 6 && hours < 12) {
//   greeting = "Good Morning";
// } else if (hours >= 12 && hours < 18) {
//   greeting = "Good Afternoon";
// } else if (hours >= 18 && hours < 22) {
//   greeting = "Good Evening";
// } else {
//   greeting = "Good Night";
// }

// const userName = "Amanda"; // later can be: prompt("What's your name?");
// document.getElementById("greeting").textContent = `${greeting}, ${userName}!`;
