
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../firebase";
import { sendPasswordResetEmail } from "firebase/auth";
export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }

    try {
      const response = await fetch("http://localhost:8081/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email, password })
      });

      if (response.ok) {
        const user = await response.json();
        localStorage.setItem("user", JSON.stringify(user));
        localStorage.setItem("userEmail", user.email || email);
        localStorage.setItem("userName", user.fullName || user.name || "");
        alert("Login successful");
        navigate("/profile");
      } else {
        const error = await response.text();
        alert(error);
      }
    } catch (error) {
      console.error(error);
      alert("Something went wrong");
    }
  };
  const handleGoogleLogin = async () => {
  try {
    const result = await signInWithPopup(auth, provider);
    const user = result.user;

    console.log(user);

    localStorage.setItem("userEmail", user.email || "");
    localStorage.setItem("userName", user.displayName || "");

    alert("Google login successful");

    navigate("/dashboard");

  } catch (error) {
    console.error(error);
    alert("Google login failed");
  }
};
/*halde frogot password
const handleForgotPassword = async () => {
  if (!email) {
    alert("Please enter your email first");
    return;
  }

  try {
    await sendPasswordResetEmail(auth, email);
    alert("Password reset email sent! Check your inbox 📧");
  } catch (error) {
    console.error(error);
    alert("Error: " + error.message);
  }
};*/
const handleForgotPassword = async () => {
  if (!email) {
    alert("Please enter your email first");
    return;
  }

  try {
    const response = await fetch("http://localhost:8081/api/auth/forgot-password", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ email })
    });

    const data = await response.text();
    alert(data);
  } catch (error) {
    console.error(error);
    alert("Something went wrong");
  }
};
  return (
    <div className="auth-page">
      <div className="auth-left">
        <h1>Welcome Back</h1>
        <p>Login to access your EV charging dashboard and manage your stations.</p>
      </div>

      <div className="auth-card">
        <h2>Login</h2>
        <p className="auth-subtitle">Enter your credentials to continue</p>

        <button className="google-btn" onClick={handleGoogleLogin}>
          
          <img
            src="https://cdn-icons-png.flaticon.com/512/300/300221.png"
            alt="Google"
          />
          Continue with Google
        </button>

        <div className="divider">
          <span>or continue with email</span>
        </div>

        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <div className="auth-options">
          <label>
            <input type="checkbox" /> Remember me
          </label>
          <a href="#" onClick={handleForgotPassword}>
            Forgot Password?
          </a>
        </div>

        <button className="submit-btn" onClick={handleLogin}>
          Login
        </button>

        <p className="switch-auth">
          Don't have an account? <Link to="/signup">Sign Up</Link>
        </p>
      </div>
    </div>
  );
}
