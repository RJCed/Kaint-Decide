// This JS file handle global Javascript function (have the same function in all pages)

const sidebar = document.getElementById("sidebar");
const sidebarBtn = document.getElementById("sidebar-btn");
const sidebarClose = document.getElementById("sidebar-close");

function setSidebar(open) {
    sidebar.classList.toggle("open", open);
    sidebarBtn.setAttribute("aria-expanded", String(open));
    sidebarBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
}

// toggle the sidebar open/closed when the button is clicked
sidebarBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    setSidebar(!sidebar.classList.contains("open"));
});

// close button inside the sidebar panel (not every page has one)
sidebarClose?.addEventListener("click", (e) => {
    e.stopPropagation();
    setSidebar(false);
});

// close sidebar when clicking outside of it
document.addEventListener("click", (e) => {
    if (sidebar.classList.contains("open") &&
        !sidebar.contains(e.target) &&
        !sidebarBtn.contains(e.target)) {
        setSidebar(false);
    }
});

// close sidebar with the Escape key
document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setSidebar(false);
});

// close the sidebar after picking a destination
sidebar.addEventListener("click", (e) => {
    if (e.target.closest("#sidebarLinks a")) setSidebar(false);
});

// mark the sidebar link for the current page as active
(function markActiveLink() {
    const current = location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll("#sidebarLinks a").forEach((a) => {
        const href = a.getAttribute("href");
        if (href === current || (current === "" && href === "index.html")) {
            a.classList.add("active");
        }
    });
})();


/* ---------------- RECIPE CARD NAVIGATION ---------------- */
// Clicking a recipe card opens its recipe page (recipe.html?id=<idMeal>).
// Clicks on the bookmark button are ignored here so bookmarking still works.

function openRecipePage(recipeBox) {
    const id = recipeBox.dataset.recipeId;
    if (!id || id === "RECIPE_ID") return;
    window.location.href = `recipe.html?id=${encodeURIComponent(id)}`;
}

document.addEventListener("click", (e) => {
    if (e.target.closest(".bookmark-btn")) return; // let the bookmark handler toggle
    const box = e.target.closest(".recipe-box");
    if (box) openRecipePage(box);
});

// Keyboard support: Enter / Space on a focused card opens the recipe page
document.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    if (e.target.closest(".bookmark-btn")) return;
    const box = e.target.closest(".recipe-box");
    if (box) {
        e.preventDefault();
        openRecipePage(box);
    }
});

// Make existing (static) cards keyboard-focusable.
// Dynamically rendered cards get these attributes in recipeCard.js.
document.querySelectorAll(".recipe-box").forEach(box => {
    box.setAttribute("tabindex", "0");
    box.setAttribute("role", "link");
});



