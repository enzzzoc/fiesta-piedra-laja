const menu = document.querySelector('#menu');
const navigation = document.querySelector('#nav');
menu.hidden = false;

function toggleNavigation(open) {
  menu.setAttribute('aria-expanded', String(open));
  navigation.classList.toggle('open', open);
}

menu.addEventListener('click', () => {
  toggleNavigation(menu.getAttribute('aria-expanded') === 'false');
});
navigation.addEventListener('click', (event) => {
  if (event.target.closest('a')) toggleNavigation(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    toggleNavigation(false);
    menu.focus();
  }
});

const days = document.querySelectorAll('.nights button');
const selectedDay = document.querySelector('#selected-day');
for (const button of days) {
  button.addEventListener('click', () => {
    for (const day of days) day.setAttribute('aria-pressed', String(day === button));
    selectedDay.textContent = button.dataset.day;
  });
}

const startTime = new Date('2027-02-05T00:00:00-03:00').getTime();
const units = { days: 86400, hours: 3600, minutes: 60, seconds: 1 };
const digits = Object.entries(units).map(([id, unit]) => ({
  element: document.getElementById(id), unit,
}));
let interval;

function updateCountdown() {
  let remaining = Math.ceil((startTime - Date.now()) / 1000);
  if (remaining <= 0) {
    document.querySelector('#counter').hidden = true;
    document.querySelector('#count-end').hidden = false;
    clearInterval(interval);
    return;
  }
  for (const { element, unit } of digits) {
    element.textContent = String(Math.floor(remaining / unit)).padStart(2, '0');
    remaining %= unit;
  }
}

interval = setInterval(updateCountdown, 1000);
updateCountdown();
