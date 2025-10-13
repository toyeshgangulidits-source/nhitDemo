// document.addEventListener('DOMContentLoaded', function () {
//     const items = document.querySelectorAll('.fade-in');
//     const observerOptions = {
//         root: null,
//         rootMargin: '0px',
//         threshold: 0.2
//     };

//     const observer = new IntersectionObserver(function (entries, observer) {
//         entries.forEach(entry => {
//             if (entry.isIntersecting) {
//                 entry.target.classList.add('visible');
//                 observer.unobserve(entry.target);
//             }
//         });
//     }, observerOptions);

//     items.forEach(item => {
//         observer.observe(item);
//     });
// });

// document.addEventListener('DOMContentLoaded', function () {
//     const items = document.querySelectorAll('.fade-in');
//     const observer = new IntersectionObserver(entries => {
//         entries.forEach(entry => {
//             if (entry.isIntersecting) {
//                 entry.target.classList.add('visible');
//                 observer.unobserve(entry.target);
//             }
//         });
//     }, { threshold: 0.2 });

//     items.forEach(item => observer.observe(item));
// });

// document.addEventListener("DOMContentLoaded", () => {
//     const items = document.querySelectorAll(".roadmap-item");

//     const observer = new IntersectionObserver((entries) => {
//         entries.forEach((entry) => {
//             if (entry.isIntersecting) {
//                 entry.target.classList.add("visible");
//                 observer.unobserve(entry.target);
//             }
//         });
//     }, { root: document.querySelector(".roadmap-container"), threshold: 0.3 });

//     items.forEach(item => observer.observe(item));
// });

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


// timeline-journey

document.querySelectorAll('.navbar .dropdown').forEach(function (dropdown) {
    dropdown.addEventListener('mouseenter', function () {
        const menu = dropdown.querySelector('.dropdown-menu');
        const bsDropdown = bootstrap.Dropdown.getOrCreateInstance(dropdown.querySelector('[data-bs-toggle="dropdown"]'));
        bsDropdown.show();
    });
    dropdown.addEventListener('mouseleave', function () {
        const bsDropdown = bootstrap.Dropdown.getOrCreateInstance(dropdown.querySelector('[data-bs-toggle="dropdown"]'));
        bsDropdown.hide();
    });
});
