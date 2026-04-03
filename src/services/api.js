import { BASE_URL } from '../config';

/**
 * A wrapper around the global fetch API that automatically injects the access token 
 * and handles 401 Unauthorized errors by attempting an automatic token refresh.
 * 
 * @param {string} url - The complete URL to fetch.
 * @param {Object} options - Standard fetch options (method, headers, body, etc.).
 * @returns {Promise<Response>} - The resolved Response object.
 */
export const fetchWithAuth = async (url, options = {}) => {
  const token = localStorage.getItem('access');
  
  // Set up default headers with Authorization
  const headers = {
    ...options.headers,
    'Content-Type': options.headers?.['Content-Type'] || 'application/json',
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const finalOptions = {
    ...options,
    headers,
  };

  try {
    let response = await fetch(url, finalOptions);

    // If 401 Unauthorized, attempt automatically refreshing the token
    if (response.status === 401) {
      const refreshToken = localStorage.getItem('refresh');
      
      if (!refreshToken) {
        // No refresh token available, force logout
        throw new Error('Authentication expired. Please log in again.');
      }

      // Hit the refresh endpoint
      const refreshResponse = await fetch(`${BASE_URL}/api/auth/refresh/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ refresh: refreshToken }),
      });

      if (!refreshResponse.ok) {
        // The refresh token itself is invalid or expired
        localStorage.clear();
        throw new Error('Session expired. Please log in again.');
      }

      const refreshData = await refreshResponse.json();
      
      // Update local storage with new tokens
      if (refreshData.access) {
        localStorage.setItem('access', refreshData.access);
        
        // Sometimes APIs rotate the refresh token as well
        if (refreshData.refresh) {
          localStorage.setItem('refresh', refreshData.refresh);
        }

        // Apply new token to headers and retry the ORIGINAL requested call
        finalOptions.headers['Authorization'] = `Bearer ${refreshData.access}`;
        response = await fetch(url, finalOptions);
      }
    }

    return response;
  } catch (err) {
    // We catch unhandled network errors and specifically thrown token errors
    console.error('API Request failed:', err);
    throw err;
  }
};
