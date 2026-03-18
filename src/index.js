import React from 'react';
import ReactDOM from 'react-dom/client';
import './i18n'; // Initialize i18next BEFORE React renders
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { RTLProvider } from './Components/RTLContext';

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <RTLProvider>
      <App />
    </RTLProvider>
  </React.StrictMode>
);
reportWebVitals();


 