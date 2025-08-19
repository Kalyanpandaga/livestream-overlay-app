const API_BASE_URL = import.meta.env.VITE_API_URL;

const handleResponse = async (res) => {
  let data;
  try {
    data = await res.json();
  } catch (e) {
    console.error("Invalid JSON from server:", e);
    throw new Error(`Invalid JSON response (status ${res.status})`);
  }

  if (!res.ok) {
    // backend usually sends { error_message } or { message }
    const message =
      data?.error_message || data?.message || `HTTP ${res.status}`;
    throw new Error(message);
  }

  return data;
};

export const getOverlays = async (page = 1, limit = 100) => {
  const res = await fetch(
    `${API_BASE_URL}/api/overlays?page=${page}&limit=${limit}`
  );
  const payload = await handleResponse(res);
  // ✅ Backend returns { data: { items: [...] } }
  return payload?.data?.items || [];
};

export const createOverlay = async (overlay) => {
  const res = await fetch(`${API_BASE_URL}/api/overlays`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(overlay),
  });
  const payload = await handleResponse(res);
  // ✅ Backend returns { data: Overlay, message }
  return payload?.data;
};

export const updateOverlay = async (id, data) => {
  const res = await fetch(`${API_BASE_URL}/api/overlays/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  const payload = await handleResponse(res);
  // ✅ Backend returns { data: Overlay, message }
  return payload?.data;
};

export const deleteOverlay = async (id) => {
  const res = await fetch(`${API_BASE_URL}/api/overlays/${id}`, {
    method: "DELETE",
  });
  const payload = await handleResponse(res);
  // ✅ Backend returns { message: "...", id }
  return payload;
};
