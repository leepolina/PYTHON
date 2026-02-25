// const checkConsoleLog = function () {
//   let code = prompt("Write down your code");

//   if (code.includes("console.log")) {
//     console.log("'console.log' is detected in your code");
//   } else {
//     console.log("'console.log' wasn't detected in your code ");
//   }
// };

// checkConsoleLog();

const testCodeAnalyze = function () {
  let code = prompt("Write down your code");
  let checkConsoleLog = code.includes("console.log");
  let checkVar = code.includes("var");
  let ifCount = code.split("if").length - 1; // щоб отримати кілкість прояву if? бо split завждт є більшим на 1, тому для кількості я спробувала відняти( - 1)
  let leng = code.length;

  console.log("Console.log is detected:", checkConsoleLog);
  console.log("Contains var:", checkVar);
  console.log("Contains if in your code:", ifCount);
  console.log("Your code lebgth:", leng);
};

testCodeAnalyze();
