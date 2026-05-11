const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');
const buttonArea = document.getElementById('buttonArea');
const result = document.getElementById('result');
const particlesContainer = document.querySelector('.particles');
// =========================
// ESCAPING NO BUTTON
// =========================
function moveButton() {
const areaWidth = buttonArea.clientWidth;
const areaHeight = buttonArea.clientHeight;
const btnWidth = noBtn.offsetWidth;
const btnHeight = noBtn.offsetHeight;
const maxX = areaWidth - btnWidth;
const maxY = areaHeight - btnHeight;
const randomX = Math.floor(Math.random() * maxX);
const randomY = Math.floor(Math.random() * maxY);
noBtn.style.left = `${randomX}px`;
noBtn.style.top = `${randomY}px`;
}
// Move on hover
noBtn.addEventListener('mouseenter', moveButton);
// Mobile support
noBtn.addEventListener('touchstart', (e) => {
e.preventDefault();
moveButton();
});

// =========================
// YES BUTTON
// =========================
const cuteImage = document.querySelector('.cute-image');

yesBtn.addEventListener('click', () => {
  // Show the requested local image when the user clicks Yes
  cuteImage.src = 'images (8).jpg';
  cuteImage.alt = 'Your selected image';

  // Hide buttons
  buttonArea.style.display = 'none';
  // Show result
  result.classList.remove('hidden');
  // Massive hearts burst
  createHeartExplosion();
});
// =========================
// HEART PARTICLES
// =========================
function createHeartExplosion() {
for (let i = 0; i < 80; i++) {
const particle = document.createElement('div');
particle.classList.add('particle');
// Random position
particle.style.left = Math.random() * window.innerWidth + 'px';
particle.style.bottom = '-20px';
// Random size
const size = Math.random() * 12 + 6;
particle.style.width = `${size}px`;
particle.style.height = `${size}px`;
// Heart style
particle.style.borderRadius = '50%';
particle.style.background = `hsl(${Math.random() * 40 + 320}, 100%,
75%)`;
// Animation duration
particle.style.animationDuration = `${Math.random() * 4 + 3}s`;
particlesContainer.appendChild(particle);
// Remove after animation
setTimeout(() => {
particle.remove();

}, 7000);
}
}
// =========================
// AMBIENT FLOATING PARTICLES
// =========================
function createAmbientParticle() {
const particle = document.createElement('div');
particle.classList.add('particle');
const size = Math.random() * 6 + 2;
particle.style.width = `${size}px`;
particle.style.height = `${size}px`;
particle.style.left = Math.random() * window.innerWidth + 'px';
particle.style.bottom = '-20px';
particle.style.background = 'rgba(255,255,255,0.7)';
particle.style.animationDuration = `${Math.random() * 6 + 6}s`;
particlesContainer.appendChild(particle);
setTimeout(() => {
particle.remove();
}, 12000);
}
// Generate particles continuously
setInterval(createAmbientParticle, 400);
// =========================
// SMALL BUTTON FLOATING EFFECT
// =========================
setInterval(() => {
yesBtn.animate(
[
{ transform: 'translateY(0px)' },
{ transform: 'translateY(-6px)' },
{ transform: 'translateY(0px)' }
],
{
duration: 1800,
easing: 'ease-in-out'
}

);
}, 1800);
