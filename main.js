// test
// alert("Hello, World!");
const divColor = document.getElementById("color-box");
const btnColor = document.getElementById("change-color-btn");
document.addEventListener("DOMContentLoaded", function () {
  function getRandomColor() {
    const panel = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
      color = color + panel[Math.floor(Math.random() * 16)];
    }
    return color;
  }

  btnColor.addEventListener("click", function () {
    divColor.style.backgroundColor = getRandomColor();
  });
});
console.log(getRandomColor());
