import { Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import ProjectCard from "@/features/projects/components/ProjectCard";
import NewProject from "@/pages/userDashboard/projects/NewProjectPage";
import { deleteProject } from "@/features/projects/services/project.service";

function Projects({ projects, setProjects }) {
  const [addPhase, setAddPhase] = useState(false);

  const handleAddProject = () => {
    setAddPhase((e) => !e);
  };

  const handleDelete = async (projectId: string) => {
    try {
      await deleteProject(projectId);

      setProjects((prev) =>
        prev.filter((project) => project._id !== projectId),
      );
    } catch (err) {
      console.error("Failed to delete project", err);
    }
  };

  return (
    <div>
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Projects</h1>
          <p className="text-sm text-slate-500">
            Showcase your best work and projects
          </p>
        </div>

        <button
          onClick={handleAddProject}
          className="bg-accent-2-base-light dark:bg-accent-2-base-dark text-text-base-dark dark:text-text-base-light shadow-accent-2-base-dark dark:shadow-accent-2-base-light hover:border-cream-base-light dark:hover:border-cream-base-dark flex w-full items-center gap-2 rounded border border-transparent px-4 py-2 transition-all duration-200 hover:-translate-y-1 hover:shadow-md sm:w-fit"
        >
          <span>
            <Plus />
          </span>

          <span>Add Project</span>
        </button>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project?._id} project={project} onDelete={handleDelete} />
        ))}
      </div>

      {addPhase &&
        createPortal(
          <NewProject
            onClose={() => setAddPhase(false)}
            setProjects={setProjects}
          />,
          document.body,
        )}
    </div>
  );
}

export default Projects;
