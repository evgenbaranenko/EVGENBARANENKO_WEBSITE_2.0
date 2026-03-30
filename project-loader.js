document.addEventListener("DOMContentLoaded", function () {

    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");

    if (!id || !PROJECTS[id]) {
        window.location.href = "index.html#projects";
        return;
    }

    const project = PROJECTS[id];

    let images = [];
    let currentIndex = 0;

    // ===== PROJECT DATA =====

    document.getElementById("project-title").textContent = project.title;
    document.getElementById("project-location").textContent = project.location;
    document.getElementById("project-description").textContent = project.description;
    document.getElementById("project-media").style.backgroundImage =
        `url('${project.image}')`;
    document.title = project.title + " — EVGENBARANENKO";


    // ===== LIGHTBOX ELEMENTS =====

    const lightbox = document.getElementById("lightbox");
    const lightboxImage = document.getElementById("lightbox-image");
    const btnPrev = document.querySelector(".lightbox-prev");
    const btnNext = document.querySelector(".lightbox-next");
    const btnClose = document.querySelector(".lightbox-close");


    // ===== PROJECT GALLERY =====

    const galleryContainer = document.querySelector(".gallery-grid");

    if (project.galleryPath) {

        let i = 1;

        function loadNextImage() {

            const img = project.galleryPath + i + ".jpg";

            const testImage = new Image();

            testImage.onload = function () {

                images.push(img);

                const item = document.createElement("div");
                item.className = "gallery-item";

                const imgTag = document.createElement("img");
                imgTag.src = img;
                imgTag.className = "gallery-image";

                imgTag.addEventListener("click", () => {

                    currentIndex = images.indexOf(img);

                    lightboxImage.src = img;
                    lightbox.style.display = "flex";

                });

                item.appendChild(imgTag);
                galleryContainer.appendChild(item);

                i++;
                loadNextImage(); // пробуем следующую картинку
            };

            testImage.onerror = function () {
                // картинки больше нет → останавливаемся
                return;
            };

            testImage.src = img;
        }

        loadNextImage();

    }


    // ===== LIGHTBOX CONTROLS =====

    function showImage(index) {

        if (index < 0) index = images.length - 1;
        if (index >= images.length) index = 0;

        currentIndex = index;

        lightboxImage.src = images[currentIndex];
    }

    btnNext.onclick = () => showImage(currentIndex + 1);
    btnPrev.onclick = () => showImage(currentIndex - 1);

    btnClose.onclick = () => lightbox.style.display = "none";

    lightbox.onclick = e => {
        if (e.target === lightbox) lightbox.style.display = "none";
    };

    document.addEventListener("keydown", e => {

        if (e.key === "Escape") lightbox.style.display = "none";
        if (e.key === "ArrowRight") showImage(currentIndex + 1);
        if (e.key === "ArrowLeft") showImage(currentIndex - 1);

    });

    const nextButton = document.querySelector(".next-button");
    const ids = Object.keys(PROJECTS).map(Number).sort((a, b) => a - b);
    const currentIndex1 = ids.indexOf(parseInt(id));
    const nextId = ids[currentIndex1 + 1];

    if (nextButton) {

        if (nextId) {

            nextButton.href = "project.html?id=" + nextId;

        } else {
            nextButton.style.display = "none";
        }
    }

    const nav = document.querySelector(".project-nav");
    let footer = null;
    const hero = document.querySelector(".project-hero");

    function updateNavPosition() {

        footer = document.querySelector(".footer"); // 🔥 ВАЖНО

        if (!nav || !hero) return;

        const heroBottom = hero.getBoundingClientRect().bottom;
        const windowHeight = window.innerHeight;

        if (heroBottom < windowHeight * 0.7) {
            nav.classList.add("visible");
        } else {
            nav.classList.remove("visible");
        }

        if (footer) {

            const footerTop = footer.offsetTop;
            const scrollBottom = window.scrollY + window.innerHeight;

            if (scrollBottom >= footerTop) {

                const overlap = scrollBottom - footerTop;

                nav.style.bottom = `${overlap + 10}px`;

            } else {

                nav.style.bottom = "30px";
            }
        }
    }

    function rafLoop() {
        updateNavPosition();
        requestAnimationFrame(rafLoop);
    }

    rafLoop();

});