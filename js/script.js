/**
 * Bistro Bliss Restaurant - Main JavaScript File
 * Author: Your Name
 * Version: 1.0
 */

document.addEventListener('DOMContentLoaded', function() {
    // Initialize Bootstrap tooltips
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    var tooltipList = tooltipTriggerList.map(function (tooltipTriggerEl) {
        return new bootstrap.Tooltip(tooltipTriggerEl);
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Booking form validation and submission
    const bookingForm = document.getElementById('bookingForm');
    if (bookingForm) {
        bookingForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Basic form validation
            let isValid = true;
            const requiredFields = bookingForm.querySelectorAll('[required]');
            
            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    isValid = false;
                    field.classList.add('is-invalid');
                } else {
                    field.classList.remove('is-invalid');
                }
            });
            
            if (isValid) {
                // Show success message (in a real application, you would submit to server)
                const formData = new FormData(bookingForm);
                const bookingData = Object.fromEntries(formData.entries());
                
                // Create success alert
                const successAlert = document.createElement('div');
                successAlert.className = 'alert alert-success mt-3';
                successAlert.role = 'alert';
                successAlert.innerHTML = `
                    <h4 class="alert-heading">Reservation Received!</h4>
                    <p>Thank you for your reservation request. We have received your booking for ${bookingData.guests} guest(s) on ${bookingData.date} at ${bookingData.time}.</p>
                    <p>We will send a confirmation to ${bookingData.email} shortly.</p>
                `;
                
                // Clear form and show success message
                bookingForm.reset();
                bookingForm.parentNode.appendChild(successAlert);
                
                // Remove alert after 5 seconds
                setTimeout(() => {
                    successAlert.remove();
                }, 5000);
            }
        });
    }

    // Contact form validation and submission
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Basic form validation
            let isValid = true;
            const requiredFields = contactForm.querySelectorAll('[required]');
            
            requiredFields.forEach(field => {
                if (!field.value.trim()) {
                    isValid = false;
                    field.classList.add('is-invalid');
                } else {
                    field.classList.remove('is-invalid');
                }
            });
            
            if (isValid) {
                // Show success message (in a real application, you would submit to server)
                const formData = new FormData(contactForm);
                const contactData = Object.fromEntries(formData.entries());
                
                // Create success alert
                const successAlert = document.createElement('div');
                successAlert.className = 'alert alert-success mt-3';
                successAlert.role = 'alert';
                successAlert.innerHTML = `
                    <h4 class="alert-heading">Message Sent!</h4>
                    <p>Thank you for contacting us, ${contactData.name}. We have received your message and will respond to ${contactData.email} as soon as possible.</p>
                `;
                
                // Clear form and show success message
                contactForm.reset();
                contactForm.parentNode.appendChild(successAlert);
                
                // Remove alert after 5 seconds
                setTimeout(() => {
                    successAlert.remove();
                }, 5000);
            }
        });
    }

    // Menu filter animation
    const menuFilters = document.querySelectorAll('.menu-filter .nav-link');
    if (menuFilters.length > 0) {
        menuFilters.forEach(filter => {
            filter.addEventListener('click', function() {
                // Add a slight animation to menu items when changing categories
                const menuItems = document.querySelectorAll('.menu-item-card');
                menuItems.forEach(item => {
                    item.style.opacity = '0';
                    setTimeout(() => {
                        item.style.opacity = '1';
                    }, 300);
                });
            });
        });
    }

    // Navbar scroll effect
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }
    });

    // Initialize current year in footer copyright
    const yearElement = document.querySelector('.current-year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // Reveal on scroll
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1
    });

    revealElements.forEach(element => {
        revealObserver.observe(element);
    });
});