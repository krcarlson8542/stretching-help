// ==========================================
// STRETCHING HELP - DAILY ROUTINE PLAYER
// ==========================================


// ------------------------------------------
// ROUTINE DEFINITIONS
// Lists of exercises in the order performed
// ------------------------------------------

const routines = {

  // Full Daily Routine - 18 exercises

  full: [
    "chinTucks",
    "headTurns",
    "lateralNeckStretch",
    "shoulderRolls",
    "shoulderBladeSqueezes",
    "seatedChestOpening",
    "seatedUpperBackStretch",
    "wristFlexorStretch",
    "wristExtensorStretch",
    "fingerHandMobility",
    "seatedTrunkRotation",
    "seatedPelvicTilt",
    "seatedSingleKneeToChest",
    "standingHipFlexorStretch",
    "seatedHamstringStretch",
    "standingCalfStretch",
    "seatedAnkleCircles",
    "standingQuadricepsStretch"
  ],

  // Quick Daily Routine - 10 exercises

  quick: [
    "chinTucks",
    "headTurns",
    "seatedChestOpening",
    "seatedUpperBackStretch",
    "fingerHandMobility",
    "seatedTrunkRotation",
    "seatedPelvicTilt",
    "seatedSingleKneeToChest",
    "seatedHamstringStretch",
    "standingCalfStretch"
  ]

};


// ------------------------------------------
// ACTIVE ROUTINE
// Defaults to the Full Daily routine
// ------------------------------------------

let activeRoutine = "full";
let routine = routines[activeRoutine];

// ------------------------------------------
// CHANGE ACTIVE ROUTINE
// Selects a routine and starts it from
// the beginning.
// ------------------------------------------

function changeRoutine(routineName) {

  // Verify that the selected routine exists

  if (!Object.hasOwn(routines, routineName)) {
    return;
  }

  // Stop any running timer

  stopTimerInterval();

  // Select the new routine

  activeRoutine = routineName;
  routine = routines[activeRoutine];

  // Return to the first exercise

  current = 0;

  showExercise();
}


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

  stopTimerInterval();
    document.getElementById("timerSection").style.display = "none";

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

    ${ex.photo ? `
      <div class="exercise-photo">
        <img src="${ex.photo}" alt="${ex.name}">
      </div>
    ` : ""}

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

setupTimer();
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

}  // end restartRoutine()

// ==================================================
// EXERCISE TIMER
// Handles timed stretches, repetitions and sides.
// Timers never start or advance automatically.
// ==================================================

let timerInterval = null;
let timerRemaining = 0;
let timerEndTime = 0;
let timerRunning = false;
let timerSideIndex = 0;
let timerRepIndex = 0;
let timerComplete = false;


// ------------------------------------------
// GENERATE TIMER BUTTON LABEL
// ------------------------------------------

function getTimerButtonLabel() {

  const exercise = exercises[routine[current]];
  const repetitions = exercise.repetitions || 1;

  let label = exercise.sides
    ? "Start " + exercise.sides[timerSideIndex]
    : "Start Timer";

  if (repetitions > 1) {
    label += " (" + (timerRepIndex + 1) +
             " of " + repetitions + ")";
  }

  return label;
}


// ------------------------------------------
// UPDATE TIMER DISPLAY
// ------------------------------------------

function updateTimerDisplay() {

  const minutes = Math.floor(timerRemaining / 60);
  const seconds = timerRemaining % 60;

  document.getElementById("timerDisplay").textContent =
    String(minutes).padStart(2, "0") + ":" +
    String(seconds).padStart(2, "0");
}


// ------------------------------------------
// STOP TIMER INTERVAL
// ------------------------------------------

function stopTimerInterval() {

  clearInterval(timerInterval);
  timerInterval = null;
  timerRunning = false;
}


// ------------------------------------------
// PREPARE TIMER FOR CURRENT EXERCISE
// ------------------------------------------

function setupTimer() {

  stopTimerInterval();

  const exercise = exercises[routine[current]];
  const timerSection = document.getElementById("timerSection");
  const timerButton = document.getElementById("timerButton");
  const pauseButton = document.getElementById("pauseButton");
  const resetButton = document.getElementById("resetTimerButton");
  const status = document.getElementById("timerStatus");

  // Only show a timer for longer stretches

  if (!exercise.holdSeconds || exercise.holdSeconds < 10) {
    timerSection.style.display = "none";
    return;
  }

  timerSection.style.display = "block";

  timerSideIndex = 0;
  timerRepIndex = 0;
  timerComplete = false;
  timerRemaining = exercise.holdSeconds;

  timerButton.disabled = false;
  timerButton.textContent = getTimerButtonLabel();

  pauseButton.style.display = "none";
  resetButton.style.display = "none";

  status.textContent = "Ready";

  updateTimerDisplay();
}


// ------------------------------------------
// START OR RESUME TIMER
// ------------------------------------------

function startTimer() {

  if (timerRunning || timerComplete) return;

  const exercise = exercises[routine[current]];
  const repetitions = exercise.repetitions || 1;

  if (!timerRemaining) {
    timerRemaining = exercise.holdSeconds;
  }

  timerRunning = true;
  timerEndTime = Date.now() + timerRemaining * 1000;

  document.getElementById("timerButton").disabled = true;

  document.getElementById("pauseButton").style.display =
    "inline-block";

  document.getElementById("pauseButton").textContent =
    "Pause";

  document.getElementById("resetTimerButton").style.display =
    "inline-block";

  let status = exercise.sides
    ? exercise.sides[timerSideIndex] + " side"
    : "Stretching";

  if (repetitions > 1) {
    status += " - Repetition " +
              (timerRepIndex + 1) +
              " of " + repetitions;
  }

  document.getElementById("timerStatus").textContent =
    status;

  timerInterval = setInterval(updateTimer, 200);
}


// ------------------------------------------
// UPDATE COUNTDOWN
// ------------------------------------------

function updateTimer() {

  timerRemaining = Math.max(
    0,
    Math.ceil((timerEndTime - Date.now()) / 1000)
  );

  updateTimerDisplay();

  if (timerRemaining <= 0) {
    stopTimerInterval();
    completeTimerRepetition();
  }
}


// ------------------------------------------
// HANDLE COMPLETED REPETITION
// ------------------------------------------

function completeTimerRepetition() {

  const exercise = exercises[routine[current]];
  const repetitions = exercise.repetitions || 1;

  const timerButton =
    document.getElementById("timerButton");

  const status =
    document.getElementById("timerStatus");

  document.getElementById("pauseButton").style.display =
    "none";


  // Check for additional repetitions on current side

  if (timerRepIndex < repetitions - 1) {

    timerRepIndex++;
    timerRemaining = exercise.holdSeconds;

    status.textContent =
      "Repetition " + timerRepIndex + " complete!";

    timerButton.textContent = getTimerButtonLabel();
    timerButton.disabled = false;

  }


  // Check for another side

  else if (
    exercise.sides &&
    timerSideIndex < exercise.sides.length - 1
  ) {

    status.textContent =
      exercise.sides[timerSideIndex] + " complete!";

    timerSideIndex++;
    timerRepIndex = 0;
    timerRemaining = exercise.holdSeconds;

    timerButton.textContent = getTimerButtonLabel();
    timerButton.disabled = false;

  }


  // All repetitions and sides are complete

  else {

    timerComplete = true;

    status.textContent = "Stretch complete!";

    timerButton.textContent = "Complete";
    timerButton.disabled = true;

  }

  updateTimerDisplay();
}


// ------------------------------------------
// PAUSE COUNTDOWN
// ------------------------------------------

function pauseTimer() {

  if (!timerRunning) return;

  timerRemaining = Math.max(
    0,
    Math.ceil((timerEndTime - Date.now()) / 1000)
  );

  stopTimerInterval();
  updateTimerDisplay();

  // Handle a timer that expired just before Pause

  if (timerRemaining === 0) {
    completeTimerRepetition();
    return;
  }

  document.getElementById("pauseButton").style.display =
    "none";

  document.getElementById("timerButton").disabled =
    false;

  document.getElementById("timerButton").textContent =
    "Resume";

  document.getElementById("timerStatus").textContent =
    "Paused";
}


// ------------------------------------------
// RESET CURRENT REPETITION
// ------------------------------------------

function resetTimer() {

  const exercise = exercises[routine[current]];

  stopTimerInterval();

  timerRemaining = exercise.holdSeconds;
  timerComplete = false;

  updateTimerDisplay();

  document.getElementById("timerButton").disabled =
    false;

  document.getElementById("timerButton").textContent =
    getTimerButtonLabel();

  document.getElementById("pauseButton").style.display =
    "none";

  document.getElementById("resetTimerButton").style.display =
    "none";

  document.getElementById("timerStatus").textContent =
    "Ready";
}

// ------------------------------------------
// INITIALIZATION
// Display the first exercise when the page loads
// ------------------------------------------

showExercise();
