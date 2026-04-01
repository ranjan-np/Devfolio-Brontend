import React, { useState } from "react";
import BasicInfo from "@/features/portfolio/builder/components/BasicInfo";
import Skills from "@/pages/userDashboard/skills/SkillsPage";
import Projects from "@/pages/userDashboard/projects/ProjectsPage";
// import Resume from "../portfolioBuilderInfoSections/Resume";

function PortfolioBuilderInfo({
  profile,
  setProfile,
  skills,
  setSkills,
  projects,
  setProjects,
  // resume,
  setResume,
}) {
  const [activeSection, setActiveSection] = useState(1);

  const handleDisplay = (state: number) => {
    setActiveSection(state);
  };

  return (
    <div>
      <div>
        <div className="bg-surface-2-base-light dark:bg-surface-base-dark mt-6 mb-4 flex gap-2 rounded p-2">
          <button
            onClick={() => handleDisplay(1)}
            className={`${activeSection == 1 && "bg-surface-base-light dark:bg-surface-2-base-dark"} w-full cursor-pointer rounded px-1 py-0.5`}
          >
            Basic Info
          </button>
          <button
            onClick={() => handleDisplay(2)}
            className={`${activeSection == 2 && "bg-surface-base-light dark:bg-surface-2-base-dark"} w-full cursor-pointer rounded px-1 py-0.5`}
          >
            Skills
          </button>
          <button
            onClick={() => handleDisplay(3)}
            className={`${activeSection == 3 && "bg-surface-base-light dark:bg-surface-2-base-dark"} w-full cursor-pointer rounded px-1 py-0.5`}
          >
            Projects
          </button>
          {/* <button
            onClick={() => handleDisplay(4)}
            className={`${activeSection == 4 && "bg-surface-base-light dark:bg-surface-2-base-dark"} w-full cursor-pointer rounded px-1 py-0.5`}
          >
            Resume
          </button> */}
        </div>
      </div>

      <div>
        {activeSection == 1 && (
          <BasicInfo profile={profile} setProfile={setProfile} />
        )}
        {activeSection == 2 && <Skills skills={skills} setSkills={setSkills} />}
        {activeSection == 3 && (
          <Projects projects={projects} setProjects={setProjects} />
        )}
        {/* {activeSection == 4 && <Resume resume={resume} setResume={setResume} />} */}
      </div>
    </div>
  );
}

export default PortfolioBuilderInfo;
