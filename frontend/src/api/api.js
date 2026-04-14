const API = "http://localhost:3000/api";

export const loginUser = async (credentials) => {
  const res = await fetch(`${API}/auth/login`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(credentials)
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message);
  return data;
};

export const getJobs = async () => {
  const res = await fetch(`${API}/jobs`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`
    }
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message);
  return data;
};

export const getApplications = async () => {
  const res = await fetch(`${API}/applications`, {
    headers: {
      Authorization: `Bearer ${localStorage.getItem("token")}`
    }
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data.message);
  return data;
};