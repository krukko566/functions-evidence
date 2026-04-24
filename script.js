// Koen Kruk
// 4/24/2026
// EVIDENCE: JS Functions

function promptWidth() {
  const input = window.prompt("What is the width of your triangle?");
  return parseFloat(input);
}

function promptHeight() {
  const input = window.prompt("What is the height of your triangle?");
  return parseFloat(input);
}

function calculateArea(width, height) {
  return (width * height) / 2;
}

const width = promptWidth();
const height = promptHeight();
const area = calculateArea(width, height);

if (!isNaN(area)) {
  window.alert(`The area of your triangle is ${area}!`);
} else {
  window.alert("You can only input numbers!");
}
