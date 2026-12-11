(() => {
  const track = document.querySelector('#demo-track');
  const controls = document.querySelector('.demo-controls');
  if (!track || !controls) return;
  const cards = Array.from(track.querySelectorAll('.work-card'));
  const [previous, next] = controls.querySelectorAll('button[data-demo-direction]');
  if (!previous || !next || !cards.length) return;
  controls.hidden = false;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const limit = () => Math.max(0, track.scrollWidth - track.clientWidth);
  const position = card => card.getBoundingClientRect().left - cards[0].getBoundingClientRect().left;
  const update = () => {
    previous.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft >= limit() - 2;
  };
  function move(direction) {
    const left = track.scrollLeft;
    const offsets = cards.map(position);
    const target = direction > 0
      ? offsets.find(value => value > left + 2)
      : offsets.reverse().find(value => value < left - 2);
    track.scrollTo({
      left: Math.max(0, Math.min(target ?? (direction > 0 ? limit() : 0), limit())),
      behavior: reduced.matches ? 'instant' : 'smooth'
    });
  }
  previous.addEventListener('click', () => move(-1));
  next.addEventListener('click', () => move(1));
  track.addEventListener('scroll', update, { passive: true });
  track.addEventListener('keydown', event => {
    if (event.target !== track || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      move(event.key === 'ArrowLeft' ? -1 : 1);
    }
  });
  window.addEventListener('resize', update);
  update();
})();
