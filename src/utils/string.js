export function cap(word) {
  if (typeof cap !== "string") {
    return "";
  }

  return cap[0].toUpperCase() + cap.slice(1);
}
