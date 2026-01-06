// Carousel
let heroIndex = 0;



const heroImages = document.querySelectorAll('.hero img');
function showNextHero() {
    heroImages[heroIndex].classList.remove('active');
    heroIndex = (heroIndex + 1) % heroImages.length;
    heroImages[heroIndex].classList.add('active');
}
setInterval(showNextHero, 4000);

// Modal Functions
function openModal(title, imgSrc, desc) {
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalImg').src = imgSrc;
    document.getElementById('modalDesc').textContent = desc;
    document.getElementById('modal').style.display = 'flex';
}
function closeModal() {
    document.getElementById('modal').style.display = 'none';
}
window.onclick = function (event) {
    if (event.target == document.getElementById('modal')) {
        closeModal();
    }
};



// Form Validation
document.getElementById('reservationForm').addEventListener('submit', function (event) {
    event.preventDefault();
    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const partySize = document.getElementById('partySize').value;
    const date = document.getElementById('date').value;

    if (!name || !email || !phone || !partySize || !date) {
        alert('Please fill in all required fields.');
        return;
    }
    if (!/\S+@\S+\.\S+/.test(email)) {
        alert('Please enter a valid email.');
        return;
    }
    alert('Reservation request submitted! We\'ll confirm via email.');
    // Simulate submission (in real app, send to backend)
});

const toggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav");

toggle.addEventListener("click", () => {
    nav.classList.toggle("active");
});