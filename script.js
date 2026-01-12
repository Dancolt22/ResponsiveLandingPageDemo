// ============================
// MOBILE NAVIGATION TOGGLE
// ============================

const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

menuBtn.addEventListener('click', () => {
  // Toggle navigation visibility on small screens
  navLinks.style.display =
    navLinks.style.display === 'flex' ? 'none' : 'flex';
});
