import React, { Suspense } from 'react';
import Background3D from './components/Background3D';
import PortfolioContent from './components/PortfolioContent';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <Suspense fallback={<div className="loading">Loading 3D Scene...</div>}>
        <Background3D />
      </Suspense>
      <PortfolioContent />
    </div>
  );
}

export default App;
