// ==============================
// Mobile Navigation Menu
// ==============================

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

if (menuBtn) {
    menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("show");
    });
}

// ==============================
// Scroll To Top Button
// ==============================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {
        topBtn.style.display = "block";
    } else {
        topBtn.style.display = "none";
    }

});

if (topBtn) {

    topBtn.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}
// ==========================
// Room Filter
// ==========================

const filterButtons = document.querySelectorAll(".filter-btn");
const rooms = document.querySelectorAll(".room-card");

filterButtons.forEach(button => {

button.addEventListener("click", () => {

const filter = button.dataset.filter;

rooms.forEach(room => {

if(filter === "all"){

room.style.display = "block";

}

else if(room.classList.contains(filter)){

room.style.display = "block";

}

else{

room.style.display = "none";

}

});

});

});
// ==============================
// Booking Form Validation
// ==============================

const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {

    bookingForm.addEventListener("submit", function (e) {

        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const checkin = document.getElementById("checkin").value;
        const checkout = document.getElementById("checkout").value;

        if (
            name === "" ||
            email === "" ||
            phone === "" ||
            checkin === "" ||
            checkout === ""
        ) {
            alert("Please fill all required fields.");
            return;
        }

        const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

        if (!emailPattern.test(email)) {
            alert("Please enter a valid email.");
            return;
        }

        if (!/^[0-9]{10}$/.test(phone)) {
            alert("Phone number must contain exactly 10 digits.");
            return;
        }

        if (new Date(checkout) <= new Date(checkin)) {
            alert("Check-out date must be after check-in date.");
            return;
        }

        alert("Booking Successful! Thank you for choosing SAM's Hotel Booking.");

        bookingForm.reset();

    });

}

// ==============================
// FAQ Accordion
// ==============================

const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach(question => {

    question.addEventListener("click", () => {

        question.classList.toggle("active");

        const answer = question.nextElementSibling;

        if (answer.style.maxHeight) {
            answer.style.maxHeight = null;
        } else {
            answer.style.maxHeight = answer.scrollHeight + "px";
        }

    });

});

// ==============================
// Highlight Active Navigation Link
// ==============================

const currentPage = window.location.pathname.split("/").pop();

const links = document.querySelectorAll(".nav-links a");

links.forEach(link => {

    if (link.getAttribute("href") === currentPage) {

        link.classList.add("active");

    }

});

// ==============================
// Smooth Fade-In Animation
// ==============================

const revealElements = document.querySelectorAll("section");

window.addEventListener("scroll", reveal);

function reveal() {

    revealElements.forEach(section => {

        const windowHeight = window.innerHeight;
        const sectionTop = section.getBoundingClientRect().top;

        if (sectionTop < windowHeight - 100) {

            section.style.opacity = "1";
            section.style.transform = "translateY(0)";

        }

    });

}

reveal();