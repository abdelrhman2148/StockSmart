
export const saveToLocal = (key: string, data: any) => {
  localStorage.setItem(`stocksmart_${key}`, JSON.stringify(data));
};

export const getFromLocal = <T,>(key: string, defaultValue: T): T => {
  const stored = localStorage.getItem(`stocksmart_${key}`);
  if (!stored) return defaultValue;
  try {
    return JSON.parse(stored) as T;
  } catch {
    return defaultValue;
  }
};
