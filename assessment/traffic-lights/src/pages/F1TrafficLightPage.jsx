import { Link } from "react-router";
import F1TrafficLight from "../components/F1TrafficLight";
import ServerLoadGate from "../components/ServerLoadGate";
import TrafficLights from "../components/TrafficLights";
import { SIGNAL_LABELS } from "../components/constants";
import { useTrafficLights } from "../context/useTrafficLights";

function F1TrafficLightPage() {
  const {
    currentSignal,
    orientation,
    isAutomatic,
    selectSignal,
    f1Signal,
    isF1Locked,
    toggleF1Signal,
    loadStatus,
    loadError,
    reloadTrafficLights,
  } = useTrafficLights();

  return (
    <>
      <h1 className="text-3xl font-bold">Світлофор F1</h1>
      <ServerLoadGate
        loadStatus={loadStatus}
        loadError={loadError}
        onRetry={reloadTrafficLights}
      >
        <div className="grid items-start gap-6 lg:grid-cols-2">
          <div className="flex min-w-0 flex-col gap-3">
            <TrafficLights
              currentSignal={currentSignal}
              orientation={orientation}
              isDisabled={isAutomatic}
              onSelectSignal={selectSignal}
            />
            <p role="status">
              Авто-світлофор: <strong>{SIGNAL_LABELS[currentSignal]}</strong>
            </p>
            <p className="text-sm text-base-content/70">
              {isAutomatic
                ? "Працює автоматичний режим авто-світлофора. "
                : "Натисніть сигнал, щоб змінити авто-світлофор. "}
              <Link to="/control" className="link">
                Керування режимом
              </Link>
            </p>
          </div>

          <section className="card bg-base-100 shadow-sm">
            <div className="card-body items-center gap-4 text-center">
              <h2 className="card-title">Формула-1</h2>
              <F1TrafficLight signal={f1Signal} />
              <button
                type="button"
                className="btn btn-primary"
                onClick={toggleF1Signal}
                disabled={isF1Locked}
                aria-describedby="f1-hint"
              >
                {f1Signal === "stop" ? "Дати старт" : "Увімкнути «Стоп»"}
              </button>
              <p id="f1-hint" className="text-sm text-base-content/70">
                {isF1Locked
                  ? "Не можна змінювати, коли авто-світлофор зелений."
                  : "Сигнал F1 також змінюється автоматично кожні 10 секунд."}
              </p>
            </div>
          </section>
        </div>
      </ServerLoadGate>
    </>
  );
}

export default F1TrafficLightPage;
