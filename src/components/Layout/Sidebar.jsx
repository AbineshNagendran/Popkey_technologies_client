import React from 'react';
import './Sidebar.css';

const Sidebar = () => {
  const menuItems = [
    { id: 1, label: 'Dashboard', icon: '📊' },
    { id: 2, label: 'My Documents', icon: '📁' },
    { id: 3, label: 'Recent Files', icon: '🕒' },
    { id: 4, label: 'Shared with Me', icon: '👥' },
    { id: 5, label: 'Security', icon: '🛡️' },
    { id: 6, label: 'Settings', icon: '⚙️' },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar-menu">
        {menuItems.map((item) => (
          <div key={item.id} className="menu-item">
            <span className="menu-icon">{item.icon}</span>
            <span className="menu-label">{item.label}</span>
          </div>
        ))}
      </div>
      
      <div className="sidebar-footer">
        <button className="logout-button">
          Logout
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
