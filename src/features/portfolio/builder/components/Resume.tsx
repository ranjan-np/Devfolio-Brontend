import { Download, Eye, X } from "lucide-react";
import React from "react";

function Resume({ resume, setResume }) {
  return (
    <div>
      <div className="group bg-surface-base-light dark:bg-surface-base-dark dark:hover:bg-surface-2-base-dark shadow-secondary-base-light dark:border-surface-2-base-dark rounded border border-transparent p-5 shadow-md transition-all duration-300 hover:shadow-lg dark:shadow-none dark:hover:shadow-none">
        <div className="mb-2">
          <div className="text-2xl font-semibold">Resume</div>
          <p className="text-text-secondary-base-light dark:text-text-secondary-base-dark text-sm">
            Upload your resume for visitors to download
          </p>
        </div>
        <div>
          <div className="mb-4 flex items-center gap-2">
            <input
              type="file"
              className="w-full rounded px-2 py-1 pl-2 transition-all duration-200 outline-none"
              onChange={(e) => {
                setResume(() => ({
                  resume: e.target.value,
                }));
              }}
            />
          </div>

          <div>
            <div className="mb-2 text-sm font-semibold">Current resume:</div>
            <div className="bg-surface-2-base-light dark:bg-surface-2-base-dark dark:group-hover:bg-surface-base-dark flex justify-between rounded p-4">
              <div className="flex items-center gap-2.5">
                <span>
                  <Download />
                </span>
                <div className="flex flex-col">
                  <span>Nexus_Resume.pdf</span>
                  <span className="text-xs">
                    2.3 MB &middot; Uploaded 2 days ago
                  </span>
                </div>
              </div>
              <div className="flex gap-2.5">
                <span className="rounded p-2">
                  <Eye />
                </span>
                <span className="rounded p-2">
                  <X />
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Resume;
