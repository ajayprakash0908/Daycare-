import React from 'react';
import { createRoot } from 'react-dom/client';
import DaycarePage from '../DaycarePage.jsx';

createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <DaycarePage />
  </React.StrictMode>
);
