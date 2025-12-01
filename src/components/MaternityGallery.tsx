import { useState } from "react";
import { X } from "lucide-react";

const maternityImageIds = [
  "17tcsgM_SfX4m3mPQdFWk8uSA4RTaK-Nr",
  "1CrEJyPgBaN7y8kjzUabChauJ9fgJRMvX",
  "18z3ilVxEJYewDZ8XXbdTtDGA9zzsV4_b",
  "1YwTXGLuZeH_-iSJ3xCjyUudUe44Ij48w",
  "1Lho5wTlW8fHFN-ivguC90qPTcEOvr7MH",
  "1yW7LY9OTqMQOGk7NKEqAQQqAiet4ESNw",
  "1KtYRamzsUrcNjKy4szofGB8t49XgVFAq",
  "1zvTpxbGfIo7fJtB1iY7l5qg4Vs0uy5e3",
  "1EUgapukYC2BlwZNI3GlI0SifemS3nlUz",
  "1Pfed7KNQrjs2OfVXbvgWek_mSx3qcMdd",
  "1V_vZaLDlifC5zX5hqGU2Yy8MyYqLGToM",
  "1Cml8i1IS9MTxdV1y8N9iov888quX5Cz6",
  "1jVZl_XG2iwu0ec0b5D9BY1ZzfcAdUkp_",
  "1OiXu0Bl7dFiWKsn_iLUPPtwVjMz9i0vV",
  "1ft7g5zwYcbAjgKW4Sm_6KkG0kUqihAbO",
  "1D6LLGoNdKjKgeeApufx2dMvSdA_M45g9",
  "1_ZfGdR9Dp3UwxvMSPnHgRkVfy03xf5tZ",
  "1u2lALT6rUDZoby78NDuDqxq90OZack4K",
  "15YN3Y6V7HGIEaxD5SlDFFcP45NFQUNoW",
  "1BBpLrNEMx6jkbfZfe1bRhDXqDw3K5Feu",
  "1RZvnjVJM0_3SP7vwKNo6pBt6A84oc5-z",
  "1w9zrs42H7TWRDevQbOdHFfgpJF_n5vS4",
  "1YkpaDpGNIHYgwr9-L2Z7uwS_ECgR6Uyw",
  "1HMLCOLYZKYjHJulG-WX1GJ5uo9ZMs-Qa",
  "1y25MKOLQvdyWx9dFPbjzHuqRngXWO1BW",
  "1LIEXYrY5a8qc6RpogBlzoUrCBNQjFCOu",
  "1fqrBVdHapDTg8_nbhVV2vk1tgMOZOp8a",
  "1BORGv4RXqtWDpu1DwUvtC9W72U7zEV5D",
  "1eQVJIIln0xMaM1ZCaw5trqOtiFeKm6MT",
  "1o0bz_NYoz1L3oAa01tGL0O9VT4SgZG4t",
  "1MmNHhvsemqC2oJkpBnov1VuTZ9h7VUh6",
  "1dAkqZY96daaLBfLV3RvYvQjwVHmGc6Ho",
  "1dulGX4fDsAe9yYvEYiNVlVF_YZCEBGa0",
  "1hDRS-mM5lKIhDq8qeqBOQZKvUlrIuHj8",
  "13w0wJV3tPHxYdCZbnR0ekbYRZJEahF6g",
  "1gw93uLNVuR2mDKBPFeKhJ_Nbf1vKJ4zm",
  "1Eg5-vILfwvxVLMvi9eBl8SMI61BdoHm-",
  "1oybiTZR8AEZ6kpjPqAh75yFhc_D2yNsJ",
  "12eJXxg8bXjnXwwWaCnFGcVpdX_XTvhTX",
  "1sLwyM_gj8KXPJ3XSsYQTNS4irFGXqyna",
  "1rzR-87L2BojTghtFuugWAJ8Xc0Dsr1Gl",
  "1NxeoV2aMKUv-nBWHS1T5GeEiFPfQcX7D",
  "1uZ5qKMeouxmhBJeD3AQFEVfufuZDjgp6",
  "1EW0lrgtbuHf3GstBGAd2dxxJ8PosiJMG",
  "1a5232vWtCctExqMSDR9Wns_pOLAAjKum",
  "1DJLWAiQ-9kvihZfuM1pSQmEH178V2Y_z",
  "1mTslh-abTDmmRbc82VfuBOJAqqYoTnKH",
  "1d6SjFcxGTEjVOGX50DAbbvqXIIWq7lbd",
  "1SzHN1wf06MGsmYo1JrumKyxc-MBD3_u3",
  "14xM64gvMX4PIV53qhUwcFPcrW-COyA2C",
  "15irBYr4K6Eh1aYo6_s5M6KQTHSpggpVW",
  "1GDvwhkE8YAtL-_I8BAQGz7FJNlL4vQa_",
  "1IPR2lk7jJabUwfiI_UfbA23IV0LSJQ8M",
  "1Dqp02x_0T80l4A_twPWaYTESsFBymtXc",
  "1agYuPD4qClWYqgDaZsosMBr7BW-x1t3-",
  "1D_mTcO0b4qVtHMgV4OKMdc9dAjyJXcgK",
  "1CZ0dV9ZWs8xfe4VOWFgd_t1IOwluN3Uq",
  "1wMtKqraz58mJSN26vcTUFeuCmHmkJJyp",
  "1PYHDyA-_K6lZyx7kucap1KziePc9AN2D",
  "1UiOW_S2Je68yhfw-99VYJ_mbmjKQC61T",
  "1G8aGLkbHO6KNGGkE8xn4gMk0QpoDQLBl",
  "1EURvaad0z89UCZcKNpWubaIAbXNROfHy",
  "1PiTENEJEQAElmg1Vi1aj57xCGCxgKucu",
  "1Q23JvaaZAeCQOunZezE_-_shQ0RV0Jyn",
  "1Qr4DZ7w2ucfT0ytNNhvvenAU5Q-8opZH",
  "1_xrINhDE79gTBV4nkns_rAW6C5GMrEBi",
  "1I6n0QV1d395lUhKPoX7uFi5QjLKLcASH",
  "1kuA3zfta6ZZQAUTYJyI9xLfs-UPsopZJ",
  "1UZvjin6VXfUYvP5eEhwRs5f977lGNMHT",
  "1QAQvX1eqg5TBBWHJz6BmczVWvDbGAgfO",
  "12JrGPWz-VdAQ2fcs1frXvsNzO321kbG1",
  "1ezk9e7BgvLkxVeKFyxNWiVekcDbCkBmI",
  "1eEJL9dSIVdrFyohFlt7hP3vozkkPTqqX",
  "1ShTrAImmEjxeqEBfB258c3k8yEJCSuSz",
  "1hBx0RtNDXHCK8RcZ9G5JeON_7fAhSygw",
  "1IIw2Ng29ogb4_CwzmKcfLUcOp9B6VIEY",
  "1CDjk73aH4kYK8PTIvX063dGqymkfilXJ",
  "1f2wEDPxU00pqgMuTpbJogzZW0TaPSmWy",
  "1o2LbEiMlHxiOueOXtdMTvpG41AbLZvNs",
  "183uNZ_StKu_RIGyDqYi1l965GSX7zDO5",
  "1QVBR2PSuOhMqruXi0f37BOkENfWgKIv5",
  "1v-vpf_gIgXtlXvajto6vR1oyC5utJ_Yt",
  "1kizYWzSjD-uJF_En1iWAq77OLiYnP4Aa",
  "1t39WBX0uWu4j3eWjE4saU1GG_m5UaGfK",
  "1Q0mg535VpKIWK8RbQu1aLaQ_SQ41NcZW",
  "1vAKto4EkmkVGhxg44cfXraxjzOn9YtSp",
  "1ruxRwygvXqNuPK-drEJhVGY4iQdNu6Vx",
  "137C-J7CdqiPq7XfD3f1NY6JBl_UxsZet",
  "15SFYEVNg7XMqdZ4GJdZxniMOYtSdm1YJ",
  "1kzLEgwlMFjeHIp3Esa92xKpbUJVh9vXf",
  "1QMIQUKiVQ-c2t7Myfw8sXkDz5ST_-IEJ",
  "1J47Im-tX4bVRASfSoUU_9vPwTd9jRfLc",
  "1EcVspbWr6B71MuhFycL3ZMgOudaHbXxx",
  "1BjmuBsoqJnjlUFbgIrDEMCMsHmQq5DqK",
  "17IZlpWxYGrXH_aNtVxsmxb8A_OkWJqdn",
  "1YPmz1rcO5av0wa3nSbjNx8TvhxWcFzI5",
  "1sgRqaRhCIGUK2tQ3is8WmtVARMvsshUu",
  "1znb6N9lEWAYJs6LXV40JNc5eSRn_u7BI",
  "1lg0Ji2AE0sssQg-dxmXyxsFgnNAN6mXb",
  "1ZcNPEJ-xVMvIPOZFm6ujLQYkZO0tUY8C",
  "1xtx9hfsC8h8lD4sOSQ_Iyar5mNb7vZ9b",
  "1GY7YlyNQLiLwBtjFxpqhXDwt39N8LVA_",
  "1wSSFDiXYdCS1qNgOxCjcNZgd_GfLb7LW",
  "1HyZQSKBcmMR7RvukuGmF9GpVRcvc_bI8",
  "13fT4_pi9SCNf65kCf-OoqO6lCfLXsDbo",
  "1-q4sxnM7ax-3kFnr0VxCQiMzNEuFWKRS",
  "1qt6SdgiVeL1oL7PmAPfnvQt2oMxFQJCM",
  "15defddPnPW6jQe-mlr_SRpxuPJ1kAkig",
  "1qAR7lp8GvSa7cH4nlZrTl7U58gVAUb_n",
  "1mR93uN25flApv_6Y-D9EcuoEq_gK55nO",
  "1M7PcKC8V9vBcghKU_K25J5IIiUd0Gxgq",
  "1akTRKg1xlmZy2Xsqs5UlOpNhfqXakd6M",
  "1cQT0xJlIjKaAokdBdNw6SzbXBiXXhas7",
  "1hkLwpiL3hTCkflPGErdYlL7XxmyB0aev",
  "1UKeQ8Lj1unvCgvg1rjOmsISfArXQK8_-",
  "1lOkqwrHe75TTtcm8j25VAtjJvGFD7tEe",
  "1OfyVxNu3zkLHDjSvTjQ7i8dp9ZBMxalH",
];

const MaternityGallery = () => {
  return (
    <div className="container mx-auto px-6 py-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {maternityImageIds.map((imageId, index) => {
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
                alt={`Maternity ${index + 1}`}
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

export default MaternityGallery;