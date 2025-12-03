import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

// CSS is now loaded from public/index.html, no import needed here

createRoot(document.getElementById('root')).render(<App />);
