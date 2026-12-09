const API_URL = process.env.URL;

export async function fetchWithAuth(endpoint, options = {}) 
{
  // const token = typeof window !== 'undefined' ? localStorage.getItem('auth_token') : null;

  // const headers = {
  //   'Content-Type': 'application/json',
  //   'Accept': 'application/json',
  //   ...(token ? { Authorization: `Bearer ${token}` } : {}),
  //   ...options.headers,
  // };

  // const response = await fetch(`${API_URL}${endpoint}`, {
  //   ...options,
  //   headers,
  // });

  // return response;
}
