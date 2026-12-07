// Seeded pseudo-random generator for consistent daily reservation slots
const seededRandom = function (seed) {
  const m = 2 ** 35 - 31;
  const a = 185852;
  let s = seed % m;
  return function () {
    return (s = (s * a) % m) / m;
  };
};

// Returns available booking times for a given Date object
export const fetchAPI = function (date) {
  const result = [];
  const random = seededRandom(date.getDate());

  for (let i = 17; i <= 23; i++) {
    if (random() < 0.5) {
      result.push(`${i}:00`);
    }
    if (random() < 0.5) {
      result.push(`${i}:30`);
    }
  }
  return result.length > 0 ? result : ["17:00", "18:30", "20:00"];
};

// Simulates submitting reservation form data to a backend endpoint
export const submitAPI = function (formData) {
  return Boolean(formData);
};
