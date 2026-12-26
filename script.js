// Credits to Appwrite and OpsEngineered for some of the code for the drag!
let newX = 0, newY = 0, startX = 0, startY = 0, hoverTimer = null, currentPoster = null, isHovering = false;

const flashlight = document.querySelector("#FLASHLIGHT");
const light = document.querySelector("#LIGHT");
const posters = document.querySelectorAll(".poster");

const playlist = document.querySelectorAll(".playlist");
const infobox = document.querySelector("#INFOBOX");
const title = document.querySelector("#INFO-TITLE");
const desc = document.querySelector("#INFO-DESC");
const mem = document.querySelector("#MEMORY-DESC");
const closebtn = document.querySelector("#CLOSE-BTN");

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

closebtn.addEventListener("click", () => { infobox.close() })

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
        title.textContent = "HAMILTON";
        desc.textContent = "Hamilton: An American Musical, known simply as Hamilton, is a sung-and-rapped-through biographical musical with music, lyrics, and a book by Lin-Manuel Miranda."
        mem.textContent = "The first ever on-stage musical I, Jazz, got hooked into! Funnily enough, the Minecraft-produced version was the one that got me into it :P"
    } else if (poster.id === "GREATGATSBY") {
        title.textContent = "THE GREAT GATSBY";
        desc.textContent = "The Great Gatsby is a musical with music and lyrics by Jason Howland and Nathan Tysen, and a book by Kait Kerrigan."
        mem.textContent = "A really cool musical that has sort of a jazzy/old-timey vibe to it (haha), and honestly the orginal actor/actress for Jay Gatsby & Daisy Buchanan (Jeremy Jordan & Eva Noblezada) are just really good!"
    } else if (poster.id === "HADESTOWN") {
        title.textContent = "HADESTOWN";
        desc.textContent = "Hadestown is a musical with music, lyrics, and book by Anaïs Mitchell. It blends versions of two ancient Greek myths, Orpheus and Eurydice and Hades and Persephone, to explore enduring and contemporary themes such as poverty and love."
        mem.textContent = "MY FAVORITE MUSICAL!!! I CRIED watching the proshot version with my friends; and its songs are just too hard to get out of my head. Plus I just love the exploration of Orpheus and Eurydice's, with Persephone and Hades', relationships."
    } else if (poster.id === "EPIC") {
        title.textContent = "EPIC";
        desc.textContent = "Epic: The Musical (stylized as EPIC) is written and produced in their entirety by Jorge Rivera-Herrans. It recounts the story of Odysseus as he tries to return from Troy to his island kingdom of Ithaca after the conclusion of the decade-long Trojan War."
        mem.textContent = "The actual FIRST musical I ever fully listened to. I saw a YT short about one of its songs, got hooked, and started awaiting every new saga that would be released."
    } else if (poster.id === "HEATHERS") {
        title.textContent = "HEATHERS";
        desc.textContent = "Heathers the Musical, known colloquially as Heathers, is a musical by Laurence O'Keefe and Kevin Murphy, based on the 1988 film of the same name written by Daniel Waters."
        mem.textContent = "The first musical I'll be getting to see IN PERSON! The Heathers UK & Ireland tour are coming to perform in my country this January-February and I can't wait to watch :D"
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