import {
  MessageSquareCode,
  ChevronUp,
  UserRound,
  Settings,
  LogOut,
} from "lucide-react";
// import { signOut } from "../../utilities/backendService/auth";
import type { LucideIcon } from "lucide-react";
import Navbar from "./Navbar";
import { NavLink, useNavigate } from "react-router-dom";
import { useState } from "react";
import ColorPalattePreview from "@/components/dev/ColorPalattePreview";

type dashboardChildrenType = {
  icon: LucideIcon;
  title: string;
  path: string;
};

type dashboardNavigationType = [
  {
    title: string;
    children: dashboardChildrenType[];
  },
];

type SidebarProps = {
  dashboardNavigation: dashboardNavigationType;
  isActive: boolean;
  isExtended: boolean;
  isCollapsed: boolean;
  handleExpand: () => void;
};

function Sidebar({
  dashboardNavigation,
  isActive,
  isExtended,
  isCollapsed,
  handleExpand,
}: SidebarProps) {
  const navigateTo = useNavigate();

  const [displayOptions, setDisplayOptions] = useState(false);

  const handleSignOut = async () => {
    localStorage.removeItem("jwt_token");
    localStorage.removeItem("user");
    navigateTo("/");
  };

  const handleDisplayOptions = () => {
    setDisplayOptions((d) => !d);
  };

  return (
    <>
      {isActive && (
        <div
          className={`${isCollapsed ? "hidden" : "flex"} bg-surface-base-light dark:bg-surface-base-dark text-text-base-light dark:text-text-base-dark flex h-screen w-full max-w-75 flex-col px-5 py-1`}
        >
          <div className="flex h-fit items-center gap-2.5 py-2.5">
            <MessageSquareCode size={25} />
            <div>
              <h2 className="font-bold">Dev-Folio</h2>
              <div className="text-muted-base-light dark:text-muted-base-dark">
                Developer Workspace
              </div>
            </div>
          </div>
          <div className="h-full">
            <ul className="my-5">
              {dashboardNavigation.map((elem, index) => {
                return (
                  <li
                    key={elem.title}
                    className="font-bold transition-all duration-200"
                  >
                    <span className="text-text-secondary-base-light dark:text-text-secondary-base-dark">
                      {elem.title}
                    </span>
                    <ul className="my-2.5 mb-5 flex flex-col gap-3 px-2 text-sm font-semibold">
                      {dashboardNavigation[index].children.map((item) => {
                        return (
                          <li
                            key={item.title}
                            // className={`${activeNavigation == item.title && "bg-accent-2-base-light text-text-base-dark dark:bg-accent-2-base-dark dark:text-text-base-light"} ${activeNavigation == item.title ? "rounded-r-full" : "hover:bg-secondary-light-100 dark:hover:bg-secondary-dark-100 hover:text-secondary-light-600 dark:hover:text-secondary-dark-700 hover:rounded-r-full"} relative flex cursor-pointer items-center gap-1 rounded p-1 transition-all duration-200`}
                          >
                            <NavLink
                              key={item.title}
                              to={item.path}
                              className={({ isActive }) =>
                                `relative flex cursor-pointer items-center gap-1 rounded p-1 transition-all duration-200 ${
                                  isActive
                                    ? "bg-accent-2-base-light text-text-base-dark dark:bg-accent-2-base-dark dark:text-text-base-light rounded-r-full"
                                    : "hover:bg-secondary-light-100 dark:hover:bg-secondary-dark-100 hover:text-secondary-light-600 dark:hover:text-secondary-dark-700 hover:rounded-r-full"
                                }`
                              }
                            >
                              <span className="flex items-center gap-1">
                                {item.icon} {item.title}
                              </span>
                            </NavLink>
                          </li>
                        );
                      })}
                    </ul>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="relative my-4 flex items-center gap-2.5">
            <div
              className={`${displayOptions ? "block" : "hidden"} shadow-secondary-light-100 dark:shadow-secondary-dark-100 absolute bottom-[125%] w-full rounded p-2 shadow-md dark:shadow-sm`}
            >
              <div className="font-semibold">My Account</div>
              {/* <div className="my-1">
                <Link to={"/colorpalattepreview"}>
                  <div className="flex cursor-pointer items-center gap-1">
                    <UserRound size={14} /> Profile
                  </div>
                </Link>
                <div className="flex cursor-pointer items-center gap-1">
                  <Settings size={14} /> Settings
                </div>
              </div> */}
              <div onClick={handleSignOut} className="border-t py-2">
                <div className="hover:bg-primary-base-light dark:hover:bg-primary-base-dark hover:text-text-base-dark dark:hover:text-text-base-light flex cursor-pointer items-center gap-1 rounded p-1 transition-all duration-200">
                  <LogOut size={14} /> Sign out
                </div>
              </div>
            </div>
            <div
              onClick={handleSignOut}
              className="hover:bg-primary-base-light dark:hover:bg-primary-base-dark hover:text-text-base-dark dark:hover:text-text-base-light flex w-full cursor-pointer items-center justify-center gap-1 rounded p-1 transition-all duration-200"
            >
              <LogOut size={14} /> Sign out
            </div>
            {/* <div
              onClick={handleDisplayOptions}
              className="flex w-full items-center gap-2.5 bg-surface-2-base-light p-2 rounded"
            >
              <div className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full">
                <img
                  className="h-full w-full object-cover"
                  src="https://images.unsplash.com/photo-1439127989242-c3749a012eac?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                  alt=""
                />
              </div>
              <div className="flex flex-1 cursor-pointer items-center justify-between">
                <div>
                  <div>Nexus sinClair</div>
                  <div className="">nexus@gmail.com</div>
                </div>
                <ChevronUp className="transition-all duration-200" />
              </div>
            </div> */}
          </div>
        </div>
      )}
      {!isActive && (
        <Navbar
          dashboardNavigation={dashboardNavigation}
          isExtended={isExtended}
          handleExpand={handleExpand}
          handleSignOut={handleSignOut}
        />
      )}
    </>
  );
}

export default Sidebar;
