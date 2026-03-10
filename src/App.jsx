import { useState } from "react";

function App() {
  const [isLogin, setIsLogin] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const [users, setUsers] = useState([]); // Stored in memory
  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // REGISTER
  const handleRegister = (e) => {
    e.preventDefault();
    const userExists = users.find((user) => user.email === form.email);
    if (userExists) {
      setError("User already exists!");
      return;
    }
    setUsers([...users, form]);
    setError("");
    alert("Registration Successful! Please Sign In.");
    setIsLogin(true);
    setForm({ username: "", email: "", password: "" });
  };

  // LOGIN
  const handleLogin = (e) => {
    e.preventDefault();
    const validUser = users.find(
      (user) => user.email === form.email && user.password === form.password
    );
    if (!validUser) {
      setError("Invalid email or password!");
      return;
    }
    setIsAuthenticated(true);
    setError("");
    setForm({ username: "", email: "", password: "" });
  };

  // LOGOUT
  const handleLogout = () => {
    setIsAuthenticated(false);
  };

  return (
    <div className="container">
      {isAuthenticated ? (
        <>
          <h2>Welcome 🎉</h2>
          <p>You are logged in successfully.</p>
          <button onClick={handleLogout}>Sign Out</button>
        </>
      ) : (
        <>
          <h2>{isLogin ? "Sign In" : "Register"}</h2>

          <form onSubmit={isLogin ? handleLogin : handleRegister}>
            {!isLogin && (
              <input
                type="text"
                name="username"
                placeholder="Username"
                value={form.username}
                onChange={handleChange}
                required
              />
            )}

            <input
              type="email"
              name="email"
              placeholder="Email"
              value={form.email}
              onChange={handleChange}
              required
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={form.password}
              onChange={handleChange}
              required
            />

            {error && <p className="error">{error}</p>}

            <button type="submit">{isLogin ? "Sign In" : "Register"}</button>
          </form>

          <p className="toggle">
            {isLogin ? "Don't have an account?" : "Already have an account?"}
            <span onClick={() => setIsLogin(!isLogin)}>
              {isLogin ? " Register" : " Sign In"}
            </span>
          </p>
        </>
      )}
    </div>
  );
}

export default App;
