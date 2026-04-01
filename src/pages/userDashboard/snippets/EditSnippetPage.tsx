import { updateSnippet } from "@/features/snippets/services/snippets.service";
import { Plus, X } from "lucide-react";
import React, { useState } from "react";

function EditSnippet({ currentSnippets, currentSnippetIndex, onClose }) {
  const [updatedSnippet, setUpdatedSnippet] = useState({
    title: "",
    description: "",
    language: "",
    code: "",
    tags: [...currentSnippets[currentSnippetIndex].tags],
  });
  const [newTag, setNewTag] = useState();

  const handleUpdate = (snippetId) => {
    console.log(updatedSnippet);
    updateSnippet(snippetId, updatedSnippet);
    onClose();
  };

  const handleTagChange = () => {
    if (newTag && !updatedSnippet.tags.includes(newTag)) {
      setUpdatedSnippet({
        ...updatedSnippet,
        tags: [...updatedSnippet.tags, newTag],
      });
    } else console.log("error");
    setNewTag("");
  };

  return (
    <div className="absolute top-0 flex h-screen w-screen items-center justify-center overflow-hidden bg-black/40">
      <div className="bg-surface-base-light dark:bg-surface-2-base-dark text-text-base-light dark:text-text-base-dark w-3xl rounded p-5">
        <div
          onClick={onClose}
          className="mb-4 flex items-center justify-between"
        >
          <span className="text-2xl font-semibold">Edit Snippet</span>
          <span>
            <X className="text-rose-base" />
          </span>
        </div>

        <div className="mb-4">
          <div className="mb-2">
            <label htmlFor="">Title</label>
            <input
              type="text"
              defaultValue={currentSnippets[currentSnippetIndex].title}
              onChange={(e) =>
                setUpdatedSnippet({ ...updatedSnippet, title: e.target.value })
              }
              className="outline-primary-base-light dark:outline-primary-base-dark bg-surface-2-base-light dark:bg-surface-base-dark w-full rounded px-2 py-1 transition-all duration-200"
              // className="border-l-coolGrayLight-base dark:border-d-coolGrayDark-base bg-l-offwhite-base dark:bg-d-spaceGray-base text-graphite-base dark:text-d-paleWhite-base w-full rounded border-3 px-2 py-1 transition-all duration-200 outline-none focus:border-slate-300"
            />
          </div>

          {/* <div className="mb-4">
            <label htmlFor="">Description</label>
            <textarea
              name=""
              id=""
              defaultValue={currentSnippets[currentSnippetIndex].description}
              onChange={(e) =>
                setUpdatedSnippet({
                  ...updatedSnippet,
                  description: e.target.value,
                })
              }
              className="smallScrollbar border-l-coolGrayLight-base dark:border-d-coolGrayDark-base bg-l-offwhite-base dark:bg-d-spaceGray-base text-graphite-base dark:text-d-paleWhite-base w-full rounded border-3 px-2 py-1 text-sm transition-all duration-200 ease-linear outline-none focus:border-slate-300"
            ></textarea>
          </div> */}

          <div>
            <div>Language</div>
            <div className="bg-surface-2-base-light dark:bg-surface-base-dark mb-4 flex w-full items-center rounded px-2 py-2 transition-all duration-200">
              <select
                name=""
                id=""
                value={updatedSnippet.language}
                onChange={(e) =>
                  setUpdatedSnippet({
                    ...updatedSnippet,
                    language: e.target.value,
                  })
                }
                className="w-full transition-all duration-200 outline-none focus:border-slate-300"
              >
                <option
                  value=""
                  className="text-graphite-base dark:text-d-paleWhite-base dark:bg-graphite-base bg-l-white hidden"
                >
                  select language
                </option>
                <option
                  value="java"
                  className="text-graphite-base dark:text-d-paleWhite-base dark:bg-graphite-base bg-l-white"
                >
                  java
                </option>
                <option
                  value="php"
                  className="text-graphite-base dark:text-d-paleWhite-base dark:bg-graphite-base bg-l-white"
                >
                  php
                </option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="">Code</label>
            <textarea
              name=""
              id=""
              defaultValue={currentSnippets[currentSnippetIndex].code}
              onChange={(e) =>
                setUpdatedSnippet({
                  ...updatedSnippet,
                  code: e.target.value,
                })
              }
              className="bg-surface-2-base-light dark:bg-surface-base-dark focus:border-muted-base-dark dark:focus:border-muted-base-light mt-2 h-[20vh] w-full rounded border border-transparent px-2 py-1 pl-2 transition-all duration-200 outline-none"
              // className="smallScrollbar border-l-coolGrayLight-base dark:border-d-coolGrayDark-base bg-l-offwhite-base dark:bg-d-spaceGray-base text-graphite-base dark:text-d-paleWhite-base h-[20vh] w-full rounded border-3 px-2 py-1 text-sm transition-all duration-200 ease-linear outline-none focus:border-slate-300"
            ></textarea>
          </div>

          <div>
            <label htmlFor="">Tags</label>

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
                className="bg-surface-2-base-light dark:bg-surface-base-dark focus:border-muted-base-dark dark:focus:border-muted-base-light w-full rounded border border-transparent px-2 py-1 pl-2 transition-all duration-200 outline-none"
                // className="border-l-coolGrayLight-base dark:border-d-coolGrayDark-base bg-l-offwhite-base dark:bg-d-spaceGray-base text-graphite-base dark:text-d-paleWhite-base w-full rounded border-3 px-2 py-1 pl-2 transition-all duration-200 outline-none focus:border-slate-300"
              />
              <span
                onClick={handleTagChange}
                className="bg-secondary-base-light hover:bg-surface-2-base-light text-text-base-light rounded p-2 transition-all duration-200"
                // className="bg-l-offwhite-base dark:bg-d-spaceGray-base hover:bg-l-coolGrayLight-base dark:hover:bg-d-slateGrayLight-base border-l-coolGrayLight-base dark:border-d-coolGrayDark-base rounded border p-2"
              >
                <Plus />
              </span>
            </div>

            <div className="smallScrollbar flex gap-2 overflow-auto p-0.5">
              <div>Tags Added: </div>
              <div className="smallScrollbar flex gap-2 overflow-auto p-0.5">
                {/* {currentLogs[currentLogIndex].tags.map((elem) => {
                  return (
                    <span
                      key={elem}
                      className="outline-l-coolGrayLight-base dark:outline-d-coolGrayDark-base bg-l-white dark:bg-graphite-base text-l-slateGray-base dark:text-coolGray-base w-fit rounded-full px-2 py-0.5 text-sm outline"
                    >
                      {elem}
                    </span>
                  );
                })} */}
                {updatedSnippet.tags.map((elem) => {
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
            </div>
          </div>
        </div>

        <div className="my-2 flex gap-2">
          {/* <button className="w-full rounded bg-red-400 p-2">
            Save and Publish
          </button> */}
          <button
            onClick={() =>
              handleUpdate(currentSnippets[currentSnippetIndex]._id)
            }
            className="bg-primary-base-light hover:bg-secondary-base-light text-text-base-dark hover:text-text-base-light dark:bg-primary-base-dark dark:hover:bg-secondary-base-dark dark:text-text-base-dark dark:hover:text-text-base-light w-full rounded p-2 transition-all duration-200"
            // className="bg-primary-base hover:bg-l-electricBlue dark:hover:bg-d-electricBlue text-l-white hover:text-d-electricBlue dark:hover:text-l-electricBlue w-full rounded p-2 transition-all duration-200"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}

export default EditSnippet;
