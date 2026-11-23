import { env } from "../config/env";

export function pathConnector(path) {
  if (typeof path !== "string") {
    return "";
  }

  const baseURL = env.IMAGE;

  return baseURL + path;
}
