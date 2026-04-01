import { X } from "lucide-react";
import React from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

function ViewDevLog({ currentLogs, currentLogIndex, onClose }) {
  console.log(currentLogs[currentLogIndex]);
  return (
    <div className="absolute top-0 flex h-screen w-screen items-center justify-center overflow-hidden bg-black/40">
      <div className="bg-surface-base-light dark:bg-surface-2-base-dark text-text-base-light dark:text-text-base-dark w-3xl rounded-lg p-5">
        <div
          onClick={onClose}
          className="mb-4 flex items-center justify-between"
        >
          <span className="text-2xl font-semibold">View DevLog</span>
          <span>
            <X className="text-rose-base" />
          </span>
        </div>
        <div>
          <h1 className="mb-1 text-2xl font-bold">
            {currentLogs[currentLogIndex].title}
          </h1>
          <p className="text-text-secondary-base-light prose dark:prose-invert dark:text-text-secondary-base-dark mb-4 max-w-none font-semibold">
            {/* {currentLogs[currentLogIndex].content} */}
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {currentLogs[currentLogIndex].content}
            </ReactMarkdown>
          </p>
          <div className="flex gap-2.5">
            {currentLogs[currentLogIndex].tags.map((tag) => {
              return (
                <div className="bg-secondary-base-light dark:bg-secondary-base-dark dark:text-text-base-light w-fit rounded-full px-2 py-0.5 text-sm">
                  {tag}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ViewDevLog;
