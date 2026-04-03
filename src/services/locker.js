import { BASE_URL } from '../config';
import { fetchWithAuth } from './api';

/**
 * Fetch all lockers from the API.
 * Requires Bearer Token (access) from localStorage.
 */
export const getLockers = async () => {
  const token = localStorage.getItem('access');
  
  if (!token) {
    throw new Error('Authentication required. Please log in.');
  }

  try {
    const response = await fetchWithAuth(`${BASE_URL}/api/lockers/`, {
      method: 'GET',
    });

    if (!response.ok) {
      let errorMessage = 'Failed to fetch lockers';
      try {
        const textData = await response.text();
        const errorData = JSON.parse(textData);
        errorMessage = errorData.message || errorMessage;
      } catch (e) { /* ignore */ }
      throw new Error(errorMessage);
    }

    const data = await response.json();
    return data.data;
  } catch (error) {
    console.error('Fetch lockers error:', error);
    throw error;
  }
};

/**
 * Create a new locker using the API.
 * Requires Bearer Token.
 */
export const createLocker = async (lockerData) => {
  const token = localStorage.getItem('access');
  
  if (!token) {
    throw new Error('Authentication required. Please log in.');
  }

  try {
    const response = await fetchWithAuth(`${BASE_URL}/api/lockers/`, {
      method: 'POST',
      body: JSON.stringify(lockerData),
    });

    if (!response.ok) {
      let errorMessage = 'Failed to create locker';
      try {
        const textData = await response.text();
        const errorData = JSON.parse(textData);
        errorMessage = errorData.message || errorMessage;
      } catch (e) { /* ignore */ }
      throw new Error(errorMessage);
    }

    return await response.json();
  } catch (error) {
    console.error('Create locker error:', error);
    throw error;
  }
};

/**
 * Update an existing locker via PUT request.
 * Requires Bearer Token.
 */
export const updateLocker = async (id, lockerData) => {
  const token = localStorage.getItem('access');
  
  if (!token) {
    throw new Error('Authentication required. Please log in.');
  }

  try {
    const response = await fetchWithAuth(`${BASE_URL}/api/lockers/${id}/`, {
      method: 'PUT',
      body: JSON.stringify(lockerData),
    });

    if (!response.ok) {
      let errorMessage = 'Failed to update locker';
      try {
        const textData = await response.text();
        const errorData = JSON.parse(textData);
        errorMessage = errorData.message || errorMessage;
      } catch (e) { /* ignore */ }
      throw new Error(errorMessage);
    }

    return await response.json();
  } catch (error) {
    console.error('Update locker error:', error);
    throw error;
  }
};

/**
 * Delete an existing locker via DELETE request.
 * Requires Bearer Token.
 */
export const deleteLocker = async (id) => {
  const token = localStorage.getItem('access');
  
  if (!token) {
    throw new Error('Authentication required. Please log in.');
  }

  try {
    const response = await fetchWithAuth(`${BASE_URL}/api/lockers/${id}/`, {
      method: 'DELETE',
    });

    if (!response.ok) {
      let errorMessage = 'Failed to delete locker';
      try {
        const textData = await response.text();
        const errorData = JSON.parse(textData);
        errorMessage = errorData.message || errorMessage;
      } catch (e) { /* ignore */ }
      throw new Error(errorMessage);
    }

    return await response.json();
  } catch (error) {
    console.error('Delete locker error:', error);
    throw error;
  }
};
