export function initAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, idx) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.classList.remove("opacity-0", "translate-y-6");
                    entry.target.classList.add("opacity-100", "translate-y-0");
                }, idx * 70);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll(".reveal").forEach(el => {
        el.classList.add("opacity-0", "translate-y-6", "transition-all", "duration-700", "ease-out");
        observer.observe(el);
    });
}

export function initHeroSlider() {
    const heroSection = document.getElementById("home-hero-slider");
    if (!heroSection) return;

    const slides = heroSection.querySelectorAll(".hero-slide");
    const dots = heroSection.querySelectorAll(".hero-dot");
    const captionEl = document.getElementById("hero-slide-caption");
    const captions = [
        "Complete Monthly Basket",
        "Naya Bazaar Staples & Spices",
        "Daily FMCG & Home Care"
    ];

    if (!slides.length) return;

    slides.forEach((slide) => {
        const preloader = new Image();
        preloader.src = slide.getAttribute("src");
    });

    let currentSlide = 0;
    let timer = null;

    function showSlide(index) {
        currentSlide = ((index % slides.length) + slides.length) % slides.length;

        slides.forEach((slide, i) => {
            slide.classList.toggle("opacity-100", i === currentSlide);
            slide.classList.toggle("opacity-0", i !== currentSlide);
        });

        dots.forEach((dot, i) => {
            dot.classList.toggle("w-7", i === currentSlide);
            dot.classList.toggle("bg-amber-400", i === currentSlide);
            dot.classList.toggle("w-2", i !== currentSlide);
            dot.classList.toggle("bg-white/35", i !== currentSlide);
        });

        if (captionEl && captions[currentSlide]) {
            captionEl.textContent = captions[currentSlide];
        }
    }

    function startInfiniteLoop() {
        stopInfiniteLoop();
        timer = setInterval(() => showSlide(currentSlide + 1), 3500);
    }

    function stopInfiniteLoop() {
        if (timer) {
            clearInterval(timer);
            timer = null;
        }
    }

    window.goToHeroSlide = function (index) {
        showSlide(index);
        startInfiniteLoop();
    };

    document.addEventListener("visibilitychange", () => {
        document.hidden ? stopInfiniteLoop() : startInfiniteLoop();
    });

    showSlide(0);
    startInfiniteLoop();
}