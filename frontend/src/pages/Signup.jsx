import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { signInWithPopup } from "firebase/auth";
import { auth, provider } from "../firebase";

export default function Signup() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const navigate = useNavigate();

  const handleSignup = async () => {
    if (!fullName || !email || !password || !confirmPassword) {
      alert("Please fill all fields");
      return;
    }

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      const response = await fetch("http://localhost:8081/api/auth/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          fullName,
          email,
          password
        })
      });

      const data = await response.text();
      alert(data);

      if (data === "Signup successful") {
        setFullName("");
        setEmail("");
        setPassword("");
        setConfirmPassword("");
        navigate("/login"); // or "/" if your login page is at root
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

      localStorage.setItem("userEmail", user.email || "");
      localStorage.setItem("userName", user.displayName || "");

      alert("Google login successful");
      navigate("/dashboard");

    } catch (error) {
      console.error(error);
      alert("Google login failed");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-left">
        <h1>Create Account</h1>
        <p>Join EV Charging and start your smart charging journey with us.</p>
      </div>

      <div className="auth-card">
        <h2>Sign Up</h2>
        <p className="auth-subtitle">Create your account to get started</p>

        <button className="google-btn" onClick={handleGoogleLogin}>
          <img
            src="https://cdn-icons-png.flaticon.com/512/300/300221.png"
            alt="Google"
          />
          Continue with Google
        </button>

        <div className="divider">
          <span>or sign up with email</span>
        </div>

        <input
          type="text"
          placeholder="Full Name"
          value={fullName}
          onChange={(e) => setFullName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Create Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
        />

        <label className="terms">
          <input type="checkbox" /> I agree to the Terms & Conditions
        </label>

        <button className="submit-btn" onClick={handleSignup}>
          Create Account
        </button>

        <p className="switch-auth">
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}