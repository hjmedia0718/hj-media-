// HJ MEDIA - SOCIAL MEDIA MANAGEMENT LOGIC

document.addEventListener("DOMContentLoaded", () => {
  
  // Initialize Lenis Smooth Scroll
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    smoothTouch: false
  });

  window.lenisInstance = lenis;

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  lenis.on('scroll', ScrollTrigger.update);
  
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  // Custom Cursor
  const cursor = document.querySelector(".custom-cursor");
  const follower = document.querySelector(".custom-cursor-follower");
  const cursorText = document.querySelector(".cursor-text");

  let posX = 0, posY = 0;
  let mouseX = 0, mouseY = 0;

  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    gsap.to(cursor, { duration: 0.1, x: mouseX, y: mouseY });
  });

  gsap.ticker.add(() => {
    posX += (mouseX - posX) * 0.15;
    posY += (mouseY - posY) * 0.15;
    gsap.set(follower, { x: posX, y: posY });
  });

  // Cursor Hover Interaction
  const hoverables = document.querySelectorAll("[data-cursor]");
  hoverables.forEach((el) => {
    el.addEventListener("mouseenter", () => {
      const label = el.getAttribute("data-cursor");
      cursorText.textContent = label;
      cursor.classList.add("hovered");
      follower.classList.add("hovered");
    });
    el.addEventListener("mouseleave", () => {
      cursor.classList.remove("hovered");
      follower.classList.remove("hovered");
      cursorText.textContent = "";
    });
  });

  // Magnetic Elements
  const magnetics = document.querySelectorAll(".magnetic");
  magnetics.forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      gsap.to(el, {
        x: x * 0.3,
        y: y * 0.3,
        duration: 0.3,
        ease: "power2.out"
      });

      gsap.to(follower, {
        scale: 1.15,
        borderColor: "rgba(0, 240, 255, 0.7)",
        duration: 0.3
      });
    });

    el.addEventListener("mouseleave", () => {
      gsap.to(el, {
        x: 0,
        y: 0,
        duration: 0.6,
        ease: "elastic.out(1, 0.3)"
      });

      gsap.to(follower, {
        scale: 1,
        borderColor: "rgba(0, 240, 255, 0.3)",
        duration: 0.3
      });
    });
  });

  // Spotlight Cards
  const spotlightCards = document.querySelectorAll(".spotlight-card");
  spotlightCards.forEach((card) => {
    const glow = card.querySelector(".spotlight-glow");
    if (glow) {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        gsap.set(glow, { x: x, y: y });
      });
    }
  });

  // Stats Counters
  const statNumbers = document.querySelectorAll(".stat-number");
  statNumbers.forEach((stat) => {
    const target = parseInt(stat.getAttribute("data-target"));
    const isMillion = stat.getAttribute("data-million") === "true";
    const plus = stat.getAttribute("data-plus") === "true";

    gsap.fromTo(stat, 
      { textContent: 0 }, 
      {
        textContent: target,
        duration: 2,
        snap: { textContent: 1 },
        scrollTrigger: {
          trigger: stat,
          start: "top 90%",
          toggleActions: "play none none none"
        },
        onUpdate: function () {
          let val = Math.floor(stat.textContent);
          stat.textContent = val + (isMillion ? "M" : "") + (plus ? "+" : "");
        }
      }
    );
  });

  // Animation Reveals
  const reveals = document.querySelectorAll(".reveal-fade");
  reveals.forEach((element) => {
    gsap.fromTo(element, 
      { opacity: 0, y: 40 }, 
      {
        opacity: 1,
        y: 0,
        duration: 1,
        scrollTrigger: {
          trigger: element,
          start: "top 85%"
        }
      }
    );
  });

  // Hero Reveals
  gsap.fromTo(".hero-reveal", 
    { opacity: 0, y: 20 },
    {
      opacity: 1,
      y: 0,
      duration: 1.2,
      stagger: 0.15,
      ease: "power3.out"
    }
  );

});