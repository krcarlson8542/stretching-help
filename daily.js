// ==========================================
// STRETCHING HELP - DAILY ROUTINE PLAYER
// ==========================================


// ------------------------------------------
// ROUTINE DEFINITION
// List of exercises in the order performed
// ------------------------------------------

const routine = [
  "chinTucks",
  "headTurns",
  "lateralNeckStretch"
];


// ------------------------------------------
// CURRENT EXERCISE
// Tracks which exercise is being displayed
// ------------------------------------------

let current = 0;


// ------------------------------------------
// DISPLAY CURRENT EXERCISE
// Updates the exercise information and progress
// ------------------------------------------

function showExercise() {

  const card =
    document.getElementById("exerciseCard");

  const progress =
    document.getElementById("progressText");

  const bar =
    document.getElementById("progressBar");

  const back =
    document.getElementById("backButton");

  const next =
    document.getElementById("nextButton");

  const total = routine.length;


  // Check whether the routine is complete

  if (current >= total) {

    card.innerHTML = `
      <h2>Routine Complete!</h2>
      <p>You've reached the end of the routine.</p>

      <button class="next"
              onclick="restartRoutine()">
        Start Again
      </button>
    `;

    progress.textContent = "Routine complete";
    bar.style.width = "100%";

    back.disabled = false;
    next.disabled = true;

    return;
  }


  // Retrieve the current exercise from the library

  const ex = exercises[routine[current]];


  // Display exercise information

  card.innerHTML = `
    <h2>${ex.name}</h2>

    <p>Position: ${ex.position}</p>

    <p>Repetitions: ${ex.repetitions}</p>

    <p>Hold: ${ex.holdSeconds} seconds</p>

    <h3>Instructions</h3>

    <ol>
      ${ex.instructions.map(step =>
        `<li>${step}</li>`
      ).join("")}
    </ol>
  `;


  // Update progress indicator

  progress.textContent =
    `Exercise ${current + 1} of ${total}`;

  bar.style.width =
    `${((current + 1) / total) * 100}%`;


  // Update navigation buttons

  back.disabled = current === 0;
  next.disabled = false;

  next.textContent =
    current === total - 1 ? "Finish" : "Next";

}


// ------------------------------------------
// NAVIGATION FUNCTIONS
// ------------------------------------------

// Advance to the next exercise

function nextExercise() {

  if (current < routine.length) {
    current++;
    showExercise();
  }

}


// Return to the previous exercise

function previousExercise() {

  if (current > 0) {
    current--;
    showExercise();
  }

}


// Restart the routine from the beginning

function restartRoutine() {

  current = 0;
  showExercise();

}


// ------------------------------------------
// INITIALIZATION
// Display the first exercise when the page loads
// ------------------------------------------

showExercise();
