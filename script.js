document.addEventListener('DOMContentLoaded', () => {

    /* --- Loading Screen & Initial Setup --- */
    window.addEventListener('load', () => {
        setTimeout(() => {
            const loader = document.getElementById('loading-screen');
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
                document.querySelectorAll('#landing .fade-in').forEach(el => el.classList.add('visible'));
            }, 1500);
        }, 1000);
    });

    /* --- Custom Cursor --- */
    const cursorDot = document.getElementById('cursor-dot');
    const cursorGlow = document.getElementById('cursor-glow');
    
    window.addEventListener('mousemove', (e) => {
        cursorDot.style.left = `${e.clientX}px`;
        cursorDot.style.top = `${e.clientY}px`;
        cursorGlow.style.left = `${e.clientX}px`;
        cursorGlow.style.top = `${e.clientY}px`;
    });

    document.querySelectorAll('button, .interactive-bunny, .interactive-object, .star-wrapper').forEach(el => {
        el.addEventListener('mouseenter', () => cursorGlow.style.transform = 'translate(-50%, -50%) scale(1.5)');
        el.addEventListener('mouseleave', () => cursorGlow.style.transform = 'translate(-50%, -50%) scale(1)');
    });

    /* --- Scroll Reveal & Background Transition --- */
    const scenes = document.querySelectorAll('.scene');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.remove('hidden');
                entry.target.querySelectorAll('.fade-in').forEach(el => el.classList.add('visible'));
                
                // Dark background logic for specific scenes
                if (entry.target.classList.contains('dark-scene')) {
                    document.body.style.background = '#0d0f1a';
                    isNight = true;
                } else {
                    document.body.style.background = 'linear-gradient(135deg, var(--cream), var(--soft-pink))';
                    isNight = false;
                }

                if(entry.target.id === 'constellation') {
                    drawConstellation();
                }
            }
        });
    }, { threshold: 0.3 });

    scenes.forEach(scene => observer.observe(scene));

    /* --- Landing Button --- */
    document.getElementById('open-heart-btn').addEventListener('click', () => {
        document.getElementById('who-she-is').scrollIntoView({ behavior: 'smooth' });
    });

    /* --- Section 2: Reasons Generation --- */
    const reasonsData = [
        { icon: '🌙', title: 'You listened.', text: 'When I had no words, you understood my silence.' },
        { icon: '🐇', title: 'You cared.', text: 'Your kindness is a blanket on a cold day.' },
        { icon: '🌸', title: 'You stayed.', text: 'When others left, you held your ground.' },
        { icon: '🤍', title: 'You healed.', text: 'Your presence alone brings peace.' },
        { icon: '✨', title: 'You inspired.', text: 'You make me want to be a better person.' },
        { icon: '🫂', title: 'You made me feel less alone.', text: 'With you, the world is less frightening.' }
    ];
    
    const reasonsGrid = document.getElementById('reasons-grid');
    reasonsData.forEach(reason => {
        const card = document.createElement('div');
        card.className = 'glass-card';
        card.innerHTML = `<span class="icon">${reason.icon}</span><h3>${reason.title}</h3><p>${reason.text}</p>`;
        reasonsGrid.appendChild(card);
    });

    /* --- Section 3: Bunny Garden --- */
    const garden = document.getElementById('garden-container');
    const bunnyClasses = ['bunny-jump', 'bunny-blush', 'bunny-hide', 'bunny-wave'];
    const bunnySVG = `<svg viewBox="0 0 100 100"><path d="M40,80 Q40,60 30,50 Q20,30 35,20 Q45,35 50,40 Q55,35 65,20 Q80,30 70,50 Q60,60 60,80 Z" fill="var(--soft-white)" stroke="var(--dusty-pink)" stroke-width="2"/></svg>`;

    for (let i = 0; i < 5; i++) {
        const bunny = document.createElement('div');
        bunny.className = 'interactive-bunny';
        bunny.innerHTML = bunnySVG;
        bunny.addEventListener('click', function() {
            // Remove previous animations
            bunnyClasses.forEach(c => this.classList.remove(c));
            // Trigger reflow
            void this.offsetWidth;
            // Add random animation
            const randomAnim = bunnyClasses[Math.floor(Math.random() * bunnyClasses.length)];
            this.classList.add(randomAnim);
        });
        garden.appendChild(bunny);
    }

    /* --- Section 4: Memory Sky (25 Stars) --- */
    const starMessages = [
        "You have the most calming presence.", "Your kindness is unmatched.", "I cherish every moment with you.", 
        "You are my safe haven.", "The world is better with you in it.", "You light up my darkest days.", 
        "Thank you for never giving up on me.", "Your smile is my favorite thing.", "You listen without judging.", 
        "You bring out the best in me.", "You are fiercely compassionate.", "I admire your strength.", 
        "You have a beautiful heart.", "Every day with you is a gift.", "You make ordinary things feel magical.", 
        "Thank you for being my comfort.", "You are perfectly imperfect.", "I appreciate your endless patience.", 
        "You are my favorite thought.", "You hold a piece of my soul.", "Your empathy is a superpower.", 
        "You make me believe in good things.", "You are the gentlest soul I know.", "I am so lucky to know you.", 
        "You mean everything to me."
    ];

    const sky = document.getElementById('star-container');
    starMessages.forEach((msg, index) => {
        const starWrap = document.createElement('div');
        starWrap.className = 'star-wrapper';
        starWrap.style.left = `${Math.random() * 90 + 5}%`;
        starWrap.style.top = `${Math.random() * 90 + 5}%`;
        
        const star = document.createElement('div');
        star.className = 'star';
        star.innerHTML = '✦';
        star.style.setProperty('--delay', `${Math.random() * 2}s`);
        
        const tooltip = document.createElement('div');
        tooltip.className = 'star-message';
        tooltip.innerText = msg;

        starWrap.appendChild(star);
        starWrap.appendChild(tooltip);
        sky.appendChild(starWrap);
    });

    /* --- Section 5: The Book --- */
    const pagesData = [
        { title: "Chapter 1: The Arrival", text: "Before you, things were loud. Then you arrived quietly, and brought a stillness I didn't know I needed." },
        { title: "Chapter 2: The Comfort", text: "You never demanded perfection. You just offered a space where I could finally breathe. Thank you for that." },
        { title: "Chapter 3: The Light", text: "Even on days when I couldn't find my own light, your golden glow guided me back." }
    ];

    const book = document.getElementById('memory-book');
    pagesData.forEach((pageData, index) => {
        const page = document.createElement('div');
        page.className = 'page';
        page.style.zIndex = pagesData.length - index;
        
        page.innerHTML = `
            <div class="page-front">
                <h3 style="color:#d4af37;">${pageData.title}</h3>
                <p class="book-text">${pageData.text}</p>
                <p class="book-signature">- Forever grateful</p>
            </div>
            <div class="page-back">
                <p class="book-text" style="text-align:center; color:#d9b8c4;">(Turn page)</p>
            </div>
        `;
        book.appendChild(page);
    });

    let currentPage = 0;
    const pages = document.querySelectorAll('.page');
    
    document.getElementById('next-page').addEventListener('click', () => {
        if (currentPage < pages.length - 1) {
            pages[currentPage].classList.add('flipped');
            currentPage++;
        }
    });

    document.getElementById('prev-page').addEventListener('click', () => {
        if (currentPage > 0) {
            currentPage--;
            pages[currentPage].classList.remove('flipped');
        }
    });

    /* --- Section 6: Promise Grid --- */
    const promises = [
        "I'll always wish happiness for you.",
        "I'll always be grateful for you.",
        "You'll always have a special place in my heart."
    ];
    const promiseGrid = document.getElementById('promise-grid');
    promises.forEach(p => {
        const el = document.createElement('div');
        el.className = 'promise-card';
        el.innerText = p;
        promiseGrid.appendChild(el);
    });

    /* --- Section 7: Constellation Drawing --- */
    let constellationDrawn = false;
    function drawConstellation() {
        if(constellationDrawn) return;
        constellationDrawn = true;
        const canvas = document.getElementById('constellation-canvas');
        const ctx = canvas.getContext('2d');
        
        // Bunny shape points
        const points = [
            {x: 150, y: 300}, {x: 200, y: 250}, {x: 300, y: 250}, 
            {x: 350, y: 300}, {x: 400, y: 200}, {x: 380, y: 150},
            {x: 350, y: 180}, {x: 320, y: 100}, {x: 300, y: 150},
            {x: 250, y: 150}, {x: 200, y: 200}
        ];

        let currentLine = 0;
        let progress = 0;

        function animateConstellation() {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            
            // Draw points
            points.forEach(p => {
                ctx.beginPath();
                ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
                ctx.fillStyle = '#fff';
                ctx.fill();
                ctx.shadowBlur = 10;
                ctx.shadowColor = '#fff';
            });

            // Draw lines up to current progress
            ctx.beginPath();
            ctx.strokeStyle = 'rgba(212, 175, 55, 0.6)';
            ctx.lineWidth = 1;
            
            for(let i=0; i<currentLine; i++) {
                ctx.moveTo(points[i].x, points[i].y);
                ctx.lineTo(points[i+1].x, points[i+1].y);
            }

            if(currentLine < points.length - 1) {
                const p1 = points[currentLine];
                const p2 = points[currentLine + 1];
                const currentX = p1.x + (p2.x - p1.x) * progress;
                const currentY = p1.y + (p2.y - p1.y) * progress;
                
                ctx.moveTo(p1.x, p1.y);
                ctx.lineTo(currentX, currentY);

                progress += 0.02;
                if(progress >= 1) {
                    progress = 0;
                    currentLine++;
                }
                requestAnimationFrame(animateConstellation);
            } else {
                ctx.stroke();
                document.getElementById('constellation-text').style.opacity = 1;
            }
            ctx.stroke();
        }
        animateConstellation();
    }

    /* --- Section 8: Little Things --- */
    const objectsData = [
        { emoji: '☕', text: 'For the warm moments' },
        { emoji: '📚', text: 'For the stories shared' },
        { emoji: '🌷', text: 'For the beauty you bring' },
        { emoji: '🐰', text: 'For your gentle spirit' },
        { emoji: '🌕', text: 'For lighting up the dark' }
    ];
    
    const objGrid = document.getElementById('objects-grid');
    objectsData.forEach(obj => {
        const el = document.createElement('div');
        el.className = 'interactive-object';
        el.innerHTML = `${obj.emoji}<div class="object-tooltip">${obj.text}</div>`;
        objGrid.appendChild(el);
    });

    /* --- Dynamic Ambient Background Canvas --- */
    const bgCanvas = document.getElementById('bg-canvas');
    const bgCtx = bgCanvas.getContext('2d');
    let width, height;
    let particles = [];
    let isNight = false;

    function resizeBg() {
        width = bgCanvas.width = window.innerWidth;
        height = bgCanvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeBg);
    resizeBg();

    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.size = Math.random() * 2 + 0.5;
            this.speedY = Math.random() * -0.5 - 0.1;
            this.speedX = (Math.random() - 0.5) * 0.5;
            this.opacity = Math.random() * 0.5 + 0.1;
        }
        update() {
            this.y += this.speedY;
            this.x += this.speedX;
            if (this.y < 0) {
                this.y = height;
                this.x = Math.random() * width;
            }
        }
        draw() {
            bgCtx.beginPath();
            bgCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            bgCtx.fillStyle = isNight ? `rgba(255, 255, 255, ${this.opacity})` : `rgba(212, 175, 55, ${this.opacity})`;
            bgCtx.fill();
        }
    }

    for(let i=0; i<100; i++) particles.push(new Particle());

    function animateBg() {
        bgCtx.clearRect(0, 0, width, height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animateBg);
    }
    animateBg();
});