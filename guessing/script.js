let pointamount = 0;
const pointDisplay = document.getElementById("pointamount");
pointDisplay.textContent = pointamount;

function cookiebutton() {
    pointamount += Math.floor(Math.random() * 100) + 1;
    pointDisplay.textContent = pointamount;
}

function resetbutton() {
    pointamount = 0
    pointDisplay.textContent = pointamount;
}