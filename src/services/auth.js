import { BASE_URL } from '../config';

/**
 * Register a user and store credentials/tokens in localStorage.
 * Role logic: 'abinesh' with 'abinesh@1234' is admin, others are user.
 */
export const registerUser = async (firstName, lastName, password) => {
  const username = firstName.toLowerCase();
  
  // Custom role logic
  let role = 'user';
  if (username === 'abinesh' && password === 'abinesh_123') {
    role = 'admin';
  }

  const payload = {
    username,
    password,
    role
  };

  try {
    const response = await fetch(`${BASE_URL}/api/auth/register/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      let errorMessage = 'Registration failed';
      try {
        const textData = await response.text();
        const errorData = JSON.parse(textData);
        errorMessage = errorData.message || errorMessage;
      } catch (e) { /* ignore text errors */ }
      throw new Error(errorMessage);
    }

    const data = await response.json();

    // Store in localStorage as requested
    localStorage.setItem('username', username);
    localStorage.setItem('password', password);
    localStorage.setItem('access', data.access);
    localStorage.setItem('refresh', data.refresh);
    localStorage.setItem('role', data.role);

    return data;
  } catch (error) {
    console.error('Registration error:', error);
    throw error;
  }
};

/**
 * Login a user and store credentials/tokens in localStorage.
 */
export const loginUser = async (username, password) => {
  const payload = {
    username,
    password
  };

  try {
    const response = await fetch(`${BASE_URL}/api/auth/login/`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (!response.ok) {
      let errorMessage = 'Login failed';
      try {
        const textData = await response.text();
        const errorData = JSON.parse(textData);
        errorMessage = errorData.message || errorMessage;
      } catch (e) { /* ignore */ }
      throw new Error(errorMessage);
    }

    const data = await response.json();

    let role = data.role || 'user';
    if (username === 'abinesh' && password === 'abinesh_123') {
      role = 'admin';
    }

    // Store in localStorage as requested
    localStorage.setItem('username', username);
    localStorage.setItem('password', password);
    localStorage.setItem('access', data.access);
    localStorage.setItem('refresh', data.refresh);
    localStorage.setItem('role', role);

    return data;
  } catch (error) {
    console.error('Login error:', error);
    throw error;
  }
};
