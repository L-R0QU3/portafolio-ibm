// Scroll reveal
const obs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      obs.unobserve(e.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal').forEach(el => obs.observe(el));

// Add recommendation
function addRecommendation() {
  const name = document.getElementById('rec-name').value.trim();
  const message = document.getElementById('rec-message').value.trim();
  if (!message) return;

  const list = document.getElementById('rec-list');
  const li = document.createElement('li');
  li.className = 'recommendation';
  li.textContent = name ? `"${message}" — ${name}` : `"${message}"`;
  list.appendChild(li);

  document.getElementById('rec-name').value = '';
  document.getElementById('rec-message').value = '';
  showPopup(true);
}

// Popup
function showPopup(show) {
  const popup = document.getElementById('popup');
  if (show) {
    popup.classList.add('active');
  } else {
    popup.classList.remove('active');
  }
}

// Attach event listener to the button
document.getElementById('recommend_btn').addEventListener('click', addRecommendation);