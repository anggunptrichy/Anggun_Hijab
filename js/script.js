const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector(".nav-menu");
const navLinks = document.querySelectorAll(".nav-link");
const sections = document.querySelectorAll("section[id]");
const backToTopButton = document.querySelector("#back-to-top");
const revealElements = document.querySelectorAll(".reveal");

const closeMenu = () => {
    if (!menuToggle || !navMenu) return;

    menuToggle.classList.remove("active");
    navMenu.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
};

if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", () => {
        const isOpen = navMenu.classList.toggle("active");
        menuToggle.classList.toggle("active", isOpen);
        menuToggle.setAttribute("aria-expanded", String(isOpen));
    });
}

navLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
});

window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
        closeMenu();
    }
});

const updateActiveMenu = () => {
    let currentSection = "home";

    sections.forEach((section) => {
        const sectionTop = section.offsetTop - 140;
        if (window.scrollY >= sectionTop) {
            currentSection = section.id;
        }
    });

    navLinks.forEach((link) => {
        const targetId = link.getAttribute("href").replace("#", "");
        const isCollectionLink =
            currentSection === "collection" &&
            (targetId === "collection" || targetId === "about");

        link.classList.toggle(
            "active",
            targetId === currentSection || isCollectionLink
        );
    });
};

const updateBackToTop = () => {
    if (!backToTopButton) return;

    backToTopButton.classList.toggle("visible", window.scrollY > 450);
};

window.addEventListener("scroll", () => {
    updateActiveMenu();
    updateBackToTop();
});

if (backToTopButton) {
    backToTopButton.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}

if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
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

    revealElements.forEach((element) => {
        revealObserver.observe(element);
    });
} else {
    revealElements.forEach((element) => {
        element.classList.add("visible");
    });
}

const yearElement = document.querySelector("#year");
if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}

const whatsAppNumber = "6285794056317";

document.querySelectorAll(".whatsapp-order").forEach((button) => {
    button.addEventListener("click", (event) => {
        event.preventDefault();

        const productName =
            button.getAttribute("data-product") || "produk hijab";
        const message =
            `Halo Anggun Hijab, saya tertarik dengan ${productName}. ` +
            "Boleh minta informasi lebih lanjut?";
        const whatsAppUrl =
            `https://wa.me/${whatsAppNumber}?text=${encodeURIComponent(message)}`;

        window.open(whatsAppUrl, "_blank", "noopener,noreferrer");
    });
});

updateActiveMenu();
updateBackToTop();