import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PortfolioBuilderInfo from "@/pages/userDashboard/portfolioBuilder/PortfolioBuilderInfoPage";

import { savePortfolioProfile, getPortfolioProfile } from "@/features/portfolio/services/portfolio.service";

import { saveSkills, getSkills } from "@/features/skills/services/skills.service";

// import { saveResume, getResume } from "@/features/resume/services/resume.service";

import { getProjects } from "@/features/projects/services/project.service";

function PortfolioBuilder() {
  const [profile, setProfile] = useState({
    profileInfo: {
      profileImg: "",
      fullName: "",
      professionalTitle: "",
      bio: "",
      location: "",
    },
    contactAndSocialLinks: {
      email: "",
      website: "",
      github: "",
      linkedIn: "",
      twitter: "",
    },
  });

  const [skills, setSkills] = useState([]);
  const [projects, setProjects] = useState([]);
  // const [resume, setResume] = useState("");

  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const EMPTY_PROFILE = {
      profileInfo: {
        profileImg: "",
        fullName: "",
        professionalTitle: "",
        bio: "",
        location: "",
      },
      contactAndSocialLinks: {
        email: "",
        website: "",
        github: "",
        linkedIn: "",
        twitter: "",
      },
    };

    const loadPortfolioData = async () => {
      try {
        setIsLoading(true);

        const [profileRes, skillsRes, projectsRes, resumeRes] =
          await Promise.all([
            getPortfolioProfile(),
            getSkills(),
            getProjects(),
            // getResume(),
          ]);

        const profileData = profileRes?.profile ?? profileRes ?? {};

        setProfile({
          ...EMPTY_PROFILE,
          ...profileData,
          profileInfo: {
            ...EMPTY_PROFILE.profileInfo,
            ...profileData.profileInfo,
          },
          contactAndSocialLinks: {
            ...EMPTY_PROFILE.contactAndSocialLinks,
            ...profileData.contactAndSocialLinks,
          },
        });

        setSkills(skillsRes?.skills ?? skillsRes ?? []);
        setProjects(projectsRes ?? []);
        // setResume(resumeRes?.resume ?? "");
      } catch (error) {
        console.error("Failed to load portfolio data:", error);
      } finally {
        setIsLoading(false);
      }
    };

    loadPortfolioData();
  }, []);

  const handleSave = async () => {
    // if (!profile.profileInfo.fullName) {
    //   console.error("Full name is required");
    //   return;
    // }

    try {
      const requests: Promise<any>[] = [];

      requests.push(savePortfolioProfile(profile));
      requests.push(saveSkills(skills));

      // if (resume) {
      //   requests.push(saveResume(resume));
      // }

      await Promise.all(requests);

      console.log("All portfolio sections saved successfully");
    } catch (error) {
      console.error("One or more saves failed:", error);
    }
  };

  if (isLoading) {
    return (
      <div className="bg-surface-base-light dark:bg-surface-base-dark flex h-full items-center justify-center">
        <div className="flex items-center justify-center p-8">
          <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-blue-500"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-background-base-light dark:bg-background-base-dark text-text-base-light dark:text-text-base-dark flex h-full flex-col overflow-auto p-2">
      <div className="flex flex-col sm:justify-between lg:flex-row lg:items-center">
        <div>
          <h1 className="flex gap-1 text-4xl font-bold">
            <span>Portfolio Builder</span>
          </h1>
          <p className="text-text-secondary-base-light dark:text-text-secondary-base-dark my-1">
            Create and customize your developer portfolio
          </p>
        </div>
        <div className="flex flex-col gap-2.5 sm:flex-row">
          <Link
            to={"/dashboard/portfolio"}
            className="bg-surface-2-base-light dark:bg-surface-2-base-dark dark:hover:bg-background-base-dark hover:bg-secondary-base-light hover:border-surface-2-base-light dark:hover:border-surface-2-base-dark w-full rounded border border-transparent px-6 py-4 transition-all duration-200 hover:shadow-lg lg:w-fit"
          >
            <button>Preview Public Profile</button>
          </Link>
          <button
            onClick={handleSave}
            className="bg-primary-base-light hover:bg-secondary-base-light text-text-base-dark hover:text-text-base-light dark:bg-primary-base-dark dark:hover:bg-secondary-base-dark dark:text-text-base-dark dark:hover:text-text-base-light w-full rounded px-6 py-4 transition-all duration-200 lg:w-fit"
          >
            Save Changes
          </button>
        </div>
      </div>

      <div>
        <PortfolioBuilderInfo
          profile={profile}
          setProfile={setProfile}
          skills={skills}
          setSkills={setSkills}
          projects={projects}
          setProjects={setProjects}
          // resume={resume}
          // setResume={setResume}
        />
      </div>
    </div>
  );
}
export default PortfolioBuilder;
