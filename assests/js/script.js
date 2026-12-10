/*=========================================================
            DRIVEEASE WEBSITE
            MAIN JAVASCRIPT
            Developed By Sai Priya
=========================================================*/

"use strict";

/*=========================================================
                    DOM READY
=========================================================*/

document.addEventListener("DOMContentLoaded", () => {

    /* Common */
    initLoader();
    initNavbar();
    initProgressBar();
    initBackToTop();
    initSmoothScroll();
    initActiveNav();
    initRippleButtons();
    initLazyImages();
    initAOS();

    /* Pages */
    initHomePage();
    initAboutPage();
    initGalleryPage();
    initBookingPage();
    initServicesPage();
    initContactPage();

    /* Global */
    initNewsletter();

});


/*=========================================================
                    WINDOW LOAD
=========================================================*/

window.addEventListener("load", () => {

    const loader = document.querySelector(".loader-wrapper");

    if (!loader) return;

    loader.style.opacity = "0";
    loader.style.visibility = "hidden";
    loader.style.pointerEvents = "none";

    setTimeout(() => {

        loader.remove();

    }, 500);

});


/*=========================================================
                    LOADER
=========================================================*/

function initLoader() {

    const loader = document.querySelector(".loader-wrapper");

    if (!loader) return;

}


/*=========================================================
                    NAVBAR
=========================================================*/

function initNavbar() {

    const navbar = document.querySelector(".navbar");

    if (!navbar) return;

    let lastScroll = 0;

    window.addEventListener("scroll", () => {

        if (window.scrollY > 70) {

            navbar.classList.add("scrolled");

        } else {

            navbar.classList.remove("scrolled");

        }

        let currentScroll = window.pageYOffset;

        if (currentScroll > 150) {

            if (currentScroll > lastScroll) {

                navbar.style.transform = "translateY(-100%)";

            } else {

                navbar.style.transform = "translateY(0)";

            }

        } else {

            navbar.style.transform = "translateY(0)";

        }

        lastScroll = currentScroll;

    });

}


/*=========================================================
                SCROLL PROGRESS BAR
=========================================================*/

function initProgressBar() {

    const progressBar = document.querySelector(".progress-bar");

    if (!progressBar) return;

    window.addEventListener("scroll", () => {

        const scrollTop = document.documentElement.scrollTop;

        const scrollHeight =
            document.documentElement.scrollHeight -
            document.documentElement.clientHeight;

        const progress = (scrollTop / scrollHeight) * 100;

        progressBar.style.width = progress + "%";

    });

}


/*=========================================================
                BACK TO TOP
=========================================================*/

function initBackToTop() {

    const button = document.querySelector(".top-btn");

    if (!button) return;

    window.addEventListener("scroll", () => {

        if (window.scrollY > 500) {

            button.style.opacity = "1";
            button.style.visibility = "visible";

        } else {

            button.style.opacity = "0";
            button.style.visibility = "hidden";

        }

    });

    button.addEventListener("click", () => {

        window.scrollTo({

            top: 0,
            behavior: "smooth"

        });

    });

}


/*=========================================================
                SMOOTH SCROLL
=========================================================*/

function initSmoothScroll() {

    const links = document.querySelectorAll('a[href^="#"]');

    if (!links.length) return;

    links.forEach(link => {

        link.addEventListener("click", function (e) {

            const target =
                document.querySelector(this.getAttribute("href"));

            if (!target) return;

            e.preventDefault();

            target.scrollIntoView({

                behavior: "smooth"

            });

        });

    });

}


/*=========================================================
                ACTIVE NAVIGATION
=========================================================*/

function initActiveNav() {

    const sections = document.querySelectorAll("section[id]");
    const navLinks = document.querySelectorAll(".nav-link");

    if (!sections.length || !navLinks.length) return;

    window.addEventListener("scroll", () => {

        let current = "";

        sections.forEach(section => {

            const top = section.offsetTop - 120;
            const height = section.offsetHeight;

            if (window.scrollY >= top &&
                window.scrollY < top + height) {

                current = section.id;

            }

        });

        navLinks.forEach(link => {

            link.classList.remove("active");

            const href = link.getAttribute("href");

            if (href && href.includes(current)) {

                link.classList.add("active");

            }

        });

    });

}


/*=========================================================
                RIPPLE BUTTON
=========================================================*/

function initRippleButtons() {

    const buttons = document.querySelectorAll(

        ".primary-btn,.secondary-btn,.book-btn"

    );

    if (!buttons.length) return;

    buttons.forEach(button => {

        button.addEventListener("click", function (e) {

            const circle = document.createElement("span");

            const diameter = Math.max(

                this.clientWidth,
                this.clientHeight

            );

            const radius = diameter / 2;

            circle.style.width =
                circle.style.height =
                `${diameter}px`;

            circle.style.left =
                `${e.clientX - this.getBoundingClientRect().left - radius}px`;

            circle.style.top =
                `${e.clientY - this.getBoundingClientRect().top - radius}px`;

            circle.classList.add("ripple");

            const oldRipple = this.querySelector(".ripple");

            if (oldRipple) {

                oldRipple.remove();

            }

            this.appendChild(circle);

        });

    });

}


/*=========================================================
                LAZY IMAGES
=========================================================*/

function initLazyImages() {

    const images = document.querySelectorAll("img");

    if (!images.length) return;

    const observer = new IntersectionObserver(

        (entries, observer) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("img-loaded");

                    observer.unobserve(entry.target);

                }

            });

        },

        {

            threshold: 0.15

        }

    );

    images.forEach(image => {

        observer.observe(image);

    });

}


/*=========================================================
                    AOS
=========================================================*/

function initAOS() {

    if (typeof AOS === "undefined") return;

    AOS.init({

        duration: 1000,
        once: true,
        offset: 120,
        easing: "ease-in-out"

    });

}
/*=========================================================
                    HOME PAGE
=========================================================*/

/*=========================================================
                HERO PARALLAX
=========================================================*/

function initHeroParallax() {

    const heroImage = document.querySelector(".hero-image");

    if (!heroImage) return;

    window.addEventListener("scroll", () => {

        const scroll = window.scrollY;

        heroImage.style.transform =
            `translateY(${scroll * 0.08}px)`;

    });

}


/*=========================================================
                HERO FLOAT ANIMATION
=========================================================*/

function initHeroAnimation() {

    const image = document.querySelector(".hero-image img");

    if (!image) return;

    image.animate(

        [

            {
                transform: "translateY(0px)"
            },

            {
                transform: "translateY(-12px)"
            },

            {
                transform: "translateY(0px)"
            }

        ],

        {

            duration: 5000,
            iterations: Infinity

        }

    );

}


/*=========================================================
                HERO TILT
=========================================================*/

function initHeroTilt() {

    const hero = document.querySelector(".hero-image");

    if (!hero) return;

    hero.addEventListener("mousemove", (e) => {

        const rect = hero.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const rotateY =
            ((x / rect.width) - 0.5) * 10;

        const rotateX =
            ((rect.height / 2 - y) / rect.height) * 10;

        hero.style.transform =
            `perspective(1000px)
             rotateX(${rotateX}deg)
             rotateY(${rotateY}deg)`;

    });

    hero.addEventListener("mouseleave", () => {

        hero.style.transform =
            "perspective(1000px) rotateX(0) rotateY(0)";

    });

}


/*=========================================================
                COUNTERS
=========================================================*/

function initCounters() {

    const counters =
        document.querySelectorAll(".counter");

    if (!counters.length) return;

    const observer = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (!entry.isIntersecting) return;

                const counter = entry.target;

                const target =
                    Number(counter.dataset.target);

                let value = 0;

                const increment = target / 100;

                function update() {

                    value += increment;

                    if (value < target) {

                        counter.innerHTML =
                            Math.ceil(value);

                        requestAnimationFrame(update);

                    }

                    else {

                        counter.innerHTML = target;

                    }

                }

                update();

                observer.unobserve(counter);

            });

        },

        {

            threshold: 0.5

        }

    );

    counters.forEach(counter => {

        observer.observe(counter);

    });

}


/*=========================================================
                CARD REVEAL
=========================================================*/

function initCardReveal() {

    const cards = document.querySelectorAll(

        ".fleet-card,.feature-card,.testimonial-card,.process-card"

    );

    if (!cards.length) return;

    const observer = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show-card");

                }

            });

        },

        {

            threshold: 0.2

        }

    );

    cards.forEach(card => {

        observer.observe(card);

    });

}


/*=========================================================
                FEATURE ICONS
=========================================================*/

function initFeatureIcons() {

    const icons =
        document.querySelectorAll(".feature-icon");

    if (!icons.length) return;

    icons.forEach(icon => {

        icon.addEventListener("mouseenter", () => {

            icon.style.transform =
                "rotate(10deg) scale(1.08)";

        });

        icon.addEventListener("mouseleave", () => {

            icon.style.transform =
                "rotate(0deg) scale(1)";

        });

    });

}


/*=========================================================
                PROCESS CARDS
=========================================================*/

function initProcessCards() {

    const cards =
        document.querySelectorAll(".process-card");

    if (!cards.length) return;

    cards.forEach(card => {

        card.addEventListener("mouseenter", () => {

            const icon = card.querySelector("i");

            if (icon) {

                icon.style.transform =
                    "scale(1.15) rotate(6deg)";

            }

        });

        card.addEventListener("mouseleave", () => {

            const icon = card.querySelector("i");

            if (icon) {

                icon.style.transform =
                    "scale(1) rotate(0deg)";

            }

        });

    });

}


/*=========================================================
                HOME INITIALIZER
=========================================================*/

function initHomePage() {

    initHeroParallax();

    initHeroAnimation();

    initHeroTilt();

    initCounters();

    initCardReveal();

    initFeatureIcons();

    initProcessCards();

}


/*=========================================================
                    ABOUT PAGE
=========================================================*/

function initAboutPage() {

    /* Reserved for future animations */

}
/*=========================================================
                    GALLERY PAGE
=========================================================*/

/*=========================================================
                GALLERY FILTER
=========================================================*/

function initGalleryFilter() {

    const filterButtons = document.querySelectorAll(".filter-btn");
    const vehicleItems = document.querySelectorAll(".vehicle-item");

    if (!filterButtons.length || !vehicleItems.length) return;

    filterButtons.forEach(button => {

        button.addEventListener("click", () => {

            filterButtons.forEach(btn => btn.classList.remove("active"));
            button.classList.add("active");

            const filter = button.dataset.filter;

            vehicleItems.forEach(item => {

                if (filter === "all" || item.classList.contains(filter)) {

                    item.style.display = "block";

                    setTimeout(() => {

                        item.style.opacity = "1";
                        item.style.transform = "scale(1)";

                    }, 100);

                }

                else {

                    item.style.opacity = "0";
                    item.style.transform = "scale(.9)";

                    setTimeout(() => {

                        item.style.display = "none";

                    }, 250);

                }

            });

        });

    });

}


/*=========================================================
                VEHICLE CARD EFFECT
=========================================================*/

function initVehicleCards() {

    const cards = document.querySelectorAll(".vehicle-card");

    if (!cards.length) return;

    cards.forEach(card => {

        card.addEventListener("mouseenter", () => {

            card.style.transform = "translateY(-12px)";

        });

        card.addEventListener("mouseleave", () => {

            card.style.transform = "translateY(0)";

        });

    });

}


/*=========================================================
                VEHICLE IMAGE EFFECT
=========================================================*/

function initVehicleImage() {

    const images = document.querySelectorAll(".vehicle-image img");

    if (!images.length) return;

    images.forEach(image => {

        image.addEventListener("mouseenter", () => {

            image.style.transform = "scale(1.08)";

        });

        image.addEventListener("mouseleave", () => {

            image.style.transform = "scale(1)";

        });

    });

}


/*=========================================================
                PRICE BADGE EFFECT
=========================================================*/

function initPriceBadge() {

    const badges = document.querySelectorAll(".vehicle-price");

    if (!badges.length) return;

    badges.forEach(price => {

        price.addEventListener("mouseenter", () => {

            price.style.transform = "scale(1.08)";

        });

        price.addEventListener("mouseleave", () => {

            price.style.transform = "scale(1)";

        });

    });

}


/*=========================================================
                FEATURE CARDS
=========================================================*/

function initGalleryFeatures() {

    const features = document.querySelectorAll(".gallery-feature-card");

    if (!features.length) return;

    features.forEach(card => {

        card.addEventListener("mouseenter", () => {

            const icon = card.querySelector(".gallery-feature-icon");

            if (icon) {

                icon.style.transform = "rotate(10deg) scale(1.12)";

            }

        });

        card.addEventListener("mouseleave", () => {

            const icon = card.querySelector(".gallery-feature-icon");

            if (icon) {

                icon.style.transform = "rotate(0deg) scale(1)";

            }

        });

    });

}


/*=========================================================
                CTA EFFECT
=========================================================*/

function initGalleryCTA() {

    const cta = document.querySelector(".gallery-cta-box");

    if (!cta) return;

    cta.addEventListener("mouseenter", () => {

        cta.style.transform = "translateY(-10px)";

    });

    cta.addEventListener("mouseleave", () => {

        cta.style.transform = "translateY(0)";

    });

}


/*=========================================================
                VEHICLE REVEAL
=========================================================*/

function initVehicleReveal() {

    const cards = document.querySelectorAll(".vehicle-card");

    if (!cards.length) return;

    const observer = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show-card");

                    observer.unobserve(entry.target);

                }

            });

        },

        {

            threshold: 0.20

        }

    );

    cards.forEach(card => {

        observer.observe(card);

    });

}


/*=========================================================
                GALLERY INITIALIZER
=========================================================*/

function initGalleryPage() {

    initGalleryFilter();

    initVehicleCards();

    initVehicleImage();

    initPriceBadge();

    initGalleryFeatures();

    initGalleryCTA();

    initVehicleReveal();

}
/*=========================================================
                    BOOKING PAGE
=========================================================*/

/*=========================================================
                BOOKING FORM
=========================================================*/

function initBookingForm() {

    const form = document.querySelector(".booking-form");

    if (!form) return;

    const today = new Date().toISOString().split("T")[0];

    const pickup = document.querySelector("#pickup-date");
    const drop = document.querySelector("#drop-date");

    if (pickup) pickup.min = today;
    if (drop) drop.min = today;

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        const name = document.querySelector("#name");
        const phone = document.querySelector("#phone");
        const vehicle = document.querySelector("#vehicle");
        const pickupDate = document.querySelector("#pickup-date");
        const dropDate = document.querySelector("#drop-date");

        if (
            !name.value.trim() ||
            !phone.value.trim() ||
            !vehicle.value ||
            !pickupDate.value ||
            !dropDate.value
        ) {

            alert("Please fill all required fields.");
            return;

        }

        if (dropDate.value < pickupDate.value) {

            alert("Return date cannot be earlier than Pickup date.");
            return;

        }

        alert("Booking Submitted Successfully!");

        form.reset();

    });

}


/*=========================================================
                PHONE VALIDATION
=========================================================*/

function initPhoneValidation() {

    const phone = document.querySelector("#phone");

    if (!phone) return;

    phone.addEventListener("input", function () {

        this.value = this.value.replace(/\D/g, "");

        if (this.value.length > 10) {

            this.value = this.value.slice(0, 10);

        }

    });

}


/*=========================================================
                DATE VALIDATION
=========================================================*/

function initBookingDates() {

    const pickup = document.querySelector("#pickup-date");
    const drop = document.querySelector("#drop-date");

    if (!pickup || !drop) return;

    pickup.addEventListener("change", () => {

        drop.min = pickup.value;

        if (drop.value < pickup.value) {

            drop.value = "";

        }

    });

}


/*=========================================================
                VEHICLE SELECT
=========================================================*/

function initVehicleSelection() {

    const vehicle = document.querySelector("#vehicle");

    if (!vehicle) return;

    vehicle.addEventListener("change", () => {

        vehicle.style.borderColor = "var(--primary)";

    });

}


/*=========================================================
                INPUT FOCUS
=========================================================*/

function initBookingInputs() {

    const inputs = document.querySelectorAll(

        ".booking-form input, .booking-form select, .booking-form textarea"

    );

    if (!inputs.length) return;

    inputs.forEach(input => {

        input.addEventListener("focus", () => {

            input.parentElement.classList.add("focused");

        });

        input.addEventListener("blur", () => {

            input.parentElement.classList.remove("focused");

        });

    });

}


/*=========================================================
                BOOKING BUTTON
=========================================================*/

function initBookingButton() {

    const button = document.querySelector(".booking-form button");

    if (!button) return;

    button.addEventListener("mouseenter", () => {

        button.style.transform = "translateY(-4px)";

    });

    button.addEventListener("mouseleave", () => {

        button.style.transform = "translateY(0)";

    });

}


/*=========================================================
                BOOKING CARDS
=========================================================*/

function initBookingCards() {

    const cards = document.querySelectorAll(

        ".booking-card, .booking-info-card"

    );

    if (!cards.length) return;

    cards.forEach(card => {

        card.addEventListener("mouseenter", () => {

            card.style.transform = "translateY(-10px)";

        });

        card.addEventListener("mouseleave", () => {

            card.style.transform = "translateY(0)";

        });

    });

}


/*=========================================================
                BOOKING REVEAL
=========================================================*/

function initBookingReveal() {

    const cards = document.querySelectorAll(

        ".booking-card, .booking-info-card"

    );

    if (!cards.length) return;

    const observer = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show-card");

                    observer.unobserve(entry.target);

                }

            });

        },

        {

            threshold: 0.20

        }

    );

    cards.forEach(card => {

        observer.observe(card);

    });

}


/*=========================================================
                BOOKING INITIALIZER
=========================================================*/

function initBookingPage() {

    initBookingForm();

    initPhoneValidation();

    initBookingDates();

    initVehicleSelection();

    initBookingInputs();

    initBookingButton();

    initBookingCards();

    initBookingReveal();

}
/*=========================================================
                    BOOKING PAGE
=========================================================*/

/*=========================================================
                BOOKING FORM
=========================================================*/

function initBookingForm() {

    const form = document.querySelector(".booking-form");

    if (!form) return;

    const today = new Date().toISOString().split("T")[0];

    const pickup = document.querySelector("#pickup-date");
    const drop = document.querySelector("#drop-date");

    if (pickup) pickup.min = today;
    if (drop) drop.min = today;

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        const name = document.querySelector("#name");
        const phone = document.querySelector("#phone");
        const vehicle = document.querySelector("#vehicle");
        const pickupDate = document.querySelector("#pickup-date");
        const dropDate = document.querySelector("#drop-date");

        if (
            !name.value.trim() ||
            !phone.value.trim() ||
            !vehicle.value ||
            !pickupDate.value ||
            !dropDate.value
        ) {

            alert("Please fill all required fields.");
            return;

        }

        if (dropDate.value < pickupDate.value) {

            alert("Return date cannot be earlier than Pickup date.");
            return;

        }

        alert("Booking Submitted Successfully!");

        form.reset();

    });

}


/*=========================================================
                PHONE VALIDATION
=========================================================*/

function initPhoneValidation() {

    const phone = document.querySelector("#phone");

    if (!phone) return;

    phone.addEventListener("input", function () {

        this.value = this.value.replace(/\D/g, "");

        if (this.value.length > 10) {

            this.value = this.value.slice(0, 10);

        }

    });

}


/*=========================================================
                DATE VALIDATION
=========================================================*/

function initBookingDates() {

    const pickup = document.querySelector("#pickup-date");
    const drop = document.querySelector("#drop-date");

    if (!pickup || !drop) return;

    pickup.addEventListener("change", () => {

        drop.min = pickup.value;

        if (drop.value < pickup.value) {

            drop.value = "";

        }

    });

}


/*=========================================================
                VEHICLE SELECT
=========================================================*/

function initVehicleSelection() {

    const vehicle = document.querySelector("#vehicle");

    if (!vehicle) return;

    vehicle.addEventListener("change", () => {

        vehicle.style.borderColor = "var(--primary)";

    });

}


/*=========================================================
                INPUT FOCUS
=========================================================*/

function initBookingInputs() {

    const inputs = document.querySelectorAll(

        ".booking-form input, .booking-form select, .booking-form textarea"

    );

    if (!inputs.length) return;

    inputs.forEach(input => {

        input.addEventListener("focus", () => {

            input.parentElement.classList.add("focused");

        });

        input.addEventListener("blur", () => {

            input.parentElement.classList.remove("focused");

        });

    });

}


/*=========================================================
                BOOKING BUTTON
=========================================================*/

function initBookingButton() {

    const button = document.querySelector(".booking-form button");

    if (!button) return;

    button.addEventListener("mouseenter", () => {

        button.style.transform = "translateY(-4px)";

    });

    button.addEventListener("mouseleave", () => {

        button.style.transform = "translateY(0)";

    });

}


/*=========================================================
                BOOKING CARDS
=========================================================*/

function initBookingCards() {

    const cards = document.querySelectorAll(

        ".booking-card, .booking-info-card"

    );

    if (!cards.length) return;

    cards.forEach(card => {

        card.addEventListener("mouseenter", () => {

            card.style.transform = "translateY(-10px)";

        });

        card.addEventListener("mouseleave", () => {

            card.style.transform = "translateY(0)";

        });

    });

}


/*=========================================================
                BOOKING REVEAL
=========================================================*/

function initBookingReveal() {

    const cards = document.querySelectorAll(

        ".booking-card, .booking-info-card"

    );

    if (!cards.length) return;

    const observer = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show-card");

                    observer.unobserve(entry.target);

                }

            });

        },

        {

            threshold: 0.20

        }

    );

    cards.forEach(card => {

        observer.observe(card);

    });

}


/*=========================================================
                BOOKING INITIALIZER
=========================================================*/

function initBookingPage() {

    initBookingForm();

    initPhoneValidation();

    initBookingDates();

    initVehicleSelection();

    initBookingInputs();

    initBookingButton();

    initBookingCards();

    initBookingReveal();

}
const swiper = new Swiper(".valuesSwiper",{

    loop:true,

    speed:2500,

    autoplay:{
        delay:0,
        disableOnInteraction:false,
        pauseOnMouseEnter: true,
        
    },

    freeMode:true,

    freeModeMomentum:false,

    grabCursor:true,

    spaceBetween:30,

    breakpoints:{
        320:{
            slidesPerView:1
        },
        768:{
            slidesPerView:2
        },
        992:{
            slidesPerView:3
        },
        1200:{
            slidesPerView:4
        }
    }

});
const testimonialSwiper = new Swiper(".testimonialSwiper", {

    loop: true,

    speed: 1000,

    autoplay: {
        delay: 200,
        disableOnInteraction: false,
        pauseOnMouseEnter: true,
    },

    spaceBetween: 30,

    grabCursor: true,

    breakpoints: {
        0: {
            slidesPerView: 1
        },
        768: {
            slidesPerView: 2
        },
        992: {
            slidesPerView: 3
        }
    }

});