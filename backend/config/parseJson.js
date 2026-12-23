// MySQL returns JSON columns as parsed values. MariaDB returns them as text.
const parseJson = (value) => {
  if (value === null || value === undefined || value === "") return [];
  return typeof value === "string" ? JSON.parse(value) : value;
};

module.exports = parseJson;
