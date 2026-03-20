const duas = [
  "اللهم تقبل منا ومنكم صالح الأعمال",
  "تقبل الله منا ومنكم",
  "اللهم اجعل هذا العيد فرحةً لكل مسلم"
];

const greetings = {
  en: (name) => `Eid ul Fitr Mubarak, ${name}!`,
  ur: (name) => `عید الفطر مبارک، ${name}!`,
  ar: (name) => `عيد الفطر مبارك، ${name}!`
};

// Auto load saved name
window.onload = function () {
  let savedName = localStorage.getItem("eidName");
  if (savedName) showGreeting(savedName);
};

function generateGreeting() {
  let name = document.getElementById("nameInput").value;

  if (!name.trim()) {
    alert("Enter name!");
    return;
  }

  localStorage.setItem("eidName", name);

  showGreeting(name);

  let modal = bootstrap.Modal.getInstance(document.getElementById('nameModal'));
  modal.hide();
}

function showGreeting(name) {
  let lang = document.getElementById("langSelect").value;
  let randomDua = duas[Math.floor(Math.random() * duas.length)];

  let text = greetings[lang](name);

  let senderArabic = "محمد ایان احمد";

  document.getElementById("output").innerHTML = `
    <div class="eid-text">${text}</div>
    <div class="dua">${randomDua}</div>

    <div class="signature">
      From: <strong>Muhammad Eyyan Ahmad</strong>
    </div>

    <div class="arabic-name">
      ${senderArabic}
    </div>
  `;

  speak(text);
  playSound();
  fireworks();
}

// Voice
function speak(text) {
  let speech = new SpeechSynthesisUtterance(text);
  speech.lang = "en-US";
  window.speechSynthesis.speak(speech);
}

// Sound
function playSound() {
  document.getElementById("eidSound").play();
}

// Fireworks Confetti
function fireworks() {
  let duration = 2000;
  let end = Date.now() + duration;

  (function frame() {
    confetti({
      particleCount: 5,
      spread: 100,
      origin: {
        x: Math.random(),
        y: Math.random() - 0.2
      }
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();
}