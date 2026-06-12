// HJ MEDIA - PREMIUM CLASSY ANIMATIONS & LOGIC
// Powered by GSAP, ScrollTrigger & Lenis

document.addEventListener("DOMContentLoaded", () => {
  
  // 1. LENIS SMOOTH SCROLL INITIALIZATION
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

  // Link Lenis to GSAP ScrollTrigger
  lenis.on('scroll', ScrollTrigger.update);
  
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);

  // 2. HEADER SCROLL EFFECT
  const header = document.querySelector("header");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      header.classList.add("shrink");
    } else {
      header.classList.remove("shrink");
    }
  });

  // 3. CUSTOM CURSOR
  const cursor = document.querySelector(".custom-cursor");
  const follower = document.querySelector(".custom-cursor-follower");
  const cursorText = document.querySelector(".cursor-text");

  let posX = 0, posY = 0;
  let mouseX = 0, mouseY = 0;

  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Quick anchor for inner cursor dot
    gsap.to(cursor, { duration: 0.1, x: mouseX, y: mouseY });
  });

  // Smooth lag follower loop
  gsap.ticker.add(() => {
    posX += (mouseX - posX) * 0.15;
    posY += (mouseY - posY) * 0.15;
    gsap.set(follower, { x: posX, y: posY });
  });

  // Expand cursor on hover links & buttons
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

  // Hide cursor on leaving window boundaries
  document.addEventListener("mouseleave", () => {
    gsap.to([cursor, follower], { opacity: 0 });
  });
  document.addEventListener("mouseenter", () => {
    gsap.to([cursor, follower], { opacity: 1 });
  });

  // 4. MAGNETIC ELEMENTS
  const magnetics = document.querySelectorAll(".magnetic");
  magnetics.forEach((el) => {
    el.addEventListener("mousemove", (e) => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      
      gsap.to(el, {
        x: x * 0.35,
        y: y * 0.35,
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

  // 5. SPOTLIGHT GLOW CARDS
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

  // 6. PROCESS TIMELINE SCRUBBER
  const timelineProgress = document.querySelector(".timeline-progress");
  if (timelineProgress) {
    gsap.to(timelineProgress, {
      scrollTrigger: {
        trigger: ".timeline",
        start: "top 30%",
        end: "bottom 60%",
        scrub: true
      },
      height: "100%",
      ease: "none"
    });
  }

  // 7. STATISTICS COUNT-UP ANIMATION
  const statNumbers = document.querySelectorAll(".stat-number");
  statNumbers.forEach((stat) => {
    const target = parseInt(stat.getAttribute("data-target"));
    const isMillion = stat.getAttribute("data-million") === "true";
    const plus = stat.getAttribute("data-plus") === "true";

    gsap.fromTo(stat, 
      { textContent: 0 }, 
      {
        textContent: target,
        duration: 2.5,
        ease: "power3.out",
        scrollTrigger: {
          trigger: stat,
          start: "top 90%",
          toggleActions: "play none none none"
        },
        snap: { textContent: 1 },
        onUpdate: function () {
          let val = Math.floor(stat.textContent);
          stat.textContent = val + (isMillion ? "M" : "") + (plus ? "+" : "");
        }
      }
    );
  });

  // 8. FAQ ACCORDION TRANSITIONS
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");
    
    question.addEventListener("click", () => {
      const isActive = item.classList.contains("active");

      // Close all accordions first
      faqItems.forEach((otherItem) => {
        otherItem.classList.remove("active");
        otherItem.querySelector(".faq-answer").style.maxHeight = null;
      });

      // Toggle active clicked accordion
      if (!isActive) {
        item.classList.add("active");
        answer.style.maxHeight = answer.scrollHeight + "px";
      }
    });
  });

  // 9. VIDEO MODAL THEATER LOGIC
  const modal = document.getElementById("modalTheater");
  const modalVideo = document.getElementById("modalVideo");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalMetaClient = document.getElementById("modalMetaClient");
  const modalMetaScope = document.getElementById("modalMetaScope");
  const modalMetaDuration = document.getElementById("modalMetaDuration");
  const modalClose = document.getElementById("modalClose");

  if (modal) {
    const projectCards = document.querySelectorAll(".project-card");
    projectCards.forEach((card) => {
      card.addEventListener("click", () => {
        const videoSrc = card.getAttribute("data-video");
        const title = card.getAttribute("data-title");
        const desc = card.getAttribute("data-desc");
        const client = card.getAttribute("data-client");
        const scope = card.getAttribute("data-scope");
        const duration = card.getAttribute("data-duration");

        modalVideo.src = videoSrc;
        modalTitle.textContent = title;
        modalDesc.textContent = desc;
        modalMetaClient.textContent = client;
        modalMetaScope.textContent = scope;
        modalMetaDuration.textContent = duration;

        modal.classList.add("active");
        modalVideo.play();
        
        // Stop scroll interactions under video
        lenis.stop();
      });
    });

    const closeModal = () => {
      modal.classList.remove("active");
      modalVideo.pause();
      modalVideo.src = "";
      
      // Resume scroll animations
      lenis.start();
    };

    modalClose.addEventListener("click", closeModal);
    modal.addEventListener("click", (e) => {
      if (e.target === modal) {
        closeModal();
      }
    });
  }

  // 10. GSAP ENTRANCE FADES ON SCROLL
  const reveals = document.querySelectorAll(".reveal-fade");
  reveals.forEach((element) => {
    // Skip about section items to let them stagger individually
    if (element.closest('.about-section')) return;

    gsap.fromTo(element, 
      { opacity: 0, y: 50 }, 
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: element,
          start: "top 85%"
        }
      }
    );
  });

  // Specific Staggered Entrance for the About Section
  const aboutImg = document.querySelector('.about-img-wrapper');
  if (aboutImg) {
    gsap.fromTo(aboutImg,
      { opacity: 0, scale: 0.96, x: -40 },
      {
        opacity: 1,
        scale: 1,
        x: 0,
        duration: 1.4,
        ease: "power4.out",
        scrollTrigger: {
          trigger: ".about-section",
          start: "top 75%"
        }
      }
    );

    gsap.fromTo(".about-info > *",
      { opacity: 0, y: 35 },
      {
        opacity: 1,
        y: 0,
        duration: 1.2,
        stagger: 0.15,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".about-section",
          start: "top 75%"
        }
      }
    );
  }

  // 11. 3D INTERACTIVE TILT FOR ABOUT IMAGE CARD
  const tiltContainer = document.querySelector('.about-img-wrapper');
  if (tiltContainer) {
    const tiltImg = tiltContainer.querySelector('img');
    tiltContainer.addEventListener('mousemove', (e) => {
      const rect = tiltContainer.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = (centerY - y) / 18;
      const rotateY = (x - centerX) / 18;
      
      gsap.to(tiltContainer, {
        rotateX: rotateX,
        rotateY: rotateY,
        transformPerspective: 1000,
        duration: 0.3,
        ease: 'power2.out'
      });
      
      gsap.to(tiltImg, {
        scale: 1.04,
        x: rotateY * 0.4,
        y: -rotateX * 0.4,
        duration: 0.3
      });
    });
    
    tiltContainer.addEventListener('mouseleave', () => {
      gsap.to(tiltContainer, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.6,
        ease: 'power2.out'
      });
      gsap.to(tiltImg, {
        scale: 1,
        x: 0,
        y: 0,
        duration: 0.6
      });
    });
  }
  
  // Hero reveal fade animation
  gsap.fromTo(".hero-reveal", 
    { opacity: 0, y: 30 },
    {
      opacity: 1,
      y: 0,
      duration: 1.5,
      ease: "power4.out",
      stagger: 0.2
    }
  );
  // Luxury Heading Typing Animation

const luxuryTitles = document.querySelectorAll(".luxury-heading span");

luxuryTitles.forEach((title) => {

    const text = title.textContent;

    title.textContent = "";

    let i = 0;

    function typeText() {

        if(i < text.length){

            title.textContent += text.charAt(i);

            i++;

            setTimeout(typeText, 70);

        }

    }

    ScrollTrigger.create({

        trigger:title,

        start:"top 85%",

        once:true,

        onEnter:typeText

    });

});
  
});