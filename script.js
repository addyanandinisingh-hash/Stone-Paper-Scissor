function play(userChoice) {

  const choices = ["stone", "paper", "scissors"];
  const computerChoice = choices[Math.floor(Math.random() * 3)];

  document.getElementById("user").innerText = "Your Choice: " + userChoice;
  document.getElementById("computer").innerText = "Computer: " + computerChoice;

  if (userChoice === computerChoice) {
    document.getElementById("winner").innerText = "It's a Draw 🤝";
  }
  else if (
    (userChoice === "stone" && computerChoice === "scissors") ||
    (userChoice === "paper" && computerChoice === "stone") ||
    (userChoice === "scissors" && computerChoice === "paper")
  ) {
    document.getElementById("winner").innerText = "You Win 🎉";
  }
  else {
    document.getElementById("winner").innerText = "Computer Wins 😢";
  }
}