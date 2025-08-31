import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css'; // File css mặc định, có thể xóa nếu không dùng
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);