export function dateFormattor(date) {
  const regex = new RegExp(/\d\d\d\d\-\d\d\-\d\d/g);
  if (!regex.test(date)) {
    throw new Error("Date should be yyyy-mm-dd", "", "403");
  }

  return new Date(date).toLocaleDateString();
}
