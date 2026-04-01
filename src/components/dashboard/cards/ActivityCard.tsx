import { Clock } from "lucide-react";
import React from "react";

function ActivityCard({ statsData }) {
  function formatDate(isoString) {
    const date = new Date(isoString);

    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  }

  return statsData.map((_, index: number) => (
    <div
      key={index}
      className="bg-surface-base-light dark:bg-surface-base-dark dark:hover:bg-surface-2-base-dark shadow-secondary-base-light dark:border-surface-2-base-dark rounded-md border border-transparent shadow-md transition-all duration-300 hover:shadow-lg dark:shadow-none dark:hover:shadow-none"
    >
      <div className="group flex flex-col gap-4 rounded p-4">
        <div>
          <div className="flex items-center gap-2">
            <span>{statsData[index].icon}</span>
            <span className="text-2xl font-semibold">
              {statsData[index].title}
            </span>
          </div>
          <div className="text-text-secondary-base-light dark:text-text-secondary-base-dark text-sm">
            {statsData[index].subTitle}
          </div>
        </div>
        <div className="smallScrollbar flex max-h-[36vh] flex-1 flex-col gap-2 overflow-auto">
          {statsData[index].recentData?.map((item) => {
            return (
              <div className="bg-surface-2-base-light dark:bg-surface-2-base-dark dark:group-hover:bg-surface-base-dark rounded px-2.5 py-2 transition-all duration-200">
                <div className="font-semibold">{item.title}</div>
                <div className="text-text-secondary-base-light dark:text-text-secondary-base-dark mb-3 flex items-center gap-1 text-sm">
                  <span>
                    <Clock size={14} />
                  </span>
                  <span>{formatDate(item.updatedAt)}</span>
                </div>
                <div className="flex gap-2">
                  {item.tags.map((tag: string) => {
                    return (
                      <div className="bg-secondary-base-light dark:bg-surface-base-dark group-hover:dark:bg-surface-2-base-dark text-primary-base-light dark:text-text-base-dark rounded px-2 py-0.5 text-sm font-semibold">
                        {tag}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

        {/* <button className="bg-primary-base hover:bg-l-electricBlue text-l-white hover:text-d-electricBlue dark:hover:bg-d-electricBlue dark:hover:text-l-electricBlue rounded p-2 text-center transition-all duration-200 hover:-translate-y-1">
          {statsData[index].title == "Recent Dev Logs" && "+ New Dev Log"}
          {statsData[index].title == "Recent Snippets" && "+ Add Snippet"}
        </button> */}
      </div>
    </div>
  ));
}

export default ActivityCard;
