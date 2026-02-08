/* ===============================
   INITIAL ELEMENTS
================================ */
const questionContainer = document.querySelector(".question-container");
const resultContainer = document.querySelector(".result-container");
const gifResult = document.querySelector(".gif-result");
const heartLoader = document.querySelector(".cssload-main");
const yesBtn = document.querySelector(".js-yes-btn");
const noBtn = document.querySelector(".js-no-btn");

/* ===============================
   NO BUTTON – ALWAYS RUNS AWAY
================================ */
noBtn.addEventListener("mouseover", () => {
  const newX = Math.floor(Math.random() * questionContainer.offsetWidth);
  const newY = Math.floor(Math.random() * questionContainer.offsetHeight);

  noBtn.style.left = `${newX}px`;
  noBtn.style.top = `${newY}px`;
});

/* ===============================
   YES BUTTON – DODGE ONLY 2 TIMES
================================ */
let yesDodgeCount = 0;

const yesOriginal = {
  position: getComputedStyle(yesBtn).position
};

function moveYesButton() {
  const minJump = 120;
  const maxJump = 220;

  const dirX = Math.random() < 0.5 ? -1 : 1;
  const dirY = Math.random() < 0.5 ? -1 : 1;

  const moveX = (minJump + Math.random() * (maxJump - minJump)) * dirX;
  const moveY = (minJump + Math.random() * (maxJump - minJump)) * dirY;

  yesBtn.style.position = "relative";
  yesBtn.style.left = moveX + "px";
  yesBtn.style.top = moveY + "px";
}

/* ✅ YES SUCCESS LOGIC (WRAPPED PROPERLY) */
function handleYesSuccess() {
  questionContainer.style.display = "none";
  heartLoader.style.display = "inherit";

  setTimeout(() => {
    heartLoader.style.display = "none";
    resultContainer.style.display = "inherit";
    gifResult.play();
  }, 3000);
}

/* ✅ YES CLICK HANDLER */
yesBtn.addEventListener("click", (e) => {
  if (yesDodgeCount < 2) {
    e.preventDefault();
    yesDodgeCount++;
    moveYesButton();
    return;
  }

  // Restore original position
  yesBtn.style.position = yesOriginal.position;
  yesBtn.style.left = "";
  yesBtn.style.top = "";

  // 🔥 CONTINUE NORMAL FLOW
  handleYesSuccess();
});

/* ===============================
   MAIL FLOW
================================ */
const memoriesBtn = document.querySelector(".Our-Love-Memories");
const mailScreen = document.querySelector(".mail-screen");
const mailGridScreen = document.querySelector(".mail-grid-screen");
const openMainMail = document.getElementById("openMainMail");

memoriesBtn.addEventListener("click", () => {
  resultContainer.style.display = "none";
  mailScreen.style.display = "flex";
  startLoveRain();
});

openMainMail.addEventListener("click", () => {
  mailScreen.style.display = "none";
  mailGridScreen.style.display = "flex";
  startLoveRain();
});

/* ===============================
   LOVE RAIN (SAFE)
================================ */
const loveRain = document.getElementById("love-rain");
let rainInterval = null;

function startLoveRain() {
  if (!loveRain || rainInterval) return;

  rainInterval = setInterval(() => {
    const heart = document.createElement("div");
    heart.className = "heart";

    const hearts = ["💗","💖","❤️","💕","💚","🩵","❤️‍🔥","🩷","💛","💙","💜","🩶","💓","💘"];
    heart.innerText = hearts[Math.floor(Math.random() * hearts.length)];

    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = 16 + Math.random() * 18 + "px";
    heart.style.animationDuration = 3 + Math.random() * 2 + "s";

    loveRain.appendChild(heart);
    setTimeout(() => heart.remove(), 5000);
  }, 200);
}

function stopLoveRain() {
  clearInterval(rainInterval);
  rainInterval = null;
  if (loveRain) loveRain.innerHTML = "";
}

/* ===============================
   LETTER VIEWER
================================ */
const letters = [
  {
    image: "assets/memories/1.jpg",
    text: "Enti chusthunnav kanisam okka memory aiya create chesukunama manam 😡 nee thokkalo unclarity valla motham spoil chesi sachav Karre Dhana."
  },
  {
    image: "assets/memories/2.jpg",
    text: "Sarly kanisam eppati nundi aina vere valla kosam kakunda mana kosam alochinchave . Neku emo telidhu gani naku matram enjoyment aina love aina godava aina neethone . please aa neeku emi lekapovachu kani naku vunnai . kanisam eppati nundi aina mana gurinchi alochisthav ani anukuntunna."
  },
  {
    image: "assets/memories/3.jpg",
    text: "malli fresh ga start chedham 🥰 . Edhigo bokeh tesuko , LOVE You aa Black Beautyyy😘❤️."
  },
  {
    image: "assets/memories/4.jpg",
    text: "Kanisam eppati nundi aina manchi memories create chaiyataniki permission evvave please and chance kuda ?"
  }
];

function typeMessage(element, text, speed = 40) {
  element.innerText = "";   // clear old text
  let index = 0;

  function typeNext() {
    if (index < text.length) {
      element.innerText += text.charAt(index);
      index++;
      setTimeout(typeNext, speed);
    }
  }

  typeNext();
}


const mailItems = document.querySelectorAll(".mail-item");
const letterScreen = document.querySelector(".letter-screen");
const letterImage = document.getElementById("letterImage");
const letterMessage = document.getElementById("letterMessage");
const backBtn = document.getElementById("backToMails");

// ===============================
// TYPING EFFECT (ONLY ONE AT A TIME)
// ===============================

let typingTimeout = null;

function typeMessage(element, text, speed = 35) {
  // Stop any previous typing
  if (typingTimeout) {
    clearTimeout(typingTimeout);
    typingTimeout = null;
  }

  element.innerText = ""; // clear old text
  let index = 0;

  function typeNext() {
    if (index < text.length) {
      element.innerText += text.charAt(index);
      index++;
      typingTimeout = setTimeout(typeNext, speed);
    } else {
      typingTimeout = null; // typing finished
    }
  }

  typeNext();
}


mailItems.forEach(item => {
  item.addEventListener("click", () => {
    const index = item.dataset.index;
    const data = letters[index];

    letterImage.src = data.image;

    mailGridScreen.style.display = "none";
    letterScreen.style.display = "flex";

    // Wait a tiny bit, then start typing
    setTimeout(() => {
      typeMessage(letterMessage, data.text, 60);
    }, 50);
  });
});



backBtn.addEventListener("click", () => {
  // STOP typing immediately
  if (typingTimeout) {
    clearTimeout(typingTimeout);
    typingTimeout = null;
  }

  letterMessage.innerText = ""; // clear half-typed text

  letterScreen.style.display = "none";
  mailGridScreen.style.display = "flex";
});





