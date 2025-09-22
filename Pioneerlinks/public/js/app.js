// Simple client-side helpers
document.addEventListener('DOMContentLoaded', () => {
  // Autofocus the first input on forms
  const firstInput = document.querySelector('form input');
  if (firstInput) firstInput.focus();

  // Close mobile nav on link click
  document.querySelectorAll('.nav-links a, .nav-links button').forEach((el) => {
    el.addEventListener('click', () => {
      document.body.classList.remove('nav-open');
    });
  });
});


