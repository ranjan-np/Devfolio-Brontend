import React from "react";
import { Link } from "react-router-dom";

function QuickActionCard({ statsData }) {
  return statsData.map((_, index: number) => (
    <Link to={statsData[index].path} key={index}>
      <div key={index} className="cursor-pointer">
        <div className="bg-surface-2-base-light dark:bg-surface-2-base-dark dark:hover:bg-background-base-dark hover:bg-secondary-base-light shadow-secondary-base-light flex flex-col items-center gap-1 rounded py-4 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg dark:hover:shadow-none">
          <span>{statsData[index].icon}</span>
          <div className="font-semibold">
            {statsData[index].title == "Write Dev Log" &&
              statsData[index].title}
            {statsData[index].title == "Save Snippet" && statsData[index].title}
            {statsData[index].title == "Add Project" && statsData[index].title}
            {statsData[index].title == "Update Profile" &&
              statsData[index].title}
          </div>
        </div>
      </div>
    </Link>
  ));
}

export default QuickActionCard;
