import React, { useCallback, useState } from "react";

import NavBar from "../NavBar";
import Footer from "../Footer";
import { Outlet } from "react-router";
import { Toaster } from "react-hot-toast";
import AsideBar from "../AsideBar";

const AppLayout = () => {
  const [close, setCloseSidebar] = useState(true);

  const closeSidebar = useCallback((close) => {
    setCloseSidebar(close);
  });

  return (
    <div className="bg-surface text-on-surface font-body-md text-body-md antialiased selection:bg-primary-container selection:text-on-primary-container">
      <NavBar closeSidebar={closeSidebar} />

      {!close && <AsideBar closeSidebar={closeSidebar} />}

      <main className="w-screen overflow-hidden pt-20 bg-surface min-h-[calc(100vh-20rem)]">
        <Outlet />
      </main>

      <Footer />
      <Toaster />
    </div>
  );
};

export default AppLayout;
