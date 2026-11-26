
const photos = [
    {
        title: "Cricket Stadium",
        url: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=1200&q=85"
    },
    {
        title: "Batsman in Action",
        url: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=1200&q=85"
    },
    {
        title: "Cricket Match",
        url: "https://images.unsplash.com/photo-1531415074968-036ba1b575da?auto=format&fit=crop&w=1200&q=85&sat=-30"
    },
    {
        title: "The Cricket Ground",
        url: "https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=1200&q=85"
    },
    {
        title: "Sports Action",
        url: "https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1200&q=85"
    },
    {
        title: "Game Day",
        url: "https://images.unsplash.com/photo-1521412644187-c49fa049e84d?auto=format&fit=crop&w=1200&q=85"
    }
];

const gallery = document.getElementById("gallery");
const modal = document.getElementById("modal");
const slideImage = document.getElementById("slideImage");
const slideTitle = document.getElementById("slideTitle");
const slideCounter = document.getElementById("slideCounter");
const autoBtn = document.getElementById("autoBtn");

let currentIndex = 0;
let autoPlayTimer = null;

// Create gallery cards
photos.forEach((photo, index) => {
    const item = document.createElement("div");
    item.className = "gallery-item";

    const img = document.createElement("img");
    img.src = photo.url;
    img.alt = photo.title;
    img.loading = "lazy";

    const caption = document.createElement("div");
    caption.className = "caption";
    caption.textContent = photo.title;

    item.append(img, caption);

    item.addEventListener("click", () => {
        currentIndex = index;
        openSlideshow();
    });

    gallery.appendChild(item);
});

// Display selected image
function showSlide(index) {
    currentIndex = (index + photos.length) % photos.length;

    slideImage.src = photos[currentIndex].url;
    slideImage.alt = photos[currentIndex].title;
    slideTitle.textContent = photos[currentIndex].title;
    slideCounter.textContent =
        `Image ${currentIndex + 1} of ${photos.length}`;
}

function openSlideshow() {
    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");
    showSlide(currentIndex);
    document.getElementById("closeBtn").focus();
}

function closeSlideshow() {
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");
    stopAutoPlay();
}

function nextSlide() {
    showSlide(currentIndex + 1);
}

function prevSlide() {
    showSlide(currentIndex - 1);
}

// Auto-play functions
function startAutoPlay() {
    if (autoPlayTimer !== null) return;

    autoBtn.textContent = "⏸ Pause slideshow";

    autoPlayTimer = setInterval(() => {
        nextSlide();
    }, 3000);
}

function stopAutoPlay() {
    clearInterval(autoPlayTimer);
    autoPlayTimer = null;
    autoBtn.textContent = "▶ Auto-play";
}

function toggleAutoPlay() {
    if (autoPlayTimer !== null) {
        stopAutoPlay();
    } else {
        startAutoPlay();
    }
}

// Button events
document.getElementById("nextBtn")
    .addEventListener("click", nextSlide);

document.getElementById("prevBtn")
    .addEventListener("click", prevSlide);

document.getElementById("closeBtn")
    .addEventListener("click", closeSlideshow);

autoBtn.addEventListener("click", toggleAutoPlay);

// Close when clicking the dark background
modal.addEventListener("click", (event) => {
    if (event.target === modal) {
        closeSlideshow();
    }
});

// Keyboard navigation
document.addEventListener("keydown", (event) => {
    if (!modal.classList.contains("active")) return;

    if (event.key === "ArrowRight") nextSlide();
    if (event.key === "ArrowLeft") prevSlide();
    if (event.key === "Escape") closeSlideshow();
});
