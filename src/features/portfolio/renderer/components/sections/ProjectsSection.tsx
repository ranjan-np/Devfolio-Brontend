import { ExternalLink, Github, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

function ProjectSection({ data }) {
  const projects = data.projects;
  const defaultImage =
    "https://images.unsplash.com/photo-1572177812156-58036aae439c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D";
  return (
    <div>
      <section
        id="projects"
        className="text-text-base-light dark:text-text-base-dark relative px-4 py-24"
      >
        <div className="container mx-auto max-w-5xl">
          <h2 className="md:text-4cl mb-4 text-center text-3xl font-bold">
            Featured <span className="text-primary">Projects</span>
          </h2>
          <p className="text-muted-foreground mx-auto mb-12 max-w-2xl text-center">
            A collection of projects I worked on while exploring and mastering
            new technologies.
          </p>
          <div className="grid grid-cols-1 gap-8 select-none md:grid-cols-2 lg:grid-cols-3">
            {projects.length > 0 &&
              projects.slice(3).map((project, key) => (
                <a href="https://github.com/">
                  <div
                    key={key}
                    className="group bg-surface-base-light dark:bg-surface-base-dark dark:hover:bg-surface-2-base-dark shadow-secondary-base-light dark:border-surface-2-base-dark overflow-hidden rounded border border-transparent shadow-md transition-all duration-300 hover:shadow-lg dark:shadow-none dark:hover:shadow-none"
                  >
                    <div className="flex h-48 overflow-hidden object-fill">
                      <img
                        src={defaultImage}
                        alt={project.title}
                        className="text-primary w-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                    </div>
                    <div className="p-6">
                      <div className="mb-4 flex flex-wrap gap-2">
                        {project.tags.map((tag, key) => (
                          <span
                            key={key}
                            className="bg-secondary-base-light dark:bg-secondary-base-dark dark:text-text-base-light w-fit rounded-full px-2 py-0.5 text-sm"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>

                      <h3 className="mb-1 text-xl font-semibold">
                        {project.title}
                      </h3>
                      <p className="text-muted-foreground mb-4 text-sm">
                        {project.description. slice(0, 50) + "..."}
                      </p>
                      <div className="flex items-center justify-between">
                        <div className="dark:group-hover:bg-surface-base-dark bg-surface-2-base-light dark:bg-surface-2-base-dark dark:hover:bg-background-base-dark hover:bg-secondary-base-light shadow-secondary-base-light flex w-full cursor-pointer items-center justify-center gap-2.5 rounded p-2 transition-all duration-300">
                          <a
                            href={project.githubUrl}
                            className="text-foreground/80 hover:text-primary transition-colors duration-300"
                            target="_black"
                          >
                            <Github />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </a>
              ))}
          </div>

          <div className="mt-12 text-center">
            <a
              href={data?.contactAndSocialLinks?.github}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary-base-light hover:bg-secondary-base-light text-text-base-dark hover:text-text-base-light dark:bg-primary-base-dark dark:hover:bg-secondary-base-dark dark:text-text-base-dark dark:hover:text-text-base-light mx-auto flex w-fit cursor-pointer items-center gap-2 rounded px-4 py-2 transition-all duration-200"
            >
              Check My Github <ArrowRight size={16} />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
export default ProjectSection;
