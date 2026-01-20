import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    navigate("/form");
  };

  return (
    <div className="container">
      <h2>Payroll Login</h2>
      <form onSubmit={handleLogin}className="mt-4">
        <input type="text" placeholder="Username" required />
        <input type="password" placeholder="Password" required />
        <button>Login</button>
      </form>
    </div>
  );
}

export default Login;
