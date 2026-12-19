// Credits to Appwrite and OpsEngineered for some of the code for the drag!
let newX = 0, newY = 0, startX = 0, startY = 0;

const flashlight = document.querySelector("#FLASHLIGHT");
const light = document.querySelector("#LIGHT");
const posters = document.querySelectorAll(".poster");


flashlight.addEventListener("mousedown", mouseDown);

function mouseDown(e) {
    startX = e.clientX;
    startY = e.clientY;

    document.addEventListener("mousemove", mouseMove)
    document.addEventListener("mouseup", mouseUp)
};

function mouseMove(e) {
    newX = startX - e.clientX
    newY = startY - e.clientY

    startX = e.clientX
    startY = e.clientY

    flashlight.style.top = (flashlight.offsetTop - newY) + 'px'
    flashlight.style.left = (flashlight.offsetLeft - newX) + 'px'
};

function mouseUp() {
    document.removeEventListener("mousemove", mouseMove)
};

window.addEventListener("mousemove", (e) => {
    const flashlightRect = flashlight.getBoundingClientRect();
    const lightRect = light.getBoundingClientRect();

    const x = flashlightRect.right - lightRect.left;
    const y = flashlightRect.top - lightRect.top;
    
    light.style.background = `radial-gradient(circle at ${x}px ${y}px, #e6e6e62f 0%, #69696971 100px, #010101 175px)`

    posters.forEach(poster => {
        if (hovering(poster)) {
            poster.classList.add("hover")
            light.style.background = `radial-gradient(circle at ${x}px ${y}px, #e6e6e62f 0%, #69696971 120px, #010101 190px)`
        } else {
            poster.classList.remove("hover")
        }
    });
});

function hovering(poster) {
    const lightRect = flashlight.getBoundingClientRect();
    const posterRect = poster.getBoundingClientRect();
    
    const right = lightRect.right
    const top = lightRect.top

    return (
        right >= posterRect.left &&
        right <= posterRect.right &&
        top >= posterRect.top &&
        top <= posterRect.bottom
    );
}