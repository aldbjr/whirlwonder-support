const movie = document.querySelector('video');
const start = document.querySelector('.player button');
movie.controls = false;
start.hidden = false;
start.addEventListener('click', () => {
  start.hidden = true;
  movie.controls = true;
  movie.focus({ preventScroll: true });
  movie.play().catch(() => { movie.controls = true; });
});
movie.addEventListener('ended', () => {
  movie.controls = false;
  movie.load();
  start.hidden = false;
});
