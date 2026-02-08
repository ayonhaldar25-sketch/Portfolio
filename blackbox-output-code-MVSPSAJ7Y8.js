// script.js
let currentFace = 'front';

function rotateCube(target) {
    const cube = document.querySelector('.cube');
    switch (target) {
        case 'show-about':
            cube.style.transform = 'rotateY(180deg)';
            currentFace = 'back';
            break;
        case 'show-skills':
            cube.style.transform = 'rotateY(90deg)';
            currentFace = 'right';
            break;
        case 'show-projects':
            cube.style.transform = 'rotateY(-90deg)';
            currentFace = 'left';
            break;
        case 'show-contact':
            cube.style.transform = 'rotateX(90deg)';
            currentFace = 'top';
            break;
        case 'show-fun-fact':
            cube.style.transform = 'rotateX(-90deg)';
            currentFace = 'bottom';
            break;
        case 'show-hero':
            cube.style.transform = 'rotateY(0deg) rotateX(0deg)';
            currentFace = 'front';
            break;
    }
}

// Add navigation buttons dynamically for better UX
document.addEventListener('DOMContentLoaded', () => {
    const hero = document.querySelector('.hero');
    hero.innerHTML += `
        <div class="nav-buttons">
            <button onclick="rotateCube('show-about')">About</button>
            <button onclick="rotateCube('show-skills')">Skills</button>
            <button onclick="rotateCube('show-projects')">Projects</button>
            <button onclick="rotateCube('show-contact')">Contact</button>
            <button onclick="rotateCube('show-fun-fact')">Fun Fact</button>
        </div>
    `;
    const navButtons = document.querySelectorAll('.nav-buttons button');
    navButtons.forEach(btn => {
        btn.style.margin = '5px';
        btn.style.background = 'rgba(255, 255, 255, 0.2)';
        btn.style.border = 'none';
        btn.style.padding = '8px 15px';
        btn.style.borderRadius = '20px';
        btn.style.cursor = 'pointer';
        btn.style.transition = 'background 0.3s ease';
        btn.addEventListener('mouseover', () => btn.style.background = 'rgba(255, 255, 255, 0.4)');
        btn.addEventListener('mouseout', () => btn.style.background = 'rgba(255, 255, 255, 0.2)');
    });
});