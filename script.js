document.addEventListener('DOMContentLoaded', () => {
    // 1. Generate Stars
    const container = document.getElementById('starsContainer');
    for (let i = 0; i < 100; i++) {
        const star = document.createElement('div');
        star.className = 'star';
        star.style.left = `${Math.random() * 100}%`;
        star.style.top = `${Math.random() * 100}%`;
        const size = Math.random() * 2 + 1;
        star.style.width = `${size}px`;
        star.style.height = `${size}px`;
        star.style.setProperty('--duration', `${Math.random() * 3 + 2}s`);
        container.appendChild(star);
    }

    // 2. Initial Animation
    gsap.from('#page1 .animate-text', {
        y: 30,
        opacity: 0,
        duration: 1,
        stagger: 0.3,
        ease: 'power2.out'
    });
});

// 3. Navigation Logic
function nextPage(num) {
    const current = document.querySelector('.page.active');
    const next = document.getElementById(`page${num}`);
    const music = document.getElementById('bgMusic');

    if (music && music.paused) {
        music.play().catch(e => console.log("Music play blocked, will try again."));
    }

    gsap.to(current, {
        opacity: 0,
        x: -50,
        duration: 0.5,
        onComplete: () => {
            current.classList.remove('active');
            next.classList.add('active');
            gsap.set(next, { opacity: 0, x: 50 });
            gsap.to(next, { opacity: 1, x: 0, duration: 0.8, ease: 'power2.out' });

            if (num === 2) {
                gsap.from('#page2 .glass-card', { scale: 0.9, duration: 1, ease: 'back.out(1.7)' });
            } else if (num === 3) {
                gsap.from('#page3 .quote-box', { y: 20, opacity: 0, duration: 1 });
            } else if (num === 4) {
                gsap.from('#page4 .reveal-container', { scale: 0.8, opacity: 0, duration: 1 });
            }
        }
    });
}

// 4. Magic Reveal & Surprise
const words = ['Semangat!', 'Kamu Cantik', 'Indah Bersinar', 'Stay Strong', 'Ada Aku Di Sini', 'Tersenyumlah', 'You Are Loved', 'Jangan Galau', 'Be Happy', 'Kamu Berharga'];

document.getElementById('magicBtn')?.addEventListener('click', function(e) {
    const music = document.getElementById('bgMusic');
    const secret = document.getElementById('secretMessage');
    const flash = document.getElementById('flashOverlay');
    const btnRect = this.getBoundingClientRect();
    
    music.play().catch(e => console.log("Play blocked."));

    // BOOM EFFECT: Flash + Shake
    gsap.to(flash, { opacity: 1, duration: 0.1, onComplete: () => {
        gsap.to(flash, { opacity: 0, duration: 0.8 });
    }});

    // Screen Shake
    gsap.to('.app-container', {
        x: 'random(-20, 20)',
        y: 'random(-20, 20)',
        duration: 0.1,
        repeat: 10,
        yoyo: true,
        onComplete: () => gsap.set('.app-container', { x: 0, y: 0 })
    });

    // Create Explosion
    createExplosion(btnRect.left + btnRect.width/2, btnRect.top + btnRect.height/2);


    // Animate Reveal
    gsap.to('.reveal-container', {
        opacity: 0,
        scale: 2,
        filter: 'blur(20px)',
        duration: 1,
        ease: 'power2.in',
        onComplete: () => {
            document.querySelector('.reveal-container').style.display = 'none';
            secret.classList.remove('hidden');
            
            // Dramatic entrance for message
            gsap.from('.message-inner', {
                scale: 0.5,
                opacity: 0,
                y: 100,
                duration: 1.5,
                ease: 'elastic.out(1, 0.6)'
            });

            // Start many words
            startFloatingWords();
            
            // Add background pulse
            gsap.to('.secret-message', {
                background: 'radial-gradient(circle at center, rgba(60, 40, 100, 0.98), rgba(11, 13, 23, 1))',
                duration: 2,
                repeat: -1,
                yoyo: true
            });
        }
    });
});

function createExplosion(x, y) {
    for (let i = 0; i < 40; i++) {
        const p = document.createElement('div');
        p.className = 'particle';
        const colors = ['#a78bfa', '#f472b6', '#fff', '#818cf8'];
        const size = Math.random() * 10 + 5;
        
        p.style.width = `${size}px`;
        p.style.height = `${size}px`;
        p.style.background = colors[Math.floor(Math.random() * colors.length)];
        p.style.left = `${x}px`;
        p.style.top = `${y}px`;
        p.style.boxShadow = `0 0 10px ${p.style.background}`;
        
        document.body.appendChild(p);

        const angle = Math.random() * Math.PI * 2;
        const velocity = Math.random() * 300 + 100;
        const dx = Math.cos(angle) * velocity;
        const dy = Math.sin(angle) * velocity;

        gsap.to(p, {
            x: dx,
            y: dy,
            opacity: 0,
            scale: 0,
            duration: 1.5 + Math.random(),
            ease: 'power2.out',
            onComplete: () => p.remove()
        });
    }
}

function startFloatingWords() {
    // Rain of words
    setInterval(() => {
        const word = words[Math.floor(Math.random() * words.length)];
        createFloatingElement(word, 'floating-word');
    }, 400);

    // Rain of hearts
    setInterval(() => {
        createFloatingElement('❤️', 'floating-heart-rain');
    }, 600);

    // Confetti
    for(let i=0; i<50; i++) {
        setTimeout(() => createConfetti(), i * 100);
    }
}

function createFloatingElement(text, className) {
    const el = document.createElement('div');
    el.className = className;
    el.innerText = text;
    const startX = Math.random() * window.innerWidth;
    const startY = window.innerHeight + 50;
    
    el.style.position = 'fixed';
    el.style.left = `${startX}px`;
    el.style.top = `${startY}px`;
    el.style.fontSize = `${1 + Math.random() * 1.5}rem`;
    el.style.zIndex = '150';
    el.style.pointerEvents = 'none';
    
    document.body.appendChild(el);

    gsap.to(el, {
        y: -window.innerHeight - 200,
        x: (Math.random() - 0.5) * 300,
        rotation: (Math.random() - 0.5) * 360,
        opacity: 0.8,
        duration: 5 + Math.random() * 5,
        ease: 'none',
        onComplete: () => el.remove()
    });
}

function createConfetti() {
    const colors = ['#a78bfa', '#f472b6', '#fff', '#818cf8', '#fb7185'];
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.width = '10px';
    p.style.height = '10px';
    p.style.background = colors[Math.floor(Math.random() * colors.length)];
    p.style.left = `${Math.random() * 100}%`;
    p.style.top = '-20px';
    document.body.appendChild(p);

    gsap.to(p, {
        y: window.innerHeight + 100,
        x: (Math.random() - 0.5) * 200,
        rotation: Math.random() * 720,
        duration: 3 + Math.random() * 3,
        ease: 'power1.out',
        onComplete: () => p.remove()
    });
}


// 5. Mouse Trail (Only on final page)
window.addEventListener('mousemove', (e) => {
    // Parallax orbs
    const ox = (e.clientX / window.innerWidth - 0.5) * 40;
    const oy = (e.clientY / window.innerHeight - 0.5) * 40;
    gsap.to('#orb1', { x: ox, y: oy, duration: 2 });
    gsap.to('#orb2', { x: -ox, y: -oy, duration: 2 });

    // Secret page trail
    const secretMsg = document.getElementById('secretMessage');
    if (secretMsg && !secretMsg.classList.contains('hidden')) {
        if (Math.random() > 0.8) createTrail(e.clientX, e.clientY);
    }

});

function createTrail(x, y) {
    const t = document.createElement('div');
    t.className = 'particle';
    t.innerHTML = '✨';
    t.style.left = `${x}px`;
    t.style.top = `${y}px`;
    t.style.fontSize = '1rem';
    document.body.appendChild(t);

    gsap.to(t, {
        y: y - 50 - Math.random() * 50,
        x: x + (Math.random() - 0.5) * 50,
        opacity: 0,
        scale: 0.5,
        duration: 1,
        onComplete: () => t.remove()
    });
}
