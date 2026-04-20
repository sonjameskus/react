import { Outlet } from "react-router";
import Navigation from "./Navigation";
import { useUserContext } from "../hooks/contextHooks";
import { useEffect } from "react";

const Layout = () => {
  const {handleAutoLogin} = useUserContext();

  useEffect(() => {
    handleAutoLogin();
  }, [])

  return (
    <>
      <Navigation />
      <main>
        <Link to="/login">Login</Link>
        <Link to="/logout">Log Out</Link>
        <Outlet />
      </main>
    </>
  );
};

export default Layout;
