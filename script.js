function showPage(id, el) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  document.querySelectorAll('nav a').forEach(a => a.classList.remove('active'));
  if (el) el.classList.add('active');
  window.scrollTo(0, 0);
}
let idx = 0;
function moveSlide(d) {
  const s = document.getElementById('slides');
  idx = (idx + d + 3) % 3;
  s.style.transform = `translateX(-${idx * 100}%)`;
}
setInterval(() => moveSlide(1), 4000);
function toggleFaq(el) {
  const ans = el.nextElementSibling;
  const open = ans.style.display === 'block';
  document.querySelectorAll('.faq-a').forEach(a => a.style.display = 'none');
  ans.style.display = open ? 'none' : 'block';
}
function openLightbox(src) {
  document.getElementById('lbImg').src = src;
  document.getElementById('lightbox').style.display = 'flex';
}
function filterProps() {
  const loc = (document.getElementById('searchLoc')?.value || '').toLowerCase();
  const type = document.getElementById('filterType')?.value || 'All';
  const status = document.getElementById('filterStatus')?.value || 'All';
  document.querySelectorAll('.prop-card').forEach(card => {
    const matchLoc = !loc || card.dataset.loc.toLowerCase().includes(loc);
    const matchType = type === 'All' || card.dataset.type === type;
    const matchStatus = status === 'All' || card.dataset.status === status;
    card.style.display = (matchLoc && matchType && matchStatus) ? 'block' : 'none';
  });
}
function fav(el) { el.textContent = el.textContent === '♡' ? '❤️' : '♡'; }
document.getElementById('contactForm').addEventListener('submit', function (e) {
  e.preventDefault();
  const name = document.getElementById('name'), email = document.getElementById('email'), phone = document.getElementById('phone'), msg = document.getElementById('msg');
  document.getElementById('nameErr').textContent = name.value.trim().length < 3 ? 'Name kam se kam 3 characters ka ho' : '';
  document.getElementById('emailErr').textContent = !email.value.includes('@') ? 'Valid email likhein' : '';
  document.getElementById('phoneErr').textContent = !/^[0-9]{10,11}$/.test(phone.value) ? '10 ya 11 digit ka number likhein' : '';
  document.getElementById('msgErr').textContent = msg.value.trim().length < 10 ? 'Message kam se kam 10 characters ka ho' : '';
  if (name.value.trim().length >= 3 && email.value.includes('@') && /^[0-9]{10,11}$/.test(phone.value) && msg.value.trim().length >= 10) {
    document.getElementById('successMsg').textContent = '✅ Thank you! Your message has been sent. SkarduHub jald contact karega - 03467988091';
    this.reset();
  }
});