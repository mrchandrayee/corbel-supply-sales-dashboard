// Transcribed from the readable `main.ts` code panel in the supplied video.
themeBtn.addEventListener('click', () => {
  const root = document.documentElement;
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  const r = themeBtn.getBoundingClientRect();
  const x = r.left + r.width / 2, y = r.top + r.height / 2;
  const end = Math.hypot(
    Math.max(x, innerWidth - x),
    Math.max(y, innerHeight - y)
  );

  document.startViewTransition(() => {
    root.dataset.theme = next;
  }).ready.then(() => root.animate({
    clipPath: [
      `circle(0px at ${x}px ${y}px)`,
      `circle(${end}px at ${x}px ${y}px)`,
    ]
  }, {
    duration: 620,
    pseudoElement: '::view-transition-new(root)'
  }));
});
