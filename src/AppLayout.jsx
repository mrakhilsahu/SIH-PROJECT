import React from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "./components/ui/Header"; // Adjust path to match your project

const AppLayout = () => {
  const location = useLocation();

  // Paths where header should NOT be shown
  const hideHeaderRoutes = ["/student-login", "/student-registration"];
  const shouldShowHeader = !hideHeaderRoutes.includes(location.pathname);

  return (
    <>
      {shouldShowHeader && <Header />}
      <main>
        <Outlet />
      </main>
    </>
  );
};

export default AppLayout;
