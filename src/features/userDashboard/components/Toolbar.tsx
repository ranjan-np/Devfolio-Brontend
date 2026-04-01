import { Bell, PanelRightClose, PanelRightOpen, Plus, Sun } from "lucide-react";
import { useThemeStore } from "@/store/themeStore";

function Toolbar(props) {
  const { toggleTheme } = useThemeStore();

  return (
    <div
      className={`bg-surface-base-light dark:bg-surface-base-dark text-text-base-light dark:text-text-base-dark flex h-14 w-full items-center justify-between gap-1 px-2 py-5`}
    >
      <div className="flex items-center">
        <div className="cursor-pointer">
          {props.isActive && !props.isCollapsed && (
            <PanelRightOpen onClick={props.handleCollapse} className="mr-2.5" />
          )}
          {props.isActive && props.isCollapsed && (
            <PanelRightClose
              onClick={props.handleCollapse}
              className="mr-2.5"
            />
          )}
        </div>

        {/* <div>
          <input
            type="text"
            placeholder="Search..."
            className="focus:ring-muted-base-light dark:focus:ring-muted-base-dark hover:ring-muted-base-light dark:hover:ring-muted-base-dark w-4/6 rounded px-2 py-1 outline-none hover:shadow-md focus:shadow-md focus:ring transition-all duration-200"
          />
        </div> */}
      </div>

      <div className="flex items-center gap-5">
        {/* <button className="bg-primary-base-light hover:bg-secondary-base-light text-text-base-dark hover:text-text-base-light dark:bg-primary-base-dark dark:hover:bg-secondary-base-dark dark:text-text-base-dark dark:hover:text-text-base-light cursor-pointer rounded px-5 py-1.5 transition-all duration-200 hover:-translate-y-1">
          {(props.isActive && (
            <span className="flex gap-1">
              <Plus className="p-0.5" />
              New
            </span>
          )) || (
            <span>
              <Plus className="p-0.5" />
            </span>
          )}
        </button> */}
        <div className="flex gap-2">
          {/* <div className="hover:bg-secondary-base-light dark:hover:text-text-base-light relative cursor-pointer rounded transition-all duration-200">
            <Bell className="h-9 w-9 rounded p-2" size={20} />
            <span className="bg-primary-base-light dark:bg-primary-base-dark text-text-base-dark dark:text-text-base-light absolute -top-0.5 -right-0.5 flex h-5 w-5 items-center justify-center rounded-full">
              5
            </span>
          </div> */}
          <div className="hover:bg-secondary-base-light dark:hover:text-text-base-light cursor-pointer rounded transition-all duration-200">
            <Sun
              className="h-9 w-9 rounded p-2 transition-all duration-200"
              size={20}
              onClick={toggleTheme}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
export default Toolbar;
