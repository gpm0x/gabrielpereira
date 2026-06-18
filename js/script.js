document
    .getElementById("sendMessageBtn")
    .addEventListener("click", function () {
        const message = document
            .getElementById("whatsappMessage")
            .value.trim();
        if (message) {
            const encoded = encodeURIComponent(message);
            window.open(
                `https://wa.me/5512992336903?text=${encoded}`,
                "_blank",
            );
        }
    });
function playAnimation() {
    gsap.set("#logo", { opacity: 1 });
    const tl = gsap.timeline();

    // Reset inicial
    gsap.set(["#shape1", "#shape2", "#shape3", "#shape4"], {
        opacity: 0,
        scale: 0.3,
        rotation: -180,
    });

    gsap.set("#mainText", { opacity: 0, x: -50 });
    gsap.set("#subText", { opacity: 0, y: 20 });
    gsap.set("#subText2", { opacity: 0, y: 20 });
    gsap.set("#bg-rect", { scale: 0.8, opacity: 0 });

    // Animação do fundo
    tl.to("#bg-rect", {
        scale: 1,
        opacity: 1,
        duration: 0.6,
        ease: "back.out(1.7)",
    });

    // Animação das formas do W (uma por vez)
    tl.to(
        "#shape4",
        {
            opacity: 1,
            scale: 1,
            rotation: 0,
            duration: 0.5,
            ease: "back.out(2)",
        },
        "+=0.2",
    );

    tl.to(
        "#shape3",
        {
            opacity: 1,
            scale: 1,
            rotation: 0,
            duration: 0.5,
            ease: "back.out(2)",
        },
        "-=0.3",
    );

    tl.to(
        "#shape2",
        {
            opacity: 1,
            scale: 1,
            rotation: 0,
            duration: 0.5,
            ease: "back.out(2)",
        },
        "-=0.3",
    );

    tl.to(
        "#shape1",
        {
            opacity: 1,
            scale: 1,
            rotation: 0,
            duration: 0.5,
            ease: "back.out(2)",
        },
        "-=0.3",
    );

    // Animação do texto principal
    tl.to(
        "#mainText",
        {
            opacity: 1,
            x: 0,
            duration: 0.8,
            ease: "power3.out",
        },
        "-=0.3",
    );

    // Animação do subtítulo
    tl.to(
        "#subText",
        {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power2.out",
        },
        "-=0.4",
    );

    tl.to(
        "#subText2",
        {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power2.out",
        },
        "-=0.5",
    );

    // Efeito de "pulso" suave no final
    tl.to("#logo", {
        scale: 1.02,
        duration: 0.3,
        ease: "power1.inOut",
        yoyo: true,
        repeat: 1,
    });
}

// Executa a animação ao carregar
document.addEventListener("DOMContentLoaded", () => {
    setTimeout(playAnimation, 300);
});
document.addEventListener("DOMContentLoaded", function () {
    // ─────────────────────────────────────────
    // Project data
    // ─────────────────────────────────────────
    var pfData = [
        {
            title: "Cluble do Livro - Plataforma de Assinatura de Livros",
            description:
                "Projeto de estudo: recriação da página institucional do Dj Alok com foco em design imersivo, animações avançadas e experiência de marca impactante.",
            category: "Projeto de Estudo / WordPress",
            tags: ["Projeto Cliente", "Animações", "Página de Vendas"],
            techs: [
                { icon: "fab fa-css3-alt", label: "CSS" },
                { icon: "fab fa-html5", label: "HTML5" },
                { icon: "fab fa-css3-alt", label: "CSS3" },
                { icon: "fab fa-js", label: "JavaScript/GSAP" },
            ],
            url: "https://clubedoslivros.vercel.app/",
            images: ["assets/images/portfolio/thumbs/clubedolivro.webp"],
        },
        {
            title: "Site Souza Motoboy",
            description:
                "Site institucional para empresa de motofrete com desenvolvimento personalizado e design profissional.",
            category: "Figma / PHP",
            tags: ["figma", "php", "institucional"],
            techs: [
                { icon: "fab fa-figma", label: "Figma" },
                { icon: "fab fa-php", label: "PHP" },
                { icon: "fab fa-css3-alt", label: "CSS3" },
                { icon: "fab fa-js", label: "JavaScript" },
            ],
            url: "https://souzamotoboy.com",
            images: ["assets/images/portfolio/bigs/beraldo-2.webp"],
        },
        {
            title: "Portal Mais Bola",
            description:
                "Portal completo para acompanhar resultados, jogos e notícias de futebol do mundo. Plataforma desenvolvida com WordPress, Vue.js e Laravel, com design criado no Figma e foco em performance e experiência do usuário.",
            category: "WordPress + Vue.js + Laravel",
            tags: ["wordpress", "vue.js", "laravel", "figma"],
            techs: [
                { icon: "fab fa-figma", label: "Figma" },
                { icon: "fab fa-wordpress", label: "WordPress" },
                { icon: "fab fa-vuejs", label: "Vue.js" },
                { icon: "fab fa-laravel", label: "Laravel" },
            ],
            url: "https://maisbola.com.br",
            images: ["assets/images/portfolio/bigs/mais-bola-2.webp"],
        },
        {
            title: "Micro SaaS ProSelfieAI – Geração de fotos com IA",
            description:
                "Plataforma SaaS completa para geração de fotos profissionais com inteligência artificial. Desenvolvida em Laravel com integração a APIs de IA para resultados realistas e automatizados.",
            category: "Laravel + Inteligência Artificial",
            tags: ["laravel", "inteligência artificial", "automação"],
            techs: [
                { icon: "fab fa-laravel", label: "Laravel" },
                { icon: "fab fa-php", label: "PHP" },
                { icon: "fas fa-robot", label: "IA" },
                { icon: "fab fa-js", label: "JavaScript" },
            ],
            url: "https://proselfieai.com",
            images: ["assets/images/portfolio/bigs/proselfie-1.webp"],
        },
        {
            title: "Site Institucional Normon Montagem e Manutenção",
            description:
                "Site institucional completo com tema WordPress totalmente customizado, otimizado para SEO, alta performance e presença digital sólida.",
            category: "WordPress / Tema Customizado",
            tags: ["wordpress", "tema customizado", "institucional"],
            techs: [
                { icon: "fab fa-wordpress", label: "WordPress" },
                { icon: "fab fa-php", label: "PHP" },
                { icon: "fab fa-css3-alt", label: "CSS3" },
                { icon: "fab fa-js", label: "JavaScript" },
            ],
            url: "https://normom.com.br",
            images: ["assets/images/portfolio/bigs/normom-1.webp"],
        },
        {
            title: "Site Institucional Forteusi Sistemas Industriais",
            description:
                "Site institucional para empresa de automação industrial, com tema WordPress personalizado, design moderno, animações e performance otimizada.",
            category: "WordPress / Tema Customizado",
            tags: ["wordpress", "tema customizado", "animações"],
            techs: [
                { icon: "fab fa-wordpress", label: "WordPress" },
                { icon: "fab fa-php", label: "PHP" },
                { icon: "fab fa-css3-alt", label: "CSS3" },
                { icon: "fab fa-js", label: "JavaScript" },
            ],
            url: "https://forteusi.com.br",
            images: ["assets/images/portfolio/bigs/forteusi-1.webp"],
        },
        {
            title: "Landing Page Modelo de Personal Trainer",
            description:
                "Landing page profissional com foco em conversão, design moderno e responsivo. Desenvolvida com WordPress e Elementor Pro, com animações suaves e totalmente otimizada para SEO e velocidade.",
            category: "WordPress + Elementor Pro",
            tags: ["wordpress", "elementor pro", "acessibilidade", "animações"],
            techs: [
                { icon: "fab fa-wordpress", label: "WordPress" },
                { icon: "fab fa-html5", label: "HTML5" },
                { icon: "fab fa-css3-alt", label: "CSS3" },
                { icon: "fab fa-js", label: "JavaScript" },
            ],
            url: "https://personal.wesleysouza.dev",
            images: ["assets/images/portfolio/bigs/personal-2.webp"],
        },
    ];

    // ─────────────────────────────────────────
    // Carousel
    // ─────────────────────────────────────────
    var track = document.getElementById("pfCarouselTrack");
    var viewport = track.parentElement;
    var prevBtn = document.getElementById("pfPrev");
    var nextBtn = document.getElementById("pfNext");
    var bullets = document.querySelectorAll(".pf-bullet");
    var currentIdx = 0;
    var animating = false;

    function getSlideStep() {
        var slide = track.querySelector(".pf-slide");
        if (!slide) return 404;
        var gap = 24;
        try {
            gap = parseFloat(window.getComputedStyle(track).gap) || 24;
        } catch (e) { }
        return slide.offsetWidth + gap;
    }

    function getMaxX() {
        return -(track.scrollWidth - viewport.offsetWidth);
    }

    // Real last navigable index based on available scroll distance
    function getLastValidIdx() {
        var step = getSlideStep();
        if (!step) return pfData.length - 1;
        var maxScroll = -getMaxX(); // positive px available to scroll
        return Math.min(pfData.length - 1, Math.ceil(maxScroll / step));
    }

    // Show only bullets that map to a reachable position
    function updateBulletVisibility() {
        var last = getLastValidIdx();
        bullets.forEach(function (b, i) {
            b.style.display = i <= last ? "" : "none";
        });
    }

    function goToSlide(idx, instant) {
        if (animating && !instant) return;
        var last = getLastValidIdx();
        if (idx < 0) idx = 0;
        if (idx > last) idx = last;
        currentIdx = idx;
        animating = true;

        var x = -currentIdx * getSlideStep();
        var maxX = getMaxX();
        if (x < maxX) x = maxX;

        if (instant) {
            gsap.set(track, { x: x });
            animating = false;
        } else {
            gsap.to(track, {
                x: x,
                duration: 0.72,
                ease: "power3.out",
                onComplete: function () {
                    animating = false;
                },
            });
        }

        bullets.forEach(function (b, i) {
            var isActive = i === currentIdx;
            b.classList.toggle("active", isActive);
            b.setAttribute("aria-selected", isActive ? "true" : "false");
            b.setAttribute("tabindex", isActive ? "0" : "-1");
        });
        prevBtn.disabled = currentIdx === 0;
        nextBtn.disabled = currentIdx >= last;
    }

    prevBtn.addEventListener("click", function () {
        goToSlide(currentIdx - 1);
        startAutoplay();
    });
    nextBtn.addEventListener("click", function () {
        goToSlide(currentIdx + 1);
        startAutoplay();
    });

    bullets.forEach(function (b) {
        b.addEventListener("click", function () {
            goToSlide(parseInt(this.dataset.index));
            startAutoplay();
        });
    });

    // Keyboard nav on carousel
    document.querySelectorAll(".pf-slide").forEach(function (slide) {
        slide.addEventListener("keydown", function (e) {
            if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                openLightbox(parseInt(this.dataset.index));
            }
        });
    });

    // ─── Drag (mouse + touch) ───
    var dragStartX = 0,
        isDragging = false,
        dragMoved = false,
        trackBaseX = 0;

    function onDragStart(clientX) {
        isDragging = true;
        dragMoved = false;
        dragStartX = clientX;
        trackBaseX = gsap.getProperty(track, "x") || 0;
        gsap.killTweensOf(track);
        viewport.classList.add("is-dragging");
        stopAutoplay();
    }

    function onDragMove(clientX) {
        if (!isDragging) return;
        var dx = clientX - dragStartX;
        if (Math.abs(dx) > 6) dragMoved = true;
        var newX = trackBaseX + dx;
        var maxX = getMaxX();
        if (newX > 0) newX = newX * 0.2;
        if (newX < maxX) newX = maxX + (newX - maxX) * 0.2;
        gsap.set(track, { x: newX });
    }

    function onDragEnd(clientX) {
        if (!isDragging) return;
        isDragging = false;
        viewport.classList.remove("is-dragging");
        var dx = clientX - dragStartX;
        if (Math.abs(dx) > 60) {
            goToSlide(dx < 0 ? currentIdx + 1 : currentIdx - 1);
        } else {
            goToSlide(currentIdx);
        }
        startAutoplay();
    }

    // Mouse drag
    track.addEventListener("mousedown", function (e) {
        e.preventDefault();
        onDragStart(e.clientX);
    });
    window.addEventListener("mousemove", function (e) {
        onDragMove(e.clientX);
    });
    window.addEventListener("mouseup", function (e) {
        onDragEnd(e.clientX);
    });

    // Touch drag
    track.addEventListener(
        "touchstart",
        function (e) {
            onDragStart(e.touches[0].clientX);
        },
        { passive: true },
    );
    track.addEventListener(
        "touchmove",
        function (e) {
            onDragMove(e.touches[0].clientX);
        },
        { passive: true },
    );
    track.addEventListener(
        "touchend",
        function (e) {
            onDragEnd(e.changedTouches[0].clientX);
        },
        { passive: true },
    );

    // Resize
    var resizeTmr;
    window.addEventListener("resize", function () {
        clearTimeout(resizeTmr);
        resizeTmr = setTimeout(function () {
            updateBulletVisibility();
            goToSlide(currentIdx, true);
        }, 120);
    });

    updateBulletVisibility();
    goToSlide(0, true);

    // ─── Autoplay ───
    var autoplayTimer = null;

    function startAutoplay() {
        clearInterval(autoplayTimer);
        autoplayTimer = setInterval(function () {
            var last = getLastValidIdx();
            goToSlide(currentIdx >= last ? 0 : currentIdx + 1);
        }, 5000);
    }

    function stopAutoplay() {
        clearInterval(autoplayTimer);
    }

    startAutoplay();

    // ─────────────────────────────────────────
    // Lightbox
    // ─────────────────────────────────────────
    var lightbox = document.getElementById("pfLightbox");
    var lbClose = document.getElementById("pfLbClose");
    var lbPrevBtn = document.getElementById("pfLbPrev");
    var lbNextBtn = document.getElementById("pfLbNext");
    var lbImages = document.getElementById("pfLbImages");
    var lbCategory = document.getElementById("pfLbCategory");
    var lbTitle = document.getElementById("pfLbTitle");
    var lbDesc = document.getElementById("pfLbDesc");
    var lbTagsEl = document.getElementById("pfLbTags");
    var lbTechsEl = document.getElementById("pfLbTechs");
    var lbOnline = document.getElementById("pfLbOnline");
    var lbDetails = lightbox.querySelector(".pf-lb-details");
    var lbInner = lightbox.querySelector(".pf-lb-inner");
    var lbCurrentIdx = 0;

    function buildTagsHTML(tags) {
        return tags
            .map(function (t) {
                return '<span class="pf-tag">' + t + "</span>";
            })
            .join("");
    }
    function buildTechsHTML(techs) {
        return techs
            .map(function (t) {
                return (
                    '<div class="pf-lb-tech-icon"><i class="' +
                    t.icon +
                    '"></i><span>' +
                    t.label +
                    "</span></div>"
                );
            })
            .join("");
    }
    function buildImgsHTML(data) {
        return data.images
            .map(function (src) {
                return (
                    '<img src="' +
                    src +
                    '" alt="' +
                    data.title +
                    '" loading="lazy">'
                );
            })
            .join("");
    }

    function populateLightbox(data) {
        lbImages.innerHTML = buildImgsHTML(data);
        lbCategory.textContent = data.category;
        lbTitle.textContent = data.title;
        lbDesc.textContent = data.description;
        lbTagsEl.innerHTML = buildTagsHTML(data.tags);
        lbTechsEl.innerHTML = buildTechsHTML(data.techs);
        lbOnline.href = data.url;
        lbPrevBtn.style.display = lbCurrentIdx === 0 ? "none" : "";
        lbNextBtn.style.display =
            lbCurrentIdx >= pfData.length - 1 ? "none" : "";
    }

    function openLightbox(idx) {
        stopAutoplay();
        lbCurrentIdx = idx;
        lightbox.classList.add("is-open");
        lightbox.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
        document.documentElement.style.overflow = "hidden";

        populateLightbox(pfData[idx]);
        lbImages.scrollTop = 0;
        lbDetails.scrollTop = 0;

        gsap.set(lightbox, {
            opacity: 0,
            scale: 0.72,
            transformOrigin: "center center",
        });
        gsap.to(lightbox, {
            opacity: 1,
            scale: 1,
            duration: 0.55,
            ease: "back.out(1.35)",
        });
    }

    function closeLightbox() {
        gsap.to(lightbox, {
            opacity: 0,
            scale: 0.86,
            duration: 0.38,
            ease: "power2.in",
            onComplete: function () {
                lightbox.classList.remove("is-open");
                lightbox.setAttribute("aria-hidden", "true");
                document.body.style.overflow = "";
                document.documentElement.style.overflow = "";
                startAutoplay();
            },
        });
    }

    function navigateLightbox(newIdx) {
        if (newIdx < 0 || newIdx >= pfData.length) return;
        var dir = newIdx > lbCurrentIdx ? 1 : -1;

        gsap.to([lbImages, lbDetails], {
            opacity: 0,
            x: dir * -50,
            duration: 0.26,
            ease: "power2.in",
            onComplete: function () {
                lbCurrentIdx = newIdx;
                populateLightbox(pfData[newIdx]);
                lbImages.scrollTop = 0;
                lbDetails.scrollTop = 0;
                gsap.fromTo(
                    [lbImages, lbDetails],
                    { opacity: 0, x: dir * 50 },
                    { opacity: 1, x: 0, duration: 0.38, ease: "power2.out" },
                );
            },
        });
    }

    // Open from slide click (ignore if user was dragging)
    document.querySelectorAll(".pf-slide").forEach(function (slide, i) {
        slide.addEventListener("click", function () {
            if (dragMoved) {
                dragMoved = false;
                return;
            }
            openLightbox(i);
        });
    });

    lbClose.addEventListener("click", closeLightbox);
    lbPrevBtn.addEventListener("click", function () {
        navigateLightbox(lbCurrentIdx - 1);
    });
    lbNextBtn.addEventListener("click", function () {
        navigateLightbox(lbCurrentIdx + 1);
    });

    // Click backdrop to close
    lightbox.addEventListener("click", function (e) {
        if (e.target === lightbox) closeLightbox();
    });

    // Redirect wheel to correct scroll container inside lightbox
    lightbox.addEventListener(
        "wheel",
        function (e) {
            if (!lightbox.classList.contains("is-open")) return;
            e.preventDefault();
            e.stopPropagation();
            var target = window.innerWidth <= 767 ? lbInner : lbImages;
            target.scrollTop += e.deltaY;
        },
        { passive: false },
    );

    // Keyboard
    document.addEventListener("keydown", function (e) {
        if (!lightbox.classList.contains("is-open")) return;
        if (e.key === "Escape") closeLightbox();
        if (e.key === "ArrowLeft") navigateLightbox(lbCurrentIdx - 1);
        if (e.key === "ArrowRight") navigateLightbox(lbCurrentIdx + 1);
    });

    // ─── Slide hover overlays ───
    document.querySelectorAll(".pf-slide-thumb").forEach(function (thumb) {
        var ov = document.createElement("div");
        ov.className = "pf-slide-overlay";
        ov.innerHTML = '<i class="fas fa-external-link-alt"></i>';
        thumb.appendChild(ov);
    });

    // ─── Custom cursor ───
    var cursorRing = document.querySelector(".cursor-ring");
    var cursorDot = document.querySelector(".cursor-dot");
    if (
        cursorRing &&
        cursorDot &&
        window.matchMedia("(pointer: fine)").matches
    ) {
        gsap.set([cursorRing, cursorDot], { xPercent: -50, yPercent: -50 });
        document.addEventListener("mousemove", function (e) {
            gsap.to(cursorDot, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.06,
                overwrite: true,
            });
            gsap.to(cursorRing, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.26,
                ease: "power2.out",
                overwrite: true,
            });
            cursorRing.classList.add("is-visible");
            cursorDot.classList.add("is-visible");
        });
        document.addEventListener("mouseleave", function () {
            cursorRing.classList.remove("is-visible");
            cursorDot.classList.remove("is-visible");
        });
    }
});
