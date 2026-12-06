import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LockKeyhole, Mail } from "lucide-react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  function submit(e) {
    e.preventDefault();
    if (email.trim() === "admin@obe.edu.pk" && password === "Admin@123") {
      localStorage.setItem("obe_demo_logged_in", "true");
      setError("");
      navigate("/dashboard", { replace: true });
    } else {
      setError(
        "Invalid username or password. Please use the demo credentials below.",
      );
    }
  }

  return (
    <div className="login-page">
      <div className="login-card">
        <section className="login-brand">
          <div className="login-logo">OBE</div>
          <h1>Management System</h1>
          <p>
            Department of
            <br />
            <b>Software Engineering</b>
          </p>
          <div className="login-brand-foot">Outcome Based Education Portal</div>
        </section>
        <section className="login-form-wrap">
          <form onSubmit={submit}>
            <div className="eyebrow">WELCOME BACK</div>
            <h2>Welcome Back</h2>
            <p className="muted">Sign in to continue to the OBE portal.</p>
            <label>Email / Username</label>
            <div className="field-icon">
              <Mail size={17} />
              <input
                type="text"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="faculty@university.edu"
              />
            </div>
            <label>Password</label>
            <div className="field-icon">
              <LockKeyhole size={17} />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
              />
            </div>
            {error && (
              <p role="alert" style={{ color: "#DC2626", fontSize: 13 }}>
                {error}
              </p>
            )}
            <button type="submit" className="btn btn-primary login-submit">
              Sign In
            </button>
            <div className="login-note">
              Demo username: <b>admin@obe.edu.pk</b>
              <br />
              Demo password: <b>Admin@123</b>
            </div>
          </form>
        </section>
      </div>
    </div>
  );
}
