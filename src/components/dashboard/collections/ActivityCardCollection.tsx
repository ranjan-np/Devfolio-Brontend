import React from "react";
import ActivityCard from "../cards/ActivityCard";
import { BookOpen, CodeXml } from "lucide-react";

function ActivityCardCollection({ recentDevLogs, recentSnippets }) {
  const statsData = [
    {
      title: "Recent Dev Logs",
      subTitle: "Your latest learning journey entries",
      icon: <BookOpen size={24} />,
      recentData: recentDevLogs
    },
    {
      title: "Recent Snippets",
      subTitle: "Your latest code snippets and solutions",
      icon: <CodeXml size={24} />,
      recentData: recentSnippets
    },
  ];

  return (
    <div className="my-3 grid flex-1 grid-cols-1 gap-5 py-3 lg:grid-cols-2">
      <ActivityCard statsData={statsData} />
    </div>
  );
}

export default ActivityCardCollection;
