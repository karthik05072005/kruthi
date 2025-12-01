import { useState } from "react";

const babyShootImageIds = [
  "1xoR24E1YG0HhfSB97SseS0EkwLr6klG_",
  "1GE_gsX-ao-RkrwGdMPSvkQaEu709oo1F",
  "1SubehZVOtwuYU3kgE7gQT_XDO8koOA-7",
  "15GotWaOX47qYVxvwtep8A4UjDIxot19H",
  "1hzMO_XUCFDLfkBqjaDuYnXQqW12PWOkd",
  "1t_3qEoWKoTHESbrJ6l0wqHdaXOZQokAZ",
  "1AgOd2dKpZTHVre3e8KVv-Jt5WjQynloh",
  "1-6axdKZFjO6yAPsqCqEb54N98U3FYEZI",
  "1HxLG1hFenoiHW0s9FyT5Lvpi5OWwkOtt",
  "1X0kt0yaZI1fM6fQlmJEp4qv1m9Qz9xh6",
];

const BabyShootGallery = () => {
  return (
    <div className="container mx-auto px-6 py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {babyShootImageIds.map((imageId, index) => {
          // Using Google Drive thumbnail URL format (same as working galleries)
          const imageUrl = `https://lh3.googleusercontent.com/d/${imageId}=w400-h400`;
          
          return (
            <div
              key={imageId}
              className="relative aspect-square overflow-hidden rounded-lg animate-scale-in"
              style={{ animationDelay: `${(index % 8) * 50}ms` }}
            >
              <img
                src={imageUrl}
                alt={`Baby shoot ${index + 1}`}
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  // Fallback to direct Google Drive URL (same as working galleries)
                  target.src = `https://drive.google.com/uc?id=${imageId}`;
                  target.onerror = () => {
                    // Final fallback to placeholder
                    target.src = "https://placehold.co/400x400?text=Image+Not+Available";
                  };
                }}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default BabyShootGallery;
