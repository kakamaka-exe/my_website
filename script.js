let points = 0
let best = 0
const saveName = "my_website.highScore"
const message = document.getElementById("scoremessage")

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

    best = Math.max(best, getBest())
    if (points > best) {
        best = points
        message.textContent = "New high score!"
        try {
            localStorage.setItem(saveName, String(best))
        } catch {
            message.textContent = "New high score! Your browser could only keep it for this session."
        }
    } else {
        message.textContent = (best - points + 1) + " more points to beat your high score."
    }
    document.getElementById("highscore").textContent = best
}

function resetbutton() {
    points = 0
    document.getElementById("pointamount").textContent = points
    message.textContent = ""
}
