// elements
const title = document.getElementById("main-title");
const info = document.getElementById("info-text");
const container = document.getElementById("extra-container");

// buttons
const hideTitleBtn = document.getElementById("btn-hide-title");
const showTitleBtn = document.getElementById("btn-show-title");
const changeParaBtn = document.getElementById("btn-change-paragraph");
const toggleBgBtn = document.getElementById("btn-toggle-bg");
const increaseTitleBtn = document.getElementById("btn-increase-title");
const decreaseTitleBtn = document.getElementById("btn-decrease-title");
const addParaBtn = document.getElementById("btn-add-paragraph");
const removeParaBtn = document.getElementById("btn-remove-paragraph");
const changeTitleColorBtn = document.getElementById("btn-change-title-color");
const changeInfoColorBtn = document.getElementById("btn-change-info-color");

// 1. Hide the title
hideTitleBtn.addEventListener("click", () => {
  title.style.display = "none";
});

// 2. Show the title
showTitleBtn.addEventListener("click", () => {
  title.style.display = "block";
});

// 3. Change paragraph text
changeParaBtn.addEventListener("click", () => {
  info.innerText = "Nice! You updated this text with JavaScript.";
});

// 4. Toggle background color
let bgIsToggled = false;
toggleBgBtn.addEventListener("click", () => {
  document.body.style.background = bgIsToggled ? "white" : "lightgreen";
  bgIsToggled = !bgIsToggled;
});

// 5. Increase title size
increaseTitleBtn.addEventListener("click", () => {
  // get current size, default to 24 if not set
  const current = window.getComputedStyle(title).fontSize;
  const px = parseFloat(current) || 24;
  title.style.fontSize = (px + 4) + "px";
});

// 6. Decrease title size
decreaseTitleBtn.addEventListener("click", () => {
  const current = window.getComputedStyle(title).fontSize;
  const px = parseFloat(current) || 24;
  // don't let it go below 12px
  const next = Math.max(12, px - 4);
  title.style.fontSize = next + "px";
});

// 7. Add a new paragraph
addParaBtn.addEventListener("click", () => {
  const p = document.createElement("p");
  p.innerText = "This paragraph was added with JavaScript!";
  container.appendChild(p);
});

// 8. Remove last paragraph
removeParaBtn.addEventListener("click", () => {
  if (container.lastElementChild) {
    container.removeChild(container.lastElementChild);
  }
});

// 9. Change title color (cycles between two colors)
let titleIsBlue = false;
changeTitleColorBtn.addEventListener("click", () => {
  title.style.color = titleIsBlue ? "black" : "blue";
  titleIsBlue = !titleIsBlue;
});

// 10. Change info text color (toggles purple/black)
let infoIsPurple = false;
changeInfoColorBtn.addEventListener("click", () => {
  info.style.color = infoIsPurple ? "black" : "purple";
  infoIsPurple = !infoIsPurple;
});
