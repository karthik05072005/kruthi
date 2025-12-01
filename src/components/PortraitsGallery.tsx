import { useState } from "react";
import { X } from "lucide-react";

const portraitsImageIds = [
  "1nexBqTEGriWhcke56uTFYP7R9xxV0lJY",
  "1eHMGYxK8Bm6tlky9qOPoWRVhZCqfD2CV",
  "1nfvkZ3FcXHrza2B2oSvWObcgGf-XMeui",
  "1gL7wL0KMEcP6ae0tkR9D2f4DqGEdvFIp",
  "1VnZQ49lr8jUzdpmQ4Djsnu6X0EfSaXt9",
  "1QMspsrAV0NCvdi70WB79WJcpXwbvlsvK",
  "1Fu545bNyswIFdWKad42GaOmQArtoNWhe",
  "1LGZiYkxGMrjktbJ4A6IgbZLxCieVa1Gl",
  "1dNtPybpf2n163fLMFT6Kl68OVBDBj8fC",
  "1FhK8hxTWMbu401BLvcEYb-61t4cg-2wg",
  "1gbnT3RbjY6LVRRTwpfJAocwuoXRcjanT",
  "1OGrngSqyg3l2wiAvq_hGlmi6NV3GM80V",
  "18Y1M6IPvW9pBDf6wBrvZ1i2TFUfvI7m_",
  "1Ddf4k-WGBBnnJHISk-yJo3ytb0w9hEW6",
  "1Z5ERctCWHc_WY-Fk91vZR4JYRC4Y5dBs",
  "1PlUUXQ0_InC2zOHHTl2lKhEYRQXnbedi",
  "1ZykrpdMFYqRGELtsLh5RAYoZYq2fPslU",
  "1nMdEreDngzY9ygnHUqYy__pMZ18BWSM4",
  "1GLOVNpN2xf3drFsgErRBK1HUAi7zy-L6",
  "104lIVCJGBRuo_Da8I64UU6ABHpQIqp7C",
  "1LXeg7wh7tSShqEPpKqZV17ob21aXZycy",
  "1Y7UFXf8LAKybMnXGNq_hVfR97236xSBl",
  "1AMM8WyrbE_WuFjLr6EsS4MTD4Wla3N3H"
];

const PortraitsGallery = () => {
  return (
    <div className="container mx-auto px-6 py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {portraitsImageIds.map((imageId, index) => {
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
                alt={`Portraits ${index + 1}`}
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

export default PortraitsGallery;