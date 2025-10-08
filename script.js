// mv-script.js
document.addEventListener('DOMContentLoaded', () => {
  const viewer = document.querySelector('#mvBox model-viewer');
  if (!viewer) {
    console.warn('model-viewer element not found (#mvBox model-viewer).');
  }

  function onProgress(event) {
    try {
      const progressBar = viewer.querySelector('.mv-progress-bar');
      const updatingBar = viewer.querySelector('.mv-update-bar');
      if (!updatingBar || !progressBar) return;
      updatingBar.style.width = `${event.detail.totalProgress * 100}%`;
      if (event.detail.totalProgress >= 1) {
        progressBar.classList.add('hide');
        viewer.removeEventListener('progress', onProgress);
      } else {
        progressBar.classList.remove('hide');
      }
    } catch (e) {
      console.error('Progress handler error', e);
    }
  }

  if (viewer) {
    // start locked: prevent interaction until unlock
    viewer.style.pointerEvents = 'none';
    viewer.addEventListener('progress', onProgress);

    // debug hooks
    viewer.addEventListener('load', () => console.info('model-viewer: model loaded'));
    viewer.addEventListener('error', (e) => console.error('model-viewer: load error', e));
  }

  const modelBox = document.getElementById('mvBox');
  const unlockOverlay = document.getElementById('mvUnlockOverlay');
  const unlockButton = document.getElementById('mvUnlockButton');

  if (unlockButton) {
    unlockButton.addEventListener('click', () => {
      // visual state
      if (modelBox) {
        modelBox.classList.remove('mv-locked');
        modelBox.classList.add('mv-unlocked');
      }

      if (viewer) {
        // allow interactions
        viewer.style.pointerEvents = 'auto';
        // remove poster (if any) so it's not covering the rendered scene
        try { viewer.removeAttribute('poster'); } catch (e) {}
        // slightly increase exposure to help visibility (tweak if needed)
        try { viewer.setAttribute('exposure', '1.2'); } catch (e) {}
      }

      if (unlockOverlay) unlockOverlay.setAttribute('aria-hidden', 'true');
      try { if (viewer) viewer.focus(); } catch (e) {}
    });
  }
});