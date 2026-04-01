import { BookOpen, Save } from "lucide-react";
import React from "react";

function Notification() {
  return (
    <div>
      <div className="bg-surface-base-light dark:bg-surface-base-dark shadow-secondary-base-light dark:border-surface-2-base-dark mb-5 border border-transparent p-5 shadow-md transition-all duration-300 hover:shadow-lg dark:shadow-none dark:hover:shadow-none">
        <div className="mb-4">
          <div className="text-2xl font-semibold">Notification Preferences</div>
          <p className="text-text-secondary-base-light dark:text-text-secondary-base-dark text-sm">
            Choose what notifications you want to receive
          </p>
        </div>

        <div className="mb-4 flex flex-col gap-2.5">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold">Email Notifications</div>
              <div className="text-text-secondary-base-light dark:text-text-secondary-base-dark text-sm">
                Receive notifications via email
              </div>
            </div>
            <div>
              <input type="checkbox" />
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold">Push Notifications</div>
              <div className="text-text-secondary-base-light dark:text-text-secondary-base-dark text-sm">
                Receive push notifications in your browser
              </div>
            </div>
            <div>
              <input type="checkbox" />
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold">Weekly Digest</div>
              <div className="text-text-secondary-base-light dark:text-text-secondary-base-dark text-sm">
                Get a weekly summary of your activity
              </div>
            </div>
            <div>
              <input type="checkbox" />
            </div>
          </div>
        </div>

        <div>
          <button className="bg-accent-2-base-light dark:bg-accent-2-base-dark text-text-base-dark dark:text-text-base-light shadow-accent-2-base-dark dark:shadow-accent-2-base-light hover:border-cream-base-light dark:hover:border-cream-base-dark flex items-center gap-2.5 rounded border border-transparent px-5 py-2.5 transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
            <span>
              <Save size={20} />
            </span>
            <span>Save Preferences</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Notification;
