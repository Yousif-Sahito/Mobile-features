const circle = document.getElementById("circle");
const upBtn = document.getElementById("upBtn");
const downBtn = document.getElementById("downBtn");

let angle = 0;

upBtn.addEventListener("click", () => {
    angle -= 90;
    circle.style.transform = "rotate(" + angle + "deg)";
});

downBtn.addEventListener("click", () => {
    angle += 90;
    circle.style.transform = "rotate(" + angle + "deg)";
});
