const player = document.querySelector('.player');
const video = player.querySelector('.viewer');
const progress = player.querySelector('.progress');
const progressBar = player.querySelector('.progress__filled');
const toggle = player.querySelector('.toggle');
const skipButtons = player.querySelectorAll('[data-skip]');
const ranges = player.querySelectorAll('.player__slider');

// Initialize progress bar at 0%
progressBar.style.flexBasis = '0%';
progressBar.style.width = '0%';

function togglePlay() {
  if (video.paused) {
    video.play().catch((err) => console.error('Playback failed:', err));
  } else {
    video.pause();
  }
}

function updateButton() {
  toggle.textContent = this.paused ? '►' : '❚ ❚';
}

function skip() {
  video.currentTime += parseFloat(this.dataset.skip);
}

function handleRangeUpdate() {
  video[this.name] = parseFloat(this.value);
}

function handleProgress() {
  if (!video.duration) return;
  const percent = (video.currentTime / video.duration) * 100;
  progressBar.style.flexBasis = `${percent}%`;
  progressBar.style.width = `${percent}%`;
}

function scrub(e) {
  if (!video.duration) return;
  const scrubTime = (e.offsetX / progress.offsetWidth) * video.duration;
  video.currentTime = scrubTime;
}

// Play/Pause listeners
video.addEventListener('click', togglePlay);
video.addEventListener('play', updateButton);
video.addEventListener('pause', updateButton);
video.addEventListener('timeupdate', handleProgress);

// Error handling if video fails to load
video.addEventListener('error', () => {
  const errorMsg = document.createElement('p');
  errorMsg.className = 'player__error';
  errorMsg.textContent = 'Error: Unable to load video.';
  errorMsg.style.cssText = 'color: white; font-size: 16px; text-align: center; padding: 16px;';
  player.appendChild(errorMsg);
});

toggle.addEventListener('click', togglePlay);

skipButtons.forEach((button) => button.addEventListener('click', skip));

ranges.forEach((range) => {
  range.addEventListener('change', handleRangeUpdate);
  range.addEventListener('input', handleRangeUpdate);
});

// Progress bar click & drag scrubbing
let mousedown = false;
progress.addEventListener('click', scrub);
progress.addEventListener('mousemove', (e) => mousedown && scrub(e));
progress.addEventListener('mousedown', () => (mousedown = true));
progress.addEventListener('mouseup', () => (mousedown = false));