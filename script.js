const galleryItems =
    document.querySelectorAll(".gallery-item");

const filterButtons =
    document.querySelectorAll(".filter-btn");

const lightbox =
    document.getElementById("lightbox");

const lightboxImage =
    document.getElementById("lightboxImage");

const lightboxTitle =
    document.getElementById("lightboxTitle");

const lightboxCategory =
    document.getElementById("lightboxCategory");

const closeBtn =
    document.getElementById("closeBtn");

const prevBtn =
    document.getElementById("prevBtn");

const nextBtn =
    document.getElementById("nextBtn");


let currentIndex = 0;


/* Store gallery data */

const images = Array.from(galleryItems).map(item => {

    return {
        src: item.querySelector("img").src,

        title:
            item.querySelector(".overlay h3").textContent,

        category:
            item.dataset.category
    };

});


/* Open Lightbox */

galleryItems.forEach((item, index) => {

    item.addEventListener("click", () => {

        currentIndex = index;

        showImage(currentIndex);

        lightbox.classList.add("active");

        document.body.style.overflow = "hidden";

    });

});


/* Display Image */

function showImage(index) {

    const image = images[index];

    lightboxImage.src = image.src;

    lightboxTitle.textContent = image.title;

    lightboxCategory.textContent =
        image.category.toUpperCase();

}


/* Close Lightbox */

function closeLightbox() {

    lightbox.classList.remove("active");

    document.body.style.overflow = "auto";

}

closeBtn.addEventListener(
    "click",
    closeLightbox
);


/* Next Image */

function nextImage() {

    currentIndex++;

    if (currentIndex >= images.length) {
        currentIndex = 0;
    }

    showImage(currentIndex);

}

nextBtn.addEventListener(
    "click",
    nextImage
);


/* Previous Image */

function previousImage() {

    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    }

    showImage(currentIndex);

}

prevBtn.addEventListener(
    "click",
    previousImage
);


/* Close when clicking outside image */

lightbox.addEventListener("click", (event) => {

    if (event.target === lightbox) {

        closeLightbox();

    }

});


/* Keyboard Controls */

document.addEventListener("keydown", (event) => {

    if (!lightbox.classList.contains("active")) {
        return;
    }

    if (event.key === "Escape") {

        closeLightbox();

    }

    if (event.key === "ArrowRight") {

        nextImage();

    }

    if (event.key === "ArrowLeft") {

        previousImage();

    }

});


/* Filtering */

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        /* Remove active class */

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");


        const filter =
            button.dataset.filter;


        galleryItems.forEach(item => {

            const category =
                item.dataset.category;

            if (
                filter === "all" ||
                category === filter
            ) {

                item.style.display = "block";

            } else {

                item.style.display = "none";

            }

        });

    });

});