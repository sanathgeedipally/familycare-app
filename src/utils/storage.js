const STORAGE_KEY = "familycare_data";

export function loadData() {
  const rawData = localStorage.getItem(STORAGE_KEY);

  if (rawData) {
    try {
      return JSON.parse(rawData);
    } catch (error) {
      console.error("Error parsing data from localStorage:", error);
      return { members: [] };
    }
  }

  return { members: [] };
}

export function saveData(data) {
  try {
    const stringData = JSON.stringify(data);
    localStorage.setItem(STORAGE_KEY, stringData);
  } catch (error) {
    console.error("Error saving data to localStorage:", error);
  }
}

export function clearData() {
  localStorage.removeItem(STORAGE_KEY);
}
