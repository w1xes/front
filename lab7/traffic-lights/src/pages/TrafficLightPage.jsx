import { Link } from "react-router";
import { useAuth } from "../auth/useAuth";
import ServerLoadGate from "../components/ServerLoadGate";
import StatsBar from "../components/StatsBar";
import TrafficLights from "../components/TrafficLights";
import { SIGNAL_LABELS } from "../components/constants";
import { useTrafficLights } from "../context/useTrafficLights";

function TrafficLightPage() {
  const { isAuthenticated } = useAuth();
  const {
    currentSignal,
    clickCounters,
    totalClicks,
    orientation,
    isAutomatic,
    serverTrafficLights,
    loadStatus,
    loadError,
    reloadTrafficLights,
  } = useTrafficLights();

  const savedSignal = serverTrafficLights.find(
    ({ id }) => id === "main",
  )?.currentSignal;

  return (
    <>
      <h1 className="text-3xl font-bold">Світлофор</h1>
      <ServerLoadGate
        loadStatus={loadStatus}
        loadError={loadError}
        onRetry={reloadTrafficLights}
      >
        <div className="grid items-start gap-6 lg:grid-cols-2">
          <TrafficLights
            currentSignal={currentSignal}
            orientation={orientation}
          />
          <section className="card bg-base-100 shadow-sm">
            <div className="card-body gap-4">
              <h2 className="card-title">Перегляд</h2>
              <p>
                Збережений на сервері сигнал:{" "}
                <strong>{SIGNAL_LABELS[savedSignal] ?? "невідомо"}</strong>
              </p>
              <p className="text-sm text-base-content/70">
                {isAuthenticated
                  ? "Змінювати стан і зберігати його можна на сторінці керування."
                  : "Увійдіть, щоб змінювати збережений серверний стан."}
              </p>
              <div className="card-actions">
                <Link to="/control" className="btn btn-primary">
                  {isAuthenticated
                    ? "Перейти до керування"
                    : "Увійти для керування"}
                </Link>
              </div>
            </div>
          </section>
        </div>
        <StatsBar
          counts={clickCounters}
          totalClicks={totalClicks}
          currentSignal={currentSignal}
          orientation={orientation}
          isAutomatic={isAutomatic}
        />
      </ServerLoadGate>
    </>
  );
}

export default TrafficLightPage;
