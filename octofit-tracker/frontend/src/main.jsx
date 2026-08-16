import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';
import App from './App.jsx';

const codespaceName = import.meta.env.VITE_CODESPACE_NAME?.trim();

if (!codespaceName) {
  console.info('VITE_CODESPACE_NAME is not defined. Using localhost fallback for the backend API. Define it in .env.local for Codespaces support.');
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
);
