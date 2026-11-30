// Task 1: Countdown from 5 using setInterval and stop at zero
let count = 5;
const timer = setInterval(() => {
  console.log("Countdown:", count);
  if (count === 0) {
    clearInterval(timer);
    console.log("Countdown finished!");
  }
  count--;
}, 300);

// Task 2: delay(ms) function returning a Promise
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function runDelayedGreeting() {
  await delay(200);
  console.log("Delayed message after 200ms: Hello Anthonikumar!");
}
runDelayedGreeting();

// Task 3: Promise.allSettled with one failing task
const fetchProfile = Promise.resolve("Profile Loaded");
const fetchGrades = Promise.reject(new Error("Grades Server Timeout"));
const fetchAttendance = Promise.resolve("Attendance: 92%");

Promise.allSettled([fetchProfile, fetchGrades, fetchAttendance]).then((results) => {
  results.forEach((res, idx) => {
    console.log(`Task ${idx + 1} Status:`, res.status, "| Detail:", res.value ?? res.reason.message);
  });
});