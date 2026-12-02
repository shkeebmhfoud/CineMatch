import { useState } from "react";
import UserContext from "./UserContext";

export default function UserProvider({ children }) {
  const user = {
    name: "Alex",
    email: "alex@example.com",
    pro: false,
    image:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDFpgZYZzP_U9mhzZRaqWFrDIpRBusAjYLVDy2KOTcMt-qYU-giPUBvFoWYHGb1AmJ1oaAYw-NmZ-BJYITXki_SOiYpH-hO6FHcvg1AxtUK9PsTLbqxy2DE0ghACte_KI_Iiw7aiY34hNAdUHVpwiNXJLCEw43HlnWR2dOwGrrlZN6UNY4Y39_sYBVbZmnkEHiEnSa139stn0y2oJTsBtUjsgbaxADW7ipLGKVYXF6s",
  };

  return (
    <UserContext.Provider values={{ user }}>{children}</UserContext.Provider>
  );
}
