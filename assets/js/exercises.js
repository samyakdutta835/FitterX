'use strict';

const muscleGroups = [
  { id: 'chest', name: 'Chest', focus: 'Pressing strength', image: 'photo-1534438327276-14e5300c3a48' },
  { id: 'back', name: 'Back', focus: 'Pulling strength', image: 'photo-1581009146145-b5ef050c2e1e' },
  { id: 'lats', name: 'Lats', focus: 'Width & pulling strength', image: 'photo-1581009146145-b5ef050c2e1e' },
  { id: 'traps', name: 'Traps', focus: 'Upper-back strength', image: 'photo-1583454110551-21f2fa2afe61' },
  { id: 'shoulders', name: 'Shoulders', focus: 'Control & stability', image: 'photo-1583454110551-21f2fa2afe61' },
  { id: 'biceps', name: 'Biceps', focus: 'Elbow flexion strength', image: 'photo-1581009146145-b5ef050c2e1e' },
  { id: 'triceps', name: 'Triceps', focus: 'Pressing & arm strength', image: 'photo-1583454110551-21f2fa2afe61' },
  { id: 'forearms', name: 'Forearms', focus: 'Grip strength', image: 'photo-1583454110551-21f2fa2afe61' },
  { id: 'quads', name: 'Quads', focus: 'Knee-dominant leg strength', image: 'photo-1534258936925-c58bed479fcb' },
  { id: 'hamstrings', name: 'Hamstrings', focus: 'Posterior-chain strength', image: 'photo-1534258936925-c58bed479fcb' },
  { id: 'calves', name: 'Calves', focus: 'Ankle strength & stability', image: 'photo-1534258936925-c58bed479fcb' },
  { id: 'glutes', name: 'Glutes', focus: 'Power & mobility', image: 'photo-1518611012118-696072aa579a' },
  { id: 'abs', name: 'Abs', focus: 'Core strength & control', image: 'photo-1544367567-0f2fcb009e0b' },
  { id: 'obliques', name: 'Obliques', focus: 'Rotation & lateral stability', image: 'photo-1544367567-0f2fcb009e0b' },
  { id: 'cardio', name: 'Cardio', focus: 'Conditioning', image: 'photo-1599058945522-28d584b6f0ff' },
  { id: 'full-body', name: 'Full body', focus: 'Total-body training', image: 'photo-1534438327276-14e5300c3a48' }
];

const videoOptions = muscleGroups.flatMap((muscle) => ['men', 'women'].flatMap((audience) => ['home', 'gym'].map((location) => ({
  ...muscle, audience, location,
  url: `https://www.youtube.com/results?search_query=${encodeURIComponent(`${audience} ${location} ${muscle.name} workout follow along`)}`
}))));

const grid = document.querySelector('#video-grid');
const audienceFilter = document.querySelector('#audience-filter');
const locationFilter = document.querySelector('#location-filter');
let selectedAudience = 'all';
let selectedLocation = 'all';
const resultLabel = document.querySelector('[data-results]');
const emptyState = document.querySelector('#no-results');
const musclePills = document.querySelectorAll('[data-filter-group="muscle"] .filter-pill');
let selectedMuscle = 'all';

grid.innerHTML = videoOptions.map((video) => `
  <article class="video-card" data-muscle="${video.id}" data-audience="${video.audience}" data-location="${video.location}">
    <div class="video-image" style="--video-image:url('https://images.unsplash.com/${video.image}?auto=format&fit=crop&w=900&q=80')">
      <span class="video-play" aria-hidden="true">▶</span><span class="video-label">${video.location === 'home' ? 'NO EQUIPMENT' : 'GYM SESSION'}</span>
    </div>
    <div class="video-details"><div class="video-kicker"><span>${video.name}</span><span>${video.audience}</span></div>
      <h2>${video.name} ${video.location === 'home' ? 'at home' : 'at the gym'}</h2><p>${video.focus} · ${video.location === 'home' ? 'Minimal equipment' : 'Equipment based'}</p>
      <a href="${video.url}" target="_blank" rel="noopener noreferrer">Find a workout on YouTube <span aria-hidden="true">↗</span></a>
    </div>
  </article>`).join('');

function updateResults() {
  let count = 0;
  document.querySelectorAll('.video-card').forEach((card) => {
    const visible = (selectedMuscle === 'all' || card.dataset.muscle === selectedMuscle)
      && (selectedAudience === 'all' || card.dataset.audience === selectedAudience)
      && (selectedLocation === 'all' || card.dataset.location === selectedLocation);
    card.hidden = !visible;
    if (visible) count += 1;
  });
  resultLabel.textContent = `Showing ${count} ${count === 1 ? 'workout option' : 'workout options'}`;
  emptyState.hidden = count > 0;
}

musclePills.forEach((pill) => pill.addEventListener('click', () => {
  selectedMuscle = pill.dataset.value;
  musclePills.forEach((item) => {
    const active = item === pill;
    item.classList.toggle('is-active', active);
    item.setAttribute('aria-pressed', String(active));
  });
  updateResults();
}));
[[audienceFilter, (value) => { selectedAudience = value; }], [locationFilter, (value) => { selectedLocation = value; }]].forEach(([group, update]) => {
  group.querySelectorAll('.segment').forEach((button) => button.addEventListener('click', () => {
    update(button.dataset.value);
    group.querySelectorAll('.segment').forEach((option) => {
      const active = option === button;
      option.classList.toggle('is-selected', active);
      option.setAttribute('aria-pressed', String(active));
    });
    updateResults();
  }));
});
document.querySelector('#reset-filters').addEventListener('click', () => {
  selectedMuscle = 'all'; selectedAudience = 'all'; selectedLocation = 'all';
  [audienceFilter, locationFilter].forEach((group) => group.querySelectorAll('.segment').forEach((option) => { const active = option.dataset.value === 'all'; option.classList.toggle('is-selected', active); option.setAttribute('aria-pressed', String(active)); }));
  musclePills.forEach((pill) => { const active = pill.dataset.value === 'all'; pill.classList.toggle('is-active', active); pill.setAttribute('aria-pressed', String(active)); });
  updateResults();
});

const themeToggle = document.querySelector('[data-theme-toggle]');
const storedTheme = localStorage.getItem('fitterx-theme');
if (storedTheme === 'light') document.documentElement.dataset.theme = 'light';
function syncThemeButton() {
  const light = document.documentElement.dataset.theme === 'light';
  themeToggle.setAttribute('aria-label', light ? 'Switch to dark mode' : 'Switch to light mode');
  themeToggle.innerHTML = `<span aria-hidden="true">${light ? '☾' : '☼'}</span>`;
}
syncThemeButton();
themeToggle.addEventListener('click', () => {
  const light = document.documentElement.dataset.theme !== 'light';
  document.documentElement.dataset.theme = light ? 'light' : 'dark';
  localStorage.setItem('fitterx-theme', light ? 'light' : 'dark');
  syncThemeButton();
});
