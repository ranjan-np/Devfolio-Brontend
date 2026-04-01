import { useState } from "react";

// const skills = [
//   { name: "HTML/CSS", level: 95, category: "frontend" },
//   { name: "JavaScript", level: 75, category: "frontend" },
//   { name: "React", level: 50, category: "Frontend" },
//   { name: "Tailwind CSS", level: 65, category: "Frontend" },

//   { name: "Git/GitHub", level: 20, category: "tools" },
//   { name: "Figma", level: 65, category: "tools" },
//   { name: "VS Code", level: 80, category: "tools" },

//   { name: "Laptop Repair", level: 70, category: "additional" },
//   { name: "System Troubleshooting", level: 80, category: "additional" },
// ];


function SkillSection({data}) {
  const skills = data.skills.skills
  return (
    <section id="skills" className="text-text-base-light dark:text-text-base-dark relative px-4 py-24">
      <div className="container mx-auto max-w-5xl">
        <h2 className="mb-12 text-center text-3xl font-bold md:text-4xl">
          My <span className="text-primary">Skills</span>
        </h2>

        {/* <div className="mb-12 flex flex-wrap justify-center gap-4">
          {categories.map((category, key) => (
            <button
              key={key}
              onClick={() => setActiveCategory(category)}
              className={`cursor-pointer rounded-full px-5 py-2 capitalize transition-colors duration-300 ${
                activeCategery === category
                  ? "bg-primary text-primary-foreground"
                  : "bg-secondary/70 text-foreground"
              }`}
            >
              {category}
            </button>
          ))}
        </div> */}

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {skills.map((skill, key) => (
            <div
              key={key}
              className="bg-surface-base-light dark:bg-surface-base-dark p-6 shadow-xs hover:shadow-lg select-none transition-all duration-300"
            >
              <div className="flex justify-center items-center">
                <h3 className="text-lg font-semibold"> {skill}</h3>
              </div>
              {/* <div className="bg-secondary/50 h-2 w-full overflow-hidden rounded-full">
                <div
                  className="bg-primary animate-[grow_1.5s_ease-out h-2 origin-left rounded-full"
                  style={{ width: `${skill.level + "%"}` }}
                />
              </div> */}
              {/* <div className="mt-1 text-right">
                <span className="text-muted-foreground text-sm">
                  {skill.level}%
                </span>
              </div> */}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export default SkillSection;
