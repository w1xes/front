import { useState } from "react";
import { useLocation, useNavigate } from "react-router";
import AsyncStatus from "../components/AsyncStatus";
import { useAuth } from "../auth/useAuth";

function LoginPage() {
  const { login } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  // `from` записує лише наш RequireAuth у стані навігації.
  const from = location.state?.from?.pathname ?? "/control";

  const handleSubmit = (event) => {
    event.preventDefault();
    setError("");

    if (!login({ username, password })) {
      setError("Неправильне ім'я користувача або пароль.");
      return;
    }

    navigate(from, { replace: true });
  };

  return (
    <div className="mx-auto flex w-full max-w-md flex-col gap-6">
      <h1 className="text-3xl font-bold">Вхід</h1>

      <form onSubmit={handleSubmit} className="card bg-base-100 shadow-sm">
        <div className="card-body gap-4">
          <fieldset className="fieldset">
            <legend className="fieldset-legend">
              Навчальний обліковий запис
            </legend>

            <label className="label" htmlFor="username">
              Ім&apos;я користувача
            </label>
            <input
              id="username"
              className="input w-full"
              name="username"
              autoComplete="username"
              required
              value={username}
              onChange={(event) => setUsername(event.target.value)}
            />

            <label className="label" htmlFor="password">
              Пароль
            </label>
            <input
              id="password"
              className="input w-full"
              type="password"
              name="password"
              autoComplete="current-password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </fieldset>

          {error && <AsyncStatus variant="error" title={error} />}

          <button className="btn btn-primary" type="submit">
            Увійти
          </button>
        </div>
      </form>
    </div>
  );
}

export default LoginPage;
