// 1. Mobile menu
const menuBtn = document.getElementById('menuBtn');
const nav = document.getElementById('nav');
menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});
nav.addEventListener('click', e => {
  if (e.target.tagName === 'A') {
    nav.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', false);
  }
});

// 2. Moisture demo
const slider = document.getElementById('moisture');
const plant = document.getElementById('plant');
const soil = document.getElementById('soil');
const valueEl = document.getElementById('moistureValue');
const msgEl = document.getElementById('moistureMsg');

function updateDemo() {
  const v = Number(slider.value);
  valueEl.textContent = v + '%';
  soil.style.height = (20 + v * 0.6) + '%';
  soil.style.background = v < 30 ? '#8A6A4F' : '#5B3A29';
  if (v < 30) {
    plant.dataset.state = 'dry';
    msgEl.textContent = 'Thirsty. Sprout sends you a message now.';
  } else if (v > 80) {
    plant.dataset.state = 'wet';
    msgEl.textContent = 'Plenty of water. Skip the next watering.';
  } else {
    plant.dataset.state = 'ok';
    msgEl.textContent = 'Happy and hydrated. Nothing to do.';
  }
}
slider.addEventListener('input', updateDemo);
updateDemo();

// 3. Buy box
const PRICE = 29;
let qty = 1;
let color = 'Moss';
const qtyEl = document.getElementById('qty');
const totalEl = document.getElementById('total');
const savingEl = document.getElementById('saving');
const noteEl = document.getElementById('buyNote');

function updateTotal() {
  const discount = qty >= 3 ? 0.1 : 0;
  qtyEl.textContent = qty;
  totalEl.textContent = '$' + (qty * PRICE * (1 - discount)).toFixed(2).replace('.00', '');
  savingEl.textContent = discount ? '(10% off for 3 or more)' : '';
}
document.getElementById('plus').addEventListener('click', () => { if (qty < 10) qty++; updateTotal(); });
document.getElementById('minus').addEventListener('click', () => { if (qty > 1) qty--; updateTotal(); });

document.getElementById('swatches').addEventListener('click', e => {
  const btn = e.target.closest('.swatch');
  if (!btn) return;
  document.querySelectorAll('.swatch').forEach(s => {
    s.classList.remove('is-active');
    s.setAttribute('aria-pressed', false);
  });
  btn.classList.add('is-active');
  btn.setAttribute('aria-pressed', true);
  color = btn.dataset.color;
});

document.getElementById('buyBtn').addEventListener('click', () => {
  noteEl.textContent = `Added ${qty} × Sprout (${color}) to your cart. Total ${totalEl.textContent}.`;
});

// 4. Sign-up form
const form = document.getElementById('signupForm');
const email = document.getElementById('email');
const formMsg = document.getElementById('formMsg');

form.addEventListener('submit', e => {
  e.preventDefault();
  const ok = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim());
  email.classList.toggle('invalid', !ok);
  if (!ok) {
    formMsg.textContent = 'Enter a valid email address, like you@example.com.';
    return;
  }
  formMsg.textContent = `Signed up. We'll write to ${email.value.trim()} at launch.`;
  form.reset();
});