import PropTypes from "prop-types";
import Light from "./Light";
import StatsBar from "./StatsBar";
import { COLORS } from "./constants";

const PANEL_LAYOUTS = {
  horizontal: "flex-row",
  vertical: "flex-col",
};

const TrafficLights = ({
  currentSignal,
  isAutomatic,
  orientation,
  clickCounters,
  totalClicks,
  onSelectSignal,
  onStartAutomatic,
  onStopAutomatic,
  onToggleOrientation,
  children,
}) => {
  return (
    <>
      <div className="grid items-start gap-6 lg:grid-cols-2">
        <section className="card bg-base-100 shadow-sm">
          <div className="card-body items-center gap-4 px-3 sm:px-6">
            <h2 className="card-title">Сигнали</h2>
            <div
              className={`flex w-fit max-w-full gap-1 rounded-2xl bg-slate-800 p-2 shadow-lg sm:gap-2 sm:p-3 ${PANEL_LAYOUTS[orientation]}`}
              role="group"
              aria-label="Світлофор"
            >
              {COLORS.map((color) => (
                <Light
                  key={color}
                  tlColor={color}
                  isActive={color === currentSignal}
                  isDisabled={isAutomatic}
                  onSelect={onSelectSignal}
                />
              ))}
            </div>
          </div>
        </section>

        <div className="flex min-w-0 flex-col gap-6">
          <section className="card bg-base-100 shadow-sm">
            <div className="card-body gap-4">
              <h2 className="card-title">Керування</h2>
              <p role="status">
                <span
                  className={`badge h-auto py-1 ${
                    isAutomatic ? "badge-primary" : "badge-neutral"
                  }`}
                >
                  {isAutomatic
                    ? "Автоматичний режим: працює"
                    : "Ручний режим"}
                </span>
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  className="btn btn-primary"
                  onClick={onStartAutomatic}
                  disabled={isAutomatic}
                >
                  Запустити
                </button>
                <button
                  type="button"
                  className="btn btn-error btn-outline"
                  onClick={onStopAutomatic}
                  disabled={!isAutomatic}
                >
                  Зупинити
                </button>
              </div>
              <p className="text-sm text-base-content/70">
                {isAutomatic
                  ? "Ручні елементи керування недоступні, поки працює автоматичний режим."
                  : "Оберіть сигнал вручну або запустіть автоматичний режим. «Зупинити» стане доступною після запуску."}
              </p>
            </div>
          </section>
          {children}
        </div>
      </div>

      <StatsBar
        counts={clickCounters}
        totalClicks={totalClicks}
        currentSignal={currentSignal}
        orientation={orientation}
        isAutomatic={isAutomatic}
        onToggleOrientation={onToggleOrientation}
      />
    </>
  );
};

TrafficLights.propTypes = {
  currentSignal: PropTypes.oneOf(COLORS).isRequired,
  isAutomatic: PropTypes.bool.isRequired,
  orientation: PropTypes.oneOf(["horizontal", "vertical"]).isRequired,
  clickCounters: PropTypes.shape({
    red: PropTypes.number.isRequired,
    yellow: PropTypes.number.isRequired,
    green: PropTypes.number.isRequired,
  }).isRequired,
  totalClicks: PropTypes.number.isRequired,
  onSelectSignal: PropTypes.func.isRequired,
  onStartAutomatic: PropTypes.func.isRequired,
  onStopAutomatic: PropTypes.func.isRequired,
  onToggleOrientation: PropTypes.func.isRequired,
  children: PropTypes.node,
};

export default TrafficLights;
