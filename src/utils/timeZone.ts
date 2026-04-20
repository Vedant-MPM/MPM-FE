export const getTimezoneInfo = () => {
  const date = new Date();
  const timeDiff = date.getTimezoneOffset();
  const timeZone = Date().slice(Date().indexOf("(") + 1, Date().lastIndexOf(")"));

  return { timeDiff, timeZone };
};