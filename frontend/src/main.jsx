import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.jsx';
import './index.css';
import { applyRandomPalette } from './utils/applyPalette.js';

// Inject a random color palette onto :root BEFORE first render
// so there is no flash of default colors.
const paletteName = applyRandomPalette();
console.info(`[palette] loaded: ${paletteName}`);

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
