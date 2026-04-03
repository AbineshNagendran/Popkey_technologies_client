import React, { useState, useEffect } from 'react';
import Navbar from '../Layout/Navbar';
import { getLockers, createLocker, updateLocker, deleteLocker } from '../../services/locker';
import { getReservations, createReservation, releaseReservation, getReservationDetails } from '../../services/reservation';
import './Home.css';

const ReserveModal = ({ locker, onClose, onConfirm }) => {
  const today = new Date().toISOString().split('T')[0];
  const [endDate, setEndDate] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!endDate) {
      setError('Please select an end date.');
      return;
    }
    if (endDate <= today) {
      setError('End date must be after today.');
      return;
    }

    setLoading(true);
    setError('');
    try {
      await onConfirm(locker.id, today, endDate);
      onClose();
    } catch (err) {
      setError(err.message || 'Reservation failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="reserve-modal">
        <div className="modal-header">
          <h2>Reserve Locker {locker.locker_number}</h2>
          <button className="close-btn" onClick={onClose}>&times;</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <p className="location-info">Location: <strong>{locker.location}</strong></p>
            <div className="input-group">
              <label>Start Date</label>
              <input type="text" value={today} disabled className="disabled-input" />
            </div>
            <div className="input-group">
              <label>End Date</label>
              <input
                type="date"
                min={today}
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                required
              />
            </div>
            {error && <p className="modal-error">{error}</p>}
          </div>
          <div className="modal-footer">
            <button type="button" className="cancel-btn" onClick={onClose}>Cancel</button>
            <button type="submit" className="confirm-btn" disabled={loading}>
              {loading ? 'Reserving...' : 'Confirm Reservation'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const AddLockerModal = ({ onClose, onConfirm }) => {
  const [formData, setFormData] = useState({
    locker_number: '',
    location: '',
    capacity: '',
    price_per_day: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await onConfirm(formData);
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to add locker.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="modal-overlay">
      <div className="reserve-modal">
        <div className="modal-header">
          <h2>Add New Locker</h2>
          <button className="close-btn" onClick={onClose}>&times;</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="input-group">
              <label>Locker Number</label>
              <input type="text" name="locker_number" value={formData.locker_number} onChange={handleChange} required />
            </div>
            <div className="input-group">
              <label>Location</label>
              <input type="text" name="location" value={formData.location} onChange={handleChange} required />
            </div>
            <div className="input-group">
              <label>Capacity</label>
              <input type="text" name="capacity" value={formData.capacity} onChange={handleChange} required />
            </div>
            <div className="input-group">
              <label>Price Per Day</label>
              <input type="number" step="0.01" name="price_per_day" value={formData.price_per_day} onChange={handleChange} required />
            </div>
            {error && <p className="modal-error">{error}</p>}
          </div>
          <div className="modal-footer">
            <button type="button" className="cancel-btn" onClick={onClose}>Cancel</button>
            <button type="submit" className="confirm-btn" disabled={loading}>
              {loading ? 'Adding...' : 'Add Locker'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const EditLockerModal = ({ locker, onClose, onConfirm }) => {
  const [formData, setFormData] = useState({
    locker_number: locker.locker_number || '',
    location: locker.location || '',
    capacity: locker.capacity || '',
    price_per_day: locker.price_per_day || '',
    status: locker.status || 'available'
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await onConfirm(locker.id, formData);
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to update locker.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="modal-overlay">
      <div className="reserve-modal">
        <div className="modal-header">
          <h2>Edit Locker {locker.locker_number}</h2>
          <button className="close-btn" onClick={onClose}>&times;</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="input-group">
              <label>Locker Number</label>
              <input type="text" name="locker_number" value={formData.locker_number} onChange={handleChange} required />
            </div>
            <div className="input-group">
              <label>Location</label>
              <input type="text" name="location" value={formData.location} onChange={handleChange} required />
            </div>
            <div className="input-group">
              <label>Capacity</label>
              <input type="text" name="capacity" value={formData.capacity} onChange={handleChange} required />
            </div>
            <div className="input-group">
              <label>Price Per Day</label>
              <input type="number" step="0.01" name="price_per_day" value={formData.price_per_day} onChange={handleChange} required />
            </div>
            <div className="input-group">
              <label>Status</label>
              <select name="status" value="available" className="modal-select" required style={{ width: '100%', padding: '0.8rem', borderRadius: '8px', border: '1px solid #e2e8f0', fontSize: '1rem', backgroundColor: '#f1f5f9', cursor: 'not-allowed' }} disabled>
                <option value="available">Available</option>
              </select>
            </div>
            {error && <p className="modal-error">{error}</p>}
          </div>
          <div className="modal-footer">
            <button type="button" className="cancel-btn" onClick={onClose}>Cancel</button>
            <button type="submit" className="confirm-btn" disabled={loading}>
              {loading ? 'Updating...' : 'Update Locker'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const DeleteLockerModal = ({ locker, onClose, onConfirm }) => {
  const [loading, setLoading] = useState(false);

  const handleConfirm = async () => {
    setLoading(true);
    try {
      await onConfirm(locker.id);
      onClose();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="reserve-modal">
        <div className="modal-header">
          <h2>Delete Locker</h2>
          <button className="close-btn" onClick={onClose}>&times;</button>
        </div>
        <div className="modal-body" style={{ textAlign: 'center', padding: '3rem 2rem' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🗑️</div>
          <p style={{ fontSize: '1.25rem', color: '#1f2937', marginBottom: '0.5rem' }}>
            Are you sure you want to delete Locker <strong>{locker.locker_number}</strong>?
          </p>
          <p className="modal-error">This action cannot be undone.</p>
        </div>
        <div className="modal-footer" style={{ justifyContent: 'center' }}>
          <button type="button" className="cancel-btn" onClick={onClose} disabled={loading}>No, Cancel</button>
          <button type="button" className="confirm-btn" onClick={handleConfirm} disabled={loading}>
            {loading ? 'Deleting...' : 'Yes, Delete'}
          </button>
        </div>
      </div>
    </div>
  );
};

const ReservationDetailsModal = ({ reservationId, onClose }) => {
  const [details, setDetails] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const data = await getReservationDetails(reservationId);
        setDetails(data);
      } catch (err) {
        setError(err.message || 'Error fetching booking details');
      } finally {
        setLoading(false);
      }
    };
    if (reservationId) fetchDetails();
  }, [reservationId]);

  return (
    <div className="modal-overlay" onClick={onClose} style={{ zIndex: 5000 }}>
      <div className="reserve-modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header" style={{ backgroundColor: '#3b82f6' }}>
          <h2>Booking Details</h2>
          <button className="close-btn" onClick={onClose}>&times;</button>
        </div>
        <div className="modal-body" style={{ padding: '2.5rem 2rem' }}>
          {loading ? (
            <div style={{ textAlign: 'center', padding: '2rem' }}>
              <div className="loader" style={{ borderColor: '#e2e8f0', borderTopColor: '#3b82f6', marginBottom: '1rem', margin: '0 auto' }}></div>
              <p style={{ color: '#64748b' }}>Pulling latest details...</p>
            </div>
          ) : error ? (
            <p className="modal-error" style={{ textAlign: 'center' }}>{error}</p>
          ) : details && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <span style={{ fontSize: '1.8rem', background: '#eff6ff', padding: '12px', borderRadius: '12px' }}>👤</span>
                <div>
                   <p style={{ fontSize: '0.85rem', color: '#64748b', margin: 0, fontWeight: 600 }}>Reserved By</p>
                   <p style={{ fontSize: '1.2rem', fontWeight: 700, margin: 0, textTransform: 'capitalize', color: '#1e293b' }}>{details.user}</p>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <span style={{ fontSize: '1.8rem', background: '#f8fafc', padding: '12px', borderRadius: '12px' }}>🔐</span>
                <div>
                   <p style={{ fontSize: '0.85rem', color: '#64748b', margin: 0, fontWeight: 600 }}>Locker Info</p>
                   <p style={{ fontSize: '1.15rem', fontWeight: 600, margin: 0, color: '#334155' }}>Locker {details.locker_number} <span style={{ color: '#94a3b8' }}>•</span> {details.location}</p>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <span style={{ fontSize: '1.8rem', background: '#f8fafc', padding: '12px', borderRadius: '12px' }}>📅</span>
                <div>
                   <p style={{ fontSize: '0.85rem', color: '#64748b', margin: 0, fontWeight: 600 }}>Duration <span style={{ color: '#3b82f6' }}>({details.days} Days)</span></p>
                   <p style={{ fontSize: '1.1rem', fontWeight: 600, margin: 0, color: '#334155' }}>{details.start_date} to {details.end_date}</p>
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <span style={{ fontSize: '1.8rem', background: '#f8fafc', padding: '12px', borderRadius: '12px' }}>⏰</span>
                <div>
                   <p style={{ fontSize: '0.85rem', color: '#64748b', margin: 0, fontWeight: 600 }}>System Booking Blocked On</p>
                   <p style={{ fontSize: '1rem', fontWeight: 500, margin: 0, color: '#475569' }}>{new Date(details.created_at).toLocaleString()}</p>
                </div>
              </div>
            </div>
          )}
        </div>
        <div className="modal-footer" style={{ justifyContent: 'center', backgroundColor: 'transparent', borderTop: '1px solid #f1f5f9' }}>
          <button type="button" className="confirm-btn" style={{ backgroundColor: '#3b82f6', width: '100%', padding: '1rem' }} onClick={onClose}>Close panel</button>
        </div>
      </div>
    </div>
  );
};

const ReleaseReservationModal = ({ reservationId, onClose, onConfirm }) => {
  const [loading, setLoading] = useState(false);

  const handleConfirm = async () => {
    setLoading(true);
    try {
      await onConfirm(reservationId);
      onClose();
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" style={{ zIndex: 5000 }}>
      <div className="reserve-modal" onClick={e => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Release Booking</h2>
          <button className="close-btn" onClick={onClose}>&times;</button>
        </div>
        <div className="modal-body" style={{ textAlign: 'center', padding: '3rem 2rem' }}>
          <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>🔓</div>
          <p style={{ fontSize: '1.25rem', color: '#1f2937', marginBottom: '0.5rem' }}>
            Are you sure you want to release this booking?
          </p>
          <p className="modal-error">The locker will become available for public immediately.</p>
        </div>
        <div className="modal-footer" style={{ justifyContent: 'center' }}>
          <button type="button" className="cancel-btn" onClick={onClose} disabled={loading}>No, Cancel</button>
          <button type="button" className="confirm-btn" style={{ backgroundColor: '#f97316' }} onClick={handleConfirm} disabled={loading}>
            {loading ? 'Releasing...' : 'Yes, Release'}
          </button>
        </div>
      </div>
    </div>
  );
};

const Home = () => {
  const username = localStorage.getItem('username') || 'User';
  const role = localStorage.getItem('role') || 'user';
  const isAdmin = role === 'admin';

  const [activeTab, setActiveTab] = useState('lockers');
  const [lockersList, setLockersList] = useState([]);
  const [reservationsList, setReservationsList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Selection, Modal, and Toast States
  const [selectedLockerId, setSelectedLockerId] = useState(null);
  const [showReserveModal, setShowReserveModal] = useState(false);
  const [showAddLockerModal, setShowAddLockerModal] = useState(false);
  const [showEditLockerModal, setShowEditLockerModal] = useState(false);
  const [showDeleteLockerModal, setShowDeleteLockerModal] = useState(false);
  const [showReservationDetailsModal, setShowReservationDetailsModal] = useState(false);
  const [showReleaseReservationModal, setShowReleaseReservationModal] = useState(false);
  const [targetLocker, setTargetLocker] = useState(null);
  const [targetReservationId, setTargetReservationId] = useState(null);
  const [toast, setToast] = useState({ show: false, message: '' });

  useEffect(() => {
    fetchAllData();
  }, []);

  const fetchAllData = async () => {
    setLoading(true);
    try {
      const [lockers, reservations] = await Promise.all([
        getLockers(),
        getReservations()
      ]);
      setLockersList(lockers);
      setReservationsList(reservations);
    } catch (err) {
      setError(err.message || 'Failed to sync dashboard data.');
    } finally {
      setLoading(false);
    }
  };

  const showToast = (message) => {
    setToast({ show: true, message });
    setTimeout(() => setToast({ show: false, message: '' }), 3000);
  };

  const handleSelectLocker = (locker) => {
    if (locker.status === 'reserved') return;
    setSelectedLockerId(locker.id);
    showToast(`Locker ${locker.locker_number} Selected`);
  };

  const handleReserveClick = (e, locker) => {
    e.stopPropagation(); // Avoid triggering selection
    setTargetLocker(locker);
    setShowReserveModal(true);
  };

  const handleReserveConfirm = async (lockerId, startDate, endDate) => {
    try {
      await createReservation(lockerId, startDate, endDate);
      showToast('Locker Reserved Successfully!');
      await fetchAllData(); // Refresh both lists
    } catch (err) {
      throw err; // Passed to modal handler
    }
  };

  const handleReleaseClick = (e, id) => {
    e.stopPropagation();
    setTargetReservationId(id);
    setShowReleaseReservationModal(true);
  };

  const handleReleaseConfirm = async (reservationId) => {
    try {
      const response = await releaseReservation(reservationId);
      showToast(response.message || 'Reservation released successfully');
      await fetchAllData();
    } catch (err) {
      showToast(err.message || 'Failed to release reservation.');
      throw err;
    }
  };

  const handleAddLockerConfirm = async (lockerData) => {
    try {
      await createLocker(lockerData);
      showToast('Locker Added Successfully!');
      await fetchAllData();
    } catch (err) {
      throw err;
    }
  };

  const handleEditClick = (e, locker) => {
    e.stopPropagation();
    setTargetLocker(locker);
    setShowEditLockerModal(true);
  };

  const handleEditLockerConfirm = async (id, lockerData) => {
    try {
      const res = await updateLocker(id, lockerData);
      showToast(res.message || 'Locker updated successfully');
      await fetchAllData();
    } catch (err) {
      throw err;
    }
  };

  const handleDeleteClick = async (e, locker) => {
    e.preventDefault();
    e.stopPropagation();
    setTargetLocker(locker);
    setShowDeleteLockerModal(true);
  };

  const handleDeleteConfirm = async (id) => {
    try {
      const res = await deleteLocker(id);
      showToast(res.message || 'Locker deleted successfully');
      await fetchAllData();
    } catch (err) {
      showToast(err.message || 'Failed to delete locker');
      throw err;
    }
  };

  const handleReservationClick = (id) => {
    if (isAdmin) {
      setTargetReservationId(id);
      setShowReservationDetailsModal(true);
    }
  };

  // Filter available lockers for the default view
  const displayedLockers = lockersList.filter(locker =>
    activeTab === 'lockers' ? locker.status === 'available' : true
  );

  return (
    <div className="home-layout">
      <Navbar />
      <div className="home-container full-width">
        <main className="home-content">
          <header className="dashboard-header">
            <div className="header-title">
              <h1><span style={{ color: 'var(--primary-red)' }}>Popkey</span> Smart Locker</h1>
              <p>Welcome back, {username} <span className={`role-badge ${role}`}>{role}</span></p>
            </div>
            {isAdmin && (
              <button className="add-locker-btn" onClick={() => setShowAddLockerModal(true)}>
                <svg viewBox="0 0 24 24" width="18" height="18" stroke="currentColor" strokeWidth="3" fill="none">
                  <line x1="12" y1="5" x2="12" y2="19"></line>
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                </svg>
                Add Locker
              </button>
            )}
          </header>

          <nav className="dashboard-tabs">
            <button
              className={`tab-btn ${activeTab === 'lockers' ? 'active' : ''}`}
              onClick={() => setActiveTab('lockers')}
            >
              Available Lockers
            </button>
            <button
              className={`tab-btn ${activeTab === 'reservations' ? 'active' : ''}`}
              onClick={() => setActiveTab('reservations')}
            >
              {isAdmin ? 'All Reservations' : 'My Reservations'}
            </button>
          </nav>

          {loading ? (
            <div className="loading-state">
              <div className="loader"></div>
              <p>Syncing data...</p>
            </div>
          ) : error ? (
            <div className="error-state">
              <p>{error}</p>
              <button onClick={fetchAllData} className="retry-btn">Retry</button>
            </div>
          ) : (
            <>
              {activeTab === 'lockers' ? (
                <>
                  <div className="stats-container">
                    {isAdmin && (
                      <div className="stat-box info">
                        <div className="stat-icon info">📊</div>
                        <div className="stat-details">
                          <span className="stat-label">Total List</span>
                          <span className="stat-value">{lockersList.length}</span>
                        </div>
                      </div>
                    )}
                    <div className="stat-box success">
                      <div className="stat-icon success">🔓</div>
                      <div className="stat-details">
                        <span className="stat-label">Available</span>
                        <span className="stat-value available">
                          {lockersList.filter(l => l.status === 'available').length}
                        </span>
                      </div>
                    </div>
                    <div className="stat-box warning">
                      <div className="stat-icon warning">🔒</div>
                      <div className="stat-details">
                        <span className="stat-label">Reserved</span>
                        <span className="stat-value reserved">
                          {lockersList.filter(l => l.status === 'reserved').length}
                        </span>
                      </div>
                    </div>
                  </div>

                  <section className="locker-section">
                    <div className="section-header">
                      <h2>Showing Available Storage</h2>
                    </div>
                    <div className="locker-list">
                      {displayedLockers.length > 0 ? displayedLockers.map((locker) => (
                        <div
                          key={locker.id}
                          className={`locker-card ${selectedLockerId === locker.id ? 'selected' : ''}`}
                          onClick={() => handleSelectLocker(locker)}
                        >
                          <div className="locker-visual">
                            <div className={`locker-icon-box ${locker.status}`}>
                              <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none">
                                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                                <path d="M7 11V7a5 5 0 0 1 9.9-1"></path>
                              </svg>
                            </div>
                          </div>
                          <div className="locker-info">
                            <div className="locker-main">
                              <span className="locker-id">{locker.locker_number}</span>
                              <span className={`status-tag ${locker.status}`}>{locker.status}</span>
                            </div>
                            <p className="locker-details">
                              {locker.location} • Cap: {locker.capacity} • ₹{locker.price_per_day}/day
                            </p>
                          </div>
                          <div className="locker-actions">
                            {isAdmin ? (
                              <>
                                <button className="action-btn edit" onClick={(e) => handleEditClick(e, locker)}>Edit</button>
                                <button className="action-btn delete" onClick={(e) => handleDeleteClick(e, locker)}>Delete</button>
                              </>
                            ) : (
                              <button
                                className="reserve-btn"
                                onClick={(e) => handleReserveClick(e, locker)}
                              >
                                Reserve
                              </button>
                            )}
                          </div>
                        </div>
                      )) : (
                        <div className="empty-state">
                          <p>No storage units identified for this category.</p>
                        </div>
                      )}
                    </div>
                  </section>
                </>
              ) : (
                <section className="reservation-section">
                  <div className="section-header">
                    <h2>Active Bookings</h2>
                  </div>
                  <div className="locker-list">
                    {reservationsList.length > 0 ? reservationsList.map((res) => (
                      <div key={res.id} className="locker-card reservation" onClick={() => handleReservationClick(res.id)} style={{ cursor: isAdmin ? 'pointer' : 'default' }}>
                        <div className="locker-visual">
                          <div className="locker-icon-box reserved">
                            <svg viewBox="0 0 24 24" width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none">
                              <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                              <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                            </svg>
                          </div>
                        </div>
                        <div className="locker-info">
                          <div className="locker-main">
                            <span className="locker-id">{res.locker_number}</span>
                            <span className="status-tag reserved">Reserved</span>
                          </div>
                          <p className="locker-details">
                            {res.location} • {res.start_date} to {res.end_date} ({res.days} days)
                          </p>
                        </div>
                        <div className="locker-actions">
                          <button
                            className="action-btn delete release"
                            onClick={(e) => handleReleaseClick(e, res.id)}
                          >
                            Release
                          </button>
                          <span className="booking-id-badge">ID: {res.id}</span>
                        </div>
                      </div>
                    )) : (
                      <div className="empty-state">
                        <p>You have no active reservations at this time.</p>
                      </div>
                    )}
                  </div>
                </section>
              )}
            </>
          )}

          {/* Reserve Modal */}
          {showReserveModal && (
            <ReserveModal
              locker={targetLocker}
              onClose={() => setShowReserveModal(false)}
              onConfirm={handleReserveConfirm}
            />
          )}

          {/* Add Locker Modal */}
          {showAddLockerModal && (
            <AddLockerModal
              onClose={() => setShowAddLockerModal(false)}
              onConfirm={handleAddLockerConfirm}
            />
          )}

          {/* Edit Locker Modal */}
          {showEditLockerModal && (
            <EditLockerModal
              locker={targetLocker}
              onClose={() => setShowEditLockerModal(false)}
              onConfirm={handleEditLockerConfirm}
            />
          )}

          {/* Delete Locker Modal */}
          {showDeleteLockerModal && (
            <DeleteLockerModal
              locker={targetLocker}
              onClose={() => setShowDeleteLockerModal(false)}
              onConfirm={handleDeleteConfirm}
            />
          )}

          {/* Reservation Details Modal */}
          {showReservationDetailsModal && (
            <ReservationDetailsModal
              reservationId={targetReservationId}
              onClose={() => setShowReservationDetailsModal(false)}
            />
          )}

          {/* Release Reservation Modal */}
          {showReleaseReservationModal && (
            <ReleaseReservationModal
              reservationId={targetReservationId}
              onClose={() => setShowReleaseReservationModal(false)}
              onConfirm={handleReleaseConfirm}
            />
          )}

          {/* Lite Toast Notification */}
          <div className={`selection-toast ${toast.show ? 'show' : ''}`}>
            <span className="toast-icon">✨</span>
            {toast.message}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Home;
