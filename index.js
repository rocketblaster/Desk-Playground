// 1. Grab the glass into here
const glass = document.querySelector(".magnifying-glass");
const mikus = document.querySelectorAll(".object");
const stage = document.querySelector(".stage");

// 2. Remember where the glass is using x and y
let x = 0;
let y = 0;

// 3. When a key is pressed...
document.onkeydown = function (event) {
    // a. Ignore keys that arent arrows
    if (!event.key.includes("Arrow")) return;

    // b. Update: change x and y
    if (event.key === "ArrowUp") y -= 10;
    if (event.key === "ArrowDown") y += 10;
    if (event.key === "ArrowLeft") x -= 10;
    if (event.key === "ArrowRight") x += 10;

    // c. limitations: dont let em leave the desk
    if (x < 0) x = 0;
    if (x > 700) x = 700;
    if (y < 0) y = 0;
    if (y > 400) y = 400;

    // d. move: Place glace in new position
    glass.style.left = x - 10 + "px";
    glass.style.top = y - 10 + "px";

    // e. check if glass on website object?
    stage.className = "stage";
    
    for (const miku of mikus) {
        if (x === miku.offsetLeft && y === miku.offsetTop) {
            miku.classList.add("big");
            stage.classList.add("open-" + miku.id);
        } else{
            miku.classList.remove("big");
        }
    }
};