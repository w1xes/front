import PropTypes from "prop-types";
import { COLORS, SIGNAL_LABELS, SIGNAL_STYLES } from "./constants";

const ORIENTATION_LABELS = {
  vertical: "Вертикальна",
  horizontal: "Горизонтальна",
};

const StatsBar = ({
  counts,
  totalClicks,
  currentSignal,
  orientation,
  isAutomatic,
  onToggleOrientation,
}) => (
  <section
    className="card bg-base-100 shadow-sm"
    aria-label="Статистика світлофора"
  >
    <div className="card-body gap-4">
      <h2 className="card-title">Ручні натискання</h2>
      <div className="stats stats-vertical w-full border border-base-300 lg:stats-horizontal">
        {COLORS.map((color) => (
          <div className="stat" key={color}>
            <div className="stat-title flex items-center gap-2">
              <span
                className={`size-3 rounded-full ${SIGNAL_STYLES[color].dot}`}
                aria-hidden="true"
              />
              {SIGNAL_LABELS[color]}
            </div>
            <div className="stat-value">{counts[color]}</div>
          </div>
        ))}
        <div className="stat">
          <div className="stat-title">Усього</div>
          <div className="stat-value">{totalClicks}</div>
        </div>
      </div>

      <h2 className="card-title">Поточний стан</h2>
      <div className="stats stats-vertical w-full border border-base-300 lg:stats-horizontal">
        <div className="stat">
          <div className="stat-title">Поточний сигнал</div>
          <div className="stat-value text-2xl">
            {SIGNAL_LABELS[currentSignal]}
          </div>
        </div>
        <div className="stat">
          <div className="stat-title">Режим</div>
          <div className="stat-value text-2xl">
            {isAutomatic ? "Автоматичний" : "Ручний"}
          </div>
        </div>
        <div className="stat">
          <div className="stat-title">Орієнтація</div>
          <div className="stat-value text-2xl">
            {ORIENTATION_LABELS[orientation]}
          </div>
        </div>
      </div>

      {onToggleOrientation && (
        <div className="card-actions">
          <button
            type="button"
            className="btn btn-outline"
            onClick={onToggleOrientation}
          >
            Перемкнути орієнтацію
          </button>
        </div>
      )}
    </div>
  </section>
);

StatsBar.propTypes = {
  counts: PropTypes.shape({
    red: PropTypes.number.isRequired,
    yellow: PropTypes.number.isRequired,
    green: PropTypes.number.isRequired,
  }).isRequired,
  totalClicks: PropTypes.number.isRequired,
  currentSignal: PropTypes.oneOf(COLORS).isRequired,
  orientation: PropTypes.oneOf(["horizontal", "vertical"]).isRequired,
  isAutomatic: PropTypes.bool.isRequired,
  onToggleOrientation: PropTypes.func,
};

export default StatsBar;
