import { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { useNavigate } from "react-router-dom";

/* 🔐 Password Validation Logic */
const validatePassword = (password) => {
  const errors = [];

  if (password.length < 8) {
    errors.push("At least 8 characters required");
  }
  if (!/[A-Z]/.test(password)) {
    errors.push("Must include an uppercase letter");
  }
  if (!/[a-z]/.test(password)) {
    errors.push("Must include a lowercase letter");
  }
  if (!/[0-9]/.test(password)) {
    errors.push("Must include a number");
  }
  if (!/[!@#$%^&*]/.test(password)) {
    errors.push("Must include a special character");
  }

  return errors;
};

const Login = () => {
  const { login, error } = useAuth();
  const navigate = useNavigate();

  // 🔹 State
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [passwordErrors, setPasswordErrors] = useState([]);

  // 🔹 Handle password typing
  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);
    setPasswordErrors(validatePassword(value));
  };

  // 🔹 Handle submit
  const handleSubmit = (e) => {
    e.preventDefault();

    const errors = validatePassword(password);
    if (errors.length > 0) {
      setPasswordErrors(errors);
      return;
    }

    const success = login(username, password);
    if (success) {
      navigate("/dashboard");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-600 via-purple-600 to-pink-500">
      {/* Login Card */}
      <div className="w-full max-w-md bg-white/20 backdrop-blur-lg rounded-2xl shadow-xl p-8 text-white">
        <h2 className="text-3xl font-semibold text-center mb-6">
          Login
        </h2>

        {/* Demo Credentials */}
        <p className="text-sm text-center mb-6 text-white/80">
          Demo: <b>user name</b> / <b>Admin@123</b>
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Username */}
          <div>
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full px-4 py-3 rounded-lg bg-white/30 placeholder-white/70 text-white focus:outline-none focus:ring-2 focus:ring-white"
            />
          </div>

          {/* Password */}
          <div>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={handlePasswordChange}
              className="w-full px-4 py-3 rounded-lg bg-white/30 placeholder-white/70 text-white focus:outline-none focus:ring-2 focus:ring-white"
            />

            {/* Password validation errors */}
            {passwordErrors.length > 0 && (
              <ul className="mt-2 text-sm text-red-200 space-y-1">
                {passwordErrors.map((err, index) => (
                  <li key={index}>• {err}</li>
                ))}
              </ul>
            )}
          </div>

          {/* Button */}
          <button
            type="submit"
            disabled={passwordErrors.length > 0}
            className="w-full py-3 rounded-lg bg-white text-purple-600 font-semibold hover:bg-gray-100 transition disabled:opacity-50"
          >
            Login
          </button>

          {/* Auth Error */}
          {error && (
            <p className="text-center text-red-200 text-sm mt-2">
              {error}
            </p>
          )}
        </form>
      </div>
    </div>
  );
};

export default Login;
