const PHRASES = {
  "Hello": {
    "en-IN": "Hello",
    "kn-IN": "ನಮಸ್ಕಾರ (Namaskara)",
    "hi-IN": "नमस्ते (Namaste)",
    left: "rotate(12 66 90)",
    right: "rotate(-115 134 90)"
  },
  "Thank You": {
    "en-IN": "Thank You",
    "kn-IN": "ಧನ್ಯವಾದಗಳು (Dhanyavadagalu)",
    "hi-IN": "धन्यवाद (Dhanyavad)",
    left: "rotate(55 66 90)",
    right: "rotate(-55 134 90)"
  },
  "Help": {
    "en-IN": "Please help me",
    "kn-IN": "ದಯವಿಟ್ಟು ಸಹಾಯ ಮಾಡಿ",
    "hi-IN": "कृपया मेरी मदद करें",
    left: "rotate(95 66 90)",
    right: "rotate(-95 134 90)"
  },
  "Doctor": {
    "en-IN": "I need a doctor",
    "kn-IN": "ನನಗೆ ವೈದ್ಯರ ಅಗತ್ಯವಿದೆ",
    "hi-IN": "मुझे डॉक्टर की ज़रूरत है",
    left: "rotate(20 66 90)",
    right: "rotate(-80 134 90)"
  },
  "School": {
    "en-IN": "School",
    "kn-IN": "ಶಾಲೆ (Shale)",
    "hi-IN": "स्कूल (School)",
    left: "rotate(40 66 90)",
    right: "rotate(-40 134 90)"
  },
  "Emergency": {
    "en-IN": "Emergency! I need urgent assistance!",
    "kn-IN": "ತುರ್ತು ಪರಿಸ್ಥಿತಿ! ತಕ್ಷಣ ಸಹಾಯ ಬೇಕು!",
    "hi-IN": "आपातकाल! मुझे तुरंत सहायता चाहिए!",
    left: "rotate(140 66 90)",
    right: "rotate(-140 134 90)"
  }
};

const langSelect = document.getElementById("language");
const video = document.getElementById("webcam");
const canvas = document.getElementById("overlay");
const ctx = canvas.getContext("2d");
const statusPill = document.getElementById("cameraStatus");
const detectedText = document.getElementById("detectedText");
const leftArm = document.getElementById("leftArm");
const rightArm = document.getElementById("rightArm");
const avatarCaption = document.getElementById("avatarCaption");

let stream = null;
let drawLoop = null;

function speak(text) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = langSelect.value;
  window.speechSynthesis.speak(utter);
}

function animateAvatar(phraseKey) {
  const key = Object.keys(PHRASES).find(k => phraseKey.toLowerCase().includes(k.toLowerCase())) || "Hello";
  const data = PHRASES[key];
  leftArm.setAttribute("transform", data.left);
  rightArm.setAttribute("transform", data.right);
  const localized = data[langSelect.value] || data["en-IN"];
  avatarCaption.textContent = localized;
  setTimeout(() => {
    leftArm.setAttribute("transform", "rotate(15 66 90)");
    rightArm.setAttribute("transform", "rotate(-15 134 90)");
  }, 1800);
}

function drawLandmarksDemo() {
  canvas.width = video.clientWidth || 320;
  canvas.height = video.clientHeight || 220;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const t = Date.now() * 0.003;
  const cx = canvas.width / 2 + Math.sin(t) * 16;
  const cy = canvas.height / 2 + Math.cos(t) * 8;
  ctx.fillStyle = "#38bdf8";
  for (let i = 0; i < 21; i++) {
    const angle = (i / 21) * Math.PI * 2;
    const r = 18 + (i % 5) * 9;
    ctx.beginPath();
    ctx.arc(cx + Math.cos(angle) * r, cy + Math.sin(angle) * r, 3.5, 0, Math.PI * 2);
    ctx.fill();
  }
  drawLoop = requestAnimationFrame(drawLandmarksDemo);
}

document.getElementById("startCam").addEventListener("click", async () => {
  try {
    stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: false });
    video.srcObject = stream;
    statusPill.textContent = "Camera Active · Tracking 21 pts";
    document.getElementById("startCam").disabled = true;
    document.getElementById("stopCam").disabled = false;
    drawLandmarksDemo();
  } catch (err) {
    statusPill.textContent = "Camera Blocked — Use Demo Mode";
  }
});

document.getElementById("stopCam").addEventListener("click", () => {
  if (stream) {
    stream.getTracks().forEach(t => t.stop());
    stream = null;
  }
  cancelAnimationFrame(drawLoop);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  statusPill.textContent = "Camera Off";
  document.getElementById("startCam").disabled = false;
  document.getElementById("stopCam").disabled = true;
});

document.getElementById("demoSign").addEventListener("click", () => {
  const keys = Object.keys(PHRASES);
  const randomKey = keys[Math.floor(Math.random() * keys.length)];
  const msg = PHRASES[randomKey][langSelect.value];
  detectedText.textContent = msg;
  animateAvatar(randomKey);
});

document.getElementById("speakBtn").addEventListener("click", () => {
  speak(detectedText.textContent);
});

document.getElementById("translateBtn").addEventListener("click", () => {
  const val = document.getElementById("textInput").value.trim();
  if (!val) return;
  animateAvatar(val);
});

document.querySelectorAll(".chip").forEach(btn => {
  btn.addEventListener("click", () => {
    const phrase = btn.dataset.phrase;
    document.getElementById("textInput").value = phrase;
    detectedText.textContent = PHRASES[phrase][langSelect.value];
    animateAvatar(phrase);
  });
});

document.getElementById("btnEmergency").addEventListener("click", () => {
  const msg = PHRASES["Emergency"][langSelect.value];
  detectedText.textContent = msg;
  animateAvatar("Emergency");
  speak(msg);
});

// Populate Learning Module
const learnGrid = document.getElementById("learnGrid");
Object.entries(PHRASES).forEach(([key, val]) => {
  const card = document.createElement("div");
  card.className = "mini-card";
  card.innerHTML = `<h5>${key}</h5><p>${val["kn-IN"]}<br>${val["hi-IN"]}</p>`;
  card.style.cursor = "pointer";
  card.addEventListener("click", () => animateAvatar(key));
  learnGrid.appendChild(card);
});

// Register offline Service Worker
if ("serviceWorker" in navigator) {
  navigator.serviceWorker.register("sw.js").catch(() => {});
}
