// Mobile menu toggle
document.getElementById('mobileMenuBtn').addEventListener('click', function() {
    document.getElementById('mainNav').classList.toggle('active');
});

// Show answer for question of the day
document.getElementById('showAnswer').addEventListener('click', function() {
    const answer = document.getElementById('answer');
    answer.style.display = 'block';
    this.style.display = 'none';
});

// Show consequences for path choices
function showConsequences(choice) {
    // Hide all consequences first
    document.getElementById('consequences1').style.display = 'none';
    document.getElementById('consequences2').style.display = 'none';
    
    // Show selected consequence
    document.getElementById('consequences' + choice).style.display = 'block';
    
    // Scroll to consequences
    document.getElementById('consequences' + choice).scrollIntoView({behavior: 'smooth'});
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        if(targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if(targetElement) {
            // Close mobile menu if open
            document.getElementById('mainNav').classList.remove('active');
            
            window.scrollTo({
                top: targetElement.offsetTop - 80,
                behavior: 'smooth'
            });
        }
    });
});

// Highlight current section in navigation
window.addEventListener('scroll', function() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('nav a');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if(pageYOffset >= (sectionTop - 100)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if(link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});

// Initialize by showing first section as active
window.dispatchEvent(new Event('scroll'));