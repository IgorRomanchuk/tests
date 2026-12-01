import { Route, Routes } from "react-router";
import { lazy } from "react";
import DashboardOutlet from "../dashboard-outlet.tsx";

const HomePage = lazy(() => import("../../pages/home"));
const UsersPage = lazy(() => import("../../pages/users"));
const UserPage = lazy(() => import("../../pages/user"));
const CounterPage = lazy(() => import("../../pages/counter"));
const ErrorPage = lazy(() => import("../../pages/error"));

const AppRouter = () => (
  <Routes>
    <Route path="/" element={<DashboardOutlet />}>
      <Route index element={<HomePage />} />
      <Route path="users" element={<UsersPage />} />
      <Route path="users/:id" element={<UserPage />} />
      <Route path="counter" element={<CounterPage />} />
      <Route path="*" element={<ErrorPage />} />
    </Route>
  </Routes>
);

export default AppRouter;
