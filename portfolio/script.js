    /* ---------- Profile photo full screen viewer ---------- */
    const profilePic = document.querySelector(".profile-pic");
    const imgViewer = document.getElementById("imgViewer");
    const viewerClose = imgViewer.querySelector(".img-viewer-close");

    function openViewer() {
        imgViewer.classList.add("open");
        imgViewer.setAttribute("aria-hidden", "false");
        document.body.classList.add("no-scroll");
        viewerClose.focus();
    }

    function closeViewer() {
        imgViewer.classList.remove("open");
        imgViewer.setAttribute("aria-hidden", "true");
        document.body.classList.remove("no-scroll");
        profilePic.focus();
    }

    profilePic.addEventListener("click", openViewer);

    profilePic.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            openViewer();
        }
    });

    viewerClose.addEventListener("click", closeViewer);

    // Background click panna close aagum
    imgViewer.addEventListener("click", function (e) {
        if (e.target === imgViewer) closeViewer();
    });

    // Esc key press panna close aagum
    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && imgViewer.classList.contains("open")) closeViewer();
    });
    const themeToggle = document.getElementById("themeToggle");
const page = document.documentElement;

const savedTheme = localStorage.getItem("portfolio-theme");
if (savedTheme) page.dataset.theme = savedTheme;

themeToggle.addEventListener("click", () => {
    const nextTheme = page.dataset.theme === "dark" ? "light" : "dark";
    page.dataset.theme = nextTheme;
    localStorage.setItem("portfolio-theme", nextTheme);
    themeToggle.textContent = nextTheme === "dark" ? "☾" : "☀";
});
