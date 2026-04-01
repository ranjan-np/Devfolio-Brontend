import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { useEffect } from "react";

import LandingPage from "@/pages/public/LandingPage";
import SignUpPage from "@/pages/public/SignUpPage";
import SignInPage from "@/pages/public/SignInPage";

import OAuthSuccessPage from "@/pages/public/OAuthSuccessPage";

import UserDashboardLayout from "@/layouts/UserDashboardLayout";

import UserDashboardPage from "@/pages/userDashboard/UserDashboardPage";

import DevLogsPage from "@/pages/userDashboard/devlogs/DevLogsPage";
import NewDevLogPage from "@/pages/userDashboard/devlogs/NewDevLogPage";

import SnippetsPage from "@/pages/userDashboard/snippets/SnippetsPage";
import NewSnippetPage from "@/pages/userDashboard/snippets/NewSnippetPage";

import PortfolioBuilderPage from "@/pages/userDashboard/portfolioBuilder/PortfolioBuilderPage";

import PublicPortfolioPage from "@/pages/public/PublicPortfolioPage";
import PrivatePortfolioPage from "@/pages/userDashboard/portfolio/PrivatePortfolioPage";

import SettingsPage from "@/pages/userDashboard/settings/SettingsPage";

import ColorPalettePreview from "@/components/dev/ColorPalattePreview";

import ProtectedRoute from "@/app/routing/ProtectedRoute";

import { useThemeStore } from "@/store/themeStore";

import { useAuthStore } from "@/features/auth/store/authStore";

function App() {
  const loadUser = useAuthStore((s) => s.loadUser);
  useEffect(() => {
    loadUser();
  });
  useEffect(() => {
    if (window.self !== window.top) {
      document.body.classList.add("demo-mode");
    }
  }, []);

  function AppInitializer({ children }) {
    const theme = useThemeStore((s) => s.theme);

    useEffect(() => {
      document.documentElement.classList.toggle("dark", theme === "dark");
    }, [theme]);

    return children;
  }

  const router = createBrowserRouter([
    {
      path: "/",
      element: <LandingPage />,
    },
    {
      path: "/signup",
      element: <SignUpPage />,
    },
    {
      path: "/signin",
      element: <SignInPage />,
    },
    {
      path: "/oauth-success",
      element: <OAuthSuccessPage />,
    },
    {
      path: "/portfolio/:username",
      element: <PublicPortfolioPage />,
    },
    {
      element: <ProtectedRoute />,
      children: [
        {
          path: "/colorpalattepreview",
          element: <ColorPalettePreview />,
        },
        {
          path: "/dashboard",
          element: <UserDashboardLayout />,
          children: [
            {
              path: "home",
              element: <UserDashboardPage />,
            },
            {
              path: "devlogs",
              element: <DevLogsPage />,
            },
            {
              path: "newdevlog",
              element: <NewDevLogPage />,
            },
            {
              path: "snippets",
              element: <SnippetsPage />,
            },
            {
              path: "newsnippet",
              element: <NewSnippetPage />,
            },
            {
              path: "portfolio-builder",
              element: <PortfolioBuilderPage />,
            },
            {
              path: "portfolio",
              element: <PrivatePortfolioPage />,
            },
            {
              path: "settings",
              element: <SettingsPage />,
            },
          ],
        },
      ],
    },
  ]);

  return (
    <AppInitializer>
      <RouterProvider router={router} />
    </AppInitializer>
  );
}

export default App;
