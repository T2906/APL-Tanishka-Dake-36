const readline = require("readline");
const chalk = require("chalk"); // npm install chalk

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

let themeColor = "white";

function showMenu() {
  console.log("\n=== THEME CUSTOMIZER ===");
  console.log("1. Red Theme");
  console.log("2. Green Theme");
  console.log("3. Blue Theme");
  console.log("4. Exit\n");
}

function applyTheme(color) {
  themeColor = color;
  let text = `Theme changed to ${color.toUpperCase()}!`;
  switch (color) {
    case "red":
      console.log(chalk.red(text));
      break;
    case "green":
      console.log(chalk.green(text));
      break;
    case "blue":
      console.log(chalk.blue(text));
      break;
    default:
      console.log(text);
  }
}

function handleChoice(choice) {
  switch (choice) {
    case "1":
      applyTheme("red");
      break;
    case "2":
      applyTheme("green");
      break;
    case "3":
      applyTheme("blue");
      break;
    case "4":
      console.log("Goodbye!");
      rl.close();
      return;
    default:
      console.log("Invalid choice!");
  }
  ask();
}

function ask() {
  showMenu();
  rl.question("Select a theme: ", handleChoice);
}

ask();
