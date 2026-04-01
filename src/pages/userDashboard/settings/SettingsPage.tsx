import { useState } from "react";
import Account from "@/features/settings/components/Account";
import Notification from "@/features/settings/components/Notification";
import Privacy from "@/features/settings/components/Privacy";
import Profile from "@/features/settings/components/Profile";

function Settings() {
  const [activeSection, setActiveSection] = useState(1);

  const handleDisplay = (state: number) => {
    setActiveSection(state);
  };

  return (
    <div className="bg-background-base-light dark:bg-background-base-dark text-text-base-light dark:text-text-base-dark flex h-full flex-col overflow-auto p-2">
      <div className="flex flex-col sm:justify-between lg:flex-row lg:items-center">
        <div>
          <h1 className="flex gap-1 text-4xl font-bold">
            <span>Settings</span>
          </h1>
          <p className="text-text-secondary-base-light dark:text-text-secondary-base-dark my-1">
            Manage your account settings and preferences
          </p>
        </div>
      </div>

      <div>
        <div className="bg-surface-2-base-light dark:bg-surface-base-dark mt-6 mb-4 flex gap-2 rounded p-2">
          <button
            onClick={() => handleDisplay(1)}
            className={`${activeSection == 1 && "bg-surface-base-light dark:bg-surface-2-base-dark"} w-full rounded px-1 py-0.5`}
          >
            Profile
          </button>
          <button
            onClick={() => handleDisplay(2)}
            className={`${activeSection == 2 && "bg-surface-base-light dark:bg-surface-2-base-dark"} w-full rounded px-1 py-0.5`}
          >
            Notifications
          </button>
          <button
            onClick={() => handleDisplay(3)}
            className={`${activeSection == 3 && "bg-surface-base-light dark:bg-surface-2-base-dark"} w-full rounded px-1 py-0.5`}
          >
            Privacy
          </button>
          <button
            onClick={() => handleDisplay(4)}
            className={`${activeSection == 4 && "bg-surface-base-light dark:bg-surface-2-base-dark"} w-full rounded px-1 py-0.5`}
          >
            Account
          </button>
        </div>
      </div>

      <div>
        {activeSection == 1 && <Profile />}
        {activeSection == 2 && <Notification />}
        {activeSection == 3 && <Privacy />}
        {activeSection == 4 && <Account />}
      </div>
    </div>
  );
}
export default Settings;
