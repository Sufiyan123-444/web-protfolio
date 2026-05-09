// Typewriter Effect
document.addEventListener('DOMContentLoaded', function() {
    // Enhanced Typewriter effect
    const typewriterElement = document.querySelector('.typewriter');
    const roles = ['Frontend Developer'];
    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 80;
    let cursorVisible = true;
    function typeWriter() {
        const currentRole = roles[roleIndex];
        
        if (isDeleting) {
            typewriterElement.textContent = currentRole.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 30;
        } else {
            typewriterElement.textContent = currentRole.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = charIndex % 3 === 0 ? 150 : 80; // Variable speed for organic feel
        }
        
        // Toggle cursor blink during typing
        const cursor = document.querySelector('.cursor-blink');
        if (cursor) {
            cursor.style.opacity = cursorVisible ? '1' : '0';
            if (!isDeleting && charIndex % 2 === 0) {
                cursorVisible = !cursorVisible;
            }
        }
        
        if (!isDeleting && charIndex === currentRole.length) {
            isDeleting = true;
            typingSpeed = 1200; // Pause at end of word
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            typingSpeed = 800; // Pause before typing next word
        }
        
        setTimeout(typeWriter, typingSpeed);
    }
setTimeout(typeWriter, 1000); // Start typing after 1 second
    
    // Back to top button
    const backToTopButton = document.getElementById('back-to-top');
    
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopButton.classList.remove('hidden');
        } else {
            backToTopButton.classList.add('hidden');
        }
    });
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            if (this.getAttribute('href') === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });
    // Enhanced Intersection Observer for cinematic animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-fadeInUp');
                
                // Staggered animation for project cards
                if (entry.target.classList.contains('project-card')) {
                    const index = Array.from(document.querySelectorAll('.project-card')).indexOf(entry.target);
                    entry.target.style.transitionDelay = `${index * 0.1}s`;
                }
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    document.querySelectorAll('.skill-card, .project-card, .timeline-item, .section-title').forEach(el => {
        observer.observe(el);
    });
    
    // Add parallax layers to hero section
    const heroSection = document.getElementById('hero');
    if (heroSection) {
        const gradientOrbs = heroSection.querySelectorAll('.absolute.w-64, .absolute.w-96');
        gradientOrbs.forEach((orb, index) => {
            orb.classList.add('parallax-layer');
            orb.dataset.depth = index === 0 ? 0.15 : 0.3;
        });
    }
// Premium cursor effect
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor hidden md:block';
    const cursorFollower = document.createElement('div');
    cursorFollower.className = 'custom-cursor-follower hidden md:block';
    document.body.appendChild(cursor);
    document.body.appendChild(cursorFollower);
    
    let mouseX = 0, mouseY = 0;
    let followerX = 0, followerY = 0;
    let speed = 0.2;
    
    function animateCursor() {
        const dx = mouseX - followerX;
        const dy = mouseY - followerY;
        
        followerX += dx * speed;
        followerY += dy * speed;
        
        cursor.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
        cursorFollower.style.transform = `translate(${followerX}px, ${followerY}px)`;
        
        requestAnimationFrame(animateCursor);
    }
    
    document.addEventListener('mousemove', function(e) {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });
    
    document.querySelectorAll('a, button, .project-card, .skill-card').forEach(el => {
        el.addEventListener('mouseenter', function() {
            cursor.classList.add('cursor-hover');
            cursorFollower.classList.add('cursor-follower-hover');
        });
        el.addEventListener('mouseleave', function() {
            cursor.classList.remove('cursor-hover');
            cursorFollower.classList.remove('cursor-follower-hover');
        });
    });
    
    animateCursor();
    
    // Smooth scroll with parallax effect
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            if (this.getAttribute('href') === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                window.scrollTo({
                    top: target.offsetTop,
                    behavior: 'smooth'
                });
                
                // Add slight parallax effect to background elements
                document.querySelectorAll('.parallax-layer').forEach(layer => {
                    const depth = parseFloat(layer.dataset.depth) || 0.5;
                    const offset = window.pageYOffset * depth;
                    layer.style.transform = `translateY(${offset}px)`;
                });
            }
        });
    });
});