let points = 0
let best = 0
const saveName = "my_website.highScore"

function getBest() {
    try {
        const saved = Number(localStorage.getItem(saveName))
        if (Number.isSafeInteger(saved) && saved > 0) {
            return saved
        }
    } catch {}
    return 0
}

best = getBest()
document.getElementById("pointamount").textContent = points
document.getElementById("highscore").textContent = best

function cookiebutton() {
    const roll = Math.floor(Math.random() * 100) + 1
    points = points + roll
    document.getElementById("pointamount").textContent = points

    if (points > best) {
        best = getBest()
        if (points > best) {
            best = points
            try {
                localStorage.setItem(saveName, best)
            } catch {}
        }
        document.getElementById("highscore").textContent = best
    }
}

function resetbutton() {
    points = 0
    document.getElementById("pointamount").textContent = points
}
