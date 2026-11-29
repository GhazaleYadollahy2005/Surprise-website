const pages = [...document.querySelectorAll(".page")];

function showPage(id) {
pages.forEach(p => p.classList.toggle("active",p.id === id));
}

const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const intro = document.getElementById("intro");

let noClicks = 0;

noBtn.addEventListener("click",() => {

noClicks++;

if(noClicks === 1) {

intro.textContent = "یعنی دوست نداری خوشحالم کنی؟ 🥺";
noBtn.style.transform = "scale(.65)";
yesBtn.style.transform = "scale(1.25)";

} else {

intro.textContent = "ایو ایو ایو ";
noBtn.style.transform = "scale(.18)";
noBtn.disabled = true;
yesBtn.style.transform = "scale(1.5)";

}

});

yesBtn.addEventListener("click",() => showPage("page2"));


const grid = document.getElementById("prizeGrid");
const layer = document.getElementById("boxLayer");
const startBtn = document.getElementById("startBtn");
const result = document.getElementById("result");
const actions = document.getElementById("actions");
const chanceBtn = document.getElementById("chanceBtn");
const buyBtn = document.getElementById("buyBtn");

let attempt = 0;
let locked = false;
let boxEls = [];


function createBoxes() {

layer.innerHTML = "";
boxEls = [];

for(let i = 0; i < 8; i++) {

const box = document.createElement("button");

box.className = "gift";
box.type = "button";
box.innerHTML = "<span>🎁</span>";

box.addEventListener("click",() => pick(box));

layer.appendChild(box);
boxEls.push(box);

}

}


function shuffleBoxes() {

const old = new Map(boxEls.map(b => [b,b.getBoundingClientRect()]));

const order = [...boxEls];

for(let i = order.length - 1; i > 0; i--) {

const j = Math.floor(Math.random() * (i + 1));

[order[i],order[j]] = [order[j],order[i]];

}

order.forEach(b => layer.appendChild(b));

boxEls.forEach(b => {

const a = old.get(b);
const z = b.getBoundingClientRect();

b.animate(

[
{
transform: "translate(" + (a.left-z.left) + "px," + (a.top-z.top) + "px) rotate(-8deg)"
},

{
transform: "translate(0,0) rotate(0)"
}
],

{
duration: 230,
easing: "ease-in-out"
}

);

});

}


function shuffleForThreeSeconds(done) {

let rounds = 0;

const timer = setInterval(() => {

shuffleBoxes();

rounds++;

if(rounds >= 12) {

clearInterval(timer);

setTimeout(done,260);

}

},230);

}


function mixSequence() {

return Math.random() < .5

? ["طلا","پوچ","آیفون چری"]

: ["پوچ","طلا","آیفون چری"];

}

let sequence = mixSequence();


function hideAllPrizes() {

[...grid.querySelectorAll('.prize')].forEach(card => {

card.classList.remove('revealed');
card.classList.add('concealed');

});

}


function startRound(done) {

locked = false;

hideAllPrizes();

actions.style.display = "none";

result.textContent = "";

createBoxes();

layer.style.display = "grid";

shuffleForThreeSeconds(() => {

if(done) done();

});

}


const prizeCards = [...grid.querySelectorAll('.prize')];

const originalPrizeHTML = prizeCards.map(card => card.innerHTML);

const prizeHTMLByName = {};

prizeCards.forEach((card,index) => {

const name = card.querySelector('b')?.textContent.trim() || '';

if(!prizeHTMLByName[name]) {

prizeHTMLByName[name] = originalPrizeHTML[index];

}

});


function pick(box) {

if(locked || attempt >= 3) return;

locked = true;

attempt++;

const prizeName = sequence[attempt-1];

const boxRect = box.getBoundingClientRect();

const boxX = boxRect.left + boxRect.width/2;
const boxY = boxRect.top + boxRect.height/2;


const selectedCard = prizeCards.reduce((nearest,card) => {

const r = card.getBoundingClientRect();

const dx = (r.left+r.width/2)-boxX;
const dy = (r.top+r.height/2)-boxY;

const distance = dx*dx + dy*dy;

return !nearest || distance < nearest.distance

? {card,distance}

: nearest;

},null).card;


if(prizeHTMLByName[prizeName]) {

selectedCard.innerHTML = prizeHTMLByName[prizeName];

}

hideAllPrizes();

selectedCard.classList.remove('concealed');
selectedCard.classList.add('revealed');

box.classList.add("chosen");

boxEls.forEach(b => {

if(b !== box) b.disabled = true;

});


result.textContent = prizeName === "پوچ"

? "پوچ یعنی هرچی من بگم 😈": prizeName + " رو باید برام بخری! 😍";


actions.style.display = "flex";


if(attempt === 1) {

chanceBtn.textContent = "یه شانس دوم بده";

}

if(attempt === 2) {

chanceBtn.textContent = "یه شانس آخر بده";

}

if(attempt === 3) {

chanceBtn.style.display = "none";

}

}


startBtn.addEventListener("click",() => {

if(startBtn.disabled) return;

startBtn.disabled = true;

startBtn.textContent = "دارن قاطی می‌شن... 🎁";

startRound(() => {

startBtn.style.display = "none";

result.textContent = "حالا یکی از باکس‌ها رو انتخاب کن!";

});

});


chanceBtn.addEventListener("click",() => {

if(attempt >= 3) return;

if(attempt === 2) {

chanceBtn.textContent = "یه شانس آخر بده";

}

startRound(() => {

result.textContent = "دوباره قاطی شدن؛ حالا یکی رو انتخاب کن! 💞";

});

});


buyBtn.addEventListener("click",() => showPage("page3"));

const signature = document.getElementById("signature");
const flyingHeart = document.getElementById("flyingHeart");

let heartAnimation;

function showSignature() {

    if (signature.classList.contains("open")) return;

    signature.classList.add("open");

    const photo = signature.querySelector(".profile-photo");
    const rect = photo.getBoundingClientRect();

    const startX = rect.left + rect.width / 2;
    const startY = rect.top + rect.height / 2;

    const endX = window.innerWidth / 2;
    const endY = window.innerHeight / 2;

    if (heartAnimation) {
        heartAnimation.cancel();
    }

    flyingHeart.style.left = startX + "px";
    flyingHeart.style.top = startY + "px";

    heartAnimation = flyingHeart.animate(
        [
            {
                transform: "translate(-50%, -50%) scale(0.2)",
                opacity: 0
            },
            {
                transform: "translate(-50%, -50%) scale(1)",
                opacity: 1,
                offset: 0.15
            },
            {
                transform: "translate(-50%, -50%) scale(7)",
                opacity: 1,
                left: endX + "px",
                top: endY + "px",
                offset: 0.8
            },
            {
                transform: "translate(-50%, -50%) scale(10)",
                opacity: 0,
                left: endX + "px",
                top: endY + "px"
            }
        ],
        {
            duration: 2000,
            easing: "ease-in-out"
        }
    );
}

signature.addEventListener("mouseenter", showSignature);

signature.addEventListener("click", () => {
    if (!signature.classList.contains("open")) {
        showSignature();
    }
});

signature.addEventListener("mouseleave", () => {
    signature.classList.remove("open");
});

document.addEventListener("touchstart", (event) => {
    if (!signature.contains(event.target)) {
        signature.classList.remove("open");
    }
});

function toggleSocial(button) {
  const item = button.parentElement;
  item.classList.toggle("active");
}

function copyAddress(button) {
  const address = button.previousElementSibling.textContent;

  navigator.clipboard.writeText(address).then(() => {
    button.textContent = "✓";
    setTimeout(() => {
      button.textContent = "📋";
    }, 1200);
  });
}