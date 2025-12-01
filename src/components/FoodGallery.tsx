import { useState } from "react";
import { X } from "lucide-react";

const foodImageIds = [
  "1RIL5sng4CZUxOs3wemonlEhEIoX0ehuL",
  "1z8Zj8TBJdPxzxH-MvGLMc-jnz11jgEtl",
  "18R4XeqXBYkUkkGYrnO3o380Iv1zCpfJw",
  "1g_zLpGJj1tBmKQbdRMa4n0E4xYmz9QMW",
  "1LAza1GZQsVjyW_8a0fgb55zvnQS0omlM",
  "18Cd_gAbET_BozoSpo662NgJKbKoGWmeS",
  "1RqAP7-vNaQ7YwKVZbxFkZx5NKl9JcM3B",
  "1D8SEDRvx4AeInbHB78crMtHI6qVaD9nr",
  "1tSMitne87aK34MjEJ02L_twmtITa0X52",
  "1KAUxOq9SLMyH381L2_lz1mGMdTANFTA7",
  "1wk6fEEiZBGAQYlo8rgAxcXQHfVmqvL1y",
  "1GbpvpfQy2DRcFBsfWJ_roZDbjOrSrRne",
  "1Vkcgj2mSdFCpAvyykcJZqCd9p4Rls8Js",
  "1hAEsAqzM5gHtyKIuOgrn62Sq7va3DZNa",
  "14qkC1vo12BtFP7z1Lv0__HakxWMRO0TE",
  "1SAtIopfGLcEcxwg6tYkXFnwVxMcyUYoR",
  "1oCYAwPjnP91XFfGUCQ5o-kGHnCy1eZY4",
  "1q06DEY_XGGFnHemdvLqr8raWMvQgY8lx",
  "1uChwKpvOEfckfTfvZhZVov0__kZg9bc9",
  "1DAsf_4XU0cAnoZ6o6mJRB74ZTYufr0Lq",
  "1vM6ee18_ZfKJgcexmSOCEcNwYrNrY7xl",
  "1YEfovl0Icp2ru-thrO2KTnxmEDkoKtZo",
  "1UIuXeXUoQOSWrgKLJaayzCKBG2zEhTbq",
  "1XvSrq4c4D6bPuGo4_tc7LadYLoAt-ny_",
  "1DClOcpBbz04k03kwhhkF_TrUPmwbSJVo",
];

const FoodGallery = () => {
  return (
    <div className="container mx-auto px-6 py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {foodImageIds.map((imageId, index) => {
          // Using Google Drive thumbnail URL format (same as working galleries)
          const imageUrl = `https://lh3.googleusercontent.com/d/${imageId}=w400-h400`;
          
          return (
            <div
              key={imageId}
              className="group relative aspect-square overflow-hidden rounded-lg animate-scale-in"
              style={{ animationDelay: `${(index % 8) * 50}ms` }}
            >
              <img
                src={imageUrl}
                alt={`Food ${index + 1}`}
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

export default FoodGallery;