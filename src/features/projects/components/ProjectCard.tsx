import { Code, SquareArrowOutUpRight } from "lucide-react";
import React from "react";

function ProjectCard({ project, onDelete }) {
  return (
    <div>
      <div className="group bg-surface-base-light dark:bg-surface-base-dark dark:hover:bg-surface-2-base-dark shadow-secondary-base-light dark:border-surface-2-base-dark overflow-hidden rounded border border-transparent shadow-md transition-all duration-300 hover:shadow-lg dark:shadow-none dark:hover:shadow-none">
        <div className="relative">
          <div>
            {/* <button className="bg-accent-base-dark dark:bg-accent-base-light absolute top-5 right-5 rounded px-2.5 py-1">
              Edit
            </button> */}
            <button
              onClick={() => onDelete(project._id)}
              className="bg-destructive-base-light dark:bg-destructive-base-dark text-text-base-dark dark:text-text-base-light absolute top-5 right-5 cursor-pointer rounded px-2.5 py-1"
            >
              Delete
            </button>
          </div>
          <img
            src="https://images.unsplash.com/photo-1572177812156-58036aae439c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
            alt=""
            className="h-80 w-full object-cover object-top"
          />
        </div>
        <div className="p-5">
          <div>
            <div className="mb-2 text-lg font-semibold">{project.title}</div>
            <p className="text-text-secondary-base-light dark:text-text-secondary-base-dark text-sm">
              {project.description}
            </p>
          </div>
          <div className="smallScrollbar mb-4 flex gap-2 overflow-auto px-0.5">
            {project.tags.map((tag, index) => {
              return (
                <div key={index} className="bg-secondary-base-light dark:bg-secondary-base-dark dark:text-text-base-light my-2 w-fit rounded-full px-2 py-0.5 text-sm">
                  {tag}
                </div>
              );
            })}
          </div>
          {/* <div className="flex gap-2.5">
            <button className="dark:group-hover:bg-surface-base-dark bg-surface-2-base-light dark:bg-surface-2-base-dark dark:hover:bg-background-base-dark hover:bg-secondary-base-light shadow-secondary-base-light flex w-full items-center justify-center gap-2.5 rounded p-2 transition-all duration-300">
              <span>
                <Code size={20} />
              </span>
              <span>Code</span>
            </button>
            <button className="dark:group-hover:bg-surface-base-dark bg-surface-2-base-light dark:bg-surface-2-base-dark dark:hover:bg-background-base-dark hover:bg-secondary-base-light shadow-secondary-base-light flex w-full items-center justify-center gap-2.5 rounded p-2 transition-all duration-300">
              <span>
                <SquareArrowOutUpRight size={20} />
              </span>
              <span>Live</span>
            </button>
          </div> */}
        </div>
      </div>
    </div>
  );
}

export default ProjectCard;
