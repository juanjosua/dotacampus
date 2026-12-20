import extract from '../lib/coach/extract.js';

// Parses a whole replay off the main thread (about 20 s for a 30-minute game) and posts the dossier back
self.addEventListener('message', (message) => {
  try {
    const dossier = extract(message.data, {
      onProgress: (fraction) => self.postMessage({ type: 'progress', fraction }),
    });
    self.postMessage({ type: 'complete', dossier });
  } catch (error) {
    self.postMessage({ type: 'error', message: String(error?.stack || error) });
  }
});
