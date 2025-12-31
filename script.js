document.addEventListener('DOMContentLoaded', () => {
    
    // --- Music Logic ---
    const musicBtn = document.getElementById('music-btn');
    const music = document.getElementById('bg-music');
    let isPlaying = false;

    musicBtn.addEventListener('click', () => {
        if(isPlaying) {
            music.pause();
            musicBtn.innerHTML = '🎵 Play Music';
            musicBtn.style.background = 'rgba(0,0,0,0.5)';
            musicBtn.style.color = '#00d2ff';
        } else {
            music.play();
            musicBtn.innerHTML = '⏸ Pause';
            musicBtn.style.background = '#00d2ff';
            musicBtn.style.color = '#000';
        }
        isPlaying = !isPlaying;
    });

    // --- Welcome Screen ---
    const startBtn = document.getElementById('start-btn');
    const welcomeScreen = document.getElementById('welcome-screen');
    const mainContent = document.getElementById('main-content');

    startBtn.addEventListener('click', () => {
        welcomeScreen.style.opacity = '0';
        setTimeout(() => {
            welcomeScreen.style.display = 'none';
            mainContent.classList.remove('hidden');
            setTimeout(() => { mainContent.style.opacity = '1'; }, 50);
            
            // Celebration Confetti
            confetti({ particleCount: 150, spread: 70, origin: { y: 0.6 } });
            
            // Try Auto-play music
            music.play().then(() => {
                isPlaying = true;
                musicBtn.innerHTML = '⏸ Pause';
                musicBtn.style.background = '#00d2ff';
                musicBtn.style.color = '#000';
            }).catch(() => console.log("User interaction needed for music"));
        }, 1000);
    });

    // --- Countdown Timer (Jan 1, 2026) ---
    const newYearDate = new Date('January 1, 2026 00:00:00').getTime();
    
    setInterval(() => {
        const now = new Date().getTime();
        const distance = newYearDate - now;

        if (distance < 0) {
            document.getElementById('countdown').innerHTML = "<h2 style='color:#ffd700;'>Happy New Year! 🎆</h2>";
            return;
        }

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        document.getElementById('days').innerText = String(days).padStart(2, '0');
        document.getElementById('hours').innerText = String(hours).padStart(2, '0');
        document.getElementById('minutes').innerText = String(minutes).padStart(2, '0');
        document.getElementById('seconds').innerText = String(seconds).padStart(2, '0');
    }, 1000);

    // --- Interactive Art (Background) ---
    const canvas = document.getElementById('artCanvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    let particles = [];

    window.addEventListener('resize', () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; });

    const mouse = { x: null, y: null };
    window.addEventListener('mousemove', (e) => { mouse.x = e.x; mouse.y = e.y; createParticles(); });
    window.addEventListener('touchmove', (e) => { mouse.x = e.touches[0].clientX; mouse.y = e.touches[0].clientY; createParticles(); });

    function createParticles() {
        for(let i=0; i<2; i++) particles.push(new Particle());
    }

    class Particle {
        constructor() {
            this.x = mouse.x; this.y = mouse.y;
            this.size = Math.random() * 4 + 1;
            this.speedX = Math.random() * 3 - 1.5;
            this.speedY = Math.random() * 3 - 1.5;
            this.color = 'hsl(' + Math.random() * 360 + ', 100%, 60%)';
        }
        update() {
            this.x += this.speedX; this.y += this.speedY;
            if (this.size > 0.1) this.size -= 0.08;
        }
        draw() {
            ctx.fillStyle = this.color; ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2); ctx.fill();
        }
    }

    function animate() {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < particles.length; i++) {
            particles[i].update(); particles[i].draw();
            if (particles[i].size <= 0.1) { particles.splice(i, 1); i--; }
        }
        requestAnimationFrame(animate);
    }
    animate();
});

// --- Function to Reveal Wishes ---
function revealWish(element) {
    // Add the 'revealed' class to the clicked box
    element.classList.toggle('revealed');
    // Optional: Trigger mini confetti on click
    confetti({ particleCount: 30, spread: 50, origin: { y: 0.7 } });
}
