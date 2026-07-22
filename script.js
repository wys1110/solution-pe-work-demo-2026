document.querySelectorAll('article').forEach((card) => {
  card.addEventListener('pointerenter', () => card.style.background = '#e9efd9');
  card.addEventListener('pointerleave', () => card.style.background = 'transparent');
});
