const isValidNote = (title, content) => {
  return Boolean(title?.trim() && content?.trim() && title.trim().length <= 100);
};

module.exports = { isValidNote };