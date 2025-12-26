const BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:8080';

export async function submitComplaint(formData) {
  const url = `${BASE_URL}/api/v1/compliant/`;
  const res = await fetch(url, {
    method: 'POST',
    body: formData
  });

  if (!res.ok) {
    let errMsg = `HTTP ${res.status}`;
    try {
      const jsonErr = await res.json();
      if (jsonErr && jsonErr.message) errMsg = jsonErr.message;
    } catch (e) {
      const text = await res.text().catch(() => '');
      if (text) errMsg = text;
    }
    const err = new Error(errMsg);
    err.status = res.status;
    throw err;
  }

  const json = await res.json();
  // ApiResponse: { success, message, data }
  return json;
}

export async function getComplaintByReference(reference) {
  const url = `${BASE_URL}/api/v1/compliant/reference/${encodeURIComponent(reference)}`;
  const res = await fetch(url, { method: 'GET' });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Failed to fetch complaint: ${res.status} ${text}`);
  }

  const json = await res.json();
  return json;
}
