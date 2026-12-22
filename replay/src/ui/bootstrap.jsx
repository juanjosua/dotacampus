import React from 'react';
import ReactDOM from 'react-dom';

import ReDota from './ReDota.jsx';

// After an update of the site the page parts an open tab still wants are gone: load the new version, at most once a minute
window.addEventListener('unhandledrejection', ({ reason }) => {
  if (reason?.name !== 'ChunkLoadError') return;
  const last = Number(sessionStorage.getItem('chunk-reload'));
  if (Date.now() - last < 60000) return;
  sessionStorage.setItem('chunk-reload', Date.now());
  window.location.reload();
});

const container = document.querySelector('#container');
ReactDOM.render(<ReDota />, container);
