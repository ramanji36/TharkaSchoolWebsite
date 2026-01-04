import { useState } from "react";
import { GoogleLogin } from "@react-oauth/google";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const sendOTP = async () => {
    if (!username || !email || !password)
      return alert("Fill all fields");

    alert("OTP Sent to Email 📩");

    await fetch("http://localhost:3000/api/auth/send-otp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email }),
    });

    localStorage.setItem(
      "signupData",
      JSON.stringify({ username, email, password })
    );

    navigate("/verify-otp",{state:{email,password,username}});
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

        .login-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 20px rgba(106,92,255,0.4);
        }
      `}</style>

      <div className="login-page">
        <div className="login-card">
          <div className="login-left">
            <h1>Create Account</h1>
            <p>Join Tharka School</p>
          </div>

          <div className="login-right">
            <h2 style={{fontSize: 25,color : "black"}}>SIGN UP</h2>

            <input
              placeholder="Username"
              onChange={(e) => setUsername(e.target.value)}
            />
            <input
              placeholder="Email"
              onChange={(e) => setEmail(e.target.value)}
            />
            <input
              type="password"
              placeholder="Password"
              onChange={(e) => setPassword(e.target.value)}
            />

            <button className="login-btn" onClick={sendOTP}>
              SEND OTP
            </button>

          </div>
        </div>
      </div>
    </>
  );
}
