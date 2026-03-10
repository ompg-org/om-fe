export const convertSecsToHrs = (seconds) => {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  return { hrs, mins, secs };
};

export const formatTimeFromSecs = (seconds) => {
  const { hrs, mins, secs } = convertSecsToHrs(seconds);
  const padZero = (num) => String(num).padStart(2, "0");

  return `${padZero(hrs)}:${padZero(mins)}:${padZero(secs)}`;
};
