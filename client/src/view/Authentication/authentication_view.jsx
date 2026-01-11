import React from "react";
import { useNavigate } from "react-router-dom";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../../firebase/auth_config";
import { saveUserToServer } from "../../api/auth";
import { toast } from "react-toastify";

import logo from "../../assets/images/logo.png";
import logoGoogle from "../../assets/images/logo_google.png";
import logoFacebook from "../../assets/images/logo_facebook.png";
import logoPhone from "../../assets/images/logo_phone.png";
import logoAnother from "../../assets/images/logo_another_account.png";

const loginMethods = [
  { title: "Google", subtitle: "Đăng nhập bằng Google", img: logoGoogle, isAnother: false },
  { title: "Facebook", subtitle: "Đăng nhập bằng Facebook", img: logoFacebook, isAnother: false },
  { title: "Số điện thoại", subtitle: "Đăng nhập bằng Số điện thoại", img: logoPhone, isAnother: false },
  { title: "Sử dụng một tài khoản khác", subtitle: null, img: logoAnother, isAnother: true },
];

export default function AuthMethods() {
  const navigate = useNavigate();

const handleLogin = async (method) => {
  if (method.title === "Google") {
    try {
      const result = await signInWithPopup(auth, provider);
      const firebaseUser = result.user;

      const userToSave = {
        uid: firebaseUser.uid,
        name: firebaseUser.displayName || "Người dùng Google",
        email: firebaseUser.email || "",
        photoURL: firebaseUser.photoURL || "",
        provider: "google",
      };

      await saveUserToServer(userToSave);

      localStorage.setItem("userUID", firebaseUser.uid);

      navigate("/workspace");
      setTimeout(() => {
        toast.success("Đăng nhập thành công!", {
          position: "bottom-right",
          autoClose: 5000,
        });
      }, 100); 

    } catch (err) {
      console.error(err);
      toast.error("Đăng nhập thất bại: " + err.message, { autoClose: 15000 });
    }
  } else {
    alert(`${method.title} hiện chưa được hỗ trợ`);
  }
};


  return (
    <div className="min-h-screen bg-[#F1F4F9] flex flex-col items-center justify-center p-6">
      <div className="bg-white rounded-3xl shadow-md w-full max-w-5xl overflow-hidden">
        <div className="px-12 pt-2 pb-2">
          <p className="text-[15px] text-gray-700 font-medium mb-1">Đăng nhập bằng</p>
          <div className="w-full border-t-2 border-gray-300"></div>
        </div>

        <div className="flex">
          <div className="w-1/2 p-8 pt-5">
            <img src={logo} alt="Neuro Tumor" className="w-12 h-12 mb-6" />
            <h1 className="text-[28px] font-light">Chọn phương thức</h1>
            <p className="text-gray-700 text-[14px] mt-2">
              để tiếp tục tới <span className="text-blue-600 font-medium">Neuro Tumor</span>
            </p>
          </div>

          <div className="w-1/2 p-6">
            <div>
              {loginMethods.map((method, index) => (
                <div key={index}>
                  <button
                    onClick={() => handleLogin(method)}
                    className="w-full flex items-center py-3 hover:bg-gray-50 text-left"
                  >
                    <img
                      src={method.img}
                      alt={method.title}
                      className="w-10 h-10 rounded-full mr-4"
                    />
                    <div>
                      <span className="block text-[15px] font-medium">{method.title}</span>
                      {!method.isAnother && (
                        <span className="block text-[12px] text-gray-500">{method.subtitle}</span>
                      )}
                    </div>
                  </button>
                  {method.isAnother ? (
                    <div className="w-full border-t border-gray-300 mb-2"></div>
                  ) : (
                    <div className="w-full border-t border-gray-200"></div>
                  )}
                </div>
              ))}
            </div>

            <p className="text-[11px] text-gray-500 mt-6 leading-5 pr-4">
              Trước khi sử dụng Neuro Tumor, bạn có thể xem{" "}
              <a href="#" className="text-blue-600 underline">chính sách quyền riêng tư</a>{" "}
              và{" "}
              <a href="#" className="text-blue-600 underline">điều khoản dịch vụ</a>{" "}
              của ứng dụng này.
            </p>
          </div>
        </div>
      </div>

      <div className="w-full max-w-5xl flex justify-between text-[11px] text-gray-600 mt-3 px-2">
        <select className="bg-gray-100 border rounded px-2 py-1">
          <option>Tiếng Việt</option>
          <option>English</option>
        </select>

        <div className="space-x-10">
          <a href="#" className="hover:underline">Trợ giúp</a>
          <a href="#" className="hover:underline">Bảo mật</a>
          <a href="#" className="hover:underline">Điều khoản</a>
        </div>
      </div>
    </div>
  );
}
