import { BASE_URL } from '../config';
import { fetchWithAuth } from './api';

/**
 * Fetch all reservations for the logged-in user.
 * Requires Bearer Token (access) from localStorage.
 */
export const getReservations = async () => {
  const token = localStorage.getItem('access');
  
  if (!token) {
    throw new Error('Authentication required. Please log in.');
  }

  try {
    const response = await fetchWithAuth(`${BASE_URL}/api/reservations/`, {
      method: 'GET',
    });

    if (!response.ok) {
      let errorMessage = 'Failed to fetch reservations';
      try {
        const textData = await response.text();
        const errorData = JSON.parse(textData);
        errorMessage = errorData.message || errorMessage;
      } catch (e) { /* ignore */ }
      throw new Error(errorMessage);
    }

    const data = await response.json();
    return data; // Assuming it returns an array directly
  } catch (error) {
    console.error('Fetch reservations error:', error);
    throw error;
  }
};

/**
 * Create a new locker reservation.
 * @param {number} lockerId - The ID of the locker to reserve.
 * @param {string} startDate - The start date in YYYY-MM-DD format.
 * @param {string} endDate - The end date in YYYY-MM-DD format.
 */
export const createReservation = async (lockerId, startDate, endDate) => {
  const token = localStorage.getItem('access');
  
  if (!token) {
    throw new Error('Authentication required. Please log in.');
  }

  try {
    const response = await fetchWithAuth(`${BASE_URL}/api/reservations/`, {
      method: 'POST',
      body: JSON.stringify({
        locker: lockerId,
        start_date: startDate,
        end_date: endDate,
      }),
    });

    if (!response.ok) {
      let errorMessage = 'Reservation failed. Please try again.';
      try {
        const textData = await response.text();
        const errorData = JSON.parse(textData);
        errorMessage = errorData.message || errorMessage;
      } catch (e) { /* ignore */ }
      throw new Error(errorMessage);
    }

    return await response.json();
  } catch (error) {
    console.error('Create reservation error:', error);
    throw error;
  }
};

/**
 * Release a reserved locker.
 * @param {number} reservationId - The ID of the reservation to release.
 */
export const releaseReservation = async (reservationId) => {
  const token = localStorage.getItem('access');
  
  if (!token) {
    throw new Error('Authentication required. Please log in.');
  }

  try {
    const response = await fetchWithAuth(`${BASE_URL}/api/reservations/${reservationId}/release/`, {
      method: 'PUT',
    });

    if (!response.ok) {
      let errorMessage = 'Failed to release locker.';
      try {
        const textData = await response.text();
        const errorData = JSON.parse(textData);
        errorMessage = errorData.message || errorMessage;
      } catch (e) { /* ignore */ }
      throw new Error(errorMessage);
    }

    return await response.json();
  } catch (error) {
    console.error('Release reservation error:', error);
    throw error;
  }
};

/**
 * Fetch detailed reservation information by ID.
 * @param {number} reservationId - The ID of the reservation to fetch.
 */
export const getReservationDetails = async (reservationId) => {
  const token = localStorage.getItem('access');
  
  if (!token) {
    throw new Error('Authentication required. Please log in.');
  }

  try {
    const response = await fetchWithAuth(`${BASE_URL}/api/reservations/${reservationId}/`, {
      method: 'GET',
    });

    if (!response.ok) {
      let errorMessage = 'Failed to fetch reservation details.';
      try {
        const textData = await response.text();
        const errorData = JSON.parse(textData);
        errorMessage = errorData.message || errorMessage;
      } catch (e) { /* ignore */ }
      throw new Error(errorMessage);
    }

    return await response.json();
  } catch (error) {
    console.error('Fetch reservation details error:', error);
    throw error;
  }
};
