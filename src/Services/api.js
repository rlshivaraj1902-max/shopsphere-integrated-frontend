const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";

async function request(path, options = {}) {
  const token = localStorage.getItem("shopsphere_token");
  const headers = {
    "Content-Type": "application/json",
    ...(options.headers || {}),
  };
  if (token) headers.Authorization = `Bearer ${token}`;
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers,
  });
  const data = await response.json().catch(() => null);
  if (!response.ok) throw new Error(data?.detail || "Request failed");
  return data;
}

export const authApi = {
  async register(payload) {
    return request("/users/register", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },
  async login(email, password) {
    const body = new URLSearchParams({ username: email, password });
    const response = await fetch(`${API_BASE_URL}/users/login`, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
    });
    const data = await response.json().catch(() => null);
    if (!response.ok)
      throw new Error(data?.detail || "Invalid email or password");
    localStorage.setItem("shopsphere_token", data.access_token);
    return data;
  },
  me() {
    return request("/users/me");
  },
};

export const productApi = {
  list(params = {}) {
    const query = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value === undefined || value === null || value === "") return;
      if (Array.isArray(value)) {
        value.forEach((item) => {
          if (item !== undefined && item !== null && item !== "")
            query.append(key, String(item));
        });
        return;
      }
      query.set(key, String(value));
    });
    const suffix = query.toString() ? `?${query}` : "";
    return request(`/products${suffix}`);
  },
  search(params = {}) {
    const query = new URLSearchParams();
    Object.entries(params).forEach(([key, value]) => {
      if (value === undefined || value === null || value === "") return;
      if (Array.isArray(value)) {
        value.forEach((item) => {
          if (item !== undefined && item !== null && item !== "")
            query.append(key, String(item));
        });
        return;
      }
      query.set(key, String(value));
    });
    const suffix = query.toString() ? `?${query}` : "";
    return request(`/products/search${suffix}`);
  },
  get(id) {
    return request(`/products/${id}`);
  },
};

export const categoryApi = {
  list() {
    return request("/categories");
  },
};

export const cartApi = {
  get() {
    return request("/cart");
  },
  add(productId, quantity = 1) {
    return request("/cart", {
      method: "POST",
      body: JSON.stringify({
        product_id: Number(productId),
        quantity: Number(quantity),
      }),
    });
  },
  update(itemId, quantity) {
    return request(`/cart/${itemId}`, {
      method: "PUT",
      body: JSON.stringify({ quantity: Number(quantity) }),
    });
  },
  remove(itemId) {
    return request(`/cart/${itemId}`, { method: "DELETE" });
  },
};

export const orderApi = {
  list() {
    return request("/orders");
  },
  get(id) {
    return request(`/orders/${id}`);
  },
  checkout(payload = {}) {
    return request("/orders/checkout", {
      method: "POST",
      body: JSON.stringify(payload),
    });
  },
};
