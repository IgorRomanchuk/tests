import { FC } from "react";
import { Outlet } from "react-router";
import Header from "../shared/ui/header";

const DashboardOutlet: FC = () => {
  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
    </>
  );
};

export default DashboardOutlet;
