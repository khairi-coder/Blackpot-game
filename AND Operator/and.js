/**let hasCompletedCourse = true;
let givesCertificate = true;

if (hasCompletedCourse === true && givesCertificate === true) {
  generateCertificate();
}

function generateCertificate() {
  console.log("Generating certificate....");
}**/

let hasSolvedChallenge = false;
let hasHintsLeft = true;

if ((hasSolvedChallenge === false && hasHintsLeft === false) || hasHintsLeft === true) {
  showSolution();
}

// Create an if statement that checks that both variables are false.
// If so, run the showSolution() function

function showSolution() {
  console.log("Showing the solution....");
}
