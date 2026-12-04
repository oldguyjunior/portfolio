// Browser-side deterrents for casual copying. Publicly displayed images can
// still be captured outside the page, so this is not a DRM mechanism.
function isPhotoTarget(target) {
  return target instanceof Element && Boolean(target.closest('img'));
}

document.querySelectorAll('img').forEach(image => {
  image.draggable = false;
});

document.addEventListener('contextmenu', event => {
  if (isPhotoTarget(event.target)) event.preventDefault();
});

document.addEventListener('dragstart', event => {
  if (isPhotoTarget(event.target)) event.preventDefault();
});

document.addEventListener('selectstart', event => {
  if (isPhotoTarget(event.target)) event.preventDefault();
});

document.addEventListener('auxclick', event => {
  if (isPhotoTarget(event.target)) event.preventDefault();
});

document.addEventListener('click', event => {
  if (isPhotoTarget(event.target) && (event.metaKey || event.ctrlKey || event.shiftKey)) {
    event.preventDefault();
    event.stopImmediatePropagation();
  }
}, true);

document.addEventListener('copy', event => {
  if (isPhotoTarget(event.target)) event.preventDefault();
});

document.addEventListener('keydown', event => {
  const key = event.key.toLowerCase();
  if ((event.metaKey || event.ctrlKey) && (key === 's' || key === 'o')) {
    event.preventDefault();
  }
});
