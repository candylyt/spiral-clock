// Mario Kart Spiral Clock - CLEANED SPIRAL VERSION
// Simple circles, no trails, with quarter markers for interpretation

let prevMinute = -1;
let startTimeOffset = 0; // Offset to sync with actual time

function setup() {
  createCanvas(800, 800);
  angleMode(DEGREES);
  smooth();

  // Calculate offset to sync animation with actual time
  let now = new Date();
  let actualMillis =
    (now.getHours() % 12) * 3600000 + // 12-hour format
    now.getMinutes() * 60000 +
    now.getSeconds() * 1000 +
    now.getMilliseconds();
  startTimeOffset = actualMillis;
}

function draw() {
  // Clean background - no transparency
  background(45, 45, 50);

  // Get current time - use millis() for smooth animation but offset to actual time
  let currentMillis = millis() + startTimeOffset;

  // Calculate smooth time values directly from millis
  // This ensures no jumps during animation
  let totalSeconds = currentMillis / 1000;
  let totalMinutes = totalSeconds / 60;
  let totalHours = totalMinutes / 60;

  // Get smooth values that loop properly
  let smoothSecond = totalSeconds % 60;
  let smoothMinute = totalMinutes % 60;
  let smoothHour = totalHours % 12; // 12-hour format

  // Sync check with actual time (for minute logging)
  let m = Math.floor(smoothMinute);
  let s = Math.floor(smoothSecond);
  let h = Math.floor(smoothHour);

  // Log minute changes
  if (m !== prevMinute) {
    console.log(m);
    prevMinute = m;
  }

  // Move origin to center
  translate(width / 2, height / 2);

  // Draw track lines first (bottom layer)
  drawTrackLines();

  // Calculate radial distances (0 = center, max = edge)
  // Using smooth values for continuous motion without jumps
  let secondRadius = constrain(map(smoothSecond, 0, 60, 0, 260), 0, 260);
  let minuteRadius = constrain(map(smoothMinute, 0, 60, 0, 300), 0, 300);
  let hourRadius = constrain(map(smoothHour, 0, 12, 0, 360), 0, 360); // 12 hours

  // Calculate angles (spiral effect)
  let secondAngle = map(smoothSecond, 0, 60, 0, 720) - 90; // 2 full rotations
  let minuteAngle = map(smoothMinute, 0, 60, 0, 360) - 90; // 1 full rotation
  let hourAngle = map(smoothHour, 0, 12, 0, 360) - 90; // 1 full rotation for 12 hours

  // Draw circles only (no karts)
  // Hours = biggest (most important)
  drawCircle(hourAngle, hourRadius, color(66, 135, 245), 40);

  // Minutes = medium
  drawCircle(minuteAngle, minuteRadius, color(76, 209, 55), 28);

  // Seconds = smallest (obvious by movement)
  drawCircle(secondAngle, secondRadius, color(245, 66, 66), 20);

  // Draw interval markers LAST so they're always on top and visible
  drawIntervalMarkers();
}

function drawTrackLines() {
  // Draw only the spiral lines (no markers yet)

  // Hours lane (outermost) - Blue - 12 hour format
  drawTrackLine(0, 12, 360, 360, color(66, 135, 245, 100), 1);

  // Minutes lane (middle) - Green
  drawTrackLine(0, 60, 300, 360, color(76, 209, 55, 100), 1);

  // Seconds lane (innermost) - Red
  drawTrackLine(0, 60, 260, 720, color(245, 66, 66, 100), 1);
}

function drawIntervalMarkers() {
  // Draw markers on top of everything so they're always visible

  // Hours markers
  drawIntervalMarkersOnPath(0, 24, 360, 360, color(66, 135, 245, 180), 6, 12); // More opaque

  // Minutes markers
  drawIntervalMarkersOnPath(0, 60, 300, 360, color(76, 209, 55, 180), 5, 4);

  // Seconds markers
  drawIntervalMarkersOnPath(0, 60, 260, 720, color(245, 66, 66, 180), 4, 4);
}

function drawTrackLine(
  minTime,
  maxTime,
  maxRadius,
  maxAngle,
  lineColor,
  lineWeight
) {
  // Draw a smooth spiral line from center to end (0% to 100%)
  noFill();
  stroke(lineColor);
  strokeWeight(lineWeight);

  // Draw the spiral path from center (0%) to 100%
  beginShape();
  for (let q = 0.0; q <= 1.0; q += 0.01) {
    let t = maxTime * q;
    let r = map(t, 0, maxTime, 0, maxRadius);
    let a = map(t, 0, maxTime, 0, maxAngle) - 90;
    let x = r * cos(a);
    let y = r * sin(a);
    vertex(x, y);
  }
  endShape();
}

function drawIntervalMarkersOnPath(
  minTime,
  maxTime,
  maxRadius,
  maxAngle,
  markerColor,
  markerSize,
  numMarkers
) {
  // Draw markers at regular intervals along the spiral path

  fill(markerColor);
  noStroke();

  for (let i = 1; i <= numMarkers; i++) {
    let fraction = i / numMarkers;
    let t = maxTime * fraction;
    let r = map(t, 0, maxTime, 0, maxRadius);
    let a = map(t, 0, maxTime, 0, maxAngle) - 90;
    let x = r * cos(a);
    let y = r * sin(a);

    circle(x, y, markerSize);
  }
}

function drawCircle(angle, radius, circleColor, circleSize) {
  push();

  // Rotate to the circle's spiral position
  rotate(angle);

  // Move to radial position
  translate(radius, 0);

  // Draw subtle glow
  noStroke();
  fill(red(circleColor), green(circleColor), blue(circleColor), 100);
  circle(0, 0, circleSize * 0.5);

  pop();
}
