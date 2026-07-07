document.addEventListener('DOMContentLoaded', () => {


    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    const themeToggleBtn = document.getElementById('theme-toggle');
    const icon = themeToggleBtn.querySelector('i');
    

    const savedTheme = localStorage.getItem('hospitalTheme');
    if (savedTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        icon.classList.replace('fa-moon', 'fa-sun');
    }

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        if (currentTheme === 'dark') {
            document.documentElement.removeAttribute('data-theme');
            localStorage.setItem('hospitalTheme', 'light');
            icon.classList.replace('fa-sun', 'fa-moon');
        } else {
            document.documentElement.setAttribute('data-theme', 'dark');
            localStorage.setItem('hospitalTheme', 'dark');
            icon.classList.replace('fa-moon', 'fa-sun');
        }
    });


    const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px"
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('scrolled-in');
                
            }
        });
    }, observerOptions);

    const animElements = document.querySelectorAll('.animate-on-scroll');
    animElements.forEach(el => observer.observe(el));



    const form = document.getElementById('bookingForm');
    const nameInput = document.getElementById('name');
    const emailInput = document.getElementById('email');

    nameInput.addEventListener('input', (e) => {
        const parent = e.target.parentElement;
        if (e.target.value.length >= 3) {
            parent.classList.add('valid');
            parent.classList.remove('invalid');
        } else {
            parent.classList.add('invalid');
            parent.classList.remove('valid');
        }
    });


    emailInput.addEventListener('input', (e) => {
        const parent = e.target.parentElement;
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (emailRegex.test(e.target.value)) {
            parent.classList.add('valid');
            parent.classList.remove('invalid');
        } else {
            parent.classList.add('invalid');
            parent.classList.remove('valid');
        }
    });


    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const btn = document.getElementById('submitBtn');
            const originalText = btn.innerText;
            
            
            btn.innerText = 'Processing...';
            btn.style.opacity = '0.7';

            setTimeout(() => {
                const name = nameInput.value;
                alert(`Appointment Confirmed!\n\nThank you, ${name}. We have received your booking request.`);
                
                
                form.reset();
                document.querySelectorAll('.input-group').forEach(group => {
                    group.classList.remove('valid', 'invalid');
                });
                btn.innerText = originalText;
                btn.style.opacity = '1';
            }, 1500); 
        });
    }
});


let slideIndex = 0;
const slides = document.querySelectorAll('.slide');

window.changeSlide = function(n) {
    slides[slideIndex].classList.remove('active');
    slideIndex += n;
    
    // Loop back to start/end
    if (slideIndex >= slides.length) slideIndex = 0;
    if (slideIndex < 0) slideIndex = slides.length - 1;
    
    slides[slideIndex].classList.add('active');
}


setInterval(() => {
    changeSlide(1);
}, 5000);