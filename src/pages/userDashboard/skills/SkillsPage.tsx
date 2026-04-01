import { BookOpen, Plus } from "lucide-react";
import React, { useState } from "react";

function Skills({ skills, setSkills }) {
  const [newTag, setNewTag] = useState("");

  const handleTagChange = () => {
    if (newTag && !skills.includes(newTag)) {
      setSkills([...skills, newTag]);
    } else {
      console.log("error");
    }
    setNewTag("");
  };

  const handleRemoveTag = (tag: string) => {
    setSkills((prev) => prev.filter((t) => t !== tag));
  };

  return (
    <div>
      <div className="bg-surface-base-light dark:bg-surface-base-dark shadow-secondary-base-light dark:border-surface-2-base-dark rounded border border-transparent p-5 shadow-md transition-all duration-300 hover:shadow-lg dark:shadow-none dark:hover:shadow-none">
        <div>
          <div className="text-2xl font-semibold">Technical Skills</div>
          <p className="text-text-secondary-base-light dark:text-text-secondary-base-dark text-sm">
            Add Your technical skills and expertise areas
          </p>
        </div>
        <div>
          <div className="flex items-center gap-2">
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
            >
              <Plus />
            </span>
          </div>

          <div className="smallScrollbar my-2 flex gap-2 overflow-auto p-0.5">
            {skills.map((elem) => (
              <span
                key={elem}
                onClick={() => handleRemoveTag(elem)}
                className="bg-secondary-base-light dark:bg-secondary-base-dark dark:text-text-base-light hover:bg-destructive-base-light hover:text-text-base-dark w-fit cursor-pointer rounded-full px-2 py-0.5 text-sm transition-all duration-200 hover:line-through"
                title="Click to remove"
              >
                {elem}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Skills;
