import React from 'react'
import { BookOpen, CodeXml, File, Plus, UserRound } from "lucide-react";
import QuickActionCard from '../cards/QuickActionCard';

function QuickActionCardCollection() {

  const statsData = [
    {
      title: "Write Dev Log",
      icon: <File size={20} />,
      path: "/dashboard/newdevlog",
    },
    {
      title: "Save Snippet",
      icon: <CodeXml size={20} />,
      path: "/dashboard/newsnippet"
    },
    // {
    //   title: "Add Project",
    //   icon: <Plus size={20} />,
    // },
    // {
    //   title: "Update Profile",
    //   icon: <UserRound size={20} />,
    // },
  ];
  
  return (
    <div className="mt-4 grid grid-cols-2 gap-5 py-2.5 sm:grid-cols-2 md:grid-cols-2">
      <QuickActionCard statsData={statsData} />
    </div>
  );
}

export default QuickActionCardCollection