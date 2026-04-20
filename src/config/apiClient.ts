const createApiClient = (basePath: string) => ({
  post: async <TRequest, TResponse>(path: string, payload: TRequest): Promise<TResponse> => {
    const res = await fetch(`${basePath}${path}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}`,
      },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`Request failed: ${res.status}`);
    return res.json() as Promise<TResponse>;
  },

  get: async <TResponse>(path: string): Promise<TResponse> => {
    const res = await fetch(`${basePath}${path}`, {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('token')}`,
      },
    });
    if (!res.ok) throw new Error(`Request failed: ${res.status}`);
    return res.json() as Promise<TResponse>;
  },
});

export const securityClient = createApiClient('/Security');
export const userClient    = createApiClient('/User');
export const productClient = createApiClient('/Product');