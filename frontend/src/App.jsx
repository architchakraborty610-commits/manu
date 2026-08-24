import React from 'react';
import GuardDashboard from './components/GuardDashboard';

function App() {
  return (
    <div className="App">
      <header className="app-header">
        <div className="header-inner">
          <div className="brand-lockup">
            <span className="brand-mark" aria-hidden="true">WG</span>
            <div>
              <p className="eyebrow">Wing-to-Guard / Command layer</p>
              <h1>Security, in formation.</h1>
            </div>
          </div>
          <div className="connection-state"><span /> Live system</div>
        </div>
      </header>
      <main>
        <GuardDashboard />
      </main>
    </div>
  );
}

export default App;
