// ===== EMAIL.JS CONFIGURATION =====
// Initialize EmailJS with your public key
// Sign up at https://www.emailjs.com/ to get your keys
// Replace 'YOUR_PUBLIC_KEY' with your actual public key from EmailJS

// emailjs.init('YOUR_PUBLIC_KEY');

// ===== MOBILE NAVIGATION =====
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });

    // Close mobile menu when clicking on a link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navLinks.classList.remove('active');
        });
    });
}

// ===== SMOOTH SCROLLING =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===== QUOTE FORM CALCULATOR =====
const quoteForm = document.getElementById('quoteForm');
if (quoteForm) {
    const widthInput = document.getElementById('width');
    const heightInput = document.getElementById('height');
    const areaInput = document.getElementById('area');
    const quantityInput = document.getElementById('quantity');
    const estimateSummary = document.getElementById('estimateSummary');

    // Calculate area automatically
    function calculateArea() {
        const width = parseFloat(widthInput.value) || 0;
        const height = parseFloat(heightInput.value) || 0;
        const area = (width * height).toFixed(2);
        areaInput.value = area > 0 ? area : '';
        updateEstimate();
    }

    if (widthInput && heightInput) {
        widthInput.addEventListener('input', calculateArea);
        heightInput.addEventListener('input', calculateArea);
    }

    // Update estimate summary
    function updateEstimate() {
        const name = document.getElementById('quoteName').value;
        const services = Array.from(document.querySelectorAll('.service-checkbox:checked'))
            .map(cb => cb.value);
        const quantity = quantityInput.value || 0;
        const area = areaInput.value || 0;
        const color = document.getElementById('color').value;
        const projectType = document.getElementById('projectType').value;
        const timeline = document.getElementById('timeline').value;
        const budget = document.getElementById('budget').value;

        if (services.length === 0 && !quantity && !area) {
            estimateSummary.innerHTML = '<p>Fill in the form above to see your project summary</p>';
            return;
        }

        let summary = '<div style="line-height: 1.8;">';
        
        if (name) summary += `<p><strong>Client:</strong> ${name}</p>`;
        
        if (services.length > 0) {
            summary += `<p><strong>Services:</strong> ${services.join(', ')}</p>`;
        }
        
        if (quantity > 0) {
            summary += `<p><strong>Quantity:</strong> ${quantity} unit(s)</p>`;
        }
        
        if (area > 0) {
            summary += `<p><strong>Total Area:</strong> ${area} sq. meters</p>`;
        }
        
        if (color) {
            summary += `<p><strong>Color/Finish:</strong> ${color}</p>`;
        }
        
        if (projectType) {
            summary += `<p><strong>Project Type:</strong> ${projectType}</p>`;
        }
        
        if (timeline) {
            summary += `<p><strong>Timeline:</strong> ${timeline}</p>`;
        }
        
        if (budget) {
            summary += `<p><strong>Budget Range:</strong> ${budget}</p>`;
        }
        
        summary += '</div>';
        estimateSummary.innerHTML = summary;
    }

    // Update estimate on form changes
    quoteForm.addEventListener('input', updateEstimate);
    quoteForm.addEventListener('change', updateEstimate);

    // Handle quote form submission
    quoteForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formStatus = document.getElementById('quoteFormStatus');
        const submitButton = quoteForm.querySelector('button[type="submit"]');
        
        // Get form data
        const formData = {
            name: document.getElementById('quoteName').value,
            email: document.getElementById('quoteEmail').value,
            phone: document.getElementById('quotePhone').value,
            address: document.getElementById('quoteAddress').value,
            services: Array.from(document.querySelectorAll('.service-checkbox:checked'))
                .map(cb => cb.value).join(', '),
            quantity: quantityInput.value,
            width: widthInput.value,
            height: heightInput.value,
            area: areaInput.value,
            color: document.getElementById('color').value,
            projectType: document.getElementById('projectType').value,
            timeline: document.getElementById('timeline').value,
            budget: document.getElementById('budget').value,
            additionalInfo: document.getElementById('additionalInfo').value
        };

        // Validate services selection
        if (!formData.services) {
            formStatus.className = 'form-status error';
            formStatus.textContent = 'Please select at least one service.';
            return;
        }

        // Disable submit button
        submitButton.disabled = true;
        submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

        // DEMO MODE - Since EmailJS is not configured yet
        // In production, uncomment the EmailJS code below and remove this demo section
        setTimeout(() => {
            formStatus.className = 'form-status success';
            formStatus.textContent = '✓ Quote request submitted successfully! We will contact you soon.';
            submitButton.disabled = false;
            submitButton.innerHTML = '<i class="fas fa-paper-plane"></i> Submit Quote Request';
            quoteForm.reset();
            estimateSummary.innerHTML = '<p>Fill in the form above to see your project summary</p>';
            
            // Log the data (for demo purposes)
            console.log('Quote Request Data:', formData);
        }, 1500);

        /* PRODUCTION CODE - Uncomment this and configure EmailJS
        emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', formData)
            .then(function(response) {
                formStatus.className = 'form-status success';
                formStatus.textContent = '✓ Quote request submitted successfully! We will contact you soon.';
                submitButton.disabled = false;
                submitButton.innerHTML = '<i class="fas fa-paper-plane"></i> Submit Quote Request';
                quoteForm.reset();
                estimateSummary.innerHTML = '<p>Fill in the form above to see your project summary</p>';
            }, function(error) {
                formStatus.className = 'form-status error';
                formStatus.textContent = '✗ Failed to send request. Please try again or contact us directly.';
                submitButton.disabled = false;
                submitButton.innerHTML = '<i class="fas fa-paper-plane"></i> Submit Quote Request';
                console.error('EmailJS Error:', error);
            });
        */
    });
}

// ===== CONTACT FORM =====
const contactForm = document.getElementById('contactForm');
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formStatus = document.getElementById('contactFormStatus');
        const submitButton = contactForm.querySelector('button[type="submit"]');
        
        // Get form data
        const formData = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            subject: document.getElementById('subject').value,
            message: document.getElementById('message').value
        };

        // Disable submit button
        submitButton.disabled = true;
        submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

        // DEMO MODE - Since EmailJS is not configured yet
        // In production, uncomment the EmailJS code below and remove this demo section
        setTimeout(() => {
            formStatus.className = 'form-status success';
            formStatus.textContent = '✓ Message sent successfully! We will get back to you soon.';
            submitButton.disabled = false;
            submitButton.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
            contactForm.reset();
            
            // Log the data (for demo purposes)
            console.log('Contact Form Data:', formData);
        }, 1500);

        /* PRODUCTION CODE - Uncomment this and configure EmailJS
        emailjs.send('YOUR_SERVICE_ID', 'YOUR_CONTACT_TEMPLATE_ID', formData)
            .then(function(response) {
                formStatus.className = 'form-status success';
                formStatus.textContent = '✓ Message sent successfully! We will get back to you soon.';
                submitButton.disabled = false;
                submitButton.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
                contactForm.reset();
            }, function(error) {
                formStatus.className = 'form-status error';
                formStatus.textContent = '✗ Failed to send message. Please try again or contact us directly.';
                submitButton.disabled = false;
                submitButton.innerHTML = '<i class="fas fa-paper-plane"></i> Send Message';
                console.error('EmailJS Error:', error);
            });
        */
    });
}

// ===== SCROLL ANIMATIONS =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.8s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements for scroll animations
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll(
        '.service-card, .gallery-item, .feature, .service-detail, .contact-info, .contact-form-wrapper'
    );
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        observer.observe(el);
    });
});

// ===== ACTIVE NAV LINK HIGHLIGHT =====
const currentLocation = window.location.pathname.split('/').pop() || 'index.html';
const navLinksAll = document.querySelectorAll('.nav-links a');

navLinksAll.forEach(link => {
    const href = link.getAttribute('href');
    if (href === currentLocation || (currentLocation === '' && href === 'index.html')) {
        link.classList.add('active');
    }
});
