
import { createBrowserRouter } from "react-router";
import { AuthLayout } from "./pages/AuthLayout";
import { NotFound } from "./pages/NotFound";
import { Login } from "./pages/Login";
import { SignUp } from "./pages/SignUp";

const router = createBrowserRouter([
  {
    path: "/",
    element: <AuthLayout />,
    errorElement: <NotFound />,
    children: [
      {
        path: "/login",
        element: <Login />,
      },
      {
        path: "/signup",
        element: <SignUp />,
      },
    ],
  },
]);

export default router;
