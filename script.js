// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    hamburger.classList.toggle('active');
});

// Close menu when a link is clicked
const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        hamburger.classList.remove('active');
    });
});

// Form Submission Handler
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Get form values
    const nume = document.getElementById('nume').value;
    const email = document.getElementById('email').value;
    const telefon = document.getElementById('telefon').value;
    const tipEveniment = document.getElementById('tip-eveniment').value;
    const data = document.getElementById('data').value;
    const mesaj = document.getElementById('mesaj').value;
    
    // Validate form
    if (!nume || !email || !telefon || !tipEveniment || !data || !mesaj) {
        alert('Te rog completează toate câmpurile!');
        return;
    }
    
    // Create email content
    const emailBody = `
    Salutare,
    
    Am un nou răspuns de la un potențial client:
    
    Nume: ${nume}
    Email: ${email}
    Telefon: ${telefon}
    Tip Eveniment: ${tipEveniment}
    Data Planificată: ${data}
    
    Mesaj:
    ${mesaj}
    
    ---
    Răspunde direct la: ${email}
    `;
    
    // Here you would normally send this to your server
    // For now, we'll show a success message
    showSuccessMessage();
    
    // Reset form
    contactForm.reset();
    
    // Log the data (for development)
    console.log('Form Data:', {
        nume,
        email,
        telefon,
        tipEveniment,
        data,
        mesaj
    });
});

// Show Success Message
function showSuccessMessage() {
    const form = contactForm;
    const originalHTML = form.innerHTML;
    
    form.innerHTML = `
        <div style="text-align: center; padding: 40px 0;">
            <div style="font-size: 3rem; color: #d4af37; margin-bottom: 20px;">
                <i class="fas fa-check-circle"></i>
            </div>
            <h3 style="color: #2d1b4e; font-size: 1.8rem; margin-bottom: 15px;">
                Mulțumim!
            </h3>
            <p style="color: #666; font-size: 1.05rem; margin-bottom: 30px;">
                Cererea ta a fost trimisă cu succes! <br>
                Echipa noastră va reveni cu răspuns în maxim 24 de ore.
            </p>
            <button type="button" onclick="location.reload()" class="btn btn-primary">
                Acasă
            </button>
        </div>
    `;
    
    // Reset form after 5 seconds
    setTimeout(() => {
        form.innerHTML = originalHTML;
        contactForm = document.getElementById('contactForm');
        attachFormListener();
    }, 5000);
}

// Reattach form listener after reset
function attachFormListener() {
    const newForm = document.getElementById('contactForm');
    if (newForm) {
        newForm.addEventListener('submit', function(e) {
            e.preventDefault();
            // Same logic as above
            const nume = document.getElementById('nume').value;
            const email = document.getElementById('email').value;
            const telefon = document.getElementById('telefon').value;
            const tipEveniment = document.getElementById('tip-eveniment').value;
            const data = document.getElementById('data').value;
            const mesaj = document.getElementById('mesaj').value;
            
            if (!nume || !email || !telefon || !tipEveniment || !data || !mesaj) {
                alert('Te rog completează toate câmpurile!');
                return;
            }
            
            showSuccessMessage();
            newForm.reset();
            
            console.log('Form Data:', {
                nume,
                email,
                telefon,
                tipEveniment,
                data,
                mesaj
            });
        });
    }
}

// Smooth scroll for navigation links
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

// Scroll animation for elements
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe all service cards and portfolio items
document.querySelectorAll('.service-card, .portfolio-item, .value-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Add active class to nav link based on scroll position
window.addEventListener('scroll', () => {
    let current = '';
    
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// Add scroll effect to navbar
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.pageYOffset > 50) {
        navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
        navbar.style.padding = '10px 0';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.05)';
        navbar.style.padding = '20px 0';
    }
});

// Add hover effects to buttons
const buttons = document.querySelectorAll('.btn');
buttons.forEach(button => {
    button.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-2px)';
    });
    button.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// Date input validation - don't allow past dates
const dateInput = document.getElementById('data');
if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);
}

// Phone number formatting
const phoneInput = document.getElementById('telefon');
if (phoneInput) {
    phoneInput.addEventListener('input', function() {
        let value = this.value.replace(/\D/g, '');
        if (value.length > 0) {
            if (value.length <= 2) {
                value = value;
            } else if (value.length <= 5) {
                value = value.slice(0, 2) + ' ' + value.slice(2);
            } else if (value.length <= 8) {
                value = value.slice(0, 2) + ' ' + value.slice(2, 5) + ' ' + value.slice(5);
            } else {
                value = value.slice(0, 2) + ' ' + value.slice(2, 5) + ' ' + value.slice(5, 8) + ' ' + value.slice(8, 11);
            }
        }
        this.value = value;
    });
}

// Add loading animation to form submit
contactForm.addEventListener('submit', function() {
    const button = this.querySelector('button[type="submit"]');
    const originalText = button.innerHTML;
    button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Se trimite...';
    button.disabled = true;
    
    setTimeout(() => {
        button.innerHTML = originalText;
        button.disabled = false;
    }, 1500);
});

console.log('LUXE EVENT AGENCY - Website Script Loaded Successfully ✨');