const pads = [
  { key: "Q", id: "Heater-1", label: "Heater 1", src: "https://cdn.freecodecamp.org/testable-projects-fcc/audio/Heater-1.mp3" },
  { key: "W", id: "Heater-2", label: "Heater 2", src: "https://cdn.freecodecamp.org/testable-projects-fcc/audio/Heater-2.mp3" },
  { key: "E", id: "Heater-3", label: "Heater 3", src: "https://cdn.freecodecamp.org/testable-projects-fcc/audio/Heater-3.mp3" },
  { key: "A", id: "Heater-4", label: "Heater 4", src: "https://cdn.freecodecamp.org/testable-projects-fcc/audio/Heater-4_1.mp3" },
  { key: "S", id: "Clap", label: "Clap", src: "https://cdn.freecodecamp.org/testable-projects-fcc/audio/Heater-6.mp3" },
  { key: "D", id: "Open-HH", label: "Open HH", src: "https://cdn.freecodecamp.org/testable-projects-fcc/audio/Dsc_Oh.mp3" },
  { key: "Z", id: "Kick-n-Hat", label: "Kick n' Hat", src: "https://cdn.freecodecamp.org/testable-projects-fcc/audio/Kick_n_Hat.mp3" },
  { key: "X", id: "Kick", label: "Kick", src: "https://cdn.freecodecamp.org/testable-projects-fcc/audio/RP4_KICK_1.mp3" },
  { key: "C", id: "Closed-HH", label: "Closed HH", src: "https://cdn.freecodecamp.org/testable-projects-fcc/audio/Cev_H2.mp3" }
];

const grid = document.getElementById("pad-grid");
const display = document.getElementById("display");

function playPad(pad) {
  const audio = document.getElementById(pad.key);
  if (!audio) return;
  audio.currentTime = 0;
  const p = audio.play();
  if (p && typeof p.catch === "function") p.catch(() => {});
  display.textContent = pad.label;
}

pads.forEach((pad) => {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "drum-pad";
  btn.id = pad.id;
  btn.textContent = pad.key;
  const audio = document.createElement("audio");
  audio.className = "clip";
  audio.id = pad.key;
  audio.src = pad.src;
  btn.appendChild(audio);
  btn.addEventListener("click", () => playPad(pad));
  grid.appendChild(btn);
});

document.addEventListener("keydown", (e) => {
  const key = e.key.toUpperCase();
  const found = pads.find((p) => p.key === key);
  if (found) playPad(found);
});