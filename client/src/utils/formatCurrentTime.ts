export default function getFormatedDate() {
  const now = new Date()
  // Get weekday, month, and day
  const datePart = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  }).format(now)

  // Get time in 12-hour format with AM/PM
  const timePart = new Intl.DateTimeFormat("en-US", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(now)

  return `${datePart} at ${timePart}`
}
