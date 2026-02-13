import React from 'react';
import { createRoot } from 'react-dom/client';
import './src/index.css';
import App from './App';

const container = document.getElementById('root');

if (!container) {
  console.error("Critical Error: The element with ID 'root' was not found in the DOM.");
} else {
  try {
    const root = createRoot(container);
    root.render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );
  } catch (err) {
    console.error("Failed to render React application:", err);
  }
}