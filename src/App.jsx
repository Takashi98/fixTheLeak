import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar/Navbar';
import { HomePage } from './pages/HomePage/HomePage';
import { CaseStudyPage } from './pages/CaseStudyPage/CaseStudyPage';
import { Footer } from './components/Footer/Footer';

import { SmoothScrollProvider } from './components/SmoothScroll/SmoothScroll';

function App() {
  return (
    <BrowserRouter>
      <SmoothScrollProvider>
        <div className="app">
          <Navbar />
          <main>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/case-studies/:slug" element={<CaseStudyPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </SmoothScrollProvider>
    </BrowserRouter>
  );
}

export default App;
