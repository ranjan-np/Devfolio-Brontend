import React from "react";

function FeatureCard({ features }) {
  return (
    <>
      {features.map((item, index) => {
        return (
          <div key={index} className="group rounded-xl border border-black/10 bg-white px-4 py-6 transition-all duration-100 hover:border-primary-light-300">
            <div className="mb-4 w-fit rounded-xl bg-primary-light-200 p-3 group-hover:bg-primary-light-300 text-primary-light-700 transition-all duration-300">
              {item.icon}
            </div>
            <div className="mb-1 text-xl font-semibold">
              {item.title}
            </div>
            <div>
              {item.description}
            </div>
          </div>
        );
      })}
    </>
  );
}

export default FeatureCard;
