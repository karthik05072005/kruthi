import { useState } from "react";
import { X } from "lucide-react";

const engagementImageIds = [
  "1bx-NAFoJibNjRuJnob-KH0_w1N1-w779",
  "14mxSjCI9xbNLATa1QFg2FsoFk4wzO34t",
  "12-nYVjC6fdtIljoVmD6uByCKdl9NvXWV",
  "1XRfIKfHSpWK94suXct60Ix5wh-TFUUeb",
  "1HupxV7dtsB1RXuv2CmjEjyvsKTNIPRdS",
  "1L11TXuXWvwCHi37Y3YOvB54eY7oZzbsi",
  "1o55f-anmD0emTRjDGPYj4kEQG8wJ2Ap2",
  "1Na09hQ8QZ8v2QNdR4oKCse8a1Q3j4RpM",
  "1jMlq7kK9DfEi4GZ16-LN52QTnGYrQs7C",
  "1o9PDB1ely9s5_7b-Yrbnr9Eb8EOqBHwQ",
  "1OB8EBwJUbDTXCGo4l93F6sxen969DFeq",
  "15I2Cr2FYmp2kDltK9p4t_dwQF34pom_P",
  "1bU2I60Fct3BgZAhcQBElo9zo678rTFPm",
  "1zNZ2iRb2RbZGTUoEWkaHwpT4KzOc4lzM",
  "15IAVYAXUP7Ftd1Q4wGMfcreBbwqqsXmt",
  "1BuoO56aN-5KD1dIWPNN4D6nmpQWmzutS",
  "1MYccmOhCwWUVL5Zu4e7GVtSCKSguztz_",
  "1ddir1cEH9kFMAejhgNwecpt4VGXS8QAu",
  "1aunRr62iQrnwnRZOc7G0oJNLxyGV910B",
  "1DcXonoGowRExnCHOTsrypadX9twj4bYa",
  "1lNyVPAl3l91x6n3OmjJEScJRSDkz-lpQ",
  "184qKyeVq2q3fg4Wz_TlDHtW2hwJxwd2C",
  "19FrghPjB2HX0mQkkDOpzSYbVbtpRCLPp",
  "1658ogp34lGG5R_ojXWkvT3TvBSoOO01P",
  "1jmf1hp_-d62QtvZ_kPp9ugJiuB6th70x",
  "1WJYWQtdRN1igqaWYoLEu2hF4J03Rai7t",
  "1rjJ20b9JVRT6sUuyW27noip0NRlNSS4f",
  "11omKEWeH4SB7Ez2i3xLxomrnXe-hHbGx",
  "1KgzVskMIpfACULwt3K5BRobvebhFTlIg",
  "1CQBFqmtMSXf6IMXrz9BSekU1IgBW8I3V",
  "1ev4o1h0-goJDKj-vWtVMbNDC9cDCDwmy",
  "1rfirxt96aJcPo8xZN0t6i_8Zhus4wvbQ",
  "1RSqC-lMo3h8-yqtA6TupwNzsSHZyCsDS",
  "1TIm3y6RaZXzVB2dXNZVZx5TMclnQLy4O",
  "1tVCLiyUwO-3FHaK6Ulsoyqws6Cp9jFHX",
  "1cJ64ManJHgOGLXbgqAZLcMsEaN1Tq6zT",
  "1XpN4JmEnct-ZmXQ_7DNK19PQBae4ZZXC",
  "1nXUt82YlmqsxM2MFfJivVoDuKBJ_IuOh",
  "1s0TgSgvhmXcv2urB95aepvzvjmNF_p0D",
  "1RHXa72agGPG4Ce-GC7hzapCPqIdt3yqz",
  "1D2xFHnlKbvEO7ani5IXCNXuHMhDNaIYl",
  "1TWYybyjfnhonXf-1iRBndvLcCIelnwJP",
  "1nntMdSWmFq2f7b7fVnJnHyB5x81Jr5cl",
  "1LORC8-V0ivGU09UmxY5bQPDXLgPCdRkA",
  "1Qtg-Nch1zY9byDuKvzv9dLlCr3BjxaRq",
  "1loDhvTl7BIeYr4Uu1L_2mSwC41nlxQMc",
  "1ob4QIubMv_cP_DndKjGgRmDZknZdNgXJ",
  "1JLocX4Op3jHD41GPgoACT9drQLu6Y3S0",
  "1-4H0Tf5ltSkRxG05j7IUnlTBdUpiVQLq",
  "1VbEWd3THCSJvY3GKX6lc3RwD8vGijjYY",
  "186yjqR2Aw9Q1Of2Qk4upiFr1vgXL7As2",
  "1jsSUdcx-mFMTAJaiA_5Ou7AdVcLQRZX9",
  "1Rk_BETUV75wliCcE_6182JViZlJm9L2X",
  "1UMnXGV86jZaZzXCrJa5LNwtS8SLLDl4I",
  "1eNfl9EUHb3cvfwMBgUfukxss8o7P4D0Z",
  "1d0QrGzZTlVbTvqbRz4f3nAbpGxlzytZM",
  "16et35jVxwilNQoK4tfRpi4G82xq4QuCu",
  "1frhZ2P42k-ooP0ECqPxuRnCvpuWn23ly",
  "1gPtemIQX7vhJ55F6JQL9npWuZxwZL0BZ",
  "1X4F2f9fsjVBIk55roMGVCmbjQsdc_1VH",
  "1I7BzyIdaR8lYOwlhD7AoSVijO9fQt3lJ",
  "1EoTS_Uls1m86Po88wJgdeJaIm_1WLnrs",
  "1vC_xEKybcGWXwfNSpx5b0dNBW8oox4NK",
  "1lgBDZ65NMOw05iM98NOE6ZSnSIuB2z9E",
  "1eKSv1--6tEIsynp-8TqnEEOztv6ARDHG",
];

const EngagementGallery = () => {
  return (
    <div className="container mx-auto px-6 py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {engagementImageIds.map((imageId, index) => {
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
                alt={`Engagement ${index + 1}`}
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

export default EngagementGallery;