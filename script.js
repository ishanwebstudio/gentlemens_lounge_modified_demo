
/* MOBILE NAVIGATION */

const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute(
      'aria-label',
      isOpen ? 'Close navigation' : 'Open navigation'
    );
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
    });
  });
}

/* FOOTER YEAR */

const year = document.getElementById('year');

if (year) {
  year.textContent = new Date().getFullYear();
}

/* HERO AUTOMATIC SLIDESHOW */

const heroSlides = document.querySelectorAll('.hero-slide');

let currentSlide = 0;

if (heroSlides.length > 0) {
  setInterval(() => {
    heroSlides[currentSlide].classList.remove('active');

    currentSlide = (currentSlide + 1) % heroSlides.length;

    heroSlides[currentSlide].classList.add('active');
  }, 4000);
}

/* APPOINTMENT BOOKING */

const bookingForm = document.getElementById('bookingForm');
const dateInput = document.getElementById('date');

const bookingPreview = document.getElementById('bookingPreview');
const previewDetails = document.getElementById('previewDetails');
const confirmWhatsApp = document.getElementById('confirmWhatsApp');

let appointmentMessage = '';

/* Prevent selecting past dates */

if (dateInput) {
  const today = new Date();

  const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
  ).toISOString().split('T')[0];

  dateInput.min = localToday;
}

/* PREVIEW ENQUIRY */

if (bookingForm) {
  bookingForm.addEventListener('submit', (event) => {
    event.preventDefault();

    if (!bookingForm.reportValidity()) return;

    const name = document.getElementById('customerName').value.trim();
    const phone = document.getElementById('customerPhone').value.trim();
    const service = document.getElementById('service').value;
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;

    appointmentMessage =
`Hello, The Gentlemen's Lounge!

I would like to book an appointment.

CUSTOMER DETAILS
Name: ${name}
Phone: ${phone}

APPOINTMENT DETAILS
Service: ${service}
Preferred Date: ${date}
Preferred Time: ${time}

Please confirm my appointment availability.

Thank you!`;

    previewDetails.innerHTML = `
      <p><strong>Name:</strong> ${escapeHTML(name)}</p>
      <p><strong>Phone:</strong> ${escapeHTML(phone)}</p>
      <p><strong>Service:</strong> ${escapeHTML(service)}</p>
      <p><strong>Preferred Date:</strong> ${escapeHTML(date)}</p>
      <p><strong>Preferred Time:</strong> ${escapeHTML(time)}</p>
    `;

    bookingPreview.hidden = false;

    bookingPreview.scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    });
  });
}

/* SAFE PREVIEW TEXT */

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, character => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  })[character]);
}

/* CONFIRM AND OPEN WHATSAPP */

if (confirmWhatsApp) {
  confirmWhatsApp.addEventListener('click', () => {

    if (!appointmentMessage) return;

    const whatsappNumber = '601126410410';

    const whatsappURL =
      'https://wa.me/' +
      whatsappNumber +
      '?text=' +
      encodeURIComponent(appointmentMessage);

    window.open(whatsappURL, '_blank', 'noopener,noreferrer');
  });
}
/* MOBILE TAP ANIMATIONS */
const tapElements = document.querySelectorAll(
  '.gallery-item, .package-card, .service-row, .button'
);

tapElements.forEach(element => {
  let animationTimer;

  element.addEventListener('click', () => {
    element.classList.remove('tap-active');

    void element.offsetWidth;

    element.classList.add('tap-active');

    clearTimeout(animationTimer);

    animationTimer = setTimeout(() => {
      element.classList.remove('tap-active');
    }, 1200);
  });
});
// GALLERY AUTO SLIDESHOW
document.querySelectorAll('.gallery-item').forEach((box, index) => {
  const photos = box.querySelectorAll('.gallery-photo');
  let current = 0;

  if (photos.length > 1) {
    setInterval(() => {
      photos[current].classList.remove('active');

      current = (current + 1) % photos.length;

      photos[current].classList.add('active');
    }, 3500 + (index * 500));
  }
});
