const links = [...document.querySelectorAll('.poetry-index nav a')];
const poems = [...document.querySelectorAll('.poetry-reading article')];

function showPoem() {
  const selected = poems.find(poem => '#' + poem.id === location.hash) ?? poems[0];
  for (const poem of poems) poem.hidden = poem !== selected;
  for (const link of links) {
    if (link.hash === '#' + selected.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}

addEventListener('hashchange', () => {
  showPoem();
  if (matchMedia('(max-width: 700px)').matches) {
    poems.find(poem => !poem.hidden).scrollIntoView();
  }
});
showPoem();
