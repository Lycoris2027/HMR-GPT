const video = document.querySelector('video');
const chapters = [...document.querySelectorAll('[data-time]')];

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

const figures = {
  examples: document.querySelector('figcaption').textContent,
  occlusion: 'Compare the raised hand, the dancers’ overlapping arms, the boxer behind the ropes and the surfer partly outside the frame.',
  motion: 'The overhead views show how far the person travels. The panels below each clip show the same movement in 3D, including the return path and changes in height.',
  webster: 'The five columns follow a front flip from approach to recovery. Look at the hand near the ground and the orientation of the torso during inversion.'
};
const tabs = document.querySelectorAll('[data-figure]');
const comparison = document.querySelector('figure a');
for (const tab of tabs) {
  tab.addEventListener('click', () => {
    const name = tab.dataset.figure;
    for (const item of tabs) item.setAttribute('aria-pressed', String(item === tab));
    comparison.href = 'assets/' + name + '.webp';
    const img = comparison.querySelector('img');
    img.src = comparison.href;
    img.alt = tab.textContent + ' comparison of raw and refined motion';
    document.querySelector('figcaption').textContent = figures[name];
  });
}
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
    largeImage.src = link.href;
    largeImage.alt = link.querySelector('img').alt;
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
