import React from "react";

function ReviewCard({ review }) { 
  return (
    <>
      {review.map((item, index) => {
        return (
          <div key={index} className="group flex flex-col justify-between rounded-xl border border-black/10 bg-white p-6 transition-all duration-100 hover:border-primary-light-300">
            <div className="mb-2 text-sm font-bold text-primary-light-600">
              Developer Success Story
            </div>

            <div className="mb-1 text-2xl font-semibold">{item.title}</div>
            <div className="mb-4 text-lg">{item.description}</div>
            <div className="flex items-center justify-between gap-5">
              <div className="">
                <div>
                  <img
                    className="h-15 w-15 overflow-hidden rounded-full"
                    src={item.imgSrc}
                    alt=""
                  />
                </div>
              </div>
              <div className="flex-1">
                <div className="font-semibold">{item.name}</div>
                <div className="text-sm">{item.professionalTitle}</div>
              </div>
            </div>
          </div>
        );
      })}
    </>
  );
}

export default ReviewCard;
