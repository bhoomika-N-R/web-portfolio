// Dark/Light Mode
const toggleBtn = document.getElementById('toggle-theme');
toggleBtn.addEventListener('click', ()=>{ document.body.classList.toggle('dark-mode'); });

// Contact form
const contactForm = document.getElementById('contact-form');
contactForm.addEventListener('submit', (e)=>{
    e.preventDefault();
    alert('Thank you! Your message has been sent.');
    contactForm.reset();
});

// Scroll fade-in effect
const sections = document.querySelectorAll('section');
window.addEventListener('scroll', ()=>{
    sections.forEach(section=>{
        const top = section.getBoundingClientRect().top;
        const screenHeight = window.innerHeight;
        if(top < screenHeight - 100){
            section.classList.add('visible');
        }
    });
});