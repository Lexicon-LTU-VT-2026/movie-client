const BASE_URL = https://localhost:7206/api;

type LoginResponse = {
    token: string;
}

export async function login(
    email: string,
    password: string
): Promise<LoginResponse> {
    const response = await fetch(`${BASE_URL}/auth/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      email,
      password  
    })
});

if (!response.ok) {
    throw new Error('Inloggning misslyckades');
  }

  const data = await response.json() as LoginResponse;

  localStorage.setItem('token', data.token);

  return data;
}

export function getAuthHeaders(): HeadersInit {
  const token = localStorage.getItem('token');

  if (!token) {
    return {};
  }

  return {
    Authorization: `Bearer ${token}`
  };
}

export function logout(): void {
  localStorage.removeItem('token');
}
    