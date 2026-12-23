// ==========================================
// STRETCHING HELP - EXERCISE LIBRARY
// ==========================================
//
// Each exercise contains:
//   name         - Display name
//   position     - Seated or Standing
//   sides        - Left and Right, if applicable
//   instructions - Step-by-step instructions
//   repetitions  - Number of repetitions
//   holdSeconds  - Duration of each repetition
//   photo        - Path to instructional image
//
// ==========================================

const exercises = {

  // ========================================
  // NECK
  // ========================================

  // 01 - Chin Tucks
  chinTucks: {
    name: "Chin Tucks",
    position: "Seated",
    instructions: [
      "Sit upright with your shoulders relaxed.",
      "Look straight ahead.",
      "Gently draw your chin straight backward.",
      "Keep your head level.",
      "Hold briefly, then relax."
    ],
    repetitions: 10,
    holdSeconds: 3,
    photo: "images/chin-tuck.png"
  },

  // 02 - Gentle Head Turns
  headTurns: {
    name: "Gentle Head Turns",
    position: "Seated",
    sides: ["Left", "Right"],
    instructions: [
      "Sit upright with your shoulders relaxed.",
      "Slowly turn your head toward the indicated side.",
      "Turn only as far as is comfortable.",
      "Hold gently, then return to center."
    ],
    repetitions: 5,
    holdSeconds: 5,
    photo: "images/head-turns.png"
  },

  // 03 - Lateral Neck Stretch
  lateralNeckStretch: {
    name: "Lateral Neck Stretch",
    position: "Seated",
    sides: ["Left", "Right"],
    instructions: [
      "Sit upright with your shoulders relaxed.",
      "Gently tilt your ear toward the indicated shoulder.",
      "Keep both shoulders relaxed and lowered.",
      "Do not pull on your head with your hand.",
      "Hold, then slowly return to center."
    ],
    repetitions: 2,
    holdSeconds: 15,
    photo: "images/neck-lateral-stretch.png"
  },


  // ========================================
  // SHOULDERS, CHEST AND UPPER BACK
  // ========================================

  // 04 - Gentle Shoulder Rolls
  shoulderRolls: {
    name: "Gentle Shoulder Rolls",
    position: "Seated",
    instructions: [
      "Sit upright with your arms relaxed.",
      "Slowly roll your shoulders upward, backward and down.",
      "Complete five backward circles.",
      "Reverse direction for five forward circles.",
      "Keep the movements smooth and comfortable."
    ],
    repetitions: 10,
    holdSeconds: 3,
    photo: "images/shoulder-rolls.png"
  },

  // 05 - Shoulder Blade Squeezes
  shoulderBladeSqueezes: {
    name: "Shoulder Blade Squeezes",
    position: "Seated",
    instructions: [
      "Sit upright with your shoulders relaxed.",
      "Gently draw your shoulder blades together.",
      "Keep your shoulders down.",
      "Hold briefly, then relax."
    ],
    repetitions: 8,
    holdSeconds: 3,
    photo: "images/shoulder-blade-squeezes.png"
  },

  // 06 - Seated Chest Opening
  seatedChestOpening: {
    name: "Seated Chest Opening",
    position: "Seated",
    instructions: [
      "Sit upright with your feet flat on the floor.",
      "Clasp your hands behind your back if comfortable.",
      "Gently move your hands away from your body.",
      "Open your chest without arching your lower back.",
      "Hold while breathing normally."
    ],
    repetitions: 2,
    holdSeconds: 20,
    photo: "images/seated-chest-opening.png"
  },

  // 07 - Seated Upper-Back Stretch
  seatedUpperBackStretch: {
    name: "Seated Upper-Back Stretch",
    position: "Seated",
    instructions: [
      "Sit upright with your feet flat on the floor.",
      "Clasp your hands together in front of you.",
      "Reach your hands gently forward.",
      "Allow your upper back to round slightly.",
      "Hold, then slowly return upright."
    ],
    repetitions: 2,
    holdSeconds: 20,
    photo: "images/seated-upper-back-stretch.png"
  },


  // ========================================
  // WRISTS, HANDS AND FINGERS
  // ========================================

  // 08 - Wrist Flexor Stretch
  wristFlexorStretch: {
    name: "Wrist Flexor Stretch",
    position: "Seated",
    sides: ["Left", "Right"],
    instructions: [
      "Extend the indicated arm with your palm facing upward.",
      "Keep your elbow comfortably straight.",
      "Use your opposite hand to gently draw the fingers downward and back.",
      "Feel a gentle stretch along the underside of your forearm.",
      "Hold without forcing the wrist."
    ],
    repetitions: 1,
    holdSeconds: 15,
    photo: "images/wrist-flexor-stretch.png"
  },

  // 09 - Wrist Extensor Stretch
  wristExtensorStretch: {
    name: "Wrist Extensor Stretch",
    position: "Seated",
    sides: ["Left", "Right"],
    instructions: [
      "Extend the indicated arm with your palm facing downward.",
      "Gently bend your wrist so your fingers point toward the floor.",
      "Use your opposite hand to gently assist the stretch.",
      "Feel the stretch along the top of your forearm.",
      "Hold without forcing the wrist."
    ],
    repetitions: 1,
    holdSeconds: 15,
    photo: "images/wrist-extensor-stretch.png"
  },

  // 10 - Finger and Hand Mobility
  fingerHandMobility: {
    name: "Finger and Hand Mobility",
    position: "Seated",
    instructions: [
      "Begin with both hands open and relaxed.",
      "Spread your fingers apart.",
      "Return to the relaxed open position.",
      "Gently close your hands into fists.",
      "Return to the relaxed open position.",
      "Repeat the entire sequence."
    ],
    repetitions: 10,
    holdSeconds: 4,
    photo: "images/finger-extension.png"
  },


  // ========================================
  // TORSO AND LOWER BACK
  // ========================================

  // 11 - Gentle Seated Trunk Rotation
  seatedTrunkRotation: {
    name: "Gentle Seated Trunk Rotation",
    position: "Seated",
    sides: ["Left", "Right"],
    instructions: [
      "Sit upright with both feet flat on the floor.",
      "Gently rotate your upper body toward the indicated side.",
      "Rest your opposite hand on your thigh.",
      "Keep your hips facing forward.",
      "Hold without pulling forcefully.",
      "Slowly return to center."
    ],
    repetitions: 1,
    holdSeconds: 20,
    photo: "images/seated-trunk-rotation.png"
  },

  // 12 - Seated Pelvic Tilt
  seatedPelvicTilt: {
    name: "Seated Pelvic Tilt",
    position: "Seated",
    instructions: [
      "Sit upright with your feet flat on the floor.",
      "Begin with the natural curve in your lower back.",
      "Gently tighten your abdominal muscles.",
      "Tuck your tailbone underneath you.",
      "Allow your lower back to flatten slightly.",
      "Hold briefly, then return to your natural position."
    ],
    repetitions: 10,
    holdSeconds: 3,
    photo: "images/seated-pelvic-tilt.png"
  },

  // 13 - Seated Single Knee to Chest
  seatedSingleKneeToChest: {
    name: "Seated Single Knee to Chest",
    position: "Seated",
    sides: ["Left", "Right"],
    instructions: [
      "Sit upright in a stable chair.",
      "Lift the indicated knee toward your chest.",
      "Support your leg with both hands.",
      "Gently draw your thigh closer to your body.",
      "Keep your opposite foot on the floor.",
      "Hold, then slowly lower your leg."
    ],
    repetitions: 1,
    holdSeconds: 20,
    photo: "images/seated-single-knee-to-chest.png"
  },


  // ========================================
  // HIPS AND LEGS
  // ========================================

  // 14 - Standing Hip Flexor Stretch
  standingHipFlexorStretch: {
    name: "Standing Hip Flexor Stretch",
    position: "Standing",
    sides: ["Left", "Right"],
    instructions: [
      "Stand upright with your hands on your hips.",
      "Step backward with the leg being stretched.",
      "Gently bend your front knee.",
      "Tuck your pelvis slightly and shift your hips forward.",
      "Keep your torso upright without arching your lower back.",
      "Feel the stretch at the front of your rear hip."
    ],
    repetitions: 1,
    holdSeconds: 20,
    photo: "images/standing-hip-flexor-stretch.png"
  },

  // 15 - Seated Hamstring Stretch
  seatedHamstringStretch: {
    name: "Seated Hamstring Stretch",
    position: "Seated",
    sides: ["Left", "Right"],
    instructions: [
      "Sit on a stable chair.",
      "Extend the indicated leg forward.",
      "Rest your heel on the floor with your toes pointing upward.",
      "Keep your knee comfortably straight.",
      "Gently lean forward from your hips.",
      "Feel the stretch along the back of your thigh."
    ],
    repetitions: 1,
    holdSeconds: 20,
    photo: "images/seated-hamstring-stretch.png"
  },

  // 16 - Standing Calf Stretch
  standingCalfStretch: {
    name: "Standing Calf Stretch",
    position: "Standing",
    sides: ["Left", "Right"],
    instructions: [
      "Stand facing a wall with your hands against it.",
      "Step backward with the leg being stretched.",
      "Keep your rear knee straight and your heel on the floor.",
      "Gently bend your front knee and lean forward.",
      "Keep your rear foot pointing forward.",
      "Feel the stretch in your rear calf."
    ],
    repetitions: 1,
    holdSeconds: 20,
    photo: "images/standing-calf-stretch.png"
  },

  // 17 - Seated Ankle Circles
  seatedAnkleCircles: {
    name: "Seated Ankle Circles",
    position: "Seated",
    sides: ["Left", "Right"],
    instructions: [
      "Sit upright with your feet flat on the floor.",
      "Raise the indicated foot slightly off the floor.",
      "Slowly rotate your foot at the ankle.",
      "Complete five circles in one direction.",
      "Reverse direction for five more circles.",
      "Keep the movement smooth and comfortable."
    ],
    repetitions: 10,
    holdSeconds: 2,
    photo: "images/seated-ankle-circles.png"
  },

  // 18 - Standing Quadriceps Stretch
  standingQuadricepsStretch: {
    name: "Standing Quadriceps Stretch",
    position: "Standing",
    sides: ["Left", "Right"],
    instructions: [
      "Stand beside a wall for balance.",
      "Bend the knee of the leg being stretched.",
      "Reach behind and gently grasp your ankle.",
      "Draw your heel toward your buttocks.",
      "Keep your knees close together and your torso upright.",
      "Feel a gentle stretch along the front of your thigh.",
      "Do not force the movement or stretch through knee pain."
    ],
    repetitions: 1,
    holdSeconds: 20,
    photo: "images/standing-quadriceps-stretch.png"
  }

};