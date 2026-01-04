import { useState } from "react";
import { useNavigate,useLocation } from "react-router-dom";
import { useAuth } from "../Context/islogin.jsx";

export default function VerifyOTP() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  
//   const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const { email, password, username } = location.state || {};
  const handleVerify = async () => {
    if (!email || !otp) {
      alert("Please enter email and OTP");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch("http://localhost:3000/api/auth/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email,password,username, otp }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "OTP verification failed");
        setLoading(false);
        return;
      }

        alert("OTP verified successfully ✅");
      login(data.user);
      navigate("/Home");
    } catch (err) {
      console.error(err);
      alert("Server error ❌");
    }

    setLoading(false);
  };

  return (
    <>
      <style>{`
        * {
          box-sizing: border-box;
          font-family: "Segoe UI", sans-serif;
        }

        .login-page {
          position: fixed;
          inset: 0;
          background: linear-gradient(135deg, #6a5cff, #8f7bff);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .login-card {
          width: 900px;
          height: 450px;
          background: white;
          border-radius: 12px;
          display: flex;
          overflow: hidden;
          box-shadow: 0 20px 40px rgba(0,0,0,0.15);
        }

        .login-left {
          flex: 1;
          padding: 60px;
          color: white;
          background: linear-gradient(135deg, #6a5cff, #ff8fb1);
          display: flex;
          flex-direction: column;
          justify-content: center;
        }

        .login-left h1 {
          font-size: 32px;
          margin-bottom: 10px;
        }

        .login-right {
          flex: 1;
          padding: 60px;
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 15px;
        }

        .login-right h2 {
          text-align: center;
          margin-bottom: 20px;
          color: #6a5cff;
        }

        .login-right input {
          width: 100%;
          padding: 12px 15px;
          border-radius: 20px;
          border: none;
          background: #f1f1ff;
          outline: none;
          font-size: 14px;
        }

        .login-right input:focus {
          box-shadow: 0 0 0 2px rgba(106,92,255,0.4);
        }

        .login-btn {
          padding: 12px;
          border: none;
          border-radius: 20px;
          background: linear-gradient(135deg, #6a5cff, #ff8fb1);
          color: white;
          font-weight: bold;
          cursor: pointer;
        }

        .login-btn:disabled {
          opacity: 0.7;
          cursor: not-allowed;
        }

        .login-btn:hover:not(:disabled) {
          transform: translateY(-2px);
          box-shadow: 0 10px 20px rgba(106,92,255,0.4);
        }
      `}</style>

      <div className="login-page">
        <div className="login-card">
          <div className="login-left">
            <h1>Verify OTP</h1>
            <p>Check your email and enter the OTP</p>
          </div>

          <div className="login-right">
            <h2>VERIFY OTP</h2>

            {/* <input
              type="email"
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            /> */}

            <input
              type="text"
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
            />

            <button
              className="login-btn"
              onClick={handleVerify}
              disabled={loading}
            >
              {loading ? "VERIFYING..." : "VERIFY OTP"}
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
