import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import './Sidebar.css';

const Sidebar = ({ tabs, activeTab, onTabChange }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Mobile toggle button */}
      <button 
        className="sidebar-toggle"
        onClick={() => setIsOpen(!isOpen)}
        style={{
          position: 'fixed',
          top: '1rem',
          left: '1rem',
          zIndex: 1000,
          background: 'var(--primary)',
          color: 'white',
          border: 'none',
          borderRadius: '0.375rem',
          padding: '0.5rem',
          display: 'none',
          cursor: 'pointer'
        }}
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      <aside className={`sidebar ${isOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <h2>
            <span role="img" aria-label="rocket">🚀</span>
            Code Visualizer
          </h2>
        </div>
        
        <nav className="sidebar-nav">
          {tabs.map(tab => (
            <div
              key={tab.id}
              className={`sidebar-tab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => {
                onTabChange(tab.id);
                setIsOpen(false);
              }}
            >
              {tab.icon}
              <span>{tab.label}</span>
            </div>
          ))}
        </nav>
        
        <div className="sidebar-footer">
          <div className="stats">
            <div className="stat-item">
              <span className="stat-label">Steps</span>
              <span className="stat-value">0</span>
            </div>
            <div className="stat-item">
              <span className="stat-label">Score</span>
              <span className="stat-value">0</span>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;