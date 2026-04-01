import { deleteDevLog } from "@/features/devlogs/services/devlogs.service";
import { X } from "lucide-react";
import React from "react";

function DeleteDevLog({ currentLogs, currentLogIndex, onClose }) {
  const handleDelete = (logId) => {
    deleteDevLog(logId);
    onClose();
  };

  return (
    <div className="absolute top-0 flex h-screen w-screen items-center justify-center overflow-hidden bg-black/40">
      <div className="bg-surface-base-light dark:bg-surface-2-base-dark text-text-base-light dark:text-text-base-dark w-3xl rounded-lg p-5">
        <div
          onClick={onClose}
          className="mb-4 flex items-center justify-between"
        >
          <span className="text-2xl font-semibold">Delete Dev Log</span>
          <span>
            <X className="text-rose-base" />
          </span>
        </div>
        <div className="mb-2">This Action cannot be undone</div>
        <div className="flex gap-2">
          <button
            className="border-primary-base-light dark:border-primary-base-dark w-full rounded border p-2 transition-all duration-200"
            onClick={onClose}
          >
            Cancel
          </button>
          <button
            className="bg-destructive-base-light dark:bg-destructive-base-dark text-text-base-dark dark:text-text-base-light w-full rounded border border-transparent p-2 transition-all duration-200"
            onClick={() => handleDelete(currentLogs[currentLogIndex]._id)}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default DeleteDevLog;
