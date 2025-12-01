import { useState } from "react";
import { X } from "lucide-react";

const preWeddingImageIds = [
  "10AL9WHQhL2wK2gpUAtdeySYstJ3cACfD",
  "1dsFuqif6dILT3qUANAyfepmJWw9Xb1Zy",
  "1qpn2d3Bm4G_mOzUgGLHFeOhQcY7Vjz6_",
  "12mcj23REbysR_GO1rVhrOAjgyVTUGWvR",
  "1tay3mfkP-qouF6OyWibdOgEjsuQ1hlV1",
  "1UIw8TpBYyDKKEBd146gnL1ZN4-GIEPjO",
  "1YduHbooEH9-UoGUNk_7BIyKhHuP2t-HJ",
  "1Uci3bXMH9nnn2uWWnHIT4mFZWtmBYiJK",
  "1C957ifS3ZW_c8NoZBCX6XC4Z814co12S",
  "1i_p_CNLmeHMgR-vSXx-CiSxCUoxAzou6",
  "1ZSlZx2JVNrisJvmwKwU-GxECnYE01Hl8",
  "1vcBg_831Q9Gsuhle068xRfsNHCrXJ-R4",
  "1AnWqCeJK05aHhk5FzQR4DWDONV5YLeHX",
  "1PyWw07A0snm8BQYxXEeevXs7HcmhNYVZ",
  "1ojqos1utex4U4ZLf7YzGEKJvKtY9Dpgi",
  "1EYNBsMXZPH0soUzb1hk_FVgkwpEnzYCY",
  "1oCofwBnXJrNIMpbrrSijXf3aV8dzVohe",
  "1h5gN1N9MTppedSphYnmBNDEDiojmdLvn",
  "1cFcamuDmWWaHPSslxAX17bKHWC-ykuA8",
  "1xRKk9uR0ayqYIjQvWnpzRyL34Sy2K3qX",
  "1eQFe0qP1VWoLQ4ydAZ919goyDl4SAwGY",
  "1Ff8UWX9XxpyK0o9347zfEfOeYfbK-1B7",
  "143Xv0pEFWfUE-xJLbfvd2eeTOvgN9mZL",
  "1N7tiBZSpcGlYtIKRCvi2oOhcb-_vlJ6T",
  "15I3M9y1i1A7TrImcbS0z_ELYIKW11Lyi",
  "1ZZBsVch5dAHqpTPD1rycd-I8vDMqPas8",
  "1cdXdPf_S2in5mUjogykZbeVlGibrMX9j",
  "1WthFlPU6ciuQCyMCxX-3qIZx7TCOW2Ua",
  "1Obl80Lkg87jD2L50b46LdtuVNbDBPjhs",
  "1NQe1nJ5j8JW0CVbaGBSSqlrYMsDCFlf0",
  "1iHa_V38O3a0McTKNlJezl6dQnGFuX-a3",
  "1WnihSsyZ-X8M3al0lC2fZA6-ZFXW6tS2",
  "1xFxHGQGKCik90ogRezoRnJM4OjHk2dZ7",
  "1UTnieCRfBCpxwVq92UU-xVvTAetxzMhO",
  "18wp78DKcuTwNGflu6iUWQfOQOgucMp9V",
  "15oxcAo9ZWqybQyMS2YLRpEZGoGLt0KHD",
  "1PhqL-XfkTFdJiZLcu-jgJRqL-8NZR-Ty",
  "1ox1A_DmI5F7TSSpzRgR1OyohL9asRfSC",
  "1_t4P8M7_Erll1x90xfDUhzVA2kA92Ntj",
  "1mmwmrYIYgKAI0QXLgMbw2jQtM5TNmOaq",
  "1jivLDrOJhSgTOpmTdi_s5C_Yo9qCJ-du",
  "19b6TDGLrJ2cU2KmtwCVKllQtnC8ukCWD",
  "1NGFY2jAf2-uDwfdzrVbBoenNCE8m1WiB",
  "1vXVttqAFBHsHVkFQV8MkSp4fpYOgNkA0",
  "1FAyLh9JCHbMIsIOGkOnropjTGgWzBQbH",
  "1u-y1Ez_4lIs8ykDg2qlFCFLnsJOU_CI1",
  "19EuMObK1LsLUFGYamC2QRAaueYKULCkO",
  "1TOL-uyXorJVPrbQAHE7L627CClmW2iSg",
  "1aQS2NJdIlwyFyW4Pn76_ktFKrTB4cFFv",
  "1BAyQ3QYerOCF0AZSYq5xcc6FHZa8NBSg",
  "1yWSHBVktJjvSHnaWOBy3hFXrBf1euOik",
  "1ggje-ZhnRk1TiN2atmdF67jxIsXQefCb",
  "1giND3mX6Y48gJvw2BM0M8_38kPUIo9Fa",
  "1NL9sSmO65zGph7V3bM2AICTtONqtwuRT",
  "1qutoA0V8UW5JSG7TeA4fVPqXPr99fArq",
  "1KW47b9rqAIQwhtXKV5-zyPDDO32M-mIl",
  "1AO_UnqSjvzTHiJ2vog2BCdn1ii-uMPKx",
  "15JeBrU7qaSNnziF1lkN7mQ-dl8ueyNyE",
  "10bcjW9IRtlMwdWKPQkwB6iquUEOzDI3-",
  "1GLwfLLE0le6PPmQKZx_hjCiW9riN2Vlo",
  "1dLMOpTLOFCch1UkcxN9mrpxLqck10lFx",
  "1kgSnSlTukE_j6X1TFNcRd7a0tPI0UE3k",
  "1BbPKfudQeKRIjz-8NeQws5duuAN5CTaC",
  "17G2j90yxZTCDJ5Ho9ohrJ0zHO_S8Q_hj",
  "1p295bE7TuIOer5RgahNb-tuDuMAuEi5d",
  "1dsIUKWPYANar5waLqh-Bg4ezvDuP1dJv",
  "1uQnhyj2MFfTwMRQoMLSv5b499gM4Z9iD",
  "1zbUiEBErz4C_GVFgrkVfjbq4gb2XZ8xN",
  "1nblrjtKssQxatSQXE9Oqx2n5A2vO2se2",
  "1-v-BejuzBtZhJz-4KsWirR_LGLlqf3wX",
  "1cUAa4QFse0mQUsOtoy3bnuuTuov3P0rH",
  "1CQc2nPQhRmiqVA3DIjlQBcI94JO6QNuu",
  "1f-JU3DRkO2sLCeQ2xdKJGS0TV9VPP3Dd",
  "1FrRF_jhojthEWC5uV-aOsxSZxOyGUzy6",
  "1c4GYJTTA7IgxVpT_qNGtGOuKeuSmpLKJ",
  "1VnH61X6i4veejnnXXiAQmUvGeMIiWUW-",
  "1EMbS4apKTLLTVNVvEtSnBPGLsjCy1yni",
  "1sGJTvNW9Gu4P2_N76HrfFYQKAVtme60o",
  "1cJSmrENDEgATNIgxcyk1h_DzxJSGVKrn",
  "1WHXhbDk-cq9H8-QGqmcGyvMn6I4WASNy",
  "1yzyduWWttX5btjLBcYhk3K6QQS1T2202",
  "1PYd0m38EZXONvkEW1JUe0ql1btc-qknQ",
  "1yz5iX-BT0zrNBQXCEbn7L_MyP1fZ6iwh",
  "1pahhJl_Q1D2EoImFL7AdLvkB769C7hDw",
  "1_Rbvay67LUVT2Sjm_PsQGE8lsmCt_t4A",
  "1LCAyHtrTUvU5cgIcLNzOd6XN4C0w_lyT",
  "1Usq4tnWEInld-SvnLUf27MxJjpkQegpb",
  "1sthIgoagZ3PTjtQexAAMG1f0DuXaIvM2",
  "1K-0Qr2rkOo6kxebnc8YPvv2Xa6CzCDat",
  "1JBxomQSsXYLMYNKFaN_ZMu2Dj1iNAs6m",
  "1HrhK8C7-lPstcHmXgaak6ukuRlKiJb3E",
  "1VV5TRleJ2Wo71fY1kiUhl6qB5z51n6RJ",
  "1987a-L4L5m2MBmmP0sjp2F_AbuozrSjo",
  "1egcr9tFb4LJ2YgNFkX1SVFoWZdrJcWw2",
  "17zNRhHFgX3SGJ9UlhclMUPD2w_7ZQEQH",
  "1784CWIXrRhgKPuxVO71-BrvHNzdqE4BU",
  "1Q40iQQ1_PcwmtMkcy0ShLcSJ2s1lk-u7",
  "18stFPo5fcGyKfPbd57ZXiTwwp1qa62aM",
  "1SBauEVdfxNlMUVMI0JCZdhNvs0wk4fmm",
  "1rvQ7mwEFC86g_zOA_RarrEsKGlamPk_s",
  "13PT3gm9cEUaJmTs3AVrn73vzJ8sgCmO-",
  "10gSXENKtUzSNhCHcbmz_xSuyZ3RLyW5I",
  "1Bz2YUIPg_xtjps8XluTXrIB3imRwjxsQ",
  "1-SGi5laPgC8xssoiobn8lyFQ4zPZFIv-",
  "1Bry9KIfLkFcWZxhwchwsyAZw9z9hJGpc",
  "1mdt9LkJmlk3tTGnlgpgAdor2kjiBH6m0",
  "1h72gVMH_J6OP48QNIDZaMFk0FLqdck40",
  "1zOfVTCisIa6YsirCdSSAqdIUA4yMwOIX",
  "1EnZWWTzg3vA5KdsKJcSRaGcPci1cYA2-",
  "1vZnrzQtyjx3g2gjaId5pJP-O-fGfyF6d",
  "1oFosoHyf-hKcNbu0lpOSDeYnSucv22_H",
  "1yGdYXW6MEzT9uLFglXlXIcDjN1iCDQtd",
  "1Am5FsxOnWq0aFB-GUzB0mc7feum7JCag",
  "1y3VQJrUptbRSMPl1KrON6ECKOrex2aa-",
  "1pfh2zPMwsTDKaWjUx93yFgWZo8G_V9HQ",
  "113SBugxipnhIVg3H7WWvL2fhQnBvwj8m"
];

const PreWeddingGallery = () => {
  return (
    <div className="container mx-auto px-6 py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {preWeddingImageIds.map((imageId, index) => {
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
                alt={`Pre-Wedding ${index + 1}`}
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

export default PreWeddingGallery;