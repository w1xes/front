import PropTypes from "prop-types";
import { ORIENTATION_LABELS } from "./constants";

const TrafficControls = ({
  isAutomatic,
  orientation,
  onStartAutomatic,
  onStopAutomatic,
  onToggleOrientation,
}) => (
  <section className="card bg-base-100 shadow-sm">
    <div className="card-body gap-4">
      <h2 className="card-title">Режим та орієнтація</h2>
      <p role="status">
        <span
          className={`badge h-auto py-1 ${
            isAutomatic ? "badge-primary" : "badge-neutral"
          }`}
        >
          {isAutomatic ? "Автоматичний режим: працює" : "Ручний режим"}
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
      <p>
        Орієнтація: <strong>{ORIENTATION_LABELS[orientation]}</strong>
      </p>
      <div className="card-actions">
        <button
          type="button"
          className="btn btn-outline"
          onClick={onToggleOrientation}
        >
          Перемкнути орієнтацію
        </button>
      </div>
    </div>
  </section>
);

TrafficControls.propTypes = {
  isAutomatic: PropTypes.bool.isRequired,
  orientation: PropTypes.oneOf(["horizontal", "vertical"]).isRequired,
  onStartAutomatic: PropTypes.func.isRequired,
  onStopAutomatic: PropTypes.func.isRequired,
  onToggleOrientation: PropTypes.func.isRequired,
};

export default TrafficControls;
