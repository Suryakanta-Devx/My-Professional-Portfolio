// 1. TYPING ANIMATION
const textElement = document.querySelector('.typing-text');
const words = ["Creator", "Developer", "Innovator", "Tech Enthusiast"];
let wordIndex = 0, charIndex = 0, isDeleting = false;

function type() {
    const currentWord = words[wordIndex];
    textElement.textContent = isDeleting ? currentWord.substring(0, charIndex - 1) : currentWord.substring(0, charIndex + 1);
    charIndex = isDeleting ? charIndex - 1 : charIndex + 1;

    if (!isDeleting && charIndex === currentWord.length) {
        isDeleting = true; setTimeout(type, 2000);
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false; wordIndex = (wordIndex + 1) % words.length; setTimeout(type, 500);
    } else {
        setTimeout(type, isDeleting ? 100 : 200);
    }
}
document.addEventListener('DOMContentLoaded', type);

// 2. GENERATE PROJECT LIST (A to Z)
const projects = [
    "A to Z Invention","ABIT LOGIN PAGE", "ABIT Project Electric Vehicle", "Adv Clock", "Ai Tools", "Ai Faces",
    "Animated WebSlider", "ASCII Art Generator", "Atoms", "Be a Asus Lover","ASUS Frontend Website",
    "Campus Connect Dating Web", "Christmas Lights With Functional And Operating Music", "Chrome UI", "Circle Circle Me",
    "Circle of Blossoms", "Circle up Down", "CLONE JOURNEY WEBSITE", "Collage Managment System",
    "Construction Website", "Documents", "empty", "FOR YOU","Face Regonitation", "Gesture Image zoom",
    "Gesture Palm Scan", "GF GIFT", "Hacker Scammer", "Hacker Theme", "Happy Teacher Day",
    "Happy Valentine Day", "Infinite Programming","Invisticate  NyayQuest Game", "Jordus AI", "Js Clock", "Law Portal Demo",
    "Linklist", "MAGIC GIFT MESSAGE", "Ministry Of India Clone", "Motion Detection", "my Web",
    "My Own Application", "My Aradhya's Knowledge", "My Port Polio", "NFT Project", "OUR TEAM FORMATION",
    "Propose your crush", "Presentation", "Rakhi Special", "Samarth Classes", "Senapati's Creation",
    "Solar System 1", "Solar System", "Special ButterFlies", "Spinning Ball",
    "Take My Car And Give Me Money", "Task Manager Project","Truth And Evidence Based Law Portal", "The Echo of History",
    "The Amazing 3D Image Animation", "Visiting My Web", "Voice Assistant", "Wix Clone", "Zikzak","Wordfy Dictionary Application",
    "Pornhub Clone","ICIT Paper Presentation Project"
];

const projectContainer = document.getElementById('project-list');
if(projectContainer) {
    projects.forEach(proj => {
        const div = document.createElement('div');
        div.className = 'project-card';
        div.innerHTML = `
            <i class="fas fa-code" style="float:right; color:#bc13fe;"></i>
            <div class="project-title">${proj}</div>
            <div style="font-size: 0.8rem; color: #888; margin-top:5px;">Web / App Project</div>
        `;
        projectContainer.appendChild(div);
    });
}

// 3. GENERATE 45 CERTIFICATES (From Folder)
const certContainer = document.getElementById('cert-grid');
if(certContainer) {
    for (let i = 1; i <= 45; i++) {
        // This creates an <img src="certificates/cert1.jpg"> tag
        const img = document.createElement('img');
        img.src = `certificates/cert${i}.jpg`;
        img.alt = `Certificate ${i}`;
        // Add error handling just in case image is missing
        img.onerror = function() { this.style.display = 'none'; }; 
        certContainer.appendChild(img);
    }
}

// 4. PARTICLE BACKGROUND
const canvas = document.getElementById('particles');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;
let particlesArray = [];

class Particle {
    constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2;
        this.speedX = (Math.random() * 1) - 0.5;
        this.speedY = (Math.random() * 1) - 0.5;
    }
    update() {
        this.x += this.speedX; this.y += this.speedY;
        if (this.x > canvas.width || this.x < 0) this.speedX = -this.speedX;
        if (this.y > canvas.height || this.y < 0) this.speedY = -this.speedY;
    }
    draw() {
        ctx.fillStyle = 'rgba(0, 243, 255, 0.3)';
        ctx.beginPath(); ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2); ctx.fill();
    }
}
function init() { for (let i = 0; i < 80; i++) particlesArray.push(new Particle()); }
function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particlesArray.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(animate);
}
init(); animate();
window.addEventListener('resize', () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; });