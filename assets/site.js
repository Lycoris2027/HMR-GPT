const video = document.querySelector('video');
const chapters = [...document.querySelectorAll('[data-time]')];

const menu = document.querySelector('#menu');
function closeMenu() {
  menu.setAttribute('aria-expanded', 'false');
}
menu.addEventListener('click', () => {
  menu.setAttribute('aria-expanded', menu.getAttribute('aria-expanded') !== 'true');
});
document.querySelector('#sections').addEventListener('click', closeMenu);
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    closeMenu();
    menu.focus();
  }
});

const start = document.querySelector('#start');
start.hidden = false;
start.addEventListener('click', () => playFrom(0));
video.addEventListener('play', () => { start.hidden = true; });

function playFrom(seconds) {
  video.currentTime = seconds;
  video.play().catch(() => video.focus());
}
document.querySelector('.watch').addEventListener('click', () => playFrom(0));
for (const chapter of chapters) {
  chapter.addEventListener('click', () => {
    playFrom(Number(chapter.dataset.time));
    video.scrollIntoView({ block: 'center' });
  });
}
function highlightChapter() {
  const selected = chapters.filter(button => Number(button.dataset.time) <= video.currentTime).pop();
  for (const button of chapters) {
    if (button === selected) button.setAttribute('aria-current', 'true');
    else button.removeAttribute('aria-current');
  }
}
video.addEventListener('timeupdate', highlightChapter);
highlightChapter();

const dialog = document.querySelector('dialog');
const viewport = dialog.querySelector('.viewport');
const largeImage = viewport.querySelector('img');
const sizeButton = document.querySelector('#size');
function setZoom(expanded) {
  viewport.classList.toggle('expanded', expanded);
  sizeButton.textContent = expanded ? 'Fit to screen' : 'Zoom in';
  viewport.scrollTo(0, 0);
}
for (const link of document.querySelectorAll('.zoom')) {
  link.addEventListener('click', event => {
    if (!dialog.showModal || event.ctrlKey || event.metaKey) return;
    event.preventDefault();
    largeImage.alt = link.querySelector('img').alt;
    largeImage.src = link.href;
    dialog.showModal();
    setZoom(false);
  });
}
function toggleZoom() { setZoom(!viewport.classList.contains('expanded')); }
sizeButton.addEventListener('click', toggleZoom);
largeImage.addEventListener('click', toggleZoom);
document.querySelector('#close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});

const copyButton = document.querySelector('#copy');
copyButton.addEventListener('click', async () => {
  const block = document.querySelector('code');
  try {
    await navigator.clipboard.writeText(block.textContent);
    copyButton.textContent = 'Copied';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(block);
    window.getSelection().removeAllRanges();
    window.getSelection().addRange(range);
    copyButton.textContent = document.execCommand('copy') ? 'Copied' : 'Text selected';
  }
  setTimeout(() => { copyButton.textContent = 'Copy BibTeX'; }, 2000);
});
