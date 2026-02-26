import React, { useState } from "react";
import logo from "../assets/grapeslogo.png";
import { Eye, EyeClosed } from "lucide-react";
import api from "../api/api";
import { useNavigate } from "react-router-dom";

function Login() {
  const [visible, setVisible] = useState(false);
  const [phone, setPhone] = useState("");
  const [hospitalList, sethospitalList] = useState([]);
  const [selectedHospital, setselectedHospital] = useState("");
  const [password, setPassword] = useState("");


  const navigate = useNavigate()
  const visibility = () => {
    setVisible(!visible);
  };

  const handleVerify = async () => {
    try {
      const result = await api.post(
        `/Login/PreloginAuthentication?Phonenumber=${phone}`,
      );
      sethospitalList(result.data.Hospital);
    } catch (error) {
      console.error("verification failed", error);
    }
  };

  const handleLogin = async () => {
    if (!phone || !selectedHospital || !password) {
      alert("Please fill all fields");
      return;
    }
    console.log(selectedHospital);

    try {
      const result = await api.post("/Login/UserLogin", {
        PhoneNumber: phone,
        HospitalID: selectedHospital,
        Password: password,
      });
      console.log(result.data);
      const Token = result.data.Token
      if(Token)
        {
            sessionStorage.setItem("token",Token)
            navigate('/home')
        }
      else{
        alert("Authentication failed")
      }
    } catch (error) {
      console.error("login failed", error.response?.data);
    }
  };

  return (
    <div className="min-h-screen bg-[#f4f4ff] flex items-center justify-center p-4 font-sans">
      <div className="max-w-5xl w-full grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="flex flex-col items-center md:items-start space-y-6 text-center md:text-left">
          <img src={logo} alt="Grapes Logo" className="w-40 md:w-88" />
          <h1 className="text-3xl font-semibold text-gray-700">
            Welcome, to Grapes HMS
          </h1>
          <img
            src="https://png.pngtree.com/png-vector/20250321/ourmid/pngtree-blue-stethoscope-essential-medical-tool-png-image_15827465.png"
            alt=""
            className="w-40 md:w-88"
          />
          <div className="w-64 md:w-80 opacity-80"></div>
          <div className="bg-white/50 p-2 px-4 rounded shadow-sm text-purple-700 text-sm font-medium">
            Grapes IDMR
          </div>
        </div>

        <div className="bg-[#9889fb] rounded-3xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
          <h2 className="text-3xl font-medium text-white mb-8">Login</h2>

          <form className="space-y-5">
            <div>
              <label className="block text-white text-sm mb-2">
                Mobile Number
              </label>
              <input
                type="text"
                onChange={(e) => setPhone(e.target.value)}
                className="bg-white w-full p-3 rounded-lg border-none focus:ring-2 focus:ring-purple-300 outline-none"
              />
              <button
                type="button"
                className="w-full mt-2 bg-[#6c47ff] text-white font-bold py-3 rounded-xl hover:bg-purple-800 transition-colors shadow-lg"
                onClick={handleVerify}
              >
                Verify
              </button>
            </div>

            {hospitalList.length > 0 && (
              <div>
                <label className="block text-white text-sm mb-2">
                  Select Hospital
                </label>

                <select
                  value={selectedHospital}
                  onChange={(e) => setselectedHospital(e.target.value)}
                  className="bg-white w-full p-3 rounded-lg outline-none"
                >
                  <option value="" disabled>
                    Select Hospital
                  </option>

                  {hospitalList.map((hospital) => (
                    <option
                      key={hospital.hospital_id}
                      value={hospital.hospital_id}
                    >
                      {hospital.hospital_name}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className="relative">
              <label className="block text-white text-sm mb-2">Password</label>
              <input
                onChange={(e) => setPassword(e.target.value)}
                type={visible ? "password" : "text"}
                title="Password"
                className="bg-white w-full p-3 rounded-lg border-none focus:ring-2 focus:ring-purple-300 outline-none"
              />
              <button
                onClick={visibility}
                type="button"
                className="absolute right-3 top-10 text-gray-400"
              >
                {visible ? <EyeClosed /> : <Eye />}
              </button>
              <div className="text-right text-gray-300 mt-1">
                Reset Password?
              </div>
            </div>

            <button
              type="button"
              onClick={handleLogin}
              className="w-full bg-[#6c47ff] text-white font-bold py-3 rounded-xl hover:bg-purple-800 transition-colors shadow-lg"
            >
              Log In
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-white/90 text-sm mb-4">Or Login with QR Code</p>
            <div className="flex justify-center opacity-60"></div>
          </div>
          <div className=" flex justify-around text-xs mt-10  text-gray-200 px-10">
            <span>Version: 25.8.8</span>
            <span>grapeshms@gmail.com</span>
            <span>PROD-DB01</span>
          </div>
        </div>
      </div>

      <div className="fixed bottom-4 w-full flex justify-around text-xs text-gray-500 px-10"></div>
    </div>
  );
}

export default Login;
