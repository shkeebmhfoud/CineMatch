import React from "react";
import AppProvider from "./routes";
import { UserProvider, WatchlistProvider } from "./providers";
const App = () => {
  return (
    <UserProvider>
      <WatchlistProvider>
        <AppProvider />
      </WatchlistProvider>
    </UserProvider>
  );
};

export default App;
