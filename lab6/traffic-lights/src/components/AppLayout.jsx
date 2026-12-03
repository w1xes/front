import { Link, NavLink, Outlet } from "react-router";

const NAV_LINKS = [
  { to: "/", label: "Головна", end: true },
  { to: "/traffic-light", label: "Світлофор" },
  { to: "/stats", label: "Статистика" },
];

function AppLayout() {
  return (
    <div className="min-h-dvh bg-base-200 text-base-content">
      <header className="border-b border-base-300 bg-base-100">
        <div className="navbar mx-auto max-w-5xl flex-col gap-2 px-4 sm:flex-row sm:px-6">
          <div className="flex-1">
            <Link to="/" className="text-lg font-semibold">
              Traffic Lights
            </Link>
          </div>

          <nav
            className="flex flex-wrap justify-center gap-1"
            aria-label="Основна навігація"
          >
            {NAV_LINKS.map(({ to, label, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `btn btn-sm btn-ghost ${
                    isActive ? "btn-active underline underline-offset-4" : ""
                  }`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto flex w-full max-w-5xl flex-col gap-6 p-4 sm:p-6">
        <Outlet />
      </main>
    </div>
  );
}

export default AppLayout;
