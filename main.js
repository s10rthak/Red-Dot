// Mobile menu toggle
const menuBtn = document.querySelector('.menu-btn');
const nav = document.querySelector('#nav');
menuBtn.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuBtn.setAttribute('aria-expanded', open);
});

// "Open now" indicator, using India time and the owner's lunch/dinner hours
function showOpenStatus() {
  const el = document.getElementById('open-now');
  if (!el) return;
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Kolkata', hour: '2-digit', minute: '2-digit', hour12: false
  }).formatToParts(new Date());
  const get = type => Number(parts.find(p => p.type === type).value);
  const now = (get('hour') % 24) * 60 + get('minute');
  const slots = [[690, 900, '11:30 am'], [1110, 1380, '6:30 pm']]; // minutes from midnight
  if (slots.some(s => now >= s[0] && now < s[1])) {
    el.textContent = 'Open now for orders';
    return;
  }
  const next = slots.find(s => now < s[0]) || slots[0];
  el.textContent = 'Closed right now. Opens at ' + next[2] + '.';
}
showOpenStatus();

// Menu page: filter dishes by veg / non-veg
document.querySelectorAll('.filter').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter').forEach(b => b.setAttribute('aria-pressed', b === btn));
    const want = btn.dataset.filter;
    document.querySelectorAll('.menu-item').forEach(item => {
      item.hidden = want !== 'all' && item.dataset.type !== want;
    });
  });
});
