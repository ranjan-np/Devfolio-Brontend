import React from "react";
import ActivityStatsCard from "../cards/ActivityStatsCard";
import { BookOpen, CodeXml, Flame, TrendingUp } from "lucide-react";

function ActivityStatsCardCollection({
  devLogsCount,
  snippetsCount,
  portfolioViews,
  streak,
}) {
  const statsData = [
    {
      title: "Dev Logs",
      icon: <BookOpen size={16} />,
      count: devLogsCount
    },
    {
      title: "Code Snippets",
      icon: <CodeXml size={16} />,
      count: snippetsCount
    },
    // {
    //   title: "Portfolio Views",
    //   icon: <TrendingUp size={16} />,
    //   count: portfolioViews
    // },
    // {
    //   title: "streak",
    //   icon: <Flame size={16} />,
    //   count: streak
    // },
  ];

  return (
    <div className="mt-4 grid grid-cols-1 gap-2 md:grid-cols-2 lg:grid-cols-4">
      <ActivityStatsCard statsData={statsData} />
    </div>
  );
}

export default ActivityStatsCardCollection;
