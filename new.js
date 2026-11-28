
const exploreBtn = document.getElementById("exploreBtn");

exploreBtn.addEventListener("click", () => {
    document.getElementById("about").scrollIntoView({
        behavior: "smooth"
    });
});

// Interactive 3D scene movement
const scene = document.querySelector(".scene");
const planet = document.querySelector(".planet");

document.addEventListener("mousemove", (event) => {
    if (window.innerWidth < 900) return;

    const x = (event.clientX / window.innerWidth - 0.5);
    const y = (event.clientY / window.innerHeight - 0.5);

    scene.style.transform =
        `translateY(-50%) rotateY(${x * 12}deg) rotateX(${-y * 12}deg)`;

    planet.style.boxShadow =
        `${-x * 30}px ${-y * 30}px 80px #655de955, inset -20px -20px 40px #08090b`;
});

// Reveal sections when scrolling
const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
        }
    });
}, {
    threshold: 0.12
});

sections.forEach(section => observer.observe(section));
