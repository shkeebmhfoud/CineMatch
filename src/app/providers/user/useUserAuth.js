import { useContext } from "react";
import UserContext from "./UserContext";

export function useUserAuth() {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error("useUserAuth must be used inside UserProvider");
  return ctx;
}
