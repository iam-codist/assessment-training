const key = 'iamcodist-fullstack-progress-v1';
const button = document.querySelector('[data-complete-lesson]');
const progress = document.querySelector('[data-track-progress]');
if (button || progress) {
  let completed = new Set();
  let storageAvailable = true;
  try {
    const saved = JSON.parse(localStorage.getItem(key) || '[]');
    if (Array.isArray(saved)) completed = new Set(saved.filter(id => /^FS\d{2}$/.test(id)));
  } catch { storageAvailable = false; }
  function render() {
    if (button) {
      const done = completed.has(button.dataset.completeLesson);
      button.hidden = false;
      button.setAttribute('aria-pressed', String(done));
      button.textContent = done ? '✓ Lesson complete — mark incomplete' : 'Mark lesson complete';
      document.querySelector('[data-completion-note]').textContent = storageAvailable ? 'Saved only in this browser.' : 'Progress is available for this page only; browser storage is unavailable.';
    }
    if (progress) {
      const links = [...document.querySelectorAll('[data-track-lesson]')];
      const count = links.filter(link => completed.has(link.dataset.trackLesson)).length;
      progress.hidden = false;
      progress.querySelector('[data-progress-count]').textContent = `${count} of ${links.length} lessons complete`;
      for (const link of links) {
        const done = completed.has(link.dataset.trackLesson);
        link.classList.toggle('is-complete', done);
        if (done) link.querySelector('.track-lesson-id').textContent = `✓ ${link.dataset.trackLesson}`;
      }
    }
  }
  button?.addEventListener('click', () => {
    const id = button.dataset.completeLesson;
    if (completed.has(id)) completed.delete(id); else completed.add(id);
    try { localStorage.setItem(key, JSON.stringify([...completed])); } catch { storageAvailable = false; }
    render();
  });
  render();
}
