let gameSeq = [];
let userSeq = [];
const btns = ["yellow", "red", "purple", "green"];
let started = false;
let acceptingInput = false;
let level = 0;
const h2 = document.querySelector("h2");

document.addEventListener("keydown", () => {
    if (!started) {
        started = true;
        levelUp();
    }
});

function flash(btn, className) {
    btn.classList.add(className);
    setTimeout(() => btn.classList.remove(className), 250);
}

function levelUp() {
    acceptingInput = false;
    userSeq = [];
    level++;
    h2.innerText = `Level ${level} — watch the sequence`;
    gameSeq.push(btns[Math.floor(Math.random() * btns.length)]);
    gameSeq.forEach((color, index) => {
        setTimeout(() => flash(document.querySelector(`.${color}`), "flash"), index * 600);
    });
    setTimeout(() => {
        acceptingInput = true;
        h2.innerText = `Level ${level} — your turn`;
    }, gameSeq.length * 600);
}

function btnPress() {
    if (!started || !acceptingInput) return;
    const color = this.getAttribute("id");
    flash(this, "userflash");
    userSeq.push(color);
    const idx = userSeq.length - 1;
    if (userSeq[idx] !== gameSeq[idx]) {
        h2.innerText = `Game over! Completed levels: ${level - 1}. Press any key to restart.`;
        reset();
    } else if (userSeq.length === gameSeq.length) {
        acceptingInput = false;
        setTimeout(levelUp, 1000);
    }
}

for (const btn of document.querySelectorAll(".btn")) {
    btn.addEventListener("click", btnPress);
}

function reset() {
    started = false;
    acceptingInput = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}
