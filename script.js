// Mobile menu toggle
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('show');
});

// Close menu on link click (mobile)
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('show');
    });
});

// Contact form submission using FormSubmit AJAX
const form = document.getElementById('contactForm');
const feedback = document.getElementById('formFeedback');

async function handleSubmit(event) {
event.preventDefault();

// Get values
const name = document.getElementById('name').value.trim();
const grade = document.getElementById('grade').value.trim();
const email = document.getElementById('email').value.trim();
const phone = document.getElementById('phone').value.trim();
const curriculum = document.getElementById('curriculum').value;
const mode = document.getElementById('mode').value;

// Validate required fields
if (!name || !grade || !email || !phone || !curriculum || !mode) {
feedback.textContent = '⚠️ Please fill in all required fields.';
feedback.style.color = '#f87171';
return false;
}

// Show "sending" state
feedback.textContent = '⏳ Sending...';
feedback.style.color = '#facc15';

// Combine checked subject checkboxes into a single comma-separated value
const checkedSubjects = Array.from(
document.querySelectorAll('.checkbox-pill input[type="checkbox"]:checked')
).map(cb => cb.value).join(', ');
document.getElementById('subjectsHidden').value = checkedSubjects;

// Prepare FormData
const formData = new FormData(form);

try {
const response = await fetch(form.action, {
  method: 'POST',
  body: formData,
});

// Parse JSON response from FormSubmit
const result = await response.json();

if (response.ok && result.success) {
  feedback.textContent = '✅ Thank you for registering! We will contact you very soon.';
  feedback.style.color = '#4ade80';
  form.reset(); // clear the form
} else {
  feedback.textContent = '❌ Something went wrong. Please try again.';
  feedback.style.color = '#f87171';
}
} catch (error) {
feedback.textContent = '❌ Network error. Please check your connection.';
feedback.style.color = '#f87171';
}

// Clear feedback after 8 seconds (so they have time to read it)
setTimeout(() => {
feedback.textContent = '';
}, 8000);

return false;
}

// Attach the handler if you're not using inline onsubmit
// form.addEventListener('submit', handleSubmit);