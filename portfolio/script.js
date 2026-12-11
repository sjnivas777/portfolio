
// =================================
// 1. DARK / LIGHT THEME
// =================================

const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");

// Load saved theme
let savedTheme = "light";

try {
    savedTheme = localStorage.getItem("theme") || "light";
} catch (error) {
    console.log("Local storage unavailable");
}

// Apply theme
function applyTheme(theme) {

    root.dataset.theme = theme;

    if (themeToggle) {
        themeToggle.textContent =
            theme === "dark" ? "☾" : "☀";

        themeToggle.setAttribute(
            "aria-label",
            theme === "dark"
                ? "Switch to light mode"
                : "Switch to dark mode"
        );
    }
}

// Initial theme
applyTheme(savedTheme);

// Theme toggle button

const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");

// Load saved theme
let savedTheme = "light";

try {
    savedTheme = localStorage.getItem("theme") || "light";
} catch (error) {
    console.log("Local storage unavailable");
}

// Apply theme
function applyTheme(theme) {
    root.setAttribute("data-theme", theme);

    if (themeToggle) {
        themeToggle.textContent =
            theme === "dark" ? "☀" : "☾";
    }
}

// Initial theme
applyTheme(savedTheme);

// Button click
if (themeToggle) {
    themeToggle.addEventListener("click", function () {

        const currentTheme = root.getAttribute("data-theme");

        const newTheme =
            currentTheme === "dark" ? "light" : "dark";

        applyTheme(newTheme);

        try {
            localStorage.setItem("theme", newTheme);
        } catch (error) {
            console.log("Unable to save theme");
        }
    });
}


// =================================
// 2. PAGE LOADER
// =================================

window.addEventListener("load", function () {

    const loader = document.getElementById("loader");
    const login = document.getElementById("login");

    setTimeout(function () {

        if (loader) {
            loader.style.opacity = "0";
            loader.style.visibility = "hidden";
        }

        if (login) {
            login.style.display = "block";
        }

    }, 1000);

});


// =================================
// 3. MOBILE MENU
// =================================

const menuToggle = document.getElementById("menuToggle");
const menu = document.getElementById("menu");

if (menuToggle && menu) {

    menuToggle.addEventListener("click", function () {

        const isOpen = menu.classList.toggle("open");

        menuToggle.textContent = isOpen ? "✕" : "☰";

        menuToggle.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close menu" : "Open menu"
        );

    });

    // Close menu when clicking links

    menu.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            menu.classList.remove("open");

            menuToggle.textContent = "☰";

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

            menuToggle.setAttribute(
                "aria-label",
                "Open menu"
            );

        });

    });

}


// =================================
// 4. ACTIVE NAVIGATION
// =================================

const navLinks = document.querySelectorAll(".nav a");

const sections = document.querySelectorAll("main section[id]");

if ("IntersectionObserver" in window) {

    const navObserver = new IntersectionObserver(

        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    navLinks.forEach(function (link) {

                        link.classList.toggle(
                            "active",
                            link.getAttribute("href") ===
                            "#" + entry.target.id
                        );

                    });

                }

            });

        },

        {
            rootMargin: "-35% 0px -55% 0px"
        }

    );

    sections.forEach(function (section) {
        navObserver.observe(section);
    });

}


// =================================
// 5. SCROLL REVEAL ANIMATION
// =================================

const pages = document.querySelectorAll(".page");

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver(

        function (entries, observer) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.12
        }

    );

    pages.forEach(function (page) {

        page.classList.add("reveal");

        revealObserver.observe(page);

    });

} else {

    pages.forEach(function (page) {
        page.classList.add("visible");
    });

}


// =================================
// 6. FOOTER YEAR
// =================================

const year = document.getElementById("year");

if (year) {
    year.textContent = new Date().getFullYear();
}


// =================================
// 7. CONTACT FORM
// =================================

const contactForm = document.getElementById("contactForm");

const formStatus = document.getElementById("formStatus");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("contactName").value.trim();

        const email = document.getElementById("contactEmail").value.trim();

        const message = document.getElementById("contactMessage").value.trim();

        if (name.length < 2 || message.length < 10) {

            if (formStatus) {
                formStatus.textContent =
                    "Please enter valid details.";
            }

            return;

        }

        const subject = encodeURIComponent(
            "Portfolio Contact - " + name
        );

        const body = encodeURIComponent(
            "Name: " + name +
            "\nEmail: " + email +
            "\n\nMessage:\n" + message
        );

        const mailLink =
            "mailto:sjnivas333@gmail.com?subject=" +
            subject +
            "&body=" +
            body;

        if (formStatus) {
            formStatus.textContent =
                "Opening your email application...";
        }

        window.location.href = mailLink;

    });

}
