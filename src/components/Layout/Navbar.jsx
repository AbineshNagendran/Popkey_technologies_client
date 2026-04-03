import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Navbar.css';
import logo from '../../assets/logo.png';

const baseMalls = [
  { name: 'Marina Mall', location: 'Chennai', img: 'https://images.unsplash.com/photo-1534452203293-494d7ddbf7e0?w=500&q=80' },
  { name: 'Grand Mall', location: 'Velachery', img: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=500&q=80' },
  { name: 'City Centre', location: 'Chennai', img: 'https://images.unsplash.com/photo-1555529733-0e67056058e1?w=500&q=80' }
];

const baseHotels = [
  { name: 'Taj Coromandel', location: 'Chennai', img: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&q=80' },
  { name: 'ITC Grand Chola', location: 'Guindy', img: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=500&q=80' },
  { name: 'Leela Palace', location: 'MRC Nagar', img: 'https://images.unsplash.com/photo-1542314831-c6a4d1409b1c?w=500&q=80' }
];

const baseOffices = [
  { name: 'DLF Cybercity', location: 'Ramapuram', img: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=500&q=80' },
  { name: 'Ramanujan IT City', location: 'Taramani', img: 'https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=500&q=80' },
  { name: 'World Trade Center', location: 'Perungudi', img: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=500&q=80' }
];

const generateItems = (base, categoryKeyword) => {
  return Array.from({ length: 26 }, (_, i) => ({
    ...base[i % base.length],
    name: `${base[i % base.length].name} Zone ${Math.floor(i / base.length) + 1}`,
    img: `https://picsum.photos/seed/${categoryKeyword}-${i}/500/300`
  }));
};

const locationData = {
  malls: {
    title: 'Major Malls',
    subtitle: 'Our smart locker systems are installed in leading shopping malls across Chennai',
    items: generateItems(baseMalls, 'malls')
  },
  hotels: {
    title: 'Major Hotels',
    subtitle: 'Secure digital access for premium hospitality guests across the city',
    items: generateItems(baseHotels, 'hotels')
  },
  offices: {
    title: 'Major Offices',
    subtitle: 'Streamlined package and resource storage for top corporate parks',
    items: generateItems(baseOffices, 'offices')
  }
};

const DetailedLocationsModal = ({ category, onBack, onClose }) => {
  const data = locationData[category];
  
  return (
    <div className="about-modal-overlay" onClick={onBack}>
      <div className="about-modal-container detail-view" onClick={(e) => e.stopPropagation()}>
        <button className="about-close-btn" style={{ right: '60px' }} onClick={onBack}>⬅</button>
        <button className="about-close-btn" onClick={onClose}>&times;</button>
        
        <div className="about-header">
          <div className="about-logo-circle">
            <svg viewBox="0 0 24 24" width="40" height="40" stroke="white" strokeWidth="2" fill="none">
              <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"></path>
            </svg>
          </div>
          <h1>PopKey Technologies</h1>
          <h2 style={{ fontSize: '1.2rem', color: '#1e293b' }}>Trusted Digital Locker Solutions in {data.title}</h2>
          <p>{data.subtitle}</p>
        </div>

        <div className="detail-cards-container">
          {data.items.map((item, idx) => (
            <div key={idx} className="detail-location-card">
              <div className="detail-location-text">
                <div className="detail-name-pill">{item.name}</div>
                <div className="detail-city-text">{item.location}</div>
              </div>
              <div className="detail-img-box" style={{ backgroundImage: `url('${item.img}')` }}></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const AboutUsModal = ({ onClose }) => {
  const [view, setView] = useState('main');

  if (view !== 'main') {
    return <DetailedLocationsModal category={view} onBack={() => setView('main')} onClose={onClose} />;
  }

  return (
    <div className="about-modal-overlay" onClick={onClose}>
      <div className="about-modal-container" onClick={(e) => e.stopPropagation()}>
        <button className="about-close-btn" onClick={onClose}>&times;</button>
        
        <div className="about-header">
          <div className="about-logo-circle">
            <svg viewBox="0 0 24 24" width="40" height="40" stroke="white" strokeWidth="2" fill="none">
              <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"></path>
            </svg>
          </div>
          <h1>PopKey Technologies</h1>
          <h2>Innovative Digital Locker Solutions</h2>
          <p>We provide secure, smart, and convenient digital locker systems for malls, hotels, and offices.</p>
        </div>

        <div className="about-stats-container">
          <div className="about-stat-box">
            <span className="stat-icon-blue">📍</span>
            <div className="stat-text">
              <h3>500+</h3>
              <p>Locations</p>
            </div>
          </div>
          <div className="about-stat-box">
            <span className="stat-icon-blue">📱</span>
            <div className="stat-text">
              <h3>1,000,000+</h3>
              <p>Uses Per Month</p>
            </div>
          </div>
          <div className="about-stat-box">
            <span className="stat-icon-blue">✔️</span>
            <div className="stat-text">
              <h3>99.9%</h3>
              <p>Uptime</p>
            </div>
          </div>
          <div className="about-stat-box">
            <span className="stat-icon-orange">⭐</span>
            <div className="stat-text">
              <h3>4.9</h3>
              <p>Average Rating</p>
            </div>
          </div>
        </div>

        <div className="about-divider">
          <span>Our Solutions</span>
        </div>
        <p className="about-solutions-subtitle">Smart lockers for malls, hotels, and offices</p>

        <div className="about-image-cards">
          <div className="about-image-card" onClick={() => setView('malls')}>
            <div className="card-img" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=500&q=80')" }}></div>
            <div className="card-label">Malls</div>
          </div>
          <div className="about-image-card" onClick={() => setView('hotels')}>
            <div className="card-img" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1564501049412-61c2a3083791?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80)' }}></div>
            <div className="card-label">Hotels</div>
          </div>
          <div className="about-image-card" onClick={() => setView('offices')}>
            <div className="card-img" style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-1.2.1&auto=format&fit=crop&w=500&q=80)' }}></div>
            <div className="card-label">Offices</div>
          </div>
        </div>

        <div className="about-features-container">
          <div className="feature-item">
            <div className="feature-icon">🛡️</div>
            <p>Secure & Reliable</p>
          </div>
          <div className="feature-item">
            <div className="feature-icon">📱</div>
            <p>Easy App Access</p>
          </div>
          <div className="feature-item">
            <div className="feature-icon">🌐</div>
            <p>Real-Time Analytics</p>
          </div>
        </div>

        <div className="about-footer-buttons">
          <button className="primary-btn">Get Started</button>
          <button className="secondary-btn">Learn More</button>
        </div>
      </div>
    </div>
  );
};

const Navbar = () => {
  const navigate = useNavigate();
  const [showDropdown, setShowDropdown] = useState(false);
  const [showAbout, setShowAbout] = useState(false);
  const username = localStorage.getItem('username') || 'User';

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  const toggleDropdown = () => {
    setShowDropdown(!showDropdown);
  };

  return (
    <>
      <nav className="navbar">
        <div className="navbar-brand">
          <img src={logo} alt="Popkey Logo" className="navbar-logo" />
          <span className="brand-name">Popkey</span>
        </div>
        
        <div className="navbar-actions">
          <button className="nav-about-btn" onClick={() => setShowAbout(true)}>About Us</button>
          <div className="profile-section" onClick={toggleDropdown}>
            <span className="welcome-text">Welcome, <strong>{username}</strong></span>
            <div className="profile-icon">
              <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                <circle cx="12" cy="7" r="4"></circle>
              </svg>
            </div>
            
            {showDropdown && (
              <div className="profile-dropdown">
                <div className="dropdown-item logout" onClick={handleLogout}>
                  <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                    <polyline points="16 17 21 12 16 7"></polyline>
                    <line x1="21" y1="12" x2="9" y2="12"></line>
                  </svg>
                  Logout
                </div>
              </div>
            )}
          </div>
        </div>
      </nav>
      {showAbout && <AboutUsModal onClose={() => setShowAbout(false)} />}
    </>
  );
};

export default Navbar;
