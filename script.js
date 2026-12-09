// Keep the footer year current
document.getElementById('yr').textContent = new Date().getFullYear();

// Hide project screenshots that fail to load (replaces the inline onerror handlers)
document.querySelectorAll('img.shot').forEach(function (img) {
  function hide() { img.style.display = 'none'; }
  img.addEventListener('error', hide);
  if (img.complete && img.naturalWidth === 0) hide();
});
