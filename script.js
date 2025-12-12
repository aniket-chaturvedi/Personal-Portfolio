// Initialize EmailJS with your public key


(function() {
    emailjs.init('nuMAqc8XNKJPwRj_K'); // Replace with your actual Public Key
})();


// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
            
            // Close mobile menu if open
            document.getElementById('mobile-menu').classList.add('hidden');
            
            // Update active nav link
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active-nav');
            });
            this.classList.add('active-nav');
        }
    });
});

// Update active nav link on scroll
window.addEventListener('scroll', function() {
    const scrollPosition = window.scrollY;
    
    document.querySelectorAll('section').forEach(section => {
        const sectionTop = section.offsetTop - 100;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        
        if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            document.querySelectorAll('.nav-link').forEach(link => {
                link.classList.remove('active-nav');
                if (link.getAttribute('href') === `#${sectionId}`) {
                    link.classList.add('active-nav');
                }
            });
        }
    });
});

// Animation on scroll
function animateOnScroll() {
    const elements = document.querySelectorAll('.fade-in');
    
    elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        
        if (elementPosition < windowHeight - 100) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
}

// Run once on page load
animateOnScroll();

// Run on scroll
window.addEventListener('scroll', animateOnScroll);





// Handle contact form submission with EmailJS
document.getElementById('contact-form').addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent default form submission

    const formMessage = document.getElementById('form-message');
    formMessage.textContent = ''; // Clear previous messages
    formMessage.classList.remove('success', 'error');

    // Send the form using EmailJS
    emailjs.sendForm('service_mrvm031', 'template_z2v48vm', this) // Replace with your Service ID and Template ID
        .then(function() {
            formMessage.textContent = 'Message sent successfully!';
            formMessage.classList.add('success');
            console.log("success");
            
            document.getElementById('contact-form').reset();
        }, function(error) {
            formMessage.textContent = 'Failed to send message. Please try again.';
            formMessage.classList.add('error');
            console.error('EmailJS error:', error);
        });
});