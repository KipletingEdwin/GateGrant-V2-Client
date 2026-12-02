
import { createBrowserRouter, Navigate } from "react-router";
import LoginPage from "./pages/LoginPage";
import { AppShell } from "./components/layout/AppShell";
import { QueuePage } from "./pages/QueuePage";
import { NewRequestPage } from "./pages/NewRequestPage";
import { RequestDetailPage } from "./pages/RequestDetailPage";
import { AuditLogPage } from "./pages/AuditLogPage";
import { SandboxPage } from "./pages/SandboxPage";


const router = createBrowserRouter([
  {
    path: "/login",
    element: <LoginPage/>
  },
  {
    element: <AppShell/>,
    children: [
      {
        index: true, element: <Navigate to='/requests' replace />
      },
      {
        path: '/requests', element: <QueuePage/>
      },
      {
        path: '/requests/new', element: <NewRequestPage/>
      },
      {
        path: '/requests/:id', element: <RequestDetailPage/>
      },
      {
        path: '/audit', element: <AuditLogPage/>
      },
      {
        path: '/sandbox', element: <SandboxPage/>
      }
    ]
  },

  {
    path: '*', element: <Navigate to="/requests" replace />
  }
]);

export default router;
