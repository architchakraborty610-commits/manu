import React, { useState, useEffect } from 'react';

const GuardDashboard = () => {
  const [guards, setGuards] = useState([]);
  const [loading, setLoading] = useState(true);
  const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5000';

  // Simulation fallback dataset if backend isn't instantly bound
  useEffect(() => {
    fetch(`${apiUrl}/api/guards`)
      .then((res) => res.json())
      .then((data) => {
        setGuards(data);
        setLoading(false);
      })
      .catch((err) => {
        console.log('Using simulated workspace state...');
        setGuards([
          { _id: '1', name: 'Alpha-Wing Sentinel', wingSector: 'Sector NW-01', status: 'Active' },
          { _id: '2', name: 'Beta-Shield System', wingSector: 'Sector SE-04', status: 'Standby' }
        ]);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="loader"><span className="loader-pulse" /> Synchronizing guard protocols...</div>;

  const activeGuards = guards.filter((guard) => guard.status.toLowerCase() === 'active').length;
  const standbyGuards = guards.filter((guard) => guard.status.toLowerCase() === 'standby').length;

  return (
    <div className="dashboard-container">
      <section className="dashboard-intro">
        <div>
          <p className="eyebrow">Operational overview / 24 Aug 2026</p>
          <h2>Active security sectors</h2>
          <p className="intro-copy">A clear view of every guard in the network, from deployment to readiness.</p>
        </div>
        <div className="signal-orbit" aria-hidden="true"><span>SYS<br />OK</span></div>
      </section>
      <section className="stats" aria-label="Guard network summary">
        <div className="stat stat-primary"><span>Total guards</span><strong>{guards.length.toString().padStart(2, '0')}</strong><small>Registered in network</small></div>
        <div className="stat"><span>Active now</span><strong>{activeGuards.toString().padStart(2, '0')}</strong><small><i className="status-dot active" />Ready and deployed</small></div>
        <div className="stat"><span>On standby</span><strong>{standbyGuards.toString().padStart(2, '0')}</strong><small><i className="status-dot standby" />Awaiting assignment</small></div>
      </section>
      <div className="section-heading">
        <h3>Guard registry</h3>
        <span>{guards.length} {guards.length === 1 ? 'unit' : 'units'} monitored</span>
      </div>
      <div className="grid">
        {guards.map((guard) => (
          <div key={guard._id} className={`card status-${guard.status.toLowerCase()}`}>
            <div className="card-topline"><span className="unit-id">ID / {guard._id.padStart(2, '0')}</span><span className="badge">{guard.status}</span></div>
            <h3>{guard.name}</h3>
            <p className="deployment"><span className="location-pin" aria-hidden="true">+</span>{guard.wingSector}</p>
            <div className="card-footer"><span>Signal integrity</span><strong>100%</strong></div>
            <div className="signal-bar"><span /></div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default GuardDashboard;
