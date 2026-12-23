// Credits to Appwrite and OpsEngineered for some of the code for the drag!
let newX = 0, newY = 0, startX = 0, startY = 0, hoverTimer = null, currentPoster = null, isHovering = false;

const flashlight = document.querySelector("#FLASHLIGHT");
const light = document.querySelector("#LIGHT");
const posters = document.querySelectorAll(".poster");
const playlist = document.querySelectorAll(".playlist");
const infobox = document.querySelector("#INFOBOX");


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

    let hoveredPoster = null;

    posters.forEach(poster => {
        if (hovering(poster)) {
            hoveredPoster = poster
            poster.classList.add("hover")
            light.style.background = `radial-gradient(circle at ${x}px ${y}px, #e6e6e62f 0%, #69696971 120px, #010101 190px)`
        } else {
            poster.classList.remove("hover")
        }
    });

    if (hoveredPoster !== currentPoster) {
        clearTimeout(hoverTimer);
        currentPoster = hoveredPoster;

        if (currentPoster && !infobox.classList.contains("open")) {
            const posterToShow = currentPoster;

            hoverTimer = setTimeout(() => {

                if (currentPoster === posterToShow) {
                    infobox.showModal();
                    checkPosterModal(posterToShow);
                }
            }, 750);
        }
    }
});

function checkPosterModal(poster) {
    playlist.forEach(p => {
            if (p.id !== (poster.id + "-PLAYLIST")) {
                p.hidden = true
            } else {
                p.hidden = false
            }
        })
    
    if (poster.id === "HAMILTON") {
        
    } else if (poster.id === "GREATGATSBY") {

    } else if (poster.id === "HADESTOWN") {

    } else if (poster.id === "EPIC") {

    } else if (poster.id === "HEATHERS") {

    }

    console.log(poster.id + "-PLAYLIST")
}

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