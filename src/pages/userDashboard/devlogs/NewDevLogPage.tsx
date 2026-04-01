import React, { useState } from "react";
import {
  ChevronLeft,
  Code,
  Eye,
  Plus,
  Save,
  ScrollText,
  Send,
} from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { useNavigate } from "react-router-dom";
import { createDevLog } from "@/features/devlogs/services/devlogs.service";

function NewDevLog() {
  const navigateTo = useNavigate();

  const [preview, setPreview] = useState(false);
  const [logData, setLogData] = useState({
    title: "",
    content: "",
    tags: [],
  });
  const [newTag, setNewTag] = useState("");

  const handleReturn = () => {
    navigateTo(-1);
  };

  const handleSave = () => {
    createDevLog(logData);
    navigateTo(-1);
  };

  const handlePublish = () => {
    console.log(logData);
    console.log("log published");
    // navigateTo(-1);
  };

  const handleTagChange = () => {
    if (newTag && !logData.tags.includes(newTag)) {
      setLogData({ ...logData, tags: [...logData.tags, newTag] });
    } else console.log("error");
    setNewTag("");
  };

  return (
    <div className="bg-background-base-light dark:bg-background-base-dark text-text-base-light dark:text-text-base-dark flex h-full flex-col overflow-auto p-2">
      <div className="mb-5 flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
        <div className="flex items-center gap-5">
          <div onClick={handleReturn}>
            <ChevronLeft />
          </div>
          <div>
            <div className="text-4xl font-semibold">New Devlog</div>
            <div className="text-l-slateGray-base dark:text-coolGray-base">
              Document your learning journey
            </div>
          </div>
        </div>
        <div className="flex flex-col gap-2.5 sm:flex-row">
          <button
            onClick={handleSave}
            className="bg-primary-base-light hover:bg-secondary-base-light text-text-base-dark hover:text-text-base-light dark:bg-primary-base-dark dark:hover:bg-secondary-base-dark dark:text-text-base-dark dark:hover:text-text-base-light flex w-full gap-2 rounded px-6 py-4 transition-all duration-200"
          >
            <Save /> Save Draft
          </button>
          {/* <button
            onClick={handlePublish}
            className="bg-primary-base hover:bg-l-electricBlue dark:hover:bg-d-electricBlue text-l-white hover:text-d-electricBlue dark:hover:text-l-electricBlue flex w-full gap-2 rounded px-6 py-4 transition-all duration-200 lg:w-fit"
          >
            <Send /> Publish
          </button> */}
        </div>
      </div>
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="bg-surface-base-light dark:bg-surface-base-dark shadow-secondary-base-light dark:border-surface-2-base-dark col-span-2 h-fit border border-transparent p-6 shadow-md transition-all duration-300 hover:shadow-lg dark:shadow-none dark:hover:shadow-none">
          <div className="mb-4 flex items-center gap-2">
            <ScrollText />
            <span className="text-2xl font-semibold">Content</span>
          </div>
          <div className="mb-4">
            <div className="flex flex-col">
              <label htmlFor="" className="mb-2 font-semibold">
                Title
              </label>
              <input
                type="text"
                value={logData.title}
                onChange={(e) =>
                  setLogData({ ...logData, title: e.target.value })
                }
                placeholder="Enter your DevLog title..."
                className="outline-primary-base-light dark:outline-primary-base-dark bg-surface-2-base-light dark:bg-surface-2-base-dark w-full rounded px-2 py-1 transition-all duration-200"
                // className="border-l-coolGrayLight-base dark:border-d-coolGrayDark-base bg-l-offwhite-base dark:bg-d-spaceGray-base text-graphite-base dark:text-d-paleWhite-base w-full rounded border-3 px-2 py-1 transition-all duration-200 outline-none focus:border-slate-300"
              />
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between">
              <label htmlFor="" className="mb-2 font-semibold">
                Content
              </label>

              <div className="bg-surface-2-base-light dark:bg-surface-base-dark flex w-fit gap-2 rounded p-2">
                <button
                  onClick={() => setPreview(false)}
                  className={`${!preview && "bg-surface-base-light dark:bg-surface-2-base-dark"} flex cursor-pointer items-center gap-2 rounded px-1 py-0.5`}
                >
                  <Code size={18} />
                  Edit
                </button>
                <button
                  onClick={() => setPreview(true)}
                  className={`${preview && "bg-surface-base-light dark:bg-surface-2-base-dark"} flex cursor-pointer items-center gap-2 rounded px-1 py-0.5`}
                >
                  <Eye size={18} />
                  Preview
                </button>
              </div>
            </div>
            {!preview && (
              <textarea
                name=""
                id=""
                value={logData.content}
                onChange={(e) =>
                  setLogData({ ...logData, content: e.target.value })
                }
                placeholder="Start typing to write your devlog..."
                className="bg-surface-2-base-light dark:bg-surface-2-base-dark focus:border-muted-base-dark dark:focus:border-muted-base-light mt-2 h-[50vh] w-full rounded border border-transparent px-2 py-1 pl-2 transition-all duration-200 outline-none"
                // className="smallScrollbar border-l-coolGrayLight-base dark:border-d-coolGrayDark-base bg-l-offwhite-base dark:bg-d-spaceGray-base text-graphite-base dark:text-d-paleWhite-base h-[50vh] w-full rounded border-3 px-2 py-1 text-sm transition-all duration-200 ease-linear outline-none focus:border-slate-300"
              ></textarea>
            )}
            {preview && (
              <div className="prose dark:prose-invert bg-surface-2-base-light dark:bg-surface-2-base-dark focus:border-muted-base-dark dark:focus:border-muted-base-light mt-2 min-h-[50vh] max-w-none rounded border border-transparent px-2 py-1 pl-2 transition-all duration-200 outline-none">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {logData.content || "Write Something to preview..."}
                </ReactMarkdown>
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-5">
          <div className="bg-surface-base-light dark:bg-surface-base-dark shadow-secondary-base-light dark:border-surface-2-base-dark border border-transparent p-6 shadow-md transition-all duration-300 hover:shadow-lg dark:shadow-none dark:hover:shadow-none">
            <div className="mb-1 text-2xl font-semibold">Tags</div>
            <div className="text-l-slateGray-base dark:text-coolGray-base mb-4">
              Add tags to categorize your dev log
            </div>

            <div className="mb-2 flex items-center gap-2">
              <input
                type="text"
                value={newTag}
                onChange={(e) => setNewTag(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key == "Enter") {
                    handleTagChange();
                  }
                }}
                className="bg-surface-2-base-light dark:bg-surface-2-base-dark focus:border-muted-base-dark dark:focus:border-muted-base-light w-full rounded border border-transparent px-2 py-1 pl-2 transition-all duration-200 outline-none"
              />
              <span
                onClick={handleTagChange}
                className="bg-secondary-base-light hover:bg-surface-2-base-light text-text-base-light rounded p-2 transition-all duration-200"
                // className="bg-l-offwhite-base dark:bg-d-spaceGray-base hover:bg-l-coolGrayLight-base dark:hover:bg-d-slateGrayLight-base border-l-coolGrayLight-base dark:border-d-coolGrayDark-base rounded border p-2"
              >
                <Plus />
              </span>
            </div>

            {/* <div className="smallScrollbar flex gap-2 overflow-auto p-0.5"> */}
            {logData.tags.length > 0 && <div>Tags Added: </div>}
            <div className="smallScrollbar flex gap-2 overflow-auto p-0.5">
              {logData.tags.map((elem) => {
                return (
                  <span
                    key={elem}
                    className="outline-l-coolGrayLight-base dark:outline-d-coolGrayDark-base bg-l-white dark:bg-graphite-base text-l-slateGray-base dark:text-coolGray-base w-fit rounded-full px-2 py-0.5 text-sm outline"
                  >
                    {elem}
                  </span>
                );
              })}
            </div>
            {/* </div> */}
          </div>

          {/* <div className="bg-l-white dark:bg-graphite-base text-graphite-base dark:text-d-paleWhite-base border-l-coolGrayLight-base dark:border-d-coolGrayDark-base border p-6">
            <div className="mb-1 text-2xl font-semibold">Publishing</div>
            <div className="text-l-slateGray-base dark:text-coolGray-base mb-4">
              Control how your dev log is published
            </div>

            <div className="mb-4">
              <div className="mb-2 font-semibold">Status</div>
              <div className="grid grid-cols-2 gap-2.5">
                <button className="rounded border py-1.5">Draft</button>
                <button className="rounded border py-1.5">Publish</button>
              </div>
            </div>

            <ul className="text-l-slateGray-base dark:text-coolGray-base flex flex-col gap-1 text-sm">
              <li>Drafts are only visible to you</li>
              <li>Published logs appear on your public profile</li>
              <li>You can always change the status later</li>
            </ul>
          </div> */}

          <div className="bg-surface-base-light dark:bg-surface-base-dark shadow-secondary-base-light dark:border-surface-2-base-dark border border-transparent p-6 shadow-md transition-all duration-300 hover:shadow-lg dark:shadow-none dark:hover:shadow-none">
            <div className="mb-4 text-2xl font-semibold">Writing Tips</div>

            <div className="mb-2">
              <div className="mb-1 font-semibold">Structure your log:</div>
              <ul className="text-l-slateGray-base dark:text-coolGray-base list-disc pl-4 text-sm">
                <li>What you learned</li>
                <li>Challenges faced</li>
                <li>Solutions found</li>
                <li>Next steps</li>
              </ul>
            </div>

            <div>
              <div className="mb-1 font-semibold">Markdown support:</div>
              <ul className="text-l-slateGray-base dark:text-coolGray-base list-disc pl-4 text-sm">
                <li>**Bold** and *Italic*</li>
                <li>- Bullet points</li>
                <li>`Code snippets`</li>
                <li># Headers</li>
                <li>## Sub headers</li>
                {/* <li>[Links](url)</li> */}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NewDevLog;
