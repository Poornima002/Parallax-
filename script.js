document.addEventListener("scroll", function () {
    let scrollPosition = window.scrollY;
    document.querySelectorAll(".parallax").forEach((section, index) => {
        let speed = 0.4 + index * 0.15; 
        section.style.backgroundPositionY = -(scrollPosition * speed) + "px";
    });
});
