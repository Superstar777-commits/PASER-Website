const header = document.querySelector(".header");
const logoText = document.querySelector(".logo-text");
const menuArea = document.querySelector(".header-right");

const MAX_HEIGHT = 140;   // full size
const MIN_HEIGHT = 90;    // collapsed size

const MAX_SCALE = 1;
const MIN_SCALE = 0.72;   // text shrink

let lastScroll = 0;
let ticking = false;


function updateHeader() {
    const y = window.scrollY;

    const range = window.innerHeight * 0.5;

    let t = y / range;
    t = Math.min(Math.max(t, 0), 1);

    const eased = 1 - Math.pow(1 - t, 3);

    /* height animation */
    const height = MAX_HEIGHT - (MAX_HEIGHT - MIN_HEIGHT) * eased;
    header.style.height = `${height}px`;

    /* text scaling (GPU smooth) */
    const scale = MAX_SCALE - (MAX_SCALE - MIN_SCALE) * eased;
    logoText.style.transform = `scale(${scale})`;

    /* hide menu while scrolling down */
    if (y > lastScroll && y > 120) {
        menuArea.classList.add("hidden");
    } else {
        menuArea.classList.remove("hidden");
    }

    lastScroll = y;
    ticking = false;
}

window.addEventListener("scroll", () => {
    if (!ticking) {
        requestAnimationFrame(updateHeader);
        ticking = true;
    }
});



function toggleMenu() {
    const menu = document.getElementById("dropdown-menu");
    menu.classList.toggle("open");
}



function showSection(id) {
    // hide all sections
    document.querySelectorAll('.section').forEach(section => {
        section.classList.remove('active');
    });

    // show target
    document.getElementById(id).classList.add('active');

    // close dropdown
    const menu = document.getElementById("dropdown-menu");
    menu.classList.remove("open");

    // highlight active menu item
    document.querySelectorAll('.dropdown-menu a').forEach(link => {
        link.classList.remove('active');
    });

    const activeLink =
        document.querySelector(`.dropdown-menu a[onclick*="${id}"]`);
    if (activeLink) activeLink.classList.add('active');

    // scroll to top
    window.scrollTo(0, 0);
}

function showSub(id) {
    const target = document.getElementById(id);
    if (!target) return;

    const section = target.closest(".section");
    if (!section) return;

    section.querySelectorAll('.subsection').forEach(sub => sub.classList.remove('active'));
    target.classList.add('active');

    target.scrollIntoView({ behavior: "smooth", block: "start" });
}

function goToConference2026() {
    showSection('conferences');
    showSub('conf2026');
}

document.addEventListener("click", (e) => {
    const menu = document.getElementById("dropdown-menu");
    const btn = document.querySelector(".menu-btn");

    if (!menu.contains(e.target) && !btn.contains(e.target)) {
        menu.classList.remove("open");
    }
});

