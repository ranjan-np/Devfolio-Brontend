import React, { useState } from "react";
import {
  ChevronLeft,
  CodeXml,
  CodeXmlIcon,
  Copy,
  Play,
  Plus,
  Save,
  ScrollText,
  Send,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { createSnippet } from "@/features/snippets/services/snippets.service";

function NewSnippet() {
  const navigateTo = useNavigate();
  const languages = [
    "Python",
    "JavaScript",
    "TypeScript",
    "Java",
    "C",
    "C++",
    "Ruby",
    "Go",
    "Swift",
    "PHP",
    "Rust",
    "React",
    "NodeJs"
  ];

  const [snippetData, setSnippetData] = useState({
    title: "",
    description: "",
    language: "",
    code: "",
    tags: [],
  });
  const [newTag, setNewTag] = useState("");

  const handleReturn = () => {
    navigateTo(-1);
  };

  const handleSave = () => {
    createSnippet(snippetData);
    navigateTo(-1);
  };

  const handlePublish = () => {
    console.log("snippet published");
    navigateTo(-1);
  };

  const handleTagChange = () => {
    if (newTag && !snippetData.tags.includes(newTag)) {
      setSnippetData({ ...snippetData, tags: [...snippetData.tags, newTag] });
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
            <div className="text-4xl font-semibold">New Snippet</div>
            <div className="text-l-slateGray-base dark:text-coolGray-base">
              Save a reusable code snippet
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
        <div className="col-span-2">
          <div className="bg-surface-base-light dark:bg-surface-base-dark shadow-secondary-base-light dark:border-surface-2-base-dark col-span-2 mb-5 h-fit border border-transparent p-6 shadow-md transition-all duration-300 hover:shadow-lg dark:shadow-none dark:hover:shadow-none">
            <div className="mb-4 flex items-center gap-2">
              <CodeXml />
              <span className="text-2xl font-semibold">Snippet details</span>
            </div>
            <div className="mb-4 flex flex-col">
              <label htmlFor="" className="mb-2 font-semibold">
                Title
              </label>
              <input
                type="text"
                value={snippetData.title}
                onChange={(e) =>
                  setSnippetData({ ...snippetData, title: e.target.value })
                }
                placeholder="Enter your Snippet title..."
                className="outline-primary-base-light dark:outline-primary-base-dark bg-surface-2-base-light dark:bg-surface-2-base-dark w-full rounded px-2 py-1 transition-all duration-200"
                // className="border-l-coolGrayLight-base dark:border-d-coolGrayDark-base bg-l-offwhite-base dark:bg-d-spaceGray-base text-graphite-base dark:text-d-paleWhite-base w-full rounded border-3 px-2 py-1 transition-all duration-200 outline-none focus:border-slate-300"
              />
            </div>
            {/* <div className="mb-4 flex flex-col">
              <label htmlFor="" className="mb-2 font-semibold">
                Description
              </label>
              <textarea
                name=""
                id=""
                value={snippetData.description}
                onChange={(e) =>
                  setSnippetData({
                    ...snippetData,
                    description: e.target.value,
                  })
                }
                placeholder="Describe what this snippet does..."
                className="smallScrollbar border-l-coolGrayLight-base dark:border-d-coolGrayDark-base bg-l-offwhite-base dark:bg-d-spaceGray-base text-graphite-base dark:text-d-paleWhite-base h-[10vh] w-full rounded border-3 px-2 py-1 text-sm transition-all duration-200 ease-linear outline-none focus:border-slate-300"
              ></textarea>
            </div> */}

            <div className="flex flex-col">
              <label htmlFor="" className="mb-2 font-semibold">
                Language
              </label>

              <div className="bg-surface-2-base-light dark:bg-surface-2-base-dark flex w-full items-center rounded px-2 py-1 transition-all duration-200">
                <select
                  name=""
                  id=""
                  value={snippetData.language}
                  onChange={(e) =>
                    setSnippetData({ ...snippetData, language: e.target.value })
                  }
                  className="w-full transition-all duration-200 outline-none"
                >
                  <option value="" className="hidden">
                    select language
                  </option>
                  {languages.map((language, index) => {
                    return <option key={index} value={language}>{language}</option>;
                  })}
                </select>
              </div>
            </div>
          </div>

          <div className="bg-surface-base-light dark:bg-surface-base-dark shadow-secondary-base-light dark:border-surface-2-base-dark border border-transparent p-6 shadow-md transition-all duration-300 hover:shadow-lg dark:shadow-none dark:hover:shadow-none">
            <div className="flex flex-col items-center gap-2">
              <div className="mb-4 flex w-full justify-between">
                <span className="text-2xl font-semibold">Code</span>
                {/* <div className="flex gap-2.5">
                  <div className="border-l-coolGrayLight-base dark:border-d-coolGrayDark-base rounded border p-1">
                    <Copy size={18} />
                  </div>
                  <div className="border-l-coolGrayLight-base dark:border-d-coolGrayDark-base rounded border p-1">
                    <Play size={18} />
                  </div>
                </div> */}
              </div>

              <textarea
                name=""
                id=""
                value={snippetData.code}
                onChange={(e) =>
                  setSnippetData({ ...snippetData, code: e.target.value })
                }
                placeholder="Paste your code here"
                className="bg-surface-2-base-light dark:bg-surface-2-base-dark focus:border-muted-base-dark dark:focus:border-muted-base-light mt-2 h-[30vh] w-full rounded border border-transparent px-2 py-1 pl-2 transition-all duration-200 outline-none"
              ></textarea>
            </div>
          </div>
        </div>

        <div className="space-y-5">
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
                className="bg-secondary-base-light hover:bg-surface-2-base-light text-text-base-light rounded p-2 transition-all duration-200"
                // className="bg-l-offwhite-base dark:bg-d-spaceGray-base hover:bg-l-coolGrayLight-base dark:hover:bg-d-slateGrayLight-base border-l-coolGrayLight-base dark:border-d-coolGrayDark-base rounded border p-2"
              >
                <Plus />
              </span>
            </div>

            {/* <div className="smallScrollbar flex gap-2 overflow-auto p-0.5"> */}

            {snippetData.tags.length > 0 && <div>Tags Added: </div>}
            <div className="smallScrollbar flex gap-2 overflow-auto p-0.5">
              {snippetData.tags.map((elem) => {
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
            {/* <div className="outline-l-coolGrayLight-base dark:outline-d-coolGrayDark-base bg-l-white dark:bg-graphite-base text-l-slateGray-base dark:text-coolGray-base w-fit rounded-full px-2 py-0.5 text-sm outline">
                React
              </div>
              <div className="outline-l-coolGrayLight-base dark:outline-d-coolGrayDark-base bg-l-white dark:bg-graphite-base text-l-slateGray-base dark:text-coolGray-base w-fit rounded-full px-2 py-0.5 text-sm outline">
                Next
              </div>
              <div className="outline-l-coolGrayLight-base dark:outline-d-coolGrayDark-base bg-l-white dark:bg-graphite-base text-l-slateGray-base dark:text-coolGray-base w-fit rounded-full px-2 py-0.5 text-sm outline">
                TypeScript
              </div> */}
            {/* </div> */}
          </div>

          <div className="bg-surface-base-light dark:bg-surface-base-dark shadow-secondary-base-light dark:border-surface-2-base-dark border border-transparent p-6 shadow-md transition-all duration-300 hover:shadow-lg dark:shadow-none dark:hover:shadow-none">
            <div className="mb-4 text-2xl font-semibold">Tips</div>

            <div className="mb-2">
              <div className="mb-1 font-semibold">Good snippet practices:</div>
              <ul className="text-l-slateGray-base dark:text-coolGray-base list-disc pl-4 text-sm">
                <li>Add clear comments</li>
                <li>Use Descriptive names</li>
                <li>Include usage example</li>
                <li>Keep it focused</li>
              </ul>
            </div>

            <div>
              <div className="mb-1 font-semibold">Tagging suggestions:</div>
              <ul className="text-l-slateGray-base dark:text-coolGray-base list-disc pl-4 text-sm">
                <li>Use specific technology names</li>
                <li>Add purpose tags (utility, helper)</li>
                <li>Include difficulty level</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NewSnippet;
