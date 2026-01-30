const xPosition = document.getElementById("x-position");
const yPosition = document.getElementById("y-position");

window.addEventListener("mousemove", (event) => {
    xPosition.innerHTML = event.clientX;
    yPosition.innerHTML = event.clientY;
})