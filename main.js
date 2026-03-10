/* =====================================================
   NOK AIR — main.js
   Vanilla JS interactions
   ===================================================== */

// ── Tab switching (widget) ────────────────────────────
document.querySelectorAll('.w-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.w-tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
  });
});

// ── Trip type pills ───────────────────────────────────
document.querySelectorAll('.trip-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.trip-btn').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
  });
});

// ── Swap button rotation ──────────────────────────────
const swapBtn = document.getElementById('swapBtn');
if (swapBtn) {
  let swapped = false;
  swapBtn.addEventListener('click', () => {
    swapped = !swapped;
    swapBtn.querySelector('.swap-icon').style.transform = swapped ? 'rotate(180deg)' : 'rotate(0deg)';
  });
}

// ── Miles toggle switch ───────────────────────────────
const milesToggle = document.getElementById('milesToggle');
if (milesToggle) {
  milesToggle.addEventListener('click', () => {
    const sw = milesToggle.querySelector('.toggle-sw');
    sw.classList.toggle('toggled');
  });
}

// ── Scroll reveal ─────────────────────────────────────
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => {
        entry.target.classList.add('in');
      }, i * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.08 });

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));
