(function () {
  // Demo videos: big play button first, native controls once playing
  document.querySelectorAll('.player').forEach(function (player) {
    const video = player.querySelector('video');
    const play = document.createElement('button');
    play.type = 'button';
    play.className = 'play';
    play.setAttribute('aria-label', 'Play ' + video.getAttribute('aria-label'));
    play.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.500v13a1 1 0 0 0 1.500.86l10.500-6.500a1 1 0 0 0 0-1.720L9.500 4.640A1 1 0 0 0 8 5.500z"/></svg>';
    video.controls = false;
    player.appendChild(play);

    play.addEventListener('click', function () { video.play(); });
    video.addEventListener('play', function () {
      document.querySelectorAll('.player video').forEach(function (other) {
        if (other !== video) other.pause();
      });
      const hadFocus = document.activeElement === play;
      video.controls = true;
      player.classList.add('started');
      if (hadFocus) video.focus();
    });
  });

  // Project carousel arrows
  const rail = document.querySelector('.rail');
  const arrows = document.querySelectorAll('.arrows button');
  function update() {
    const max = rail.scrollWidth - rail.clientWidth;
    arrows[0].disabled = rail.scrollLeft <= 2;
    arrows[1].disabled = rail.scrollLeft >= max - 2;
  }
  arrows.forEach(function (button) {
    button.addEventListener('click', function () {
      const step = rail.querySelector('.work').offsetWidth + 16;
      rail.scrollBy({ left: step * Number(button.dataset.dir), behavior: 'smooth' });
    });
  });
  rail.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
})();
