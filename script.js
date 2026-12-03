const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');

if (menuButton && nav) {
  menuButton.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
    });
  });
}

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

const dateInput = document.getElementById('date');
const bookingForm = document.getElementById('bookingForm');

if (dateInput && bookingForm) {
  const today = new Date();
  const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000)
    .toISOString().split('T')[0];
  dateInput.min = localToday;

  bookingForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!bookingForm.reportValidity()) return;

    const name = document.getElementById('customerName').value.trim();
    const service = document.getElementById('service').value;
    const date = dateInput.value;
    const time = document.getElementById('time').value;
    const feedback = document.getElementById('formFeedback');

    // Demo only: no personal data is sent, stored, or logged.
    feedback.textContent = `Thank you, ${name}. Your enquiry for ${service} on ${date} at ${time} is previewed here only. Nothing has been sent or booked.`;
    bookingForm.reset();
    dateInput.min = localToday;
  });
}


// Each gallery card runs its own independent photo slideshow.
document.querySelectorAll('.gallery-card').forEach((card) => {
  const slides = card.querySelectorAll('.gallery-slide');
  if (slides.length < 2) return;
  let activeIndex = 0;
  window.setInterval(() => {
    slides[activeIndex].classList.remove('active');
    activeIndex = (activeIndex + 1) % slides.length;
    slides[activeIndex].classList.add('active');
  }, 3500);
});
