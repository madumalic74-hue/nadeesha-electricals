// 1. Navigation Smooth Scroll
document.querySelectorAll('nav a').forEach((anchor) => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');

    if (href && href.startsWith('#') && href.length > 1) {
      e.preventDefault();
      const targetElement = document.querySelector(href);

      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }
    }
  });
});

// 2. Scroll Fade-In Animation
document.addEventListener('DOMContentLoaded', () => {
  const fadeSections = document.querySelectorAll('.fade-in-section');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.12,
      }
    );

    fadeSections.forEach((section) => observer.observe(section));
  } else {
    // Fallback for older browsers
    fadeSections.forEach((section) => section.classList.add('is-visible'));
  }
});

// 3. Send Quote Request to WhatsApp
function sendToWhatsApp(event) {
  event.preventDefault();

  const name = document.getElementById('custName').value.trim();
  const phone = document.getElementById('custPhone').value.trim();
  const location = document.getElementById('custLocation').value.trim();
  const message = document.getElementById('custMsg').value.trim();

  if (!name || !phone || !location || !message) {
    alert('Please fill in all required fields.');
    return;
  }

  const whatsappNumber = '94770345769';

  const rawText =
    `*New Quote Request*\n\n` +
    `*Name:* ${name}\n` +
    `*Phone:* ${phone}\n` +
    `*Location:* ${location}\n` +
    `*Service:* ${message}`;

  const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(rawText)}`;

  window.open(whatsappURL, '_blank', 'noopener,noreferrer');

  const form = document.getElementById('whatsappForm');
  if (form) {
    form.reset();
  }
}