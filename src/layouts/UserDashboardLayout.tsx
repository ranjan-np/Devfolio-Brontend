import { Outlet } from "react-router-dom";
import Toolbar from "@/features/userDashboard/components/Toolbar";
import Sidebar from "@/components/layout/Sidebar";
import { Book, CodeXml, Earth, House, Settings, UserRound } from "lucide-react";
import { useEffect, useState } from "react";

function AppLayout() {
  
  // Navigation links
  const dashboardNavigation = [
    {
      title: "Main",
      children: [
        {
          icon: <House />,
          title: "Dashboard",
          path: "/dashboard/home",
        },
        {
          icon: <Book />,
          title: "Dev Logs",
          path: "/dashboard/devlogs",
        },
        {
          icon: <CodeXml />,
          title: "Code Snippets",
          path: "/dashboard/snippets",
        },
        {
          icon: <UserRound />,
          title: "Portfolio Builder",
          path: "/dashboard/portfolio-builder",
        },
        {
          icon: <Earth />,
          title: "Public Profile",
          path: "/dashboard/portfolio",
        },
      ],
    },
    // {
    //   title: "Account",
    //   children: [
    //     {
    //       icon: <Settings />,
    //       title: "Settings",
    //       path: "/dashboard/settings",
    //     },
    //   ],
    // },
  ];

  // sidebar states
  const [isActive, setIsActive] = useState<boolean>();
  const [isCollapsed, setIsCollapsed] = useState<boolean>(false);
  const [viewPortWidth, setViewPortWidth] = useState<number>(window.innerWidth);

  
  const handleCollapse = () => {
    setIsCollapsed(i => !i);
  }
  
  useEffect(() => {
    const handleViewPortResize = () => {
      if (viewPortWidth <= 790) {
        setIsActive(false);
      } else {
        setIsActive(true);
      }
    };
    handleViewPortResize();
  }, [viewPortWidth]);

  window.addEventListener("resize", () => {
    const newViewPortWidth = window.innerWidth;
    setViewPortWidth(newViewPortWidth);
  });

  // Navbar states
  const [isExtended, setIsExtended] = useState<boolean>(false);

  const handleExpand = () => {
    setIsExtended((i) => !i);
    if (isExtended) {
      document.body.style.overflow = "auto";
    } else {
      document.body.style.overflow = "hidden";
    }
  };

  return (
    <div className={`${isActive ? "flex" : "flex flex-col"}`}>
      <Sidebar dashboardNavigation={dashboardNavigation} isActive={isActive} isExtended={isExtended} isCollapsed={isCollapsed} handleExpand={handleExpand} />
      <div className={`flex flex-col w-full h-screen`}>
        <Toolbar
          isActive={isActive}
          isCollapsed={isCollapsed}
          handleCollapse={handleCollapse}
          isExtended={isExtended}
          handleExpand={handleExpand}
        />
        <Outlet />
      </div>
      {isExtended && <div className="absolute h-screen w-screen bg-[rgba(0,0,0,0.4)] z-10"></div>}
    </div>
  );
}
export default AppLayout;
