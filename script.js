// script.js - Shared JavaScript with Animations

// Floating Hearts Animation
function createFloatingHearts() {
    const container = document.getElementById('hearts') || document.body;
    for (let i = 0; i < 10; i++) {
        setTimeout(() => {
            const heart = document.createElement('div');
            heart.innerHTML = '💖';
            heart.style.position = 'absolute';
            heart.style.left = Math.random() * 100 + 'vw';
            heart.style.animationDuration = (Math.random() * 3 + 2) + 's';
            heart.style.opacity = Math.random();
            heart.style.fontSize = (Math.random() * 20 + 10) + 'px';
            heart.classList.add('floating-heart');
            container.appendChild(heart);

            setTimeout(() => heart.remove(), 5000);
        }, i * 300);
    }
}

// Add CSS for floating hearts (dynamically if needed, but add to style.css)
const style = document.createElement('style');
style.textContent = `
    .floating-heart {
        top: 100vh;
        animation: float-up linear infinite;
        pointer-events: none;
    }
    @keyframes float-up {
        to {
            top: -10vh;
            transform: translateX(100px) rotate(360deg);
        }
    }
`;
document.head.appendChild(style);

// Animate Hero Image
function animateHeroImage() {
    const img = document.getElementById('heroImg');
    if (img) {
        img.addEventListener('load', () => {
            img.style.opacity = '0';
            img.style.transition = 'opacity 1s ease';
            setTimeout(() => img.style.opacity = '1', 100);
        });
    }
}

// Timeline Animation
function animateTimeline() {
    const items = document.querySelectorAll('.timeline-item');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    });
    items.forEach(item => observer.observe(item));
}

// Zoom Effect for Gallery
function addZoomEffect() {
    const imgs = document.querySelectorAll('.zoom-img');
    imgs.forEach(img => {
        img.addEventListener('mouseenter', () => {
            img.style.transform = 'scale(1.1)';
            img.style.transition = 'transform 0.3s ease';
        });
        img.addEventListener('mouseleave', () => {
            img.style.transform = 'scale(1)';
        });
    });
}

// Typewriter Effect
function startTypewriter() {
    const text = "My sweet pillu 😍😍, make me one promise to not cry every single day from now on. You've turned my life preety with your smile and so much love you pillu 😍😍😍😍😍...";
    const typewriter = document.getElementById('typewriter');
    const fullLetter = document.getElementById('fullLetter');
    const btn = document.getElementById('revealBtn');

    let i = 0;
    function type() {
        if (i < text.length) {
            typewriter.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, 100);
        } else {
            btn.style.display = 'block';
        }
    }
    type();

    btn.addEventListener('click', () => {
        typewriter.style.display = 'none';
        fullLetter.classList.remove('hidden');
        btn.style.display = 'none';
        // Fade in full letter
        fullLetter.style.opacity = '0';
        fullLetter.style.transition = 'opacity 1s ease';
        setTimeout(() => fullLetter.style.opacity = '1', 100);
    });
}

// Smooth Scrolling for Nav Links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});