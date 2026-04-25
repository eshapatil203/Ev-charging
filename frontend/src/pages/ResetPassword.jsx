import { useState } from "react";
import { useSearchParams, useNavigate } from "react-router-dom";

export default function ResetPassword() {

  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const token = searchParams.get("token");
  const [newPassword, setNewPassword] = useState("");

  const handleResetPassword = async () => {
    if (!newPassword) {
      alert("Enter password");
      return;
    }

    try {
      const response = await fetch("http://localhost:8081/api/auth/reset-password", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          token: token,
          newPassword: newPassword
        })
      });

      const data = await response.text();
      alert(data);

      if (data === "Password reset successful") {
        navigate("/");
      }

    } catch (error) {
      console.error(error);
    }
  };

  // ✅ RETURN MUST BE INSIDE FUNCTION
  return (
    <div className="reset-container">
      <div className="reset-card">
        <h2>Reset Password 🔐</h2>
        <p>Enter your new password</p>

        <input
          type="password"
          placeholder="Enter new password"
          value={newPassword}
          onChange={(e) => setNewPassword(e.target.value)}
        />

        <button className="reset-btn" onClick={handleResetPassword}>
          Reset Password
        </button>
      </div>
    </div>
  );
}