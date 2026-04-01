import React from "react";
import { BookOpen } from "lucide-react";

function ActivityStatsCard({ statsData }) {
  return statsData.map((_, index: number) => (
    <div
      key={index}
      className="bg-surface-base-light dark:bg-surface-base-dark dark:hover:bg-surface-2-base-dark shadow-secondary-base-light dark:border-surface-2-base-dark rounded-md border border-transparent px-5 py-5 shadow-md transition-all duration-300 hover:shadow-lg dark:shadow-none dark:hover:shadow-none"
    >
      <div className="flex items-center justify-between">
        <div>{statsData[index].title}</div>
        <div className="text-primary-base-light dark:text-primary-base-dark">{statsData[index].icon}</div>
      </div>
      <div className="rounded text-3xl font-semibold">{statsData[index].count}</div>
      {/* <div className="text-l-slateGray-base dark:text-coolGray-base">
        {statsData[index].title == "Dev Logs" && `+0 from last week`}
        {statsData[index].title == "Code Snippets" && `+0 from last week`}
        {statsData[index].title == "Portfolio Views" && `+0% from last week`}
        {statsData[index].title == "streak" && `Keep it up 🔥`}
      </div> */}
    </div>
  ));
}

export default ActivityStatsCard;
