import { Regex } from "lucide-react";
import { AppError } from "../error/AppError";

export function dateFormattor(date) {
  const regex = new RegExp(/\d\d\d\d\-\d\d\-\d\d/g);
  if (!regex.test(date)) {
    throw new AppError("Date should be yyyy-mm-dd", "", "403");
  }

  return new Date(date).toLocaleDateString();
}
