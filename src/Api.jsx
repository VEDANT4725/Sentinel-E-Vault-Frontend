const BASE_URL = 'https://sentinel-e-vault-backend.onrender.com';

// Centralized fetch wrapper — auto-logout on 401
const authFetch = async (url, options = {}) => {
  const token = localStorage.getItem('token');
  const response = await fetch(url, {
    ...options,
    credentials: 'include', // Forces browser to send cookies
    headers: {
      'Content-Type': 'application/json',
      'Authorization': token ? `Bearer ${token}` : '',
      ...(options.headers || {})
    }
  });

  if (response.status === 401 || response.status === 403) {
    localStorage.removeItem('token');
    
    // ONLY redirect and show error if we aren't already on the login or signup page
    const path = window.location.pathname;
    if (path !== '/login' && path !== '/signup') {
      window.location.href = '/login';
      throw new Error('Session expired or unauthorized. Please log in again.');
    }
    
    // If we are on login/signup, just return the response silently
    return response;
  }

  return response;
};

export const signupApi = async (data) => {
  const response = await fetch(`${BASE_URL}/api/auth/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data)
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'Signup failed');
  }
  return response.json().catch(() => ({ message: 'Signup success' }));
};

export const forgotPasswordApi = async (email) => {
  const response = await fetch(`${BASE_URL}/api/auth/forgot-password`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email })
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'Failed to send reset link');
  }
  return response.text();
};

export const resetPasswordApi = async (token, newPassword) => {
  const response = await fetch(`${BASE_URL}/api/auth/reset-password`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ token, newPassword })
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'Failed to reset password');
  }
  return response.text();
};
export const loginApi = async (credentials) => {
  const response = await fetch(`${BASE_URL}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(credentials)
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'Invalid login details');
  }

  const text = await response.text();
  try {
    const data = JSON.parse(text);
    if (data.token) {
      localStorage.setItem('token', data.token);
    }
    return data;
  } catch (err) {
    return text;
  }
};

export const logoutApi = async () => {
  localStorage.removeItem('token');
  const response = await authFetch(`${BASE_URL}/api/auth/logout`, {
    method: 'POST'
  });

  if (!response.ok) {
    throw new Error('Logout failed on server');
  }
  return response.text().catch(() => ({}));
};

export const fetchTestDashboard = async () => {
  const response = await authFetch(`${BASE_URL}/api/test`, {
    method: 'GET'
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'API failure: Unable to fetch dashboard data');
  }
  return response.json().catch(() => ({ message: 'Data fetched' }));
};

export const getCurrentUser = async () => {
  const response = await authFetch(`${BASE_URL}/api/user/me`, {
    method: 'GET'
  });

  if (!response.ok) {
    const errorText = await response.text();
    let extractedMessage = 'Failed to fetch current user';
    try {
      const parsed = JSON.parse(errorText);
      extractedMessage = parsed.message || parsed.error || extractedMessage;
    } catch (e) {
      if (errorText) extractedMessage = errorText;
    }

    throw new Error(`${response.status}: ${extractedMessage}`);
  }
  return response.json();
};

// ── Session APIs ──────────────────────────────────────────

export const getSessions = async () => {
  const response = await authFetch(`${BASE_URL}/api/user/sessions`, {
    method: 'GET'
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'Failed to fetch sessions');
  }
  return response.json();
};

export const revokeSession = async (id) => {
  const response = await authFetch(`${BASE_URL}/api/user/sessions/${id}`, {
    method: 'DELETE'
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'Failed to revoke session');
  }

  // Backend returns a plain string response
  return response.text();
};

// ── Vault APIs ────────────────────────────────────────────

export const createVault = async (data) => {
  const response = await authFetch(`${BASE_URL}/api/vaults`, {
    method: 'POST',
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'Failed to create vault');
  }

  return response.json().catch(() => ({ message: 'Vault created' }));
};

export const getVaults = async () => {
  const response = await authFetch(`${BASE_URL}/api/vaults`, {
    method: 'GET',
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'Failed to fetch vaults');
  }

  return response.json();
};

export const getSecretsByVault = async (vaultId) => {
  const response = await authFetch(`${BASE_URL}/api/secrets/${vaultId}`, {
    method: 'GET',
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'Failed to fetch secrets');
  }

  return response.json();
};

export const createSecret = async (data) => {
  const response = await authFetch(`${BASE_URL}/api/secrets`, {
    method: 'POST',
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'Failed to create secret');
  }

  return response.text(); // Controller returns a plain String "Secret created"
};

export const viewSecret = async (id, password) => {
  const response = await authFetch(`${BASE_URL}/api/secrets/view/${id}`, {
    method: 'POST',
    body: JSON.stringify({ password }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'Wrong password or unauthorized');
  }

  return response.text(); // Returns decrypted secret string
};

export const updateSecret = async (id, data) => {
  const response = await authFetch(`${BASE_URL}/api/secrets/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'Failed to update secret');
  }

  return response.text();
};

export const deleteSecret = async (id) => {
  const response = await authFetch(`${BASE_URL}/api/secrets/${id}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'Failed to delete secret');
  }

  return response.text();
};

export const sendInvite = async (data) => {
  const response = await authFetch(`${BASE_URL}/api/invites`, {
    method: 'POST',
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'Failed to send invite');
  }

  return response.json().catch(() => ({ message: 'Invite sent' }));
};

export const submitInquiry = async (data) => {
  const response = await fetch(`${BASE_URL}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error('Failed to submit inquiry');
  }

  return response.text().catch(() => 'Inquiry submitted');
};

export const getPendingInvites = async () => {
  const response = await authFetch(`${BASE_URL}/api/invites/pending`, {
    method: 'GET',
  });
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'Failed to fetch pending invites');
  }
  return response.json();
};

export const getSentInvites = async () => {
  const response = await authFetch(`${BASE_URL}/api/invites/sent`, {
    method: 'GET',
  });
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'Failed to fetch sent invites');
  }
  return response.json();
};

export const acceptInvite = async (id) => {
  const response = await authFetch(`${BASE_URL}/api/invites/${id}/accept`, {
    method: 'POST',
  });
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'Failed to accept invite');
  }
  return response.text();
};

export const rejectInvite = async (id) => {
  const response = await authFetch(`${BASE_URL}/api/invites/${id}/reject`, {
    method: 'POST',
  });
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'Failed to reject invite');
  }
  return response.text();
};

export const getSharedVaults = async () => {
  const response = await authFetch(`${BASE_URL}/api/vaults/shared`, {
    method: 'GET',
  });
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'Failed to fetch shared vaults');
  }
  return response.json();
};

export const getAuditLogs = async () => {
  const response = await authFetch(`${BASE_URL}/api/audit`, {
    method: 'GET',
  });
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'Failed to fetch audit logs');
  }
  return response.json();
};

export const updateProfile = async (data) => {
  const response = await authFetch(`${BASE_URL}/api/user/profile`, {
    method: 'PUT',
    body: JSON.stringify(data)
  });
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'Failed to update profile');
  }
  return response.text();
};

export const updatePassword = async (data) => {
  const response = await authFetch(`${BASE_URL}/api/user/password`, {
    method: 'PUT',
    body: JSON.stringify(data)
  });
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'Failed to update password');
  }
  return response.text();
};

export const uploadAvatarApi = async (file) => {
  const formData = new FormData();
  formData.append('file', file);

  const token = localStorage.getItem('token');
  const response = await fetch(`${BASE_URL}/api/user/avatar`, {
    method: 'POST',
    credentials: 'include',
    headers: {
      'Authorization': token ? `Bearer ${token}` : '',
    },
    body: formData,
    // Note: Do NOT set Content-Type header when sending FormData, 
    // the browser will set it automatically with the boundary.
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'Failed to upload image');
  }

  return response.text();
};

export const removeAvatarApi = async () => {
  const response = await authFetch(`${BASE_URL}/api/user/avatar`, {
    method: 'DELETE'
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.message || 'Failed to remove image');
  }

  return response.text();
};
