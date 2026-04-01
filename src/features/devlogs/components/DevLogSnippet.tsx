import React, { useState } from "react";
import { Eye, SquarePen, Trash } from "lucide-react";
import EditDevLog from "@/pages/userDashboard/devlogs/EditDevLogPage";
import { createPortal } from "react-dom";
import DeleteDevLog from "@/pages/userDashboard/devlogs/DeleteDevLogPage";
import ViewDevLog from "@/pages/userDashboard/devlogs/ViewDevLogPage";

function DevLogSnippet({ currentLogs }) {
  const [handleViewPhase, setHandleViewPhase] = useState(false);
  const [handleEditPhase, setHandleEditPhase] = useState(false);
  const [handleDeletePhase, setHandleDeletePhase] = useState(false);
  const [currentLogIndex, setCurrentLogIndex] = useState("");

  const handleView = (index) => {
    setHandleViewPhase((h) => !h);
    setCurrentLogIndex(index);
  };

  const handleEdit = (index) => {
    setHandleEditPhase((h) => !h);
    setCurrentLogIndex(index);
  };
  const handleDelete = (index) => {
    setHandleDeletePhase((h) => !h);
    setCurrentLogIndex(index);
  };

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {currentLogs?.map((log, index) => {
        return (
          <div key={log._id}>
            <div className="bg-surface-base-light dark:bg-surface-base-dark dark:hover:bg-surface-2-base-dark shadow-secondary-base-light dark:border-surface-2-base-dark rounded border border-transparent p-5 shadow-md transition-all duration-300 hover:shadow-lg dark:shadow-none dark:hover:shadow-none">
              <div className="mb-4 flex items-center justify-between">
                {/* <div
                  className={`${log.puglished ? "bg-accent-base-light text-text-base-dark dark:text-text-base-light dark:bg-accent-base-dark" : "bg-muted-base-light text-text-base-dark dark:bg-muted-base-dark dark:text-text-base-light"} rounded-full px-2 py-0.5 text-sm`}
                >
                  {log.published ? "Published" : "Draft"}
                </div> */}
                {/* <div className="flex items-center gap-2">
                  <Eye size={16} />
                  <span>323</span>
                </div> */}
              </div>

              <div className="mb-4">
                <div className="mb-2 text-2xl font-semibold">
                  {currentLogs[index].title}
                </div>
                <p className="text-text-secondary-base-light dark:text-text-secondary-base-dark text-sm">
                  {currentLogs[index].content.length < 70
                    ? currentLogs[index].content
                    : currentLogs[index].content.slice(0, 70) + "..."}
                </p>
              </div>

              <div className="smallScrollbar flex gap-2 overflow-auto p-0.5">
                {currentLogs[index].tags.map((item) => {
                  return (
                    <div
                      key={item}
                      className="bg-secondary-base-light dark:bg-secondary-base-dark dark:text-text-base-light w-fit rounded-full px-2 py-0.5 text-sm"
                    >
                      {item}
                    </div>
                  );
                })}
              </div>

              <div className="text-text-secondary-base-light dark:text-text-secondary-base-dark my-4 flex justify-between text-xs">
                <div>Time</div>
                <div>5 min read</div>
              </div>

              <div className="flex items-center gap-3">
                <div
                  onClick={() => handleView(index)}
                  className="bg-primary-base-light text-text-base-dark hover:bg-secondary-base-light hover:text-text-base-light flex flex-1 items-center justify-center gap-2 rounded p-1 text-center transition-all duration-200"
                >
                  <span>
                    <Eye size={20} />
                  </span>
                  <span>View</span>
                </div>
                <div className="flex gap-1">
                  <div
                    onClick={() => handleEdit(index)}
                    className="bg-secondary-base-light hover:bg-surface-2-base-light text-text-base-light my-1 rounded p-1 transition-all duration-200"
                  >
                    <SquarePen />
                  </div>
                  <div
                    onClick={() => handleDelete(index)}
                    className="bg-secondary-base-light hover:bg-surface-2-base-light text-text-base-light my-1 rounded p-1 transition-all duration-200"
                  >
                    <Trash />
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
      {handleViewPhase &&
        createPortal(
          <ViewDevLog
            currentLogs={currentLogs}
            currentLogIndex={currentLogIndex}
            onClose={() => setHandleViewPhase((h) => !h)}
          />,
          document.body,
        )}
      {handleEditPhase &&
        createPortal(
          <EditDevLog
            currentLogs={currentLogs}
            currentLogIndex={currentLogIndex}
            onClose={() => setHandleEditPhase((h) => !h)}
          />,
          document.body,
        )}
      {handleDeletePhase &&
        createPortal(
          <DeleteDevLog
            currentLogs={currentLogs}
            currentLogIndex={currentLogIndex}
            onClose={() => setHandleDeletePhase((h) => !h)}
          />,
          document.body,
        )}
    </div>
  );
}

export default DevLogSnippet;
