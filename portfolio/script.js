
/* ---------- Profile Photo Full Screen Viewer ---------- */

const profilePic = document.querySelector(".profile-pic");
const imgViewer = document.getElementById("imgViewer");
const viewerClose = imgViewer?.querySelector(".img-viewer-close");

// Open Image Viewer
function openViewer() {
    if (!imgViewer) return;

    imgViewer.classList.add("open");
    imgViewer.setAttribute("aria-hidden", "false");

    document.body.classList.add("no-scroll");

    viewerClose?.focus();
}

// Close Image Viewer
function closeViewer() {
    if (!imgViewer) return;

    imgViewer.classList.remove("open");
    imgViewer.setAttribute("aria-hidden", "true");

    document.body.classList.remove("no-scroll");

    profilePic?.focus();
}

// Profile Image Click
profilePic?.addEventListener("click", openViewer);

// Keyboard Support
profilePic?.addEventListener("keydown", function (e) {
    if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openViewer();
    }
});

// Close Button
viewerClose?.addEventListener("click", closeViewer);

// Background Click to Close
imgViewer?.addEventListener("click", function (e) {
    if (e.target === imgViewer) {
        closeViewer();
    }
});

// Escape Key to Close
document.addEventListener("keydown", function (e) {
    if (
        e.key === "Escape" &&
        imgViewer?.classList.contains("open")
    ) {
        closeViewer();
    }
});


/* ---------- Dark / Light Theme Toggle ---------- */

const themeToggle = document.getElementById("themeToggle");
const page = document.documentElement;

// Load Saved Theme
const savedTheme = localStorage.getItem("portfolio-theme") || "light";

page.dataset.theme = savedTheme;

// Update Theme Button Icon
function updateThemeIcon() {
    if (!themeToggle) return;

    themeToggle.textContent =
        page.dataset.theme === "dark" ? "☀" : "☾";
}

updateThemeIcon();

// Toggle Theme
themeToggle?.addEventListener("click", function () {

    const nextTheme =
        page.dataset.theme === "dark" ? "light" : "dark";

    page.dataset.theme = nextTheme;

    localStorage.setItem("portfolio-theme", nextTheme);

    updateThemeIcon();

});
