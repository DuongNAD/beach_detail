import React, { useState } from 'react';
import './App.css';
import Slider from './components/Slider';
import CommentSection from './components/CommentSection';
import Sidebar from './components/SideBar';

function App() {
  const [theme, setTheme] = useState('dark');

  const toggleTheme = () => {
    setTheme(currentTheme => (currentTheme === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div className={`App ${theme}`}>
      <div className="theme-switcher">
          <button onClick={toggleTheme} aria-label="Switch theme">
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
      </div>
      
      <Slider />
      <div className="page-content">
        <div className="content-layout">
          <CommentSection />
          <Sidebar />
        </div>
      </div>
    </div>
  );
}

export default App;