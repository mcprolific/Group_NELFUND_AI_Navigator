const API_URL = "http://127.0.0.1:8000";

export const sendMessage = async (message) => {
  const res = await fetch(`${API_URL}/chat/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ query: message }),
  });

  if (!res.ok) {
    throw new Error("API error");
  }

  return res.json(); // { text: "", sources: [] }
};

export const checkEligibility = async (institution_type, level) => {
  const res = await fetch(`${API_URL}/eligibility/`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ institution_type, level }),
  });

  if (!res.ok) {
    throw new Error("API error");
  }

  return res.json(); // { institution_type, level, eligible }
};

export const getEligibilityDashboard = async () => {
  const res = await fetch(`${API_URL}/eligibility/dashboard`);
  if (!res.ok) {
    throw new Error("API error");
  }
  return res.json(); // [{ institution_type, level, eligible }]
};
