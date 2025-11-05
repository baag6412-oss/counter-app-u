const counter = document.getElementById("Counter");
const decreaseBtn = document.getElementById("decrease");
const increaseBtn = document.getElementById("increase");

let count = 0;
function updateCounter() {
    counter.textContent = count;
}
decreaseBtn.addEventListener("click", () => {
    count--;
    updateCounter();
});
increaseBtn.addEventListener("click", () => {
    count++;
    updateCounter();
});
updateCounter();
