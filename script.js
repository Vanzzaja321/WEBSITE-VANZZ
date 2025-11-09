// Efek bintang halus di background
const starsContainer = document.querySelector('.stars');
for (let i = 0; i < 80; i++) {
  const s = document.createElement('span');
  s.style.top = Math.random() * 100 + '%';
  s.style.left = Math.random() * 100 + '%';
  s.style.animationDelay = (Math.random() * 3) + 's';
  s.style.width = Math.random() * 2 + 'px';
  s.style.height = s.style.width;
  starsContainer.appendChild(s);
}

// Tombol popup aktif & bisa diklik
const popupBtn = document.getElementById('popupBtn');
popupBtn.addEventListener('click', () => {
  const popup = document.getElementById('popup');
  popup.style.transition = "all 0.7s ease";
  popup.style.opacity = "0";
  popup.style.transform = "scale(1.1)";
  setTimeout(() => popup.style.display = "none", 600);
});
