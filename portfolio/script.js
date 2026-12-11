(function () {
    "use strict";

    const root = document.documentElement;
    const themeToggle = document.getElementById("themeToggle");
    const menuToggle = document.getElementById("menuToggle");
    const menu = document.getElementById("menu");
    const scrollTop = document.querySelector(".scroll-top");
    const form = document.getElementById("contactForm");
    const formStatus = document.getElementById("formStatus");
    const year = document.getElementById("year");

    const CONTACT_EMAIL = "sjnivas333@gmail.com";

    /* ---------- Footer year ---------- */
    if (year) {
        year.textContent = new Date().getFullYear();
    }

    /* ---------- Theme toggle ---------- */
    function safeGet(key) {
        try { return localStorage.getItem(key); } catch (e) { return null; }
    }

    function safeSet(key, value) {
        try { localStorage.setItem(key, value); } catch (e) { /* storage unavailable */ }
    }

    function applyTheme(theme) {
        const dark = theme === "dark";
        root.setAttribute("data-theme", dark ? "dark" : "light");
        if (themeToggle) {
            themeToggle.textContent = dark ? "☀" : "☾";
            themeToggle.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
        }
        const meta = document.querySelector('meta[name="theme-color"]');
        if (meta) {
            meta.setAttribute("content", dark ? "#121110" : "#f3eee4");
        }
    }

    const saved = safeGet("theme");
    applyTheme(saved || "dark");

    if (themeToggle) {
        themeToggle.addEventListener("click", function () {
            const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
            applyTheme(next);
            safeSet("theme", next);
        });
    }

    /* ---------- Mobile menu ---------- */
    function setMenu(open) {
        if (!menu || !menuToggle) return;
        menu.classList.toggle("open", open);
        menuToggle.setAttribute("aria-expanded", String(open));
        menuToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
        menuToggle.textContent = open ? "✕" : "☰";
    }

    if (menuToggle) {
        menuToggle.addEventListener("click", function () {
            setMenu(!menu.classList.contains("open"));
        });
    }

    if (menu) {
        menu.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                setMenu(false);
            });
        });
    }

    document.addEventListener("keydown", function (e) {
        if (e.key === "Escape") setMenu(false);
    });

    window.addEventListener("resize", function () {
        if (window.innerWidth > 768) setMenu(false);
    });

    /* ---------- Back to top visibility ---------- */
    if (scrollTop) {
        const toggleScrollTop = function () {
            scrollTop.classList.toggle("visible", window.scrollY > 600);
        };
        window.addEventListener("scroll", toggleScrollTop, { passive: true });
        toggleScrollTop();
    }

    /* ---------- Contact form ---------- */
    function showStatus(message, isError) {
        if (!formStatus) return;
        formStatus.textContent = message;
        formStatus.classList.toggle("error", Boolean(isError));
    }

    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();

            const name = document.getElementById("contactName").value.trim();
            const email = document.getElementById("contactEmail").value.trim();
            const message = document.getElementById("contactMessage").value.trim();

            if (name.length < 2) {
                showStatus("Please enter your name (at least 2 characters).", true);
                return;
            }
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                showStatus("Please enter a valid email address.", true);
                return;
            }
            if (message.length < 10) {
                showStatus("Your message should be at least 10 characters.", true);
                return;
            }

            // No backend here: open the visitor's email app with the message filled in.
            const subject = encodeURIComponent("Portfolio contact from " + name);
            const body = encodeURIComponent(
                "Name: " + name + "\n" +
                "Email: " + email + "\n\n" +
                message
            );
            window.location.href = "mailto:" + CONTACT_EMAIL + "?subject=" + subject + "&body=" + body;
            showStatus("Opening your email app…", false);
            form.reset();
        });
    }

    const profilePic = document.querySelector('.profile-pic');
const imgViewer = document.getElementById('imgViewer');
const viewerClose = imgViewer.querySelector('.img-viewer-close');

function openViewer() {
    imgViewer.classList.add('open');
    imgViewer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('no-scroll');
    viewerClose.focus();
}

function closeViewer() {
    imgViewer.classList.remove('open');
    imgViewer.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('no-scroll');
    profilePic.focus();
}

profilePic.addEventListener('click', openViewer);

profilePic.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openViewer();
    }
});

viewerClose.addEventListener('click', closeViewer);

// Background click panna close aagum
imgViewer.addEventListener('click', (e) => {
    if (e.target === imgViewer) closeViewer();
});

// Esc key press panna close aagum
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && imgViewer.classList.contains('open')) closeViewer();
});

})();