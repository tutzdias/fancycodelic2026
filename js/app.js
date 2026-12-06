(function () {
  'use strict';

  /* ── state ─────────────────────────────────────────── */
  let currentIndex = 0;
  let imageTimer   = null;
  let isInfo       = false;

  /* ── elements ──────────────────────────────────────── */
  const bgImage = document.getElementById('bg-image');
  const bgVideo = document.getElementById('bg-video');

  const screens = {
    desktopHome: document.getElementById('desktop-home'),
    desktopInfo: document.getElementById('desktop-info'),
    mobileHome:  document.getElementById('mobile-home'),
    mobileInfo:  document.getElementById('mobile-info'),
  };

  /* ── media cycling ─────────────────────────────────── */
  function advance() {
    currentIndex = (currentIndex + 1) % mediaPlaylist.length;
    showMedia(currentIndex);
  }

  function showMedia(index) {
    clearTimeout(imageTimer);
    const item = mediaPlaylist[index];

    if (item.type === 'video') {
      bgImage.classList.remove('active');
      bgVideo.src = item.src;
      bgVideo.load();
      bgVideo.classList.add('active');
      bgVideo.play().catch(() => {
        // autoplay blocked — advance after fallback duration
        imageTimer = setTimeout(advance, IMAGE_DURATION);
      });
      bgVideo.onended = advance;
    } else {
      bgVideo.pause();
      bgVideo.onended = null;
      bgVideo.classList.remove('active');
      bgImage.src = item.src;
      bgImage.classList.add('active');
      imageTimer = setTimeout(advance, IMAGE_DURATION);
    }
  }

  /* ── toggle Home ↔ Info ────────────────────────────── */
  function toggle() {
    isInfo = !isInfo;

    screens.desktopHome.classList.toggle('hidden', isInfo);
    screens.desktopInfo.classList.toggle('hidden', !isInfo);
    screens.mobileHome.classList.toggle('hidden', isInfo);
    screens.mobileInfo.classList.toggle('hidden', !isInfo);
  }

  /* ── init ──────────────────────────────────────────── */
  document.body.addEventListener('click', toggle);

  // Prevent double-tap zoom on mobile from firing two toggles
  document.body.addEventListener('touchend', function (e) {
    e.preventDefault();
    toggle();
  }, { passive: false });

  // Shuffle playlist on load (Fisher-Yates)
  for (let i = mediaPlaylist.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [mediaPlaylist[i], mediaPlaylist[j]] = [mediaPlaylist[j], mediaPlaylist[i]];
  }

  if (mediaPlaylist.length > 0) {
    showMedia(0);
  }
})();
