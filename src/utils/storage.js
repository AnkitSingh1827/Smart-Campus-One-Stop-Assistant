// Generic localStorage helper used by every data module
// (Announcements, Events, Complaints, Feedback, Notifications, etc.)
//
// IMPORTANT PROTOTYPE NOTE:
// This is browser localStorage, not a real database. Data is only
// stored on this one browser, on this one device. It is not shared
// between users and is not secure or backed up.

export function loadData(key, seedData) {
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      return JSON.parse(raw);
    }
    // First time this key is used - seed it with the initial sample data
    localStorage.setItem(key, JSON.stringify(seedData));
    return seedData;
  } catch (error) {
    console.error(`Could not load "${key}" from localStorage:`, error);
    return seedData;
  }
}

export function saveData(key, data) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch (error) {
    console.error(`Could not save "${key}" to localStorage:`, error);
    return false;
  }
}