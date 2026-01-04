import { useState } from "react";
import { GoogleLogin } from "@react-oauth/google";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleLogin = async () => {
    if (!username || !password) {
      alert("Please fill all fields");
      return;
    }

    const res = await fetch("http://localhost:3000/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ username, password }),
    });

    const data = await res.json();
    alert(data.message);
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
        }

        .input-group {
          margin-bottom: 15px;
          position: relative;
        }

        .input-group input {
          width: 100%;
          padding: 12px 40px 12px 15px;
          border-radius: 20px;
          border: none;
          background: #f1f1ff;
          outline: none;
        }

        .eye-btn {
          position: absolute;
          right: 14px;
          top: 50%;
          transform: translateY(-50%);
          cursor: pointer;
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
      `}</style>

      <div className="login-page">
        <div className="login-card">
          <div className="login-left">
            <h1>Welcome to Tharka School</h1>
            <p>Master Problems with Tharka</p>
          </div>

          <div className="login-right">
            <h2 style={{ textAlign: "center", marginBottom: 25,fontSize: 25,color : "black" }}>LOGIN</h2>

            <div className="input-group">
              <input
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>

            <div className="input-group">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
              <span className="eye-btn" onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? "👁" : "🙈"}
              </span>
            </div>

            <button className="login-btn" onClick={handleLogin} >
              LOGIN
            </button>

            {/* GOOGLE LOGIN BELOW LOGIN BUTTON */}
            <div style={{ marginTop: 20, textAlign: "center" }}>
              <GoogleLogin
                onSuccess={async (res) => {
                  const token = res.credential;

                  const r = await fetch("http://localhost:3000/api/auth/google", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ token }),
                  });

                  const data = await r.json();
                  alert(`Welcome ${data.user.name} 🎉`);
                }}
                onError={() => alert("Google Login Failed ❌")}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
