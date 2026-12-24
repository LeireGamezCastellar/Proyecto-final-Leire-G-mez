
// ========================================
// CURSOR PERSONALIZADO
// ========================================

const hasMouse = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
).matches;


if (hasMouse) {

    const cursor = document.createElement("div");
    cursor.classList.add("custom-cursor");
    document.body.classList.add("custom-cursor-active");
    document.body.appendChild(cursor);

    document.addEventListener("mousemove", function(event) {

        cursor.style.left = event.clientX + "px";
        cursor.style.top = event.clientY + "px";

        cursor.classList.add("cursor-visible");

    });

    document.addEventListener("mouseover", function(event) {

        const clickableElement = event.target.closest(
            "a, button, [role='button']"
        );

        if (clickableElement) {

            cursor.classList.add("cursor-hover");

        } else {

            cursor.classList.remove("cursor-hover");

        }

    });

    document.addEventListener("mouseleave", function() {

        cursor.classList.remove("cursor-visible");

    });

    document.addEventListener("mouseenter", function() {

        cursor.classList.add("cursor-visible");

    });

}



// ========================================
// RANDOM NEXT PROJECT
// ========================================

const projectPages = [
    "proyecto-animacion-nobody.html",
    "proyecto-animacion-remes.html",
    "proyecto-animacion-Shower_thoughts.html",
    "proyecto-diseno-cruz_roja.html",
    "proyecto-diseno-lepic_mezya.html",
    "proyecto-mapping-calanchi.html",
    "proyecto-mapping-pop_art.html",
    "proyecto-mapping-view_of_macerata.html",
    "proyecto-mapping-whimsy.html"
];

const randomProjectLink = document.querySelector("#random-project");

if (randomProjectLink) {

    randomProjectLink.addEventListener("click", function(event) {

        event.preventDefault();

        const currentPage = window.location.pathname.split("/").pop();

        // Recuperar los últimos proyectos visitados aleatoriamente

        let recentProjects = JSON.parse(
            sessionStorage.getItem("recentProjects")
        ) || [];


        // Excluir el proyecto actual y los últimos 4 seleccionados

        let availableProjects = projectPages.filter(
            project =>
                project !== currentPage &&
                !recentProjects.includes(project)
        );


        // Si no quedan opciones, reiniciar el historial

        if (availableProjects.length === 0) {

            recentProjects = [];

            availableProjects = projectPages.filter(
                project => project !== currentPage
            );

        }


        // Elegir un proyecto aleatorio

        const randomIndex = Math.floor(
            Math.random() * availableProjects.length
        );

        const selectedProject = availableProjects[randomIndex];


        // Guardar el proyecto en el historial

        recentProjects.push(selectedProject);


        // Conservar solamente los últimos 4

        recentProjects = recentProjects.slice(-4);

        sessionStorage.setItem(
            "recentProjects",
            JSON.stringify(recentProjects)
        );


        // Navegar al proyecto

        window.location.href = selectedProject;

    });

}



// ========================================
// MENÚ HAMBURGUESA
// ========================================

const menuToggle = document.querySelector("#menu-toggle");
const header = document.querySelector(".header");
const navigation = document.querySelector("#main-navigation");

if (menuToggle && header && navigation) {

    menuToggle.addEventListener("click", function() {

        const isOpen = header.classList.toggle("menu-open");

        menuToggle.setAttribute("aria-expanded", isOpen);

        menuToggle.setAttribute(
            "aria-label",
            isOpen ? "Close menu" : "Open menu"
        );

    });


    navigation.querySelectorAll("a").forEach(function(link) {

        link.addEventListener("click", function() {

            header.classList.remove("menu-open");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute("aria-label", "Open menu");

        });

    });


    document.addEventListener("keydown", function(event) {

        if (event.key === "Escape") {

            header.classList.remove("menu-open");

            menuToggle.setAttribute("aria-expanded", "false");

            menuToggle.setAttribute("aria-label", "Open menu");

        }

    });

}



// ========================================
// LIGHTBOX
// ========================================

const lightbox = document.querySelector("#lightbox");

if (lightbox) {

    const galleryItems = document.querySelectorAll(
        ".image-box img, .image-box video"
    );

    const lightboxImage = document.querySelector("#lightbox-image");
    const lightboxVideo = document.querySelector("#lightbox-video");

    const counter = document.querySelector("#lightbox-counter");

    const closeButton = document.querySelector("#lightbox-close");
    const prevButton = document.querySelector("#lightbox-prev");
    const nextButton = document.querySelector("#lightbox-next");

    let currentIndex = 0;


    function openLightbox(index) {

        currentIndex = index;

        updateLightbox();

        lightbox.classList.add("active");

        lightbox.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

    }


    function updateLightbox() {

        const item = galleryItems[currentIndex];

        lightboxVideo.pause();

        lightboxVideo.removeAttribute("src");
        lightboxVideo.load();

        lightboxImage.classList.remove("active");
        lightboxVideo.classList.remove("active");


        if (item.tagName === "IMG") {

            lightboxImage.src = item.src;
            lightboxImage.alt = item.alt;

            lightboxImage.classList.add("active");

        }


        if (item.tagName === "VIDEO") {

            lightboxVideo.src = item.currentSrc || item.src;

            lightboxVideo.classList.add("active");

        }


        counter.textContent =
            (currentIndex + 1) + " / " + galleryItems.length;

    }


    function closeLightbox() {

        lightboxVideo.pause();

        lightbox.classList.remove("active");

        lightbox.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";

    }


    function nextItem() {

        currentIndex++;

        if (currentIndex >= galleryItems.length) {
            currentIndex = 0;
        }

        updateLightbox();

    }


    function previousItem() {

        currentIndex--;

        if (currentIndex < 0) {
            currentIndex = galleryItems.length - 1;
        }

        updateLightbox();

    }


    galleryItems.forEach(function(item, index) {

        item.addEventListener("click", function() {

            openLightbox(index);

        });

    });


    closeButton.addEventListener("click", closeLightbox);

    nextButton.addEventListener("click", nextItem);

    prevButton.addEventListener("click", previousItem);


    lightbox.addEventListener("click", function(event) {

        if (event.target === lightbox) {
            closeLightbox();
        }

    });


    document.addEventListener("keydown", function(event) {

        if (!lightbox.classList.contains("active")) {
            return;
        }

        if (event.key === "Escape") {
            closeLightbox();
        }

        if (event.key === "ArrowRight") {
            nextItem();
        }

        if (event.key === "ArrowLeft") {
            previousItem();
        }

    });

}



// ========================================
// RANDOM MODULAR GALLERY
// ========================================

function randomizeGalleryComposition() {

    const mobileLayout = window.matchMedia(
        "(max-width: 700px)"
    ).matches;


    document.querySelectorAll(".work-section").forEach(section => {

        const gallery = section.querySelector(".work-gallery");
        if (!gallery) return;

        const projects = Array.from(
            gallery.querySelectorAll(".work-image")
        );


        // MÓVIL: DEJAR QUE EL CSS CONTROLE LA GALERÍA

        if (mobileLayout) {

            gallery.style.removeProperty("display");
            gallery.style.removeProperty("grid-template-columns");
            gallery.style.removeProperty("grid-auto-rows");
            gallery.style.removeProperty("gap");
            gallery.style.removeProperty("height");
            gallery.style.removeProperty("min-height");

            projects.forEach(project => {

                project.style.removeProperty("grid-column");
                project.style.removeProperty("grid-row");
                project.style.removeProperty("margin");
                project.style.removeProperty("align-self");

            });

            return;

        }


        // ESCRITORIO: COMPOSICIÓN ALEATORIA

        const columns = 12;
        const rowHeight = 45;
        const gap = 10;


        // Configuración de la cuadrícula

        gallery.style.display = "grid";

        gallery.style.gridTemplateColumns =
            `repeat(${columns}, minmax(0, 1fr))`;

        gallery.style.gridAutoRows = `${rowHeight}px`;

        gallery.style.gap = `${gap}px`;

        gallery.style.height = "auto";
        gallery.style.minHeight = "0";


        // Distribuciones posibles

        const layouts = [
            [6, 6],
            [4, 4, 4],
            [8, 4],
            [4, 8],
            [6, 3, 3],
            [3, 6, 3],
            [3, 3, 6],
            [5, 7],
            [7, 5]
        ];


        // Mezclar las imágenes

        const shuffled = [...projects].sort(
            () => Math.random() - 0.5
        );

        let currentRow = 1;
        let index = 0;


        while (index < shuffled.length) {

            const remaining = shuffled.length - index;

            const possibleLayouts = layouts.filter(layout =>
                layout.length <= remaining
            );

            const pattern = possibleLayouts.length
                ? possibleLayouts[
                    Math.floor(Math.random() * possibleLayouts.length)
                ]
                : [12];


            // Altura común para las imágenes de cada fila

            const rowHeightModules = [4, 5, 6, 7][
                Math.floor(Math.random() * 4)
            ];

            let currentColumn = 1;


            pattern.forEach(width => {

                if (index >= shuffled.length) return;

                const project = shuffled[index];

                project.style.gridColumn =
                    `${currentColumn} / span ${width}`;

                project.style.gridRow =
                    `${currentRow} / span ${rowHeightModules}`;

                project.style.margin = "0";
                project.style.alignSelf = "stretch";

                currentColumn += width;
                index++;

            });


            // Avanzar exactamente las filas ocupadas

            currentRow += rowHeightModules;

        }


        // Calcular la última fila ocupada

        const lastRow = Math.max(
            ...shuffled.map(project => {

                const [start, end] =
                    project.style.gridRow.split(" / ");

                return Number(start) +
                    Number(end.replace("span ", "")) - 1;

            }),
            1
        );


        // Altura exacta, incluyendo los espacios entre filas

        gallery.style.height =
            `${lastRow * rowHeight + (lastRow - 1) * gap}px`;

    });

}



// ========================================
// EJECUTAR Y ACTUALIZAR LA GALERÍA
// ========================================

if (document.querySelector(".work-section")) {

    randomizeGalleryComposition();

    // Reorganizar al cambiar entre móvil y escritorio

    const mobileQuery = window.matchMedia("(max-width: 700px)");

    mobileQuery.addEventListener(
        "change",
        randomizeGalleryComposition
    );

}
