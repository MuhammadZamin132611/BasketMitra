export async function loadSharedLayout() {
    try {
        const [headerRes, footerRes] = await Promise.all([
            fetch("header.html"),
            fetch("footer.html")
        ]);
        if (headerRes.ok) {
            document.getElementById("header-placeholder").innerHTML = await headerRes.text();
            highlightActiveNav();
            setupMenus();
        }
        if (footerRes.ok) {
            document.getElementById("footer-placeholder").innerHTML = await footerRes.text();
        }
    } catch (err) {
        console.warn("Run via VS Code Live Server or local HTTP server.", err);
    }
}

export function closeAllMenus() {
    document.getElementById("mobile-menu")?.classList.add("hidden");
    document.getElementById("mobile-products-submenu")?.classList.add("hidden");
    document.getElementById("desktop-products-panel")?.classList.add("hidden");
    document.getElementById("desktop-products-arrow")?.classList.remove("rotate-180");
    document.getElementById("cart-drawer")?.classList.add("hidden");
}

function highlightActiveNav() {
    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    const categoryPages = ["dry-fruits.html", "grocery.html", "fmcg.html", "bharat-organics.html", "daily-snacks.html"];

    document.querySelectorAll(".nav-link").forEach(link => {
        const href = link.getAttribute("href");
        const isCurrent = href === currentPage;
        const isParentProducts = href === "products.html" && categoryPages.includes(currentPage);

        if (isCurrent || isParentProducts) {
            link.classList.add("text-emerald-700", "font-bold", "border-b-2", "border-emerald-600");
        }
    });

    document.querySelectorAll(".nav-sublink").forEach(link => {
        if (link.getAttribute("href") === currentPage) {
            link.classList.add("bg-emerald-50", "text-emerald-800", "font-bold");
        }
    });
}

function setupMenus() {
    closeAllMenus();

    const btn = document.getElementById("mobile-menu-btn");
    const menu = document.getElementById("mobile-menu");
    const mobileSubBtn = document.getElementById("mobile-products-toggle");
    const mobileSubMenu = document.getElementById("mobile-products-submenu");
    const desktopDropdown = document.getElementById("desktop-products-dropdown");
    const desktopBtn = document.getElementById("desktop-products-btn");
    const desktopPanel = document.getElementById("desktop-products-panel");
    const desktopArrow = document.getElementById("desktop-products-arrow");

    btn?.addEventListener("click", (e) => {
        e.stopPropagation();
        menu?.classList.toggle("hidden");
    });

    mobileSubBtn?.addEventListener("click", (e) => {
        e.stopPropagation();
        mobileSubMenu?.classList.toggle("hidden");
    });

    if (desktopDropdown && desktopPanel) {
        desktopDropdown.addEventListener("mouseenter", () => {
            desktopPanel.classList.remove("hidden");
            desktopArrow?.classList.add("rotate-180");
        });
        desktopDropdown.addEventListener("mouseleave", () => {
            desktopPanel.classList.add("hidden");
            desktopArrow?.classList.remove("rotate-180");
        });
    }

    desktopBtn?.addEventListener("click", (e) => {
        e.stopPropagation();
        desktopPanel?.classList.toggle("hidden");
        desktopArrow?.classList.toggle("rotate-180");
    });

    document.querySelectorAll("header a").forEach(link => {
        link.addEventListener("click", closeAllMenus);
    });

    document.addEventListener("click", (e) => {
        if (!e.target.closest("header")) closeAllMenus();
    });
}