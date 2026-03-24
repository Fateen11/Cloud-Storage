/* =========================
   ELEMENTS
========================= */
const filterSelect = document.getElementById("filterSelect");
const searchInput = document.querySelector(".search-bar");
const files = document.querySelectorAll(".file-card");

const profile = document.querySelector(".profile");
const menu = document.getElementById("profileMenu");
const darkToggle = document.getElementById("darkToggle");

/* =========================
   STATE
========================= */
let currentFilter = "all";
let searchQuery = "";

/* =========================
   FILE TYPE DETECTOR
========================= */
function getType(fileName) {
    fileName = fileName.toLowerCase();

    if (fileName.match(/\.(jpg|jpeg|png|gif|webp)$/)) return "pictures";
    if (fileName.match(/\.(mp4|mkv|avi|mov)$/)) return "videos";
    if (fileName.match(/\.(mp3|wav|ogg)$/)) return "music";
    if (fileName.match(/\.(pdf|docx|doc|xlsx|pptx)$/)) return "documents";

    return "other";
}

/* =========================
   UPDATE FILE VISIBILITY
========================= */
function updateFiles() {
    files.forEach(file => {
        const name = file.textContent.toLowerCase();
        const type = getType(name);
        const isFavorite = file.classList.contains("favorite");

        const matchesSearch = name.includes(searchQuery);

        const matchesFilter =
            currentFilter === "all" ||
            (currentFilter === "favorites" && isFavorite) ||
            (currentFilter !== "favorites" && type === currentFilter);

        file.style.display = (matchesSearch && matchesFilter)
            ? "block"
            : "none";
    });
}

/* =========================
   SEARCH
========================= */
searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value.toLowerCase();
    updateFiles();
});

/* =========================
   FILTER DROPDOWN
========================= */
filterSelect.addEventListener("change", (e) => {
    currentFilter = e.target.value;
    updateFiles();
});

/* =========================
   PROFILE MENU
========================= */
profile.addEventListener("click", (e) => {
    e.stopPropagation();
    menu.classList.toggle("show");
});

/* Close menu when clicking outside */
document.addEventListener("click", (e) => {
    if (!profile.contains(e.target) && !menu.contains(e.target)) {
        menu.classList.remove("show");
    }
});

/* =========================
   DARK MODE (LOCAL STORAGE)
========================= */
function applyTheme(theme) {
    if (theme === "dark") {
        document.body.classList.add("dark");
        darkToggle.checked = true;
    } else {
        document.body.classList.remove("dark");
        darkToggle.checked = false;
    }
}

function saveTheme(theme) {
    localStorage.setItem("theme", theme);
}

/* Load saved theme */
const savedTheme = localStorage.getItem("theme") || "light";
applyTheme(savedTheme);

/* Toggle theme */
darkToggle.addEventListener("change", () => {
    if (darkToggle.checked) {
        applyTheme("dark");
        saveTheme("dark");
    } else {
        applyTheme("light");
        saveTheme("light");
    }
});

/* =========================
   INIT
========================= */
updateFiles();