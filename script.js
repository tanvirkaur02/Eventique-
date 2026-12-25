// Eventique front-end interactions
document.addEventListener('DOMContentLoaded', function () {
  // Gallery category filtering
  const filterButtons = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  filterButtons.forEach(function (button) {
    button.addEventListener('click', function () {
      const selected = button.getAttribute('data-filter');
      filterButtons.forEach(btn => btn.classList.remove('active'));
      button.classList.add('active');
      galleryItems.forEach(function (item) {
        const category = item.getAttribute('data-category');
        item.classList.toggle('hide', selected !== 'all' && selected !== category);
      });
    });
  });

  // Booking enquiry demo form
  const bookingForm = document.getElementById('bookingForm');
  if (bookingForm) {
    bookingForm.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!bookingForm.checkValidity()) {
        bookingForm.reportValidity();
        return;
      }
      document.getElementById('bookingMessage').textContent =
        'Thank you! Your enquiry has been prepared. This demo does not send or store bookings.';
      bookingForm.reset();
    });
  }

  // Contact form demo
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();
      if (!contactForm.checkValidity()) {
        contactForm.reportValidity();
        return;
      }
      document.getElementById('contactMessage').textContent =
        'Thank you for reaching out! This is a front-end demo; your message has not been sent.';
      contactForm.reset();
    });
  }
});