(function () {
    /* Show only the page chosen in the menu */
    var pages = document.querySelectorAll(".page");
    var links = document.querySelectorAll("nav a");

    function showPage() {
        var id = (location.hash || "#home").slice(1);
        var el = document.getElementById(id);
        if (!el || !el.classList.contains("page")) id = "home";
        pages.forEach(function (p) { p.classList.toggle("active", p.id === id); });
        links.forEach(function (a) { a.classList.toggle("active", a.getAttribute("href") === "#" + id); });
        window.scrollTo(0, 0);
    }
    window.addEventListener("hashchange", showPage);
    showPage();

    /* Certificate / resume viewer: image loads only after clicking */
    var viewer = document.getElementById("viewer");
    var img = document.getElementById("viewerImg");
    var title = document.getElementById("viewerTitle");
    var link = document.getElementById("viewerLink");

    function openViewer(el) {
        var t = el.dataset.target && document.getElementById(el.dataset.target);
        img.src = el.dataset.src || (t && t.src) || el.src;
        img.alt = el.dataset.title || "";
        title.textContent = el.dataset.title || "";
        if (el.dataset.full) { link.href = el.dataset.full; link.hidden = false; } else { link.hidden = true; }
        viewer.hidden = false;
        document.body.style.overflow = "hidden";
    }
    function closeViewer() {
        viewer.hidden = true;
        img.removeAttribute("src");
        document.body.style.overflow = "";
    }
    document.querySelectorAll("[data-view]").forEach(function (el) {
        el.addEventListener("click", function () { openViewer(el); });
    });
    viewer.addEventListener("click", function (e) {
        if (e.target === viewer || e.target.classList.contains("viewer-close")) closeViewer();
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeViewer(); });
})();
