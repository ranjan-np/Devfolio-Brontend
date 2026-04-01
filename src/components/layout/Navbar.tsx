import { LogOut, Menu, MessageSquareCode } from "lucide-react";
import { Link } from "react-router-dom";

function Navbar(props) {
  const handleExtendedState = () => {
    props.handleExpand();
  };

  const handleSignOutState = () => {
    props.handleSignOut();
  };

  return (
    <>
      <div
        className={`${props.isExtended ? "h-max" : "h-14"} ${props.isExtended ? "border-muted-base-light border-b" : ""} bg-surface-base-light dark:bg-surface-base-dark text-text-base-light dark:text-text-base-dark z-20 flex w-full flex-col justify-center px-2 py-1`}
      >
        <div className="text-text-base-light dark:text-text-base-dark flex items-center justify-between">
          <div className="flex h-fit items-center gap-2.5">
            <MessageSquareCode size={25} />
            <div>
              <h2 className="font-bold">Dev-Folio</h2>
              <div className="text-text-base-light dark:text-text-base-dark">
                Developer Workspace
              </div>
            </div>
          </div>
          <div className="p-2">
            <Menu onClick={props.handleExpand} />
          </div>
        </div>
      </div>
      {props.isExtended && (
        <div className="bg-surface-base-light dark:bg-surface-base-dark text-text-base-light dark:text-text-base-dark absolute top-14 z-20 w-full px-5">
          <ul className="my-5">
            {props.dashboardNavigation.map((elem, index) => {
              return (
                <li key={elem.title} className="font-bold">
                  <span className="text-text-secondary-base-light dark:text-text-secondary-base-dark">
                    {elem.title}
                  </span>
                  <ul className="my-2.5 mb-5 flex flex-col gap-3 px-2 text-sm font-semibold">
                    {props.dashboardNavigation[index].children.map((item) => {
                      return (
                        <Link
                          key={item.title}
                          to={item.path}
                          onClick={handleExtendedState}
                        >
                          <li className="group relative flex cursor-pointer items-center gap-1 rounded p-1 transition-all duration-200">
                            <span className="flex items-center gap-1">
                              {item.icon} {item.title}
                            </span>
                            <div className="absolute -right-2 flex h-5 w-5 rotate-45 items-center justify-center transition-all duration-200"></div>
                          </li>
                        </Link>
                      );
                    })}
                  </ul>
                </li>
              );
            })}
          </ul>

          <div>
            <div className="text-text-secondary-base-light dark:text-text-secondary-base-dark mb-2 font-semibold">
              My Account
            </div>

            <div
              onClick={handleSignOutState}
              className="mb-5 flex items-center gap-1 pl-4"
            >
              <LogOut size={22} />
              <span className="text-sm font-semibold">Sign Out</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default Navbar;
