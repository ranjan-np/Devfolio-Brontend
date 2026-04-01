import React, { useEffect, useState } from "react";
import { Calendar, Copy, Edit, Star, Trash, Eye } from "lucide-react";
import DeleteSnippet from "@/pages/userDashboard/snippets/DeleteSnippetPage";
import { createPortal } from "react-dom";
import EditSnippet from "@/pages/userDashboard/snippets/EditSnippetPage";
import { Prism as SyntaxHighlighter } from "react-syntax-highlighter";
import { oneDark, oneLight } from "react-syntax-highlighter/dist/esm/styles/prism";

function CodeSnippetsSnippet({ currentSnippets }) {
  const [handleEditPhase, setHandleEditPhase] = useState(false);
  const [handleDeletePhase, setHandleDeletePhase] = useState(false);
  const [currentSnippetIndex, setCurrentSnippetIndex] = useState("");

  const handleEdit = (index) => {
    setHandleEditPhase((h) => !h);
    setCurrentSnippetIndex(index);
  };

  const handleDelete = (index) => {
    setHandleDeletePhase((h) => !h);
    setCurrentSnippetIndex(index);
  };

  const [isDark, setIsDark] = useState(
  document.documentElement.classList.contains("dark")
);

useEffect(() => {
  const observer = new MutationObserver(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
  });

  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["class"],
  });

  return () => observer.disconnect();
}, []);

  return (
    <div>
      {currentSnippets?.map((_, index) => {
        return (
          <div key={`${_} + ${index}`}>
            <div className="group bg-surface-base-light dark:bg-surface-base-dark dark:hover:bg-surface-2-base-dark shadow-secondary-base-light dark:border-surface-2-base-dark mb-2.5 rounded border border-transparent p-5 shadow-md transition-all duration-300 hover:shadow-lg dark:shadow-none dark:hover:shadow-none">
              <div className="mb-6">
                <div className="flex justify-between">
                  <span className="text-2xl font-semibold">
                    {currentSnippets[index].title}
                  </span>
                  <span>
                    <span className="bg-accent-2-base-light dark:bg-accent-2-base-dark text-text-base-dark dark:text-text-base-light w-fit rounded-full px-2 py-0.5 text-sm">
                      {currentSnippets[index].language}
                    </span>
                  </span>
                </div>
                {/* <div className="text-text-secondary-base-light dark:text-text-secondary-base-dark text-sm">
                  {currentSnippets[index].description}
                </div> */}
              </div>

              <div className="smallScrollbar bg-surface-2-base-light dark:bg-surface-2-base-dark group-hover:dark:bg-surface-base-dark relative mb-2 h-[20vh] max-h-[20vh] min-h-[20vh] w-full overflow-auto rounded-lg">
                {/* <div className="bg-l-offwhite-base dark:bg-d-spaceGray-base hover:bg-l-coolGrayLight-base dark:hover:bg-d-slateGrayLight-base border-l-coolGrayLight-base dark:border-d-coolGrayDark-base absolute top-2.5 right-2.5 rounded p-1">
            <Copy size={20} />
            </div> */}
                {/* <pre className="p-4 text-sm">
                  <code>
                    {currentSnippets[index].code}
                  </code>
                </pre> */}
                <SyntaxHighlighter
                  className="h-full smallScrollbar"
                  language={currentSnippets[index].language || "javascript"}
                  style={isDark ? oneDark : oneLight}
                  customStyle={{
                    margin: 0,
                    // background: "transparent",
                  }}
                >
                  {currentSnippets[index].code}
                </SyntaxHighlighter>
              </div>

              <div className="smallScrollbar mb-4 flex gap-2 overflow-auto p-0.5">
                {currentSnippets[index].tags.map((item) => {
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

              <div className="flex items-center justify-between">
                <div className="text-text-secondary-base-light dark:text-text-secondary-base-dark flex items-center gap-5">
                  <div className="flex items-center gap-1">
                    <span>
                      <Calendar size={14} />
                    </span>
                    <span>{currentSnippets[index].updatedAt.slice(0, 10)}</span>
                  </div>
                  {/* <div className="flex items-center gap-1">
                    <span>
                      <Eye size={14} />
                    </span>
                    <span>69</span>
                  </div> */}
                </div>
                <div className="flex items-center gap-2.5">
                  {/* <div className="bg-secondary-base-light hover:bg-surface-2-base-light text-text-base-light rounded p-2 transition-all duration-200">
                    <Star size={16} />
                  </div> */}
                  <div
                    onClick={() => handleEdit(index)}
                    className="bg-secondary-base-light hover:bg-surface-2-base-light text-text-base-light rounded p-2 transition-all duration-200"
                  >
                    <Edit size={16} />
                  </div>
                  {/* <div className="bg-secondary-base-light hover:bg-surface-2-base-light text-text-base-light rounded p-2 transition-all duration-200">
                    <Copy size={16} />
                  </div> */}
                  <div
                    onClick={() => handleDelete(index)}
                    className="bg-secondary-base-light hover:bg-surface-2-base-light text-text-base-light rounded p-2 transition-all duration-200"
                  >
                    <Trash size={16} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      })}
      {handleEditPhase &&
        createPortal(
          <EditSnippet
            currentSnippets={currentSnippets}
            currentSnippetIndex={currentSnippetIndex}
            onClose={() => setHandleEditPhase((h) => !h)}
          />,
          document.body,
        )}
      {handleDeletePhase &&
        createPortal(
          <DeleteSnippet
            currentSnippets={currentSnippets}
            currentSnippetIndex={currentSnippetIndex}
            onClose={() => setHandleDeletePhase((h) => !h)}
          />,
          document.body,
        )}
    </div>
  );
}

export default CodeSnippetsSnippet;
