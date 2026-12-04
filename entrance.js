const portrait = document.querySelector('.portrait');
const enter = document.querySelector('.entrance-type a');
const revealPortrait = () => document.body.classList.remove('portrait-unavailable');

portrait.addEventListener('load', revealPortrait, { once: true });
if (portrait.complete && portrait.naturalWidth) revealPortrait();

enter.addEventListener('click', (event) => {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
      event.altKey || event.shiftKey || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  event.preventDefault();
  if (document.body.classList.contains('leaving')) return;
  document.body.classList.add('leaving');
  const transitionTime = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--transition-time'));
  setTimeout(() => location.assign(enter.href), transitionTime);
});
addEventListener('pageshow', () => document.body.classList.remove('leaving'));
