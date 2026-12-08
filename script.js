// Section switching: the URL tells us which view to show.
const sections = document.querySelectorAll("main > section");
const navLinks = document.querySelectorAll(".nav-links a");
const navHighlight = document.querySelector(".nav-highlight");

// Navigation highlight: move the bubble behind the active link.
function moveHighlight() {
    const currentLink = document.querySelector('.nav-links a[aria-current="page"]');

    // Match the highlight to the current link's position and size.
    navHighlight.style.left = currentLink.offsetLeft + "px";
    navHighlight.style.top = currentLink.offsetTop + "px";
    navHighlight.style.width = currentLink.offsetWidth + "px";
    navHighlight.style.height = currentLink.offsetHeight + "px";
    navHighlight.hidden = false;
}

// Show the matching section and hide the other three.
function showSection() {
    // Remove the # from the URL to get the section ID.
    const sectionId = window.location.hash.slice(1);
    const selectedSection = document.getElementById(sectionId);
    const activeSection = Array.from(sections).includes(selectedSection)
        ? selectedSection
        : sections[0];

    for (const section of sections) {
        section.hidden = section !== activeSection;
    }

    for (const link of navLinks) {
        if (link.hash === "#" + activeSection.id) {
            link.setAttribute("aria-current", "page");
        } else {
            link.removeAttribute("aria-current");
        }
    }

    moveHighlight();
    return activeSection;
}

showSection();
window.addEventListener("resize", moveHighlight);

window.addEventListener("hashchange", function () {
    const activeSection = showSection();
    activeSection.focus({ preventScroll: true });
    window.scrollTo(0, 0);
});
