const aircraft = [
  ["skyhawk.png", "Cessna 172P Skyhawk", "Light single", "Cessna 172P above a city and farmland"],
  ["B747.jpg", "Boeing 747", "Wide-body airliner", "Boeing 747 on the runway"],
  ["f16.jpg", "F-16 Falcon", "Fighter", "F-16 Falcon on the runway"]
];
const controls = document.querySelector("#controls");
const photo = document.querySelector("#aircraft");
let index = 0;

function changePlane(step) {
  index = (index + step + aircraft.length) % aircraft.length;
  const [file, name, category, description] = aircraft[index];
  photo.src = file;
  photo.alt = description;
  document.querySelector("#model").textContent = name;
  document.querySelector("#type").textContent = category;
  document.querySelector("#count").textContent = "0" + (index + 1) + " / 03";
}

controls.firstElementChild.onclick = () => changePlane(-1);
controls.lastElementChild.onclick = () => changePlane(1);
controls.hidden = false;
