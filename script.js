// Page Management
let currentPage = 'gift-page';

function showPage(pageId) {
    console.log('Showing page:', pageId);
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
        page.style.display = 'none';
    });
    const targetPage = document.getElementById(pageId);
    if (targetPage) {
        // Set display based on page type
        if (pageId === 'gift-page' || pageId === 'teddy-page') {
            targetPage.style.display = 'flex';
        } else {
            targetPage.style.display = 'block';
        }
        // Force reflow
        targetPage.offsetHeight;
        targetPage.classList.add('active');
        currentPage = pageId;
        console.log('Page shown:', pageId, 'Active:', targetPage.classList.contains('active'));
    } else {
        console.error('Page not found:', pageId);
    }
}

// ========== PAGE 1: GIFT BOX ==========
const giftBox = document.getElementById('gift-box');

if (giftBox) {
    giftBox.addEventListener('click', function() {
        if (this.classList.contains('opening')) return;
        
        this.classList.add('opening');
        
        // Add enhanced sparkle effect
        createGiftSparkles(this);
        
        // Add heart burst effect
        createHeartBurst(this);
        
        // Add rose petals burst effect
        createRosePetalsBurst(this);
        
        // After animation, go to teddy bear page
        setTimeout(() => {
            console.log('Transitioning to teddy page...');
            showPage('teddy-page');
            setTimeout(() => {
                initTeddyBear();
            }, 100);
        }, 2500);
    });
}

function createRosePetalsBurst(element) {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const petalColors = ['#ff69b4', '#ff1493', '#ffb6c1', '#ffc0cb', '#dc143c'];
    
    for (let i = 0; i < 50; i++) {
        const petal = document.createElement('div');
        petal.className = 'rose-petal-burst';
        const size = Math.random() * 12 + 8;
        const color = petalColors[Math.floor(Math.random() * petalColors.length)];
        
        petal.style.cssText = `
            position: fixed;
            left: ${centerX}px;
            top: ${centerY}px;
            width: ${size}px;
            height: ${size}px;
            background: ${color};
            border-radius: 50% 0 50% 0;
            pointer-events: none;
            z-index: 1000;
            opacity: 0.9;
            transform: rotate(${Math.random() * 360}deg);
        `;
        document.body.appendChild(petal);
        
        const angle = (Math.PI * 2 * i) / 50;
        const velocity = 100 + Math.random() * 80;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;
        const rotationSpeed = (Math.random() - 0.5) * 0.3;
        
        let opacity = 0.9;
        let posX = centerX;
        let posY = centerY;
        let rotation = Math.random() * 360;
        let scale = 0.5;
        
        const animate = () => {
            posX += vx * 0.02;
            posY += vy * 0.02 + 0.5; // Add gravity
            rotation += rotationSpeed * 10;
            opacity -= 0.008;
            scale += 0.01;
            
            petal.style.left = posX + 'px';
            petal.style.top = posY + 'px';
            petal.style.opacity = opacity;
            petal.style.transform = `rotate(${rotation}deg) scale(${scale})`;
            
            if (opacity > 0 && posY < window.innerHeight + 50) {
                requestAnimationFrame(animate);
            } else {
                petal.remove();
            }
        };
        
        // Start animation after a small delay for visual effect
        setTimeout(() => {
            animate();
        }, i * 5);
    }
}

function createHeartBurst(element) {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const heartEmojis = ['❤️', '💕', '💖', '💗', '💝', '💓', '💞'];
    
    for (let i = 0; i < 20; i++) {
        const heart = document.createElement('div');
        heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        heart.style.cssText = `
            position: fixed;
            left: ${centerX}px;
            top: ${centerY}px;
            font-size: 2rem;
            pointer-events: none;
            z-index: 1000;
        `;
        document.body.appendChild(heart);
        
        const angle = (Math.PI * 2 * i) / 20;
        const velocity = 120;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;
        
        let opacity = 1;
        let posX = centerX;
        let posY = centerY;
        let scale = 0.5;
        
        const animate = () => {
            posX += vx * 0.02;
            posY += vy * 0.02;
            opacity -= 0.01;
            scale += 0.01;
            
            heart.style.left = posX + 'px';
            heart.style.top = posY + 'px';
            heart.style.opacity = opacity;
            heart.style.transform = `scale(${scale}) rotate(${angle * 180 / Math.PI}deg)`;
            
            if (opacity > 0) {
                requestAnimationFrame(animate);
            } else {
                heart.remove();
            }
        };
        
        animate();
    }
}

function createGiftSparkles(element) {
    const rect = element.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    for (let i = 0; i < 30; i++) {
        const sparkle = document.createElement('div');
        sparkle.style.cssText = `
            position: fixed;
            left: ${centerX}px;
            top: ${centerY}px;
            width: 8px;
            height: 8px;
            background: #ffd700;
            border-radius: 50%;
            pointer-events: none;
            z-index: 1000;
            box-shadow: 0 0 10px rgba(255, 215, 0, 0.8);
        `;
        document.body.appendChild(sparkle);
        
        const angle = (Math.PI * 2 * i) / 30;
        const velocity = 150;
        const vx = Math.cos(angle) * velocity;
        const vy = Math.sin(angle) * velocity;
        
        let opacity = 1;
        let posX = centerX;
        let posY = centerY;
        
        const animate = () => {
            posX += vx * 0.02;
            posY += vy * 0.02;
            opacity -= 0.015;
            
            sparkle.style.left = posX + 'px';
            sparkle.style.top = posY + 'px';
            sparkle.style.opacity = opacity;
            
            if (opacity > 0) {
                requestAnimationFrame(animate);
            } else {
                sparkle.remove();
            }
        };
        
        animate();
    }
}

// ========== PAGE 2: TEDDY BEAR ==========
let heartsCanvas, heartsCtx;
let hearts = [];

function initTeddyBear() {
    // Ensure page is visible
    const teddyPage = document.getElementById('teddy-page');
    if (teddyPage) {
        teddyPage.style.display = 'flex';
    }
    
    // Small delay to ensure page transition completes
    setTimeout(() => {
        // Setup hearts canvas
        heartsCanvas = document.getElementById('hearts-canvas');
        if (heartsCanvas) {
            heartsCtx = heartsCanvas.getContext('2d');
            heartsCanvas.width = window.innerWidth;
            heartsCanvas.height = window.innerHeight;
            
            // Clear any existing hearts
            hearts = [];
            
            // Start hearts animation
            createHearts();
            animateHearts();
        }
    }, 200);
    
    // Handle teddy photo error
    const teddyPhoto = document.getElementById('teddy-photo');
    if (teddyPhoto) {
        teddyPhoto.addEventListener('error', function() {
            this.style.display = 'none';
            const placeholder = document.createElement('div');
            placeholder.style.cssText = `
                width: 100%;
                height: 100%;
                display: flex;
                align-items: center;
                justify-content: center;
                background: linear-gradient(135deg, rgba(255,182,193,0.3), rgba(255,192,203,0.2));
                color: #c41e3a;
                font-size: 1rem;
                text-align: center;
                padding: 20px;
                border-radius: 20px;
                border: 3px dashed #ffb3d1;
            `;
            placeholder.innerHTML = 'Add your teddy photo here!<br>(Rename it to "teddy.jpeg")';
            this.parentElement.appendChild(placeholder);
        });
    }
    
    // Continue button
    const continueBtn = document.getElementById('continue-btn');
    if (continueBtn) {
        continueBtn.addEventListener('click', () => {
            showPage('main-page');
            initMainPage();
        });
    }
}

function createHearts() {
    const heartEmojis = ['❤️', '💕', '💖', '💗', '💝', '💓', '💞', '💟'];
    
    setInterval(() => {
        if (currentPage === 'teddy-page') {
            const heart = {
                emoji: heartEmojis[Math.floor(Math.random() * heartEmojis.length)],
                x: Math.random() * heartsCanvas.width,
                y: heartsCanvas.height + 20,
                size: Math.random() * 30 + 20,
                speed: Math.random() * 3 + 2,
                rotation: Math.random() * Math.PI * 2,
                rotationSpeed: (Math.random() - 0.5) * 0.1,
                opacity: 1
            };
            hearts.push(heart);
        }
    }, 300);
}

function animateHearts() {
    if (currentPage !== 'teddy-page' || !heartsCanvas || !heartsCtx) {
        if (currentPage === 'teddy-page') {
            requestAnimationFrame(animateHearts);
        }
        return;
    }
    
    heartsCtx.clearRect(0, 0, heartsCanvas.width, heartsCanvas.height);
    
    hearts.forEach((heart, index) => {
        heart.y -= heart.speed;
        heart.rotation += heart.rotationSpeed;
        heart.opacity -= 0.005;
        
        if (heart.y < -50 || heart.opacity <= 0) {
            hearts.splice(index, 1);
            return;
        }
        
        heartsCtx.save();
        heartsCtx.globalAlpha = heart.opacity;
        heartsCtx.translate(heart.x, heart.y);
        heartsCtx.rotate(heart.rotation);
        heartsCtx.font = `${heart.size}px Arial`;
        heartsCtx.textAlign = 'center';
        heartsCtx.textBaseline = 'middle';
        heartsCtx.fillText(heart.emoji, 0, 0);
        heartsCtx.restore();
    });
    
    requestAnimationFrame(animateHearts);
}

// ========== PAGE 3: MAIN PAGE WITH ROSE PETALS ==========
let petalsCanvas, petalsCtx;
let petals = [];

function initMainPage() {
    // Setup rose petals canvas
    petalsCanvas = document.getElementById('petals-canvas');
    if (petalsCanvas) {
        petalsCtx = petalsCanvas.getContext('2d');
        petalsCanvas.width = window.innerWidth;
        petalsCanvas.height = window.innerHeight;
        
        // Create initial petals
        for (let i = 0; i < 50; i++) {
            createPetals();
        }
        
        // Start petals animation
        animatePetals();
        
        // Create new petals periodically
        setInterval(() => {
            if (currentPage === 'main-page') {
                createPetals();
            }
        }, 200);
    }
    
    // Handle photo error
    const photo = document.getElementById('couple-photo');
    if (photo) {
        photo.addEventListener('error', function() {
            this.style.display = 'none';
            const placeholder = document.createElement('div');
            placeholder.style.cssText = `
                width: 100%;
                height: 100%;
                display: flex;
                align-items: center;
                justify-content: center;
                background: linear-gradient(135deg, rgba(255,255,255,0.3), rgba(255,255,255,0.1));
                color: #c41e3a;
                font-size: 1.2rem;
                text-align: center;
                padding: 20px;
                border-radius: 20px;
            `;
            placeholder.textContent = 'Add your photo here!\n(Rename it to "photo.jpeg")';
            this.parentElement.appendChild(placeholder);
        });
    }
    
    // Letter box functionality
    const letterBox = document.getElementById('letter-box');
    const letterModal = document.getElementById('letter-modal');
    const closeLetter = document.getElementById('close-letter');
    
    if (letterBox) {
        letterBox.addEventListener('click', () => {
            if (letterModal) {
                letterModal.classList.add('active');
                document.body.style.overflow = 'hidden';
            }
        });
    }
    
    if (closeLetter) {
        closeLetter.addEventListener('click', () => {
            if (letterModal) {
                letterModal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
    
    // Close modal when clicking overlay
    if (letterModal) {
        const overlay = letterModal.querySelector('.letter-modal-overlay');
        if (overlay) {
            overlay.addEventListener('click', () => {
                letterModal.classList.remove('active');
                document.body.style.overflow = '';
            });
        }
    }
}

function createPetals() {
    const petal = {
        x: Math.random() * petalsCanvas.width,
        y: -10,
        size: Math.random() * 15 + 10,
        speedX: (Math.random() - 0.5) * 2,
        speedY: Math.random() * 2 + 1,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.05,
        opacity: Math.random() * 0.5 + 0.5,
        color: Math.random() > 0.5 ? '#ff69b4' : '#ff1493'
    };
    petals.push(petal);
}

function drawPetal(x, y, size, rotation, color, opacity) {
    petalsCtx.save();
    petalsCtx.globalAlpha = opacity;
    petalsCtx.translate(x, y);
    petalsCtx.rotate(rotation);
    
    // Draw rose petal shape
    petalsCtx.beginPath();
    petalsCtx.fillStyle = color;
    petalsCtx.ellipse(0, 0, size, size * 0.6, 0, 0, Math.PI * 2);
    petalsCtx.fill();
    
    // Add some detail
    petalsCtx.beginPath();
    petalsCtx.fillStyle = `rgba(255, 255, 255, 0.3)`;
    petalsCtx.ellipse(0, -size * 0.2, size * 0.4, size * 0.3, 0, 0, Math.PI * 2);
    petalsCtx.fill();
    
    petalsCtx.restore();
}

function animatePetals() {
    if (currentPage !== 'main-page') return;
    
    petalsCtx.clearRect(0, 0, petalsCanvas.width, petalsCanvas.height);
    
    petals.forEach((petal, index) => {
        petal.x += petal.speedX;
        petal.y += petal.speedY;
        petal.rotation += petal.rotationSpeed;
        
        // Add slight swaying motion
        petal.x += Math.sin(petal.y * 0.01) * 0.5;
        
        drawPetal(petal.x, petal.y, petal.size, petal.rotation, petal.color, petal.opacity);
        
        if (petal.y > petalsCanvas.height + 20) {
            petals.splice(index, 1);
        }
    });
    
    requestAnimationFrame(animatePetals);
}

// Handle window resize
window.addEventListener('resize', () => {
    if (heartsCanvas) {
        heartsCanvas.width = window.innerWidth;
        heartsCanvas.height = window.innerHeight;
    }
    if (petalsCanvas) {
        petalsCanvas.width = window.innerWidth;
        petalsCanvas.height = window.innerHeight;
    }
});

// ========== COMPACT MUSIC PLAYER ==========
const backgroundMusic = document.getElementById('background-music');
const compactPlayer = document.getElementById('compact-music-player');
const compactPlayBtn = document.getElementById('compact-play-btn');
let musicPlaying = false;

// Update player state
function updatePlayerState(playing) {
    musicPlaying = playing;
    
    if (compactPlayer) {
        if (playing) {
            compactPlayer.classList.add('playing');
        } else {
            compactPlayer.classList.remove('playing');
        }
    }
}

// Play/Pause function
function togglePlayPause() {
    if (!backgroundMusic) return;
    
    if (musicPlaying) {
        backgroundMusic.pause();
        updatePlayerState(false);
    } else {
        backgroundMusic.play().then(() => {
            updatePlayerState(true);
        }).catch(error => {
            console.log('Music play failed:', error);
            alert('Please click the play button to start the music!');
        });
    }
}

// Initialize player
if (backgroundMusic) {
    // Set volume to 70% for better audibility
    backgroundMusic.volume = 0.7;
    
    // Handle play/pause events
    backgroundMusic.addEventListener('play', () => {
        updatePlayerState(true);
        console.log('Music is playing');
    });
    
    backgroundMusic.addEventListener('pause', () => {
        updatePlayerState(false);
        console.log('Music is paused');
    });
    
    // Handle errors
    backgroundMusic.addEventListener('error', (e) => {
        console.error('Music error:', e);
        if (compactPlayer) {
            compactPlayer.style.opacity = '0.5';
        }
    });
    
    // Log when music is loaded
    backgroundMusic.addEventListener('loadeddata', () => {
        console.log('Music loaded successfully');
    });
}

// Play/Pause button
if (compactPlayBtn) {
    compactPlayBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        togglePlayPause();
    });
}

// Auto-play when gift box is clicked (after user interaction)
if (giftBox && backgroundMusic) {
    giftBox.addEventListener('click', () => {
        if (!musicPlaying && backgroundMusic.readyState >= 2) {
            setTimeout(() => {
                togglePlayPause();
            }, 500);
        }
    });
}

// Initialize first page when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        showPage('gift-page');
    });
} else {
    showPage('gift-page');
}
