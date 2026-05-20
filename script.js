// Junior Programming School interactions: mobile menu, FAQ accordion, form validation, reveal animations.

const menuToggle = document.querySelector('.menu-toggle');
const navPanel = document.querySelector('.nav-panel');
const navLinks = document.querySelectorAll('.nav-links a, .nav-cta');
const backToTop = document.querySelector('.back-to-top');
const contactForm = document.querySelector('#contactForm');
const formStatus = document.querySelector('#formStatus');
const year = document.querySelector('#year');

if (year) {
  year.textContent = new Date().getFullYear();
}

function closeMenu() {
  menuToggle?.classList.remove('open');
  navPanel?.classList.remove('open');
  menuToggle?.setAttribute('aria-expanded', 'false');
}

menuToggle?.addEventListener('click', () => {
  const isOpen = navPanel.classList.toggle('open');
  menuToggle.classList.toggle('open', isOpen);
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener('click', closeMenu);
});

// FAQ accordion
const faqItems = document.querySelectorAll('.faq-item');
faqItems.forEach((item) => {
  const question = item.querySelector('.faq-question');
  const answer = item.querySelector('.faq-answer');

  question.addEventListener('click', () => {
    const isActive = item.classList.contains('active');

    faqItems.forEach((otherItem) => {
      otherItem.classList.remove('active');
      const otherAnswer = otherItem.querySelector('.faq-answer');
      if (otherAnswer) otherAnswer.style.maxHeight = null;
    });

    if (!isActive) {
      item.classList.add('active');
      answer.style.maxHeight = `${answer.scrollHeight}px`;
    }
  });
});

// Back-to-top button
window.addEventListener('scroll', () => {
  const showButton = window.scrollY > 600;
  backToTop?.classList.toggle('show', showButton);
});

backToTop?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Active nav link highlighting
const sections = document.querySelectorAll('main section[id]');
const headerObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      document.querySelectorAll('.nav-links a').forEach((link) => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });

sections.forEach((section) => headerObserver.observe(section));

// Reveal animations
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((element) => revealObserver.observe(element));

// Contact form frontend validation. Static site only; no backend submission.
contactForm?.addEventListener('submit', (event) => {
  event.preventDefault();

  const fields = contactForm.elements;
  const name = fields.name.value.trim();
  const phone = fields.phone.value.trim();
  const student = fields.student.value.trim();
  const message = fields.message.value.trim();
  const phonePattern = /^(\+?88)?01[3-9]\d{8}$/;

  formStatus.className = 'form-status';

  if (!name || !phone || !student || !message) {
    formStatus.textContent = 'Please fill in all fields before submitting.';
    formStatus.classList.add('error');
    return;
  }

  if (!phonePattern.test(phone.replace(/\s|-/g, ''))) {
    formStatus.textContent = 'Please enter a valid Bangladeshi phone number.';
    formStatus.classList.add('error');
    return;
  }

  const whatsappMessage = encodeURIComponent(
    `Hello Junior Programming School,%0A%0AName: ${name}%0APhone: ${phone}%0AStudent: ${student}%0AMessage: ${message}`
  );

  formStatus.textContent = 'Thank you! Your message is ready. Opening WhatsApp to send it directly.';
  formStatus.classList.add('success');

  setTimeout(() => {
    window.open(`https://wa.me/8801752832937?text=${whatsappMessage}`, '_blank', 'noopener');
    contactForm.reset();
  }, 550);
});
