
/* =========================================
   ECORIDE - JAVASCRIPT
   Shared Website Functionality
========================================= */


/* 1. WEBSITE INITIALIZATION */

document.addEventListener("DOMContentLoaded", function () {

    console.log("EcoRide website loaded successfully!");

    setActiveNavigation();

    initializeScrollAnimations();

    initializeBackToTop();

    updateCopyrightYear();

});


/* 2. ACTIVE NAVIGATION */

function setActiveNavigation() {

    const currentPage = window.location.pathname
        .split("/")
        .pop() || "index.html";

    const navLinks = document.querySelectorAll(".nav-links a");

    navLinks.forEach(function (link) {

        const linkPage = link.getAttribute("href");

        link.classList.remove("active");

        if (linkPage === currentPage) {
            link.classList.add("active");
        }

    });

}


/* 3. SCROLL ANIMATIONS */

function initializeScrollAnimations() {

    const elements = document.querySelectorAll(
        ".feature-card, .section-heading, .cta-section, .hero-image"
    );

    elements.forEach(function (element) {
        element.classList.add("reveal");
    });

    if (!("IntersectionObserver" in window)) {
        elements.forEach(function (element) {
            element.classList.add("visible");
        });
        return;
    }

    const observer = new IntersectionObserver(

        function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {

                    entry.target.classList.add("visible");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.15
        }

    );

    elements.forEach(function (element) {
        observer.observe(element);
    });

}


/* 4. BACK TO TOP BUTTON */

function initializeBackToTop() {

    const button = document.createElement("button");

    button.innerHTML = "↑";

    button.id = "backToTop";

    button.setAttribute("aria-label", "Back to top");

    document.body.appendChild(button);

    button.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

    window.addEventListener("scroll", function () {

        if (window.scrollY > 400) {
            button.classList.add("show");
        } else {
            button.classList.remove("show");
        }

    });

}


/* 5. UPDATE COPYRIGHT YEAR */

function updateCopyrightYear() {

    const copyright = document.querySelector(".copyright p");

    if (copyright) {

        copyright.textContent =
            "© " + new Date().getFullYear() +
            " EcoRide. All Rights Reserved.";

    }

}


/* 6. EMAIL VALIDATION HELPER */

function validateEmail(email) {

    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    return emailPattern.test(email);

}


/* 7. RENTAL PRICE CALCULATOR HELPER */

function calculateRentalCost(minutes, ratePer10Minutes) {

    if (
        !Number.isFinite(minutes) ||
        !Number.isFinite(ratePer10Minutes) ||
        minutes <= 0 ||
        ratePer10Minutes < 0
    ) {
        return 0;
    }

    const rentalUnits = Math.ceil(minutes / 10);

    return rentalUnits * ratePer10Minutes;

}


/* 8. WEBSITE MESSAGE SYSTEM */

function showEcoRideMessage(message, type = "success") {

    let notification = document.getElementById("ecoNotification");

    if (!notification) {

        notification = document.createElement("div");

        notification.id = "ecoNotification";

        document.body.appendChild(notification);

    }

    notification.textContent = message;

    notification.className = "eco-notification " + type;

    notification.classList.add("show");

    clearTimeout(window.ecoNotificationTimer);

    window.ecoNotificationTimer = setTimeout(function () {

        notification.classList.remove("show");

    }, 3000);

}


/* 9. MAKE HELPERS AVAILABLE TO OTHER PAGES */

window.EcoRide = {

    validateEmail: validateEmail,

    calculateRentalCost: calculateRentalCost,

    showMessage: showEcoRideMessage

};


/* =========================================
   SCOOTER SEARCH AND FILTER
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const searchInput = document.getElementById("scooterSearch");

    const categoryFilter = document.getElementById("scooterFilter");

    const scooterCards = document.querySelectorAll(".scooter-card");

    const noResults = document.getElementById("noScooters");

    function filterScooters() {

        if (!searchInput || !categoryFilter) {
            return;
        }

        const searchText = searchInput.value.toLowerCase();

        const selectedCategory = categoryFilter.value;

        let visibleCount = 0;

        scooterCards.forEach(function (card) {

            const scooterName = card.textContent.toLowerCase();

            const scooterCategory = card.dataset.category;

            const matchesSearch = scooterName.includes(searchText);

            const matchesCategory =
                selectedCategory === "all" ||
                scooterCategory === selectedCategory;

            if (matchesSearch && matchesCategory) {

                card.style.display = "block";

                visibleCount++;

            } else {

                card.style.display = "none";

            }

        });

        if (noResults) {
            noResults.hidden = visibleCount !== 0;
        }

    }

    if (searchInput && categoryFilter) {

        searchInput.addEventListener("input", filterScooters);

        categoryFilter.addEventListener("change", filterScooters);

    }

});


/* =========================================
   PRICING CALCULATOR
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const minutesInput = document.getElementById("rideMinutes");

    const calculateButton = document.getElementById("calculatePrice");

    const totalPrice = document.getElementById("totalPrice");

    const totalDuration = document.getElementById("totalDuration");

    if (!minutesInput || !calculateButton) {
        return;
    }

    calculateButton.addEventListener("click", function () {

        const minutes = Number(minutesInput.value);

        if (
            !Number.isInteger(minutes) ||
            minutes < 1 ||
            minutes > 480
        ) {

            totalPrice.textContent = "Rs. 0";

            totalDuration.textContent =
                "Please enter a whole number between 1 and 480.";

            return;

        }

        const cost = window.EcoRide.calculateRentalCost(minutes, 50);

        totalPrice.textContent = "Rs. " + cost;

        totalDuration.textContent =
            minutes + " minutes of riding | " +
            Math.ceil(minutes / 10) + " rental intervals";

    });

});


// BOOKING PAGE FUNCTIONALITY

document.addEventListener("DOMContentLoaded", function () {

    const bookingForm = document.getElementById("bookingForm");
    const durationInput = document.getElementById("rideDuration");
    const priceOutput = document.getElementById("bookingPrice");
    const priceNote = document.getElementById("bookingPriceNote");
    const bookingMessage = document.getElementById("bookingMessage");

    if (!bookingForm) return;

    // Calculate price automatically
    durationInput.addEventListener("input", function () {

        const minutes = Number(durationInput.value);

        if (!Number.isInteger(minutes) || minutes < 1 || minutes > 480) {
            priceOutput.textContent = "Rs. 0";
            priceNote.textContent = "Enter between 1 and 480 minutes.";
            return;
        }

        const price = window.EcoRide.calculateRentalCost(minutes, 50);

        priceOutput.textContent = "Rs. " + price;
        priceNote.textContent =
            minutes + " minutes | " +
            Math.ceil(minutes / 10) + " rental intervals";
    });

    // Handle booking form submission
    bookingForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("customerName").value.trim();
        const email = document.getElementById("studentEmail").value.trim();
        const studentId = document.getElementById("studentId").value.trim();
        const scooter = document.getElementById("scooterType").value;
        const location = document.getElementById("pickupLocation").value;
        const minutes = Number(durationInput.value);

        if (!name || !email || !studentId || !scooter || !location) {
            bookingMessage.textContent = "Please complete all fields.";
            return;
        }

        if (!window.EcoRide.validateEmail(email)) {
            bookingMessage.textContent = "Please enter a valid email address.";
            return;
        }

        if (!Number.isInteger(minutes) || minutes < 1 || minutes > 480) {
            bookingMessage.textContent =
                "Please enter a duration between 1 and 480 minutes.";
            return;
        }

        const price = window.EcoRide.calculateRentalCost(minutes, 50);

        bookingMessage.textContent =
            "Booking request prepared for " + name +
            ". Scooter: " + scooter +
            ". Pickup: " + location +
            ". Duration: " + minutes +
            " minutes. Estimated price: Rs. " + price +
            ". This is a demo request; no real booking has been submitted.";

        bookingMessage.style.color = "#7ee6a3";
    });

});


// CONTACT FORM

document.addEventListener("DOMContentLoaded", function () {

    const contactForm = document.getElementById("contactForm");

    if (!contactForm) return;

    contactForm.addEventListener("submit", function (event) {
        event.preventDefault();

        const name = document.getElementById("contactName").value.trim();
        const email = document.getElementById("contactEmail").value.trim();
        const subject = document.getElementById("contactSubject").value.trim();
        const message = document.getElementById("contactMessage").value.trim();

        const status = document.getElementById("contactStatus");

        if (!name || !email || !subject || !message) {
            status.textContent = "Please fill in all fields.";
            status.style.color = "#ff7777";
            return;
        }

        if (!window.EcoRide.validateEmail(email)) {
            status.textContent = "Please enter a valid email address.";
            status.style.color = "#ff7777";
            return;
        }

        status.textContent =
            "Thank you, " + name +
            "! Your message has been prepared successfully. This is a demo form, so it has not actually been sent.";

        status.style.color = "#7ee6a3";
    });

});
