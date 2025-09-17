import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './index.css';

import Home from './pages/Home.jsx';
import About from './components/About.jsx';
import Courses from './components/Courses.jsx';
import TestAPI from './components/TestAPI.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/about" element={<About />} />
        <Route path="/test" element={<TestAPI />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
);