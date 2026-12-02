// Simple localStorage-based "session" simulation.
// This is NOT real authentication - there is no password check,
// no server, and no encryption. It only remembers a role choice
// in the browser so the prototype can simulate being "logged in".

const SESSION_KEY = "campusSession";

export function loginAs(role, name) {
  const session = {
    role, // "student" or "admin"
    name: name?.trim() || (role === "admin" ? "Admin" : "Student"),
    loggedInAt: new Date().toISOString(),
  };

  try {
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  } catch (error) {
    console.error("Could not save session to localStorage:", error);
  }

  return session;
}

export function getSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    console.error("Could not read session from localStorage:", error);
    return null;
  }
}

export function logout() {
  try {
    localStorage.removeItem(SESSION_KEY);
  } catch (error) {
    console.error("Could not clear session:", error);
  }
}

export function isLoggedIn() {
  return getSession() !== null;
}