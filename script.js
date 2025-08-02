/* ---------- CHAVE DE ARMAZENAMENTO ---------- */
const storageKey = 'dogReviews-v2';

/* ---------- ELEMENTOS ---------- */
const form   = document.getElementById('reviewForm');
const listEl = document.getElementById('reviewList');
const barkAudio = document.getElementById('barkSound'); // 🎵 Novo elemento

/* ---------- FUNÇÕES ---------- */
function sanitize(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function renderReview({ text, rating }) {
  const item = document.createElement('div');
  item.className = 'review-item';
  item.innerHTML = `
    <p class="review-stars">${'★'.repeat(rating)}${'☆'.repeat(5 - rating)}</p>
    <p>${sanitize(text)}</p>`;
  listEl.prepend(item);
}

function loadReviews() {
  const reviews = JSON.parse(localStorage.getItem(storageKey) || '[]');
  listEl.innerHTML = '';
  reviews.forEach(renderReview);
}

function playBark() {
  if (barkAudio) {
    barkAudio.currentTime = 0; // reinicia o áudio se já tiver tocado
    barkAudio.play();
  }
}

/* ---------- EVENTOS ---------- */
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const rating = parseInt(form.rating.value, 10);
  const text   = form.querySelector('#comment').value.trim();
  if (!rating || !text) return;

  const newReview = { rating, text };
  const reviews = JSON.parse(localStorage.getItem(storageKey) || '[]');
  reviews.push(newReview);
  localStorage.setItem(storageKey, JSON.stringify(reviews));
  renderReview(newReview);
  playBark(); // 🔊 Toca o latido após a avaliação
  form.reset();
});

/* ---------- INICIALIZA ---------- */
loadReviews();
