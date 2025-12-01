import { useState } from "react";
import { X } from "lucide-react";

const candidWeddingImageIds = [
  "1YbwncTkd5gG9mAVoETKZ01WjFN3Nk92O",
  "1VmbciIxmGpq27uI3XAvqETNbEnE9c5Jd",
  "1xxT05kru1xnzNn13ow4xope4bIFruJ0w",
  "1QyF8d0BQ9eT3U7_4FapyIsOY4RZDnbV9",
  "1N-2MNsFP4MBmD6seEFJByYH0lfNUi5zb",
  "1va09RXtmMm8QQ49BocWEgMThXPgKZ60A",
  "12A0PTnz69YFZhCD894Ii1gcuJwzDR7kF",
  "1d_wWn6iuJQaH7jUOv2Npj0-kmHavQxE0",
  "17m_e_cIO8I3-6OQte0DgU7KonwAxg283",
  "1B8MJNR8WI77Cvtrsz4yqUl7JQMJorzhT",
  "1enlxvCiOdFggzgh_eDR1Z7jic-EWGMT3",
  "1hdpEhjRdSZhkk3SjQXxgkbhofG0VBKYS",
  "1zift9XNlLD6zSZj7qdtFSca1GaNNQePb",
  "1AKMjflQSJddzkpi8E77vHEI5Phyor4Cc",
  "1xRy6YLEOS3veuH2QFZ5nOJJMD8T4abzO",
  "12MDafpEr-2hjo2qOmXF-5alHpDHnUNIL",
  "1KodMy53EZP4aTCKFV2Q0jcLhomEBShCF",
  "1CxxbdiymMZseDLdqi8jx0n5EA9H5r07n",
  "1JWUgo5lHCixWhfYDN09FkEAHcqVdx-C9",
  "1cXKfuVAsLPyGvLSbJzLBKliW3o1ziLek",
  "1U-o2vm_jEETchWfsvoX1Yq7BXWWaAv1Z",
  "1P4FJpCI461weC4I_35lFsLkUQJVb8gWq",
  "15Jvjpu5FMOjKGEVj6ejMuk27MDV-5odO",
  "1AczK7D6_i29-Wh4BN-QKJ2My2jDxXDG7",
  "1cKrPxs1-rEdRSPWeMi0CY7d635rWw1Wu",
  "1rssJeMKgmzfYtEeETtO-k_ntkqT0Q2mi",
  "1xinnu2XRuL7RU7MNkbTzsUiGT3gznvGQ",
  "1EQc81m8Yi6V3lwkafAAoVANNIDltBnLA",
  "1SK8RdvJqS8T7ujn4amCcUgIJHXSXvMtO",
  "1rtkpN5ZT9DnQa6Usf1LQx0JaitOUYnxq",
  "1bOF8wF5mfpHS12sIDeocYIQcnDr4hmui",
  "1IY9mtkIl6z4HUh08fh2dwat4-kGstNe_",
  "10lTzXvKxJ1830O27Q04319431J0J0J0J",
  "1QVu0-ijpFq1Rj0LKMcptJkdVtRTDpHuM",
  "1Ia_o64_ReuKmvcr1oqIAKhYCEs6GoKWN",
  "1LGec6LCFIoOEoxcU_FlngHtraCxzd1Am",
  "19nm6fOw0PRL2KKqhp7LYg7N9G4KD7fM-",
  "156TsJ3C-g2HqAmUNZYqyshqandnuPqrQ",
  "1U941s354gVk0ucHQwN2pg3TIJ2VM0LBc",
  "1vMYnGN4ThwXjwUiE-dUY5_QyxVzPdEFL",
  "1EtbqcwpBozy8AmJWNmC0ruSODItjwfX7",
  "1wl_0G2qjg613jATcTukPcOmpo5D5S6do",
  "1EWNCjruxQn96NpPBcpdxyXVRMzTlpEJY",
  "1GzJyG6eq5zwNDDjjyhqCAFYsK8NaE4d8",
  "1rO9_GRzO5sLRaQnL_YqoPf3CFYeFsjEk",
  "1Chr44iZg7tUIVCHyk_LH3gJUCYVRSWk-",
  "1wdKwKvntrmUK279-GXh4yvFzSi21WJsU",
  "1wOIvcUxdmD79-Tii-ZEaGHsvI12eXQ44",
  "1JWIkMS-PryhFQYEP_6EYXkpNPaGNIU_M",
  "1RhXxjbzr5EHAQ3uKeh1rSWZOC4AAs4Iq",
  "1g_HdrjU9UKBzYcv2JQbkHyniKterXpAr",
  "1Jj29GPd_jr4BMLXNmXRZQQrIEwkqvAZ3",
  "1sE_fYQDDSt44XLWSq2wt-gfrspnxg7gW",
  "1AfKfTt1BZdjk-isrPt2Ol4KQMtpiWb3A",
  "1n4mPZplAi_4bQ7gmsWd_9kJ-0-U4OHKe",
  "1845d3sbrhw8kezqOBt-mJCNlDw5cfJ3S",
  "1dhA3ewbVr4hxMRs8TY_PXvNdC-9BQ1N4",
  "1owachH4ms2574_TuZA9fr6iPedp22cR0",
  "1a5TOlKRmpwnpKLBdbTjT4FOEbXXBqmyv",
  "1GyYc7QkqI34XxlS0tQU8bMVIr3ZRIDlr",
  "1RUvJzG7ugKuyvVnipy32lU0yYOOvu2Nf",
  "1llGP1VvGqB_TdhQubkZuuMKInUrC9TQC",
];

const CandidWeddingGallery = () => {
  return (
    <div className="container mx-auto px-6 py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {candidWeddingImageIds.map((imageId, index) => {
          // Using Google Drive thumbnail URL format
          const imageUrl = `https://lh3.googleusercontent.com/d/${imageId}=w400-h400`;
          
          return (
            <div
              key={imageId}
              className="group relative aspect-square overflow-hidden rounded-lg animate-scale-in"
              style={{ animationDelay: `${(index % 8) * 50}ms` }}
            >
              <img
                src={imageUrl}
                alt={`Candid wedding ${index + 1}`}
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  // Fallback to direct Google Drive URL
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

export default CandidWeddingGallery;