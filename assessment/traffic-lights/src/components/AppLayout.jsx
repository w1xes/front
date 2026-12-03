import { startTransition } from "react";
import { Link, NavLink, Outlet, useNavigate } from "react-router";
import { useAuth } from "../auth/useAuth";

const PUBLIC_LINKS = [
  { to: "/", label: "Головна", end: true },
  { to: "/traffic-light", label: "Світлофор" },
  { to: "/stats", label: "Статистика" },
];

const PRIVATE_LINKS = [
  { to: "/control", label: "Керування" },
  { to: "/f1-traffic-light", label: "Світлофор F1" },
];

const getNavClassName = ({ isActive }) =>
  `btn btn-sm btn-ghost ${
    isActive ? "btn-active underline underline-offset-4" : ""
  }`;

function AppLayout() {
  const { user, isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const links = [
    ...PUBLIC_LINKS,
    ...(isAuthenticated ? PRIVATE_LINKS : [{ to: "/login", label: "Увійти" }]),
  ];

  const handleLogout = () => {
    // Router оновлює маршрут у transition. Вихід має потрапити в той самий,
    // інакше на /control RequireAuth встигне перенаправити на /login.
    startTransition(() => {
      logout();
      navigate("/", { replace: true });
    });
  };

  return (
    <div className="min-h-dvh bg-base-200 text-base-content">
      <header className="border-b border-base-300 bg-base-100">
        <div className="navbar mx-auto max-w-5xl flex-col gap-2 px-4 sm:px-6 md:flex-row">
          <div className="flex-1">
            <Link to="/" className="text-lg font-semibold">
              Traffic Lights
            </Link>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <nav
              className="flex flex-wrap justify-center gap-1"
              aria-label="Основна навігація"
            >
              {links.map(({ to, label, end }) => (
                <NavLink
                  key={to}
                  to={to}
                  end={end}
                  className={getNavClassName}
                >
                  {label}
                </NavLink>
              ))}
            </nav>

            {isAuthenticated && (
              <div className="flex items-center gap-2">
                <span className="text-sm">{user.name}</span>
                <button
                  type="button"
                  className="btn btn-sm btn-outline"
                  onClick={handleLogout}
                >
                  Вийти
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-col gap-6 p-4 sm:p-6">
        <Outlet />
      </main>
    </div>
  );
}

export default AppLayout;
