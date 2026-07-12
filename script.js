const toggle = document.getElementById('navToggle');
const nav = document.getElementById('siteNav');
toggle.addEventListener('click', () => {
    nav.classList.toggle('open');
    toggle.textContent = nav.classList.contains('open') ? 'Close' : 'Menu';
});
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    nav.classList.remove('open');
    toggle.textContent = 'Menu';
}));

const form = document.getElementById('testDriveForm');
const confirmMsg = document.getElementById('confirmMsg');
form.addEventListener('submit', (e) => {
    e.preventDefault();
    confirmMsg.style.display = 'block';
    form.querySelector('.submit-btn').textContent = 'Request Sent';
    form.querySelector('.submit-btn').disabled = true;
});

document.getElementById('tdate').min = new Date().toISOString().split('T')[0];