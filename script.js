// Credits to Appwrite and OpsEngineered for some of the code for the drag!
let newX = 0, newY = 0, startX = 0, startY = 0, hoverTimer = null, currentPoster = null, isHovering = false;

const flashlight = document.querySelector("#FLASHLIGHT");
const light = document.querySelector("#LIGHT");
const posters = document.querySelectorAll(".poster");

const playlist = document.querySelectorAll(".playlist");
const infobox = document.querySelector("#INFOBOX");
const title = document.querySelector("#INFO-TITLE");
const desc = document.querySelector("#INFO-DESC");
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
        desc.textContent = "Hamilton: An American Musical, known simply as Hamilton, is a sung-and-rapped-through biographical musical with music, lyrics, and a book by Lin-Manuel Miranda. Based on the 2004 biography Alexander Hamilton by Ron Chernow, the musical covers the life of American Founding Father Alexander Hamilton and his involvement in the American Revolution and the political history of the early United States. Composed from 2008 to 2015, the music draws heavily from hip hop, as well as R&B, pop, soul, and traditional-style show tunes. Miranda described Hamilton as about 'America then, as told by America now'."
    } else if (poster.id === "GREATGATSBY") {
        title.textContent = "THE GREAT GATSBY";
        desc.textContent = "The Great Gatsby is a musical with music and lyrics by Jason Howland and Nathan Tysen, and a book by Kait Kerrigan. It is based on the 1925 novel of the same name by F. Scott Fitzgerald. The show started its Broadway previews on March 29, 2024, at the Broadway Theatre and officially opened on April 25, 2024. The show made its European debut at the London Coliseum for a limited run from April 11, 2025 until September 7, 2025."
    } else if (poster.id === "HADESTOWN") {
        title.textContent = "HADESTOWN";
        desc.textContent = "Hadestown is a musical with music, lyrics, and book by Anaïs Mitchell. It blends versions of two ancient Greek myths, Orpheus and Eurydice and Hades and Persephone, to explore enduring and contemporary themes such as poverty and love."
    } else if (poster.id === "EPIC") {
        title.textContent = "EPIC";
        desc.textContent = "Epic: The Musical (stylized as EPIC) is a nine-part series of album musicals (referred to as 'sagas') written and produced in their entirety by Puerto Rican actor and singer-songwriter Jorge Rivera-Herrans. It recounts the story of Odysseus as he tries to return from Troy to his island kingdom of Ithaca after the conclusion of the decade-long Trojan War. Along the years-long journey, he encounters multiple gods and monsters who either help or hinder him in his quest to return home to his wife Penelope and son Telemachus."
    } else if (poster.id === "HEATHERS") {
        title.textContent = "HEATHERS";
        desc.textContent = "Heathers the Musical, known colloquially as Heathers, is a musical by Laurence O'Keefe and Kevin Murphy, based on the 1988 film of the same name written by Daniel Waters.[1] After a sold-out Los Angeles try-out, the show moved Off-Broadway in 2014, with US producers including J. Todd Harris, Amy Powers, RJ Hendricks, and Andy Cohen."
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