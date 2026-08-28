// Authentication Flow
document.getElementById('login-form').addEventListener('submit', (e) => {
  e.preventDefault();
  document.getElementById('login-modal').style.display = 'none';
});

document.getElementById('logout-btn').addEventListener('click', () => {
  document.getElementById('login-modal').style.display = 'flex';
});

// 1. Step Tracker Logic (Accelerometer Pedometer)
let stepCount = 0;
let isTracking = false;
let lastAccel = { x: 0, y: 0, z: 0 };
const threshold = 12; // Motion sensitivity threshold

const stepDisplay = document.getElementById('step-count');
const statusDisplay = document.getElementById('sensor-status');
const toggleBtn = document.getElementById('toggle-pedometer');

toggleBtn.addEventListener('click', async () => {
  if (!isTracking) {
    if (typeof DeviceMotionEvent !== 'undefined' && typeof DeviceMotionEvent.requestPermission === 'function') {
      try {
        const permissionState = await DeviceMotionEvent.requestPermission();
        if (permissionState === 'granted') {
          startPedometer();
        } else {
          statusDisplay.innerText = "Permission denied for motion sensors.";
        }
      } catch (e) {
        statusDisplay.innerText = "Error requesting sensor access.";
      }
    } else {
      startPedometer();
    }
  } else {
    stopPedometer();
  }
});

function startPedometer() {
  isTracking = true;
  toggleBtn.innerText = "Stop Auto-Tracking";
  statusDisplay.innerText = "Tracking active. Walk with your phone!";
  window.addEventListener('devicemotion', handleMotion);
}

function stopPedometer() {
  isTracking = false;
  toggleBtn.innerText = "Start Auto-Tracking";
  statusDisplay.innerText = "Tracking paused.";
  window.removeEventListener('devicemotion', handleMotion);
}

function handleMotion(event) {
  const acc = event.accelerationIncludingGravity;
  if (!acc) return;

  const deltaX = Math.abs(acc.x - lastAccel.x);
  const deltaY = Math.abs(acc.y - lastAccel.y);
  const deltaZ = Math.abs(acc.z - lastAccel.z);

  if (deltaX + deltaY + deltaZ > threshold) {
    stepCount++;
    stepDisplay.innerText = stepCount;
  }

  lastAccel = { x: acc.x, y: acc.y, z: acc.z };
}

// 2. Water Counter Logic
let waterIntake = 0;
const waterGoal = 3000;

function addWater(amount) {
  waterIntake += amount;
  updateWaterUI();
}

function resetWater() {
  waterIntake = 0;
  updateWaterUI();
}

function updateWaterUI() {
  document.getElementById('water-count').innerText = waterIntake;
  const percentage = Math.min((waterIntake / waterGoal) * 100, 100);
  document.getElementById('water-progress').style.width = percentage + '%';
}

// 3. Diet Analyzer Logic (Mock Nutritional Parsing)
const foodDatabase = {
  egg: { cal: 78, protein: 6, carbs: 0.6, fat: 5 },
  apple: { cal: 95, protein: 0.5, carbs: 25, fat: 0.3 },
  rice: { cal: 130, protein: 2.7, carbs: 28, fat: 0.3 },
  chicken: { cal: 165, protein: 31, carbs: 0, fat: 3.6 },
  oats: { cal: 150, protein: 5, carbs: 27, fat: 2.5 }
};

function analyzeDiet() {
  const input = document.getElementById('food-input').value.toLowerCase();
  let totalCal = 0, totalProtein = 0, totalCarbs = 0, totalFat = 0;

  // Simple keyword matching against basic food items
  Object.keys(foodDatabase).forEach(item => {
    if (input.includes(item)) {
      const data = foodDatabase[item];
      totalCal += data.cal;
      totalProtein += data.protein;
      totalCarbs += data.carbs;
      totalFat += data.fat;
    }
  });

  // Fallback estimates if unknown items are entered
  if (totalCal === 0 && input.trim() !== "") {
    totalCal = 250; totalProtein = 12; totalCarbs = 30; totalFat = 8;
  }

  document.getElementById('diet-calories').innerText = totalCal;
  document.getElementById('diet-protein').innerText = totalProtein.toFixed(1) + 'g';
  document.getElementById('diet-carbs').innerText = totalCarbs.toFixed(1) + 'g';
  document.getElementById('diet-fat').innerText = totalFat.toFixed(1) + 'g';
}

// 4. Gym Calorie Burn Calculator Logic
const burnRates = {
  weightlifting: 6, // Calories burned per minute
  treadmill: 10,
  cycling: 8,
  hiit: 12
};

function logWorkout() {
  const type = document.getElementById('workout-type').value;
  const duration = parseFloat(document.getElementById('workout-duration').value) || 0;

  if (duration <= 0) return;

  const rate = burnRates[type] || 5;
  const caloriesBurned = duration * rate;

  document.getElementById('burned-calories').innerText = `${caloriesBurned} kcal`;
}