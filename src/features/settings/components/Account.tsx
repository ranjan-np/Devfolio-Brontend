import { Download, Trash } from "lucide-react";
import React from "react";

function Account() {
  return (
    <div>
      <div className="bg-surface-base-light dark:bg-surface-base-dark shadow-secondary-base-light dark:border-surface-2-base-dark mb-5 rounded border border-transparent p-5 shadow-md transition-all duration-300 hover:shadow-lg dark:shadow-none dark:hover:shadow-none">
        <div className="mb-4">
          <div className="text-2xl font-semibold">Data Export</div>
          <p className="text-text-secondary-base-light dark:text-text-secondary-base-dark text-sm">
            Download a copy of your data
          </p>
        </div>

        <div className="mb-4 text-sm font-semibold">
          Export all your dev logs, code snippets, and portfolio data in JSON
          format.
        </div>

        <div>
          <button className="bg-accent-2-base-light dark:bg-accent-2-base-dark text-text-base-dark dark:text-text-base-light shadow-accent-2-base-dark dark:shadow-accent-2-base-light hover:border-cream-base-light dark:hover:border-cream-base-dark flex items-center gap-2.5 rounded border border-transparent px-5 py-2.5 transition-all duration-200 hover:-translate-y-1 hover:shadow-md">
            <span>
              <Download size={20} />
            </span>
            <span>Export Data</span>
          </button>
        </div>
      </div>

      <div className="bg-surface-base-light dark:bg-surface-base-dark shadow-secondary-base-light dark:border-surface-2-base-dark rounded border border-transparent p-5 shadow-md transition-all duration-300 hover:shadow-lg dark:shadow-none dark:hover:shadow-none">
        <div className="mb-4">
          <div className="text-rose-base text-2xl font-semibold">
            Danger Zone
          </div>
          <p className="text-text-secondary-base-light dark:text-text-secondary-base-dark text-sm">
            Irreversible and destructive actions
          </p>
        </div>

        <div className="mb-4 flex items-center justify-between">
          <div>
            <div className="text-sm font-semibold">Delete Account</div>
            <div className="text-text-secondary-base-light dark:text-text-secondary-base-dark text-sm">
              Permanently delete your account and all associated data. This
              action cannot be undone.
            </div>
          </div>
        </div>

        <div>
          <button className="bg-destructive-base-light text-text-base-dark flex items-center gap-2.5 rounded px-5 py-2.5 transition-all duration-300 hover:-translate-y-1">
            <span>
              <Trash size={20} />
            </span>
            <span>Delete Account</span>
          </button>
        </div>
      </div>
    </div>
  );
}

export default Account;
